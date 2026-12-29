import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOverallProgress,
  countConqueredBosses,
  countLabChecks,
  createEmptyLabState,
  createEmptyProfile,
  getLabStatus,
  interpolatePrompt,
  normalizeLabState,
  parseBackupPayload,
} from './storage';

test('countLabChecks and getLabStatus track completion states accurately', () => {
  const empty = createEmptyLabState();
  assert.equal(countLabChecks(empty), 0);
  assert.equal(getLabStatus(empty), 'not_started');

  const partial = { ...empty, checks: [true, false, true, false, false] as [boolean, boolean, boolean, boolean, boolean] };
  assert.equal(countLabChecks(partial), 2);
  assert.equal(getLabStatus(partial), 'in_progress');

  const done = { ...empty, checks: [true, true, true, true, true] as [boolean, boolean, true, true, true] };
  assert.equal(countLabChecks(done), 5);
  assert.equal(getLabStatus(done), 'completed');
});

test('calculateOverallProgress aggregates all 13 labs to /65 total', () => {
  const ids = Array.from({ length: 13 }, (_, i) => `lab${String(i + 1).padStart(2, '0')}`);
  const state = {
    lab01: { ...createEmptyLabState(), checks: [true, true, true, true, true] as [boolean, boolean, boolean, boolean, boolean] },
    lab02: { ...createEmptyLabState(), checks: [true, true, false, false, false] as [boolean, boolean, boolean, boolean, boolean] },
  };
  const result = calculateOverallProgress(ids, state);
  assert.equal(result.totalChecks, 65);
  assert.equal(result.completedChecks, 7);
  assert.equal(result.completedLabs, 1);
  assert.equal(result.percent, 11);
});

test('interpolatePrompt replaces {{topic}} with student topic or fallback', () => {
  assert.equal(
    interpolatePrompt('Ôn tập {{topic}} trong 7 ngày', 'Giải tích 2'),
    'Ôn tập Giải tích 2 trong 7 ngày'
  );
  assert.match(interpolatePrompt('Chủ đề: {{topic}}', '   '), /Kinh tế vi mô/);
});

test('parseBackupPayload validates lab IDs and normalizes malformed input', () => {
  const payload = JSON.stringify({
    version: 1,
    profile: { ...createEmptyProfile(), studentName: 'An', personalTopic: 'IELTS Reading' },
    labs: {
      lab01: { checks: [1, 0, 1], topic: 'IELTS', toolUsed: 'Claude Free', reflection: 'Rõ hơn nhiều' },
      lab99: { checks: [true, true, true, true, true] },
    },
  });
  const parsed = parseBackupPayload(payload, ['lab01', 'lab02']);
  assert.ok(parsed);
  assert.equal(parsed.profile.studentName, 'An');
  assert.deepEqual(parsed.labs.lab01.checks, [true, false, true, false, false]);
  assert.equal('lab99' in parsed.labs, false);

  assert.equal(parseBackupPayload('{broken json', ['lab01']), null);
  assert.deepEqual(normalizeLabState(null).checks, [false, false, false, false, false]);
  assert.equal(normalizeLabState({ bossStatus: 'invalid' }).bossStatus, 'none');
  assert.equal(normalizeLabState({ bossStatus: 'excellent' }).bossStatus, 'excellent');
});

test('countConqueredBosses counts only pass and excellent statuses', () => {
  const ids = ['lab01', 'lab02', 'lab03', 'lab04'];
  const state = {
    lab01: { ...createEmptyLabState(), bossStatus: 'pass' as const },
    lab02: { ...createEmptyLabState(), bossStatus: 'excellent' as const },
    lab03: { ...createEmptyLabState(), bossStatus: 'in_progress' as const },
    lab04: { ...createEmptyLabState(), bossStatus: 'none' as const },
  };
  assert.equal(countConqueredBosses(ids, state), 2);
});
