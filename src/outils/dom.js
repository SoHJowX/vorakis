export const $ = (selecteur) => document.querySelector(selecteur);

/** Ajoute les espaces insécables de la ponctuation française, et garde « retiens-le » entier. */
function composer(texte) {
  return String(texte)
    .replace(/ ([:?!;»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(?<=\p{L})-(?=\p{L})/gu, '-\u2060');
}

export function creer(balise, classe = '', texte = '') {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte) ecrire(element, texte);
  return element;
}

export function ecrire(element, texte) {
  element.textContent = composer(texte);
}

/** Crée une image du dossier assets : creerImage('objets/crochet.webp', 'crochet'). */
export function creerImage(fichier, classe = '', description = '') {
  const image = creer('img', classe);
  image.src = `assets/${fichier}`;
  image.alt = description;
  image.draggable = false;
  return image;
}

/** Crée un lien. Une page web s'ouvre dans un nouvel onglet, pour ne pas quitter la partie. */
export function creerLien({ nom, adresse }) {
  const lien = creer('a', '', nom);
  lien.href = adresse;
  if (adresse.startsWith('https:')) {
    lien.target = '_blank';
    lien.rel = 'noopener';
  }
  return lien;
}

/** Rejoue l'animation CSS d'une classe, même si l'élément la porte déjà. */
export function relancerAnimation(element, classe) {
  element.classList.remove(classe);
  void element.offsetWidth; // force le navigateur à voir que la classe est partie
  element.classList.add(classe);
}

/** Le temps de lire : un doigt qui tapote pour avancer ne doit pas choisir sans le vouloir. */
const DELAI_AVANT_DE_CHOISIR = 420;

/** Attend un clic sur l'un des boutons { cle: bouton } et donne sa clé. */
export function attendreUnClic(boutons, { delai = DELAI_AVANT_DE_CHOISIR } = {}) {
  const ouverture = performance.now() + delai;
  return new Promise((resoudre) => {
    for (const [cle, bouton] of Object.entries(boutons)) {
      bouton.addEventListener('click', () => {
        if (performance.now() >= ouverture) resoudre(cle);
      });
    }
  });
}
