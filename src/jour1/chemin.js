import { faireFace } from '../moteur/acteurs.js';
import { noterIndice } from '../moteur/carnet.js';
import { montrerDecor } from '../moteur/decor.js';
import { partie, retenirLeChemin } from '../moteur/partie.js';
import { reglerMusique } from '../moteur/son.js';
import { gagnerCadeau } from './cadeaux.js';
import { chezHenout } from './chez-henout.js';
import { chezLeScribe } from './chez-le-scribe.js';
import { chezNakht } from './chez-nakht.js';

/** Chaque chemin donne un indice sur la mort de Nébi et un accessoire. */
const CHEMINS = {
  henout: { jouer: chezHenout, indice: 'henout', cadeau: 'foulard' },
  scribe: { jouer: chezLeScribe, indice: 'registre', cadeau: 'calames' },
  nakht: { jouer: chezNakht, indice: 'lecon', cadeau: 'chacal' },
};

export async function chemin() {
  const { jouer, indice, cadeau } = CHEMINS[partie.chemin];
  montrerDecor('thebes');
  reglerMusique({ volume: 0.42, clarte: 1200 });
  faireFace(partie.chemin);
  await jouer();

  noterIndice(indice);
  retenirLeChemin(partie.chemin);
  gagnerCadeau(cadeau);
}
