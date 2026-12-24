import { $, attendreUnClic, creer, creerImage, creerLien, ecrire } from '../outils/dom.js';
import { attendre } from '../outils/divers.js';
import { mortDuNumero, numeroDuJour, prolongerLaSerie } from '../moteur/calendrier.js';
import { garder, memoire } from '../moteur/memoire.js';
import { creerBouton, creerListe, creerReponse } from '../moteur/panneau.js';
import { bruit } from '../moteur/son.js';
import { mortDuJour as textes, partage } from '../textes/interface.js';
import { morts } from '../textes/morts.js';
import { creerEtoiles } from './etoiles.js';
import { copier } from './partage.js';

const ETOILES_MAX = 5;

export const dejaJoueAujourdhui = () => memoire.mortDuJour?.numero === numeroDuJour();

/** Une vraie personne morte en Égypte, par jour. Le joueur devine, un indice à la fois. */
export async function ouvrirLeMortDuJour() {
  const ecran = $('#mort-du-jour');
  const numero = numeroDuJour();
  const mort = mortDuNumero(numero, morts);
  const sarcophage = creerSarcophage();
  const jeu = creer('div', 'jeu-du-mort');
  const fermer = creer('button', 'croix-fermer', '×');
  fermer.setAttribute('aria-label', textes.fermer);
  ecran.replaceChildren(
    creer('p', 'nom', `${textes.titre} n° ${numero}`),
    creer('h2', '', mort.nom),
    sarcophage,
    jeu,
    fermer,
  );
  ecran.hidden = false;
  ecran.scrollTop = 0;
  bruit('page');

  const partie = dejaJoueAujourdhui() ? Promise.resolve() : jouer(jeu, mort, numero);
  partie.then(() => montrerLaReponse({ jeu, sarcophage, mort, numero }));
  await attendreUnClic({ fermer }, { delai: 0 });
  bruit('clic');
  ecran.hidden = true;
  ecran.replaceChildren();
}

function creerSarcophage() {
  const sarcophage = creer('div', 'sarcophage');
  sarcophage.append(
    creerImage('objets/sarcophage.webp'),
    creerImage('objets/couvercle.webp', 'couvercle'),
  );
  return sarcophage;
}

/** Chaque erreur coûte une étoile et donne un indice de plus. */
async function jouer(jeu, mort, numero) {
  const indices = creer('ol', 'indices');
  const etoiles = creer('div', 'rangee-etoiles');
  const autreIndice = creerBouton(textes.autreIndice, 'clair petit');
  const boutons = mort.reponses.map((texte, i) => creerReponse(i + 1, texte));
  jeu.replaceChildren(
    creer('p', 'replique', mort.question),
    etoiles,
    indices,
    autreIndice,
    creerListe(boutons),
    creer('p', 'note', textes.sousTitre),
  );

  let donnes = 0;
  const donnerUnIndice = () => {
    indices.append(creer('li', 'apparait', mort.indices[donnes]));
    donnes += 1;
    etoiles.replaceChildren(creerEtoiles(ETOILES_MAX + 1 - donnes, ETOILES_MAX));
    autreIndice.hidden = donnes === mort.indices.length;
  };
  donnerUnIndice();

  let perdu = false;
  for (;;) {
    const choix = await attendreUnClic({ ...boutons, autreIndice }, { delai: 250 });
    if (choix === 'autreIndice') {
      bruit('page');
      donnerUnIndice();
      continue;
    }
    if (mort.reponses[choix] === mort.juste) break;
    bruit('faux');
    boutons[choix].disabled = true;
    boutons[choix].classList.add('ratee');
    perdu = donnes === mort.indices.length;
    if (perdu) break;
    donnerUnIndice();
  }
  const serie = prolongerLaSerie(memoire.mortDuJour, numero);
  garder('mortDuJour', { numero, etoiles: perdu ? 0 : ETOILES_MAX + 1 - donnes, serie });
}

async function montrerLaReponse({ jeu, sarcophage, mort, numero }) {
  const { etoiles, serie } = memoire.mortDuJour;
  sarcophage.classList.add('ouvert');
  bruit('pierre');
  jeu.replaceChildren();
  await attendre(700);
  bruit(etoiles ? 'juste' : 'gong');

  const partager = creerBouton(textes.partager);
  partager.addEventListener('click', async () => {
    const carres = '🟨'.repeat(etoiles) + '⬛'.repeat(ETOILES_MAX - etoiles);
    const texte = `${textes.titre} n° ${numero} ⚱️\n${carres}\n${partage.adresse}`;
    if (navigator.share) await navigator.share({ text: texte }).catch(() => {});
    else if (await copier(texte)) ecrire(partager, textes.copie);
  });
  const explication = creer('p', 'paragraphe', `${mort.explication} `);
  explication.append(creerLien(mort.lien));
  jeu.replaceChildren(
    creer('p', 'nom', etoiles ? textes.trouve : textes.perdu),
    creer('p', 'replique', mort.juste),
    creerEtoiles(etoiles, ETOILES_MAX),
    explication,
    creer('p', 'note', `${textes.serie(serie)}. ${textes.demain}`),
    partager,
  );
  $('#mort-du-jour').scrollTop = 0;
}
