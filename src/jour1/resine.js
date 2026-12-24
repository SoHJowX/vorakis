import { attendre } from '../outils/divers.js';
import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire, montrerReplique } from '../moteur/dialogue.js';
import { creerDessin, ouvrirGrosPlan } from '../moteur/gros-plan.js';
import { afficher } from '../moteur/panneau.js';
import { bruit, voix } from '../moteur/son.js';
import { resine as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';

/** La résine entre par le trou dans le pied : c'est ce qui servira pour la jambe du roi. */
export async function resine() {
  entrerDansLAtelier({ panier: true });
  faireEntrer('nakht', 'calme', { x: '50%' });
  await dire(textes.debut, { x: '50%' });
  viderLaScene();
  await verser();

  faireFace('nakht');
  await dire(textes.fin);
  await apprendre('resine');
}

async function verser() {
  const coulee = creerDessin('resine');
  coulee.classList.add('coulee');
  const grosPlan = ouvrirGrosPlan(creerDessin('pied'), coulee);
  afficher();
  bruit('coule');
  await attendre(1700);
  voix(textes.pied.qui, textes.pied.voix);
  await montrerReplique(textes.pied);
  grosPlan.remove();
}
