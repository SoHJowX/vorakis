import { fille, henout, nakht, orakis, ouvrier, scribe } from './repliques.js';

export const entretien = {
  /** Selon qui l'envoie, Orakis n'arrive pas de la même façon. */
  arrivee: {
    henout: {
      debut: [orakis('dit', 'content', 'Bonjour ! J’apporte le pain de Henout.'), nakht('dit', 'dit', 'Ah, merci. Pose-le quelque part.')],
      choix: [
        { texte: 'Je le pose sur la table', reponse: nakht('dur', 'non', 'Pas sur la table !') },
        { texte: 'Je le pose par terre', reponse: nakht('dur', 'non', 'Pas par terre ! Tu as vu ce qui coule, ici ?') },
        { texte: 'Je le donne au monsieur qui dort', reponse: nakht('dur', 'hein', 'À qui ?') },
      ],
      fin: [orakis('hein', 'hein', 'Pardon. Le monsieur dort ?'), nakht('calme', 'non', 'Non. Il est mort.')],
    },
    scribe: {
      debut: [orakis('dit', 'content', 'Bonjour ! C’est le scribe qui m’envoie.'), nakht('dit', 'oui', 'Pour la place ? Le dernier est parti hier. Il ne supportait pas l’odeur.')],
      choix: [
        { texte: '« Moi, je n’ai pas de nez. »', reponse: nakht('rit', 'rire', 'Alors ça, c’est parfait !') },
        { texte: '« Quelle odeur ? »', reponse: nakht('dit', 'hein', 'Toi, tu as un don.') },
        { texte: '« J’ai déjà senti pire. »', reponse: nakht('calme', 'hmm', 'Je ne veux pas savoir où.') },
      ],
      fin: [],
    },
  },
  /** Ce que Nakht pense de l'accessoire que porte Orakis. */
  tenues: {
    lotus: nakht('dit', 'dit', 'Une fleur de lotus ? On met ça pour les fêtes, pas pour travailler.'),
    perruque: nakht('dit', 'dit', 'Jolie perruque. Moi, je me rase la tête : ici, les poux adorent les cheveux.'),
    nemes: nakht('dur', 'ordre', 'Enlève ça tout de suite ! Cette coiffe, il n’y a que le roi qui a le droit de la porter.'),
    foulard: nakht('dit', 'dit', 'Ça, c’est un foulard de boulangère. Elles en mettent pour ne pas avoir de farine plein les cheveux.'),
    calames: nakht('dit', 'hein', 'Des calames ? Tu sais écrire, toi ? Ici, à peine une personne sur cent sait le faire.'),
    chacal: nakht('dit', 'content', 'Tu as le même masque que moi. C’est Anubis, le dieu des embaumeurs. Il garde les morts.'),
    couronne: nakht('dur', 'long', 'La blanche, c’est le Sud. La rouge, c’est le Nord. Celui qui porte les deux est roi des deux pays. Donc tu l’enlèves.'),
    collier: nakht('dit', 'hmm', 'Quel collier ! Le roi en donne en or aux gens qui l’ont bien servi.'),
    ankh: nakht('dit', 'content', 'Tu portes la croix de vie. Dans un endroit plein de morts, ça me plaît.'),
    scarabee: nakht('dit', 'hmm', 'Un scarabée ? Il pousse sa boule comme le soleil traverse le ciel. Chez nous, il porte chance.'),
  },
  question: nakht('dit', 'court', 'Et tu sais ce qu’on fait, ici ?'),
  choix: [
    {
      texte: '« Oui, vous vous occupez des morts. »',
      reponse: [
        nakht('dit', 'explique', 'C’est ça. On fait en sorte que leur corps ne pourrisse pas. On appelle ça embaumer.'),
        orakis('dit', 'question', 'Et ça tient longtemps ?'),
        nakht('dit', 'oui', 'Quand c’est bien fait, pour toujours.'),
      ],
    },
    {
      texte: '« Non, pas du tout. »',
      reponse: [
        nakht('dit', 'explique', 'On embaume les morts : on fait en sorte que leur corps ne pourrisse pas.'),
        orakis('pense', 'hmm', 'Et ils sont contents du résultat ?'),
        nakht('rit', 'rire', 'Personne ne s’est jamais plaint !'),
      ],
    },
    {
      texte: '« Ça dépend. C’est payé combien ? »',
      reponse: [nakht('dit', 'dit', 'Dix pains par jour, et de la bière.'), orakis('dit', 'question', 'Pas en pièces ?'), nakht('dur', 'hein', 'C’est quoi, une pièce ?')],
      savoir: 'paie',
    },
  ],
  roi: [orakis('etoile', 'waouh', 'Et quand un roi meurt, on l’apporte ici ?'), nakht('calme', 'hmm', 'Oui. Pourquoi tu souris ?')],
  marque: {
    consigne: 'Ici, presque personne ne sait écrire. Choisis un signe : ce sera ta signature.',
    signes: { oeil: 'Un œil', lotus: 'Un lotus', barque: 'Une barque', etoile: 'Une étoile', serpent: 'Un serpent', soleil: 'Un soleil' },
  },
  annonce: 'EMBAUCHÉ',
};

