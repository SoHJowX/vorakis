import { $, creer, ecrire } from '../outils/dom.js';
import { chargerPose, dessinerOrakis, numeroDImage } from '../orakis/dessin.js';
import { cinema as textes, noms } from '../textes/interface.js';
import { suivreLeCadrage } from './cadrage.js';
import { creerBouton } from './panneau.js';
import { creerParis } from './paris.js';
import { ouvrirLeSon, prechargerLesSons, sonCoupe } from './son.js';

/** La bouche d'Orakis bouge encore un instant après la fin de sa voix. */
const FIN_DE_VOIX = 0.1;

const filmsPrecharges = new Map();

/** Charge un film en avance, pendant que le joueur fait autre chose. */
export function prechargerFilm(nom) {
  if (filmsPrecharges.has(nom)) return;
  const video = creer('video');
  video.playsInline = true;
  video.preload = 'auto';
  video.poster = `assets/films/${nom}.jpg`;
  video.src = `assets/films/${nom}${connexionLente() ? '-leger' : ''}.mp4`;
  video.load();
  filmsPrecharges.set(nom, video);
}

/** Sur une petite connexion, on prend la version trois fois plus légère. */
function connexionLente() {
  const { saveData, effectiveType, downlink } = navigator.connection ?? {};
  return Boolean(saveData) || /2g|3g/.test(effectiveType ?? '') || downlink < 2.5;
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
 * @param {{ nom: string, sousTitres: SousTitre[], cadrage: number[][], paris?: object[] }} film
 * @param {{ sansSon?: boolean }} options
 *   sansSon : le film démarre muet, comme l'exige le navigateur avant le premier clic
 * @returns {Promise<number | null>} le nombre de paris gagnés, ou null si le film a été passé
 */
export async function jouerFilm(film, { sansSon = false } = {}) {
  const ecran = $('#cinema');
  const video = prendreFilm(film.nom);
  video.muted = sansSon || sonCoupe();
  video.addEventListener('playing', prechargerLesSons, { once: true });

  const image = creer('div', 'image-film');
  const halo = creerHalo(video);
  const bulle = creerBulle();
  const sousTitre = creerSousTitre();
  const paris = creerParis(film.paris ?? []);
  const passer = creer('button', '', textes.passer);
  const commandes = creer('div', 'commandes');
  commandes.append(passer);
  image.append(video);
  ecran.classList.toggle('ouverture', sansSon);
  ecran.replaceChildren(
    halo.element,
    image,
    bulle.element,
    sousTitre.element,
    paris.element,
    commandes,
  );
  if (sansSon) ecran.append(creerBoutonSonore(video, ecran));
  ecran.hidden = false;

  const aChaqueImage = [
    creerSuiviDesSousTitres(film.sousTitres, sousTitre, bulle),
    suivreLeCadrage(film.cadrage, image, video),
    paris.suivre,
    halo.suivre,
  ];
  const arreter = accompagner(video, aChaqueImage);
  const enEntier = await finDuFilm(video, passer, { ecran, sansSon });
  arreter();
  liberer(video);
  ecran.hidden = true;
  ecran.replaceChildren();
  return enEntier ? paris.gagnes() : null;
}

/** L'image du film, toute floue, qui remplit le noir autour quand le téléphone est tenu droit. */
function creerHalo(video) {
  const element = creer('canvas', 'halo');
  element.width = 16;
  element.height = 9;
  const pinceau = element.getContext('2d');
  const suivre = () => {
    if (video.readyState >= 2) pinceau.drawImage(video, 0, 0, element.width, element.height);
  };
  return { element, suivre };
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

/** Vrai si le film est allé jusqu'au bout. */
function finDuFilm(video, passer, { ecran, sansSon }) {
  return new Promise((resoudre) => {
    const abandonner = () => resoudre(false);
    video.addEventListener('ended', () => resoudre(true), { once: true });
    video.addEventListener('error', abandonner, { once: true });
    passer.addEventListener('click', abandonner, { once: true });
    video.play().catch((erreur) => {
      const clicObligatoire = erreur.name === 'NotAllowedError';
      if (clicObligatoire && !sansSon) ecran.append(creerBoutonLire(video, abandonner));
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

/** Garde les sous-titres calés sur l'image. */
function creerSuiviDesSousTitres(sousTitres, sousTitre, bulle) {
  let actuel = null;
  let apparition = 0;

  return (instant) => {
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
  };
}

/** Appelle des fonctions à chaque image, avec l'instant du film. Rend celle qui arrête tout. */
function accompagner(video, fonctions) {
  let demande = 0;
  const avancer = () => {
    for (const fonction of fonctions) fonction(video.currentTime);
    demande = requestAnimationFrame(avancer);
  };
  avancer();
  return () => cancelAnimationFrame(demande);
}
