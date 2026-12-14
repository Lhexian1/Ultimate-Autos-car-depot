import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDITORIAL_NEWS_ARTICLES,
  HERO_SLIDER_ITEMS,
  OWNERSHIP_HIGHLIGHTS,
  SHOWCASE_MODELS,
  SHOWROOM_LOCATIONS,
  filterMegaMenuModels,
  filterShowcaseModels,
} from './showcaseCatalog';

test('filterMegaMenuModels filters cleanly by luxury brand tab and body style pill', () => {
  const allSuvs = filterMegaMenuModels(SHOWCASE_MODELS, 'All Brands', 'SUV');
  assert.ok(allSuvs.length >= 4);
  assert.ok(allSuvs.every((m) => m.bodyStyle === 'SUV'));

  const lexusAll = filterMegaMenuModels(SHOWCASE_MODELS, 'Lexus', 'All');
  assert.ok(lexusAll.length >= 2);
  assert.ok(lexusAll.every((m) => m.brand === 'Lexus'));

  const benzSedans = filterMegaMenuModels(SHOWCASE_MODELS, 'Mercedes-Benz', 'Sedan');
  assert.ok(benzSedans.length >= 1);
  assert.ok(benzSedans.every((m) => m.brand === 'Mercedes-Benz' && m.bodyStyle === 'Sedan'));

  const bmwSuvs = filterMegaMenuModels(SHOWCASE_MODELS, 'BMW', 'SUV');
  assert.ok(bmwSuvs.length >= 1);
  assert.ok(bmwSuvs.every((m) => m.brand === 'BMW' && m.bodyStyle === 'SUV'));

  const acuraAll = filterMegaMenuModels(SHOWCASE_MODELS, 'Acura', 'All');
  assert.ok(acuraAll.length >= 2);
  assert.ok(acuraAll.every((m) => m.brand === 'Acura'));
});

test('filterShowcaseModels filters dynamically by brand and category without reload', () => {
  const toyotaAll = filterShowcaseModels(SHOWCASE_MODELS, 'Toyota', 'All');
  assert.ok(toyotaAll.length >= 2);
  assert.ok(toyotaAll.every((m) => m.brand === 'Toyota'));

  const allPickups = filterShowcaseModels(SHOWCASE_MODELS, 'All Brands', 'Pickup');
  assert.ok(allPickups.length >= 1);
  assert.ok(allPickups.every((m) => m.showcaseCategories.includes('Pickup')));

  const luxuryModels = filterShowcaseModels(SHOWCASE_MODELS, 'All Brands', 'Luxury');
  assert.ok(luxuryModels.length >= 5);
  assert.ok(luxuryModels.every((m) => m.showcaseCategories.includes('Luxury')));
});

test('hero slider, highlights, news bento, and showroom carousel contain standalone multi-brand entries', () => {
  assert.ok(HERO_SLIDER_ITEMS.length >= 3);
  assert.equal(EDITORIAL_NEWS_ARTICLES.length, 3);
  assert.equal(EDITORIAL_NEWS_ARTICLES.filter((a) => a.featured).length, 1);
  assert.ok(SHOWROOM_LOCATIONS.length >= 2);
  assert.ok(SHOWROOM_LOCATIONS.every((loc) => loc.hours.includes('Sunday: Closed')));
  assert.ok(
    OWNERSHIP_HIGHLIGHTS.some((h) => h.title.includes('150-Point')) &&
      OWNERSHIP_HIGHLIGHTS.some((h) => h.title.includes('Nationwide Vehicle Delivery'))
  );

  const combinedText = JSON.stringify({
    SHOWCASE_MODELS,
    HERO_SLIDER_ITEMS,
    OWNERSHIP_HIGHLIGHTS,
    EDITORIAL_NEWS_ARTICLES,
    SHOWROOM_LOCATIONS,
  }).toLowerCase();
  assert.equal(combinedText.includes('chery'), false);
  assert.equal(combinedText.includes('tiggo'), false);
  assert.equal(combinedText.includes('berger'), false);
  assert.equal(combinedText.includes('rated 5.0'), false);
  assert.equal(combinedText.includes('demo'), false);
});