export const tete = {
  debut: [nakht('dit', 'long', 'Bon, au travail. Lui, il s’appelait Nébi, il était peintre. On l’a apporté ce matin.')],
  nebi: {
    henout: [orakis('hein', 'oh', 'Nébi ? Mais Henout l’a vu hier soir !'), nakht('calme', 'frere', 'Hier soir, il était encore vivant.')],
    scribe: [orakis('hein', 'oh', 'Nébi ? Le scribe le cherche partout !'), nakht('calme', 'frere', 'Eh bien, tu pourras lui dire qu’on l’a trouvé.')],
    nakht: [orakis('pense', 'hmm', 'Il avait l’air jeune.'), nakht('calme', 'frere', 'Oui. Trente ans, pas plus.')],
  },
  crochet: [nakht('crochet', 'explique2', 'On commence par le cerveau, parce que ça pourrit très vite. À ton avis, on passe par où ?')],
  consigne: 'Par où passe le crochet ?',
  zones: {
    oreille: {
      nom: 'L’oreille',
      erreur: nakht('dur', 'non', 'Non, le trou de l’oreille est trop petit. Le crochet ne passe pas.'),
    },
    nez: { nom: 'Le nez' },
    bouche: {
      nom: 'La bouche',
      erreur: nakht('dur', 'non', 'Non, par la bouche, on arrive dans la gorge. Pas dans la tête.'),
    },
    crane: {
      nom: 'Le haut du crâne',
      erreur: nakht('dur', 'non', 'Non, il faudrait casser le crâne. Sa famille veut le reconnaître.'),
    },
  },
  casser: 'Au fond du nez, l’os est très fin. Tape trois fois pour le casser.',
  cerveau: {
    question: 'Et maintenant, on en fait quoi ?',
    reponses: { garder: 'On le garde dans un pot', jeter: 'On le jette', remettre: 'On le remet à la fin' },
    juste: 'jeter',
  },
  bien: [nakht('dit', 'oui', 'Oui, on le jette. Ça ne sert à rien.')],
  mal: [nakht('calme', 'non', 'Non, on le jette. Ça ne sert à rien.')],
  coeur: [
    orakis('hein', 'hein', 'Mais si ! C’est avec ça qu’on pense !'),
    nakht('rit', 'rire', 'Avec ça ? Non, on pense avec le cœur. Le cœur, on le laisse à sa place.'),
    nakht('dit', 'explique', 'Et retiens une chose : ce trou au fond du nez, c’est nous qui le faisons. Ce n’est pas un coup.'),
  ],
  demande: 'Nakht est pressé. Tu peux lui poser deux questions.',
  questions: [
    {
      question: 'Pourquoi vous gardez les corps ?',
      reponse: [nakht('dit', 'explique', 'Parce que l’esprit du mort revient chaque nuit dans son corps. S’il n’y a plus de corps, il est perdu.')],
      savoir: 'esprit',
    },
    {
      question: 'Ça prend combien de temps ?',
      reponse: [nakht('dit', 'explique2', 'Soixante-dix jours. Quarante dans le sel pour le sécher, et après, on le lave, on met de l’huile, et on l’enroule dans du lin.')],
      savoir: 'jours',
    },
    {
      question: 'Pourquoi le cœur doit rester ?',
      reponse: [
        nakht('dit', 'explique', 'Parce que les dieux vont le peser. Le cœur d’un côté de la balance, une plume de l’autre.'),
        orakis('dit', 'question', 'Et s’il est plus lourd que la plume ?'),
        nakht('dur', 'sur', 'Ça veut dire qu’il a fait du mal. Alors un monstre mange son cœur, et il disparaît.'),
      ],
      savoir: 'coeur',
    },
    {
      question: 'Tout le monde devient une momie ?',
      reponse: [
        nakht('dit', 'non', 'Non, ça coûte trop cher. Les pauvres sont enterrés dans le sable.'),
        nakht('dit', 'long', 'Le plus drôle, c’est que le sable les sèche tout seul. Parfois, ils tiennent aussi bien que les nôtres.'),
      ],
      savoir: 'sable',
    },
  ],
  suite: 'Non, on continue',
};

