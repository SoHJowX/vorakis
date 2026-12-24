import { $, creer, ecrire } from '../outils/dom.js';
import { chargerPose, dessinerOrakis, numeroDImage } from '../orakis/dessin.js';
import { cinema as textes, noms } from '../textes/interface.js';
import { creerBouton } from './panneau.js';
import { ouvrirLeSon, sonCoupe } from './son.js';

/** La bouche d'Orakis bouge encore un instant après la fin de sa voix. */
const FIN_DE_VOIX = 0.1;

const filmsPrecharges = new Map();

/** Charge un film en avance, pendant que le joueur fait autre chose. */
export function prechargerFilm(nom) {
  if (filmsPrecharges.has(nom)) return;
  const video = creer('video');
  video.playsInline = true;
  video.preload = 'auto';
  video.src = `assets/films/${nom}.mp4`;
  video.load();
  filmsPrecharges.set(nom, video);
}

function prendreFilm(nom) {
  prechargerFilm(nom);
  const video = filmsPrecharges.get(nom);
  filmsPrecharges.delete(nom);
  return video;
}

/**
 * @typedef {object} SousTitre
 * @property {number} debut  en secondes
 * @property {number} duree  en secondes
 * @property {string} texte
 * @property {string} [qui]  le personnage qui parle
 * @property {number} [dureeVoix]  combien de temps bouge sa bouche, en secondes
 */

/**
 * Joue un film en entier, ou jusqu'à ce que le joueur le passe.
 * Les sous-titres sont écrits par la page, pour rester lisibles sur un téléphone.
 * @param {string} nom
 * @param {SousTitre[]} sousTitres
 * @param {{ sansSon?: boolean }} options
 *   sansSon : le film démarre muet, comme l'exige le navigateur avant le premier clic
 */
export async function jouerFilm(nom, sousTitres, { sansSon = false } = {}) {
  const ecran = $('#cinema');
  const video = prendreFilm(nom);
  video.muted = sansSon || sonCoupe();

  const image = creer('div', 'image-film');
  const bulle = creerBulle();
  const sousTitre = creerSousTitre();
  image.append(video, bulle.element);
  const { commandes, passer } = creerCommandes(ecran);
  ecran.classList.toggle('ouverture', sansSon);
  ecran.replaceChildren(image, sousTitre.element, commandes);
  if (sansSon) ecran.append(creerBoutonSonore(video, ecran));
  ecran.hidden = false;

  const arreterLesSousTitres = suivre(video, sousTitres, sousTitre, bulle);
  await finDuFilm(video, passer, { ecran, sansSon });
  arreterLesSousTitres();
  liberer(video);
  ecran.hidden = true;
  ecran.classList.remove('plein-ecran');
  ecran.replaceChildren();
}

function creerCommandes(ecran) {
  const commandes = creer('div', 'commandes');
  const pleinEcran = creer('button', 'seul-portrait', textes.pleinEcran);
  const passer = creer('button', '', textes.passer);
  pleinEcran.addEventListener('click', () => ecran.classList.toggle('plein-ecran'));
  commandes.append(pleinEcran, passer);
  return { commandes, passer };
}

/** Le film a démarré sans le son : ce bouton le reprend au début, avec. */
function creerBoutonSonore(video, ecran) {
  const bouton = creerBouton(textes.lancerAvecSon, 'lancer');
  bouton.addEventListener('click', () => {
    ouvrirLeSon();
    ecran.classList.remove('ouverture');
    bouton.remove();
    video.muted = sonCoupe();
    video.currentTime = 0;
    video.play().catch(() => {}); // le joueur a passé le film avant qu'il reparte
  });
  return bouton;
}

function finDuFilm(video, passer, { ecran, sansSon }) {
  return new Promise((resoudre) => {
    video.addEventListener('ended', resoudre, { once: true });
    video.addEventListener('error', resoudre, { once: true });
    passer.addEventListener('click', resoudre, { once: true });
    video.play().catch((erreur) => {
      const clicObligatoire = erreur.name === 'NotAllowedError';
      if (clicObligatoire && !sansSon) ecran.append(creerBoutonLire(video, resoudre));
    });
  });
}

/** Quand le navigateur refuse de lancer le film tout seul. */
function creerBoutonLire(video, abandonner) {
  const bouton = creerBouton(textes.lire, 'lancer');
  bouton.addEventListener('click', () => {
    bouton.remove();
    video.play().catch(abandonner);
  });
  return bouton;
}

/** Coupe le téléchargement en cours et rend la mémoire. */
function liberer(video) {
  video.pause();
  video.removeAttribute('src');
  video.load();
}

function creerSousTitre() {
  const element = creer('div', 'sous-titre');
  const nom = creer('b');
  const texte = creer('p');
  element.append(nom, texte);

  const montrer = (phrase) => {
    element.classList.toggle('visible', Boolean(phrase));
    element.classList.toggle('orakis', phrase?.qui === 'orakis');
    ecrire(nom, phrase?.qui ? noms[phrase.qui] : '');
    ecrire(texte, phrase?.texte ?? '');
  };
  return { element, montrer };
}

/** Le visage d'Orakis, dans un rond, quand il interrompt le film. */
function creerBulle() {
  const element = creer('div', 'bulle');
  const toile = creer('canvas');
  element.append(toile);
  chargerPose('dit');
  chargerPose('calme');

  const montrer = (oui) => element.classList.toggle('visible', oui);
  const animer = (parle, temps) => {
    dessinerOrakis(toile, parle ? 'dit' : 'calme', numeroDImage(temps));
  };
  return { element, montrer, animer };
}

/** Garde les sous-titres calés sur l'image. Rend la fonction qui arrête le suivi. */
function suivre(video, sousTitres, sousTitre, bulle) {
  let actuel = null;
  let apparition = 0;
  let demande = 0;

  const avancer = () => {
    const instant = video.currentTime;
    const phrase = sousTitres.find(
      ({ debut, duree }) => instant >= debut && instant < debut + duree,
    );
    if (phrase !== actuel) {
      actuel = phrase;
      apparition = performance.now();
      sousTitre.montrer(phrase);
      bulle.montrer(phrase?.qui === 'orakis');
    }
    if (phrase?.qui === 'orakis') {
      const parle = instant < phrase.debut + phrase.dureeVoix + FIN_DE_VOIX;
      bulle.animer(parle, performance.now() - apparition);
    }
    demande = requestAnimationFrame(avancer);
  };
  avancer();
  return () => cancelAnimationFrame(demande);
}
