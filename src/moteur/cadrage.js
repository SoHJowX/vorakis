import { borner } from '../outils/divers.js';

/** Largeur d'une image de film divisée par sa hauteur. */
const FORMAT = 16 / 9;

/**
 * Sur un téléphone tenu droit, un film tout en largeur est minuscule. La caméra zoome donc sur
 * l'action et la suit, plan par plan.
 *
 * Un cadrage est une liste de plans : [debut, x, zoom, xFin?]
 *   debut : quand le plan commence, en secondes
 *   x : ce qu'il faut garder au milieu, de 0 (bord gauche) à 1 (bord droit)
 *   zoom : de 0 (toute l'image, avec du noir autour) à 1 (l'image remplit le cadre)
 *   xFin : où regarde la caméra à la fin du plan, si elle bouge
 */
export function calculerLeCadrage(cadrage, instant, { largeur, hauteur }) {
  const rang = Math.max(
    0,
    cadrage.findLastIndex(([debut]) => debut <= instant),
  );
  const [debut, x, zoom, xFin = x] = cadrage[rang];
  const fin = cadrage[rang + 1]?.[0] ?? debut + 10;
  const part = borner((instant - debut) / (fin - debut), 0, 1);
  const regard = x + (xFin - x) * part * part * (3 - 2 * part); // départ et arrivée en douceur

  const plein = Math.max(1, (hauteur * FORMAT) / largeur);
  const echelle = 1 + (plein - 1) * zoom;
  const visible = 1 / echelle;
  const gauche = borner(regard - visible / 2, 0, 1 - visible);
  return { echelle, gauche };
}

/** Donne la fonction qui replace la vidéo dans son cadre à chaque image. */
export function suivreLeCadrage(cadrage, cadre, video) {
  return (instant) => {
    const { clientWidth: largeur, clientHeight: hauteur } = cadre;
    if (!largeur) return;
    const { echelle, gauche } = calculerLeCadrage(cadrage, instant, { largeur, hauteur });
    video.style.width = `${echelle * 100}%`;
    video.style.left = `${-gauche * echelle * 100}%`;
  };
}
