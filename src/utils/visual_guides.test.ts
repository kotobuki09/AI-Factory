import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGENT_ARCHITECTURE_NODES,
  ALL_VISUAL_GUIDES,
  getLabVisualGuide,
} from '../data/visual_guides';

const EXPECTED_LAB_IDS = Array.from(
  { length: 13 },
  (_, i) => `lab${String(i + 1).padStart(2, '0')}`
);

test('all 13 labs are covered by AGENT_ARCHITECTURE_NODES without duplicates or gaps', () => {
  const mapped = AGENT_ARCHITECTURE_NODES.flatMap((n) => n.labIds).sort();
  assert.deepEqual(mapped, [...EXPECTED_LAB_IDS].sort());
});

test('every lab has a complete visual guide (4 execution steps, >=4 anatomy segments, 3+3 comic panels)', () => {
  assert.equal(ALL_VISUAL_GUIDES.length, 13);

  const validSlotIds = new Set(AGENT_ARCHITECTURE_NODES.map((n) => n.id));
  for (const id of EXPECTED_LAB_IDS) {
    const g = getLabVisualGuide(id);
    assert.ok(g, `Missing visual guide for ${id}`);
    assert.ok(
      validSlotIds.has(g.architectureSlotId),
      `${id} references unknown architectureSlotId: ${g.architectureSlotId}`
    );
    assert.ok(g.oneLineAnalogy.length > 10, `${id} needs analogy`);
    assert.equal(g.executionSteps.length, 4, `${id} needs 4 execution steps`);
    assert.ok(g.anatomySegments.length >= 4, `${id} needs at least 4 anatomy segments`);
    assert.equal(g.beforeStrip.panels.length, 3, `${id} needs 3 before panels`);
    assert.equal(g.afterStrip.panels.length, 3, `${id} needs 3 after panels`);
  }
});
