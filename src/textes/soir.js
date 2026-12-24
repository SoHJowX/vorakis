import { nakht, orakis } from './repliques.js';

export const soir = {
  annonce: { titre: 'LE SOIR', sousTitre: 'AU BORD DU NIL' },
  debut: [
    nakht('dit-biere', 'dit', 'Tiens, une bière. Ici, tout le monde en boit, même les enfants.'),
    orakis('dit-biere', 'question', 'Merci ! Dites, qui a eu l’idée de faire des momies ?'),
    nakht('dit-biere', 'explique', 'Un dieu : Anubis, celui de mon masque. La toute première momie, c’était un roi. Son frère l’avait tué.'),
  ],
  lancer: 'Écouter l’histoire',
  conseil: 'Pendant l’histoire, devine la suite : chaque bonne idée te rapporte cinq pains.',
  question: 'Tu as des questions sur l’histoire ?',
  questions: [
    {
      question: 'Seth, il a été puni ?',
      reponse: [
        nakht('dit-biere', 'explique', 'Pas vraiment. Horus et lui se sont disputé le trône pendant quatre-vingts ans, devant tous les dieux.'),
        nakht('dit-biere', 'explique2', 'À la fin, Horus a gagné, et Seth est parti vivre dans le ciel. Quand il y a de l’orage, c’est lui qui crie.'),
      ],
      savoir: 'orage',
    },
    {
      question: 'Le poisson, il a mangé quel morceau ?',
      reponse: [
        nakht('biere', 'hmm', '…'),
        nakht('dit-biere', 'dit', 'Celui qui sert à faire des enfants.'),
        orakis('dit-biere', 'hein', 'Mais ils ont eu un fils !'),
        nakht('dit-biere', 'long', 'Isis lui en a fabriqué un autre. C’est une déesse, elle se débrouille.'),
      ],
    },
    {
      question: 'Pourquoi Osiris est vert ?',
      reponse: [nakht('dit-biere', 'explique', 'C’est la couleur des plantes. Le blé meurt, on met les graines dans la terre, et il repousse. Osiris, c’est pareil.')],
      savoir: 'vert',
    },
    {
      question: 'Et si un roi meurt sans enfant ?',
      reponse: [
        nakht('dit-biere', 'explique2', 'Alors c’est celui qui s’occupe de son enterrement qui prend sa place. Même s’il n’est pas de la famille.'),
        orakis('biere', 'hmm', 'Et Toutânkhamon, il a des enfants ?'),
        nakht('dit-biere', 'frere', 'Non. Il a eu deux filles, mais elles sont mortes à la naissance.'),
      ],
      savoir: 'trone',
    },
    {
      question: 'Vous y croyez, vous ?',
      reponse: [
        nakht('dit-biere', 'explique', 'Quand j’étais petit, oui. Maintenant, je ne sais plus trop.'),
        orakis('dit-biere', 'question', 'Alors pourquoi vous faites tout ça ?'),
        nakht('dit-biere', 'long', 'Parce que les familles y croient. Quand elles repartent d’ici, elles vont mieux.'),
      ],
    },
  ],
  suite: 'Et ma paie ?',
};

