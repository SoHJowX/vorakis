export const noms = {
  orakis: 'Orakis',
  nakht: 'Nakht',
  henout: 'Henout',
  baki: 'Baki',
  scribe: 'Le scribe',
  ouvrier: 'L’ouvrier',
  fille: 'La fille de Nébi',
};

export const interfaceDuJeu = { passer: 'Déjà lu : passer' };

/** Les comptes du projet. Un réseau sans adresse n'est pas affiché. */
export const reseaux = [
  { nom: 'TikTok', adresse: '' },
  { nom: 'Instagram', adresse: '' },
];

export const accueil = {
  mission: 'Mission 1 : de quoi est mort Toutânkhamon ?',
  jouer: 'Jouer',
  reprendre: 'Reprendre',
  recommencer: 'Recommencer le jour 1',
  mentions: 'Mentions et crédits',
  vestiaire: 'Mon Orakis',
  revoirIntro: 'Revoir l’intro',
  mortDuJour: 'Le mort du jour',
  nouveau: 'nouveau',
  jours: [
    { jour: 'Jour 1', titre: 'Embauché', ouvert: true },
    { jour: 'Bientôt', titre: 'La mort du boulanger', ouvert: false },
    { jour: 'Bientôt', titre: 'Le roi sur la table', ouvert: false },
  ],
};

export const cinema = { lancerAvecSon: 'Lancer avec le son', lire: 'Lire', passer: 'Passer', pariGagne: 'Bien vu !', pariPerdu: 'Perdu !' };

export const vestiaire = {
  titre: 'Mon Orakis',
  commencer: 'C’est parti',
  retour: 'Retour',
  auHasard: 'Au hasard',
  rien: 'Rien',
  conseil: 'Au travail, Nakht a quelque chose à dire sur chaque accessoire.',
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
  indices: 'Mes notes sur Nébi',
  savoirs: 'Ce que je sais',
  collection: 'Choses apprises, toutes parties confondues :',
  fermer: 'Fermer',
};

export const bilan = {
  titre: 'Jour 1 terminé',
  rangs: [
    { points: 0, nom: 'Nouveau', texte: 'Nakht te garde, mais il te surveille.' },
    { points: 5, nom: 'Apprenti', texte: 'Tu commences à comprendre le métier.' },
    { points: 8, nom: 'Bonne main', texte: 'Nakht te laisserait presque travailler tout seul.' },
    { points: 11, nom: 'Maître embaumeur', texte: 'Même Anubis t’embaucherait.' },
  ],
  parties: {
    enquete: { titre: 'L’enquête', reussi: 'Tu as trouvé le scorpion.', rate: 'Tu n’as pas trouvé ce qui a tué Nébi.' },
    course: { titre: 'La course', reussi: 'Tu leur as échappé.', rate: 'Ils t’ont attrapé.', passee: 'Tu as passé la course.' },
    histoire: { titre: 'La légende', reussi: 'Tu as deviné la suite.', rate: 'Tu n’as rien deviné.', passee: 'Tu as passé le film.' },
    memoire: { titre: 'La mémoire', reussi: 'Tu as bien écouté.', rate: 'Tu n’as pas beaucoup écouté.' },
  },
  titreChoix: 'Tes choix et leurs suites',
  chemins: {
    henout: { titre: 'Tu as aidé la boulangère', texte: 'Tu sais que Baki avait très mal aux dents. Ça va te servir au jour 2.' },
    scribe: { titre: 'Tu as aidé le scribe', texte: 'Tu sais qui est absent, et pourquoi. Il se souviendra de toi.' },
    nakht: { titre: 'Tu as suivi l’homme au masque', texte: 'Tu sais lire une blessure.' },
  },
  enquete: {
    reussie: { titre: 'Les ouvriers sont prévenus', texte: 'Ils mettent des chaussures, et ils gardent la lampe allumée. Personne d’autre n’est mort.' },
    ratee: { titre: 'L’ouvrier est mort', texte: 'Il est retourné au tombeau sans savoir. Le scorpion était encore là.' },
  },
  scribe: {
    convaincu: { titre: 'Tu as su quoi répondre au scribe', texte: 'La fille de Nébi est en sécurité.' },
    attrape: { titre: 'Le scribe t’a vu mentir', texte: 'Tu as perdu la moitié de ta paie, et il te surveille.' },
    trahie: { titre: 'Tu as dénoncé la fille de Nébi', texte: 'On l’a emmenée pendant la nuit.' },
    pourMoi: { titre: 'Tu as gardé la récompense', texte: 'La famille de Nébi n’avait plus rien à manger. Elle est partie.' },
    pourElle: { titre: 'Tu as nourri la famille de Nébi', texte: 'Tu as dénoncé un mort, mais pas laissé tomber les vivants.' },
  },
  collection: 'Choses apprises :',
  aApprendre: 'Il t’en reste. Change de chemin, de tenue ou de questions pour les trouver.',
  toutAppris: 'Tu as tout trouvé. Nakht n’a plus rien à t’apprendre.',
  titreSavoirs: 'Ce que tu as appris aujourd’hui',
  utilite: 'Garde tout ça en tête. Le jour où Toutânkhamon arrivera sur la table, tu en auras besoin.',
  rejouer: 'Rejouer autrement',
  accueil: 'Accueil',
  partager: 'Partager',
  suite: 'La suite arrive : « La mort du boulanger ».',
  suivre: 'Pour savoir quand elle sort :',
  sources: 'Ce qui est vrai, ce qui est inventé',
  mentions: 'Mentions et crédits',
};

export const partage = {
  adresse: 'orakis.netlify.app',
  accroche: 'Et toi, tu tiendrais une journée ?',
  sousTitre: 'Mon premier jour chez les embaumeurs',
  texte: 'Mon premier jour chez les embaumeurs :',
  copie: 'Copié !',
  enregistre: 'Image enregistrée !',
};

export const mortDuJour = {
  titre: 'Le mort du jour',
  sousTitre: 'Une vraie histoire par jour. Moins tu demandes d’indices, plus tu gagnes d’étoiles.',
  indice: 'Indice',
  autreIndice: 'Un autre indice',
  rate: 'Non. Voici un autre indice.',
  trouve: 'Trouvé !',
  perdu: 'C’était :',
  demain: 'Un nouveau mort t’attend demain.',
  serie: (jours) => (jours > 1 ? `${jours} jours de suite` : 'Reviens demain pour faire une série'),
  partager: 'Partager',
  copie: 'Copié !',
  fermer: 'Fermer',
};
