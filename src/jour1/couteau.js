import { $, creerImage, relancerAnimation } from '../outils/dom.js';
import { attendre, entreDeux } from '../outils/divers.js';
import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { montrerDecor, poserObjet } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import { annoncer, choisir } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique, voix } from '../moteur/son.js';
import { couteau as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';
import { inciser } from './incision.js';

const SECONDES_POUR_FUIR = 8;
const CACHETTE_PAR_DEFAUT = 'marche';

/** Le nouveau ouvre le ventre du mort, puis il court : tout l'atelier lui jette des pierres. */
export async function couteau() {
  entrerDansLAtelier({ panier: true });
  faireFace('nakht', 'couteau');
  await dire(textes.debut);
  viderLaScene();
  await inciser();

  partie.cachette = await fuir();
  await SE_CACHER[partie.cachette]();

  viderLaScene();
  entrerDansLAtelier({ panier: true });
  faireEntrer('orakis', 'rate');
  faireEntrer('nakht', 'calme');
  await dire(textes.fin);
}

async function fuir() {
  reglerMusique({ volume: 0.62, clarte: 12000, transition: 0.3 });
  const orakis = faireEntrer('orakis', 'hein', { x: '50%' });
  orakis.element.classList.add('panique');
  await annoncer(textes.annonce, { secondes: 1.1 });

  const arreterLesPierres = jeterDesPierres();
  const cachette = await choisir(textes.question, textes.cachettes, {
    secondes: SECONDES_POUR_FUIR,
  });
  arreterLesPierres();
  await attendre(150);
  if (!cachette) await seFaireToucher(orakis);

  bruit('course', 0.8);
  viderLaScene();
  reglerMusique({ volume: 0.42, clarte: 1300 });
  return cachette ?? CACHETTE_PAR_DEFAUT;
}

async function seFaireToucher(orakis) {
  bruit('pierre');
  voix('orakis', 'aie');
  faireEntrer('orakis', 'rate');
  orakis.element.classList.remove('panique');
  await annoncer(textes.tropTard, { secondes: 1 });
}

/** Lance des pierres sans arrêt. Rend la fonction qui les arrête. */
function jeterDesPierres() {
  jeterUnePierre();
  const horloge = setInterval(jeterUnePierre, 190);
  return () => clearInterval(horloge);
}

async function jeterUnePierre() {
  const versLaDroite = Math.random() < 0.5;
  const secondes = entreDeux(0.55, 0.9);
  const pierre = creerImage('objets/pierre.webp', 'pierre');
  const trajet = {
    '--x-depart': versLaDroite ? '-15%' : '112%',
    '--x-arrivee': versLaDroite ? '112%' : '-15%',
    '--y-depart': `${entreDeux(15, 60)}%`,
    '--y-arrivee': `${entreDeux(35, 80)}%`,
    'animation-duration': `${secondes}s`,
  };
  for (const [propriete, valeur] of Object.entries(trajet)) {
    pierre.style.setProperty(propriete, valeur);
  }
  $('#acteurs').append(pierre);
  bruit('vole', 0.3);

  await attendre(secondes * 1000);
  pierre.remove();
  if (Math.random() < 0.4) {
    bruit('pierre', 0.35);
    relancerAnimation($('#scene'), 'secoue');
  }
}

const SE_CACHER = {
  async marche() {
    montrerDecor('thebes');
    faireEntrer('orakis', 'calme');
    faireEntrer('henout', 'dit');
    await dire(textes.marche);
  },

  async nil() {
    const [avant, apres] = textes.nil;
    montrerDecor('roseaux');
    const croco = poserObjet('croco', { x: 900, y: 640, largeur: 420 });
    const derive = croco.animate(
      { transform: ['translateX(120px)', 'translateX(-90px)'] },
      { duration: 9000, fill: 'forwards' },
    );
    await dire(avant);

    derive.cancel();
    bruit('plouf');
    croco.animate(
      { transform: ['translate(-20px, 0)', 'translate(-190px, -40px) scale(1.5)'] },
      { duration: 260, fill: 'forwards', easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)' },
    );
    await dire(apres);
  },

  async sel() {
    montrerDecor('atelier');
    bruit('sel');
    const cuve = creerImage('objets/cuve.webp', 'cuve');
    $('#acteurs').append(cuve);
    faireEntrer('orakis', 'calme', { x: '30%', bas: '13%', hauteur: '62%' });
    await dire(textes.sel);
    cuve.remove();
  },
};
