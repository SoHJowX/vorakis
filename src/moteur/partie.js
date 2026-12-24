import { garder, memoire } from './memoire.js';

const nouvellePartie = () => ({
  etape: 0,
  chemin: null,
  savoirs: [],
  indices: [],
  essais: 0,
  or: null,
  cachette: null,
  cadeaux: [],
});

/** La partie en cours : l'avancement, les choix et tout ce que le joueur a trouvé. */
export const partie = nouvellePartie();

export function commencerPartie(reprise) {
  Object.assign(partie, nouvellePartie(), structuredClone(reprise));
}

export const enregistrerPartie = () => garder('partie', structuredClone(partie));

export const oublierPartie = () => garder('partie', null);

export function retenirLeChemin(chemin) {
  const connus = memoire.chemins ?? [];
  if (!connus.includes(chemin)) garder('chemins', [...connus, chemin]);
}
