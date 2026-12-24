export const savoirs = {
  dents: { titre: 'Le pain use les dents', texte: 'Il y a du sable et de la poudre de pierre dedans. Quand une dent est trop usée, elle s’infecte.' },
  registre: { titre: 'Les scorpions de la vallée', texte: 'Les scribes notent pourquoi chaque ouvrier est absent. Les piqûres de scorpion reviennent souvent.' },
  serpent: { titre: 'La morsure de serpent', texte: 'Un serpent a deux crochets : il laisse deux trous, côte à côte.' },
  nez: { titre: 'Le trou au fond du nez', texte: 'Ce sont les embaumeurs qui le font, pour sortir le cerveau. Ce n’est pas la trace d’un coup.' },
  piqure: { titre: 'La piqûre de scorpion', texte: 'Un scorpion a un seul dard : il laisse un seul trou, et la peau gonfle.' },
  resine: { titre: 'La résine', texte: 'Elle entre partout où le corps est ouvert. Si elle est entrée dans une blessure, la blessure était déjà là.' },
  horus: { titre: 'Osiris et Horus', texte: 'Quand un pharaon meurt, il devient Osiris. Celui qui le remplace devient Horus.' },
  trone: { titre: 'Le trône sans héritier', texte: 'Si le roi n’a pas d’enfant, celui qui s’occupe de son enterrement prend sa place.' },
};

export const sources = [
  {
    sujet: 'Toutânkhamon, mort à 19 ans',
    statut: 'Vrai',
    texte: 'En 2005, un scanner a montré qu’il n’a pas été tué d’un coup sur la tête. Il s’est sans doute cassé la jambe peu avant sa mort. Les chercheurs ne sont pas tous d’accord sur ce qui l’a tué.',
    lien: { adresse: 'https://www.nationalgeographic.com/history/article/king-tut-died-from-broken-leg--not-murder--scientists-conclude', nom: 'National Geographic' },
  },
  {
    sujet: 'Le cerveau par le nez',
    statut: 'Vrai',
    texte: 'Les embaumeurs passaient un crochet au fond du nez. Hérodote, un auteur grec, le raconte aussi, neuf siècles plus tard.',
    lien: { adresse: 'https://www.pbs.org/wgbh/nova/article/mummies-101/', nom: 'PBS Nova' },
  },
  {
    sujet: 'Soixante-dix jours',
    statut: 'Vrai',
    texte: 'Tout le travail durait environ 70 jours, dont une quarantaine pour sécher le corps dans un sel appelé natron.',
    lien: { adresse: 'https://www.si.edu/spotlight/ancient-egypt/mummies', nom: 'Smithsonian' },
  },
  {
    sujet: 'Le masque de Nakht',
    statut: 'Vrai',
    texte: 'Pendant les rituels, le chef des embaumeurs portait un masque d’Anubis.',
    lien: { adresse: 'https://www.nationalgeographic.com/history/world-history-magazine/article/egyptian-mummification-technique-process-purpose', nom: 'National Geographic' },
  },
  {
    sujet: 'Le nouveau poursuivi à coups de pierres',
    statut: 'Raconté',
    texte: 'C’est Diodore, un autre auteur grec, qui le raconte, plus de 1 200 ans après Toutânkhamon.',
    lien: { adresse: 'https://strangehistory.net/2014/02/20/the-mummy-the-slitter-and-the-mob', nom: 'Diodore' },
  },
  {
    sujet: 'La liste des absents',
    statut: 'Vrai',
    texte:
      'Elle existe : c’est une pierre conservée au British Museum. On y lit « malade », « il fabrique de la bière » ou « un scorpion l’a piqué ». Elle date d’environ 75 ans après Toutânkhamon. L’histoire de Néfer et de Hay est inventée.',
    lien: { adresse: 'https://www.thecollector.com/ancient-egyptian-builders-excuses-skip-work/', nom: 'TheCollector' },
  },
  {
    sujet: 'Deux trous pour un serpent',
    statut: 'Vrai',
    texte: 'Les vipères et les cobras d’Égypte ont deux crochets. Dans la vraie vie, une morsure est parfois moins nette que dans le jeu.',
    lien: { adresse: 'https://www.livescience.com/animals/snakes/ancient-egyptian-papyrus-describes-dozens-of-venomous-snakes-including-rare-4-fanged-serpent', nom: 'Live Science' },
  },
  {
    sujet: 'Le sable dans le pain',
    statut: 'Vrai',
    texte: 'Sur 4 800 dents étudiées, près de 90 % étaient usées. Le sable et la pierre des meules en sont la cause.',
    lien: { adresse: 'https://www.nature.com/articles/sj.bdj.2009.309/', nom: 'British Dental Journal' },
  },
  {
    sujet: 'Voler dans un tombeau',
    statut: 'Vrai',
    texte: 'Les papyrus qui parlent de condamnations à mort datent d’environ 200 ans après Toutânkhamon. Avant, on ne sait pas exactement.',
    lien: { adresse: 'https://en.wikipedia.org/wiki/Papyrus_Leopold_II', nom: 'Papyrus Léopold II' },
  },
  {
    sujet: 'Payé en grain et en bière',
    statut: 'Vrai',
    texte: 'Les pièces de monnaie n’existaient pas encore en Égypte.',
    lien: { adresse: 'https://www.worldhistory.org/article/1095/tomb-robbing-in-ancient-egypt/', nom: 'World History Encyclopedia' },
  },
  {
    sujet: 'La légende d’Osiris',
    statut: 'Mythe',
    texte: 'Le coffre sur mesure, les quatorze morceaux et le poisson viennent de Plutarque, un auteur grec. Il existe d’autres versions. Chez lui, le coffre dérive même jusqu’au Liban.',
    lien: { adresse: 'https://www.jasoncolavito.com/on-isis-and-osiris.html', nom: 'Texte de Plutarque' },
  },
  {
    sujet: 'Seth et Horus, quatre-vingts ans de procès',
    statut: 'Mythe',
    texte: 'Un papyrus raconte leur dispute devant les dieux. À la fin, Seth part vivre dans le ciel, et il devient le dieu de l’orage.',
    lien: { adresse: 'https://www.encyclopedia.com/humanities/culture-magazines/myths-horus-seth-and-amun', nom: 'Encyclopedia.com' },
  },
  { sujet: 'Les personnages', statut: 'Inventé', texte: 'Nakht, Henout, Baki, Nébi, sa fille et le scribe sont inventés, comme tous les dialogues.' },
];
