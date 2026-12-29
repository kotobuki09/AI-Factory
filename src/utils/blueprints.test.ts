import test from 'node:test';
import assert from 'node:assert/strict';
import { MAJOR_BLUEPRINTS } from '../data/blueprints';
import { recommendArchitecture } from './blueprints';

test('recommendArchitecture matches task profile without over-engineering', () => {
  assert.equal(recommendArchitecture('once', 'none', 'low').level, 'prompt');
  assert.equal(recommendArchitecture('weekly', 'none', 'low').level, 'skill');
  assert.equal(recommendArchitecture('sometimes', 'few_files', 'medium').level, 'rag');
  assert.equal(recommendArchitecture('weekly', 'multi_tools', 'high').level, 'agent');
  assert.equal(recommendArchitecture('weekly', 'few_files', 'high').level, 'agent');
});

test('all 6 major blueprints contain complete non-empty fields and guardrails', () => {
  assert.equal(MAJOR_BLUEPRINTS.length, 6);
  for (const bp of MAJOR_BLUEPRINTS) {
    assert.ok(bp.agentTitle.length > 10);
    assert.ok(bp.topicPreset.length > 5);
    assert.ok(bp.criticalGuardrail.length > 15);
    assert.equal(bp.metricsToTrack.length, 3);
    assert.ok(bp.folderTree.includes('/'));
    assert.ok(bp.markdownContent.includes('# BLUEPRINT'));
  }
});
