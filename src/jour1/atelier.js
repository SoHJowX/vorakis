import { montrerDecor, poserObjet } from '../moteur/decor.js';

const CORPS = { x: 566, y: 338, largeur: 650 };
const PANIER = { x: 716, y: 296, largeur: 126 };

/** L'atelier de Nakht, avec un mort sur la table et parfois ses affaires. */
export function entrerDansLAtelier({ corps = 'corps-nebi', panier = false } = {}) {
  montrerDecor('atelier');
  if (panier) poserObjet('panier', PANIER);
  poserObjet(corps, CORPS);
}
