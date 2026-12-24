import { baki, henout, nakht, orakis, scribe } from './repliques.js';

export const arrivee = {
  annonce: { titre: 'THÈBES', sousTitre: '1323 AVANT J.-C.' },
  debut: [
    orakis('calme', 'ouf', 'Ouf. Toutânkhamon est encore vivant. J’ai quelques jours d’avance.'),
    orakis('pense', 'hmm', 'Si je veux savoir de quoi il va mourir, il faut que je reste ici.'),
    orakis('dit', 'drole', 'Mais je ne peux pas traîner dans la rue toute la journée. Il me faut un travail.'),
  ],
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
    orakis('dit', 'question', 'Non, je cherche du travail. Vous avez besoin d’aide ?'),
    henout('dit', 'long', 'Oh oui ! Mon mari est malade, et j’ai encore dix pains à livrer ce matin.'),
    orakis('dit', 'drole', 'Il a quoi, votre mari ?'),
  ],
  baki: [
    baki('mal', 'mal', 'Mmmh…'),
    henout('triste', 'triste', 'Mal aux dents. Ça fait dix jours qu’il ne mange que de la soupe.'),
    orakis('pense', 'hmm', 'Et vous savez d’où ça vient ?'),
    henout('triste', 'dit', 'Non. Ici, tout le monde a mal aux dents. Regarde, si tu veux. Tu verras peut-être quelque chose.'),
  ],
  consigne: 'Regarde de près : qu’est-ce qui abîme les dents ?',
  indices: {
    grain: { titre: 'Le blé', texte: 'Il a séché dehors, par terre. Il y a du sable du désert dedans.' },
    meule: { titre: 'La meule', texte: 'Ce sont deux pierres qu’on frotte pour écraser le blé. Elles s’usent, et la poudre de pierre tombe dans la farine.' },
    dents: { titre: 'Les dents de Baki', texte: 'Elles sont toutes plates, comme si on les avait limées. En bas, sa gencive est très gonflée.' },
    miel: { titre: 'Le miel', texte: 'Il n’y en a qu’un petit pot, presque plein.' },
  },
  question: 'Alors, qu’est-ce qui abîme leurs dents ?',
  causes: [
    {
      texte: 'Le miel',
      erreur: henout('dit', 'rit', 'Le miel ? On n’en mange jamais, c’est beaucoup trop cher pour nous.'),
    },
    { texte: 'Le sable et la pierre', juste: true },
    {
      texte: 'La soupe',
      erreur: henout('dit', 'dit', 'La soupe ? Il en mange seulement depuis qu’il a mal.'),
    },
  ],
  juste: [
    orakis('montre', 'idee', 'C’est le pain. Il y a du sable dans le blé, et de la pierre dans la farine.'),
    henout('dit', 'quoi', 'Dans mon pain ?'),
    orakis('dit', 'non', 'Dans tous les pains, je pense. Chaque fois qu’on mâche, ça use un peu les dents.'),
    henout('triste', 'triste', 'Ça fait trente ans que j’en mange…'),
  ],
  fin: [
    henout('dit', 'long', 'Tu es doué, toi. Je n’ai pas de quoi te payer, mais je connais quelqu’un qui embauche.'),
    henout('dit', 'dit', 'Apporte ce pain à Nakht, l’embaumeur. Les gens ne restent jamais longtemps chez lui, alors il cherche toujours quelqu’un.'),
    henout('calme', 'vite', 'Et si tu croises Nébi, le peintre, dis-lui qu’il me doit un pain ! Il est passé hier soir, il était pressé.'),
  ],
};

