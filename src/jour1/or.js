import { attendreUnClic, creer } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireEntrer, faireFace, faireSortir, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire } from '../moteur/dialogue.js';
import { creerDessin, ouvrirGrosPlan } from '../moteur/gros-plan.js';
import { afficher, choisir, creerTexte, prevenir } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { or as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { gagnerCadeau } from './cadeaux.js';

/** À qui Orakis parle, selon ce qu'il décide de faire de l'or. */
const INTERLOCUTEURS = { fille: 'fille', cacher: 'nakht', scribe: 'scribe' };

/** Il y a de l'or au fond du panier de Nébi : qu'est-ce qu'on en fait ? */
export async function or() {
  entrerDansLAtelier({ panier: true });
  faireEntrer('nakht', 'calme', { x: '50%' });
  await dire(textes.trouve, { x: '50%' });
  viderLaScene();
  await souleverLeTissu();

  faireFace('nakht');
  await dire(textes.debut);
  partie.or = await choisir(textes.question, textes.choix);
  faireSortir('nakht');
  faireEntrer(INTERLOCUTEURS[partie.or], 'calme');
  await dire(textes.suites[partie.or]);
  if (partie.or === 'cacher') {
    bruit('tissu');
    apprendre('scarabee');
  }
  prevenir(textes.souvenirs[partie.or], 'souvenir');
  viderLaScene();
}

async function souleverLeTissu() {
  const tissu = creer('button', 'tissu');
  tissu.setAttribute('aria-label', textes.soulever);
  const grosPlan = ouvrirGrosPlan(creerDessin('or'), tissu);
  afficher(creerTexte(textes.soulever));
  tissu.addEventListener('pointermove', ({ buttons }) => buttons && tissu.click());
  await attendreUnClic({ tissu });

  bruit('tissu');
  tissu.classList.add('souleve');
  await attendre(420);
  bruit('or');
  afficher(creerTexte(textes.scarabee));
  gagnerCadeau('scarabee');
  await attendre(1500);
  grosPlan.remove();
}
