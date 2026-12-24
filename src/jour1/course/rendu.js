import { creer, creerImage } from '../../outils/dom.js';
import { borner, entreDeux } from '../../outils/divers.js';
import { preparerLesImages } from '../../orakis/dessin.js';
import { LIEUX, OBSTACLES, PIERRE_HAUTE, REPIT } from './regles.js';

/* L'écran imaginaire de la course fait au moins cette taille : Orakis y mesure 230 de haut. */
const HAUTEUR_VUE = 860;
const LARGEUR_VUE = 880;
const SOL = 0.855; // hauteur des pieds dans l'image, de haut en bas
const DENSITE_MAX = 2;

const TAILLE_ORAKIS = 300;
const PIEDS_D_ORAKIS = 0.96; // où sont ses pieds dans son dessin, de haut en bas
const IMAGES_DE_COURSE = 8;
const RYTHME_DE_COURSE = 0.055;

const POURSUIVANTS = [
  { feuille: 1, recul: 70, taille: 330, sol: 6, decalage: 0 },
  { feuille: 2, recul: 200, taille: 345, sol: -14, decalage: 3 },
  { feuille: 1, recul: 330, taille: 322, sol: 10, decalage: 5 },
];

const DUREE_DU_FONDU = 0.5;

/** Prépare le canvas de la course et tout ce qu'il dessine. */
export async function creerRendu() {
  const toile = creer('canvas', 'course');
  const [court, saut] = await Promise.all([
    preparerLesImages('court', TAILLE_ORAKIS * DENSITE_MAX),
    preparerLesImages('saut', TAILLE_ORAKIS * DENSITE_MAX),
  ]);
  const images = {
    court,
    saut,
    pain: creerImage('objets/pain.webp'),
    haute: creerImage('objets/pierre.webp'),
    ...Object.fromEntries(
      Object.keys(OBSTACLES)
        .filter((type) => type !== 'chat')
        .map((type) => [type, creerImage(`objets/${type}.webp`)]),
    ),
    chat: creerImage('passants/chat.webp'),
    lieux: Object.fromEntries(LIEUX.map(({ nom }) => [nom, creerImage(`course/${nom}.webp`)])),
    1: creerImage('poursuivants/1.webp'),
    2: creerImage('poursuivants/2.webp'),
  };
  const poussieres = [];
  const pinceau = toile.getContext('2d');
  const dessiner = (course, lieu) => {
    const vue = ajuster(toile, pinceau);
    dessinerLeLieu(pinceau, vue, course, lieu, images.lieux);
    dessinerLesPoursuivants(pinceau, vue, course, images);
    for (const chose of course.choses) dessinerUneChose(pinceau, vue, course, chose, images);
    dessinerOrakis(pinceau, vue, course, images);
    dessinerLaPoussiere(pinceau, vue, course, poussieres);
  };
  return { toile, dessiner, poussiere: (combien) => soulever(poussieres, combien) };
}

/** Règle la taille du canvas et son échelle. Donne la taille de l'écran imaginaire. */
function ajuster(toile, pinceau) {
  const densite = Math.min(devicePixelRatio, DENSITE_MAX);
  const largeur = Math.round(toile.clientWidth * densite);
  const hauteur = Math.round(toile.clientHeight * densite);
  if (toile.width !== largeur || toile.height !== hauteur) {
    toile.width = largeur;
    toile.height = hauteur;
  }
  const echelle = Math.min(hauteur / HAUTEUR_VUE, largeur / LARGEUR_VUE);
  pinceau.setTransform(echelle, 0, 0, echelle, 0, 0);
  const vue = { largeur: largeur / echelle, hauteur: hauteur / echelle };
  vue.sol = vue.hauteur * SOL;
  vue.orakis = borner(vue.largeur * 0.3, 270, 460);
  return vue;
}