export const enquete = {
  debut: [
    nakht('dit', 'explique2', 'L’ouvrier qui l’a apporté dit que c’est un serpent. Mais les gens se trompent souvent. Et parfois, ils mentent.'),
    nakht('dit', 'long', 'Prends la lampe, regarde partout, et note ce que tu vois. À la fin, c’est toi qui me dis de quoi il est mort.'),
  ],
  consigne: 'Regarde le corps, et parle à l’ouvrier',
  parler: 'Parler à l’ouvrier qui l’a trouvé',
  pret: 'Je sais ce qui l’a tué',
  /** Le joueur choisit lui-même sa note. Seule la vraie est juste, et personne ne le lui dit. */
  zones: {
    pied: {
      nom: 'Son pied',
      question: 'Son pied est tout gonflé. Tu notes quoi ?',
      notes: { unTrou: 'Il y a un seul trou', deuxTrous: 'Il y a deux trous', casse: 'Il est cassé' },
      vraie: 'unTrou',
    },
    main: {
      nom: 'Sa main',
      question: 'Il a quelque chose sous les ongles. Tu notes quoi ?',
      notes: { sang: 'Du sang : il s’est battu', peinture: 'De la peinture : il travaillait', terre: 'De la terre : il a rampé' },
      vraie: 'peinture',
    },
    yeux: {
      nom: 'Ses yeux',
      question: 'Tu notes quoi sur ses yeux ?',
      notes: { frappe: 'Quelqu’un l’a frappé', aveugle: 'Il ne voyait plus rien', fatigue: 'Il ne dormait presque pas' },
      vraie: 'fatigue',
    },
    nez: {
      nom: 'Son nez',
      question: 'Il y a un trou au fond de son nez. D’où il vient ?',
      notes: { coup: 'D’un coup sur la tête', crochet: 'De notre crochet', bete: 'D’une bête' },
      vraie: 'crochet',
    },
    sac: {
      nom: 'Son panier',
      question: 'Regarde bien sa lampe à huile. Tu notes quoi ?',
      notes: { vide: 'Elle est vide : elle a brûlé longtemps', pleine: 'Elle est pleine : elle n’a pas brûlé', voleur: 'Elle est à quelqu’un d’autre' },
      vraie: 'pleine',
    },
  },
  aveu: { titre: 'L’ouvrier', court: 'Il a menti', texte: 'Il a menti : il n’a vu aucun serpent. Il avait éteint la lampe pour garder l’huile.' },
  indicesDuMatin: {
    henout: { titre: 'Henout', court: 'Il allait bien hier soir', texte: 'Hier soir, Nébi est venu acheter du pain. Il allait bien, il était pressé.' },
    scribe: { titre: 'Le scribe', court: 'Il y a souvent des scorpions', texte: 'Deux ouvriers de la vallée se sont fait piquer par un scorpion ce mois-ci.' },
    nakht: { titre: 'Nakht', court: 'Un serpent laisse deux trous', texte: 'Un serpent a deux crochets. Il laisse deux trous, côte à côte.' },
  },
  ouvrier: {
    consigne: 'Deux phrases ne vont pas ensemble. Lesquelles ?',
    phrases: [
      '« On peignait un tombeau, la nuit. »',
      '« On était pieds nus, comme toujours. »',
      '« La lampe était éteinte. On ne voyait rien. »',
      '« Nébi a crié, et il est tombé. »',
      '« J’ai vu un gros serpent partir. »',
    ],
    contradiction: [2, 4],
    erreurs: [
      ouvrier('dit', 'non', 'Et alors ? Je ne vois pas ce qui te gêne.'),
      ouvrier('dit', 'dit', 'Je te dis ce qui s’est passé, c’est tout.'),
      orakis('pense', 'hmm', 'Il faisait noir… Alors comment il a vu un serpent ?'),
    ],
    piege: [orakis('montre', 'idee', 'La lampe était éteinte. Alors comment vous avez vu un serpent ?')],
    /** Ce que le joueur a gagné le matin peut faire parler l'ouvrier plus vite. */
    raccourcis: {
      henout: {
        texte: 'Lui donner un bout du pain de Henout',
        repliques: [orakis('dit', 'passe', 'Tenez, mangez un peu. Vous avez l’air épuisé.'), ouvrier('calme', 'dit', 'Merci. Je n’ai rien mangé depuis hier.')],
      },
      scribe: {
        texte: 'Lui parler du scribe et de sa liste',
        repliques: [orakis('dit', 'passe', 'Je connais bien le scribe. Il note tout, vous savez.'), ouvrier('dit', 'non', 'Non, ne lui dis rien !')],
      },
      nakht: {
        texte: 'Lui demander où sont les deux trous',
        repliques: [orakis('dit', 'question', 'Un serpent laisse deux trous. Vous pouvez me les montrer ?'), ouvrier('dit', 'non', 'Euh… Il fait un peu sombre, ici.')],
      },
    },
    aveu: [
      ouvrier('calme', 'dit', 'Bon. Je n’ai rien vu du tout. C’est moi qui avais éteint la lampe. L’huile coûte cher.'),
      orakis('dit', 'question', 'Et pourquoi vous avez dit que c’était un serpent ?'),
      ouvrier('calme', 'long', 'Parce que s’il est mort à cause du noir, c’est ma faute.'),
    ],
  },
  conclusion: {
    consigne: 'Touche un trou pour le remplir',
    valider: 'Le dire à Nakht',
    trous: {
      cause: {
        avant: 'Nébi est mort à cause',
        reponses: { serpent: 'd’un serpent', scorpion: 'd’un scorpion', coup: 'd’un coup sur la tête', fatigue: 'de la fatigue', peinture: 'de sa peinture' },
      },
      situation: {
        avant: 'Quand c’est arrivé, il était',
        reponses: { soleil: 'en plein soleil', noir: 'pieds nus, dans le noir', lit: 'dans son lit' },
      },
      preuve: { avant: 'La preuve :' },
    },
    juste: { cause: 'scorpion', situation: 'noir', preuve: 'pied' },
    erreurs: {
      1: nakht('calme', 'non', 'Il y a une chose qui ne va pas. Retourne voir.'),
      2: nakht('calme', 'non', 'Il y a deux choses qui ne vont pas. Retourne voir.'),
      3: nakht('dur', 'non', 'Rien ne va, là-dedans. Reprends depuis le début.'),
    },
    notesFausses: orakis('pense', 'hmm', 'Je ferais bien de vérifier mes notes…'),
  },
  juste: [
    nakht('dit', 'content', 'C’est ça. Un serpent a deux crochets, il laisse deux trous. Un scorpion n’a qu’un dard.'),
    ouvrier('dit', 'non', 'Un scorpion ? Mais alors, il est encore là-bas, avec les autres !'),
    orakis('dit', 'passe', 'Dites-leur de mettre des chaussures. Et laissez la lampe allumée.'),
    ouvrier('calme', 'dit', 'J’y cours. Merci !'),
  ],
  echec: [nakht('calme', 'frere', 'Tu ne sais pas, et moi non plus. On a assez attendu, on continue.'), ouvrier('dit', 'long', 'Donc c’était bien un serpent ! Bon. J’y retourne, on m’attend au tombeau.')],
  resolue: 'Affaire résolue',
  classee: 'Affaire classée',
};

