import { faireEntrer, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire } from '../moteur/dialogue.js';
import { choisirUneCarte, regarderDePres } from '../moteur/gros-plan.js';
import { choisir } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { chezHenout as textes } from '../textes/matin.js';

const BRUITS = { grain: 'grain', meule: 'pierre' };

/** La boulangère : pourquoi tout le monde a mal aux dents ? */
export async function chezHenout() {
  await dire(textes.debut);
  faireEntrer('orakis', 'calme', { x: '18%' });
  faireEntrer('henout', 'triste', { x: '86%' });
  faireEntrer('baki', 'mal');
  await dire(textes.baki);
  viderLaScene();

  await regarderLesIndices();
  await trouverLaCause();

  bruit('juste');
  await dire(textes.juste);
  await apprendre('dents');
  await dire(textes.fin);
}

async function regarderLesIndices() {
  const { consigne, indices } = textes;
  const titres = Object.fromEntries(
    Object.entries(indices).map(([nom, { titre }]) => [nom, titre]),
  );
  const vus = new Set();
  while (vus.size < Object.keys(indices).length) {
    const nom = await choisirUneCarte(consigne, titres, [...vus]);
    vus.add(nom);
    bruit(BRUITS[nom] ?? 'trouve', 0.7);
    await regarderDePres(nom, indices[nom]);
  }
}

async function trouverLaCause() {
  const { question, causes } = textes;
  const reponses = causes.map(({ texte }) => texte);
  const dejaVues = [];
  for (;;) {
    faireEntrer('orakis', 'pense');
    faireEntrer('henout', 'calme');
    const choix = await choisir(question, reponses, { dejaVues });
    if (causes[choix].juste) return;

    dejaVues.push(choix);
    bruit('faux');
    await dire(causes[choix].erreur);
  }
}
