import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_SLIDES,
  HERO_TYPING_TIMING,
  splitTypedHeadlineWithAccent,
} from '../data/heroSlides';

test('HERO_SLIDES contains all 30 unique headline and description entries', () => {
  assert.equal(HERO_SLIDES.length, 30);
  assert.equal(HERO_SLIDES[0].headline, 'DRIVE HOME SOMETHING EXCEPTIONAL.');
  assert.equal(HERO_SLIDES[29].headline, "IT'S TIME TO FIND YOUR NEXT RIDE.");
  for (const slide of HERO_SLIDES) {
    assert.ok(slide.headline.trim().length > 0);
    assert.ok(slide.description.trim().length > 0);
  }
});

test('HERO_TYPING_TIMING conforms to specified ranges', () => {
  assert.ok(HERO_TYPING_TIMING.typingMs >= 45 && HERO_TYPING_TIMING.typingMs <= 65);
  assert.equal(HERO_TYPING_TIMING.headlinePauseMs, 700);
  assert.ok(HERO_TYPING_TIMING.descriptionRevealMs >= 350 && HERO_TYPING_TIMING.descriptionRevealMs <= 500);
  assert.ok(HERO_TYPING_TIMING.readingPauseMs >= 2500 && HERO_TYPING_TIMING.readingPauseMs <= 3000);
  assert.ok(HERO_TYPING_TIMING.deletingMs >= 25 && HERO_TYPING_TIMING.deletingMs <= 35);
  assert.equal(HERO_TYPING_TIMING.transitionMs, 300);
});

test('splitTypedHeadlineWithAccent splits partial and full typed strings cleanly', () => {
  const full = 'DRIVE HOME SOMETHING EXCEPTIONAL.';
  const partialBeforeAccent = splitTypedHeadlineWithAccent('DRIVE HOME ', full, 'EXCEPTIONAL.');
  assert.deepEqual(partialBeforeAccent, [{ text: 'DRIVE HOME ', accent: false }]);

  const partialInAccent = splitTypedHeadlineWithAccent('DRIVE HOME SOMETHING EXCE', full, 'EXCEPTIONAL.');
  assert.deepEqual(partialInAccent, [
    { text: 'DRIVE HOME SOMETHING ', accent: false },
    { text: 'EXCE', accent: true },
  ]);

  const complete = splitTypedHeadlineWithAccent(full, full, 'EXCEPTIONAL.');
  assert.deepEqual(complete, [
    { text: 'DRIVE HOME SOMETHING ', accent: false },
    { text: 'EXCEPTIONAL.', accent: true },
  ]);
});
