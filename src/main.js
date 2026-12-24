import { $ } from './outils/dom.js';
import { ouvrirAccueil } from './ecrans/accueil.js';
import { montrerBilan } from './ecrans/bilan.js';
import { creerBoutonSon } from './ecrans/bouton-son.js';
import { jouerJour1 } from './jour1/index.js';
import { animerLesActeurs } from './moteur/acteurs.js';
import { installerLeCarnet } from './moteur/carnet.js';
import { jouerFilm } from './moteur/cinema.js';
import { installerLesDecors } from './moteur/decor.js';
import { garder, memoire } from './moteur/memoire.js';
import { couperLeSon, prechargerLesSons, sonCoupe } from './moteur/son.js';
import { chargerPose } from './orakis/dessin.js';
import { intro } from './textes/films.js';

installer();
await demarrer();

function installer() {
  prechargerLesSons();
  installerLesDecors();
  installerLeCarnet();
  animerLesActeurs();
  $('#barre').append(creerBoutonSon());
  $('#bouton-accueil').addEventListener('click', () => location.reload());
  couperLeSon(sonCoupe());
}

async function demarrer() {
  chargerPose('calme');
  if (!memoire.intro) {
    await jouerFilm('intro', intro, { sansSon: true });
    garder('intro', true);
  }
  await chargerPose('calme');

  let reprise = await ouvrirAccueil();
  for (;;) {
    await jouerJour1(reprise);
    await montrerBilan();
    reprise = null;
  }
}
