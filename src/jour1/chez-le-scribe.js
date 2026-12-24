import { $, creer } from '../outils/dom.js';
import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire, repondre } from '../moteur/dialogue.js';
import { afficher, creerTexte, montrerDuDoigt } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { chezLeScribe as textes } from '../textes/matin.js';

const ERREURS_AVANT_AIDE = 2;

/** Le scribe : lequel de ses ouvriers a menti ? */
export async function chezLeScribe() {
  await dire(textes.debut);
  await trouverLeMenteur();

  bruit('juste');
  await dire(textes.juste);
  apprendre('registre');
  partie.conseil = (await repondre(null, textes.conseils)).cle;
  await dire(textes.fin);
}

async function trouverLeMenteur() {
  for (let erreurs = 1; ; erreurs += 1) {
    viderLaScene();
    const lignes = await montrerDeuxLignes();
    faireFace('scribe');
    const innocent = lignes.find(({ contradiction }) => !contradiction);
    if (!innocent) return;

    bruit('faux');
    await dire(innocent.erreur);
    if (erreurs === ERREURS_AVANT_AIDE) await dire(textes.aide);
  }
}

async function montrerDeuxLignes() {
  const liste = creer('div', 'liste-des-absents');
  const lignes = textes.absents.map(({ jour, nom, excuse }) => {
    const ligne = creer('button');
    ligne.append(creer('i', '', jour), creer('b', '', nom), creer('span', '', excuse));
    return ligne;
  });
  liste.append(...lignes);
  $('#acteurs').append(liste);
  afficher(creerTexte(textes.consigne));

  const rangs = await montrerDuDoigt(lignes, 2);
  liste.remove();
  return rangs.map((rang) => textes.absents[rang]);
}
