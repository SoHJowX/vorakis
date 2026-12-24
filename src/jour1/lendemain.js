import { $ } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireFace } from '../moteur/acteurs.js';
import { dire } from '../moteur/dialogue.js';
import { annoncer } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { lendemain as textes } from '../textes/soir.js';
import { entrerDansLAtelier } from './atelier.js';

/** Baki est mort et le roi s'est cassé la jambe : la suite au jour 2. */
export async function lendemain() {
  entrerDansLAtelier({ corps: 'corps-baki' });
  reglerMusique({ volume: 0.36, clarte: 800 });
  bruit('gong');
  $('#jour').textContent = 'Jour 2';
  await annoncer(textes.annonce.titre, { sousTitre: textes.annonce.sousTitre, secondes: 2.2 });
  await attendre(500);

  faireFace('nakht');
  await dire(textes.debut);
  await dire(partie.chemin === 'henout' ? textes.bakiConnu : textes.bakiInconnu);
  await dire(textes.fin);

  bruit('gong');
  reglerMusique({ volume: 0.7, clarte: 16000, transition: 0.5 });
  await annoncer(textes.aSuivre, { secondes: 2.6 });
  await attendre(1000);
}