export const or = {
  trouve: [nakht('dur', 'hmm', 'Attends. Il y a quelque chose, tout au fond de son panier.')],
  soulever: 'Soulève le tissu',
  scarabee: 'Un scarabée en or',
  debut: [
    orakis('etoile', 'waouh', 'C’est magnifique !'),
    nakht('dur', 'long', 'C’est surtout un problème. Un peintre n’a pas d’or. Il l’a pris dans un tombeau, et pour ça, on peut te tuer.'),
    nakht('dur', 'dit', 'Et sa fille attend dehors.'),
  ],
  question: 'Qu’est-ce que tu fais de l’or ?',
  choix: { fille: 'Je le donne à sa fille', cacher: 'Je le cache sous le lin, avec Nébi', scribe: 'Je préviens le scribe' },
  souvenirs: { fille: 'La fille de Nébi s’en souviendra', cacher: 'Nakht s’en souviendra', scribe: 'Le scribe s’en souviendra' },
  suites: {
    fille: [
      orakis('dit', 'passe', 'C’était dans le panier de ton père.'),
      fille('dit', 'oh', 'Cache ça ! Si on trouve de l’or chez nous, ils vont nous tuer.'),
      fille('dit', 'long', 'Il disait que c’était sa paie. La nuit, il peignait un tombeau pour un homme du palais. Un vieil homme très pressé.'),
      orakis('pense', 'hmm', 'Un vieil homme du palais…'),
    ],
    cacher: [
      nakht('dur', 'long', 'C’est risqué. Si quelqu’un l’apprend, on est morts tous les deux.'),
      nakht('dit', 'explique2', 'On le pose sur sa poitrine. Les momies ont souvent un scarabée sur le cœur, personne ne posera de questions.'),
      nakht('calme', 'content', 'Maintenant, on a un secret, toi et moi.'),
    ],
    scribe: [
      scribe('dur', 'long', 'Un vol dans un tombeau. Tu as bien fait de me prévenir.'),
      orakis('dit', 'question', 'Et sa famille ?'),
      scribe('dur', 'dit', 'On ne leur donnera plus de grain. C’est la règle.'),
      orakis('rate', 'gene', 'Mais ils n’ont rien fait !'),
    ],
  },
};

