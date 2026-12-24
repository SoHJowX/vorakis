import { $, attendreUnClic, creer, ecrire } from '../outils/dom.js';
import { auHasard } from '../outils/divers.js';
import { creerBouton } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { chargerPose, oublierLesDessins } from '../orakis/dessin.js';
import {
  changerLook,
  COULEURS,
  estDisponible,
  FOURRURES,
  look,
  RAYONS,
  SANS_ACCESSOIRE,
} from '../orakis/look.js';
import { creerOrakisVivant } from '../orakis/vivant.js';
import { vestiaire as textes } from '../textes/interface.js';
import { creerVignette } from './vignette.js';

/** Le joueur choisit les couleurs et les accessoires d'Orakis. Se termine quand il valide. */
export async function ouvrirVestiaire({ premiereFois = false } = {}) {
  const ecran = $('#vestiaire');
  const orakis = creerOrakisVivant();
  const info = creer('p', 'note info', textes.conseil);
  const cases = Object.entries(RAYONS).flatMap(([rayon, articles]) =>
    articles.map((article) => ({ rayon, article, element: creerCase(rayon, article) })),
  );
  cocherLeLook(cases);

  const porter = async (changements, message) => {
    bruit('pop');
    ecrire(info, message);
    changerLook(changements);
    oublierLesDessins();
    cocherLeLook(cases);
    await chargerPose('calme');
    orakis.reagir('joie', 1100);
  };

  for (const { rayon, article, element } of cases) {
    element.addEventListener('click', () => {
      if (estDisponible(article)) {
        porter({ [rayon]: article }, nommer(article));
      } else {
        bruit('faux', 0.6);
        ecrire(info, `${nommer(article)} : ${textes.secrets[article]}.`);
      }
    });
  }

  const hasard = creerBouton(textes.auHasard, 'clair');
  const valider = creerBouton(premiereFois ? textes.commencer : textes.retour);
  hasard.addEventListener('click', () => porter(tirerUnLook(), ''));

  ecran.replaceChildren(
    creerPodium(orakis.element),
    creerChoix(cases, info, creerRangee(hasard, valider)),
  );
  ecran.hidden = false;
  await attendreUnClic({ valider });
  bruit('clic');
  ecran.hidden = true;
  ecran.replaceChildren();
}

const nommer = (article) => (article === SANS_ACCESSOIRE ? textes.rien : textes.noms[article]);

function creerPodium(orakis) {
  const podium = creer('div', 'podium');
  podium.append(creer('div', 'rayons'), orakis, creer('h2', '', textes.titre));
  return podium;
}

function creerChoix(cases, info, boutons) {
  const etageres = creer('div', 'etageres');
  for (const rayon of Object.keys(RAYONS)) {
    const etagere = creer('div', `etagere ${rayon}`);
    const rangee = creer('div', 'cases');
    rangee.append(...cases.filter((c) => c.rayon === rayon).map(({ element }) => element));
    etagere.append(creer('h3', '', textes.rayons[rayon]), rangee);
    etageres.append(etagere);
  }
  const choix = creer('div', 'choix');
  choix.append(etageres, info, boutons);
  return choix;
}

function creerRangee(...boutons) {
  const rangee = creer('div', 'boutons');
  rangee.append(...boutons);
  return rangee;
}

function creerCase(rayon, article) {
  const element = creer('button', 'case');
  element.setAttribute('aria-label', nommer(article));
  element.classList.toggle('verrouillee', !estDisponible(article));

  if (rayon === 'couleur') element.style.setProperty('--teinte', COULEURS[article].vive);
  else if (rayon === 'fourrure') element.style.setProperty('--teinte', FOURRURES[article].clair);
  else if (article === SANS_ACCESSOIRE) element.append(creer('i', 'aucun'));
  else element.append(creerVignette(article));
  return element;
}

function cocherLeLook(cases) {
  for (const { rayon, article, element } of cases) {
    const choisie = look[rayon] === article;
    element.classList.toggle('choisie', choisie);
    element.setAttribute('aria-pressed', choisie);
  }
}

function tirerUnLook() {
  return Object.fromEntries(
    Object.entries(RAYONS).map(([rayon, articles]) => [
      rayon,
      auHasard(articles.filter(estDisponible)),
    ]),
  );
}
