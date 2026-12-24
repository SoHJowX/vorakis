/** Ce que le site doit dire de lui. Une rubrique montre son texte, puis ses liens. */
export const mentions = [
  {
    titre: 'Qui fait ce jeu',
    texte: '« Les aventures d’Orakis » est un jeu gratuit de Vorakis, fait en Suisse. Pour une question, une erreur à signaler ou une demande, écris-nous.',
    liens: [{ nom: 'contact@vorakis.com', adresse: 'mailto:contact@vorakis.com' }],
  },
  {
    titre: 'Tes données',
    texte: 'Il n’y a ni compte, ni pub, ni cookies, ni statistiques. Ta partie est enregistrée dans ton navigateur et n’en sort pas. Pour l’effacer, efface les données du site dans les réglages du navigateur.',
  },
  {
    titre: 'L’hébergeur',
    texte: 'Le site est hébergé par GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis). Pour des raisons de sécurité, GitHub garde l’adresse IP des visiteurs.',
    liens: [{ nom: 'Confidentialité chez GitHub', adresse: 'https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement' }],
  },
  {
    titre: 'Vrai ou inventé',
    texte:
      'L’époque et les techniques sont vraies, et les sources sont données à la fin de la partie. Nakht, Henout, Nébi et les gens de la rue sont inventés. Les décors montrent une Égypte imaginée, pas une reconstitution exacte.',
  },
  {
    titre: 'Fait avec l’aide de l’IA',
    texte: 'Les décors du jeu et des films sont des images générées par IA. Les personnages et les animations ont été dessinés avec l’aide de l’IA. La musique a été créée avec Suno. Les voix sont synthétiques (Kokoro).',
  },
  {
    // La licence demande de citer l'auteur, de donner les liens et de dire que les sons ont changé.
    titre: 'Bruitages',
    texte: 'Oculus Audio Pack 1, de Meta, licence CC BY 4.0. Les sons ont été coupés et mélangés. Les autres viennent du SFX Kit de Wyzowl, de Kenney et de Freesound, libres de droits (CC0).',
    liens: [
      { nom: 'Oculus Audio Pack 1', adresse: 'https://developers.meta.com/horizon/downloads/package/oculus-audio-pack-1/' },
      { nom: 'Licence CC BY 4.0', adresse: 'https://creativecommons.org/licenses/by/4.0/deed.fr' },
      { nom: 'SFX Kit', adresse: 'https://huggingface.co/datasets/wyzowl/sfx-kit' },
      { nom: 'Kenney', adresse: 'https://kenney.nl/assets' },
    ],
  },
  {
    titre: 'Police',
    texte: 'Syncopate, d’Astigmatic, licence Apache 2.0.',
    liens: [{ nom: 'Syncopate', adresse: 'https://fonts.google.com/specimen/Syncopate' }],
  },
  {
    titre: 'Droits',
    texte: '© 2026 Vorakis. Orakis, son univers et le logo sont des créations originales. Pour les réutiliser, demande-nous d’abord.',
  },
];
