import { $ } from '../outils/dom.js';
import { compter } from '../moteur/carnet.js';
import { creerDessin, eclairerALaLampe, ouvrirGrosPlan } from '../moteur/gros-plan.js';
import { choisir } from '../moteur/panneau.js';
import { enregistrerPartie, partie } from '../moteur/partie.js';
import { bruit } from '../moteur/son.js';
import { enquete as textes } from '../textes/atelier.js';

/**
 * Le joueur regarde une partie du corps à la lampe, puis il écrit sa note. S'il se trompe, le jeu
 * ne le dit pas : il peut revenir voir et changer d'avis.
 */
export async function observer(zone) {
  const { question, notes } = textes.zones[zone];
  const grosPlan = ouvrirGrosPlan(creerDessin(zone));
  eclairerALaLampe(grosPlan);
  $('#scene').classList.add('dans-le-noir');
  bruit('page', 0.8);

  const note = await choisir(question, notes, { dejaVues: [partie.notes[zone]] });
  partie.notes[zone] = note;
  enregistrerPartie();
  compter();
  bruit('trouve', 0.7);
  grosPlan.remove();
  $('#scene').classList.remove('dans-le-noir');
}
