import { $, attendreUnClic, creerImage } from '../outils/dom.js';
import { attendre, melanger } from '../outils/divers.js';
import { faireEntrer, faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { montrerDecor, poserObjet } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import { afficher, choisir, creerBouton, secouer } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { fuite as textes } from '../textes/atelier.js';
import { entrerDansLAtelier } from './atelier.js';

const SECONDES_AVANT_LE_CROCO = 1.6;

/** Ce qui se passe là où Orakis s'est caché, puis Nakht lui explique tout. */
export async function cachette() {
  await SE_CACHER[partie.cachette]();

  viderLaScene();
  entrerDansLAtelier();
  faireEntrer('orakis', 'rate');
  faireEntrer('nakht', 'calme');
  const [juste] = textes.raisons;
  const raisons = melanger(textes.raisons);
  const choix = await choisir(textes.pourquoi, raisons);
  await dire(raisons[choix] === juste ? textes.bien : textes.mal);
  await dire(textes.fin);
  apprendre('pierres');
}

const SE_CACHER = {
  async marche() {
    montrerDecor('thebes');
    faireFace('henout', 'dit');
    await dire(textes.marche);
  },

  async nil() {
    const { avant, sauter, apres, mordu } = textes.nil;
    montrerDecor('roseaux');
    const croco = poserObjet('croco', { x: 900, y: 640, largeur: 420 });
    const derive = croco.animate(
      { transform: ['translateX(120px)', 'translateX(-90px)'] },
      { duration: 9000, fill: 'forwards' },
    );
    await dire(avant);

    const bouton = creerBouton(sauter, 'geant');
    afficher(bouton);
    bruit('tambour');
    const reussi = await Promise.race([
      attendreUnClic({ bouton }, { delai: 0 }).then(() => true),
      attendre(SECONDES_AVANT_LE_CROCO * 1000),
    ]);
    derive.cancel();
    bruit('plouf');
    croco.animate(
      { transform: ['translate(-20px, 0)', 'translate(-190px, -40px) scale(1.5)'] },
      { duration: 260, fill: 'forwards', easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)' },
    );
    if (!reussi) secouer(120);
    await dire(reussi ? apres : mordu);
  },

  async sel() {
    montrerDecor('atelier');
    const cuve = sAsseoirDansLeSel('calme');
    await dire(textes.sel);
    cuve.remove();
  },

  async prison() {
    montrerDecor('atelier');
    const cuve = sAsseoirDansLeSel('rate');
    await dire(textes.prison);
    cuve.remove();
  },
};

function sAsseoirDansLeSel(pose) {
  bruit('sel');
  const cuve = creerImage('objets/cuve.webp', 'cuve');
  $('#acteurs').append(cuve);
  faireEntrer('orakis', pose, { x: '30%', bas: '13%', hauteur: '62%' });
  return cuve;
}
