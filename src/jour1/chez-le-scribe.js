import { $, attendreUnClic, creer } from '../outils/dom.js';
import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire } from '../moteur/dialogue.js';
import { afficher, creerTexte } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { chezLeScribe as textes } from '../textes/matin.js';

const ERREURS_AVANT_AIDE = 2;

/** Le scribe : lequel de ses ouvriers a menti ? */
export async function chezLeScribe() {
  await dire(textes.debut);
  await trouverLeMenteur();

  bruit('juste');
  await dire(textes.juste);
  await apprendre('registre');
  await dire(textes.fin);
}

async function trouverLeMenteur() {
  for (let erreurs = 1; ; erreurs += 1) {
    viderLaScene();
    const absent = await montrerLaListe();
    faireFace('scribe');
    if (absent.menteur) return;

    bruit('faux');
    await dire(absent.erreur);
    if (erreurs === ERREURS_AVANT_AIDE) await dire(textes.aide);
  }
}

async function montrerLaListe() {
  const liste = creer('div', 'liste-des-absents');
  const lignes = textes.absents.map(({ jour, nom, excuse }) => {
    const ligne = creer('button');
    ligne.append(creer('i', '', jour), creer('b', '', nom), creer('span', '', excuse));
    return ligne;
  });
  liste.append(...lignes);
  $('#acteurs').append(liste);
  afficher(creerTexte(textes.consigne));

  const rang = await attendreUnClic(lignes);
  liste.remove();
  return textes.absents[rang];
}
