import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { compter } from '../moteur/carnet.js';
import { dire } from '../moteur/dialogue.js';
import {
  afficher,
  attendreUneReponse,
  creerListe,
  creerReponse,
  creerTexte,
} from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { attendre } from '../outils/divers.js';
import { bruit } from '../moteur/son.js';
import { enquete } from '../textes/atelier.js';

const textes = enquete.ouvrier;

/** L'ouvrier ment. Le joueur le coince avec ses propres phrases, ou avec ce qu'il a déjà. */
export async function interrogerLOuvrier() {
  bruit('clic');
  faireFace('ouvrier');
  if (!partie.aveu) await dire(await leCoincer());
  await dire(textes.aveu);
  partie.aveu = true;
  compter();
  bruit('trouve', 0.8);
  viderLaScene();
}

/** Donne ce qu'Orakis dit pour faire parler l'ouvrier. */
async function leCoincer() {
  for (let erreurs = 0; ; erreurs += 1) {
    const choix = await choisirDeuxPhrases();
    if (choix === 'raccourci') return textes.raccourcis[partie.chemin].repliques;
    if (choix.every((rang) => textes.contradiction.includes(rang))) return textes.piege;

    bruit('faux');
    await dire(textes.erreurs[Math.min(erreurs, textes.erreurs.length - 1)]);
  }
}

/** Le joueur montre deux phrases, ou se sert de ce qu'il a gagné le matin. */
async function choisirDeuxPhrases() {
  const phrases = textes.phrases.map((phrase, i) => creerReponse(i + 1, phrase));
  const raccourci = creerReponse('★', textes.raccourcis[partie.chemin].texte, 'speciale');
  const boutons = [...phrases, raccourci];
  afficher(creerTexte(textes.consigne), creerListe(boutons));

  const choisies = new Set();
  while (choisies.size < 2) {
    const rang = await attendreUneReponse(boutons);
    bruit('clic');
    if (boutons[rang] === raccourci) return 'raccourci';
    if (choisies.has(rang)) choisies.delete(rang);
    else choisies.add(rang);
    phrases[rang].classList.toggle('choisie', choisies.has(rang));
  }
  await attendre(350); // le temps de voir son choix
  return [...choisies];
}
