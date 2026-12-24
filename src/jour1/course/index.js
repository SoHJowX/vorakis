import { $, creer, ecrire } from '../../outils/dom.js';
import { attendre } from '../../outils/divers.js';
import { afficher, creerBouton, partieAuPremierPlan, secouer } from '../../moteur/panneau.js';
import { bruit, voix } from '../../moteur/son.js';
import { fuite as textes } from '../../textes/atelier.js';
import * as regles from './regles.js';
import { creerRendu } from './rendu.js';

const PAS = 1 / 120;
const RETARD_MAX = 0.1; // si l'onglet a dormi, on ne rattrape pas tout le temps perdu
const TOUCHES_DE_SAUT = [' ', 'ArrowUp', 'Enter'];

/** Avant le premier saut, le temps ralentit devant l'obstacle pour laisser comprendre. */
const RALENTI = 0.08;
const DISTANCE_DU_RALENTI = 190;

const CE_QU_ON_ENTEND = {
  saut: () => bruit('vole', 0.35),
  atterrit: () => bruit('tic', 0.3),
  pain: () => bruit('pop', 0.35),
  haute: () => bruit('vole', 0.8),
  touche: () => seFaireMal(),
  chat: () => seFaireMal(textes.chat),
};

function seFaireMal(message) {
  bruit('pierre');
  voix('orakis', 'aie');
  secouer(90);
  if (message) ecrire($('.aide-course'), message);
}

/**
 * Orakis court, tout l'atelier derrière lui. Se termine quand il se cache, ou quand il est attrapé.
 * @returns {Promise<{ etoiles: number, pains: number, attrape: boolean, passee: boolean,
 *   cachette: string }>}
 */
export async function courir() {
  const rendu = await creerRendu();
  $('#jeu').classList.add('en-course');
  $('#acteurs').append(rendu.toile);
  const tableau = creerTableau();
  const course = regles.creerCourse(Date.now() % 100000);
  const commandes = ecouterLeJoueur(course);
  rendu.dessiner(course, regles.lieuActuel(course));
  await attendre(250);

  const decision = await faireDefiler(course, rendu, tableau);
  commandes.abort();
  $('#jeu').classList.remove('en-course');
  const attrape = course.coups >= regles.COUPS_MAX;
  return {
    toile: rendu.toile,
    etoiles: decision === 'passer' ? 0 : regles.compterLesEtoiles(course),
    pains: attrape ? 0 : course.pains,
    attrape,
    passee: decision === 'passer',
    cachette: regles.lieuActuel(course).cachette,
  };
}

/** Fait tourner la course jusqu'à la fin, ou jusqu'à ce que le joueur touche un bouton. */
function faireDefiler(course, rendu, tableau) {
  return new Promise((resoudre) => {
    let decision = null;
    tableau.quandOnChoisit((choix) => {
      decision = choix;
    });

    let dernier = performance.now();
    let retard = 0;
    const image = (maintenant) => {
      const ecoule = Math.min(RETARD_MAX, Math.max(0, (maintenant - dernier) / 1000));
      dernier = maintenant;
      const attend = attendLePremierSaut(course);
      if (partieAuPremierPlan()) retard += ecoule * (attend ? RALENTI : 1);
      for (; retard >= PAS && !regles.estFinie(course); retard -= PAS) {
        regles.avancer(course, PAS);
      }
      reagir(course, rendu);
      const lieu = regles.lieuActuel(course);
      rendu.dessiner(course, lieu);
      tableau.mettreAJour(course, lieu, attend);
      if (decision || regles.estFinie(course)) resoudre(decision ?? 'fin');
      else requestAnimationFrame(image);
    };
    requestAnimationFrame(image);
  });
}

function attendLePremierSaut({ sauts, choses, distance }) {
  if (sauts > 0) return false;
  return choses.some(
    ({ type, x }) => type in regles.OBSTACLES && x > distance && x - distance < DISTANCE_DU_RALENTI,
  );
}

function reagir(course, rendu) {
  for (const evenement of course.evenements) {
    CE_QU_ON_ENTEND[evenement]?.();
    if (evenement === 'atterrit') rendu.poussiere(7);
    if (evenement === 'saut') rendu.poussiere(4);
  }
  course.evenements.length = 0;
}

/** On saute en touchant n'importe où, sauf sur un bouton. */
function ecouterLeJoueur(course) {
  const commandes = new AbortController();
  const { signal } = commandes;
  const surUnBouton = ({ target }) => target.closest?.('button');
  $('#jeu').addEventListener(
    'pointerdown',
    (evenement) => {
      if (partieAuPremierPlan() && !surUnBouton(evenement)) regles.appuyer(course);
    },
    { signal },
  );
  addEventListener('pointerup', () => regles.lacher(course), { signal });
  addEventListener('pointercancel', () => regles.lacher(course), { signal });
  addEventListener(
    'keydown',
    (evenement) => {
      if (!TOUCHES_DE_SAUT.includes(evenement.key) || surUnBouton(evenement)) return;
      evenement.preventDefault();
      if (!evenement.repeat) regles.appuyer(course);
    },
    { signal },
  );
  addEventListener('keyup', () => regles.lacher(course), { signal });
  return commandes;
}

/** Les vies, les pains, le conseil du moment et le bouton pour se cacher. */
function creerTableau() {
  const compteurs = creer('div', 'compteurs');
  const vies = creer('span', 'vies');
  const pains = creer('span', 'pains', '0');
  compteurs.append(vies, pains);
  const aide = creer('p', 'replique aide-course', textes.consigne);
  const cacher = creerBouton('', 'cacher');
  const passer = creer('button', 'passer', textes.passer);
  cacher.style.visibility = 'hidden';
  afficher(compteurs, aide, cacher, passer);

  let cachetteProposee = null;
  const mettreAJour = (course, lieu, attend) => {
    ecrire(vies, '♥'.repeat(regles.COUPS_MAX - course.coups) + '♡'.repeat(course.coups));
    ecrire(pains, course.pains);
    if (attend) aide.classList.add('urgent');
    else aide.classList.remove('urgent');
    if (course.choses.some(({ lancee }) => lancee)) ecrire(aide, textes.debout);

    const proposee = lieu.reste < regles.DELAI_POUR_SE_CACHER ? lieu.cachette : null;
    if (proposee === cachetteProposee) return;
    cachetteProposee = proposee;
    cacher.style.visibility = proposee ? '' : 'hidden';
    if (proposee) {
      ecrire(cacher, textes.cachettes[proposee]);
      bruit('trouve', 0.6);
    }
    ecrire(aide, proposee ? textes.risque : textes.consigneLongue);
  };
  const quandOnChoisit = (choisir) => {
    cacher.addEventListener('click', () => choisir('cacher'));
    passer.addEventListener('click', () => choisir('passer'));
  };
  return { mettreAJour, quandOnChoisit };
}
