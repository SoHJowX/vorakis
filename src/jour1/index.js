import { $ } from '../outils/dom.js';
import { viderLaScene } from '../moteur/acteurs.js';
import { compter } from '../moteur/carnet.js';
import { afficher } from '../moteur/panneau.js';
import { commencerPartie, enregistrerPartie, oublierPartie, partie } from '../moteur/partie.js';
import { chargerPose } from '../orakis/dessin.js';
import { arrivee } from './arrivee.js';
import { chemin } from './chemin.js';
import { couteau } from './couteau.js';
import { enquete } from './enquete.js';
import { entretien } from './entretien.js';
import { lendemain } from './lendemain.js';
import { or } from './or.js';
import { resine } from './resine.js';
import { soir } from './soir.js';
import { tete } from './tete.js';

/** Les étapes du jour 1, dans l'ordre. La partie est enregistrée au début de chacune. */
const ETAPES = [arrivee, chemin, entretien, tete, enquete, or, resine, couteau, soir, lendemain];

const POSES = ['calme', 'dit', 'hein', 'pense', 'montre', 'rate', 'etoile', 'biere', 'dit-biere'];

/** Joue le jour 1 depuis le début, ou reprend la partie enregistrée. */
export async function jouerJour1(reprise) {
  commencerPartie(reprise);
  $('#jour').textContent = 'Jour 1';
  $('#barre').classList.add('visible');
  compter();
  for (const pose of POSES) chargerPose(pose);

  for (; partie.etape < ETAPES.length; partie.etape += 1) {
    enregistrerPartie();
    viderLaScene();
    afficher();
    await ETAPES[partie.etape]();
  }

  oublierPartie();
  viderLaScene();
  afficher();
}
