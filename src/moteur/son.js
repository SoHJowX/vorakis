import { garder, memoire } from './memoire.js';
import { BRUITS, VOIX } from './liste-des-sons.js';

const MUSIQUE = 'musique';
const FICHIERS = [
  MUSIQUE,
  ...BRUITS.map((nom) => `sons/${nom}`),
  ...Object.entries(VOIX).flatMap(([qui, liste]) => liste.map((nom) => `voix/${qui}-${nom}`)),
];

const telechargements = new Map();
const sons = new Map();

let contexte = null;
let ouverture = null;
let sortie = null;

/* La musique passe par un filtre : étouffée pendant qu'on discute, claire pendant l'action. */
let filtre = null;
let morceau = null;
let volumeMusique = null;
let musiqueLancee = false;
let volumeVoulu = 0;
let reglageEnAttente = null;

let coupe = Boolean(memoire.muet);

/** Télécharge tous les sons en avance. */
export function prechargerLesSons() {
  if (telechargements.size || contexte) return;
  for (const fichier of FICHIERS) telechargements.set(fichier, telecharger(fichier));
}

async function telecharger(fichier) {
  try {
    const reponse = await fetch(`assets/${fichier}.mp3`);
    return reponse.ok ? await reponse.arrayBuffer() : null;
  } catch {
    return null; // un son qui manque ne doit pas bloquer le jeu
  }
}

/** À appeler pendant un clic : avant ça, le navigateur interdit le son. */
export function ouvrirLeSon() {
  ouverture ??= brancherLeSon();
  return ouverture;
}

export const sonOuvert = () => contexte !== null;

async function brancherLeSon() {
  prechargerLesSons();
  try {
    contexte = new AudioContext();
  } catch {
    return; // pas de carte son : le jeu continue sans
  }
  contexte.resume();

  sortie = contexte.createGain();
  sortie.gain.value = coupe ? 0 : 1;
  sortie.connect(contexte.destination);

  volumeMusique = contexte.createGain();
  volumeMusique.gain.value = 0;
  volumeMusique.connect(sortie);

  filtre = contexte.createBiquadFilter();
  filtre.type = 'lowpass';
  filtre.frequency.value = 900;
  filtre.connect(volumeMusique);

  await Promise.all([...telechargements].map(decoder));
  telechargements.clear();
  if (reglageEnAttente) reglerMusique(reglageEnAttente);
}

async function decoder([fichier, telechargement]) {
  const octets = await telechargement;
  if (!octets) return;
  try {
    sons.set(fichier, await contexte.decodeAudioData(octets));
  } catch {
    // fichier illisible : même règle que pour un son manquant
  }
}

/** Joue un fichier et donne sa durée en secondes, ou 0 si le son n'est pas prêt. */
function jouer(fichier, volume) {
  const son = sons.get(fichier);
  if (!son) return 0;

  const source = contexte.createBufferSource();
  const gain = contexte.createGain();
  source.buffer = son;
  gain.gain.value = volume;
  source.connect(gain).connect(sortie);
  source.start();
  return son.duration;
}

export const bruit = (nom, volume = 1) => jouer(`sons/${nom}`, volume);

/** Fait parler un personnage. La musique baisse un peu le temps de la phrase. */
export function voix(qui, nom) {
  const duree = jouer(`voix/${qui}-${nom}`, 0.95);
  if (duree && musiqueLancee) {
    const maintenant = contexte.currentTime;
    volumeMusique.gain.setTargetAtTime(volumeVoulu * 0.5, maintenant, 0.05);
    volumeMusique.gain.setTargetAtTime(volumeVoulu, maintenant + duree, 0.25);
  }
  return duree;
}

/**
 * Change le volume et la clarté de la musique, qui tourne en boucle sans jamais s'arrêter.
 * @param {{ volume: number, clarte: number, tempo?: number, transition?: number }} reglage
 *   clarte : fréquence du filtre en hertz ; tempo : 1 pour la vitesse normale ;
 *   transition : durée en secondes
 */
export function reglerMusique(reglage) {
  reglageEnAttente = reglage;
  if (!sons.has(MUSIQUE)) return;
  if (!musiqueLancee) lancerMusique();

  const { volume, clarte, tempo = 1, transition = 1.2 } = reglage;
  const maintenant = contexte.currentTime;
  volumeVoulu = volume;
  volumeMusique.gain.cancelScheduledValues(maintenant);
  volumeMusique.gain.setTargetAtTime(volume, maintenant, transition / 3);
  filtre.frequency.setTargetAtTime(clarte, maintenant, transition / 3);
  morceau.playbackRate.setTargetAtTime(tempo, maintenant, transition / 3);
}

function lancerMusique() {
  morceau = contexte.createBufferSource();
  morceau.buffer = sons.get(MUSIQUE);
  morceau.loop = true;
  morceau.connect(filtre);
  morceau.start();
  musiqueLancee = true;
}

export const sonCoupe = () => coupe;

export function couperLeSon(oui) {
  coupe = oui;
  garder('muet', oui);
  if (sortie) sortie.gain.value = oui ? 0 : 1;
  for (const video of document.querySelectorAll('video')) video.muted = oui;
  document.documentElement.classList.toggle('son-coupe', oui);
}
