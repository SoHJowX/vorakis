import { memoire } from './memoire.js';
import { collectionner } from './partie.js';

/*
 * Personne n'aime relire. Ce module retient chaque réplique déjà lue. Quand on rejoue, un bouton
 * les passe jusqu'au prochain geste ou à la prochaine nouveauté. Quand on reprend une partie au
 * milieu d'une scène, elles passent toutes seules.
 */
let avanceRapide = false;

/** Un petit code qui identifie un texte. Plus court à garder que le texte lui-même. */
export function empreinte(texte) {
  let code = 5381;
  for (const lettre of texte) code = (code * 33 + lettre.codePointAt(0)) % 4294967291;
  return code.toString(36);
}

export const dejaLu = (texte) => (memoire.lus ?? []).includes(empreinte(texte));

export const retenirLaLecture = (texte) => collectionner('lus', empreinte(texte));

export function avancerVite() {
  avanceRapide = true;
}

/** Dès que le panneau montre quelque chose, on arrête de passer. */
export function ralentir() {
  avanceRapide = false;
}

export const fautIlPasser = (texte) => avanceRapide && dejaLu(texte);
