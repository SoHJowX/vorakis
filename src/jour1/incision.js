import { creer, creerImage } from '../outils/dom.js';
import { attendre, borner } from '../outils/divers.js';
import { creerDessin, ouvrirGrosPlan } from '../moteur/gros-plan.js';
import { afficher, creerBouton, creerTexte } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { couteau as textes } from '../textes/atelier.js';

/** La ligne à suivre, dans le repère du dessin du flanc. */
const DESSIN = { largeur: 480, hauteur: 360 };
const LIGNE = { x: 280, haut: 58, longueur: 160 };

const ECART_MAX = 0.2; // distance à la ligne, en part de la largeur du dessin
const SAUT_MAX = 0.4; // part de la ligne qu'on peut couper d'un seul coup
const PRESQUE_FINI = 0.95;

const DUREE_AUTOMATIQUE = 450;
const DELAI_DU_BOUTON = 3500;

/** Le joueur glisse le silex le long de la ligne. Sinon, un bouton le fait à sa place. */
export async function inciser() {
  const { zone, peau, avancer, nettoyer } = dessinerLeFlanc();
  const grosPlan = ouvrirGrosPlan(zone);
  const bouton = creerBouton(textes.couper);
  bouton.style.visibility = 'hidden';
  afficher(creerTexte(textes.consigne), bouton);
  setTimeout(() => {
    bouton.style.visibility = '';
  }, DELAI_DU_BOUTON);

  await Promise.race([couperALaMain(zone, avancer), couperAvecLeBouton(bouton, avancer)]);

  nettoyer();
  peau.src = 'assets/gros-plans/flanc-ouvert.webp';
  bruit('lourd');
  afficher();
  await attendre(900);
  grosPlan.remove();
}

function dessinerLeFlanc() {
  const zone = creer('div', 'flanc');
  const peau = creerDessin('flanc');
  peau.alt = 'Le flanc du mort, avec une ligne en pointillés';
  const silex = creerImage('objets/silex.webp', 'silex');
  const traits = creer('div', 'traits');
  traits.innerHTML = `
    <svg viewBox="0 0 ${DESSIN.largeur} ${DESSIN.hauteur}">
      <path class="pointilles" d="${tracer(1)}" />
      <path class="coupure" />
    </svg>`;
  zone.append(peau, traits, silex);

  const avancer = (part) => {
    silex.style.top = `${((LIGNE.haut + LIGNE.longueur * part) / DESSIN.hauteur) * 100}%`;
    traits.querySelector('.coupure').setAttribute('d', tracer(part));
  };
  avancer(0);

  const nettoyer = () => {
    silex.remove();
    traits.remove();
  };
  return { zone, peau, avancer, nettoyer };
}

const tracer = (part) => `M${LIGNE.x} ${LIGNE.haut}V${LIGNE.haut + LIGNE.longueur * part}`;

function couperALaMain(zone, avancer) {
  let coupe = 0;
  let tient = false;

  return new Promise((resoudre) => {
    const suivre = (evenement) => {
      const cadre = zone.getBoundingClientRect();
      const x = (evenement.clientX - cadre.left) / cadre.width;
      const y = (evenement.clientY - cadre.top) / cadre.height;
      if (!tient || Math.abs(x - LIGNE.x / DESSIN.largeur) > ECART_MAX) return;

      const part = borner((y * DESSIN.hauteur - LIGNE.haut) / LIGNE.longueur, 0, 1);
      if (part <= coupe || part >= coupe + SAUT_MAX) return;
      if (coupe === 0) bruit('lame', 0.7);
      coupe = part;
      avancer(part);
      if (part > PRESQUE_FINI) resoudre();
    };
    const lacher = () => {
      tient = false;
    };

    zone.addEventListener('pointerdown', (evenement) => {
      tient = true;
      zone.setPointerCapture(evenement.pointerId);
      suivre(evenement);
    });
    zone.addEventListener('pointermove', suivre);
    zone.addEventListener('pointerup', lacher);
    zone.addEventListener('pointercancel', lacher);
  });
}

function couperAvecLeBouton(bouton, avancer) {
  return new Promise((resoudre) => {
    bouton.addEventListener('click', () => {
      bruit('lame', 0.7);
      const debut = performance.now();
      const continuer = () => {
        const part = Math.min(1, (performance.now() - debut) / DUREE_AUTOMATIQUE);
        avancer(part);
        if (part < 1) requestAnimationFrame(continuer);
        else resoudre();
      };
      continuer();
    });
  });
}
