import test from 'node:test';
import assert from 'node:assert/strict';
import { MODEL_MATCH_QUESTIONS } from '../data/bonus_labs';
import {
  countBonusChecks,
  countCompletedBonusLabs,
  createEmptyBonusState,
  extractStructuredSampleTasks,
  normalizeBonusState,
  scoreModelMatchQuiz,
} from './bonus';

test('normalizeBonusState safely normalizes malformed input and counts progress', () => {
  assert.deepEqual(normalizeBonusState(null), createEmptyBonusState());
  const normalized = normalizeBonusState({
    labs: {
      'model-pick': { checks: [1, 1, 1] },
      'prompt-debug': { checks: [true] },
    },
    modelQuizBest: 10,
    frictionNotes: [{ id: '1', issue: 'Không rõ file nào', fix: 'Ghi rõ tên file' }],
  });
  assert.equal(normalized.modelQuizBest, 4);
  assert.deepEqual(countBonusChecks(normalized), { done: 4, total: 12 });
  assert.equal(countCompletedBonusLabs(normalized), 1);
  assert.equal(normalized.frictionNotes.length, 1);
});

test('scoreModelMatchQuiz grades tool recommendations accurately', () => {
  const perfect = scoreModelMatchQuiz(MODEL_MATCH_QUESTIONS, {
    m1: 'NotebookLM',
    m2: 'Gemini Free',
    m3: 'Claude Free',
    m4: 'ChatGPT Free',
  });
  assert.equal(perfect.correct, 4);
  assert.equal(perfect.total, 4);

  const partial = scoreModelMatchQuiz(MODEL_MATCH_QUESTIONS, {
    m1: 'ChatGPT Free',
    m2: 'Gemini Free',
  });
  assert.equal(partial.correct, 1);
  assert.equal(partial.answered, 2);
});

test('extractStructuredSampleTasks removes chatter and resolves latest deadline cleanly', () => {
  const dirty = extractStructuredSampleTasks({
    dropChatter: false,
    resolveLatestDeadline: false,
    flagMissingOwner: false,
  });
  assert.equal(dirty.length, 5);
  assert.match(dirty[0].deadline, /Thứ 5/);

  const clean = extractStructuredSampleTasks({
    dropChatter: true,
    resolveLatestDeadline: true,
    flagMissingOwner: true,
  });
  assert.equal(clean.length, 4);
  assert.match(clean[0].deadline, /Thứ 6/);
  assert.equal(clean[2].owner, 'CHƯA PHÂN CÔNG');
});
