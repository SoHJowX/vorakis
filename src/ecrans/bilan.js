import { $, attendreUnClic, creer, creerLien, ecrire } from '../outils/dom.js';
import { avancementDuCarnet, creerEntree } from '../moteur/carnet.js';
import { memoire } from '../moteur/memoire.js';
import { creerBouton } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, voix } from '../moteur/son.js';
import { creerOrakisVivant } from '../orakis/vivant.js';
import { accueil, bilan as textes, reseaux, vestiaire } from '../textes/interface.js';
import { savoirs, sources } from '../textes/savoirs.js';
import { creerEtoiles } from './etoiles.js';
import { creerMentions } from './mentions.js';
import { ouvrirLeMortDuJour } from './mort-du-jour.js';
import { calculerLesResultats, ETOILES_MAX, trouverLeRang } from './notes.js';
import { partagerLImage } from './partage.js';
import { creerVignette } from './vignette.js';

const RANG_DE_BRAVO = 8;

/** L'écran de fin du jour 1. Se termine quand le joueur veut rejouer. */
export async function montrerBilan() {
  const ecran = $('#bilan');
  const resultats = calculerLesResultats(partie);
  const points = resultats.reduce((total, { etoiles }) => total + etoiles, 0);
  const rang = trouverLeRang(points, textes.rangs);
  const bravo = points >= RANG_DE_BRAVO;
  const orakis = creerOrakisVivant(bravo ? 'etoile' : 'joie');
  const rejouer = creerBouton(textes.rejouer);

  ecran.replaceChildren(
    creer('p', 'nom', textes.titre),
    orakis.element,
    creer('p', 'rang', rang.nom),
    creer('p', 'note', rang.texte),
    creerResultats(resultats),
    creerBoutons(rejouer, resultats, rang),
    creer('p', 'paragraphe', textes.suite),
    ...creerReseaux(),
    ...creerCadeaux(),
    creer('h2', '', textes.titreChoix),
    creerGrille(listerLesChoix()),
    creer('h2', '', `${textes.collection} ${avancementDuCarnet()}`),
    creer('p', 'paragraphe', toutEstAppris() ? textes.toutAppris : textes.aApprendre),
    creer('h2', '', textes.titreSavoirs),
    creerGrille(partie.savoirs.map((savoir) => savoirs[savoir])),
    creer('p', 'paragraphe', textes.utilite),
    creerSources(),
    creerDepliant(textes.mentions, creerMentions()),
  );
  ecran.hidden = false;
  ecran.scrollTop = 0;
  bruit('fanfare', 0.7);
  voix('orakis', bravo ? 'waouh' : 'content');

  await attendreUnClic({ rejouer });
  bruit('clic');
  ecran.hidden = true;
  ecran.replaceChildren();
}

const toutEstAppris = () => (memoire.savoirs ?? []).length >= Object.keys(savoirs).length;

function creerResultats(resultats) {
  const tableau = creer('div', 'resultats');
  resultats.forEach(({ nom, etoiles, commentaire }, i) => {
    const ligne = creer('div', 'resultat');
    ligne.style.setProperty('--retard', `${i * 0.18}s`);
    const { titre, [commentaire]: texte } = textes.parties[nom];
    ligne.append(creer('b', '', titre), creerEtoiles(etoiles, ETOILES_MAX), creer('p', '', texte));
    tableau.append(ligne);
  });
  return tableau;
}

function listerLesChoix() {
  return [
    textes.chemins[partie.chemin],
    textes.enquete[partie.enquete.reussie ? 'reussie' : 'ratee'],
    textes.scribe[partie.scribe],
  ];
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

function creerBoutons(rejouer, resultats, rang) {
  const partager = creerBouton(textes.partager);
  partager.addEventListener('click', async () => {
    partager.disabled = true;
    const lignes = resultats.map(({ nom, etoiles }) => ({
      titre: textes.parties[nom].titre,
      etoiles,
    }));
    const message = await partagerLImage({
      rang: rang.nom,
      marque: partie.marque,
      lignes,
      total: ETOILES_MAX,
    });
    if (message) ecrire(partager, message);
    partager.disabled = false;
  });
  const mort = creerBouton(accueil.mortDuJour, 'clair');
  mort.addEventListener('click', ouvrirLeMortDuJour);
  const retour = creerBouton(textes.accueil, 'clair');
  retour.addEventListener('click', () => location.reload());

  const boutons = creer('div', 'boutons');
  boutons.append(partager, rejouer, mort, retour);
  return boutons;
}

/** Les comptes du projet, s'ils ont une adresse. */
function creerReseaux() {
  const ouverts = reseaux.filter(({ adresse }) => adresse);
  if (!ouverts.length) return [];
  const paragraphe = creer('p', 'paragraphe', `${textes.suivre} `);
  for (const reseau of ouverts) paragraphe.append(creerLien(reseau), ' ');
  return [paragraphe];
}

/** Ce qui est vrai et ce qui est inventé, avec un lien vers chaque source. */
function creerSources() {
  const elements = sources.flatMap(({ sujet, statut, texte, lien }) => {
    const titre = creer('h3', '', sujet);
    titre.append(creer('em', '', statut));
    const explication = creer('p', '', `${texte} `);
    if (lien) explication.append(creerLien(lien));
    return [titre, explication];
  });
  return creerDepliant(textes.sources, elements);
}

function creerDepliant(titre, elements) {
  const details = creer('details');
  details.append(creer('summary', '', titre), ...elements);
  return details;
}
