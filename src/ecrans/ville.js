import { creer, creerImage } from '../outils/dom.js';
import { entreDeux } from '../outils/divers.js';
import { cadrer } from '../moteur/decor.js';

/**
 * Les gens qui traversent la place, du fond vers l'avant.
 *   sol : hauteur des pieds dans la photo ; duree et avance : la traversée, en secondes
 */
const PASSANTS = [
  { qui: 'femme', sol: 700, taille: 0.4, duree: 70, avance: 8, versLaDroite: false },
  { qui: 'scribe', sol: 706, taille: 0.4, duree: 82, avance: 50, versLaDroite: true },
  { qui: 'enfant', sol: 716, taille: 0.42, duree: 26, avance: 4, versLaDroite: true },
  { qui: 'ouvrier', sol: 752, taille: 0.56, duree: 58, avance: 30, versLaDroite: false },
  { qui: 'femme', sol: 770, taille: 0.6, duree: 62, avance: 46, versLaDroite: true },
  { qui: 'scribe', sol: 792, taille: 0.66, duree: 60, avance: 14, versLaDroite: false },
  { qui: 'enfant', sol: 806, taille: 0.66, duree: 20, avance: 13, versLaDroite: false },
];

/** Durée de deux pas, en secondes. */
const PAS = { femme: 1.5, scribe: 1.55, ouvrier: 1.45, enfant: 0.62 };

const NOMBRE_D_OISEAUX = 5;
const NOMBRE_DE_GRAINS = 46;

const POINT_FORT_PAYSAGE = [836, 520];
const POINT_FORT_PORTRAIT = [700, 520];

/** Thèbes derrière la page d'accueil : la photo, les passants, un chat et des oiseaux. */
export function creerVille() {
  const ville = creer('div', 'ville');
  const oiseaux = creer('div', 'oiseaux');
  oiseaux.append(...Array.from({ length: NOMBRE_D_OISEAUX }, () => creer('i')));
  ville.append(
    creerImage('decors/thebes.jpg'),
    ...PASSANTS.map(creerPassant),
    creer('div', 'chat'),
    oiseaux,
  );
  return ville;
}

function creerPassant({ qui, sol, taille, duree, avance, versLaDroite }) {
  const passant = creer('div', 'passant');
  passant.classList.toggle('vers-la-droite', versLaDroite);
  passant.style.setProperty('--sol', `${sol}px`);
  passant.style.setProperty('--taille', taille);
  passant.style.setProperty('--traversee', `${duree}s`);
  passant.style.setProperty('--decalage', `${-avance}s`);
  passant.style.setProperty('--pas', `${PAS[qui]}s`);

  const dessin = creer('i');
  dessin.style.backgroundImage = `url(assets/passants/${qui}.webp)`;
  passant.append(dessin);
  return passant;
}

/** Garde la ville bien cadrée quand la fenêtre change de taille. Rend l'observateur. */
export function suivreLaTaille(ecran, ville) {
  const observateur = new ResizeObserver(() => {
    const { clientWidth: largeur, clientHeight: hauteur } = ecran;
    const pointFort = largeur > hauteur ? POINT_FORT_PAYSAGE : POINT_FORT_PORTRAIT;
    cadrer(ville, largeur, hauteur, pointFort);
  });
  observateur.observe(ecran);
  return observateur;
}

/** Des grains de poussière dorés qui montent dans la lumière. */
export function creerPoussiere() {
  const toile = creer('canvas', 'poussiere');
  const pinceau = toile.getContext('2d');
  const grains = Array.from({ length: NOMBRE_DE_GRAINS }, () => ({
    x: Math.random(),
    y: Math.random(),
    rayon: entreDeux(0.6, 2.4),
    phase: entreDeux(0, 7),
  }));

  const dessiner = (temps) => {
    if (!toile.isConnected) return;
    const secondes = temps / 1000;
    if (toile.width !== toile.clientWidth || toile.height !== toile.clientHeight) {
      toile.width = toile.clientWidth;
      toile.height = toile.clientHeight;
    }
    pinceau.clearRect(0, 0, toile.width, toile.height);
    pinceau.fillStyle = '#FFE9B0';
    for (const { x, y, rayon, phase } of grains) {
      const derive = secondes * 0.006 + 0.01 * Math.sin(secondes * 0.5 + phase);
      const montee = secondes * 0.009 * rayon;
      pinceau.globalAlpha = 0.475 + 0.225 * Math.sin(secondes * 1.3 + phase);
      pinceau.beginPath();
      pinceau.arc(
        modulo1(x + derive) * toile.width,
        modulo1(y - montee) * toile.height,
        rayon,
        0,
        2 * Math.PI,
      );
      pinceau.fill();
    }
    requestAnimationFrame(dessiner);
  };
  requestAnimationFrame(dessiner);
  return toile;
}

/** Ramène un nombre entre 0 et 1 : un grain qui sort d'un côté revient de l'autre. */
const modulo1 = (valeur) => valeur - Math.floor(valeur);
