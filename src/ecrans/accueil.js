import { $, attendreUnClic, creer, creerImage } from '../outils/dom.js';
import { jouerFilm } from '../moteur/cinema.js';
import { garder, memoire } from '../moteur/memoire.js';
import { creerBouton } from '../moteur/panneau.js';
import { bruit, ouvrirLeSon, reglerMusique, sonOuvert, voix } from '../moteur/son.js';
import { creerOrakisVivant } from '../orakis/vivant.js';
import { intro } from '../textes/films.js';
import { accueil as textes } from '../textes/interface.js';
import { creerBoutonSon } from './bouton-son.js';
import { ouvrirMentions } from './mentions.js';
import { dejaJoueAujourdhui, ouvrirLeMortDuJour } from './mort-du-jour.js';
import { ouvrirVestiaire } from './vestiaire.js';
import { creerPoussiere, creerVille, suivreLaTaille } from './ville.js';

const MUSIQUE = { volume: 0.5, clarte: 2600 };

/** Ce que fait Orakis quand on le touche, à tour de rôle. */
const REACTIONS = [
  { pose: 'salut', son: 'bonjour' },
  { pose: 'joie', son: 'rire' },
  { pose: 'hein', son: 'hein' },
  { pose: 'etoile', son: 'waouh' },
];

/** Montre la page d'accueil. Donne la partie à reprendre, ou null pour en commencer une. */
export async function ouvrirAccueil() {
  const { orakis, boutons, fermer } = afficherAccueil();
  if (sonOuvert()) reglerMusique({ ...MUSIQUE, transition: 2 });
  setTimeout(() => orakis.reagir('salut', 2200), 900);

  boutons.intro.addEventListener('click', revoirIntro);
  boutons.mentions.addEventListener('click', ouvrirMentions);
  boutons.mortDuJour.addEventListener('click', async () => {
    await ouvrirLeSon();
    await ouvrirLeMortDuJour();
    boutons.mortDuJour.classList.toggle('nouveau', !dejaJoueAujourdhui());
  });
  boutons.vestiaire.addEventListener('click', async () => {
    await ouvrirLeSon();
    bruit('clic');
    await ouvrirVestiaire();
    orakis.reagir('joie', 1200);
  });

  const { jouer, recommencer } = boutons;
  const choix = await attendreUnClic({ jouer, recommencer });
  const reprise = choix === 'jouer' ? memoire.partie : null;
  bruit('clic');
  await ouvrirLeSon();
  if (!reprise && !memoire.habille) {
    await ouvrirVestiaire({ premiereFois: true });
    garder('habille', true);
  }
  fermer();
  return reprise;
}

function afficherAccueil() {
  const ecran = $('#accueil');
  const ville = creerVille();
  const orakis = creerHeros();
  const { menu, boutons } = creerMenu();
  const logo = creerImage('logo.svg', 'logo', 'Les aventures d’Orakis');
  logo.width = 1590;
  logo.height = 445;

  ecran.replaceChildren(
    ville,
    creer('div', 'soleil'),
    creerPoussiere(),
    orakis.element,
    creer('div', 'voile'),
    logo,
    menu,
    creerBoutonSon(),
  );
  ecran.hidden = false;
  const observateur = suivreLaTaille(ecran, ville);
  ecran.addEventListener('pointermove', suivreLaSouris);
  ecran.addEventListener('pointerdown', lancerLaMusique, { once: true });

  const fermer = () => {
    observateur.disconnect();
    ecran.removeEventListener('pointermove', suivreLaSouris);
    ecran.hidden = true;
    ecran.replaceChildren();
  };
  return { orakis, boutons, fermer };
}

function creerHeros() {
  const orakis = creerOrakisVivant();
  orakis.element.setAttribute('role', 'img');
  orakis.element.setAttribute('aria-label', 'Orakis');

  let clics = 0;
  orakis.element.addEventListener('click', async () => {
    const { pose, son } = REACTIONS[clics % REACTIONS.length];
    clics += 1;
    orakis.reagir(pose);
    await ouvrirLeSon();
    voix('orakis', son);
  });
  return orakis;
}

function creerMenu() {
  const boutons = {
    jouer: creerBouton(memoire.partie ? textes.reprendre : textes.jouer, 'geant'),
    mortDuJour: creer('button', 'mort-du-jour', textes.mortDuJour),
    vestiaire: creer('button', 'petit-bouton', textes.vestiaire),
    intro: creer('button', 'petit-bouton', textes.revoirIntro),
    recommencer: creer('button', 'petit-bouton', textes.recommencer),
    mentions: creer('button', 'lien-mentions', textes.mentions),
  };
  boutons.recommencer.hidden = !memoire.partie;
  boutons.mortDuJour.classList.toggle('nouveau', !dejaJoueAujourdhui());

  const petitsBoutons = creer('div', 'petits-boutons');
  petitsBoutons.append(boutons.vestiaire, boutons.intro, boutons.recommencer);
  const jours = creer('ol', 'jours');
  jours.append(...textes.jours.map(creerJour));
  const menu = creer('nav', 'menu');
  menu.append(
    creer('p', 'mission', textes.mission),
    boutons.jouer,
    boutons.mortDuJour,
    petitsBoutons,
    jours,
    boutons.mentions,
  );
  return { menu, boutons };
}

function creerJour({ jour, titre, ouvert }) {
  const element = creer('li', ouvert ? '' : 'ferme');
  element.append(creer('span', '', jour), creer('b', '', titre));
  return element;
}

function lancerLaMusique() {
  ouvrirLeSon();
  reglerMusique(MUSIQUE);
}

/** La ville et Orakis bougent un peu avec la souris, pour donner de la profondeur. */
function suivreLaSouris({ clientX, clientY }) {
  const { style } = $('#accueil');
  style.setProperty('--souris-x', (clientX / innerWidth - 0.5).toFixed(3));
  style.setProperty('--souris-y', (clientY / innerHeight - 0.5).toFixed(3));
}

async function revoirIntro() {
  await ouvrirLeSon();
  bruit('clic');
  reglerMusique({ volume: 0, clarte: 900, transition: 0.3 }); // le film a sa propre musique
  await jouerFilm(intro);
  reglerMusique({ ...MUSIQUE, transition: 1.5 });
}
