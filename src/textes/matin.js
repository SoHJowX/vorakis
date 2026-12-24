import { baki, henout, nakht, orakis, scribe } from './repliques.js';

export const arrivee = {
  annonce: { titre: 'THÈBES', sousTitre: '1323 AVANT J.-C.' },
  debut: [orakis('calme', 'ouf', 'Ouf. Toutânkhamon est encore vivant. J’ai quelques jours d’avance.'), orakis('dit', 'drole', 'Pour savoir de quoi il va mourir, il faut que je reste ici. Donc il me faut un travail.')],
  question: 'À qui tu demandes du travail ?',
  chemins: {
    henout: { nom: 'La boulangère', detail: 'Elle a l’air débordée' },
    scribe: { nom: 'Le scribe', detail: 'Il surveille les ouvriers' },
    nakht: { nom: 'L’homme au masque', detail: 'Tout le monde l’évite' },
  },
};

export const chezHenout = {
  debut: [
    henout('dit', 'bonjour', 'Bonjour ! C’est pour du pain ?'),
    orakis('dit', 'question', 'Non, je cherche du travail.'),
    henout('dit', 'long', 'Ça tombe bien ! Mon mari est malade, et j’ai encore dix pains à livrer ce matin.'),
  ],
  baki: [baki('mal', 'mal', 'Mmmh…'), henout('triste', 'triste', 'Il a mal aux dents. Ici, tout le monde a mal aux dents. Regarde, toi : tu verras peut-être pourquoi.')],
  consigne: 'Touche les quatre images',
  suite: 'J’ai une idée',
  indices: {
    grain: { titre: 'Le blé', texte: 'Il a séché dehors, par terre. Il y a du sable du désert dedans.', bruit: 'grain' },
    meule: { titre: 'La meule', texte: 'On écrase le blé entre deux pierres. Elles s’usent, et leur poudre tombe dans la farine.', bruit: 'pierre' },
    dents: { titre: 'Les dents de Baki', texte: 'Elles sont toutes plates, comme si on les avait limées. En bas, la gencive est très gonflée.' },
    miel: { titre: 'Le miel', texte: 'Il n’y en a qu’un petit pot, presque plein.' },
  },
  question: 'Deux choses usent les dents de Baki. Montre-les.',
  causes: ['grain', 'meule'],
  erreurs: {
    miel: henout('dit', 'rit', 'Le miel ? On n’en mange jamais, c’est beaucoup trop cher pour nous.'),
    dents: henout('triste', 'dit', 'Ses dents, c’est ce qui est abîmé. Moi, je veux savoir ce qui les abîme.'),
  },
  juste: [
    henout('dit', 'quoi', 'Du sable et de la pierre ? Dans mon pain ?'),
    orakis('dit', 'non', 'Dans tous les pains. Chaque fois qu’on mâche, ça use un peu les dents.'),
    henout('triste', 'triste', 'Ça fait trente ans que j’en mange… Et pour Baki, je fais quoi ?'),
  ],
  /** Ce conseil revient le lendemain, quand on accuse Henout. */
  conseils: [
    { cle: 'soupe', texte: '« Donnez-lui de la soupe, et plus de pain. »', reponse: henout('dit', 'dit', 'De la soupe. D’accord. Je lui en fais une ce soir.') },
    { cle: 'miel', texte: '« Mettez du miel sur sa gencive. »', reponse: henout('dit', 'dit', 'Du miel ? C’est cher… Mais les médecins font pareil. Je vais essayer.') },
    { cle: 'dent', texte: '« Il faut arracher la dent. »', reponse: henout('dit', 'rit', 'L’arracher ? Ici, presque personne ne fait ça ! Je vais lui faire une tisane.') },
  ],
  fin: [
    henout('dit', 'long', 'Tu es doué, toi. Apporte ce pain à Nakht, l’embaumeur. Il cherche quelqu’un.'),
    henout('calme', 'vite', 'Et si tu croises Nébi, le peintre, dis-lui qu’il m’en doit un ! Il est passé hier soir, très pressé.'),
  ],
};

