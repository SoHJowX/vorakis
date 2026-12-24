import { $, creer, creerImage } from '../outils/dom.js';
import { borner } from '../outils/divers.js';

/** Taille des photos. Les positions des objets et des zones sont données dans ce repère. */
const LARGEUR = 1672;
const HAUTEUR = 941;

/** Le point de chaque photo qui doit rester visible, quelle que soit la forme de l'écran. */
const POINTS_FORTS = {
  thebes: [800, 520],
  atelier: [866, 505],
  nil: [600, 480],
  roseaux: [840, 480],
};

const scene = $('#scene');
const objets = $('#objets');
const photos = {};

let decorActuel = null;
let cadrage = { echelle: 1, x: 0, y: 0 };

export function installerLesDecors() {
  for (const nom of Object.keys(POINTS_FORTS)) {
    photos[nom] = creerImage(`decors/${nom}.jpg`, 'decor');
    $('#decors').append(photos[nom]);
  }
  new ResizeObserver(recadrer).observe(scene);
}

/** Agrandit une photo pour remplir un cadre, sans jamais montrer ses bords. */
export function cadrer(element, largeur, hauteur, [pointX, pointY]) {
  const echelle = Math.max(largeur / LARGEUR, hauteur / HAUTEUR);
  const x = borner(largeur / 2 - pointX * echelle, largeur - LARGEUR * echelle, 0);
  const y = borner(hauteur / 2 - pointY * echelle, hauteur - HAUTEUR * echelle, 0);
  element.style.transform = `translate(${x}px, ${y}px) scale(${echelle})`;
  return { echelle, x, y };
}

function recadrer() {
  for (const [nom, photo] of Object.entries(photos)) {
    const resultat = cadrer(photo, scene.clientWidth, scene.clientHeight, POINTS_FORTS[nom]);
    if (nom === decorActuel) {
      cadrage = resultat;
      objets.style.transform = photo.style.transform;
    }
  }
  for (const zone of scene.querySelectorAll('.zone[data-x]')) placerZone(zone);
}

export function montrerDecor(nom) {
  decorActuel = nom;
  for (const [autre, photo] of Object.entries(photos)) {
    photo.classList.toggle('visible', autre === nom);
  }
  objets.replaceChildren();
  recadrer();
}

export function poserObjet(nom, { x, y, largeur }) {
  const objet = creerImage(`objets/${nom}.webp`);
  Object.assign(objet.style, { left: `${x}px`, top: `${y}px`, width: `${largeur}px` });
  objets.append(objet);
  return objet;
}

/** Crée un bouton rond à toucher, avec son nom au-dessus ou en dessous. */
export function creerZone(nom, { nomAuDessus = false, dejaVue = false } = {}) {
  const zone = creer('button', 'zone');
  zone.classList.toggle('nom-au-dessus', nomAuDessus);
  zone.classList.toggle('deja-vu', dejaVue);
  zone.append(creer('span', '', nom));
  return zone;
}

/** Accroche une zone à un point de la photo : elle le suit quand l'écran change de taille. */
export function accrocherZone(zone, { x, y }) {
  zone.dataset.x = x;
  zone.dataset.y = y;
  $('#acteurs').append(zone);
  placerZone(zone);
}

function placerZone(zone) {
  zone.style.left = `${cadrage.x + zone.dataset.x * cadrage.echelle}px`;
  zone.style.top = `${cadrage.y + zone.dataset.y * cadrage.echelle}px`;
}
