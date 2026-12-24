import { attendreUnClic } from '../outils/dom.js';
import { attendre, melanger } from '../outils/divers.js';
import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { accrocherZone, creerZone } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import { afficher, choisir, creerTexte } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { resine as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { verser } from './versement.js';

const ZONES = {
  pied: { x: 620, y: 480 },
  ventre: { x: 800, y: 440, nomAuDessus: true },
  main: { x: 905, y: 466 },
};

/** La résine entre par le trou dans le pied : c'est ce qui servira pour la jambe du roi. */
export async function resine() {
  entrerDansLAtelier();
  faireEntrer('nakht', 'verse', { x: '50%' });
  await dire(textes.debut, { x: '50%' });
  await devinerParOu();

  const quantite = await verser();
  bruit(quantite === 'parfait' ? 'juste' : 'faux', 0.7);
  faireEntrer('nakht', 'verse');
  await dire(textes.bilans[quantite]);
  faireFace('nakht');
  await dire(textes.fin);
  await deduire();
  apprendre('resine');
}

/** C'est la règle qui servira pour la jambe du roi : le joueur doit la trouver lui-même. */
async function deduire() {
  const [juste] = textes.deductions;
  const reponses = melanger(textes.deductions);
  const choix = await choisir(textes.deduction, reponses);
  const trouve = reponses[choix] === juste;
  bruit(trouve ? 'juste' : 'faux', 0.7);
  await dire(trouve ? textes.bien : textes.mal);
}

async function devinerParOu() {
  for (;;) {
    viderLaScene();
    const zones = {};
    for (const [nom, { x, y, nomAuDessus }] of Object.entries(ZONES)) {
      zones[nom] = creerZone(textes.zones[nom], { nomAuDessus });
      accrocherZone(zones[nom], { x, y });
    }
    afficher(creerTexte(textes.question));
    const choix = await attendreUnClic(zones);
    for (const zone of Object.values(zones)) zone.remove();
    if (choix === textes.juste) return;

    bruit('faux');
    await attendre(150);
    faireEntrer('nakht', 'verse', { x: '50%' });
    await dire(textes.erreur, { x: '50%' });
  }
}
