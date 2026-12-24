import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { dire } from '../moteur/dialogue.js';
import { choisir, prevenir } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { melanger } from '../outils/divers.js';
import { visite as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';

const BONNES_NOUVELLES = ['convaincu', 'pourMoi', 'pourElle'];

/** Le scribe revient à cause du scarabée. Pour s'en sortir, il faut se servir de ce qu'on sait. */
export async function visite() {
  const { debut, reponses, suites } = textes[partie.or];
  entrerDansLAtelier();
  bruit('lourd', 0.7);
  faireFace('scribe', 'dur');
  await dire(debut);

  partie.scribe = await choisir(null, Object.fromEntries(melanger(Object.entries(reponses))));
  bruit(BONNES_NOUVELLES.includes(partie.scribe) ? 'juste' : 'faux', 0.8);
  if (partie.scribe === 'trahie') faireEntrer('nakht', 'dur', { x: '50%' });
  await dire(suites[partie.scribe]);
  prevenir(textes.souvenirs[partie.scribe], 'souvenir');
  viderLaScene();
}
