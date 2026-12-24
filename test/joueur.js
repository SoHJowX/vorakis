import { chromium } from 'playwright';

/** Le temps de chargement réel : l'horloge du jeu, elle, est simulée. */
const PAUSE = 40;
const TEMPS_ENTRE_DEUX_GESTES = 450;
const GESTES_MAX = 700;

/**
 * Un joueur automatique. Il lit ce qui est à l'écran et fait le premier geste possible.
 * Les réponses sont données dans l'ordre ; ensuite, il choisit toujours la première.
 */
export class Joueur {
  textesLus = [];
  erreurs = [];

  constructor(page, { chemin, reponses = [], erreursAvantLaBonneCarte = 0 }) {
    this.page = page;
    this.chemin = chemin;
    this.reponses = [...reponses];
    this.cartesFausses = erreursAvantLaBonneCarte;
    page.on('pageerror', (erreur) => this.erreurs.push(erreur.message));
    page.on('response', (reponse) => {
      if (reponse.status() >= 400) this.erreurs.push(`${reponse.status()} ${reponse.url()}`);
    });
  }

  async attendre(ms) {
    await this.page.clock.runFor(ms);
    await this.page.waitForTimeout(PAUSE);
  }

  async ouvrir(adresse, sauvegarde = null) {
    await this.page.clock.install({ time: 0 });
    if (sauvegarde) {
      await this.page.addInitScript((contenu) => {
        localStorage.orakis ??= contenu;
      }, JSON.stringify(sauvegarde));
    }
    await this.page.goto(adresse);
    await this.page.waitForSelector('.commandes, .menu');
  }

  async passerLeFilm() {
    await this.page.locator('.commandes button').last().click();
    await this.attendre(500);
  }

  async cliquer(selecteur, rang = 0) {
    await this.page.locator(selecteur).nth(rang).click({ force: true });
  }

  /** Joue jusqu'à l'écran de fin. */
  async terminer() {
    for (let geste = 0; geste < GESTES_MAX; geste += 1) {
      await this.attendre(TEMPS_ENTRE_DEUX_GESTES);
      if (await this.voit('#bilan')) return;
      await this.noterLeTexte();
      await this.faireUnGeste();
    }
    const dernierTexte = this.textesLus.at(-1);
    throw new Error(`Partie bloquée sur « ${dernierTexte} ». ${this.erreurs.join(' ')}`);
  }

  voit(selecteur) {
    return this.page.locator(selecteur).first().isVisible();
  }

  async noterLeTexte() {
    const texte = (await this.page.locator('#panneau').innerText()).replace(/\s+/g, ' ').trim();
    if (texte && texte !== this.textesLus.at(-1)) this.textesLus.push(texte);
  }

  async faireUnGeste() {
    const gestes = {
      '#cinema': () => this.passerLeFilm(),
      '.foule': () => this.cliquer(`.foule button`, this.chemin),
      '.liste-des-absents': () => this.cliquer('.liste-des-absents button', 1),
      '.carte': () => this.toucherUneCarte(),
      '.tete-de-nebi .zone': () => this.cliquer('.tete-de-nebi .zone', 1),
      '#acteurs > .zone': () => this.enqueter(),
      '#panneau .sortie': () => this.poserUneQuestion(),
      '#panneau .reponse': () => this.cliquer('#panneau .reponse', this.reponses.shift() ?? 0),
      '#panneau .fleche': () => this.cliquer('#scene'),
      '#panneau .bouton': () => this.cliquer('#panneau .bouton'),
    };
    for (const [selecteur, geste] of Object.entries(gestes)) {
      if (await this.voit(selecteur)) {
        await geste();
        return;
      }
    }
  }

  /** Touche une carte pas encore vue. Pour les trois morts, la bonne carte est la première. */
  async toucherUneCarte() {
    if (this.cartesFausses > 0) {
      this.cartesFausses -= 1;
      await this.cliquer('.carte', 2);
    } else {
      await this.cliquer('.carte:not(.deja-vu)');
    }
  }

  /** Fait le tour de tous les indices, puis donne sa réponse. */
  async enqueter() {
    for (const selecteur of ['#acteurs > .zone', '#panneau .reponse']) {
      const indice = this.page.locator(`${selecteur}:not(.deja-vu)`).first();
      if (await indice.isVisible()) {
        await indice.dispatchEvent('click');
        return;
      }
    }
    await this.cliquer('#panneau .bouton');
  }

  async poserUneQuestion() {
    await this.cliquer('#panneau .reponse:not(.deja-vu)');
  }
}

/** Ouvre une page neuve pour une partie, et la ferme à la fin. */
export async function avecUnePage(options, jouer) {
  const navigateur = await chromium.launch({
    channel: process.env.NAVIGATEUR,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });
  try {
    await jouer(await navigateur.newPage(options));
  } finally {
    await navigateur.close();
  }
}
