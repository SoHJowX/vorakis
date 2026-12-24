import { creer } from '../outils/dom.js';

/** Des signes simples, dans l'esprit de ceux que gravaient les ouvriers des tombeaux. */
export const MARQUES = {
  oeil: 'M8 46Q50 8 92 46Q50 76 8 46ZM50 32a13 13 0 1 0 .1 0M36 66Q34 84 20 90M62 66Q70 88 90 84',
  lotus:
    'M50 92V58M50 58Q26 54 14 26Q36 32 50 58Q64 32 86 26Q74 54 50 58M50 58Q34 34 50 10Q66 34 50 58',
  barque: 'M6 40Q14 74 50 74Q86 74 94 40M50 74V18M50 22L78 50H50',
  etoile: 'M50 8V92M12 34L88 66M88 34L12 66',
  serpent: 'M10 82H34Q50 82 50 66Q50 50 66 50Q84 50 84 32Q84 14 68 14Q54 14 56 30L68 34',
  soleil: 'M50 14a36 36 0 1 0 .1 0M50 45a5 5 0 1 0 .1 0',
};

export function creerMarque(nom) {
  const marque = creer('i', 'marque');
  marque.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${MARQUES[nom]}" /></svg>`;
  return marque;
}
