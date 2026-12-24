import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { dire } from '../moteur/dialogue.js';
import { couteau as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { inciser } from './incision.js';

/** C'est toujours le nouveau qui ouvre le ventre du mort. */
export async function couteau() {
  entrerDansLAtelier();
  faireFace('nakht', 'couteau');
  await dire(textes.debut);
  viderLaScene();
  await inciser();
}
