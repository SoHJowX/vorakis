# Les aventures d’Orakis

Un jeu d’enquête dans l’Égypte de Toutânkhamon. Orakis, un extraterrestre qui ne connaît pas les humains, arrive à Thèbes quelques jours avant la mort du roi. Pour savoir de quoi il va mourir, il se fait embaucher chez les embaumeurs.

On y joue sur [orakis.netlify.app](https://orakis.netlify.app).

Le jeu est en HTML, CSS et JavaScript, sans bibliothèque et sans étape de construction : le navigateur lit directement les fichiers de ce dossier.

## Lancer le jeu

Il faut [Node.js](https://nodejs.org) 22 ou plus récent.

```sh
npm install
npm start
```

Le jeu tourne ensuite sur http://127.0.0.1:8080. Ouvrir `index.html` d’un double clic ne marche pas : le navigateur refuse de charger les modules sans serveur.

## Où trouver quoi

| Dossier             | Contenu                                                                        |
| ------------------- | ------------------------------------------------------------------------------ |
| `src/textes/`       | Tous les textes : dialogues, boutons, sous-titres, morts du jour, sources      |
| `src/jour1/`        | Le déroulé du jour 1, une étape par fichier, dans l’ordre donné par `index.js` |
| `src/jour1/course/` | La course : ses règles d’un côté, son dessin de l’autre                        |
| `src/moteur/`       | Ce qui servira à tous les jours : son, décors, personnages, dialogues, films   |
| `src/orakis/`       | Le personnage : son look, son dessin, ses animations                           |
| `src/ecrans/`       | L’accueil, le vestiaire, le mort du jour, l’écran de fin et le partage         |
| `styles/`           | Une feuille de style par partie de l’écran                                     |
| `assets/`           | Images, sons, voix, films et polices                                           |

## Changer un dialogue

Les dialogues s’écrivent comme une pièce de théâtre :

```js
nakht('dit', 'long', 'Bon, au travail.');
```

- `nakht` est celui qui parle ;
- `'dit'` est sa pose, donc l’image `assets/personnages/nakht-dit.webp` ;
- `'long'` est sa voix, donc le son `assets/voix/nakht-long.mp3` ;
- le reste est la phrase affichée.

`npm test` vérifie que chaque pose et chaque voix existe, qu’aucune réplique n’est trop longue pour un téléphone, et qu’on n’en lit jamais plus de six de suite sans rien faire.

## Ajouter un mort du jour

Chaque mort de `src/textes/morts.js` a une question, cinq indices (du plus vague au plus clair), six réponses dont la première est la bonne, une explication et une source. Tout le monde voit le même mort le même jour. Un nouveau mort s’ajoute à la fin de la liste.

## Ajouter une étape

1. Écrire ses textes dans `src/textes/`.
2. Créer un fichier dans `src/jour1/` qui exporte une fonction `async`. L’étape dure tant que la fonction n’est pas finie.
3. L’ajouter à la liste `ETAPES` de `src/jour1/index.js`.

La partie retient le nom de l’étape en cours et les répliques déjà lues. Si une nouvelle version rend les anciennes parties impossibles à reprendre, il faut augmenter `VERSION` dans `src/moteur/sauvegarde.js` : le joueur recommence le jour 1, mais il garde ses accessoires et son carnet.

## Vérifier

```sh
npm run lint
npm test
```

Les tests jouent les trois chemins en entier, sur téléphone et sur ordinateur, et font courir un robot dans 300 parcours pour vérifier que la course peut toujours se gagner. Ils ont besoin d’un navigateur : `npx playwright install chromium`, ou `NAVIGATEUR=chrome npm test` pour prendre le Chrome déjà installé.

## Mettre en ligne

Le jeu est hébergé sur Netlify (projet `orakis`). On y envoie seulement `index.html`, `assets/`, `src/` et `styles/`. Un `git push` ne met donc pas le jeu à jour.

La branche `main` est encore servie par GitHub Pages sur vorakis.com : `index.html` y renvoie vers la nouvelle adresse.

## Crédits

- Musique : créée avec Suno.
- Décors : images générées par IA. Personnages et animations : dessinés avec l’aide de l’IA.
- Voix : synthétiques, avec [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), licence Apache 2.0.
- Bruitages : [Oculus Audio Pack 1](https://developers.meta.com/horizon/downloads/package/oculus-audio-pack-1/) de Meta, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), sons coupés et mélangés.
- Autres bruitages, en CC0 : [SFX Kit](https://huggingface.co/datasets/wyzowl/sfx-kit) de Wyzowl, [Kenney](https://kenney.nl/assets) et Freesound.
- Police : [Syncopate](https://fonts.google.com/specimen/Syncopate), licence Apache 2.0.

Le texte complet, avec le contact et la protection des données, est dans `src/textes/mentions.js`.

© 2026 Vorakis. Orakis, son univers et le logo sont des créations originales. Pour les réutiliser : contact@vorakis.com.
