import { garder, memoire } from './memoire.js';
import { VERSION } from './sauvegarde.js';

const nouvellePartie = () => ({
  version: VERSION,
  etape: null, // le nom de la scène en cours
  chemin: null, // à qui Orakis a demandé du travail
  conseil: null, // ce qu'il a conseillé à Henout ou au scribe
  marque: null, // le signe qui lui sert de signature
  savoirs: [], // ce qu'il a appris sur l'Égypte
  notes: {}, // ce que le joueur a noté sur le corps : { pied: 'unTrou' }
  aveu: false, // l'ouvrier a dit la vérité
  enquete: null, // { reussie, etoiles, cause }
  or: null, // ce qu'il a fait du scarabée
  course: null, // { etoiles, pains, attrape }
  cachette: null, // où il s'est caché
  scribe: null, // comment s'est passée la visite du scribe
  paris: null, // combien de paris gagnés pendant la légende
  paie: null, // { justes, questions, pains }
  soupcon: null, // qui a tué Baki, à son avis
  cadeaux: [], // les accessoires gagnés pendant cette partie
});

/** La partie en cours : l'avancement, les choix et tout ce que le joueur a trouvé. */
export const partie = nouvellePartie();

export function commencerPartie(reprise) {
  Object.assign(partie, nouvellePartie(), structuredClone(reprise));
}

export const enregistrerPartie = () => garder('partie', structuredClone(partie));

export const oublierPartie = () => garder('partie', null);

/** Ajoute un élément à une liste gardée d'une partie à l'autre. Faux s'il y était déjà. */
export function collectionner(cle, element) {
  const liste = memoire[cle] ?? [];
  if (liste.includes(element)) return false;
  garder(cle, [...liste, element]);
  return true;
}
