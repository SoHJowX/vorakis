import { creerHasard } from '../../outils/divers.js';

/*
 * Les règles de la course, sans aucun dessin : les tests y font courir un robot.
 * Les distances sont en pixels d'un écran imaginaire où Orakis mesure 230 de haut. Le sol est à 0.
 */
export const LARGEUR_ORAKIS = 92;
const HAUTEUR_ORAKIS = 200;

const GRAVITE = 3900;
const ELAN = 1420; // vitesse de départ d'un saut, vers le haut
const ELAN_RETENU = 520; // ce qui reste si on lâche tout de suite
const HAUTEUR_MINIMALE = 95; // en dessous, un petit saut continue de monter
const TOLERANCE = 0.12; // un saut demandé juste avant d'atterrir compte quand même

export const COUPS_MAX = 3;
export const REPIT = 1.5; // après un coup, on ne peut plus être touché pendant ce temps

/** La taille des obstacles. Une pierre haute passe au-dessus de quelqu'un qui reste au sol. */
export const OBSTACLES = {
  jarre: { largeur: 84, hauteur: 104 },
  briques: { largeur: 128, hauteur: 78 },
  pierre: { largeur: 66, hauteur: 54 },
  chat: { largeur: 74, hauteur: 58 },
};
export const PIERRE_HAUTE = { hauteur: 305, rayon: 30, avance: 640, elan: 560 };
const RAYON_DU_PAIN = 40;

/** Trois lieux, et à la fin de chacun une cachette. Durées en secondes, vitesses par seconde. */
export const LIEUX = [
  { nom: 'atelier', cachette: 'sel', duree: 9.5, vitesse: 470 },
  { nom: 'thebes', cachette: 'marche', duree: 9.5, vitesse: 540 },
  { nom: 'roseaux', cachette: 'nil', duree: 9, vitesse: 600 },
];
/** Combien de temps avant la fin d'un lieu on voit la cachette. */
export const DELAI_POUR_SE_CACHER = 2.8;

const DISTANCE_DE_VUE = 1700;
const DEBUT_DES_CHOSES = 900;

/**
 * Des bouts de parcours, tirés au sort. Chaque chose arrive à un moment, en secondes.
 * arc : des pains au-dessus d'un obstacle ; ligne : des pains au ras du sol.
 */
const MOTIFS = [
  { des: 0, duree: 1.7, choses: [[0.4, 'jarre'], [0.4, 'arc']] },
  { des: 0, duree: 1.7, choses: [[0.4, 'pierre'], [1, 'ligne']] },
  { des: 0, duree: 2, choses: [[0.4, 'briques'], [0.4, 'arc']] },
  { des: 0, duree: 2.1, choses: [[0.9, 'haute'], [0.5, 'ligne']] },
  { des: 1, duree: 2.7, choses: [[0.3, 'jarre'], [0.3, 'arc'], [1.4, 'pierre']] },
  { des: 1, duree: 2, choses: [[0.4, 'chat'], [0.4, 'arc']] },
  { des: 1, duree: 3, choses: [[0.3, 'briques'], [1.7, 'haute'], [1.3, 'ligne']] },
  { des: 2, duree: 2.9, choses: [[0.3, 'pierre'], [1.3, 'jarre'], [1.3, 'arc']] },
  { des: 2, duree: 3.1, choses: [[0.9, 'haute'], [2.3, 'briques'], [2.3, 'arc']] },
]; // prettier-ignore

export function creerCourse(graine) {
  return {
    hasard: creerHasard(graine),
    temps: 0,
    distance: 0,
    hauteur: 0,
    elan: 0,
    appuie: false,
    demande: -1, // quand le dernier saut a été demandé
    sauts: 0,
    coups: 0,
    toucheA: -REPIT,
    pains: 0,
    choses: [],
    dejaPrevu: DEBUT_DES_CHOSES,
    evenements: [],
  };
}

/** Le lieu où se trouve Orakis, et le temps qu'il y reste. */
export function lieuActuel({ temps }) {
  let debut = 0;
  for (const [rang, lieu] of LIEUX.entries()) {
    if (temps < debut + lieu.duree) return { ...lieu, rang, reste: debut + lieu.duree - temps };
    debut += lieu.duree;
  }
  return { ...LIEUX.at(-1), rang: LIEUX.length - 1, reste: 0 };
}

export const estFinie = (course) => course.coups >= COUPS_MAX || lieuActuel(course).reste === 0;

export function appuyer(course) {
  course.appuie = true;
  course.demande = course.temps;
}

export function lacher(course) {
  course.appuie = false;
}

