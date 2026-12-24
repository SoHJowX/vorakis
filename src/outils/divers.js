export const attendre = (ms) => new Promise((resoudre) => setTimeout(resoudre, ms));

export const borner = (valeur, min, max) => Math.max(min, Math.min(max, valeur));

export const entreDeux = (min, max) => min + Math.random() * (max - min);

export const auHasard = (liste) => liste[Math.floor(Math.random() * liste.length)];
