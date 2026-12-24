import { COULEURS, FOURRURES, look } from './look.js';

/*
 * Chaque pose est un fichier assets/orakis/<pose>.json : huit dessins vectoriels, quatre pour
 * arriver dans la pose et quatre qui tournent en boucle. Ils sont dessinés en violet et ivoire,
 * puis repeints ici aux couleurs du joueur.
 *   traces : les tracés communs aux huit dessins, appelés ~0~, ~1~... dans les dessins
 *   images : corps et devant sont du SVG ; cou, tete et jarre disent où poser les accessoires
 */
const IMAGES_ARRIVEE = 4;
const DUREE_ARRIVEE = 340;
const RYTHME_ARRIVEE = 85;
const RYTHME_BOUCLE = 360;

const CADRE = 'width="960" height="1140" viewBox="-320 -730 640 760"';
const DENSITE_MAX = 2;

const lireJson = async (nom) => (await fetch(`assets/orakis/${nom}.json`)).json();

let accessoires = null;
const poses = new Map();
let dessins = new Map();

/** Les dessins des accessoires, et le cadre serré autour de chacun pour les vignettes. */
export function chargerAccessoires() {
  accessoires ??= lireJson('accessoires');
  return accessoires;
}

/** Prépare les huit images d'une pose avec le look du moment. */
export function chargerPose(pose) {
  if (!dessins.has(pose)) {
    const dessin = { images: null };
    dessin.pret = peindrePose(pose, { ...look }).then((images) => {
      dessin.images = images;
    });
    dessins.set(pose, dessin);
  }
  return dessins.get(pose).pret;
}

/** À appeler quand le look change : les poses seront repeintes à la demande. */
export function oublierLesDessins() {
  dessins = new Map();
}

/** Quelle image montrer après un certain temps (en ms) dans la pose. */
export function numeroDImage(temps) {
  if (temps < DUREE_ARRIVEE) return Math.floor(temps / RYTHME_ARRIVEE);
  const tour = Math.floor((temps - DUREE_ARRIVEE) / RYTHME_BOUCLE);
  return IMAGES_ARRIVEE + (tour % 4);
}

/** Dessine Orakis dans un canvas. Si la pose n'est pas prête, garde l'ancienne et rend faux. */
export function dessinerOrakis(toile, pose, numero) {
  const images = dessins.get(pose)?.images;
  if (!images) {
    chargerPose(pose);
    return false;
  }

  const densite = Math.min(devicePixelRatio, DENSITE_MAX);
  const largeur = Math.round(toile.clientWidth * densite);
  const hauteur = Math.round(toile.clientHeight * densite);
  if (!largeur) return false;
  if (toile.width !== largeur || toile.height !== hauteur) {
    toile.width = largeur;
    toile.height = hauteur;
  }

  const pinceau = toile.getContext('2d');
  pinceau.clearRect(0, 0, largeur, hauteur);
  pinceau.drawImage(images[numero], 0, 0, largeur, hauteur);
  return true;
}

/**
 * Les huit images d'une pose, déjà dessinées à la bonne taille. La course s'en sert soixante fois
 * par seconde : redessiner les tracés à chaque fois serait trop lent sur un téléphone.
 */
export async function preparerLesImages(pose, hauteur) {
  await chargerPose(pose);
  const largeur = Math.round((hauteur * 640) / 760);
  return dessins.get(pose).images.map((image) => {
    const toile = document.createElement('canvas');
    toile.width = largeur;
    toile.height = hauteur;
    toile.getContext('2d').drawImage(image, 0, 0, largeur, hauteur);
    return toile;
  });
}

/** Une seule image d'Orakis, pour la dessiner ailleurs que dans la partie. */
export async function imageDOrakis(pose) {
  await chargerPose(pose);
  return dessins.get(pose).images[IMAGES_ARRIVEE];
}

async function peindrePose(pose, lookChoisi) {
  if (!poses.has(pose)) poses.set(pose, lireJson(pose));
  const [{ traces, images }, garderobe] = await Promise.all([
    poses.get(pose),
    chargerAccessoires(),
  ]);

  const peindre = creerPalette(lookChoisi);
  const completer = (svg) => peindre(svg.replace(/~(\d+)~/g, (_, numero) => traces[numero]));

  return Promise.all(
    images.map(({ corps, cou, tete, devant, jarre }) =>
      chargerSvg(
        [
          completer(corps),
          poser(garderobe.cou[lookChoisi.cou], `matrix(${cou.join(' ')})`),
          poser(garderobe.tete[lookChoisi.tete], `matrix(${tete.join(' ')})`),
          completer(devant),
          jarre ? poser(garderobe.jarre, `translate(${jarre.join(' ')})`) : '',
        ].join(''),
      ),
    ),
  );
}

const poser = (svg, transformation) => (svg ? `<g transform="${transformation}">${svg}</g>` : '');

/** Donne une fonction qui remplace les couleurs d'origine par celles du joueur. */
function creerPalette({ fourrure, couleur }) {
  const poil = FOURRURES[fourrure];
  const teinte = COULEURS[couleur];
  const remplacements = {
    [FOURRURES.ivoire.clair]: poil.clair,
    [FOURRURES.ivoire.ombre]: poil.ombre,
    [COULEURS.violet.vive]: teinte.vive,
    [COULEURS.violet.claire]: teinte.claire,
    [COULEURS.violet.cape]: teinte.cape,
    [COULEURS.violet.ombreCape]: teinte.ombreCape,
  };
  return (svg) => svg.replace(/#[0-9A-F]{6}/g, (code) => remplacements[code] ?? code);
}

function chargerSvg(contenu) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" ${CADRE}>${contenu}</svg>`;
  const adresse = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  return new Promise((resoudre, rejeter) => {
    const image = new Image();
    image.onload = () => resoudre(image);
    image.onerror = rejeter;
    image.src = adresse;
  });
}