/** Nakht paie en pains. Il en ajoute pour chaque bonne réponse sur ce que le joueur a appris. */
export const paie = {
  debut: [nakht('dit-biere', 'rire', 'Ta paie, oui. Mais d’abord, je vérifie que tu as écouté. Plus tu réponds bien, plus tu as de pains.')],
  titre: 'Question',
  bien: 'C’est ça !',
  mal: 'Raté.',
  suite: 'Suite',
  total: { base: 'Ta journée', memoire: 'Tes bonnes réponses', histoire: 'Ce que tu as deviné', course: 'Ramassés en courant', prime: 'La récompense du scribe', amende: 'Ce que le scribe a pris' },
  fin: nakht('dit-biere', 'dit', 'Allez, va dormir. Demain, on commence tôt.'),
  /** Une question par chose apprise. La première réponse est la bonne : le jeu les mélange. */
  cas: {
    resine: {
      question: 'On t’apporte une vieille momie. Sa jambe est cassée, et il y a de la résine dans la blessure. Elle s’est cassée quand ?',
      reponses: ['Avant qu’on l’embaume', 'Bien après, dans sa tombe', 'On ne peut pas savoir'],
      explication: 'La résine est entrée, donc la jambe était déjà ouverte.',
    },
    nez: {
      question: 'Un mort a un trou au fond du nez. Il lui est arrivé quoi ?',
      reponses: ['Un embaumeur est passé par là', 'On l’a frappé', 'Il était malade'],
      explication: 'C’est la trace du crochet, pas d’un coup.',
    },
    serpent: {
      question: 'Une femme a deux petits trous côte à côte sur la cheville. C’est quoi ?',
      reponses: ['Un serpent', 'Un scorpion', 'Une épine'],
      explication: 'Deux crochets, deux trous.',
    },
    piqure: {
      question: 'Un enfant a le doigt tout gonflé, avec un seul trou. C’est quoi ?',
      reponses: ['Un scorpion', 'Un serpent', 'Un rat'],
      explication: 'Un seul dard, un seul trou.',
    },
    coeur: {
      question: 'Tu as sorti le cœur sans faire exprès. Tu en fais quoi ?',
      reponses: ['Je le remets à sa place', 'Je le jette', 'Je le garde dans un pot'],
      explication: 'Les dieux doivent le peser. Sans lui, le mort est perdu.',
    },
    jours: {
      question: 'Une famille t’apporte son grand-père. Tu lui dis de revenir le chercher quand ?',
      reponses: ['Dans soixante-dix jours', 'Demain matin', 'Dans un an'],
      explication: 'Dont quarante jours dans le sel.',
    },
    esprit: {
      question: 'Un homme veut qu’on brûle son corps après sa mort. Pourquoi c’est une mauvaise idée, ici ?',
      reponses: ['Son esprit ne saura plus où revenir', 'Le feu attire les serpents', 'Ça coûte trop cher'],
      explication: 'L’esprit revient chaque nuit dans le corps.',
    },
    sable: {
      question: 'Un pauvre a été enterré dans le sable, sans rien. Mille ans après, il est comment ?',
      reponses: ['Sec, et presque entier', 'Il ne reste rien', 'Tout vert'],
      explication: 'Le sable du désert sèche les corps tout seul.',
    },
    dents: {
      question: 'Un homme riche a les dents aussi usées qu’un pauvre. Pourquoi ?',
      reponses: ['Ils mangent le même pain', 'Il mange trop de miel', 'Il mâche du bois'],
      explication: 'Il y a du sable et de la pierre dans tous les pains.',
    },
    registre: {
      question: 'Un ouvrier est absent. Il dit qu’il fabriquait de la bière. Le scribe fait quoi ?',
      reponses: ['Il le note, c’est une vraie raison', 'Il le punit', 'Il le renvoie chez lui'],
      explication: 'C’est écrit sur une vraie liste d’absents, gardée à Londres.',
    },
    paie: {
      question: 'Un marchand te demande combien de pièces tu gagnes. Pourquoi c’est bizarre ?',
      reponses: ['Il n’y a pas de pièces en Égypte', 'On n’a pas le droit d’en parler', 'Un embaumeur ne gagne rien'],
      explication: 'On est payé en pain, en grain et en bière.',
    },
    scarabee: {
      question: 'Tu trouves un scarabée sur la poitrine d’une momie. Tu fais quoi ?',
      reponses: ['Je le laisse, il protège son cœur', 'Je l’écrase, c’est une bête', 'J’appelle le scribe'],
      explication: 'On en posait souvent un sur le cœur du mort.',
    },
    pierres: {
      question: 'Demain, un nouveau va ouvrir un ventre. Pourquoi on va lui jeter des pierres ?',
      reponses: ['Parce qu’il a blessé un mort', 'Parce qu’il a mal coupé', 'Parce qu’il sent mauvais'],
      explication: 'On fait semblant de le punir, pour ne pas fâcher les dieux.',
    },
    horus: {
      question: 'Le roi meurt. Il devient quel dieu ?',
      reponses: ['Osiris', 'Horus', 'Seth'],
      explication: 'Et celui qui le remplace devient Horus.',
    },
    orage: {
      question: 'Il y a de l’orage. Un enfant te demande qui crie comme ça.',
      reponses: ['Seth', 'Osiris', 'Anubis'],
      explication: 'Il vit dans le ciel depuis qu’il a perdu.',
    },
    vert: {
      question: 'Un peintre fait le visage d’Osiris. Il prend quelle couleur ?',
      reponses: ['Le vert', 'Le bleu', 'Le rouge'],
      explication: 'C’est la couleur des plantes qui repoussent.',
    },
    marque: {
      question: 'Sur une cruche, tu vois un petit dessin d’oiseau gravé. C’est quoi, sans doute ?',
      reponses: ['La marque de son propriétaire', 'La recette', 'Le prix'],
      explication: 'Ceux qui ne savaient pas écrire signaient avec un dessin.',
    },
    trone: {
      question: 'Un roi meurt sans enfant. Qui prend sa place ?',
      reponses: ['Celui qui s’occupe de son enterrement', 'Le plus fort', 'Personne pendant un an'],
      explication: 'Même s’il n’est pas de la famille.',
    },
  },
};

