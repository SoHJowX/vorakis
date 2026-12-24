import assert from 'node:assert/strict';
import { test } from 'node:test';
import { convertir } from '../src/moteur/anciennes-sauvegardes.js';

test('une ancienne partie garde ses choix', () => {
  const { partie, chemins, look } = convertir({
    look: { couleur: 'or' },
    chemins: ['h', 'n'],
    partie: { etape: 8, chemin: 'h', confiance: 1, savoirs: ['dents'], or: 0, cache: 2 },
  });
  assert.deepEqual(look, { couleur: 'or' });
  assert.deepEqual(chemins, ['henout', 'nakht']);
  assert.deepEqual(partie, {
    etape: 8,
    chemin: 'henout',
    savoirs: ['dents'],
    or: 'fille',
    cachette: 'sel',
  });
});

test('une partie récente ne change pas', () => {
  const sauvegarde = {
    chemins: ['scribe'],
    partie: { etape: 3, chemin: 'scribe', or: null, cachette: null },
  };
  assert.deepEqual(convertir(sauvegarde), sauvegarde);
});

test('sans partie en cours, il n’y a rien à reprendre', () => {
  assert.deepEqual(convertir({}), { partie: null });
});
