import { nakht, orakis } from './repliques.js';

export const soir = {
  annonce: { titre: 'LE SOIR', sousTitre: 'AU BORD DU NIL' },
  debut: [
    nakht('dit-biere', 'dit', 'Tiens, ta première paie : une jarre de bière.'),
    orakis('dit-biere', 'content', 'Merci ! Je peux vous poser une question ?'),
    nakht('dit-biere', 'oui', 'Vas-y.'),
    orakis('dit-biere', 'question', 'Qui a eu l’idée de faire des momies ?'),
    nakht('dit-biere', 'explique', 'Un dieu : Anubis, celui de mon masque. La toute première momie, c’était un roi. Son frère l’avait tué.'),
    orakis('dit-biere', 'waouh', 'Racontez-moi !'),
  ],
  lancer: 'Écouter l’histoire',
  question: 'Tu as des questions sur l’histoire ?',
  questions: [
    {
      question: 'Seth, il a été puni ?',
      reponse: [
        nakht('dit-biere', 'explique', 'Pas vraiment. Horus et lui se sont disputé le trône pendant quatre-vingts ans, devant tous les dieux.'),
        orakis('dit-biere', 'hein', 'Quatre-vingts ans ?'),
        nakht('dit-biere', 'explique2', 'Oui. À la fin, Horus a gagné, et Seth est parti vivre dans le ciel. Quand il y a de l’orage, c’est lui qui crie.'),
      ],
    },
    {
      question: 'Pourquoi il fallait retrouver tous les morceaux ?',
      reponse: [
        nakht('dit-biere', 'explique', 'Pour qu’Osiris revive, son corps devait être entier. C’est pour ça qu’on fait ce métier.'),
        nakht('dit-biere', 'long', 'On fait pour chaque mort ce qu’Anubis a fait pour Osiris.'),
      ],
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
  suite: 'C’est bon, j’ai compris',
  fin: [nakht('dit-biere', 'dit', 'Allez, va dormir. Demain, on commence tôt.')],
};

export const lendemain = {
  annonce: { titre: 'LE LENDEMAIN', sousTitre: 'JOUR 2' },
  debut: [nakht('dit', 'ordre', 'Réveille-toi, on a un nouveau mort.'), orakis('hein', 'oh', 'Déjà ? C’est qui ?'), nakht('calme', 'frere', 'Baki, le boulanger.')],
  bakiConnu: [orakis('hein', 'hein', 'Le mari de Henout ? Je l’ai vu hier ! Il avait juste mal aux dents !')],
  bakiInconnu: [orakis('dit', 'question', 'Il est mort de quoi ?')],
  fin: [
    nakht('dit', 'long', 'Son frère dit que c’est sa femme, Henout. Il dit qu’elle l’a empoisonné.'),
    orakis('dit', 'question', 'Et c’est vrai ?'),
    nakht('dit', 'dit', 'Je ne sais pas. C’est à toi de trouver. Et fais vite.'),
    orakis('dit', 'question', 'Pourquoi vite ?'),
    nakht('dur', 'explique', 'Le roi s’est cassé la jambe cette nuit. S’il meurt, on n’aura plus de temps pour les autres.'),
    orakis('hein', 'waouh', 'Le roi ? Alors ça commence…'),
  ],
  aSuivre: 'À SUIVRE',
};
