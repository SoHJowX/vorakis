import { creer } from '../outils/dom.js';
import { chargerPose, dessinerOrakis, numeroDImage } from './dessin.js';

const RYTHME = 70;

/**
 * Un Orakis animé, hors de la partie : accueil, vestiaire et écran de fin.
 * reagir(pose, duree) lui fait prendre une pose, puis il revient à sa pose de repos.
 */
export function creerOrakisVivant(repos = 'calme') {
  const element = creer('canvas', 'heros');
  let pose = repos;
  let debut = performance.now();
  let finDeLaReaction = Infinity;
  chargerPose(repos);

  const horloge = setInterval(() => {
    if (!element.isConnected) {
      clearInterval(horloge);
      return;
    }
    const maintenant = performance.now();
    if (maintenant > finDeLaReaction) {
      pose = repos;
      debut = maintenant - 400; // saute l'arrivée dans la pose : il la connaît déjà
      finDeLaReaction = Infinity;
    }
    dessinerOrakis(element, pose, numeroDImage(maintenant - debut));
  }, RYTHME);

  async function reagir(nouvellePose, duree = 1500) {
    await chargerPose(nouvellePose);
    pose = nouvellePose;
    debut = performance.now();
    finDeLaReaction = debut + duree;
  }

  return { element, reagir };
}
