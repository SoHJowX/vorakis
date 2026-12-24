import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { demarrerServeur } from '../outils/serveur.js';
import { VERSION } from '../src/moteur/sauvegarde.js';
import { avecUnePage, Joueur } from './joueur.js';

const TELEPHONE = { viewport: { width: 390, height: 844 } };
const TELEPHONE_COUCHE = { viewport: { width: 844, height: 390 } };
const ORDINATEUR = { viewport: { width: 1280, height: 720 } };

const HENOUT = 0;
const SCRIBE = 1;
const NAKHT = 2;

/** Au-delà, on ne joue plus : on fait défiler du texte. */
const REPLIQUES_DE_SUITE = 6;

const INTRO_VUE = { intro: true, habille: true };

let serveur;
let adresse;

before(async () => {
  ({ serveur, adresse } = await demarrerServeur());
});
after(() => {
  serveur.closeAllConnections();
  serveur.close();
});

const lireLaMemoire = (page) => page.evaluate(() => JSON.parse(localStorage.orakis));

async function jouerUnePartie(page, options) {
  const joueur = new Joueur(page, options);
  await joueur.ouvrir(adresse);
  await joueur.passerLeFilm();
  await joueur.commencer();
  await page.waitForSelector('.choix');
  await joueur.attendre(600);
  await joueur.cliquer('.choix .boutons .bouton', 1);
  await joueur.terminer();

  const memoire = await lireLaMemoire(page);
  const bilan = await page.locator('#bilan').innerText();
  assert.deepEqual(joueur.erreurs, []);
  assert.equal(memoire.partie, null);
  assert.ok(
    joueur.recordDeRepliques <= REPLIQUES_DE_SUITE,
    `${joueur.recordDeRepliques} répliques sans rien faire`,
  );
  return { memoire, bilan, textes: joueur.textesLus.join('\n') };
}

test('chez la boulangère, sans une seule erreur', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const { memoire, bilan, textes } = await jouerUnePartie(page, { chemin: HENOUT });

    assert.deepEqual(memoire.chemins, ['henout']);
    assert.deepEqual(memoire.gagnes, ['foulard', 'couronne', 'scarabee']);
    assert.match(textes, /Avec une soupe qu’elle lui a faite/);
    assert.match(textes, /le vieil homme du palais s’appelle Aÿ/);
    assert.match(bilan, /Les ouvriers sont prévenus/);
    assert.match(bilan, /Tu as passé la course/);
  }));

test('chez le scribe, en se trompant partout', () =>
  avecUnePage(ORDINATEUR, async (page) => {
    const options = { chemin: SCRIBE, seTrompe: true, course: 'perdre' };
    const { memoire, bilan, textes } = await jouerUnePartie(page, options);

    assert.deepEqual(memoire.gagnes, ['calames', 'scarabee']);
    assert.match(textes, /Les plus lents finissent toujours là/);
    assert.match(textes, /C’est l’ouvrier d’hier/);
    assert.match(bilan, /L’ouvrier est mort/);
    assert.match(bilan, /Nouveau/);
  }));

test('avec l’homme au masque, sur un téléphone couché, en se cachant', () =>
  avecUnePage(TELEPHONE_COUCHE, async (page) => {
    const options = { chemin: NAKHT, course: 'se-cacher', reponses: [2] };
    const { memoire, bilan, textes } = await jouerUnePartie(page, options);

    assert.deepEqual(memoire.chemins, ['nakht']);
    assert.ok(memoire.gagnes.includes('chacal'));
    assert.match(textes, /retrouvé le tombeau/);
    assert.match(bilan, /Tu as nourri la famille de Nébi/);
  }));

test('quand on rejoue, on peut passer ce qu’on a déjà lu', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, { chemin: HENOUT });
    await joueur.ouvrir(adresse, INTRO_VUE);
    await joueur.commencer();
    await joueur.terminer();
    const gestesDeLaPremiereFois = joueur.gestes;

    const rejoueur = new Joueur(page, { chemin: HENOUT, passe: true });
    await rejoueur.cliquer('#bilan .bouton', 1);
    await rejoueur.terminer();
    assert.ok(rejoueur.gestes < gestesDeLaPremiereFois * 0.72, `${rejoueur.gestes} gestes`);
    assert.deepEqual(rejoueur.erreurs, []);
  }));

test('une partie interrompue reprend dans la même scène, après ce qu’on a lu', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, { chemin: HENOUT });
    await joueur.ouvrir(adresse, INTRO_VUE);
    await joueur.commencer();
    const ARRET = /Hier soir, il était encore vivant/;
    await joueur.jouerJusqua(ARRET);
    await joueur.faireUnGeste();
    await joueur.attendre(500);

    await page.reload();
    await page.waitForSelector('.menu');
    joueur.textesLus = [];
    await joueur.commencer();
    await joueur.jouerJusqua(/À ton avis, on passe par où/);
    assert.equal(joueur.textesLus.length, 1, joueur.textesLus.join(' / '));
  }));

test('une sauvegarde bizarre n’empêche pas de jouer', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, { chemin: NAKHT });
    await joueur.ouvrir(adresse, {
      ...INTRO_VUE,
      look: { tete: 'casquette', couleur: 'arc-en-ciel' },
      partie: { version: VERSION, etape: 'nulle part' },
    });
    await joueur.commencer();
    await joueur.jouerJusqua(/Tu veux quelque chose/);
    assert.deepEqual(joueur.erreurs, []);
  }));

test('un doigt trop rapide ne choisit pas à la place du joueur', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, { chemin: HENOUT });
    await joueur.ouvrir(adresse, INTRO_VUE);
    await joueur.commencer();
    await joueur.jouerJusqua(/il me faut un travail/);
    await joueur.lireLaSuite();
    await joueur.page.clock.runFor(100);
    await joueur.cliquer('.foule button', 2);
    await joueur.attendre(500);
    assert.ok(await joueur.voit('.foule'), 'le choix est parti tout seul');
  }));

test('le mort du jour se joue une fois, et compte la série', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, {});
    await joueur.ouvrir(adresse, INTRO_VUE);
    await joueur.cliquer('button.mort-du-jour');
    await joueur.attendre(500);
    for (let essai = 0; essai < 6 && !(await joueur.voit('.ouvert')); essai += 1) {
      await joueur.cliquer('.jeu-du-mort .reponse:not([disabled])');
      await joueur.attendre(500);
    }
    await joueur.attendre(1200);
    const { mortDuJour } = await lireLaMemoire(page);
    assert.equal(mortDuJour.serie, 1);
    assert.ok(await joueur.voit('.jeu-du-mort .etoiles'));

    await joueur.cliquer('.croix-fermer');
    await joueur.attendre(300);
    await joueur.cliquer('button.mort-du-jour');
    await joueur.attendre(1200);
    assert.ok(await joueur.voit('.ouvert'), 'on ne rejoue pas le même jour');
    assert.deepEqual(joueur.erreurs, []);
  }));

test('les mentions s’ouvrent depuis l’accueil, avec le contact', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, {});
    await joueur.ouvrir(adresse);
    await joueur.passerLeFilm();
    await joueur.cliquer('.lien-mentions');
    await joueur.attendre(500);
    const contact = page.locator('#mentions a[href="mailto:contact@vorakis.com"]');
    assert.equal(await contact.count(), 1);

    await joueur.cliquer('#mentions .bouton');
    await joueur.attendre(200);
    assert.equal(await page.locator('#mentions').isVisible(), false);
    assert.deepEqual(joueur.erreurs, []);
  }));
