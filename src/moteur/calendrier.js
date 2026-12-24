import { creerHasard, melanger } from '../outils/divers.js';

const MS_PAR_JOUR = 24 * 60 * 60 * 1000;
const PREMIER_JOUR = [2026, 11, 24]; // le 24 décembre 2026 : les mois commencent à zéro

/** Combien de jours depuis le premier mort du jour, à l'heure de celui qui joue. */
export function numeroDuJour(date = new Date()) {
  const aujourdhui = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((aujourdhui - Date.UTC(...PREMIER_JOUR)) / MS_PAR_JOUR) + 1;
}

/** Le même mort pour tout le monde, avec les réponses mélangées de la même façon. */
export function mortDuNumero(numero, morts) {
  const rang = (((numero - 1) % morts.length) + morts.length) % morts.length;
  const mort = morts[rang];
  return {
    ...mort,
    reponses: melanger(mort.reponses, creerHasard(numero)),
    juste: mort.reponses[0],
  };
}

/** La série continue si le joueur est venu hier. */
export function prolongerLaSerie(precedent, numero) {
  return precedent?.numero === numero - 1 ? precedent.serie + 1 : 1;
}
