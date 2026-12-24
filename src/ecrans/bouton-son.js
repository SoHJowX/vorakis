import { creer } from '../outils/dom.js';
import { couperLeSon, sonCoupe } from '../moteur/son.js';

const HAUT_PARLEUR = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path class="plein" d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z" />
    <path class="ondes" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
    <path class="croix" d="M16 9.5l5 5M21 9.5l-5 5" />
  </svg>`;

/** Le bouton qui coupe et remet le son. L'icône suit la classe son-coupe de la page. */
export function creerBoutonSon() {
  const bouton = creer('button', 'bouton-son');
  bouton.innerHTML = HAUT_PARLEUR;
  bouton.setAttribute('aria-label', 'Couper ou remettre le son');
  bouton.addEventListener('click', () => couperLeSon(!sonCoupe()));
  return bouton;
}
