import { $, creer, ecrire, relancerAnimation } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { bruit } from './son.js';

const TOUCHES_POUR_CONTINUER = ['Enter', ' ', 'ArrowRight'];

/** Remplace tout ce que montre le panneau. Sans rien, il se vide. */
export const afficher = (...elements) => $('#panneau').replaceChildren(...elements);

export const creerTexte = (texte) => creer('p', 'replique apparait', texte);

export const creerFleche = () => creer('div', 'fleche');

export const creerBouton = (texte, classe = '') =>
  creer('button', `bouton ${classe}`.trim(), texte);

/** Une ligne de réponse, avec son numéro ou son symbole. */
export function creerReponse(symbole, texte, classe = '') {
  const reponse = creer('button', `reponse ${classe}`.trim());
  reponse.append(creer('i', '', symbole), creer('span', '', texte));
  return reponse;
}

export function creerListe(reponses) {
  const liste = creer('div', 'reponses apparait');
  liste.classList.toggle('compact', reponses.length > 4);
  liste.append(...reponses);
  return liste;
}

/** Vrai quand aucun écran (carnet, film, accueil) ne passe par-dessus la partie. */
const partieAuPremierPlan = () => !$('.ecran:not([hidden])');

/** Attend que le joueur touche l'écran, clique, ou appuie sur Entrée ou Espace. */
export async function attendreUnGeste() {
  await attendre(280); // sans cette pause, un double clic saute une réplique

  const ecoute = new AbortController();
  await new Promise((resoudre) => {
    const continuer = (evenement) => {
      evenement.preventDefault();
      bruit('tic', 0.6);
      resoudre();
    };
    const surPointeur = (evenement) => {
      if (partieAuPremierPlan() && !evenement.target.closest('button, a')) continuer(evenement);
    };
    const surTouche = (evenement) => {
      if (partieAuPremierPlan() && TOUCHES_POUR_CONTINUER.includes(evenement.key)) {
        continuer(evenement);
      }
    };
    $('#jeu').addEventListener('pointerup', surPointeur, { signal: ecoute.signal });
    addEventListener('keydown', surTouche, { signal: ecoute.signal });
  });
  ecoute.abort();
}

/**
 * Pose une question et donne la clé de la réponse choisie, ou null si le temps est écoulé.
 * @param {string | null} question
 * @param {Record<string, string> | string[]} reponses  la clé d'une liste est son numéro
 * @param {{ dejaVues?: string[], sortie?: string, secondes?: number }} options
 *   sortie : la clé de la réponse qui met fin à la discussion
 *   secondes : le temps pour répondre, sans limite par défaut
 */
export async function choisir(question, reponses, { dejaVues = [], sortie, secondes } = {}) {
  const boutons = Object.entries(reponses).map(([cle, texte], rang) => {
    const bouton = creerReponse(cle === sortie ? '›' : rang + 1, texte);
    bouton.classList.toggle('deja-vu', dejaVues.includes(cle));
    bouton.classList.toggle('sortie', cle === sortie);
    return bouton;
  });
  const elements = [creerListe(boutons)];
  const minuteur = secondes ? creerMinuteur(secondes) : null;
  if (minuteur) elements.unshift(minuteur.element);
  if (question) elements.unshift(creerTexte(question));
  afficher(...elements);

  const rang = await attendreUneReponse(boutons, minuteur);
  bruit('clic');
  return Object.keys(reponses)[rang] ?? null;
}

/** Une réponse se choisit au doigt ou avec son numéro au clavier. Donne son rang, ou -1. */
async function attendreUneReponse(boutons, minuteur) {
  const ecoute = new AbortController();
  const rang = await new Promise((resoudre) => {
    boutons.forEach((bouton, i) => bouton.addEventListener('click', () => resoudre(i)));
    const surTouche = (evenement) => {
      const i = Number(evenement.key) - 1;
      if (partieAuPremierPlan() && i in boutons) resoudre(i);
    };
    addEventListener('keydown', surTouche, { signal: ecoute.signal });
    minuteur?.fini.then(() => resoudre(-1));
  });
  ecoute.abort();
  minuteur?.arreter();
  return rang;
}

/** Une barre qui se vide. fini se résout quand elle est vide. */
function creerMinuteur(secondes) {
  const element = creer('div', 'jauge');
  const barre = creer('i');
  element.append(barre);

  const debut = performance.now();
  let arrete = false;
  const fini = new Promise((resoudre) => {
    const avancer = () => {
      if (arrete) return;
      const reste = 1 - (performance.now() - debut) / (secondes * 1000);
      barre.style.transform = `scaleX(${Math.max(0, reste)})`;
      if (reste > 0) requestAnimationFrame(avancer);
      else resoudre();
    };
    avancer();
  });
  const arreter = () => {
    arrete = true;
  };
  return { element, fini, arreter };
}

/** Écrit un grand titre en travers de l'écran. La suite démarre un peu avant qu'il parte. */
export async function annoncer(titre, { sousTitre = '', secondes = 1.6 } = {}) {
  afficher();
  const annonce = $('#annonce');
  ecrire(annonce, titre);
  if (sousTitre) annonce.append(creer('small', '', sousTitre));
  annonce.style.setProperty('--duree', `${secondes}s`);
  relancerAnimation(annonce, 'visible');
  bruit('tambour');
  await attendre(secondes * 620);
}

/** Une petite fiche encadrée. surtitre est facultatif. */
function creerFiche({ titre, texte }, surtitre) {
  const fiche = creer('div', 'fiche apparait');
  if (surtitre) fiche.append(creer('span', '', surtitre));
  fiche.append(creer('b', '', titre), creer('p', 'note', texte));
  return fiche;
}

export async function montrerFiche(contenu, surtitre) {
  afficher(creerFiche(contenu, surtitre), creerFleche());
  await attendreUnGeste();
}
