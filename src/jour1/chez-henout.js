import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire, repondre } from '../moteur/dialogue.js';
import { etalerLesCartes, examinerLesCartes, montrerDesCartes } from '../moteur/gros-plan.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { chezHenout as textes } from '../textes/matin.js';

/** La boulangère : pourquoi tout le monde a mal aux dents ? */
export async function chezHenout() {
  await dire(textes.debut);
  faireEntrer('orakis', 'calme', { x: '18%' });
  faireEntrer('henout', 'triste', { x: '86%' });
  faireEntrer('baki', 'mal');
  await dire(textes.baki);
  viderLaScene();

  await trouverLesCauses();

  bruit('juste');
  await dire(textes.juste);
  apprendre('dents');
  partie.conseil = (await repondre(null, textes.conseils)).cle;
  await dire(textes.fin);
}

async function trouverLesCauses() {
  let { table, cartes } = etalerLesIndices();
  await examinerLesCartes(cartes, textes.indices, textes);
  for (;;) {
    const choisies = await montrerDesCartes(cartes, textes.question, textes.causes.length);
    table.remove();
    faireFace('henout');
    const fausse = choisies.find((nom) => !textes.causes.includes(nom));
    if (!fausse) return;

    bruit('faux');
    await dire(textes.erreurs[fausse]);
    viderLaScene();
    ({ table, cartes } = etalerLesIndices());
  }
}

const etalerLesIndices = () =>
  etalerLesCartes(
    Object.fromEntries(Object.entries(textes.indices).map(([nom, { titre }]) => [nom, titre])),
  );
