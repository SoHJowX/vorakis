import { attendreUnClic } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireEntrer, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { jouerFilm } from '../moteur/cinema.js';
import { montrerDecor } from '../moteur/decor.js';
import { dire, questionner } from '../moteur/dialogue.js';
import { afficher, annoncer, creerBouton, creerNote } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { legende } from '../textes/films.js';
import { soir as textes } from '../textes/soir.js';

/** Au bord du Nil, Nakht raconte la légende d'Osiris. Le joueur devine la suite. */
export async function soir() {
  montrerDecor('nil');
  reglerMusique({ volume: 0.4, clarte: 900, transition: 2 });
  await annoncer(textes.annonce.titre, { sousTitre: textes.annonce.sousTitre, secondes: 2 });
  await attendre(500);
  sInstaller();
  await dire(textes.debut);

  const lancer = creerBouton(textes.lancer);
  afficher(lancer, creerNote(textes.conseil));
  await attendreUnClic({ lancer });
  bruit('clic');
  viderLaScene();
  afficher();
  reglerMusique({ volume: 0, clarte: 700, transition: 0.4 }); // le film a sa propre musique
  partie.paris = await jouerFilm(legende);
}

/** Le joueur pose toutes les questions qu'il veut sur l'histoire. */
export async function questions() {
  montrerDecor('nil');
  reglerMusique({ volume: 0.36, clarte: 900, transition: 2 });
  sInstaller();
  apprendre('horus');
  await questionner(textes.question, textes.questions, textes.suite);
}

export function sInstaller() {
  faireEntrer('orakis', 'biere', { x: '30%' });
  faireEntrer('nakht', 'biere', { x: '72%', hauteur: '80%' });
}
