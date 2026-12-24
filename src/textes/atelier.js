import { fille, henout, nakht, orakis, ouvrier, scribe } from './repliques.js';

export const entretien = {
  arrivee: {
    henout: [
      orakis('dit', 'content', 'Bonjour ! J’apporte le pain de Henout.'),
      nakht('dit', 'dit', 'Merci. Pose-le là. Non, pas sur la table !'),
      orakis('hein', 'hein', 'Pardon. Le monsieur dort ?'),
      nakht('calme', 'non', 'Non. Il est mort.'),
      orakis('dit', 'passe', 'Ah. Henout m’a dit que vous cherchez quelqu’un.'),
    ],
    scribe: [
      orakis('dit', 'content', 'Bonjour ! Je viens de la part du scribe. Il dit que vous cherchez quelqu’un.'),
      nakht('dit', 'oui', 'C’est vrai. Le dernier est parti hier.'),
      orakis('dit', 'question', 'Pourquoi ?'),
      nakht('calme', 'frere', 'Il ne supportait pas l’odeur.'),
      orakis('calme', 'non', 'Moi, je n’ai pas de nez.'),
    ],
  },
  question: nakht('dit', 'court', 'Et tu sais ce qu’on fait, ici ?'),
  choix: [
    {
      texte: '« Oui, vous vous occupez des morts. »',
      reponse: [
        nakht('dit', 'explique', 'C’est ça. On fait en sorte que leur corps ne pourrisse pas. On appelle ça embaumer.'),
        orakis('dit', 'question', 'Et ça tient longtemps ?'),
        nakht('dit', 'oui', 'Quand c’est bien fait, ça tient pour toujours.'),
      ],
    },
    {
      texte: '« Non, pas du tout. »',
      reponse: [
        nakht('dit', 'explique', 'On s’occupe des morts. On fait en sorte que leur corps ne pourrisse pas. On appelle ça embaumer.'),
        orakis('pense', 'hmm', 'Et ils sont contents du résultat ?'),
        nakht('rit', 'rire', 'Personne ne s’est jamais plaint !'),
      ],
    },
    {
      texte: '« Ça dépend. C’est payé combien ? »',
      reponse: [nakht('dit', 'dit', 'Je paie en grain et en bière.'), orakis('dit', 'question', 'Pas en pièces ?'), nakht('dur', 'hein', 'C’est quoi, une pièce ?')],
    },
  ],
  roi: [
    orakis('dit', 'question', 'Et vous vous occupez de tout le monde ? Même des rois ?'),
    nakht('dit', 'oui', 'Même des rois. Quand un pharaon meurt, c’est ici qu’on l’apporte.'),
    orakis('etoile', 'waouh', 'Alors je veux travailler ici !'),
    nakht('calme', 'hmm', 'C’est bien la première fois qu’on me dit ça.'),
  ],
  annonce: 'EMBAUCHÉ',
};

