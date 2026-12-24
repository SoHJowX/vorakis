import { convertir } from './anciennes-sauvegardes.js';

const CLE = 'orakis';

/** Ce que le jeu retient d'une visite à l'autre. */
export const memoire = lire();

function lire() {
  try {
    return convertir(JSON.parse(localStorage.getItem(CLE)) ?? {});
  } catch {
    return {}; // stockage refusé ou sauvegarde illisible : on repart de zéro
  }
}

export function garder(cle, valeur) {
  memoire[cle] = valeur;
  try {
    localStorage.setItem(CLE, JSON.stringify(memoire));
  } catch {
    // en navigation privée, le jeu ne retient les choses que pour cette visite
  }
}