export const lendemain = {
  annonce: { titre: 'LE LENDEMAIN', sousTitre: 'JOUR 2' },
  /** Si le joueur n'a pas trouvé le scorpion, il a fait une victime de plus. */
  ouvrier: {
    debut: [nakht('dur', 'ordre', 'Réveille-toi. Tu le reconnais ?'), orakis('hein', 'oh', 'C’est l’ouvrier d’hier !'), nakht('calme', 'frere', 'On l’a trouvé cette nuit, au même endroit que Nébi. Regarde son pied.')],
    pied: 'Regarder son pied',
    fin: [orakis('rate', 'gene', 'Un seul trou. C’était un scorpion.'), nakht('calme', 'long', 'On aurait pu les prévenir. Retiens-le pour la prochaine fois.')],
    suite: [nakht('dit', 'dit', 'Et ce n’est pas fini. On a un autre mort : Baki, le boulanger.')],
  },
  debut: [nakht('dit', 'ordre', 'Réveille-toi, on a un nouveau mort. C’est Baki, le boulanger.')],
  bakiConnu: [orakis('hein', 'hein', 'Le mari de Henout ? Je l’ai vu hier ! Il avait juste mal aux dents !')],
  bakiInconnu: [orakis('dit', 'question', 'Il est mort de quoi ?')],
  /** Le conseil donné à Henout la veille se retourne contre elle. */
  accusation: {
    sansConseil: nakht('dit', 'long', 'Son frère dit que c’est sa femme, Henout. Il dit qu’elle l’a empoisonné.'),
    soupe: nakht('dit', 'long', 'Son frère dit que Henout l’a empoisonné. Avec une soupe qu’elle lui a faite hier soir.'),
    miel: nakht('dit', 'long', 'Son frère dit que Henout l’a empoisonné. Avec du miel qu’elle lui a mis dans la bouche.'),
    dent: nakht('dit', 'long', 'Son frère dit que Henout l’a empoisonné. Avec une tisane qu’elle lui a faite pour sa dent.'),
  },
  cEstMoi: orakis('rate', 'gene', 'C’est moi qui lui ai dit de le soigner…'),
  question: 'Et toi, tu soupçonnes qui, pour l’instant ?',
  soupcons: { henout: 'Henout, sa femme', frere: 'Son frère', personne: 'Personne. Il était malade.' },
  retenu: 'Tu verras au jour 2 si tu avais raison',
  /** Ce que le joueur a fait de l'or, vu du lendemain. */
  nouvelles: {
    convaincuParLaFille: [nakht('dit', 'long', 'Au fait, la fille de Nébi est passée. Elle dit que le vieil homme du palais s’appelle Aÿ. Elle te devait bien ça.')],
    convaincu: [nakht('dit', 'content', 'Au fait, le scribe n’est pas revenu. Ton secret est bien gardé.')],
    attrape: [nakht('dur', 'long', 'Au fait, le scribe a posé des questions sur toi, ce matin. Ne mens plus aussi mal.')],
    trahie: [nakht('calme', 'frere', 'Au fait, on a emmené la fille de Nébi cette nuit. Sa maison est vide.')],
    pourMoi: [nakht('calme', 'frere', 'Au fait, la famille de Nébi est partie. Ils n’avaient plus rien à manger.')],
    pourElle: [nakht('dit', 'content', 'Au fait, la fille de Nébi est passée. Elle a dit merci, et elle a pleuré.')],
  },
  roi: [nakht('dur', 'explique', 'Bon, fais vite. Le roi s’est cassé la jambe cette nuit. S’il meurt, on n’aura plus de temps pour les autres.'), orakis('hein', 'waouh', 'Le roi ? Alors ça commence…')],
  aSuivre: 'À SUIVRE',
};
