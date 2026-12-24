import { $, attendreUnClic, creer, creerImage } from '../outils/dom.js';
import { attendre, melanger } from '../outils/divers.js';
import { viderLaScene } from '../moteur/acteurs.js';
import { montrerDecor } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import {
  afficher,
  attendreUneReponse,
  creerBouton,
  creerListe,
  creerNote,
  creerReponse,
  creerTexte,
} from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { paie as textes } from '../textes/soir.js';
import { creerMarque } from './marques.js';
import { sInstaller } from './soir.js';

const NOMBRE_DE_QUESTIONS = 4;
/** La résine servira pour la jambe du roi : cette question revient à chaque partie. */
const TOUJOURS = 'resine';

const PAINS_DE_BASE = 10;
const PAINS_PAR_BONNE_REPONSE = 5;
const PAINS_PAR_PARI = 5;
const RECOMPENSE = 10;

/** Nakht vérifie ce que le joueur a retenu, puis il le paie en pains. */
export async function paie() {
  montrerDecor('nil');
  sInstaller();
  await dire(textes.debut);

  const cas = choisirLesCas();
  let justes = 0;
  for (const [i, savoir] of cas.entries()) {
    if (await demander(textes.cas[savoir], `${textes.titre} ${i + 1} / ${cas.length}`)) justes += 1;
  }
  viderLaScene();

  const lignes = calculerLaPaie(justes);
  const pains = lignes.reduce((total, { nombre }) => total + nombre, 0);
  partie.paie = { justes, questions: cas.length, pains };
  await montrerLaPaie(lignes, pains);
  sInstaller();
  await dire(textes.fin);
}

/** Tire des questions sur ce que le joueur a appris pendant cette partie, et rien d'autre. */
function choisirLesCas() {
  const appris = partie.savoirs.filter((savoir) => savoir in textes.cas && savoir !== TOUJOURS);
  return melanger([TOUJOURS, ...melanger(appris).slice(0, NOMBRE_DE_QUESTIONS - 1)]);
}

/** Pose une question et montre tout de suite l'explication. Vrai si la réponse est juste. */
async function demander({ question, reponses, explication }, titre) {
  const ordre = melanger(reponses.map((texte, rang) => ({ texte, juste: rang === 0 })));
  const boutons = ordre.map(({ texte }, i) => creerReponse(i + 1, texte));
  afficher(creer('p', 'nom', titre), creerTexte(question), creerListe(boutons));

  const { juste } = ordre[await attendreUneReponse(boutons)];
  boutons.forEach((bouton, i) => {
    bouton.classList.add(ordre[i].juste ? 'juste' : 'ratee');
  });
  bruit(juste ? 'juste' : 'faux', 0.8);
  const suite = creerBouton(textes.suite);
  afficher(
    creer('p', `verdict ${juste ? 'gagne' : ''}`, juste ? textes.bien : textes.mal),
    boutons[ordre.findIndex((reponse) => reponse.juste)],
    creerNote(explication),
    suite,
  );
  await attendreUnClic({ suite });
  bruit('clic');
  return juste;
}

function calculerLaPaie(justes) {
  const lignes = [
    { nom: textes.total.base, nombre: PAINS_DE_BASE },
    { nom: textes.total.memoire, nombre: justes * PAINS_PAR_BONNE_REPONSE },
    { nom: textes.total.histoire, nombre: (partie.paris ?? 0) * PAINS_PAR_PARI },
    { nom: textes.total.course, nombre: partie.course.pains },
  ];
  if (partie.scribe === 'pourMoi') lignes.push({ nom: textes.total.prime, nombre: RECOMPENSE });
  if (partie.scribe === 'attrape') {
    const total = lignes.reduce((somme, { nombre }) => somme + nombre, 0);
    lignes.push({ nom: textes.total.amende, nombre: -Math.floor(total / 2) });
  }
  return lignes.filter(({ nombre }) => nombre !== 0);
}

async function montrerLaPaie(lignes, total) {
  const compte = creer('div', 'papyrus paie');
  $('#acteurs').append(compte);
  afficher();
  for (const { nom, nombre } of lignes) {
    const ligne = creer('p', nombre < 0 ? 'perte' : '');
    ligne.append(creer('span', '', nom), creer('b', '', nombre < 0 ? nombre : `+${nombre}`));
    compte.append(ligne);
    bruit('pop', 0.6);
    await attendre(420);
  }
  const resultat = creer('p', 'total');
  resultat.append(
    creerImage('objets/pains.webp'),
    creer('b', '', total),
    creerMarque(partie.marque),
  );
  compte.append(resultat);
  bruit('fanfare', 0.7);

  const suite = creerBouton(textes.suite);
  afficher(suite);
  await attendreUnClic({ suite });
  bruit('clic');
  compte.remove();
}