export const tete = {
  debut: [nakht('dit', 'long', 'Bon, au travail. Lui, il est arrivé ce matin. Il s’appelait Nébi, il était peintre.')],
  nebi: {
    henout: [orakis('hein', 'oh', 'Nébi ? Mais Henout l’a vu hier soir !'), nakht('calme', 'frere', 'Hier soir, il était encore vivant.')],
    scribe: [orakis('hein', 'oh', 'Nébi ? Le scribe le cherche partout !'), nakht('calme', 'frere', 'Eh bien, tu pourras lui dire qu’on l’a trouvé.')],
    nakht: [orakis('pense', 'hmm', 'Il avait l’air jeune.'), nakht('calme', 'frere', 'Oui. Trente ans, pas plus.')],
  },
  crochet: [nakht('crochet', 'explique2', 'On commence par enlever le cerveau, parce que ça pourrit très vite.'), nakht('crochet', 'dit', 'À ton avis, on passe par où ?')],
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
  nez: [nakht('dit', 'oui', 'C’est ça. Au fond du nez, l’os est très fin. On le casse, et on passe.')],
  premierCoup: [nakht('calme', 'content', 'Et tu as trouvé tout seul. C’est bien.')],
  cerveau: [
    orakis('dit', 'question', 'Et maintenant, on le garde dans un pot ?'),
    nakht('calme', 'non', 'Non, on le jette. Ça ne sert à rien.'),
    orakis('hein', 'hein', 'Mais si ! C’est avec ça qu’on pense !'),
    nakht('rit', 'rire', 'Avec ça ? Non, on pense avec le cœur. Le cœur, on le laisse à sa place.'),
  ],
  demande: 'Tu veux demander quelque chose à Nakht ?',
  questions: [
    {
      question: 'Pourquoi vous gardez les corps ?',
      reponse: [nakht('dit', 'explique', 'Parce que l’esprit du mort revient chaque nuit dans son corps. S’il n’y a plus de corps, il est perdu.')],
    },
    {
      question: 'Ça prend combien de temps ?',
      reponse: [
        nakht('dit', 'explique2', 'Soixante-dix jours. Il faut déjà quarante jours dans le sel pour le sécher.'),
        orakis('hein', 'hein', 'Soixante-dix jours pour une seule personne ?'),
        nakht('dit', 'oui', 'Oui. Après, on le lave, on met de l’huile, et on l’enroule dans du lin.'),
      ],
    },
    {
      question: 'Pourquoi le cœur doit rester ?',
      reponse: [
        nakht('dit', 'explique', 'Parce que les dieux vont le peser. Ils mettent le cœur d’un côté de la balance, et une plume de l’autre.'),
        orakis('dit', 'question', 'Et s’il est plus lourd que la plume ?'),
        nakht('dur', 'sur', 'Ça veut dire qu’il a fait du mal. Alors un monstre mange son cœur, et il disparaît.'),
      ],
    },
    {
      question: 'Tout le monde devient une momie ?',
      reponse: [
        nakht('dit', 'non', 'Non, ça coûte trop cher. Les pauvres sont enterrés dans le sable.'),
        nakht('dit', 'long', 'Le plus drôle, c’est que le sable les sèche tout seul. Parfois, ils tiennent aussi bien que les nôtres.'),
      ],
    },
  ],
  suite: 'Non, on continue',
};

