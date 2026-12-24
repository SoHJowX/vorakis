import { attendreUnClic } from '../outils/dom.js';
import { faireEntrer, faireFace, faireSortir, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { prechargerFilm } from '../moteur/cinema.js';
import { accrocherZone, creerZone } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import {
  afficher,
  creerBouton,
  creerListe,
  creerReponse,
  creerTexte,
  tamponner,
} from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { enquete as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { gagnerCadeau } from './cadeaux.js';
import { conclure } from './conclusion.js';
import { interrogerLOuvrier } from './temoin.js';
import { observer } from './observation.js';

const ZONES = {
  main: { x: 905, y: 466 },
  yeux: { x: 1104, y: 404, nomAuDessus: true },
  nez: { x: 1130, y: 474 },
  pied: { x: 620, y: 480 },
  sac: { x: 779, y: 372, nomAuDessus: true },
};

/** Au bout de trois mauvaises réponses, l'affaire est classée. Et le scorpion court toujours. */
const ESSAIS = 3;

/** De quoi est mort Nébi, le peintre ? Le joueur observe, écoute, et donne sa propre version. */
export async function enquete() {
  prechargerFilm('legende');
  entrerDansLAtelier({ panier: true });
  faireFace('nakht');
  await dire(textes.debut);
  viderLaScene();

  partie.enquete = await resoudre();
  const { reussie, etoiles } = partie.enquete;
  faireEntrer('nakht', 'calme');
  if (reussie) await annoncerLaVerite(etoiles);
  else await classerLAffaire();
  viderLaScene();
}

async function resoudre() {
  let erreurs = null;
  for (let essai = 1; essai <= ESSAIS; essai += 1) {
    if (erreurs) await commenter(erreurs);
    await examiner();
    erreurs = await conclure();
    if (!erreurs.length) return { reussie: true, etoiles: ESSAIS + 1 - essai };
    bruit('faux');
  }
  return { reussie: false, etoiles: 0 };
}

/** Nakht dit combien de choses sont fausses, jamais lesquelles. */
async function commenter(erreurs) {
  faireFace('nakht');
  await dire(textes.conclusion.erreurs[erreurs.length]);
  const notesFausses = Object.entries(partie.notes).some(
    ([zone, note]) => textes.zones[zone].vraie !== note,
  );
  if (notesFausses) await dire(textes.conclusion.notesFausses);
  viderLaScene();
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
    else await observer(choix);
  }
}

async function choisirOuRegarder() {
  const zones = {};
  for (const [nom, { x, y, nomAuDessus }] of Object.entries(ZONES)) {
    const dejaVue = nom in partie.notes;
    zones[nom] = creerZone(textes.zones[nom].nom, { nomAuDessus, dejaVue });
    accrocherZone(zones[nom], { x, y });
  }

  const temoin = creerReponse('?', textes.parler);
  temoin.classList.toggle('deja-vu', partie.aveu);
  const pret = creerBouton(textes.pret);
  const elements = [creerTexte(textes.consigne), creerListe([temoin])];
  if (Object.keys(partie.notes).length) elements.push(pret);
  afficher(...elements);

  const choix = await attendreUnClic({ ...zones, temoin, pret }, { delai: 200 });
  for (const zone of Object.values(zones)) zone.remove();
  return choix;
}

async function annoncerLaVerite(etoiles) {
  bruit('juste');
  await tamponner(textes.resolue);
  if (etoiles === ESSAIS) gagnerCadeau('couronne');
  const [verdict, ...suite] = textes.juste;
  await dire(verdict);
  apprendre('piqure');
  await finirAvecLOuvrier(suite);
}

async function classerLAffaire() {
  await tamponner(textes.classee, 'ratee');
  const [verdict, ...suite] = textes.echec;
  await dire(verdict);
  await finirAvecLOuvrier(suite);
}

async function finirAvecLOuvrier(repliques) {
  faireSortir('nakht');
  faireFace('ouvrier');
  await dire(repliques);
}
