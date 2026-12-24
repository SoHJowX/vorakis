import { creer, ecrire } from '../outils/dom.js';
import { cinema as textes } from '../textes/interface.js';
import { creerListe, creerReponse, creerTexte } from './panneau.js';
import { bruit } from './son.js';

const DUREE_DU_VERDICT = 2.4;

/**
 * Pendant un film, le joueur parie sur la suite sans que l'image s'arrête.
 * @typedef {object} Pari
 * @property {number} debut  quand la question apparaît, en secondes
 * @property {number} fin  quand le film donne la réponse
 * @property {string} question
 * @property {string[]} reponses
 * @property {number} juste  le rang de la bonne réponse
 */

/** @param {Pari[]} paris */
export function creerParis(paris) {
  const element = creer('div', 'pari');
  const choix = new Map();
  let ouvert = null;
  let verdictMontre = null;

  const poser = (pari) => {
    ouvert = pari;
    const boutons = pari.reponses.map((texte, i) => creerReponse(i + 1, texte));
    boutons.forEach((bouton, i) => {
      bouton.addEventListener('click', () => {
        choix.set(pari, i);
        boutons.forEach((autre, j) => autre.classList.toggle('choisie', i === j));
        bruit('clic');
      });
    });
    element.replaceChildren(creerTexte(pari.question), creerListe(boutons));
    element.classList.add('visible');
  };

  const donnerLeVerdict = (pari) => {
    ouvert = null;
    verdictMontre = pari;
    if (!choix.has(pari)) {
      element.classList.remove('visible');
      return;
    }
    const gagne = choix.get(pari) === pari.juste;
    const verdict = creer('p', `verdict ${gagne ? 'gagne' : ''}`);
    ecrire(verdict, gagne ? textes.pariGagne : textes.pariPerdu);
    element.replaceChildren(verdict);
    bruit(gagne ? 'juste' : 'faux', 0.6);
  };

  const suivre = (instant) => {
    const pari = paris.find(({ debut, fin }) => instant >= debut && instant < fin);
    if (pari && pari !== ouvert) poser(pari);
    if (!pari && ouvert) donnerLeVerdict(ouvert);
    if (verdictMontre && instant > verdictMontre.fin + DUREE_DU_VERDICT) {
      element.classList.remove('visible');
      verdictMontre = null;
    }
  };

  const gagnes = () => paris.filter((pari) => choix.get(pari) === pari.juste).length;
  return { element, suivre, gagnes };
}
