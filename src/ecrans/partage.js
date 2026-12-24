import { creer, creerImage } from '../outils/dom.js';
import { cadrer } from '../moteur/decor.js';
import { MARQUES } from '../jour1/marques.js';
import { imageDOrakis } from '../orakis/dessin.js';
import { partage as textes } from '../textes/interface.js';

/** Le format d'une story : 9 sur 16. */
const LARGEUR = 1080;
const HAUTEUR = 1920;
const CENTRE = LARGEUR / 2;
const NOM_DU_FICHIER = 'orakis.png';

const POLICE = 'Syncopate, sans-serif';
const COULEURS = { nuit: '#130a1d', or: '#f2c24a', ivoire: '#f6eada', vide: '#5b4470' };

export async function copier(texte) {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    return false; // le navigateur a refusé : le bouton ne doit pas dire le contraire
  }
}

/**
 * Partage une image avec le résultat. Si le téléphone ne sait pas partager, l'image s'enregistre.
 * @param {{ rang: string, marque: string, lignes: { titre: string, etoiles: number }[], total: number }} resultat
 *   marque : le signe que le joueur a choisi comme signature
 * @returns {Promise<string>} ce qu'il faut écrire sur le bouton, ou rien si le joueur a renoncé
 */
export async function partagerLImage(resultat) {
  const image = await dessinerLaCarte(resultat);
  const fichier = new File([image], NOM_DU_FICHIER, { type: 'image/png' });
  const texte = `${textes.texte} ${resultat.rang}. ${textes.accroche} ${textes.adresse}`;

  if (navigator.canShare?.({ files: [fichier] })) {
    try {
      await navigator.share({ files: [fichier], text: texte });
    } catch {
      // le joueur a fermé la fenêtre de partage
    }
    return '';
  }
  const lien = creer('a');
  lien.href = URL.createObjectURL(image);
  lien.download = NOM_DU_FICHIER;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(lien.href), 10000);
  await copier(texte);
  return textes.enregistre;
}

async function dessinerLaCarte({ rang, marque, lignes, total }) {
  const toile = creer('canvas');
  toile.width = LARGEUR;
  toile.height = HAUTEUR;
  const pinceau = toile.getContext('2d');
  const [photo, logo, orakis] = await Promise.all([
    chargerImage('decors/thebes.jpg'),
    chargerImage('logo.svg'),
    imageDOrakis('etoile'),
    document.fonts.load(`700 40px ${POLICE}`),
  ]);

  dessinerLeFond(pinceau, photo);
  const largeurLogo = 900;
  pinceau.drawImage(logo, CENTRE - 450, 130, largeurLogo, (largeurLogo * 445) / 1590);
  pinceau.drawImage(orakis, CENTRE - 380, 400, 760, 902);

  pinceau.textAlign = 'center';
  ecrireUneLigne(pinceau, textes.sousTitre, 1330, { taille: 30, couleur: COULEURS.ivoire });
  ecrireUneLigne(pinceau, rang, 1405, { taille: 62, couleur: COULEURS.or });
  lignes.forEach(({ titre, etoiles }, i) => {
    dessinerUnResultat(pinceau, { titre, etoiles, total, y: 1500 + i * 66 });
  });
  dessinerLaMarque(pinceau, marque);
  ecrireUneLigne(pinceau, textes.accroche, 1800, { taille: 32, couleur: COULEURS.ivoire });
  ecrireUneLigne(pinceau, textes.adresse, 1862, { taille: 40, couleur: COULEURS.or });
  return new Promise((resoudre) => {
    toile.toBlob(resoudre, 'image/png');
  });
}

async function chargerImage(fichier) {
  const image = creerImage(fichier);
  await image.decode();
  return image;
}

function dessinerLeFond(pinceau, photo) {
  const { echelle, x, y } = cadrer(creer('div'), LARGEUR, HAUTEUR, [700, 520]);
  pinceau.drawImage(photo, x, y, photo.naturalWidth * echelle, photo.naturalHeight * echelle);
  const voile = pinceau.createLinearGradient(0, 0, 0, HAUTEUR);
  voile.addColorStop(0, 'rgba(30, 14, 44, 0.85)');
  voile.addColorStop(0.28, 'rgba(76, 31, 166, 0.25)');
  voile.addColorStop(0.55, 'rgba(19, 10, 29, 0.35)');
  voile.addColorStop(0.68, COULEURS.nuit);
  pinceau.fillStyle = voile;
  pinceau.fillRect(0, 0, LARGEUR, HAUTEUR);
}

/** Écrit une ligne au milieu, et la rapetisse si elle dépasse. */
function ecrireUneLigne(pinceau, texte, y, { taille, couleur }) {
  pinceau.fillStyle = couleur;
  pinceau.font = `700 ${taille}px ${POLICE}`;
  const reduction = Math.min(1, (LARGEUR - 120) / pinceau.measureText(texte).width);
  pinceau.font = `700 ${taille * reduction}px ${POLICE}`;
  pinceau.fillText(texte, CENTRE, y);
}

/** La signature du joueur, comme un sceau sur le côté. */
function dessinerLaMarque(pinceau, marque) {
  pinceau.save();
  pinceau.translate(850, 1120);
  pinceau.rotate(0.14);
  pinceau.fillStyle = COULEURS.or;
  pinceau.beginPath();
  pinceau.arc(70, 70, 92, 0, 2 * Math.PI);
  pinceau.fill();
  pinceau.scale(1.4, 1.4);
  pinceau.strokeStyle = COULEURS.nuit;
  pinceau.lineWidth = 9;
  pinceau.lineCap = 'round';
  pinceau.lineJoin = 'round';
  pinceau.stroke(new Path2D(MARQUES[marque]));
  pinceau.restore();
}

function dessinerUnResultat(pinceau, { titre, etoiles, total, y }) {
  pinceau.font = `700 34px ${POLICE}`;
  pinceau.fillStyle = COULEURS.ivoire;
  pinceau.textAlign = 'left';
  pinceau.fillText(titre, 210, y);
  for (let i = 0; i < total; i += 1) {
    pinceau.fillStyle = i < etoiles ? COULEURS.or : COULEURS.vide;
    pinceau.fillText('★', 740 + i * 56, y);
  }
  pinceau.textAlign = 'center';
}
