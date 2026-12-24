import { $, attendreUnClic, creer, creerLien } from '../outils/dom.js';
import { creerBouton } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { carnet, accueil as textes } from '../textes/interface.js';
import { mentions } from '../textes/mentions.js';

/** Le contact, les données, l'hébergeur et les crédits. Se termine quand le joueur ferme. */
export async function ouvrirMentions() {
  const ecran = $('#mentions');
  const fermer = creerBouton(carnet.fermer);
  ecran.replaceChildren(creer('h2', '', textes.mentions), ...creerMentions(), fermer);
  ecran.hidden = false;
  fermer.focus({ preventScroll: true });
  bruit('page');

  await attendreUnClic({ fermer });
  bruit('clic');
  ecran.hidden = true;
  ecran.replaceChildren();
}

/** Un titre et un texte par rubrique, pour l'écran des mentions et pour la fin de la partie. */
export function creerMentions() {
  return mentions.flatMap(({ titre, texte, liens = [] }) => {
    const paragraphe = creer('p', '', texte);
    for (const lien of liens) paragraphe.append(' ', creerLien(lien));
    return [creer('h3', '', titre), paragraphe];
  });
}
