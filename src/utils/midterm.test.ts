import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MIDTERM_BRIEF_MARKDOWN,
  MIDTERM_DELIVERABLES,
  MIDTERM_DEMO_SCRIPT,
  MIDTERM_DOMAINS,
  MIDTERM_OWNERSHIP_PROOFS,
  MIDTERM_RED_FLAGS,
  MIDTERM_REQUIREMENTS,
  MIDTERM_RUBRIC,
  MIDTERM_SUBMISSION_README_TEMPLATE,
  MIDTERM_VIVA_QUESTIONS,
} from '../data/midterm';
import {
  calculateMidtermValueMetrics,
  calculateRubricScore,
  countMidtermChecklist,
  generateStudentMidtermSummary,
  normalizeMidtermState,
} from './midterm';

test('midterm rubric sums strictly to 100 points and content arrays are complete', () => {
  const total = MIDTERM_RUBRIC.reduce((sum, item) => sum + item.maxPoints, 0);
  assert.equal(total, 100);
  assert.equal(MIDTERM_DOMAINS.length, 3);
  assert.ok(MIDTERM_REQUIREMENTS.length >= 5);
  assert.ok(MIDTERM_OWNERSHIP_PROOFS.length >= 5);
  assert.ok(MIDTERM_DELIVERABLES.length >= 5);
  assert.ok(MIDTERM_DEMO_SCRIPT.length >= 4);
  assert.ok(MIDTERM_VIVA_QUESTIONS.length >= 5);
  assert.ok(MIDTERM_RED_FLAGS.length >= 4);
  assert.ok(MIDTERM_BRIEF_MARKDOWN.includes('100 điểm'));
  assert.ok(MIDTERM_SUBMISSION_README_TEMPLATE.includes('BENCHMARK_5CASES.md'));
});

test('calculateRubricScore computes exact earned points and grade bands', () => {
  const empty = calculateRubricScore({}, MIDTERM_RUBRIC);
  assert.equal(empty.earned, 0);
  assert.equal(empty.max, 100);
  assert.equal(empty.gradedCount, 0);
  assert.equal(empty.band, 'Chưa chấm đủ');

  const allPass = Object.fromEntries(MIDTERM_RUBRIC.map((r) => [r.id, 'pass' as const]));
  const passResult = calculateRubricScore(allPass, MIDTERM_RUBRIC);
  assert.equal(passResult.earned, 70);
  assert.equal(passResult.band, 'Khá / Tốt');

  const allExcellent = Object.fromEntries(MIDTERM_RUBRIC.map((r) => [r.id, 'excellent' as const]));
  const maxResult = calculateRubricScore(allExcellent, MIDTERM_RUBRIC);
  assert.equal(maxResult.earned, 100);
  assert.equal(maxResult.percent, 100);
  assert.equal(maxResult.band, 'Xuất sắc');
});

test('calculateMidtermValueMetrics computes ROI savings and handles invalid inputs safely', () => {
  const invalid = calculateMidtermValueMetrics('0', '10', '4', '2');
  assert.equal(invalid.valid, false);

  const good = calculateMidtermValueMetrics('45', '15', '4', '2');
  assert.equal(good.valid, true);
  assert.equal(good.savedPerRun, 30);
  assert.equal(good.savedPercent, 67);
  assert.equal(good.semesterHoursSaved, 15);
  assert.equal(good.passRatePercent, 80);
  assert.ok(good.verdict.includes('cao'));

  const negative = calculateMidtermValueMetrics('10', '20', '2', '1');
  assert.equal(negative.valid, true);
  assert.equal(negative.savedPerRun, -10);
  assert.equal(negative.savedPercent, -100);
});

test('normalizeMidtermState repairs malformed localStorage input safely', () => {
  const repaired = normalizeMidtermState({
    domain: 'invalid_domain',
    checklist: [true, 'yes', false],
    rubricScores: { problem_arch: 'excellent', fake_key: 'bad_tier' },
  });
  assert.equal(repaired.domain, 'study');
  assert.equal(countMidtermChecklist(repaired).done, 2);
  assert.equal(repaired.rubricScores.problem_arch, 'excellent');
  assert.equal(repaired.rubricScores.fake_key, undefined);
});

test('generateStudentMidtermSummary outputs structured markdown report', () => {
  const state = normalizeMidtermState({
    domain: 'work',
    projectTitle: 'Trợ lý tổng hợp họp nhóm',
    baselineMinutes: '40',
    agentMinutes: '12',
    passesOutOf5: '5',
    weeklyRuns: '2',
    checklist: [true, true, false, false, false, false],
    rubricScores: { problem_arch: 'excellent', value_proof: 'pass' },
  });
  const md = generateStudentMidtermSummary(
    state,
    { studentName: 'Nguyễn Minh An', personalTopic: '', primaryTool: 'Claude Free', baselineTimeMinutes: '' },
    MIDTERM_RUBRIC
  );
  assert.ok(md.includes('Nguyễn Minh An'));
  assert.ok(md.includes('Trợ lý tổng hợp họp nhóm'));
  assert.ok(md.includes('Công việc & Dự án nhóm'));
  assert.ok(md.includes('70%'));
  assert.ok(md.includes('2 / 6'));
});
