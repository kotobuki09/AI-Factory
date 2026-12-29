import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LAB_IDS } from '../data/curriculum';
import { LAB_DEEP_DIVES } from '../data/deep_dive';
import {
  countTierChecks,
  normalizeDeepDiveStore,
  scoreLabConceptQuiz,
} from './deep_dive';

test('all 13 labs have complete deep-dive knowledge, playbooks, 3-tier practice, and 2-question quizzes', () => {
  assert.equal(ALL_LAB_IDS.length, 13);
  for (const id of ALL_LAB_IDS) {
    const d = LAB_DEEP_DIVES[id];
    assert.ok(d, `Missing deep dive for ${id}`);
    assert.ok(d.mentalModelTitle.length > 10);
    assert.ok(d.ruleOfThumb.length > 10);
    assert.ok(d.vocabulary.length >= 3);
    assert.equal(d.failurePlaybook.length, 3);
    assert.equal(d.gradedPractice.length, 3);
    assert.equal(d.conceptQuiz.length, 2);
  }
});

test('normalizeDeepDiveStore clamps invalid quiz picks and counts completed tiers', () => {
  const normalized = normalizeDeepDiveStore({
    lab01: {
      tierChecks: [true, 0, 1],
      quizPicks: { l1q1: 1, l1q2: 99, bad: 'x' },
    },
  });
  assert.deepEqual(normalized.lab01.tierChecks, [true, false, true]);
  assert.deepEqual(normalized.lab01.quizPicks, { l1q1: 1 });
  assert.equal(countTierChecks(normalized.lab01), 2);
  assert.equal(countTierChecks(undefined), 0);
});

test('scoreLabConceptQuiz grades concept answers accurately', () => {
  const quiz = LAB_DEEP_DIVES.lab04.conceptQuiz;
  const perfect = scoreLabConceptQuiz(quiz, {
    [quiz[0].id]: quiz[0].correctIndex,
    [quiz[1].id]: quiz[1].correctIndex,
  });
  assert.deepEqual(perfect, { correct: 2, answered: 2, total: 2 });

  const oneWrong = scoreLabConceptQuiz(quiz, {
    [quiz[0].id]: (quiz[0].correctIndex + 1) % 3,
  });
  assert.deepEqual(oneWrong, { correct: 0, answered: 1, total: 2 });
});
