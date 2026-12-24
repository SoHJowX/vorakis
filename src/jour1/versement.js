import { creer } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { creerDessin, ouvrirGrosPlan } from '../moteur/gros-plan.js';
import { afficher, creerBouton, creerTexte } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { resine as textes } from '../textes/atelier.js';

const DUREE_D_UN_POT = 2600; // pour vider tout le pot, en ms
const JUSTE_ASSEZ = { min: 0.62, max: 0.84 };
const PETITE_GOUTTE = 0.05; // ce que verse un simple appui, pour ceux qui tapotent
const RYTHME_DU_BRUIT = 900;

/** Le joueur reste appuyé pour verser. Donne 'parfait' ou 'trop'. */
export async function verser() {
  const coulee = creerDessin('resine');
  coulee.classList.add('coulee');
  const grosPlan = ouvrirGrosPlan(creerDessin('pied'), coulee);
  const { jauge, remplir } = creerJauge();
  const bouton = creerBouton(textes.verser, 'a-tenir');
  afficher(creerTexte(textes.consigne), jauge, bouton);

  const niveau = await suivreLeDoigt(bouton, (part) => {
    remplir(part);
    coulee.style.clipPath = `inset(0 0 ${100 - Math.min(1, part * 1.25) * 100}% 0)`;
  });
  afficher();
  await attendre(500);
  grosPlan.remove();
  return niveau <= JUSTE_ASSEZ.max ? 'parfait' : 'trop';
}

function creerJauge() {
  const jauge = creer('div', 'jauge');
  const niveau = creer('i');
  const cible = creer('b');
  cible.style.left = `${JUSTE_ASSEZ.min * 100}%`;
  cible.style.width = `${(JUSTE_ASSEZ.max - JUSTE_ASSEZ.min) * 100}%`;
  jauge.append(niveau, cible);
  const remplir = (part) => {
    niveau.style.transform = `scaleX(${part})`;
  };
  remplir(0);
  return { jauge, remplir };
}

/** La résine monte tant que le bouton est tenu. S'il en manque, on peut en remettre. */
function suivreLeDoigt(bouton, montrer) {
  let niveau = 0;
  let dernier = null;
  let dernierBruit = -RYTHME_DU_BRUIT;
  const commandes = new AbortController();

  return new Promise((resoudre) => {
    const finir = () => {
      commandes.abort();
      dernier = null;
      resoudre(niveau);
    };
    const couler = () => {
      if (dernier === null) return;
      const maintenant = performance.now();
      niveau = Math.min(1, niveau + (maintenant - dernier) / DUREE_D_UN_POT);
      dernier = maintenant;
      if (maintenant - dernierBruit > RYTHME_DU_BRUIT) {
        bruit('coule', 0.6);
        dernierBruit = maintenant;
      }
      montrer(niveau);
      if (niveau === 1) finir();
      else requestAnimationFrame(couler);
    };
    const appuyer = () => {
      if (dernier !== null) return;
      dernier = performance.now();
      niveau += PETITE_GOUTTE;
      couler();
    };
    const lacher = () => {
      if (dernier === null) return;
      dernier = null;
      if (niveau >= JUSTE_ASSEZ.min) finir();
    };

    const { signal } = commandes;
    bouton.addEventListener('pointerdown', appuyer, { signal });
    addEventListener('pointerup', lacher, { signal });
    addEventListener('pointercancel', lacher, { signal });
    bouton.addEventListener('keydown', ({ key }) => key === ' ' && appuyer(), { signal });
    bouton.addEventListener('keyup', lacher, { signal });
    bouton.addEventListener('contextmenu', (evenement) => evenement.preventDefault(), { signal });
  });
}
