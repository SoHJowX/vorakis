/** Change quand une partie en cours ne peut plus être reprise. Les accessoires, eux, restent. */
export const VERSION = 3;

const LISTES = ['chemins', 'gagnes', 'lus', 'savoirs'];

const CHEMINS = { h: 'henout', s: 'scribe', n: 'nakht' };

const estUnObjet = (valeur) =>
  typeof valeur === 'object' && valeur !== null && !Array.isArray(valeur);

/** Remet d'aplomb une sauvegarde ancienne ou abîmée, sans jamais bloquer le jeu. */
export function reparer(sauvegarde) {
  if (!estUnObjet(sauvegarde)) return {};
  const reparee = { ...sauvegarde };
  for (const cle of LISTES) {
    if (cle in reparee && !Array.isArray(reparee[cle])) delete reparee[cle];
  }
  if (reparee.chemins) {
    // les premières versions gardaient une lettre au lieu du nom
    reparee.chemins = reparee.chemins.map((chemin) => CHEMINS[chemin] ?? chemin);
  }
  if (!estUnObjet(reparee.partie) || reparee.partie.version !== VERSION) reparee.partie = null;
  return reparee;
}
