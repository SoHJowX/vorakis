import { attendreUnClic, creer } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { montrerDecor } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import { etalerLesCartes } from '../moteur/gros-plan.js';
import { afficher, creerTexte } from '../moteur/panneau.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { chezNakht as textes } from '../textes/matin.js';

/** L'homme au masque : trois morts, trois causes, et c'est à la fin qu'il dit si c'est juste. */
export async function chezNakht() {
  await dire(textes.debut);
  montrerDecor('atelier');
  reglerMusique({ volume: 0.38, clarte: 900 });

  for (;;) {
    viderLaScene();
    const juste = await associer();
    faireFace('nakht');
    if (juste) break;
    bruit('faux');
    await dire(textes.erreur);
  }
  bruit('juste');
  await dire(textes.juste);
  apprendre('serpent');
}

/** Le joueur donne une cause à chaque mort. Vrai si tout est bon. */
async function associer() {
  const { table, cartes } = etalerLesCartes(textes.corps);
  const libres = { ...cartes };
  let erreurs = 0;

  for (const [cause, question] of Object.entries(textes.questions)) {
    const restants = Object.keys(libres);
    if (restants.length > 1) afficher(creerTexte(question));
    const corps = restants.length > 1 ? await attendreUnClic(libres, { delai: 200 }) : restants[0];

    libres[corps].classList.add('deja-vu');
    libres[corps].append(creer('b', 'etiquette', textes.reponses[cause]));
    delete libres[corps];
    if (corps !== cause) erreurs += 1;
    bruit('clic');
  }
  await attendre(900); // le temps de voir les trois étiquettes
  table.remove();
  return erreurs === 0;
}
