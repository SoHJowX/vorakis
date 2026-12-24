import { $, attendreUnClic, creer } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { viderLaScene } from '../moteur/acteurs.js';
import { montrerDecor } from '../moteur/decor.js';
import { dire } from '../moteur/dialogue.js';
import { afficher, annoncer, creerTexte } from '../moteur/panneau.js';
import { partie } from '../moteur/partie.js';
import { bruit, reglerMusique } from '../moteur/son.js';
import { arrivee as textes } from '../textes/matin.js';

/** Orakis arrive à Thèbes et choisit à qui demander du travail. */
export async function arrivee() {
  montrerDecor('thebes');
  reglerMusique({ volume: 0.5, clarte: 1500 });
  bruit('lourd');
  await annoncer(textes.annonce.titre, { sousTitre: textes.annonce.sousTitre, secondes: 2.2 });
  await attendre(500);
  await dire(textes.debut, { x: '50%' });
  viderLaScene();

  partie.chemin = await choisirQuelquUn();
  bruit('clic');
}

async function choisirQuelquUn() {
  const foule = creer('div', 'foule');
  const boutons = {};
  for (const [qui, { nom, detail }] of Object.entries(textes.chemins)) {
    const dessin = creer('i');
    dessin.style.backgroundImage = `url(assets/personnages/${qui}-calme.webp)`;
    const etiquette = creer('span', '', nom);
    etiquette.append(creer('small', '', detail));
    boutons[qui] = creer('button');
    boutons[qui].append(dessin, etiquette);
  }
  foule.append(...Object.values(boutons));
  $('#acteurs').append(foule);
  bruit('pop');
  afficher(creerTexte(textes.question));

  const choix = await attendreUnClic(boutons);
  foule.remove();
  return choix;
}
