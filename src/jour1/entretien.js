import { $, attendreUnClic, creer } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { dire, repondre } from '../moteur/dialogue.js';
import { garder } from '../moteur/memoire.js';
import { afficher, creerTexte, tamponner } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { look } from '../orakis/look.js';
import { entretien as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { creerMarque } from './marques.js';

/** Nakht embauche Orakis, après un mot sur ce qu'il porte. */
export async function entretien() {
  entrerDansLAtelier();
  reglerMusique({ volume: 0.38, clarte: 900 });
  await attendre(300);
  faireFace('nakht');

  const connaitDejaNakht = partie.chemin === 'nakht';
  if (!connaitDejaNakht) await arriver(textes.arrivee[partie.chemin]);
  await commenterLaTenue();
  if (!connaitDejaNakht) {
    await dire(textes.question);
    await repondre(null, textes.choix);
  }
  await dire(textes.roi);
  viderLaScene();
  await signer();
}

async function arriver({ debut, choix, fin }) {
  await dire(debut);
  await repondre(null, choix);
  await dire(fin);
}

async function commenterLaTenue() {
  const accessoire = look.tete || look.cou;
  if (!accessoire) return;
  await dire(textes.tenues[accessoire]);
  apprendre(`tenue-${accessoire}`);
}

/** Le joueur choisit le signe qui lui servira de signature, comme les vrais ouvriers. */
async function signer() {
  const { consigne, signes } = textes.marque;
  const contrat = creer('div', 'papyrus contrat');
  const boutons = Object.fromEntries(
    Object.entries(signes).map(([nom, titre]) => {
      const bouton = creer('button', 'signe');
      bouton.setAttribute('aria-label', titre);
      bouton.append(creerMarque(nom));
      return [nom, bouton];
    }),
  );
  contrat.append(...Object.values(boutons));
  $('#acteurs').append(contrat);
  afficher(creerTexte(consigne));

  partie.marque = await attendreUnClic(boutons);
  garder('marque', partie.marque);
  boutons[partie.marque].classList.add('choisie');
  bruit('clic');
  apprendre('marque');
  await attendre(500);
  bruit('fanfare', 0.8);
  await tamponner(textes.annonce);
  contrat.remove();
}
