import { $ } from '../outils/dom.js';
import { viderLaScene } from '../moteur/acteurs.js';
import { compter } from '../moteur/carnet.js';
import { effacerLesMessages } from '../moteur/dialogue.js';
import { avancerVite } from '../moteur/lecture.js';
import { afficher } from '../moteur/panneau.js';
import { commencerPartie, enregistrerPartie, oublierPartie, partie } from '../moteur/partie.js';
import { chargerPose } from '../orakis/dessin.js';
import { arrivee } from './arrivee.js';
import { cachette } from './cachette.js';
import { chemin } from './chemin.js';
import { couteau } from './couteau.js';
import { enquete } from './enquete.js';
import { entretien } from './entretien.js';
import { fuite } from './fuite.js';
import { lendemain } from './lendemain.js';
import { or } from './or.js';
import { paie } from './paie.js';
import { resine } from './resine.js';
import { questions, soir } from './soir.js';
import { tete } from './tete.js';
import { visite } from './visite.js';

/** Les étapes du jour 1, dans l'ordre. La partie retient le nom de celle qui est en cours. */
const ETAPES = {
  arrivee,
  chemin,
  entretien,
  tete,
  enquete,
  or,
  resine,
  couteau,
  fuite,
  cachette,
  visite,
  soir,
  questions,
  paie,
  lendemain,
};

const POSES = ['calme', 'dit', 'hein', 'pense', 'montre', 'rate', 'etoile', 'biere', 'dit-biere'];

/** Joue le jour 1 depuis le début, ou reprend la partie enregistrée. */
export async function jouerJour1(reprise) {
  commencerPartie(reprise);
  $('#jour').textContent = 'Jour 1';
  $('#barre').classList.add('visible');
  compter();
  for (const pose of POSES) chargerPose(pose);

  const noms = Object.keys(ETAPES);
  const debut = Math.max(0, noms.indexOf(partie.etape));
  for (const nom of noms.slice(debut)) {
    const interrompue = nom === partie.etape;
    partie.etape = nom;
    enregistrerPartie();
    viderLaScene();
    afficher();
    if (interrompue) avancerVite();
    await ETAPES[nom]();
  }

  oublierPartie();
  effacerLesMessages();
  viderLaScene();
  afficher();
}
