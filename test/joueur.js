import { chromium } from 'playwright';
import { enquete, fuite, resine, tete, visite } from '../src/textes/atelier.js';
import { paie } from '../src/textes/soir.js';

/** Le temps de chargement réel : l'horloge du jeu, elle, est simulée. */
const PAUSE = 40;
const TEMPS_ENTRE_DEUX_GESTES = 450;
const GESTES_MAX = 700;

/** Toutes les réponses justes du jeu : le joueur les choisit dès qu'il les voit. */
const BONNES_REPONSES = [
  ...Object.values(enquete.zones).map(({ notes, vraie }) => notes[vraie]),
  enquete.conclusion.trous.cause.reponses.scorpion,
  enquete.conclusion.trous.situation.reponses.noir,
  `${enquete.zones.pied.nom} : ${enquete.zones.pied.notes.unTrou}`,
  tete.cerveau.reponses[tete.cerveau.juste],
  resine.deductions[0],
  fuite.raisons[0],
  fuite.encore.non,
  visite.fille.reponses.convaincu,
  visite.cacher.reponses.convaincu,
  visite.scribe.reponses.pourElle,
  ...Object.values(paie.cas).map(({ reponses }) => reponses[0]),
].map(simplifier);

function simplifier(texte) {
  return texte
    .replace(/\u2060/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Un joueur automatique. Il lit ce qui est à l'écran et fait le premier geste possible.
 *   chemin : à qui il demande du travail
 *   reponses : ce qu'il choisit quand aucune réponse n'est meilleure qu'une autre, dans l'ordre
 *   seTrompe : il rate l'enquête et les questions
 *   course : 'passer', 'perdre' ou 'se-cacher'
 *   passe : il passe ce qu'il a déjà lu
 */
export class Joueur {
  textesLus = [];
  erreurs = [];
  repliquesDeSuite = 0;
  recordDeRepliques = 0;
  gestes = 0;
  pas = 0;

  constructor(page, { chemin, reponses = [], seTrompe, course = 'passer', passe }) {
    Object.assign(this, { page, chemin, seTrompe, course, passe, reponses: [...reponses] });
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

  /** Touche « Jouer » ou « Reprendre » sur la page d'accueil. */
  async commencer() {
    await this.page.waitForSelector('.geant');
    await this.attendre(600);
    await this.cliquer('.geant');
  }

  async passerLeFilm() {
    await this.page.locator('.commandes button').last().click();
    await this.attendre(500);
  }

  async cliquer(selecteur, rang = 0) {
    this.gestes += 1;
    await this.page.locator(selecteur).nth(rang).dispatchEvent('click');
  }

  /** Joue jusqu'à l'écran de fin. avantChaqueGeste sert à prendre des images. */
  async terminer(avantChaqueGeste) {
    for (; this.pas < GESTES_MAX; this.pas += 1) {
      await this.attendre(TEMPS_ENTRE_DEUX_GESTES);
      if (await this.voit('#bilan')) return;
      await this.noterLeTexte();
      await avantChaqueGeste?.(this);
      await this.faireUnGeste();
    }
    const dernierTexte = this.textesLus.at(-1);
    throw new Error(`Partie bloquée sur « ${dernierTexte} ». ${this.erreurs.join(' ')}`);
  }

  /** Joue jusqu'à ce qu'un texte apparaisse, sans y répondre. */
  async jouerJusqua(texte) {
    for (; this.pas < GESTES_MAX; this.pas += 1) {
      await this.attendre(TEMPS_ENTRE_DEUX_GESTES);
      await this.noterLeTexte();
      if (texte.test(this.textesLus.at(-1))) return;
      await this.faireUnGeste();
    }
    throw new Error(`Jamais vu : ${texte}, bloqué sur « ${this.textesLus.at(-1)} »`);
  }

  voit(selecteur) {
    return this.page.locator(selecteur).first().isVisible();
  }

  async lireLePanneau() {
    return simplifier(await this.page.locator('#panneau').innerText());
  }

  async noterLeTexte() {
    const texte = await this.lireLePanneau();
    if (texte && texte !== this.textesLus.at(-1)) this.textesLus.push(texte);
  }

  async faireUnGeste() {
    const gestes = {
      '#cinema': () => this.passerLeFilm(),
      '.en-course .course': () => this.courir(),
      '.foule': () => this.cliquer('.foule button', this.chemin),
      '.liste-des-absents button': () => this.montrer('.liste-des-absents button', [1, 3]),
      '.carte': () => this.toucherUneCarte(),
      '.zone.a-taper': () => this.cliquer('.zone.a-taper'),
      '.tete-de-nebi .zone': () => this.cliquer('.tete-de-nebi .zone', 1),
      '.signe': () => this.cliquer('.signe'),
      '.tissu': () => this.cliquer('.tissu'),
      '.a-tenir': () => this.verser(),
      '#acteurs > .zone': () => this.toucherLeCorps(),
      '#panneau .speciale': () => this.montrer('#panneau .reponse', [2, 4]),
      '#panneau .sortie': () => this.poserUneQuestion(),
      '#panneau .reponse:not(.juste)': () => this.repondre(),
      '#panneau .fleche': () => this.lireLaSuite(),
      '#panneau .bouton': () => this.cliquer('#panneau .bouton'),
    };
    const selecteur = await this.premierVisible(Object.keys(gestes));
    if (!selecteur) return;
    if (selecteur !== '#panneau .fleche') this.repliquesDeSuite = 0;
    await gestes[selecteur]();
  }

  premierVisible(selecteurs) {
    return this.page
      .locator('body')
      .evaluate(
        (page, liste) =>
          liste.find((selecteur) => page.querySelector(selecteur)?.checkVisibility()),
        selecteurs,
      );
  }

  async lireLaSuite() {
    // une réplique arrivée entre-temps : on la lit avant de passer à la suite
    if ((await this.lireLePanneau()) !== this.textesLus.at(-1)) return;
    if (this.passe && (await this.voit('#panneau .passer'))) {
      await this.cliquer('#panneau .passer');
      return;
    }
    this.gestes += 1;
    this.repliquesDeSuite += 1;
    this.recordDeRepliques = Math.max(this.recordDeRepliques, this.repliquesDeSuite);
    await this.page.locator('#scene').click({ position: { x: 5, y: 120 }, force: true });
  }

  async montrer(selecteur, rangs) {
    for (const rang of rangs) {
      await this.cliquer(selecteur, rang);
      await this.attendre(450);
    }
  }

  /** Touche toutes les cartes, puis montre les deux premières : le blé et la meule. */
  async toucherUneCarte() {
    if (await this.voit('#panneau .bouton')) await this.cliquer('#panneau .bouton');
    else if (this.textesLus.at(-1).startsWith('Deux choses')) await this.montrer('.carte', [0, 1]);
    else if (await this.voit('.carte:not(.deja-vu)')) await this.cliquer('.carte:not(.deja-vu)');
  }

  async verser() {
    this.gestes += 1;
    const bouton = this.page.locator('.a-tenir');
    await bouton.dispatchEvent('pointerdown');
    await this.attendre(1900);
    await bouton.dispatchEvent('pointerup', { bubbles: true });
  }

  /** Pour la résine, il suffit de toucher le pied. Pour l'enquête, il fait le tour des indices. */
  async toucherLeCorps() {
    if (this.textesLus.at(-1) === simplifier(resine.question)) {
      await this.cliquer('#acteurs > .zone');
      return;
    }
    for (const selecteur of ['#acteurs > .zone', '#panneau .reponse']) {
      if (await this.voit(`${selecteur}:not(.deja-vu)`)) {
        await this.cliquer(`${selecteur}:not(.deja-vu)`);
        return;
      }
    }
    await this.cliquer('#panneau .bouton');
  }

  async repondre() {
    const textes = await this.page.locator('#panneau .reponse span').allInnerTexts();
    const bonne = textes.findIndex((texte) => BONNES_REPONSES.includes(simplifier(texte)));
    if (bonne < 0) await this.cliquer('#panneau .reponse', this.reponses.shift() ?? 0);
    else if (this.seTrompe && simplifier(textes[bonne]) !== simplifier(fuite.encore.non)) {
      await this.cliquer('#panneau .reponse', bonne === 0 ? 1 : 0);
    } else await this.cliquer('#panneau .reponse', bonne);
  }

  async poserUneQuestion() {
    const reste = await this.voit('#panneau .reponse:not(.deja-vu):not(.sortie)');
    await this.cliquer(reste ? '#panneau .reponse:not(.deja-vu):not(.sortie)' : '#panneau .sortie');
  }

  async courir() {
    const cacher = this.page.locator('.cacher');
    if (this.course === 'passer') await this.cliquer('#panneau .passer');
    else if (this.course === 'se-cacher' && (await cacher.isVisible())) {
      await this.cliquer('.cacher');
    } else {
      await this.page.locator('#jeu').dispatchEvent('pointerdown');
    }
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
