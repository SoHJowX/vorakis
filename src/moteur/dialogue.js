import { $, creer } from '../outils/dom.js';
import { interfaceDuJeu, noms } from '../textes/interface.js';
import { donnerLaParole, eclairerToutLeMonde, faireEntrer } from './acteurs.js';
import { apprendre } from './carnet.js';
import { avancerVite, dejaLu, fautIlPasser, retenirLaLecture } from './lecture.js';
import { afficher, attendreUnGeste, choisir, creerFleche, creerTexte } from './panneau.js';
import { voix } from './son.js';

const SORTIE = 'sortie';

/** Joue une réplique ou plusieurs. place change la position des personnages qui parlent. */
export async function dire(repliques, place) {
  for (const replique of [repliques].flat()) {
    const acteur = faireEntrer(replique.qui, replique.pose, place);
    if (!fautIlPasser(replique.texte)) {
      donnerLaParole(replique.qui);
      acteur.parler(voix(replique.qui, replique.voix) || dureeDeLecture(replique.texte));
      await montrerReplique(replique);
    }
  }
  eclairerToutLeMonde();
}

async function montrerReplique({ qui, texte }) {
  const elements = [creer('p', `nom ${qui}`, noms[qui]), creerTexte(texte), creerFleche()];
  if (!dejaLu(texte)) {
    afficher(...elements);
    await attendreUnGeste();
    retenirLaLecture(texte);
    return;
  }

  const passer = creer('button', 'passer', interfaceDuJeu.passer);
  afficher(...elements, passer);
  const ecoute = new AbortController();
  const passe = new Promise((resoudre) => {
    passer.addEventListener('click', () => resoudre(true));
  });
  if (await Promise.race([passe, attendreUnGeste(ecoute.signal)])) avancerVite();
  ecoute.abort();
}

/** Combien de temps bouge la bouche quand le son est coupé ou pas encore chargé. */
const dureeDeLecture = (texte) => Math.min(2.2, texte.length * 0.045);

/**
 * Le joueur pose des questions, puis il met fin à la discussion.
 * @param {string} titre
 * @param {{ question: string, reponse: object[], savoir?: string }[]} questions
 * @param {string} texteDeSortie
 * @param {number} combien  combien de questions on a le droit de poser, sans limite par défaut
 */
export async function questionner(titre, questions, texteDeSortie, combien = Infinity) {
  const reponses = Object.fromEntries(questions.map(({ question }, i) => [i, `« ${question} »`]));
  reponses[SORTIE] = texteDeSortie;

  const dejaVues = [];
  while (dejaVues.length < combien) {
    const choix = await choisir(titre, reponses, { dejaVues, sortie: SORTIE });
    if (choix === SORTIE) return;
    if (!dejaVues.includes(choix)) dejaVues.push(choix);

    const { reponse, savoir } = questions[choix];
    await dire(reponse);
    if (savoir) apprendre(savoir);
  }
}

/**
 * Le joueur répond, et on lui répond. Donne ce qu'il a choisi.
 * @param {string | null} question
 * @param {{ texte: string, reponse: object | object[], savoir?: string, cle?: string }[]} choix
 */
export async function repondre(question, choix) {
  const reponses = choix.map(({ texte }) => texte);
  const choisi = choix[await choisir(question, reponses)];
  await dire(choisi.reponse);
  if (choisi.savoir) apprendre(choisi.savoir);
  return choisi;
}

/** Retire ce qui reste à l'écran d'une scène à l'autre. */
export const effacerLesMessages = () => $('#messages').replaceChildren();
