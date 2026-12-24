import { $, attendreUnClic, creer, ecrire, relancerAnimation } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { ralentir } from './lecture.js';
import { bruit } from './son.js';

const TOUCHES_POUR_CONTINUER = ['Enter', ' ', 'ArrowRight'];

/** Sans cette pause, un double clic saute une réplique ou choisit une réponse sans la lire. */
const DELAI_AVANT_LE_GESTE = 260;
const DELAI_AVANT_DE_REPONDRE = 420;

/** Remplace tout ce que montre le panneau. Sans rien, il se vide. */
export function afficher(...elements) {
  if (elements.length) ralentir();
  $('#panneau').replaceChildren(...elements);
}

export const creerTexte = (texte) => creer('p', 'replique apparait', texte);

export const creerNote = (texte) => creer('p', 'note', texte);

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
export const partieAuPremierPlan = () => !$('.ecran:not([hidden])');

/** Attend que le joueur touche l'écran, clique, ou appuie sur Entrée ou Espace. */
export async function attendreUnGeste(signal) {
  await attendre(DELAI_AVANT_LE_GESTE);

  const ecoute = new AbortController();
  signal?.addEventListener('abort', () => ecoute.abort());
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
 * Pose une question et donne la clé de la réponse choisie.
 * @param {string | null} question
 * @param {Record<string, string> | string[]} reponses  la clé d'une liste est son numéro
 * @param {{ dejaVues?: string[], sortie?: string, speciale?: string }} options
 *   sortie : la clé de la réponse qui met fin à la discussion
 *   speciale : la clé d'une réponse que le joueur a gagnée plus tôt
 */
export async function choisir(question, reponses, { dejaVues = [], sortie, speciale } = {}) {
  const symboles = { [sortie]: '›', [speciale]: '★' };
  const boutons = Object.entries(reponses).map(([cle, texte], rang) => {
    const bouton = creerReponse(symboles[cle] ?? rang + 1, texte);
    bouton.classList.toggle('deja-vu', dejaVues.includes(cle));
    bouton.classList.toggle('sortie', cle === sortie);
    bouton.classList.toggle('speciale', cle === speciale);
    return bouton;
  });
  const liste = creerListe(boutons);
  if (question) afficher(creerTexte(question), liste);
  else afficher(liste);

  const rang = await attendreUneReponse(boutons);
  bruit('clic');
  return Object.keys(reponses)[rang];
}

/** Une réponse se choisit au doigt ou avec son numéro au clavier. Donne son rang. */
export async function attendreUneReponse(boutons) {
  const ouverture = performance.now() + DELAI_AVANT_DE_REPONDRE;
  const ecoute = new AbortController();
  const auClavier = new Promise((resoudre) => {
    const surTouche = (evenement) => {
      const i = Number(evenement.key) - 1;
      if (performance.now() >= ouverture && partieAuPremierPlan() && i in boutons) resoudre(i);
    };
    addEventListener('keydown', surTouche, { signal: ecoute.signal });
  });
  const rang = await Promise.race([
    auClavier,
    attendreUnClic(boutons, { delai: DELAI_AVANT_DE_REPONDRE }),
  ]);
  ecoute.abort();
  return Number(rang);
}

/** Le joueur montre plusieurs boutons qui vont ensemble. Donne leurs rangs, dans l'ordre. */
export async function montrerDuDoigt(boutons, combien) {
  const choisis = new Set();
  while (choisis.size < combien) {
    const rang = await attendreUneReponse(boutons);
    if (choisis.has(rang)) choisis.delete(rang);
    else choisis.add(rang);
    boutons[rang].classList.toggle('choisie', choisis.has(rang));
    bruit('clic');
  }
  await attendre(350); // le temps de voir son choix
  return [...choisis].sort((a, b) => a - b);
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

/** Frappe un grand tampon au milieu de la scène, comme sur un dossier. */
export async function tamponner(texte, classe = '') {
  afficher();
  const tampon = creer('div', `tampon ${classe}`.trim(), texte);
  $('#scene').append(tampon);
  await attendre(140);
  bruit('lourd');
  secouer();
  await attendre(1300);
  tampon.remove();
}

/** Un petit message en haut de l'écran, qui part tout seul. */
export function prevenir(texte, classe = '') {
  const message = creer('p', `message ${classe}`.trim(), texte);
  $('#messages').replaceChildren(message);
  message.addEventListener('animationend', () => message.remove());
}

/** L'écran tremble, et le téléphone vibre s'il sait le faire. */
export function secouer(ms = 40) {
  relancerAnimation($('#scene'), 'secoue');
  navigator.vibrate?.(ms);
}
