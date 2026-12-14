import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMagneticOffset,
  computeNavScrollState,
  isNavGroupActive,
  parseSectionTarget,
  PRIMARY_NAV_ITEMS,
} from './navigation';

test('computeNavScrollState transitions from transparent to solid past threshold', () => {
  const topState = computeNavScrollState({
    scrollY: 10,
    prevScrollY: 0,
    docHeight: 3000,
    viewportHeight: 900,
    prevHidden: false,
    forceVisible: false,
  });

  assert.equal(topState.isScrolled, false);
  assert.equal(topState.isHidden, false);
  assert.ok(topState.scrollProgress < 0.01);

  const scrolledState = computeNavScrollState({
    scrollY: 80,
    prevScrollY: 20,
    docHeight: 3000,
    viewportHeight: 900,
    prevHidden: false,
    forceVisible: false,
  });

  assert.equal(scrolledState.isScrolled, true);
  assert.equal(scrolledState.isHidden, false);
  assert.equal(scrolledState.scrollDirection, 'down');
});

test('computeNavScrollState auto-hides on downward scroll past threshold and reveals on upward scroll', () => {
  const hiddenState = computeNavScrollState({
    scrollY: 420,
    prevScrollY: 360,
    docHeight: 3000,
    viewportHeight: 900,
    prevHidden: false,
    forceVisible: false,
  });
  assert.equal(hiddenState.isHidden, true);

  const revealedOnUp = computeNavScrollState({
    scrollY: 390,
    prevScrollY: 420,
    docHeight: 3000,
    viewportHeight: 900,
    prevHidden: true,
    forceVisible: false,
  });
  assert.equal(revealedOnUp.isHidden, false);
  assert.equal(revealedOnUp.scrollDirection, 'up');

  const forcedVisible = computeNavScrollState({
    scrollY: 500,
    prevScrollY: 420,
    docHeight: 3000,
    viewportHeight: 900,
    prevHidden: true,
    forceVisible: true,
  });
  assert.equal(forcedVisible.isHidden, false);
});

test('computeNavScrollState clamps scrollProgress cleanly between 0 and 1', () => {
  const bottom = computeNavScrollState({
    scrollY: 2500,
    prevScrollY: 2100,
    docHeight: 3000,
    viewportHeight: 900,
    prevHidden: false,
    forceVisible: false,
  });
  assert.equal(bottom.scrollProgress, 1);
});

test('calculateMagneticOffset centers at zero and clamps to maxPull', () => {
  const rect = { left: 100, top: 20, width: 120, height: 40 };

  assert.deepEqual(calculateMagneticOffset(160, 40, rect, 6, false), { x: 0, y: 0 });
  assert.deepEqual(calculateMagneticOffset(220, 60, rect, 6, false), { x: 6, y: 6 });
  assert.deepEqual(calculateMagneticOffset(10, 0, rect, 6, false), { x: -6, y: -6 });
  assert.deepEqual(calculateMagneticOffset(220, 60, rect, 6, true), { x: 0, y: 0 });
});

test('isNavGroupActive matches direct routes and nested category routes', () => {
  const inventoryItem = PRIMARY_NAV_ITEMS.find((i) => i.id === 'inventory')!;
  const preOwnedItem = PRIMARY_NAV_ITEMS.find((i) => i.id === 'pre-owned')!;
  const protectionItem = PRIMARY_NAV_ITEMS.find((i) => i.id === 'protection')!;
  const servicesItem = PRIMARY_NAV_ITEMS.find((i) => i.id === 'services')!;
  const aboutItem = PRIMARY_NAV_ITEMS.find((i) => i.id === 'about')!;

  assert.equal(inventoryItem.hasMegaMenu, true);
  assert.equal(isNavGroupActive('/suvs', inventoryItem), true);
  assert.equal(isNavGroupActive('/vehicles/lexus-rx350-fsport-2018', inventoryItem), true);
  assert.equal(isNavGroupActive('/foreign-used', preOwnedItem), true);
  assert.equal(isNavGroupActive('/faq', protectionItem), true);
  assert.equal(isNavGroupActive('/financing', servicesItem), true);
  assert.equal(isNavGroupActive('/reviews', aboutItem), true);
});

test('parseSectionTarget splits route path and section hash accurately', () => {
  assert.deepEqual(parseSectionTarget('/#featured-inventory'), {
    path: '/',
    sectionId: 'featured-inventory',
  });
  assert.deepEqual(parseSectionTarget('#quick-search'), {
    path: '/',
    sectionId: 'quick-search',
  });
  assert.deepEqual(parseSectionTarget('/vehicles'), {
    path: '/vehicles',
    sectionId: null,
  });
});
