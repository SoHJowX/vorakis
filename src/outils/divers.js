export const attendre = (ms) => new Promise((resoudre) => setTimeout(resoudre, ms));

export const borner = (valeur, min, max) => Math.max(min, Math.min(max, valeur));

export const entreDeux = (min, max) => min + Math.random() * (max - min);

export const auHasard = (liste) => liste[Math.floor(Math.random() * liste.length)];

/** Donne une fonction de hasard qui rejoue toujours la même suite pour la même graine. */
export function creerHasard(graine) {
  let etat = graine >>> 0;
  return () => {
    etat = (etat + 0x6d2b79f5) >>> 0;
    let melange = Math.imul(etat ^ (etat >>> 15), etat | 1);
    melange ^= melange + Math.imul(melange ^ (melange >>> 7), melange | 61);
    return ((melange ^ (melange >>> 14)) >>> 0) / 4294967296;
  };
}

/** Mélange une liste, sans toucher à l'originale. */
export function melanger(liste, hasard = Math.random) {
  const melangee = [...liste];
  for (let i = melangee.length - 1; i > 0; i -= 1) {
    const j = Math.floor(hasard() * (i + 1));
    [melangee[i], melangee[j]] = [melangee[j], melangee[i]];
  }
  return melangee;
}