/** Fait avancer la course d'un petit pas de temps, en secondes. */
export function avancer(course, pas) {
  const { vitesse, rang } = lieuActuel(course);
  course.temps += pas;
  course.distance += vitesse * pas;
  sauter(course, pas);
  prevoir(course, rang, vitesse);
  for (const chose of course.choses) bouger(course, chose, pas);
  for (const chose of course.choses) toucher(course, chose);
  course.choses = course.choses.filter(({ x, partie }) => !partie && x > course.distance - 700);
}

function sauter(course, pas) {
  const auSol = course.hauteur === 0;
  if (auSol && course.temps - course.demande <= TOLERANCE) {
    course.elan = ELAN;
    course.demande = -1;
    course.sauts += 1;
    course.evenements.push('saut');
  } else if (auSol) {
    return;
  }
  const lacheTot = !course.appuie && course.hauteur > HAUTEUR_MINIMALE;
  if (lacheTot) course.elan = Math.min(course.elan, ELAN_RETENU);

  course.elan -= GRAVITE * pas;
  course.hauteur = Math.max(0, course.hauteur + course.elan * pas);
  if (course.hauteur === 0) {
    course.elan = 0;
    course.evenements.push('atterrit');
  }
}

/** Prévoit la suite du parcours, un peu plus loin que ce qu'on voit. */
function prevoir(course, rang, vitesse) {
  while (course.dejaPrevu < course.distance + DISTANCE_DE_VUE) {
    const possibles = MOTIFS.filter(({ des }) => des <= rang);
    const motif = possibles[Math.floor(course.hasard() * possibles.length)];
    for (const [moment, type] of motif.choses) {
      placer(course, type, course.dejaPrevu + moment * vitesse);
    }
    course.dejaPrevu += motif.duree * vitesse;
  }
}

const PLACER_LES_PAINS = {
  arc: (x) => [-90, 0, 90].map((d) => ({ x: x + d, y: 290 - Math.abs(d) * 0.55 })),
  ligne: (x) => [0, 100].map((d) => ({ x: x + d, y: 70 })),
};

function placer(course, type, x) {
  if (type in PLACER_LES_PAINS) {
    const pains = PLACER_LES_PAINS[type](x).map((place) => ({ type: 'pain', ...place }));
    course.choses.push(...pains);
  } else {
    course.choses.push({ type, x, y: type === 'haute' ? PIERRE_HAUTE.hauteur : 0 });
  }
}

/** Une pierre haute attend qu'Orakis approche, puis elle arrive par derrière. */
function bouger(course, chose, pas) {
  if (chose.type !== 'haute') return;
  const { vitesse } = lieuActuel(course);
  if (!chose.lancee && chose.x - course.distance < vitesse * 0.45) {
    chose.lancee = true;
    chose.x = course.distance - PIERRE_HAUTE.avance;
    course.evenements.push('haute');
  }
  if (chose.lancee) {
    chose.x += (vitesse + PIERRE_HAUTE.elan) * pas;
    if (chose.x > course.distance + DISTANCE_DE_VUE) chose.partie = true;
  }
}

function toucher(course, chose) {
  if (chose.type === 'pain') {
    if (!ramasse(course, chose)) return;
    chose.partie = true;
    course.pains += 1;
    course.evenements.push('pain');
  } else if (course.temps - course.toucheA > REPIT && seCognent(course, chose)) {
    course.toucheA = course.temps;
    course.coups += 1;
    course.evenements.push(chose.type === 'chat' ? 'chat' : 'touche');
    if (chose.type === 'haute') chose.partie = true;
  }
}

function ramasse({ distance, hauteur }, pain) {
  const assezPres = Math.abs(pain.x - distance) < RAYON_DU_PAIN + LARGEUR_ORAKIS / 2;
  const tropBas = pain.y < hauteur - RAYON_DU_PAIN;
  const tropHaut = pain.y > hauteur + HAUTEUR_ORAKIS + RAYON_DU_PAIN;
  return assezPres && !tropBas && !tropHaut;
}

function seCognent({ distance, hauteur }, { type, x, lancee }) {
  if (type === 'haute') {
    const { rayon, hauteur: vol } = PIERRE_HAUTE;
    const ecart = Math.abs(x - distance);
    return lancee && ecart < LARGEUR_ORAKIS / 2 + rayon && hauteur + HAUTEUR_ORAKIS > vol - rayon;
  }
  const obstacle = OBSTACLES[type];
  const ecart = Math.abs(x - distance);
  return ecart < (obstacle.largeur + LARGEUR_ORAKIS) / 2 - 12 && hauteur < obstacle.hauteur - 10;
}

/** Une étoile pour s'échapper, une pour ne jamais se faire toucher, une pour les pains. */
export const PAINS_POUR_UNE_ETOILE = 20;

export function compterLesEtoiles({ coups, pains }) {
  if (coups >= COUPS_MAX) return 0;
  return 1 + (coups === 0 ? 1 : 0) + (pains >= PAINS_POUR_UNE_ETOILE ? 1 : 0);
}