function dessinerLeLieu(pinceau, vue, course, { rang, duree, reste, nom }, decors) {
  defiler(pinceau, vue, course, decors[nom]);
  const depuisLeDebut = duree - reste;
  if (rang > 0 && depuisLeDebut < DUREE_DU_FONDU) {
    pinceau.globalAlpha = 1 - depuisLeDebut / DUREE_DU_FONDU;
    defiler(pinceau, vue, course, decors[LIEUX[rang - 1].nom]);
    pinceau.globalAlpha = 1;
  }
}

/** Répète un décor à l'infini, une fois sur deux en miroir pour cacher le raccord. */
function defiler(pinceau, vue, { distance }, decor) {
  if (!decor.naturalWidth) return; // pas encore chargé
  const largeur = (decor.naturalWidth * vue.hauteur) / decor.naturalHeight;
  let numero = Math.floor(distance / largeur);
  for (let x = numero * largeur - distance; x < vue.largeur; x += largeur) {
    pinceau.save();
    pinceau.translate(numero % 2 ? x + largeur : x, 0);
    if (numero % 2) pinceau.scale(-1, 1);
    pinceau.drawImage(decor, 0, 0, largeur + 1, vue.hauteur);
    pinceau.restore();
    numero += 1;
  }
}

function dessinerLesPoursuivants(pinceau, vue, { temps, coups }, images) {
  // ils se rapprochent à chaque coup reçu, et dès que la course commence
  const approche = borner(temps * 260 - 420, -420, 0) + coups * 42;
  const serre = Math.min(1, vue.orakis / 420); // sur un téléphone, ils courent plus près
  for (const { feuille, recul, taille, sol, decalage } of POURSUIVANTS) {
    const planche = images[feuille];
    const largeurImage = planche.naturalWidth / IMAGES_DE_COURSE;
    const image = (Math.floor(temps / 0.065) + decalage) % IMAGES_DE_COURSE;
    const largeur = (taille * largeurImage) / (planche.naturalHeight || 1);
    const x = vue.orakis - 185 - (recul - 70) * serre + approche - largeur / 2;
    dessinerUneOmbre(pinceau, x + largeur / 2, vue.sol + sol, 90);
    pinceau.drawImage(
      planche,
      image * largeurImage,
      0,
      largeurImage,
      planche.naturalHeight,
      x,
      vue.sol + sol - taille * 0.97,
      largeur,
      taille,
    );
  }
}

function dessinerUneChose(pinceau, vue, course, chose, images) {
  const x = vue.orakis + chose.x - course.distance;
  if (chose.type === 'haute') dessinerUnePierreHaute(pinceau, vue, { ...chose, x }, course, images);
  else if (x < -200 || x > vue.largeur + 200) return;
  else if (chose.type === 'pain') {
    const y = vue.sol - chose.y + Math.sin(course.temps * 5 + chose.x) * 7;
    dessinerUneLueur(pinceau, x, y);
    pinceau.drawImage(images.pain, x - 34, y - 24, 68, 47);
  } else if (chose.type === 'chat') {
    const image = Math.floor(course.temps * 3) % 4;
    dessinerUneOmbre(pinceau, x, vue.sol, 60);
    pinceau.drawImage(images.chat, image * 120, 0, 120, 100, x - 52, vue.sol - 84, 104, 87);
  } else dessinerUnObstacle(pinceau, vue, x, chose.type, images);
}

/** Un halo doré, pour ne pas confondre les pains à ramasser avec ceux du marché. */
function dessinerUneLueur(pinceau, x, y) {
  const lueur = pinceau.createRadialGradient(x, y, 8, x, y, 58);
  lueur.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
  lueur.addColorStop(1, 'rgba(255, 210, 90, 0)');
  pinceau.fillStyle = lueur;
  pinceau.fillRect(x - 58, y - 58, 116, 116);
}

function dessinerUnObstacle(pinceau, vue, x, type, images) {
  const dessin = images[type];
  const largeur = OBSTACLES[type].largeur * 1.12;
  const hauteur = (largeur * dessin.naturalHeight) / (dessin.naturalWidth || 1);
  // la pierre tombe du ciel juste avant d'arriver devant Orakis
  const chute = type === 'pierre' ? Math.max(0, x - vue.largeur * 0.72) * 1.6 : 0;
  dessinerUneOmbre(pinceau, x, vue.sol, largeur * 0.62);
  pinceau.save();
  pinceau.translate(x - chute * 0.4, vue.sol + 6 - hauteur / 2 - chute);
  pinceau.rotate(chute / 90);
  pinceau.drawImage(dessin, -largeur / 2, -hauteur / 2, largeur, hauteur);
  pinceau.restore();
}

