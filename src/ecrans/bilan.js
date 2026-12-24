import { $, attendreUnClic, creer, ecrire } from '../outils/dom.js';
import { creerEntree } from '../moteur/carnet.js';
import { memoire } from '../moteur/memoire.js';
import { creerBouton } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, voix } from '../moteur/son.js';
import { creerOrakisVivant } from '../orakis/vivant.js';
import { bilan as textes, credits, vestiaire } from '../textes/interface.js';
import { savoirs, sources } from '../textes/savoirs.js';
import { creerVignette } from './vignette.js';

const ADRESSE = 'vorakis.com';

/** Ce que vaut l'enquête, selon le nombre d'essais. */
const RESULTATS = { 1: 'premierCoup', 2: 'deuxiemeEssai', 3: 'aide' };

/** L'écran de fin du jour 1. Se termine quand le joueur veut essayer un autre chemin. */
export async function montrerBilan() {
  const ecran = $('#bilan');
  const bravo = partie.essais === 1;
  const resultat = textes.resultats[RESULTATS[partie.essais]];
  const orakis = creerOrakisVivant(bravo ? 'etoile' : 'joie');
  const rejouer = creerBouton(textes.rejouer, 'clair');
  const nombreDeChemins = memoire.chemins?.length ?? 1;

  ecran.replaceChildren(
    creer('p', 'nom', textes.titre),
    orakis.element,
    creer('p', 'replique', resultat.titre),
    creer('p', 'paragraphe', textes.explication),
    ...creerCadeaux(),
    creer('h2', '', textes.titreChoix),
    creerGrille([
      textes.chemins[partie.chemin],
      textes.or[partie.or],
      textes.cachettes[partie.cachette],
    ]),
    creer('p', 'paragraphe', textes.cheminsTrouves[nombreDeChemins - 1]),
    creerBoutons(rejouer, resultat.partage),
    creer('h2', '', textes.titreSavoirs),
    creerGrille(partie.savoirs.map((savoir) => savoirs[savoir])),
    creer('p', 'paragraphe', textes.utilite),
    creerSources(),
    creerCredits(),
  );
  ecran.hidden = false;
  ecran.scrollTop = 0;
  voix('orakis', bravo ? 'waouh' : 'content');

  await attendreUnClic({ rejouer });
  bruit('clic');
  ecran.hidden = true;
  ecran.replaceChildren();
}

function creerGrille(entrees) {
  const grille = creer('div', 'grille');
  grille.append(...entrees.map(creerEntree));
  return grille;
}

function creerCadeaux() {
  if (!partie.cadeaux.length) return [];
  const grille = creer('div', 'grille');
  for (const accessoire of partie.cadeaux) {
    const cadeau = creer('div', 'cadeau');
    cadeau.append(creerVignette(accessoire), creer('b', '', vestiaire.noms[accessoire]));
    grille.append(cadeau);
  }
  return [creer('h2', '', vestiaire.nouveau), grille];
}

function creerBoutons(rejouer, texteAPartager) {
  const partager = creerBouton(textes.partager);
  partager.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`${texteAPartager}\n${ADRESSE}`);
    } catch {
      return; // le navigateur a refusé la copie : le bouton ne doit pas dire le contraire
    }
    ecrire(partager, textes.copie);
    bruit('juste');
  });

  const accueil = creerBouton(textes.accueil, 'clair');
  accueil.addEventListener('click', () => location.reload());

  const boutons = creer('div', 'boutons');
  boutons.append(rejouer, partager, accueil);
  return boutons;
}

/** Ce qui est vrai et ce qui est inventé, avec un lien vers chaque source. */
function creerSources() {
  const details = creer('details');
  details.append(creer('summary', '', textes.sources));
  for (const { sujet, statut, texte, lien } of sources) {
    const titre = creer('h3', '', sujet);
    titre.append(creer('em', '', statut));
    const explication = creer('p', '', `${texte} `);
    if (lien) explication.append(creerLien(lien));
    details.append(titre, explication);
  }
  return details;
}

function creerCredits() {
  const details = creer('details');
  details.append(creer('summary', '', textes.credits));
  for (const { texte, liens } of credits) {
    const paragraphe = creer('p', '', texte);
    for (const lien of liens) paragraphe.append(' ', creerLien(lien));
    details.append(paragraphe);
  }
  return details;
}

function creerLien({ adresse, nom }) {
  const lien = creer('a', '', nom);
  lien.href = adresse;
  lien.target = '_blank';
  lien.rel = 'noopener';
  return lien;
}
