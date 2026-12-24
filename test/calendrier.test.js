import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mortDuNumero, numeroDuJour, prolongerLaSerie } from '../src/moteur/calendrier.js';
import { morts } from '../src/textes/morts.js';

test('chaque mort a cinq indices, six réponses différentes et une source', () => {
  for (const { nom, indices, reponses, lien } of morts) {
    assert.equal(indices.length, 5, nom);
    assert.equal(new Set(reponses).size, 6, nom);
    assert.match(lien.adresse, /^https:/, nom);
  }
});

test('le numéro change à minuit, même quand on change d’heure', () => {
  assert.equal(numeroDuJour(new Date(2026, 11, 24, 0, 1)), 1);
  assert.equal(numeroDuJour(new Date(2026, 11, 24, 23, 59)), 1);
  assert.equal(numeroDuJour(new Date(2026, 11, 25)), 2);
  assert.equal(numeroDuJour(new Date(2027, 3, 1)), 99);
});

test('tout le monde a le même mort, et la bonne réponse n’est pas toujours au même endroit', () => {
  assert.deepEqual(mortDuNumero(5, morts), mortDuNumero(5, morts));
  const places = morts.map((_, i) => {
    const { reponses, juste } = mortDuNumero(i + 1, morts);
    return reponses.indexOf(juste);
  });
  assert.ok(new Set(places).size > 2);
  assert.ok(!places.includes(-1));
});

test('la série continue seulement si on est venu la veille', () => {
  assert.equal(prolongerLaSerie(undefined, 4), 1);
  assert.equal(prolongerLaSerie({ numero: 3, serie: 6 }, 4), 7);
  assert.equal(prolongerLaSerie({ numero: 2, serie: 6 }, 4), 1);
});
