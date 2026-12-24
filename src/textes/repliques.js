/**
 * Une réplique se lit comme dans une pièce de théâtre : nakht('dit', 'long', 'Bon, au travail.')
 * Le premier mot est la pose du personnage, le deuxième est sa voix (assets/voix/nakht-long.mp3).
 */
const parlerComme = (qui) => (pose, voix, texte) => ({ qui, pose, voix, texte });

export const orakis = parlerComme('orakis');
export const nakht = parlerComme('nakht');
export const henout = parlerComme('henout');
export const baki = parlerComme('baki');
export const scribe = parlerComme('scribe');
export const ouvrier = parlerComme('ouvrier');
export const fille = parlerComme('fille');
