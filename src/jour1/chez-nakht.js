import { faireFace, viderLaScene } from '../moteur/acteurs.js';
import { apprendre } from '../moteur/carnet.js';
import { montrerDecor } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import { choisirUneCarte } from '../moteur/gros-plan.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { chezNakht as textes } from '../textes/matin.js';

/** L'homme au masque : trois morts, trois causes. Le dernier se devine tout seul. */
export async function chezNakht() {
  await dire(textes.debut);
  viderLaScene();
  montrerDecor('atelier');
  reglerMusique({ volume: 0.38, clarte: 900 });
  faireFace('nakht');
  await dire(textes.essai);

  await trouverLeCorps('serpent');
  await apprendre('serpent');
  await trouverLeCorps('chute', ['serpent']);
}

async function trouverLeCorps(cause, dejaTrouves = []) {
  const { question, erreur, juste } = textes[cause];
  for (;;) {
    viderLaScene();
    const corps = await choisirUneCarte(question, textes.corps, dejaTrouves);
    faireFace('nakht');
    if (corps === cause) break;

    bruit('faux');
    await dire(erreur);
  }
  bruit('juste');
  await dire(juste);
}
