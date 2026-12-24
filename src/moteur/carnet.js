import { $, creer, relancerAnimation } from '../outils/dom.js';
import { enquete } from '../textes/atelier.js';
import { carnet as textes } from '../textes/interface.js';
import { savoirs } from '../textes/savoirs.js';
import { creerBouton, montrerFiche } from './panneau.js';
import { partie } from './partie.js';
import { bruit } from './son.js';

/** Note une chose vraie sur l'Égypte : elle servira pour l'enquête sur le roi. */
export async function apprendre(savoir) {
  if (!partie.savoirs.includes(savoir)) partie.savoirs.push(savoir);
  compter();
  bruit('savoir', 0.7);
  await montrerFiche(savoirs[savoir], textes.nouveau);
}

/** Note un indice sur la mort de Nébi. Faux si le joueur l'avait déjà. */
export function noterIndice(indice) {
  if (partie.indices.includes(indice)) return false;
  partie.indices.push(indice);
  compter();
  return true;
}

export function compter() {
  const bouton = $('#bouton-carnet');
  $('#bouton-carnet b').textContent = partie.savoirs.length + partie.indices.length;
  relancerAnimation(bouton, 'nouveau');
}

export function creerEntree({ titre, texte }) {
  const entree = creer('div', 'entree');
  entree.append(creer('b', '', titre), creer('p', '', texte));
  return entree;
}

export function installerLeCarnet() {
  $('#bouton-carnet').addEventListener('click', ouvrir);
  addEventListener('keydown', (evenement) => {
    if (evenement.key === 'Escape') fermer();
  });
}

function ouvrir() {
  const carnet = $('#carnet');
  const boutonFermer = creerBouton(textes.fermer);
  boutonFermer.addEventListener('click', () => {
    bruit('clic');
    fermer();
  });

  bruit('page');
  carnet.replaceChildren(
    creer('h2', '', textes.titre),
    ...creerRubrique(textes.indices, partie.indices, enquete.indices),
    ...creerRubrique(textes.savoirs, partie.savoirs, savoirs),
    boutonFermer,
  );
  if (!partie.indices.length && !partie.savoirs.length) {
    boutonFermer.before(creer('p', 'note', textes.vide));
  }
  carnet.hidden = false;
  boutonFermer.focus({ preventScroll: true });
}

function creerRubrique(titre, cles, contenus) {
  if (!cles.length) return [];
  return [creer('h3', '', titre), ...cles.map((cle) => creerEntree(contenus[cle]))];
}

function fermer() {
  $('#carnet').hidden = true;
}