export const chezLeScribe = {
  debut: [
    scribe('dit', 'dit', 'Attends deux minutes, je compte les absents.'),
    orakis('dit', 'question', 'Les absents de quoi ?'),
    scribe('dit', 'long', 'Des ouvriers qui creusent les tombeaux des rois. Je note qui ne vient pas, et pourquoi.'),
    scribe('dit', 'dit', 'Justement, un de ces hommes m’a menti. Trouve lequel, et je t’aide à trouver du travail.'),
  ],
  consigne: 'Deux lignes ne vont pas ensemble. Lesquelles ?',
  absents: [
    {
      jour: 'Jour 2',
      nom: 'Penbouy',
      excuse: 'Il a mal aux yeux.',
      erreur: scribe('dur', 'non', 'Penbouy dit vrai. Il avait les yeux tout rouges, à cause de la poussière.'),
    },
    { jour: 'Jour 4', nom: 'Néfer', excuse: 'Il enterre son frère Hay.', contradiction: true },
    {
      jour: 'Jour 5',
      nom: 'Khâ',
      excuse: 'Un scorpion l’a piqué.',
      erreur: scribe('dur', 'non', 'Khâ dit vrai. J’ai vu sa jambe, elle était énorme. Il y a des scorpions partout, dans la vallée.'),
    },
    { jour: 'Jour 7', nom: 'Hay', excuse: 'Il fabrique de la bière.', contradiction: true },
    {
      jour: 'Jour 9',
      nom: 'Séba',
      excuse: 'Un scorpion l’a piqué.',
      erreur: scribe('dur', 'non', 'Séba dit vrai. C’est le deuxième piqué ce mois-ci.'),
    },
  ],
  aide: orakis('pense', 'hmm', 'Il y a un prénom qui est écrit deux fois…'),
  juste: [
    scribe('dur', 'quoi', 'Hay fabriquait de la bière le jour 7 ? Alors il n’était pas mort le jour 4.'),
    orakis('dit', 'non', 'Non. Néfer voulait juste un jour de repos.'),
    scribe('dur', 'long', 'Et moi qui l’ai pris dans mes bras pour le consoler… Je l’écris, qu’il a menti ?'),
  ],
  conseils: [
    { cle: 'ecrire', texte: '« Oui. C’est la vérité. »', reponse: scribe('dur', 'dit', 'C’est la vérité. Il va perdre une semaine de grain.') },
    { cle: 'taire', texte: '« Non. Tout le monde a besoin de repos. »', reponse: scribe('calme', 'ah', 'Bon. J’écris « malade ». Mais une seule fois.') },
  ],
  fin: [
    scribe('dit', 'dit', 'Va voir Nakht, l’embaumeur, et dis-lui que je t’envoie. Il cherche quelqu’un.'),
    scribe('calme', 'long', 'Et si tu croises Nébi, le peintre, dis-lui de passer me voir. Il n’est jamais absent, et ce matin il n’est pas venu.'),
  ],
};

export const chezNakht = {
  debut: [
    nakht('dit', 'court', 'Tu veux quelque chose ?'),
    orakis('dit', 'question', 'Oui, je cherche du travail.'),
    nakht('calme', 'hein', 'Et tu viens me voir, moi ? Je travaille avec des morts. D’habitude, les gens font un détour, à cause de l’odeur.'),
    orakis('calme', 'non', 'Moi, je n’ai pas de nez.'),
    nakht('rit', 'rire', 'Alors ça, c’est parfait ! Viens, on va faire un essai.'),
  ],
  corps: { serpent: 'Le premier', chute: 'Le deuxième', eau: 'Le troisième' },
  questions: {
    serpent: 'Trois morts. Lequel s’est fait mordre par un serpent ?',
    chute: 'Lequel est tombé d’un toit ?',
    eau: 'Lequel a bu de l’eau sale ?',
  },
  reponses: { serpent: 'Serpent', chute: 'Chute', eau: 'Eau sale' },
  erreur: nakht('dur', 'non', 'Il y en a deux que tu as mélangés. Un serpent mord, une chute casse, l’eau sale gonfle le ventre. Recommence.'),
  juste: [nakht('dit', 'oui', 'Tout est juste. Un serpent a deux crochets, alors il laisse deux trous. Retiens bien ça.'), nakht('dit', 'content', 'Tu regardes bien. Beaucoup de gens ferment les yeux.')],
};
