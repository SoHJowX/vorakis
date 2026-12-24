import { faireFace } from '../moteur/acteurs.js';
import { compter } from '../moteur/carnet.js';
import { montrerDecor } from '../moteur/decor.js';
import { collectionner, partie } from '../moteur/partie.js';
import { reglerMusique } from '../moteur/son.js';
import { gagnerCadeau } from './cadeaux.js';
import { chezHenout } from './chez-henout.js';
import { chezLeScribe } from './chez-le-scribe.js';
import { chezNakht } from './chez-nakht.js';

/** Chaque chemin apprend autre chose, donne un accessoire et un avantage pour l'enquête. */
const CHEMINS = {
  henout: { jouer: chezHenout, cadeau: 'foulard' },
  scribe: { jouer: chezLeScribe, cadeau: 'calames' },
  nakht: { jouer: chezNakht, cadeau: 'chacal' },
};

export async function chemin() {
  const { jouer, cadeau } = CHEMINS[partie.chemin];
  montrerDecor('thebes');
  reglerMusique({ volume: 0.42, clarte: 1200 });
  faireFace(partie.chemin);
  await jouer();

  collectionner('chemins', partie.chemin);
  gagnerCadeau(cadeau);
  compter();
}
