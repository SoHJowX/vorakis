import { attendre } from '../outils/divers.js';
import { faireFace } from '../moteur/acteurs.js';
import { dire } from '../moteur/dialogue.js';
import { annoncer, choisir } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { entretien as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';

/** Nakht embauche Orakis. S'il l'a déjà testé le matin, il ne lui pose pas de questions. */
export async function entretien() {
  entrerDansLAtelier();
  reglerMusique({ volume: 0.38, clarte: 900 });
  await attendre(300);
  faireFace('nakht');

  if (partie.chemin !== 'nakht') await passerLEntretien();
  await dire(textes.roi);
  bruit('fanfare', 0.8);
  await annoncer(textes.annonce);
  await attendre(500);
}

async function passerLEntretien() {
  await dire(textes.arrivee[partie.chemin]);
  await dire(textes.question);
  const reponses = textes.choix.map(({ texte }) => texte);
  const choix = await choisir(null, reponses);
  await dire(textes.choix[choix].reponse);
}
