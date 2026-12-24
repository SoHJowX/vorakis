import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as regles from '../src/jour1/course/regles.js';

const PAS = 1 / 120;

/** Un robot qui saute quand un obstacle approche, et qui reste au sol sous les pierres hautes. */
function courir(graine, { sauteAvant }) {
  const course = regles.creerCourse(graine);
  while (!regles.estFinie(course)) {
    const { vitesse } = regles.lieuActuel(course);
    const devant = course.choses.find(
      ({ type, x }) =>
        type in regles.OBSTACLES &&
        x - regles.OBSTACLES[type].largeur / 2 - course.distance > 0 &&
        x - regles.OBSTACLES[type].largeur / 2 - course.distance < vitesse * sauteAvant,
    );
    if (devant && course.hauteur === 0) regles.appuyer(course);
    else if (course.elan < 0) regles.lacher(course);
    regles.avancer(course, PAS);
  }
  return course;
}

test('chaque parcours peut se finir sans se faire toucher', () => {
  for (let graine = 1; graine <= 300; graine += 1) {
    const { coups } = courir(graine, { sauteAvant: 0.26 });
    assert.equal(coups, 0, `le parcours ${graine} touche le robot ${coups} fois`);
  }
});

test('le bon moment pour sauter dure assez longtemps', () => {
  for (const sauteAvant of [0.2, 0.24, 0.28, 0.32]) {
    const ratees = Array.from({ length: 100 }, (_, i) => courir(i + 1, { sauteAvant })).filter(
      ({ coups }) => coups > 0,
    );
    assert.ok(ratees.length <= 5, `sauter ${sauteAvant} s avant rate ${ratees.length} parcours`);
  }
});

test('on perd si on ne saute jamais', () => {
  for (let graine = 1; graine <= 50; graine += 1) {
    const course = courir(graine, { sauteAvant: 0 });
    assert.equal(
      regles.compterLesEtoiles(course),
      0,
      `le parcours ${graine} se gagne sans rien faire`,
    );
  }
});

test('un bon coureur ramasse assez de pains pour la troisième étoile', () => {
  const pains = Array.from({ length: 100 }, (_, i) => courir(i + 1, { sauteAvant: 0.26 }).pains);
  assert.ok(Math.min(...pains) >= regles.PAINS_POUR_UNE_ETOILE, `minimum : ${Math.min(...pains)}`);
});
