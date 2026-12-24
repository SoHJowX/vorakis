import { gagner } from '../orakis/look.js';
import { partie } from '../moteur/partie.js';

/** Débloque un accessoire, et le retient pour l'écran de fin si c'est nouveau. */
export function gagnerCadeau(accessoire) {
  if (gagner(accessoire)) partie.cadeaux.push(accessoire);
}
