import { $, attendreUnClic } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { dire } from '../moteur/dialogue.js';
import { creerDessin, eclairerALaLampe, ouvrirGrosPlan } from '../moteur/gros-plan.js';
import { garder } from '../moteur/memoire.js';
import { afficher, annoncer, choisir, creerBouton, prevenir } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { lendemain as textes } from '../textes/soir.js';
import { entrerDansLAtelier } from './atelier.js';

/** Le matin, on voit les conséquences de la veille. Puis Baki arrive : la suite au jour 2. */
export async function lendemain() {
  const { reussie } = partie.enquete;
  entrerDansLAtelier({ corps: reussie ? 'corps-baki' : 'corps-ouvrier' });
  reglerMusique({ volume: 0.36, clarte: 800 });
  bruit('gong');
  $('#jour').textContent = 'Jour 2';
  await annoncer(textes.annonce.titre, { sousTitre: textes.annonce.sousTitre, secondes: 2.2 });
  await attendre(500);

  faireFace('nakht');
  if (reussie) await dire(textes.debut);
  else await decouvrirLOuvrier();
  await soupconner();
  await apprendreLesNouvelles();
  await dire(textes.roi);

  bruit('gong');
  reglerMusique({ volume: 0.7, clarte: 16000, transition: 0.5 });
  await annoncer(textes.aSuivre, { secondes: 2.6 });
  await attendre(1000);
}

/** Personne n'a prévenu les ouvriers. Le joueur regarde lui-même le pied du mort. */
async function decouvrirLOuvrier() {
  const { debut, pied, fin, suite } = textes.ouvrier;
  await dire(debut);
  const regarder = creerBouton(pied);
  afficher(regarder);
  await attendreUnClic({ regarder });
  viderLaScene();
  const grosPlan = ouvrirGrosPlan(creerDessin('pied'));
  eclairerALaLampe(grosPlan);
  afficher();
  bruit('gong', 0.7);
  await attendre(2200);
  grosPlan.remove();

  faireFace('nakht');
  await dire(fin);
  entrerDansLAtelier({ corps: 'corps-baki' });
  await dire(suite);
}

async function soupconner() {
  await dire(partie.chemin === 'henout' ? textes.bakiConnu : textes.bakiInconnu);
  const conseil = partie.chemin === 'henout' && partie.conseil;
  await dire(textes.accusation[conseil || 'sansConseil']);
  if (conseil) await dire(textes.cEstMoi);
  partie.soupcon = await choisir(textes.question, textes.soupcons);
  garder('soupcon', partie.soupcon);
  prevenir(textes.retenu, 'souvenir');
}

function apprendreLesNouvelles() {
  const { nouvelles } = textes;
  const remercie = partie.or === 'fille' && partie.scribe === 'convaincu';
  return dire(remercie ? nouvelles.convaincuParLaFille : nouvelles[partie.scribe]);
}
