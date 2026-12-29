import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBenchmarkROI,
  evaluateContextCleaning,
  evaluatePromptBuilder,
  PROMPT_PRESETS,
  scoreRouterQuiz,
} from './calculators';

test('evaluatePromptBuilder scales score from baseline to structured R-T-C-O across presets', () => {
  const baseline = evaluatePromptBuilder({
    role: false,
    task: false,
    context: false,
    negativeConstraint: false,
    outputTable: false,
  });
  const full = evaluatePromptBuilder(
    {
      role: true,
      task: true,
      context: true,
      negativeConstraint: true,
      outputTable: true,
    },
    PROMPT_PRESETS[1]
  );
  assert.equal(baseline.score, 15);
  assert.equal(full.score, 100);
  assert.equal(full.activeCount, 5);
  assert.match(full.promptText, /bài báo/);
});

test('evaluateContextCleaning boosts signal-to-noise and lowers stale risk', () => {
  const dirty = evaluateContextCleaning({
    stripFiller: false,
    groupHeadings: false,
    tagSourceDate: false,
    removeOutdated: false,
  });
  const clean = evaluateContextCleaning({
    stripFiller: true,
    groupHeadings: true,
    tagSourceDate: true,
    removeOutdated: true,
  });
  assert.equal(dirty.staleRisk, 'Cao');
  assert.equal(clean.staleRisk, 'Thấp');
  assert.ok(clean.signalPercent >= 95);
  assert.ok(clean.savedPercent >= 60);
});

test('scoreRouterQuiz grades mixed requests accurately', () => {
  const perfect = scoreRouterQuiz({
    q1: 'KB',
    q2: 'WEB',
    q3: 'SKILL',
    q4: 'CLARIFY',
    q5: 'WEB',
    q6: 'CLARIFY',
  });
  assert.equal(perfect.correct, 6);
  assert.equal(perfect.total, 6);

  const partial = scoreRouterQuiz({ q1: 'WEB', q2: 'WEB' });
  assert.equal(partial.correct, 1);
  assert.equal(partial.answered, 2);
});

test('calculateBenchmarkROI computes saved percent, first-pass yield, and 15-week semester hours', () => {
  const result = calculateBenchmarkROI(
    [
      { id: '1', name: 'Tóm tắt slide', manualMinutes: 40, agentMinutes: 10, readyPercent: 85, manualEdits: 1 },
      { id: '2', name: 'Lên lịch ôn thi', manualMinutes: 20, agentMinutes: 5, readyPercent: 90, manualEdits: 0 },
    ],
    2
  );
  assert.equal(result.totalManual, 60);
  assert.equal(result.totalAgent, 15);
  assert.equal(result.timeSavedPercent, 75);
  assert.equal(result.avgReadyPercent, 88);
  assert.equal(result.firstPassYieldPercent, 50);
  assert.equal(result.hoursSavedPerSemester, 11.3);
});