export const resine = {
  debut: [nakht('verse', 'explique', 'Maintenant, la résine chaude. Elle protège le corps en séchant. Elle vient de très loin, alors ça coûte une fortune.')],
  question: 'À ton avis, elle va entrer par où ?',
  zones: { pied: 'Son pied', main: 'Sa main', ventre: 'Son ventre' },
  juste: 'pied',
  erreur: nakht('verse', 'non', 'Non, la peau est entière. Elle coule dessus, c’est tout. Cherche un trou.'),
  consigne: 'Reste appuyé pour verser. Arrête-toi entre les deux traits.',
  verser: 'Verser',
  bilans: {
    parfait: nakht('verse', 'content', 'Pile ce qu’il faut.'),
    trop: nakht('verse', 'ordre', 'Arrête ! Tu sais combien ça coûte ?'),
  },
  fin: [nakht('dit', 'long', 'Tu vois ? Elle est entrée par le trou, dans son pied. Elle entre partout où le corps est ouvert.')],
  deduction: 'Donc si tu trouves de la résine dans une blessure, ça veut dire quoi ?',
  deductions: ['La blessure était déjà là avant', 'Quelqu’un a soigné la blessure', 'La résine a brûlé la peau'],
  bien: nakht('dit', 'oui', 'Voilà. Retiens-le, ça te servira.'),
  mal: nakht('calme', 'non', 'Non. Elle n’entre que si c’est déjà ouvert. Donc la blessure était là avant.'),
};

export const couteau = {
  debut: [
    nakht('couteau', 'explique2', 'Il faut ouvrir le ventre, pour enlever ce qui pourrit. C’est toi qui coupes.'),
    orakis('hein', 'hein', 'Pourquoi moi ?'),
    nakht('couteau', 'dit', 'C’est toujours le nouveau. Et dès que tu as coupé, tu cours.'),
    orakis('dit', 'question', 'Je cours ? Pourquoi ?'),
  ],
  consigne: 'Glisse le couteau le long de la ligne',
  couper: 'Couper',
};

export const fuite = {
  annonce: 'COURS !',
  consigne: 'Touche l’écran pour sauter',
  consigneLongue: 'Reste appuyé pour sauter plus haut',
  debout: 'Celle-là passe au-dessus : ne saute pas !',
  chat: 'Pas le chat !',
  passer: 'Passer la course',
  cachettes: {
    sel: 'Me cacher dans le sel',
    marche: 'Me cacher chez Henout',
    nil: 'Me cacher dans les roseaux',
  },
  risque: 'ou continue pour ramasser plus de pain',
  attrape: 'ATTRAPÉ !',
  encore: { oui: 'Recommencer la course', non: 'Tant pis, au sel !' },
  sauve: 'SAUVÉ !',
  marche: [henout('dit', 'vite', 'Vite, derrière le four ! Ils font ça à tous les nouveaux. Dans une heure, ils auront oublié.')],
  nil: {
    avant: [orakis('calme', 'ouf', 'Je vais m’asseoir sur ce tronc, le temps qu’ils se calment.')],
    sauter: 'Sauter !',
    apres: [orakis('hein', 'oh', 'Ce n’était pas un tronc !')],
    mordu: [orakis('rate', 'aie', 'Aïe ! Ce n’était pas un tronc !')],
  },
  sel: [nakht('dit', 'long', 'Sors de là, c’est pour sécher les morts ! Quarante jours là-dedans, et tu es sec, toi aussi.')],
  prison: [orakis('rate', 'gene', 'Ils m’ont jeté dans le bac de sel…'), nakht('rit', 'rire', 'Les plus lents finissent toujours là !')],
  pourquoi: 'À ton avis, pourquoi on t’a jeté des pierres ?',
  raisons: ['Parce que j’ai blessé un mort', 'Parce que j’ai mal coupé', 'Parce qu’ils ne m’aiment pas'],
  bien: nakht('dit', 'explique', 'Oui. C’est interdit, alors on fait semblant de punir celui qui coupe. Comme ça, les dieux ne sont pas fâchés.'),
  mal: nakht('dit', 'explique', 'Non. C’est interdit de blesser un mort. Alors on fait semblant de punir celui qui coupe, pour ne pas fâcher les dieux.'),
  fin: [orakis('rate', 'gene', 'Vous auriez pu me le dire avant.'), nakht('rit', 'rire', 'Je t’ai dit de courir !')],
};

