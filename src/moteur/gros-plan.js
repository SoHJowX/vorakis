import { $, attendreUnClic, creer, creerImage } from '../outils/dom.js';
import { borner } from '../outils/divers.js';
import { creerEntree } from './carnet.js';
import { afficher, creerBouton, creerNote, creerTexte, montrerDuDoigt } from './panneau.js';
import { bruit } from './son.js';

export const creerDessin = (nom) => creerImage(`gros-plans/${nom}.webp`);

/** Montre un dessin en grand au milieu de la scène. À retirer avec remove(). */
export function ouvrirGrosPlan(...elements) {
  const cadre = creer('div', 'gros-plan');
  cadre.append(...elements);
  $('#acteurs').append(cadre);
  return cadre;
}

/** Plonge un gros plan dans le noir : on ne voit que ce qu'éclaire la lampe, au bout du doigt. */
export function eclairerALaLampe(cadre) {
  const obscurite = creer('div', 'obscurite');
  cadre.append(obscurite);
  const suivre = ({ clientX, clientY }) => {
    const { left, top, width, height } = cadre.getBoundingClientRect();
    obscurite.classList.add('en-main');
    obscurite.style.setProperty('--x', `${borner((clientX - left) / width, 0, 1) * 100}%`);
    obscurite.style.setProperty('--y', `${borner((clientY - top) / height, 0, 1) * 100}%`);
  };
  obscurite.addEventListener('pointerdown', (evenement) => {
    obscurite.setPointerCapture(evenement.pointerId);
    suivre(evenement);
  });
  obscurite.addEventListener('pointermove', suivre);
}

/** Étale des dessins comme des cartes : { dessin: titre }. Rend la table et les boutons. */
export function etalerLesCartes(titres) {
  const table = creer('div', 'cartes');
  const cartes = Object.fromEntries(
    Object.entries(titres).map(([nom, titre]) => {
      const carte = creer('button', 'carte');
      carte.append(creerDessin(nom), creer('span', '', titre));
      return [nom, carte];
    }),
  );
  table.classList.toggle('trio', Object.keys(cartes).length === 3);
  table.append(...Object.values(cartes));
  $('#acteurs').append(table);
  return { table, cartes };
}

/**
 * Le joueur touche les cartes une par une, et lit leur texte dans le panneau. Quand il a tout vu,
 * il peut passer à la suite.
 * @param {Record<string, { titre: string, texte: string, bruit?: string }>} indices
 */
export async function examinerLesCartes(cartes, indices, { consigne, suite }) {
  const vues = new Set();
  const continuer = creerBouton(suite);
  afficher(creerTexte(consigne));
  for (;;) {
    const choix = await attendreUnClic({ ...cartes, continuer }, { delai: 150 });
    if (choix === 'continuer') {
      bruit('clic');
      return;
    }
    for (const [nom, carte] of Object.entries(cartes)) {
      carte.classList.toggle('choisie', nom === choix);
    }
    vues.add(choix);
    cartes[choix].classList.add('deja-vu');
    bruit(indices[choix].bruit ?? 'trouve', 0.7);

    const reste = Object.keys(cartes).length - vues.size;
    afficher(creerEntree(indices[choix]), reste ? creerNote(consigne) : continuer);
  }
}

/** Le joueur montre plusieurs cartes qui vont ensemble. Donne leurs noms. */
export async function montrerDesCartes(cartes, consigne, combien) {
  for (const carte of Object.values(cartes)) carte.classList.remove('choisie', 'deja-vu');
  afficher(creerTexte(consigne));
  const rangs = await montrerDuDoigt(Object.values(cartes), combien);
  return rangs.map((rang) => Object.keys(cartes)[rang]);
}