/** Une ligne en pointillés prévient avant que la pierre arrive. */
function dessinerUnePierreHaute(pinceau, vue, { x, lancee }, { temps }, images) {
  if (!lancee) return;
  const y = vue.sol - PIERRE_HAUTE.hauteur;
  if (x < vue.orakis) {
    pinceau.save();
    pinceau.strokeStyle = Math.floor(temps * 12) % 2 ? '#FF5A48' : '#FFF';
    pinceau.lineWidth = 6;
    pinceau.setLineDash([22, 18]);
    pinceau.beginPath();
    pinceau.moveTo(Math.max(0, x), y);
    pinceau.lineTo(vue.orakis + 220, y);
    pinceau.stroke();
    pinceau.restore();
  }
  pinceau.save();
  pinceau.translate(x, y);
  pinceau.rotate(temps * 14);
  pinceau.drawImage(images.haute, -42, -35, 84, 70);
  pinceau.restore();
}

function dessinerOrakis(pinceau, vue, { temps, hauteur, elan, toucheA }, images) {
  const depuisLeCoup = temps - toucheA;
  const clignote = depuisLeCoup < REPIT && Math.floor(depuisLeCoup * 12) % 2 === 0;
  if (clignote) return;

  const enLAir = hauteur > 0;
  const planche = enLAir ? images.saut : images.court;
  const numero = enLAir
    ? imageDuSaut(elan)
    : Math.floor(temps / RYTHME_DE_COURSE) % IMAGES_DE_COURSE;
  const largeur = (TAILLE_ORAKIS * 640) / 760;
  dessinerUneOmbre(pinceau, vue.orakis, vue.sol, 78 - hauteur * 0.12);
  pinceau.drawImage(
    planche[numero],
    vue.orakis - largeur / 2,
    vue.sol - hauteur - TAILLE_ORAKIS * PIEDS_D_ORAKIS,
    largeur,
    TAILLE_ORAKIS,
  );
}

/** Quatre images pour monter, quatre pour descendre. */
const imageDuSaut = (elan) => borner(Math.floor(4 - elan / 380), 0, IMAGES_DE_COURSE - 1);

function dessinerUneOmbre(pinceau, x, y, rayon) {
  if (rayon <= 0) return;
  pinceau.fillStyle = 'rgba(24, 8, 20, 0.34)';
  pinceau.beginPath();
  pinceau.ellipse(x, y + 4, rayon, rayon * 0.17, 0, 0, 2 * Math.PI);
  pinceau.fill();
}

function soulever(poussieres, combien) {
  for (let i = 0; i < combien; i += 1) {
    poussieres.push({ age: 0, x: entreDeux(-40, 40), y: 0, vx: entreDeux(-260, -60), vy: entreDeux(20, 170), rayon: entreDeux(6, 16) }); // prettier-ignore
  }
}

function dessinerLaPoussiere(pinceau, vue, { temps }, poussieres) {
  const pas = Math.min(0.05, temps - (poussieres.dernier ?? temps));
  poussieres.dernier = temps;
  pinceau.fillStyle = '#F3DDB8';
  for (const grain of poussieres) {
    grain.age += pas * 2.2;
    grain.x += grain.vx * pas;
    grain.y += grain.vy * pas;
    pinceau.globalAlpha = Math.max(0, 0.7 * (1 - grain.age));
    pinceau.beginPath();
    pinceau.arc(vue.orakis + grain.x, vue.sol - grain.y, grain.rayon, 0, 2 * Math.PI);
    pinceau.fill();
  }
  pinceau.globalAlpha = 1;
  while (poussieres[0]?.age >= 1) poussieres.shift();
}