export const chezLeScribe = {
  debut: [
    scribe('dit', 'dit', 'Attends deux minutes, je compte les absents.'),
    orakis('dit', 'question', 'Les absents de quoi ?'),
    scribe('dit', 'long', 'Les ouvriers qui creusent les tombeaux des rois. Je note qui vient, qui ne vient pas, et pourquoi.'),
    orakis('dit', 'drole', 'Et vous cherchez quelqu’un pour vous aider ?'),
    scribe('dit', 'dit', 'Ça dépend. Tu es malin ?'),
    scribe('dit', 'long', 'Regarde ma liste. Il y a un ouvrier qui m’a menti, et je n’arrive pas à trouver lequel.'),
  ],
  consigne: 'Quel ouvrier a menti ?',
  absents: [
    {
      jour: 'Jour 2',
      nom: 'Penbouy',
      excuse: 'Il a mal aux yeux.',
      erreur: scribe('dur', 'non', 'Non, lui, je l’ai vu. Il avait les yeux tout rouges, à cause de la poussière.'),
    },
    { jour: 'Jour 4', nom: 'Néfer', excuse: 'Il enterre son frère Hay.', menteur: true },
    {
      jour: 'Jour 5',
      nom: 'Khâ',
      excuse: 'Un scorpion l’a piqué.',
      erreur: scribe('dur', 'non', 'Non, j’ai vu sa jambe, elle était énorme. Il y a des scorpions partout, dans la vallée.'),
    },
    {
      jour: 'Jour 7',
      nom: 'Hay',
      excuse: 'Il fabrique de la bière.',
      erreur: scribe('dur', 'non', 'Faire de la bière, ici, c’est une vraie raison. Tout le monde en boit, même les enfants.'),
    },
    {
      jour: 'Jour 9',
      nom: 'Séba',
      excuse: 'Un scorpion l’a piqué.',
      erreur: scribe('dur', 'non', 'Non, c’est vrai. C’est le deuxième piqué ce mois-ci.'),
    },
  ],
  aide: orakis('pense', 'hmm', 'Hay… Ce nom est écrit deux fois.'),
  juste: [
    orakis('montre', 'idee', 'C’est Néfer. Le jour 4, il dit qu’il enterre son frère Hay.'),
    orakis('dit', 'passe', 'Mais le jour 7, Hay fabrique de la bière.'),
    scribe('dur', 'quoi', 'Donc Hay n’est pas mort.'),
    orakis('dit', 'non', 'Non. Néfer voulait juste un jour de repos.'),
    scribe('dur', 'long', 'Et moi qui l’ai pris dans mes bras pour le consoler…'),
  ],
  fin: [
    scribe('dit', 'ah', 'Merci, tu m’as bien aidé ! Je n’ai pas de place pour toi, mais Nakht, l’embaumeur, cherche quelqu’un.'),
    scribe('dit', 'dit', 'Va le voir, et dis-lui que tu viens de ma part.'),
    scribe('calme', 'long', 'Et si tu croises Nébi, le peintre, dis-lui de passer me voir. Il n’est jamais absent, et ce matin il n’est pas venu.'),
  ],
};

export const chezNakht = {
  debut: [
    nakht('dit', 'court', 'Tu veux quelque chose ?'),
    orakis('dit', 'question', 'Oui, je cherche du travail.'),
    nakht('calme', 'hein', 'Et tu viens me voir, moi ? D’habitude, les gens font un détour pour m’éviter.'),
    orakis('dit', 'drole', 'Pourquoi ?'),
    nakht('dit', 'long', 'Je suis embaumeur. Je travaille avec des morts toute la journée, alors je sens mauvais.'),
    orakis('calme', 'non', 'Moi, je n’ai pas de nez.'),
    nakht('rit', 'rire', 'Alors ça, c’est parfait ! Viens, on va faire un essai.'),
  ],
  essai: [
    nakht('dit', 'explique', 'J’ai reçu trois morts cette semaine. Le premier s’est fait mordre par un serpent, le deuxième est tombé d’un toit, et le troisième a bu de l’eau sale.'),
    nakht('dit', 'dit', 'Regarde-les bien, et dis-moi qui est qui.'),
  ],
  corps: { serpent: 'Le mollet', chute: 'Le bras', eau: 'Le ventre' },
  serpent: {
    question: 'Lequel s’est fait mordre par un serpent ?',
    erreur: nakht('dur', 'non', 'Non. Un serpent, ça mord. Cherche la trace de ses dents.'),
    juste: nakht('dit', 'oui', 'Oui. Un serpent a deux crochets, alors il laisse deux trous. Retiens bien ça.'),
  },
  chute: {
    question: 'Lequel est tombé d’un toit ?',
    erreur: nakht('dur', 'non', 'Non. Quand on tombe, on se casse quelque chose. Cherche un os cassé.'),
    juste: [nakht('dit', 'oui', 'Oui, son bras est cassé. Et le dernier a le ventre tout gonflé : c’est l’eau.'), nakht('dit', 'content', 'Tu regardes bien. Beaucoup de gens ferment les yeux.')],
  },
};
