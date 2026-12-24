import { $, attendreUnClic, creer, creerImage } from '../outils/dom.js';
import { afficher, creerTexte, montrerFiche } from './panneau.js';

export const creerDessin = (nom) => creerImage(`gros-plans/${nom}.webp`);

/** Montre un dessin en grand au milieu de la scène. À retirer avec remove(). */
export function ouvrirGrosPlan(...elements) {
  const cadre = creer('div', 'gros-plan');
  cadre.append(...elements);
  $('#acteurs').append(cadre);
  return cadre;
}

/** Montre un dessin en grand avec sa fiche, le temps que le joueur la lise. */
export async function regarderDePres(nom, fiche) {
  const cadre = ouvrirGrosPlan(creerDessin(nom));
  await montrerFiche(fiche);
  cadre.remove();
}

/** Étale des dessins comme des cartes { dessin: titre } et donne celui que le joueur touche. */
export async function choisirUneCarte(consigne, titres, dejaVues = []) {
  const table = creer('div', 'cartes');
  const cartes = {};
  for (const [nom, titre] of Object.entries(titres)) {
    const carte = creer('button', 'carte');
    carte.classList.toggle('deja-vu', dejaVues.includes(nom));
    carte.append(creerDessin(nom), creer('span', '', titre));
    cartes[nom] = carte;
  }
  table.classList.toggle('trio', Object.keys(cartes).length === 3);
  table.append(...Object.values(cartes));
  $('#acteurs').append(table);
  afficher(creerTexte(consigne));

  const choix = await attendreUnClic(cartes);
  table.remove();
  return choix;
}
