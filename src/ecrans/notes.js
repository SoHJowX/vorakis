/** Chaque partie de la journée rapporte de zéro à trois étoiles. */
export const ETOILES_MAX = 3;

const PARIS = 3;

/** Donne { nom, etoiles, commentaire } pour l'enquête, la course, la légende et la mémoire. */
export function calculerLesResultats({ enquete, course, paris, paie }) {
  const memoire = Math.round((paie.justes / paie.questions) * ETOILES_MAX);
  return [
    noter('enquete', enquete.etoiles),
    noter('course', course.etoiles, course.passee),
    noter('histoire', Math.round(((paris ?? 0) / PARIS) * ETOILES_MAX), paris === null),
    noter('memoire', memoire),
  ];
}

function noter(nom, etoiles, passee = false) {
  if (passee) return { nom, etoiles, commentaire: 'passee' };
  return { nom, etoiles, commentaire: etoiles > 0 ? 'reussi' : 'rate' };
}

/** Le plus haut rang dont le joueur a les points. */
export const trouverLeRang = (points, rangs) =>
  rangs.findLast(({ points: minimum }) => points >= minimum);
