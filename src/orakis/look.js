import { garder, memoire } from '../moteur/memoire.js';

export const FOURRURES = {
  ivoire: { clair: '#F6EADA', ombre: '#DDC2BC' },
  sable: { clair: '#EFCB8E', ombre: '#C9985A' },
  rose: { clair: '#F8BFCB', ombre: '#D98CA2' },
  menthe: { clair: '#BDE5CD', ombre: '#8BBFA4' },
  ciel: { clair: '#BFDCF5', ombre: '#8BAFD8' },
  nuit: { clair: '#7A69A8', ombre: '#53457E' },
};

export const COULEURS = {
  violet: { vive: '#7A3CF0', claire: '#BC95FF', cape: '#4A2F6B', ombreCape: '#33204A' },
  turquoise: { vive: '#0E9C9C', claire: '#7FE3DA', cape: '#14555E', ombreCape: '#0C3A42' },
  or: { vive: '#DB981A', claire: '#FFDF85', cape: '#7A5212', ombreCape: '#573A0C' },
  rouge: { vive: '#D63F2C', claire: '#FF9E85', cape: '#7A2130', ombreCape: '#561521' },
  vert: { vive: '#3B974C', claire: '#A8E392', cape: '#1F5A3C', ombreCape: '#143F2A' },
  bleu: { vive: '#2B69D4', claire: '#9DC5FF', cape: '#213F7A', ombreCape: '#162C57' },
};

export const SANS_ACCESSOIRE = '';

/** Tout ce que propose le vestiaire, dans l'ordre d'affichage. */
export const RAYONS = {
  tete: [SANS_ACCESSOIRE, 'lotus', 'perruque', 'nemes', 'foulard', 'calames', 'chacal', 'couronne'],
  cou: [SANS_ACCESSOIRE, 'collier', 'ankh', 'scarabee'],
  couleur: Object.keys(COULEURS),
  fourrure: Object.keys(FOURRURES),
};

const A_GAGNER = ['foulard', 'calames', 'chacal', 'couronne', 'scarabee'];

const LOOK_DE_DEPART = {
  fourrure: 'ivoire',
  couleur: 'violet',
  tete: SANS_ACCESSOIRE,
  cou: SANS_ACCESSOIRE,
};

/** Le look choisi par le joueur. Un article qui n'existe pas est remplacé par celui de départ. */
export const look = Object.fromEntries(
  Object.entries(LOOK_DE_DEPART).map(([rayon, depart]) => {
    const choisi = memoire.look?.[rayon];
    return [rayon, RAYONS[rayon].includes(choisi) ? choisi : depart];
  }),
);

export function changerLook(changements) {
  Object.assign(look, changements);
  garder('look', { ...look });
}

export const estDisponible = (article) =>
  !A_GAGNER.includes(article) || (memoire.gagnes ?? []).includes(article);

/** Débloque un accessoire. Faux si le joueur l'avait déjà. */
export function gagner(accessoire) {
  if (estDisponible(accessoire)) return false;
  garder('gagnes', [...(memoire.gagnes ?? []), accessoire]);
  return true;
}
