import { creer } from '../outils/dom.js';
import { chargerAccessoires } from '../orakis/dessin.js';

/** Le dessin d'un accessoire tout seul, pour les cases du vestiaire et les cadeaux. */
export function creerVignette(accessoire) {
  const image = creer('img', 'vignette');
  image.alt = '';
  chargerAccessoires().then(({ tete, cou, boites }) => {
    const dessin = tete[accessoire] ?? cou[accessoire];
    const cadre = `viewBox="${boites[accessoire]}"`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" ${cadre}>${dessin}</svg>`;
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  });
  return image;
}
