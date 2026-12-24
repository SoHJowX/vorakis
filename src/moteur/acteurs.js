import { $, creer, relancerAnimation } from '../outils/dom.js';
import { chargerPose, dessinerOrakis, numeroDImage } from '../orakis/dessin.js';
import { bruit } from './son.js';

/** Où se tient chaque personnage tant que la scène ne demande pas autre chose. */
const PLACES = {
  orakis: { x: '27%', hauteur: '78%', bas: '-5%' },
  nakht: { x: '73%', hauteur: '84%', bas: '-3%' },
  henout: { x: '74%', hauteur: '78%', bas: '-3%' },
  baki: { x: '55%', hauteur: '74%', bas: '1%' },
  scribe: { x: '74%', hauteur: '78%', bas: '-3%' },
  ouvrier: { x: '74%', hauteur: '76%', bas: '-3%' },
  fille: { x: '74%', hauteur: '70%', bas: '-3%' },
};

/**
 * Les poses où la bouche bouge, et la pose à reprendre à la fin de la phrase.
 * null : pas de pose muette équivalente, le personnage s'arrête sur sa première image.
 */
const APRES_LA_PHRASE = {
  dit: 'calme',
  rit: 'calme',
  hein: 'calme',
  joie: 'calme',
  etoile: 'calme',
  'dit-biere': 'biere',
  crochet: null,
  couteau: null,
  mal: null,
};

const IMAGES_PAR_BANDE = 4;
const RYTHME_PAROLE = 170;
const RYTHME_REPOS = 460;

const presents = new Map();

class Acteur {
  finDeLaPhrase = 0;
  fige = false;

  constructor(element) {
    this.element = element;
    element.classList.add('acteur');
  }

  placer(place) {
    for (const [propriete, valeur] of Object.entries(place)) {
      this.element.style.setProperty(`--${propriete}`, valeur);
    }
  }

  prendrePose(pose) {
    this.pose = pose;
    this.debutDeLaPose = performance.now();
  }

  parler(secondes) {
    this.finDeLaPhrase = performance.now() + secondes * 1000;
  }

  seTaire() {
    if (!this.finDeLaPhrase) return;
    this.finDeLaPhrase = 0;
    if (!(this.pose in APRES_LA_PHRASE)) return;

    const pose = APRES_LA_PHRASE[this.pose];
    if (pose) this.prendrePose(pose);
    else this.fige = true;
  }

  animer(maintenant) {
    if (maintenant > this.finDeLaPhrase) this.seTaire();
    // une pose prise à l'instant commence juste après maintenant : jamais de temps négatif
    this.dessiner(Math.max(0, maintenant - this.debutDeLaPose));
  }
}

/** Un personnage dessiné d'avance : une bande de quatre images par pose. */
class Figurant extends Acteur {
  constructor(nom) {
    super(creer('div', 'figurant'));
    this.nom = nom;
  }

  prendrePose(pose) {
    super.prendrePose(pose);
    this.element.style.backgroundImage = `url(assets/personnages/${this.nom}-${pose}.webp)`;
  }

  dessiner(temps) {
    const rythme = this.finDeLaPhrase ? RYTHME_PAROLE : RYTHME_REPOS;
    const image = this.fige ? 0 : Math.floor(temps / rythme) % IMAGES_PAR_BANDE;
    this.element.style.backgroundPosition = `${(image / (IMAGES_PAR_BANDE - 1)) * 100}% 0`;
  }
}

/** Orakis est dessiné en direct, parce que le joueur choisit ses couleurs et ses accessoires. */
class Heros extends Acteur {
  constructor() {
    super(creer('canvas', 'orakis'));
  }

  prendrePose(pose) {
    super.prendrePose(pose);
    this.dejaDessine = '';
    chargerPose(pose);
  }

  dessiner(temps) {
    const image = numeroDImage(temps);
    const dessin = `${image} en ${this.element.clientWidth} px`;
    if (dessin === this.dejaDessine) return;
    if (dessinerOrakis(this.element, this.pose, image)) this.dejaDessine = dessin;
  }
}

/** Fait entrer un personnage, ou change la pose et la place de celui qui est déjà là. */
export function faireEntrer(nom, pose, place = {}) {
  let acteur = presents.get(nom);
  if (!acteur) {
    acteur = nom === 'orakis' ? new Heros() : new Figurant(nom);
    acteur.placer(PLACES[nom]);
    presents.set(nom, acteur);
    $('#acteurs').append(acteur.element);
    bruit('pop', 0.35);
  }
  acteur.placer(place);
  acteur.fige = false;
  if (acteur.pose !== pose) {
    acteur.prendrePose(pose);
    relancerAnimation(acteur.element, 'saute');
  }
  return acteur;
}

/** Orakis à gauche, son interlocuteur à droite. */
export function faireFace(nom, pose = 'calme') {
  faireEntrer('orakis', 'calme');
  faireEntrer(nom, pose);
}

export function faireSortir(...noms) {
  for (const nom of noms) {
    presents.get(nom)?.element.remove();
    presents.delete(nom);
  }
}

export const viderLaScene = () => faireSortir(...presents.keys());

/** Met en lumière celui qui parle. Les autres se taisent et passent dans l'ombre. */
export function donnerLaParole(nom) {
  for (const [autre, acteur] of presents) {
    acteur.element.classList.toggle('dans-l-ombre', autre !== nom);
    if (autre !== nom) acteur.seTaire();
  }
}

export function eclairerToutLeMonde() {
  for (const { element } of presents.values()) element.classList.remove('dans-l-ombre');
}

export function animerLesActeurs() {
  setInterval(() => {
    const maintenant = performance.now();
    for (const acteur of presents.values()) acteur.animer(maintenant);
  }, 40);
}
