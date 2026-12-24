import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { BRUITS, VOIX } from '../src/moteur/liste-des-sons.js';
import * as atelier from '../src/textes/atelier.js';
import * as films from '../src/textes/films.js';
import * as matin from '../src/textes/matin.js';
import { mentions } from '../src/textes/mentions.js';
import { savoirs, sources } from '../src/textes/savoirs.js';
import * as soir from '../src/textes/soir.js';

const ASSETS = fileURLToPath(new URL('../assets/', import.meta.url));
const existe = (fichier) => existsSync(ASSETS + fichier);

/** Trouve tous les objets d'un texte, même imbriqués. */
function* parcourir(valeur) {
  if (typeof valeur !== 'object' || valeur === null) return;
  yield valeur;
  for (const enfant of Object.values(valeur)) yield* parcourir(enfant);
}

const objets = [...parcourir([matin, atelier, soir])];
const repliques = objets.filter((objet) => objet.pose);

test('chaque réplique a un texte, un dessin et une voix', () => {
  assert.ok(repliques.length > 100);
  for (const { qui, pose, voix, texte } of repliques) {
    const dessin = qui === 'orakis' ? `orakis/${pose}.json` : `personnages/${qui}-${pose}.webp`;
    assert.ok(texte, `texte vide pour ${qui}`);
    assert.ok(existe(dessin), `il manque ${dessin}`);
    assert.ok(VOIX[qui].includes(voix), `il manque la voix ${qui}-${voix}`);
  }
});

test('la liste des sons correspond aux fichiers', () => {
  const voix = Object.entries(VOIX).flatMap(([qui, noms]) =>
    noms.map((nom) => `${qui}-${nom}.mp3`),
  );
  assert.deepEqual(readdirSync(`${ASSETS}voix`).sort(), voix.sort());
  assert.deepEqual(readdirSync(`${ASSETS}sons`).sort(), BRUITS.map((nom) => `${nom}.mp3`).sort());
});

test('les savoirs donnés par les questions existent', () => {
  for (const { question, savoir } of objets) {
    if (question && savoir) assert.ok(savoirs[savoir], `savoir inconnu : ${savoir}`);
  }
});

test('les sous-titres ne se chevauchent pas', () => {
  for (const film of Object.values(films)) {
    for (const [i, { debut, texte }] of film.entries()) {
      if (i === 0) continue;
      const precedent = film[i - 1];
      assert.ok(debut >= precedent.debut + precedent.duree, `« ${texte} » arrive trop tôt`);
    }
  }
});

test('chaque lien a une adresse sûre', () => {
  const liens = [...parcourir([sources, mentions])].filter((objet) => objet.adresse);
  assert.ok(liens.length > 10);
  for (const { adresse } of liens) assert.match(adresse, /^(https:\/\/|mailto:)/);
});