export const enquete = {
  debut: [
    nakht('dit', 'explique2', 'Avant de continuer, je vérifie toujours de quoi la personne est morte.'),
    orakis('dit', 'question', 'On ne le sait pas ?'),
    nakht('dit', 'long', 'L’ouvrier qui l’a apporté dit que c’est un serpent. Mais les gens se trompent souvent. Regarde bien.'),
  ],
  consigne: 'Cherche ce qui a pu le tuer',
  parler: 'Parler à l’ouvrier qui l’a trouvé',
  pret: 'Je sais ce qui l’a tué',
  indices: {
    main: { titre: 'Ses mains', texte: 'Il a de la peinture bleue sous les ongles. Il a travaillé juste avant de mourir.' },
    yeux: { titre: 'Ses yeux', texte: 'Ils sont rouges et cernés. Il dormait très peu.' },
    pied: { titre: 'Son pied', texte: 'Il est tout gonflé. Au milieu, il y a un petit trou. Un seul.' },
    sac: { titre: 'Son panier', texte: 'Des pinceaux, et une petite lampe à huile. Il travaillait dans le noir.' },
    temoin: { titre: 'L’ouvrier', texte: 'Il a entendu Nébi crier dans le noir. Il pense à un serpent, mais il n’a rien vu.' },
    henout: { titre: 'Ce que dit Henout', texte: 'Hier soir, Nébi est venu acheter du pain. Il allait bien, il était pressé.' },
    registre: { titre: 'La liste du scribe', texte: 'Deux ouvriers de la vallée se sont déjà fait piquer par un scorpion ce mois-ci.' },
    lecon: { titre: 'La leçon de Nakht', texte: 'Un serpent a deux crochets. Il laisse deux trous, côte à côte.' },
  },
  ouvrier: {
    debut: [ouvrier('dit', 'long', 'C’est moi qui l’ai trouvé. C’était un serpent, j’en suis sûr.')],
    demande: 'Qu’est-ce que tu lui demandes ?',
    questions: [
      {
        question: 'Vous l’avez vu, ce serpent ?',
        reponse: [ouvrier('dit', 'non', 'Euh… non. Il faisait noir. J’ai entendu Nébi crier, et quand je suis arrivé, il était par terre.')],
      },
      {
        question: 'Vous faisiez quoi dehors, la nuit ?',
        reponse: [
          ouvrier('dit', 'long', 'On travaillait. On décore un tombeau, et il faut finir vite. Alors on y va aussi la nuit.'),
          orakis('dit', 'question', 'Il est pour qui, ce tombeau ?'),
          ouvrier('calme', 'non', 'Je n’ai pas le droit de le dire.'),
        ],
      },
      {
        question: 'Il avait des chaussures ?',
        reponse: [ouvrier('dit', 'dit', 'Non. On marche tous pieds nus, là-bas.')],
      },
    ],
    suite: 'Merci, c’est tout',
  },
  question: 'De quoi Nébi est-il mort ?',
  coupables: { serpent: 'Un serpent l’a mordu', scorpion: 'Un scorpion l’a piqué', fatigue: 'Il était trop fatigué' },
  preuve: 'Qu’est-ce qui le prouve ?',
  erreurs: {
    serpent: nakht('calme', 'non', 'C’est ce que dit l’ouvrier. Mais un serpent a deux crochets. Retourne voir son pied, et compte les trous.'),
    fatigue: nakht('calme', 'non', 'Il était fatigué, c’est sûr. Mais la fatigue ne fait pas gonfler un pied. Regarde encore.'),
    preuve: nakht('calme', 'non', 'Un scorpion, d’accord. Mais ça, ça ne le prouve pas. Regarde encore son corps.'),
  },
  explication: [nakht('dit', 'explique', 'C’est un scorpion. Regarde son pied : il y a un seul trou. Un serpent en laisse deux.')],
  juste: [orakis('montre', 'idee', 'C’est un scorpion ! Un serpent a deux crochets, il aurait laissé deux trous. Là, il n’y en a qu’un.'), nakht('dit', 'content', 'Bien vu. C’est ce que je pense aussi.')],
  fin: [
    ouvrier('dit', 'non', 'Un scorpion ? Mais alors, il est peut-être encore là-bas, avec les autres !'),
    orakis('dit', 'passe', 'Dites-leur de mettre des chaussures.'),
    ouvrier('calme', 'dit', 'J’y vais tout de suite. Merci !'),
  ],
};

export const or = {
  trouve: [nakht('dur', 'hmm', 'Attends. Il y a autre chose, tout au fond de son panier.')],
  scarabee: { titre: 'Un scarabée en or', texte: 'Il était caché sous un bout de tissu.' },
  debut: [
    orakis('etoile', 'waouh', 'C’est magnifique !'),
    nakht('dur', 'long', 'C’est surtout un problème. Un peintre n’a pas d’or. Il l’a pris dans un tombeau.'),
    orakis('dit', 'question', 'Et c’est grave ?'),
    nakht('dur', 'explique', 'Voler dans un tombeau, on peut te tuer pour ça. Et sa fille attend dehors.'),
  ],
  question: 'Qu’est-ce que tu fais de l’or ?',
  choix: { fille: 'Je le donne à sa fille', cacher: 'Je le cache sous les bandes, avec Nébi', scribe: 'Je préviens le scribe' },
  suites: {
    fille: [
      orakis('dit', 'passe', 'C’était dans le panier de ton père.'),
      fille('dit', 'oh', 'Cache ça ! Si on trouve de l’or chez nous, ils vont nous tuer.'),
      orakis('dit', 'question', 'Tu sais d’où ça vient ?'),
      fille('dit', 'long', 'Il disait que c’était sa paie. La nuit, il peignait un tombeau pour un homme du palais. Un vieil homme très pressé.'),
      orakis('pense', 'hmm', 'Un vieil homme du palais…'),
      fille('calme', 'dit', 'Merci de ne rien avoir dit. Je ne l’oublierai pas.'),
    ],
    cacher: [
      nakht('dur', 'long', 'C’est risqué. Si quelqu’un l’apprend, on est morts tous les deux.'),
      orakis('dit', 'question', 'Alors on fait quoi ?'),
      nakht('dit', 'explique2', 'On le pose sur sa poitrine, sous le lin. Un scarabée sur une momie, c’est normal. Personne ne posera de questions.'),
      nakht('calme', 'content', 'Maintenant, on a un secret, toi et moi.'),
    ],
    scribe: [
      scribe('dur', 'long', 'Un vol dans un tombeau. Tu as bien fait de me prévenir.'),
      orakis('dit', 'question', 'Il va se passer quoi, pour sa famille ?'),
      scribe('dur', 'dit', 'On ne leur donnera plus de grain. C’est la règle.'),
      orakis('rate', 'gene', 'Mais ils n’ont rien fait !'),
      scribe('calme', 'long', 'Je sais. Mais ce n’est pas moi qui décide.'),
    ],
  },
  fin: [nakht('dit', 'ordre', 'Bon, on continue.')],
};

