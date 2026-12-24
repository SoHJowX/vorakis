import { $, creer, relancerAnimation } from '../outils/dom.js';
import { enquete } from '../textes/atelier.js';
import { carnet as textes } from '../textes/interface.js';
import { savoirs } from '../textes/savoirs.js';
import { memoire } from './memoire.js';
import { creerBouton, prevenir } from './panneau.js';
import { collectionner, partie } from './partie.js';
import { bruit } from './son.js';

/** Note une chose vraie sur l'Égypte. Elle servira le soir, puis pour l'enquête sur le roi. */
export function apprendre(savoir) {
  collectionner('savoirs', savoir);
  if (partie.savoirs.includes(savoir)) return;
  partie.savoirs.push(savoir);
  compter();
  bruit('savoir', 0.6);
  prevenir(savoirs[savoir].titre, 'appris');
}

/** Combien de choses le joueur sait sur l'Égypte, toutes parties confondues. */
export function avancementDuCarnet() {
  const connus = (memoire.savoirs ?? []).filter((savoir) => savoir in savoirs);
  return `${connus.length} / ${Object.keys(savoirs).length}`;
}

/** Le texte de tout ce qu'on sait sur la mort de Nébi : les notes, l'aveu et l'indice du matin. */
export function listerLesIndices() {
  const { zones, aveu, indicesDuMatin } = enquete;
  const indices = Object.entries(partie.notes).map(([zone, note]) => ({
    cle: zone,
    titre: zones[zone].nom,
    texte: zones[zone].notes[note],
    court: zones[zone].notes[note],
  }));
  if (partie.aveu) indices.push({ cle: 'aveu', ...aveu });
  if (partie.etape !== 'chemin' && partie.chemin) {
    indices.push({ cle: 'matin', ...indicesDuMatin[partie.chemin] });
  }
  return indices;
}

export function compter() {
  $('#bouton-carnet b').textContent = partie.savoirs.length + listerLesIndices().length;
  relancerAnimation($('#bouton-carnet'), 'nouveau');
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

  const indices = listerLesIndices();
  bruit('page');
  carnet.replaceChildren(
    creer('h2', '', textes.titre),
    creer('p', 'note', `${textes.collection} ${avancementDuCarnet()}`),
    ...creerRubrique(textes.indices, indices),
    ...creerRubrique(
      textes.savoirs,
      partie.savoirs.map((savoir) => savoirs[savoir]),
    ),
    boutonFermer,
  );
  if (!indices.length && !partie.savoirs.length) {
    boutonFermer.before(creer('p', 'note', textes.vide));
  }
  carnet.hidden = false;
  boutonFermer.focus({ preventScroll: true });
}

function creerRubrique(titre, entrees) {
  return entrees.length ? [creer('h3', '', titre), ...entrees.map(creerEntree)] : [];
}

function fermer() {
  $('#carnet').hidden = true;
}
