export const noms = {
  orakis: 'Orakis',
  nakht: 'Nakht',
  henout: 'Henout',
  baki: 'Baki',
  scribe: 'Le scribe',
  ouvrier: 'L’ouvrier',
  fille: 'La fille de Nébi',
};

export const accueil = {
  mission: 'Mission 1 : de quoi est mort Toutânkhamon ?',
  jouer: 'Jouer',
  reprendre: 'Reprendre',
  recommencer: 'Recommencer le jour 1',
  vestiaire: 'Mon Orakis',
  revoirIntro: 'Revoir l’intro',
  jours: [
    { jour: 'Jour 1', titre: 'Embauché', ouvert: true },
    { jour: 'Bientôt', titre: 'La mort du boulanger', ouvert: false },
    { jour: 'Bientôt', titre: 'Le roi sur la table', ouvert: false },
  ],
};

export const cinema = { lancerAvecSon: 'Lancer avec le son', lire: 'Lire', passer: 'Passer', pleinEcran: 'Plein écran' };

export const vestiaire = {
  titre: 'Mon Orakis',
  commencer: 'C’est parti',
  retour: 'Retour',
  auHasard: 'Au hasard',
  rien: 'Rien',
  nouveau: 'Nouveau pour ton Orakis',
  rayons: { fourrure: 'Fourrure', couleur: 'Couleur', tete: 'Tête', cou: 'Cou' },
  noms: {
    ivoire: 'Ivoire',
    sable: 'Sable',
    rose: 'Rose',
    menthe: 'Menthe',
    ciel: 'Ciel',
    nuit: 'Nuit',
    violet: 'Violet',
    turquoise: 'Turquoise',
    or: 'Or',
    rouge: 'Rouge',
    vert: 'Vert',
    bleu: 'Bleu',
    lotus: 'Fleur de lotus',
    perruque: 'Perruque',
    nemes: 'Némès de pharaon',
    foulard: 'Foulard de Henout',
    calames: 'Calames du scribe',
    chacal: 'Masque de chacal',
    couronne: 'Double couronne',
    collier: 'Grand collier',
    ankh: 'Croix de vie',
    scarabee: 'Scarabée',
  },
  secrets: {
    foulard: 'commence le jour 1 avec la boulangère',
    calames: 'commence le jour 1 avec le scribe',
    chacal: 'commence le jour 1 avec l’homme au masque',
    couronne: 'trouve de quoi est mort le peintre du premier coup',
    scarabee: 'trouve l’or caché dans le panier',
  },
};

export const carnet = {
  titre: 'Mon carnet',
  vide: 'Il est vide pour l’instant. Tout ce que tu apprends arrivera ici.',
  indices: 'Les indices sur Nébi',
  savoirs: 'Ce que je sais',
  nouveau: 'Tu as appris quelque chose',
  fermer: 'Fermer',
};

export const bilan = {
  titre: 'Jour 1 terminé',
  resultats: {
    premierCoup: { titre: 'Tu as trouvé du premier coup !', partage: 'Mon premier jour chez les embaumeurs : j’ai trouvé de quoi le peintre est mort du premier coup. Et toi ?' },
    deuxiemeEssai: { titre: 'Tu as trouvé au deuxième essai.', partage: 'Mon premier jour chez les embaumeurs : j’ai trouvé de quoi le peintre est mort au deuxième essai. Et toi ?' },
    aide: { titre: 'Il t’a fallu l’aide de Nakht, mais maintenant tu sais.', partage: 'Mon premier jour chez les embaumeurs : j’ai eu besoin d’aide pour trouver de quoi le peintre est mort. Et toi ?' },
  },
  explication: 'L’ouvrier disait serpent, mais c’était un scorpion. Un serpent laisse deux trous. Sur le pied de Nébi, il n’y en avait qu’un.',
  titreChoix: 'Tes choix',
  chemins: {
    henout: { titre: 'Tu as aidé la boulangère', texte: 'Tu sais que Baki avait très mal aux dents. Ça va te servir pour le jour 2.' },
    scribe: { titre: 'Tu as aidé le scribe', texte: 'Il t’a recommandé à Nakht. Il se souviendra de toi.' },
    nakht: { titre: 'Tu as suivi l’homme au masque', texte: 'Nakht t’a appris à lire une blessure avant tout le monde.' },
  },
  or: {
    fille: { titre: 'Tu as donné l’or à sa fille', texte: 'Elle t’a dit que Nébi travaillait en secret pour un vieil homme du palais.' },
    cacher: { titre: 'Tu as caché l’or avec Nébi', texte: 'Nakht te fait confiance. Si ça se sait, vous êtes en danger tous les deux.' },
    scribe: { titre: 'Tu as prévenu le scribe', texte: 'Il te doit un service. Mais la famille de Nébi n’a plus rien à manger.' },
  },
  cachettes: {
    marche: { titre: 'Tu t’es caché au marché', texte: 'Henout t’a aidé.' },
    nil: { titre: 'Tu t’es caché au bord du Nil', texte: 'Le crocodile s’en souvient encore.' },
    sel: { titre: 'Tu t’es caché dans le sel', texte: 'Tu as encore du sel dans les oreilles.' },
  },
  titreSavoirs: 'Ce que tu as appris',
  utilite: 'Garde tout ça en tête. Le jour où Toutânkhamon arrivera sur la table, tu en auras besoin.',
  cheminsTrouves: ['Tu as découvert 1 chemin sur 3. Commence avec quelqu’un d’autre pour apprendre autre chose.', 'Tu as découvert 2 chemins sur 3. Il t’en reste un.', 'Tu as découvert les 3 chemins !'],
  rejouer: 'Essayer un autre chemin',
  accueil: 'Accueil',
  partager: 'Partager mon résultat',
  copie: 'Copié !',
  sources: 'Ce qui est vrai, ce qui est inventé',
  credits: 'Crédits',
};

/** La licence du premier demande de citer l'auteur, de donner le lien et de dire que les sons ont changé. */
export const credits = [
  {
    texte: 'Bruitages : Oculus Audio Pack 1, de Meta, licence CC BY 4.0. Les sons ont été coupés et mélangés.',
    liens: [
      { nom: 'Oculus Audio Pack 1', adresse: 'https://developers.meta.com/horizon/downloads/package/oculus-audio-pack-1/' },
      { nom: 'Licence', adresse: 'https://creativecommons.org/licenses/by/4.0/deed.fr' },
    ],
  },
  {
    texte: 'Autres bruitages, libres de droits : SFX Kit de Wyzowl, Kenney et Freesound.',
    liens: [
      { nom: 'SFX Kit', adresse: 'https://huggingface.co/datasets/wyzowl/sfx-kit' },
      { nom: 'Kenney', adresse: 'https://kenney.nl/assets' },
    ],
  },
];
