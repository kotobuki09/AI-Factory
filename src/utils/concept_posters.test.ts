import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LABS } from '../data/curriculum.ts';
import { LAB_CONCEPT_POSTERS, getLabConceptPoster } from '../data/concept_posters.ts';

test('all 13 labs have complete 30-second summaries and visual cheat sheet posters', () => {
  assert.equal(Object.keys(LAB_CONCEPT_POSTERS).length, 13);

  for (const lab of ALL_LABS) {
    const entry = getLabConceptPoster(lab.id);
    assert.ok(entry, `Missing concept poster for ${lab.id}`);
    assert.equal(entry.labId, lab.id);

    // 30-second summary completeness
    assert.ok(entry.summary30s.whatIsIt.length > 15, `${lab.id} whatIsIt too short`);
    assert.ok(entry.summary30s.whyNeedIt.length > 15, `${lab.id} whyNeedIt too short`);
    assert.ok(entry.summary30s.whatChanges.length > 15, `${lab.id} whatChanges too short`);
    assert.equal(entry.summary30s.coreTechTerms.length, 3, `${lab.id} must have 3 coreTechTerms`);

    // Poster completeness
    assert.ok(entry.poster.posterCode.includes('POSTER'), `${lab.id} missing posterCode`);
    assert.ok(entry.poster.headline.length > 10, `${lab.id} headline too short`);
    assert.ok(entry.poster.metaphor.length > 15, `${lab.id} metaphor too short`);
    assert.equal(entry.poster.diagramNodes.length, 4, `${lab.id} must have 4 diagramNodes`);
    assert.equal(entry.poster.conceptDeepDive.length, 3, `${lab.id} must have 3 conceptDeepDive cards`);
    assert.equal(entry.poster.useWhen.length, 2, `${lab.id} must have 2 useWhen items`);
    assert.equal(entry.poster.avoidWhen.length, 2, `${lab.id} must have 2 avoidWhen items`);
    assert.ok(entry.poster.goldenRule.length > 12, `${lab.id} goldenRule too short`);
    assert.ok(entry.poster.selfCheckQuestion.includes('?'), `${lab.id} selfCheckQuestion should be a question`);

    for (const card of entry.poster.conceptDeepDive) {
      assert.ok(card.techTerm.length > 2);
      assert.ok(card.plainMeaning.length > 15);
      assert.ok(card.contrastBefore.length > 8);
      assert.ok(card.contrastAfter.length > 8);
    }
  }
});
