import { attendreUnClic } from '../outils/dom.js';
import { faireEntrer, faireFace, faireSortir, viderLaScene } from '../moteur/acteurs.js';
import { apprendre, noterIndice } from '../moteur/carnet.js';
import { prechargerFilm } from '../moteur/cinema.js';
import { accrocherZone, creerZone } from '../moteur/decor.js';
import { dire, questionner } from '../moteur/dialogue.js';
import { regarderDePres } from '../moteur/gros-plan.js';
import {
  afficher,
  choisir,
  creerBouton,
  creerListe,
  creerReponse,
  creerTexte,
  montrerFiche,
} from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { enquete as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { gagnerCadeau } from './cadeaux.js';

const ZONES = {
  main: { x: 905, y: 466 },
  yeux: { x: 1118, y: 445, nomAuDessus: true },
  pied: { x: 620, y: 480 },
  sac: { x: 779, y: 372, nomAuDessus: true },
};
const COUPABLE = 'scorpion';
const PREUVE = 'pied';

/** Après deux erreurs, Nakht donne la réponse : on compte trois essais. */
const ERREURS_MAX = 2;

/** De quoi est mort Nébi, le peintre ? */
export async function enquete() {
  prechargerFilm('legende');
  entrerDansLAtelier({ panier: true });
  faireFace('nakht');
  await dire(textes.debut);
  viderLaScene();
  bruit('lourd', 0.7);

  partie.essais = await resoudre();
  if (partie.essais === 1) gagnerCadeau('couronne');

  await apprendre('piqure');
  faireSortir('nakht');
  faireEntrer('ouvrier', 'calme');
  await dire(textes.fin);
  viderLaScene();
}

/** Donne le nombre d'essais qu'il a fallu. */
async function resoudre() {
  for (let essai = 1; ; essai += 1) {
    await examiner();
    faireEntrer('orakis', 'pense');
    faireEntrer('nakht', 'calme');

    const erreur = await accuser();
    if (!erreur) {
      bruit('juste');
      await dire(textes.juste);
      return essai;
    }

    bruit('faux');
    await dire(textes.erreurs[erreur]);
    if (essai === ERREURS_MAX) {
      await dire(textes.explication);
      return essai + 1;
    }
    viderLaScene();
  }
}

/** Le joueur donne sa réponse et sa preuve. Rend l'erreur commise, ou null si tout est juste. */
async function accuser() {
  const coupable = await choisir(textes.question, textes.coupables);
  if (coupable !== COUPABLE) return coupable;

  const indices = Object.fromEntries(
    partie.indices.map((indice) => [indice, textes.indices[indice].titre]),
  );
  const preuve = await choisir(textes.preuve, indices);
  return preuve === PREUVE ? null : 'preuve';
}

/** On regarde le corps et on parle à l'ouvrier, dans l'ordre qu'on veut. */
async function examiner() {
  for (;;) {
    const choix = await choisirOuRegarder();
    if (choix === 'pret') {
      bruit('clic');
      return;
    }
    if (choix === 'temoin') await interrogerLOuvrier();
    else await regarder(choix);
  }
}

async function choisirOuRegarder() {
  const connu = (indice) => partie.indices.includes(indice);

  const zones = {};
  for (const [nom, { x, y, nomAuDessus }] of Object.entries(ZONES)) {
    zones[nom] = creerZone(textes.indices[nom].titre, { nomAuDessus, dejaVue: connu(nom) });
    accrocherZone(zones[nom], { x, y });
  }

  const temoin = creerReponse('?', textes.parler);
  temoin.classList.toggle('deja-vu', connu('temoin'));
  const pret = creerBouton(textes.pret);
  pret.disabled = !(connu(PREUVE) && connu('temoin'));
  pret.hidden = !connu(PREUVE) && !connu('temoin');
  afficher(creerTexte(textes.consigne), creerListe([temoin]), pret);

  const choix = await attendreUnClic({ ...zones, temoin, pret });
  for (const zone of Object.values(zones)) zone.remove();
  return choix;
}

async function interrogerLOuvrier() {
  const { debut, demande, questions, suite } = textes.ouvrier;
  bruit('clic');
  faireFace('ouvrier');
  await dire(debut);
  await questionner(demande, questions, suite);
  viderLaScene();
  noterIndice('temoin');
  bruit('trouve', 0.8);
  await montrerFiche(textes.indices.temoin);
}

async function regarder(nom) {
  bruit(noterIndice(nom) ? 'trouve' : 'page', 0.8);
  await regarderDePres(nom, textes.indices[nom]);
}