/** Le scribe cherche le scarabée. Ce qu'il sait dépend de ce que le joueur a fait de l'or. */
export const visite = {
  fille: {
    debut: [scribe('dur', 'dit', 'Il manque un scarabée en or dans un tombeau. Nébi y travaillait.'), scribe('dur', 'long', 'On m’a dit que tu as donné quelque chose à sa fille. C’était quoi ?')],
    reponses: { convaincu: '« Les pinceaux de son père. »', attrape: '« Quelques pièces, pour l’aider. »', trahie: '« Le scarabée. »' },
    suites: {
      convaincu: [scribe('calme', 'dit', 'Des pinceaux. Oui, c’est normal, pour un peintre. Désolé de t’avoir dérangé.')],
      attrape: [scribe('dur', 'quoi', 'Des pièces ? C’est quoi, des pièces ?'), scribe('dur', 'non', 'Tu inventes. Pour la peine, je prends la moitié de ta paie.')],
      trahie: [scribe('dur', 'long', 'Merci. On va s’occuper d’elle.'), nakht('dur', 'frere', 'Tu lui avais donné toi-même. Et maintenant, c’est elle qui va payer.')],
    },
  },
  cacher: {
    debut: [scribe('dur', 'dit', 'Il manque un scarabée en or dans un tombeau. Nébi y travaillait.'), scribe('dur', 'long', 'Tu n’as rien trouvé sur lui ?')],
    reponses: {
      attrape: '« Non. Et il est déjà enroulé dans son lin. »',
      convaincu: '« Si, un scarabée. Il est sur son cœur. »',
      trahie: '« C’est sa fille qui l’a. »',
    },
    suites: {
      convaincu: [scribe('calme', 'dit', 'Sur son cœur ? Comme toutes les momies. Mon père aussi en avait un. Bon, je vais chercher ailleurs.')],
      attrape: [scribe('dur', 'quoi', 'Mort hier soir, et déjà enroulé ? Il faut soixante-dix jours. Tu me prends pour un idiot ?'), scribe('dur', 'non', 'Je prends le scarabée. Et la moitié de ta paie.')],
      trahie: [scribe('dur', 'long', 'Sa fille ? Merci. On va s’occuper d’elle.'), nakht('dur', 'frere', 'Elle n’a rien fait, et tu le sais.')],
    },
  },
  scribe: {
    debut: [
      scribe('dit', 'ah', 'Grâce à toi, on a retrouvé le tombeau. C’est bizarre : il est tout neuf, et il n’y a aucun nom dessus.'),
      scribe('dit', 'dit', 'Tu as droit à une récompense : dix pains. Tu en fais quoi ?'),
    ],
    reponses: { pourMoi: '« Je les garde. »', pourElle: '« Donnez-les à la famille de Nébi. »' },
    suites: {
      pourMoi: [scribe('calme', 'dit', 'Ils sont à toi. Tu les as gagnés.')],
      pourElle: [scribe('calme', 'long', 'Je n’ai pas le droit… Bon. Je vais écrire que tu as très faim.')],
    },
  },
  souvenirs: {
    convaincu: 'Le scribe te croit',
    attrape: 'Le scribe te surveille',
    trahie: 'La fille de Nébi a tout perdu',
    pourMoi: 'Dix pains de plus',
    pourElle: 'La famille de Nébi va manger',
  },
};