export const resine = {
  debut: [nakht('verse', 'explique', 'Maintenant, je verse de la résine chaude. Ça devient dur en séchant, et ça protège le corps.')],
  pied: nakht('verse', 'long', 'Regarde, elle est entrée par le trou, dans son pied.'),
  fin: [orakis('dit', 'question', 'Elle entre partout ?'), nakht('dit', 'oui', 'Partout où le corps est ouvert.')],
};

export const couteau = {
  debut: [
    nakht('couteau', 'explique2', 'Il faut ouvrir le ventre, pour enlever ce qui pourrit. C’est toi qui vas couper.'),
    orakis('hein', 'hein', 'Moi ? Pourquoi moi ?'),
    nakht('couteau', 'dit', 'C’est la tradition : c’est toujours le nouveau. Et dès que tu as coupé, tu cours.'),
    orakis('dit', 'question', 'Je cours ? Pourquoi ?'),
    nakht('couteau', 'rire', 'Tu vas vite comprendre.'),
  ],
  consigne: 'Glisse le couteau le long de la ligne',
  couper: 'Couper',
  annonce: 'COURS !',
  question: 'Tout l’atelier te jette des pierres ! Tu te caches où ?',
  cachettes: { marche: 'Au marché', nil: 'Au bord du Nil', sel: 'Dans le bac de sel' },
  tropTard: 'Aïe !',
  marche: [
    henout('dit', 'vite', 'Vite, cache-toi derrière le four !'),
    orakis('hein', 'hein', 'Ils veulent me tuer !'),
    henout('dit', 'rit', 'Mais non ! Ils font ça à tous les nouveaux. Dans une heure, ils auront oublié.'),
  ],
  nil: [orakis('calme', 'ouf', 'Je vais m’asseoir sur ce tronc, le temps qu’ils se calment.'), orakis('hein', 'oh', 'Ce n’est pas un tronc !')],
  sel: [orakis('calme', 'ouf', 'Dans le sel, personne ne viendra me chercher.'), nakht('dit', 'long', 'Sors de là, c’est pour sécher les morts ! Si tu restes quarante jours, tu seras sec, toi aussi.')],
  fin: [
    orakis('dit', 'question', 'Pourquoi ils m’ont jeté des pierres ? C’est vous qui m’avez dit de couper !'),
    nakht('dit', 'explique', 'Je sais. On n’a pas le droit de blesser un mort. Mais si on ne l’ouvre pas, il pourrit.'),
    nakht('dit', 'explique2', 'Alors on coupe, et juste après, on fait semblant de punir celui qui a coupé. Comme ça, les dieux ne sont pas fâchés.'),
    orakis('rate', 'gene', 'Vous auriez pu me le dire avant.'),
    nakht('rit', 'rire', 'Je t’ai dit de courir !'),
  ],
};
