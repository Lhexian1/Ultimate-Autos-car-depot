import test from 'node:test';
import assert from 'node:assert/strict';
import { GOOGLE_REVIEWS, sortGoogleReviews } from '../data/reviewsData';

test('GOOGLE_REVIEWS includes all 54 customer reviews without photo count suffixes', () => {
  assert.equal(GOOGLE_REVIEWS.length, 54);
  const fourStar = GOOGLE_REVIEWS.find((r) => r.author === 'Amuche Ozoude');
  assert.ok(fourStar);
  assert.equal(fourStar.rating, 4);
  for (const r of GOOGLE_REVIEWS) {
    assert.equal(/photo/i.test(r.reviewerMeta ?? ''), false, `Unexpected photo text in ${r.author}`);
  }
});

test('sortGoogleReviews sorts by Most relevant, Newest, Highest, and Lowest accurately', () => {
  const relevant = sortGoogleReviews(GOOGLE_REVIEWS, 'relevant');
  assert.equal(relevant[0].author, 'Michael Chimezie');

  const newest = sortGoogleReviews(GOOGLE_REVIEWS, 'newest');
  assert.equal(newest[0].author, 'Divine Favour');
  assert.equal(newest[1].author, 'Chidiebere Obi (MarshaII)');
  assert.equal(newest[2].author, 'Godspower Moses');

  const highest = sortGoogleReviews(GOOGLE_REVIEWS, 'highest');
  assert.equal(highest[0].rating, 5);
  assert.equal(highest[highest.length - 1].author, 'Amuche Ozoude');

  const lowest = sortGoogleReviews(GOOGLE_REVIEWS, 'lowest');
  assert.equal(lowest[0].author, 'Amuche Ozoude');
  assert.equal(lowest[0].rating, 4);
});
