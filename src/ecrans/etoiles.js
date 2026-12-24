import { creer } from '../outils/dom.js';

/** Une rangée d'étoiles, pleines ou vides. */
export function creerEtoiles(pleines, total) {
  const rangee = creer('span', 'etoiles');
  rangee.setAttribute('role', 'img');
  rangee.setAttribute('aria-label', `${pleines} sur ${total}`);
  for (let i = 0; i < total; i += 1) {
    rangee.append(creer('i', i < pleines ? 'pleine' : '', '★'));
  }
  return rangee;
}
