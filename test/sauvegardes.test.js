import assert from 'node:assert/strict';
import { test } from 'node:test';
import { reparer, VERSION } from '../src/moteur/sauvegarde.js';

test('les accessoires et les chemins d’une ancienne version restent', () => {
  const { partie, chemins, gagnes, look } = reparer({
    look: { couleur: 'or' },
    chemins: ['h', 'n'],
    gagnes: ['foulard'],
    partie: { etape: 8, chemin: 'h', or: 0, cache: 2 },
  });
  assert.deepEqual(look, { couleur: 'or' });
  assert.deepEqual(chemins, ['henout', 'nakht']);
  assert.deepEqual(gagnes, ['foulard']);
  assert.equal(partie, null, 'une ancienne partie ne peut pas être reprise');
});

test('une partie de la version actuelle ne change pas', () => {
  const sauvegarde = { chemins: ['scribe'], partie: { version: VERSION, etape: 'tete' } };
  assert.deepEqual(reparer(sauvegarde), sauvegarde);
});

test('une sauvegarde abîmée ne bloque pas le jeu', () => {
  for (const abimee of [null, 3, 'orakis', [], { gagnes: 'lotus', partie: [1] }]) {
    assert.deepEqual({ partie: null, ...reparer(abimee) }, { partie: null });
  }
});
