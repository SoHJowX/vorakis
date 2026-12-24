import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { demarrerServeur } from '../outils/serveur.js';
import { avecUnePage, Joueur } from './joueur.js';

const TELEPHONE = { viewport: { width: 390, height: 844 } };
const TELEPHONE_COUCHE = { viewport: { width: 844, height: 390 } };
const ORDINATEUR = { viewport: { width: 1280, height: 720 } };

const HENOUT = 0;
const SCRIBE = 1;
const NAKHT = 2;

let serveur;
let adresse;

before(async () => {
  ({ serveur, adresse } = await demarrerServeur());
});
after(() => {
  serveur.closeAllConnections();
  serveur.close();
});

async function jouerUnePartie(page, options) {
  const joueur = new Joueur(page, options);
  await joueur.ouvrir(adresse);
  await joueur.passerLeFilm();
  await joueur.cliquer('.geant');
  await joueur.attendre(500);
  await joueur.cliquer('.choix .boutons .bouton', 1);
  await joueur.terminer();

  const memoire = await page.evaluate(() => JSON.parse(localStorage.orakis));
  const bilan = await page.locator('#bilan').innerText();
  assert.deepEqual(joueur.erreurs, []);
  assert.equal(memoire.partie, null);
  return { memoire, bilan, textes: joueur.textesLus.join('\n') };
}

test('chez la boulangère, avec deux erreurs dans l’enquête', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const DENTS = [0, 1];
    const EMBAUCHE = [1];
    const DEUX_ERREURS = [0, 2];
    const reponses = [...DENTS, ...EMBAUCHE, ...DEUX_ERREURS];
    const { memoire, bilan, textes } = await jouerUnePartie(page, { chemin: HENOUT, reponses });

    assert.deepEqual(memoire.chemins, ['henout']);
    assert.deepEqual(memoire.gagnes, ['foulard', 'scarabee']);
    assert.match(textes, /C’est un scorpion\. Regarde son pied/);
    assert.match(bilan, /Il t’a fallu l’aide de Nakht/);
  }));

test('chez le scribe, avec la bonne réponse du premier coup', () =>
  avecUnePage(ORDINATEUR, async (page) => {
    const SCORPION = 1;
    const SON_PIED = 3;
    const LE_CACHER = 1;
    const AU_NIL = 1;
    const reponses = [0, SCORPION, SON_PIED, LE_CACHER, AU_NIL];
    const { memoire, bilan } = await jouerUnePartie(page, { chemin: SCRIBE, reponses });

    assert.deepEqual(memoire.gagnes, ['calames', 'couronne', 'scarabee']);
    assert.match(bilan, /Tu as trouvé du premier coup/);
    assert.match(bilan, /Tu as caché l’or avec Nébi/);
    assert.match(bilan, /au bord du Nil/);
  }));

test('avec l’homme au masque, sur un téléphone couché', () =>
  avecUnePage(TELEPHONE_COUCHE, async (page) => {
    const options = { chemin: NAKHT, reponses: [0, 0], erreursAvantLaBonneCarte: 1 };
    const { memoire, textes } = await jouerUnePartie(page, options);

    assert.deepEqual(memoire.chemins, ['nakht']);
    assert.ok(memoire.gagnes.includes('chacal'));
    assert.match(textes, /Un serpent, ça mord\. Cherche la trace de ses dents/);
  }));

test('les mentions s’ouvrent depuis l’accueil, avec le contact', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, {});
    await joueur.ouvrir(adresse);
    await joueur.passerLeFilm();
    await joueur.cliquer('.lien-mentions');
    await joueur.attendre(200);
    const contact = page.locator('#mentions a[href="mailto:contact@vorakis.com"]');
    assert.equal(await contact.count(), 1);

    await joueur.cliquer('#mentions .bouton');
    await joueur.attendre(200);
    assert.equal(await page.locator('#mentions').isVisible(), false);
    assert.deepEqual(joueur.erreurs, []);
  }));

test('une partie d’une ancienne version se reprend où elle s’est arrêtée', () =>
  avecUnePage(TELEPHONE, async (page) => {
    const joueur = new Joueur(page, { chemin: HENOUT });
    const partie = { etape: 8, chemin: 'h', essais: 2, savoirs: ['dents'], indices: [], or: 0 };
    await joueur.ouvrir(adresse, { intro: true, habille: true, partie: { ...partie, cache: 2 } });
    await joueur.cliquer('.geant');
    await joueur.terminer();

    const bilan = await page.locator('#bilan').innerText();
    assert.match(joueur.textesLus[0], /ta première paie/);
    assert.match(bilan, /Tu as trouvé au deuxième essai/);
    assert.match(bilan, /Tu t’es caché dans le sel/);
    assert.deepEqual(joueur.erreurs, []);
  }));
