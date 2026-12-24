import { $, attendreUnClic, creer, creerImage } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { creerZone } from '../moteur/decor.js';
import { dire, questionner } from '../moteur/dialogue.js';
import { afficher, choisir, creerTexte, secouer } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { tete as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';

/** Où sont les trous sur le dessin (en %), et comment tourner le crochet pour y entrer. */
const TROUS = {
  oreille: { x: 71, y: 55, angle: -8 },
  nez: { x: 13, y: 53, angle: 14, nomAuDessus: true },
  bouche: { x: 34, y: 74, angle: -8 },
  crane: { x: 58, y: 14, angle: 180, nomAuDessus: true },
};
const BON_TROU = 'nez';

const COUPS_POUR_CASSER = 3;
const QUESTIONS_PERMISES = 2;

/** Par où passe le crochet qui sort le cerveau, et qu'est-ce qu'on en fait ? */
export async function tete() {
  entrerDansLAtelier();
  faireFace('nakht');
  await dire(textes.debut);
  await dire(textes.nebi[partie.chemin]);
  await dire(textes.crochet);
  await chercherLeTrou();

  faireFace('nakht');
  const { question, reponses, juste } = textes.cerveau;
  const choix = await choisir(question, reponses);
  await dire(choix === juste ? textes.bien : textes.mal);
  await dire(textes.coeur);
  apprendre('nez');
  await questionner(textes.demande, textes.questions, textes.suite, QUESTIONS_PERMISES);
}

async function chercherLeTrou() {
  const essayes = [];
  for (;;) {
    viderLaScene();
    const { dessin, crochet, zones } = dessinerLaTete(essayes);
    afficher(creerTexte(textes.consigne));

    const trou = await attendreUnClic(zones);
    for (const zone of Object.values(zones)) zone.remove();
    await enfoncer(crochet, trou);
    if (trou === BON_TROU) {
      await casserLOs(dessin, crochet);
      await sortirLeCerveau(dessin, crochet);
      dessin.remove();
      return;
    }

    essayes.push(trou);
    bruit('faux');
    await attendre(300);
    dessin.remove();
    faireEntrer('nakht', 'dur', { x: '50%' });
    await dire(textes.zones[trou].erreur);
  }
}

function dessinerLaTete(essayes) {
  const dessin = creer('div', 'tete-de-nebi');
  const crochet = creerImage('objets/crochet.webp', 'crochet');
  dessin.append(creerImage('objets/tete.webp', 'profil', 'La tête du mort, de profil'), crochet);

  const zones = {};
  for (const [nom, { x, y, nomAuDessus }] of Object.entries(TROUS)) {
    const zone = creerZone(textes.zones[nom].nom, { nomAuDessus });
    zone.classList.toggle('ecartee', essayes.includes(nom));
    zone.style.left = `${x}%`;
    zone.style.top = `${y}%`;
    zones[nom] = zone;
  }
  dessin.append(...Object.values(zones));
  $('#acteurs').append(dessin);
  return { dessin, crochet, zones };
}

async function enfoncer(crochet, trou) {
  const { x, y, angle } = TROUS[trou];
  const recul = trou === BON_TROU ? 6 : 8;
  crochet.style.left = `${x - recul}%`;
  crochet.style.top = `${y - 2}%`;
  crochet.style.rotate = `${angle}deg`;
  bruit('vole');
  await attendre(420);
}

/** Trois coups secs, et l'os au fond du nez cède. */
async function casserLOs(dessin, crochet) {
  const nez = creerZone('');
  const { x, y } = TROUS[BON_TROU];
  nez.classList.add('a-taper');
  nez.style.left = `${x}%`;
  nez.style.top = `${y}%`;
  dessin.append(nez);
  afficher(creerTexte(textes.casser));

  for (let coup = 1; coup <= COUPS_POUR_CASSER; coup += 1) {
    await attendreUnClic({ nez }, { delai: 120 });
    crochet.animate(
      { transform: ['translate(0, 0)', 'translate(22%, -14%)', 'translate(0, 0)'] },
      { duration: 170 },
    );
    bruit(coup === COUPS_POUR_CASSER ? 'pierre' : 'lourd', 0.7);
    secouer(coup * 15);
  }
  nez.remove();
  afficher();
  await attendre(250);
}

async function sortirLeCerveau(dessin, crochet) {
  bruit('coule', 0.7);
  crochet.style.top = '44%';
  await attendre(420);
  crochet.style.top = '60%';
  dessin.append(creerImage('objets/cerveau.webp', 'cerveau'));
  bruit('ploc');
  await attendre(1150); // le cerveau tombe et rebondit par terre
  bruit('ploc', 0.6);
  await attendre(650);
}
