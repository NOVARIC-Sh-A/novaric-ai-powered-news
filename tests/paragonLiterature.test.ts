import test from 'node:test';
import assert from 'node:assert/strict';
import { LAYER_B_DIMENSIONS } from '../data/paragonLayerBDimensions';
import { PARAGON_LITERATURE_WORKS } from '../data/paragonLiteratureData';

const CONSTRUCTS = ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08'] as const;

test('literature constructs stay aligned with Layer B B01–B08 names', () => {
  assert.deepEqual(
    LAYER_B_DIMENSIONS.map((dimension) => dimension.id),
    [...CONSTRUCTS]
  );
});

test('every construct has literature coverage and preserved existing citations', () => {
  for (const construct of CONSTRUCTS) {
    const works = PARAGON_LITERATURE_WORKS.filter((work) => work.constructs.includes(construct));
    assert.ok(works.length >= 8, `${construct} should have expanded coverage`);
    assert.ok(
      works.some((work) => work.existing),
      `${construct} should keep existing citations`
    );
  }
});

test('verified DOI records keep Crossref identifiers and titles', () => {
  const doiWorks = PARAGON_LITERATURE_WORKS.filter((work) => work.verification === 'crossref');
  assert.ok(doiWorks.length >= 100);
  for (const work of doiWorks) {
    assert.equal(work.verified, true);
    assert.match(work.doi ?? '', /^10\.\d{4,9}\/\S+$/i);
    assert.ok(work.title.length > 0);
    assert.ok(work.authors.length > 0);
  }
});

test('unresolved existing citations do not invent DOIs', () => {
  for (const work of PARAGON_LITERATURE_WORKS.filter((item) => item.verification === 'existing-unresolved')) {
    assert.equal(work.existing, true);
    assert.equal(work.doi, undefined);
  }
});
