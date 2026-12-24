import { $, attendreUnClic, creer, ecrire } from '../outils/dom.js';
import { faireEntrer, viderLaScene } from '../moteur/acteurs.js';
import { listerLesIndices } from '../moteur/carnet.js';
import { afficher, choisir, creerBouton, creerTexte } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { enquete } from '../textes/atelier.js';

const textes = enquete.conclusion;

/** Le joueur écrit sa version des faits en remplissant trois trous. Rend les trous mal remplis. */
export async function conclure() {
  faireEntrer('orakis', 'pense', { x: '16%', hauteur: '52%' });
  const reponses = {
    cause: textes.trous.cause.reponses,
    situation: textes.trous.situation.reponses,
    preuve: Object.fromEntries(
      listerLesIndices().map(({ cle, titre, court }) => [cle, `${titre} : ${court}`]),
    ),
  };
  const { feuille, trous } = creerLaFeuille();
  const choix = {};

  let suivant = 'cause';
  while (suivant) {
    trous[suivant].classList.add('en-cours');
    choix[suivant] = await choisir(null, reponses[suivant]);
    trous[suivant].classList.remove('en-cours');
    ecrire(trous[suivant], reponses[suivant][choix[suivant]]);
    trous[suivant].classList.add('rempli');
    suivant = Object.keys(trous).find((trou) => !choix[trou]) ?? (await relire(trous));
  }

  feuille.remove();
  viderLaScene();
  return Object.keys(trous).filter((trou) => !estJuste(trou, choix));
}

function creerLaFeuille() {
  const feuille = creer('div', 'papyrus conclusion');
  const trous = {};
  for (const [nom, { avant }] of Object.entries(textes.trous)) {
    trous[nom] = creer('button', 'trou', '…');
    const phrase = creer('p', '', `${avant} `);
    phrase.append(trous[nom]);
    feuille.append(phrase);
  }
  $('#acteurs').append(feuille);
  return { feuille, trous };
}

/** Tout est rempli : le joueur valide, ou touche un trou pour le changer. */
async function relire(trous) {
  const valider = creerBouton(textes.valider);
  afficher(creerTexte(textes.consigne), valider);
  const choix = await attendreUnClic({ ...trous, valider }, { delai: 200 });
  bruit('clic');
  return choix === 'valider' ? null : choix;
}

/** Un trou est juste si c'est la bonne réponse et, pour la preuve, si la note était vraie. */
function estJuste(trou, choix) {
  if (choix[trou] !== textes.juste[trou]) return false;
  const { preuve } = textes.juste;
  return trou !== 'preuve' || partie.notes[preuve] === enquete.zones[preuve].vraie;
}
