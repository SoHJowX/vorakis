const CHEMINS = { h: 'henout', s: 'scribe', n: 'nakht' };
const CHOIX_OR = ['fille', 'cacher', 'scribe'];
const CACHETTES = ['marche', 'nil', 'sel'];

const nomDuChemin = (code) => CHEMINS[code] ?? code;

/** Les premières versions gardaient des lettres et des numéros au lieu de noms. */
export function convertir(sauvegarde) {
  const { chemins, partie, ...reste } = sauvegarde;
  return {
    ...reste,
    ...(chemins && { chemins: chemins.map(nomDuChemin) }),
    partie: partie ? convertirPartie(partie) : null,
  };
}

function convertirPartie({ confiance: _inutilisee, cache, cachette, ...partie }) {
  return {
    ...partie,
    chemin: nomDuChemin(partie.chemin),
    or: CHOIX_OR[partie.or] ?? partie.or,
    cachette: CACHETTES[cache] ?? cachette ?? null,
  };
}
