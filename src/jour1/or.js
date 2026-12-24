import { faireEntrer, faireFace, faireSortir, viderLaScene } from '../moteur/acteurs.js';
import { dire } from '../moteur/dialogue.js';
import { regarderDePres } from '../moteur/gros-plan.js';
import { choisir } from '../moteur/panneau.js';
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
  await trouverLeScarabee();

  faireFace('nakht');
  await dire(textes.debut);
  partie.or = await choisir(textes.question, textes.choix);
  faireSortir('nakht');
  faireEntrer(INTERLOCUTEURS[partie.or], 'calme');
  await dire(textes.suites[partie.or]);
  if (partie.or === 'cacher') bruit('tissu');

  viderLaScene();
  faireFace('nakht');
  await dire(textes.fin);
}

async function trouverLeScarabee() {
  bruit('or');
  await regarderDePres('or', textes.scarabee);
  gagnerCadeau('scarabee');
}
