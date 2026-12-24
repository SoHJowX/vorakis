import { creer } from '../outils/dom.js';
import { noms } from '../textes/interface.js';
import { donnerLaParole, eclairerToutLeMonde, faireEntrer } from './acteurs.js';
import { apprendre } from './carnet.js';
import { afficher, attendreUnGeste, choisir, creerFleche, creerTexte } from './panneau.js';
import { partie } from './partie.js';
import { voix } from './son.js';

const SORTIE = 'sortie';

/** Joue une réplique ou plusieurs. place change la position des personnages qui parlent. */
export async function dire(repliques, place) {
  for (const replique of [repliques].flat()) {
    const acteur = faireEntrer(replique.qui, replique.pose, place);
    donnerLaParole(replique.qui);
    acteur.parler(voix(replique.qui, replique.voix) || dureeDeLecture(replique.texte));
    await montrerReplique(replique);
  }
  eclairerToutLeMonde();
}

/** Affiche une réplique sans faire entrer celui qui parle. */
export async function montrerReplique({ qui, texte }) {
  afficher(creer('p', `nom ${qui}`, noms[qui]), creerTexte(texte), creerFleche());
  await attendreUnGeste();
}

/** Combien de temps bouge la bouche quand le son est coupé ou pas encore chargé. */
const dureeDeLecture = (texte) => Math.min(2.2, texte.length * 0.045);

/** Le joueur pose autant de questions qu'il veut, puis il met fin à la discussion. */
export async function questionner(titre, questions, texteDeSortie) {
  const reponses = Object.fromEntries(questions.map(({ question }, i) => [i, `« ${question} »`]));
  reponses[SORTIE] = texteDeSortie;

  const dejaVues = [];
  for (;;) {
    const choix = await choisir(titre, reponses, { dejaVues, sortie: SORTIE });
    if (choix === SORTIE) return;
    dejaVues.push(choix);

    const { reponse, savoir } = questions[choix];
    await dire(reponse);
    if (savoir && !partie.savoirs.includes(savoir)) await apprendre(savoir);
  }
}
