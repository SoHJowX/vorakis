import { attendre } from '../outils/divers.js';
import { faireEntrer, viderLaScene } from '../moteur/acteurs.js';
import { montrerDecor } from '../moteur/decor.js';
import { annoncer, choisir } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { chargerPose } from '../orakis/dessin.js';
import { fuite as textes } from '../textes/atelier.js';
import { courir } from './course/index.js';

/** La musique s'ouvre et accélère pendant la course. */
const MUSIQUE_DE_COURSE = { volume: 0.66, clarte: 14000, tempo: 1.12, transition: 0.4 };

/** Il a blessé un mort : tout l'atelier lui jette des pierres. S'il est pris, il peut réessayer. */
export async function fuite() {
  montrerDecor('atelier');
  chargerPose('court');
  chargerPose('saut');
  reglerMusique(MUSIQUE_DE_COURSE);
  const orakis = faireEntrer('orakis', 'hein', { x: '50%' });
  orakis.element.classList.add('panique');
  await annoncer(textes.annonce, { secondes: 1.1 });
  await attendre(250);
  viderLaScene();

  let toile = null;
  let encore = 'oui';
  while (encore === 'oui') {
    toile?.remove();
    bruit('course', 0.8);
    toile = await courirUneFois();
    encore = partie.course.attrape ? await choisir(textes.attrape, textes.encore) : 'non';
  }
  if (!partie.course.attrape && !partie.course.passee) {
    await annoncer(textes.sauve, { secondes: 1.1 });
    await attendre(300);
  }
  toile.remove();
  reglerMusique({ volume: 0.42, clarte: 1300 });
}

async function courirUneFois() {
  const { toile, cachette, ...course } = await courir();
  partie.course = course;
  partie.cachette = course.attrape ? 'prison' : cachette;
  return toile;
}
