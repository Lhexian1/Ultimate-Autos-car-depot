import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildComparisonMatrix,
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
  filterVehicles,
  formatNaira,
  parseCsvLine,
  sortVehicles,
  vehiclesToCsv,
} from './inventory';
import { validateContactForm, validateVehicleForm, validateVehicleRequestForm } from './validation';
import { DEMO_VEHICLES } from '../data/seedData';

test('filterVehicles combines condition, bodyType, make, and priceRange accurately', () => {
  const suvs = filterVehicles(DEMO_VEHICLES, {
    condition: 'Foreign Used',
    bodyType: 'SUV',
  });
  assert.equal(suvs.length, 1);
  assert.equal(suvs[0].model, 'RX 350 F-Sport');

  const under15m = filterVehicles(DEMO_VEHICLES, {
    priceRange: 'under-15m',
  });
  assert.equal(under15m.length, 1);
  assert.equal(under15m[0].condition, 'Locally Used');

  const luxury = filterVehicles(DEMO_VEHICLES, {
    bodyType: 'Luxury',
  });
  assert.ok(luxury.every((v) => v.isLuxury || v.bodyType === 'Luxury'));

  const brandNew = filterVehicles(DEMO_VEHICLES, {
    condition: 'Brand New',
  });
  assert.ok(brandNew.length >= 4);

  for (const make of ['Lexus', 'BMW', 'Mercedes-Benz', 'Toyota', 'Acura']) {
    const brandCars = filterVehicles(DEMO_VEHICLES, { make });
    assert.ok(brandCars.length >= 1, `Expected inventory for ${make}`);
  }
});

test('sortVehicles orders by price ascending and descending', () => {
  const asc = sortVehicles(DEMO_VEHICLES, 'price-asc');
  const desc = sortVehicles(DEMO_VEHICLES, 'price-desc');
  assert.ok(asc[0].priceNgn <= asc[asc.length - 1].priceNgn);
  assert.ok(desc[0].priceNgn >= desc[desc.length - 1].priceNgn);
  assert.equal(asc[0].id, desc[desc.length - 1].id);
});

test('buildComparisonMatrix highlights differing attributes across vehicles', () => {
  const matrix = buildComparisonMatrix(DEMO_VEHICLES.slice(0, 2));
  const priceRow = matrix.find((r) => r.key === 'priceNgn');
  const fuelRow = matrix.find((r) => r.key === 'fuelType');
  assert.ok(priceRow);
  assert.equal(priceRow.hasDifference, true);
  assert.ok(fuelRow);
  assert.equal(fuelRow.hasDifference, true);
});

test('WhatsApp builder encodes vehicle title and listing reference', () => {
  const msg = buildVehicleWhatsAppMessage(DEMO_VEHICLES[0]);
  assert.ok(msg.includes('2018 Lexus RX 350 F-Sport'));
  assert.ok(msg.includes('UA-LAG-001'));
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/2348165695833?text='));
});

test('CSV export and parseCsvLine round-trip cleanly', () => {
  const csv = vehiclesToCsv(DEMO_VEHICLES.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  const headers = parseCsvLine(lines[0]);
  const row1 = parseCsvLine(lines[1]);
  assert.equal(headers[0], 'listingRef');
  assert.equal(row1[0], 'UA-LAG-001');
  assert.ok(formatNaira(44500000).includes('44,500,000'));
});

test('seed inventory contains zero demo labels or demo IDs', () => {
  for (const v of DEMO_VEHICLES) {
    assert.equal(v.isDemo, false);
    assert.equal(/demo/i.test(v.id), false);
    assert.equal(/demo/i.test(v.listingRef), false);
    assert.equal(/demo/i.test(v.description), false);
  }
});

test('form validators reject invalid or incomplete submissions', () => {
  const reqErrors = validateVehicleRequestForm({
    fullName: 'A',
    phone: '123',
    whatsapp: '',
    email: 'bad-email',
    preferredMake: '',
    preferredModel: '',
    condition: '',
    preferredYear: '',
    budgetRange: '',
    message: '',
    consent: false,
  });
  assert.ok(reqErrors.fullName);
  assert.ok(reqErrors.phone);
  assert.ok(reqErrors.email);
  assert.ok(reqErrors.preferredMake);
  assert.ok(reqErrors.consent);

  const contactErrors = validateContactForm({
    fullName: 'Chidi Obi',
    phone: '0816 569 5833',
    whatsapp: '',
    email: 'chidi@example.com',
    message: 'I would like to schedule a viewing for the Lexus RX 350.',
    consent: true,
  });
  assert.deepEqual(contactErrors, {});

  const vehicleErrors = validateVehicleForm({
    listingRef: 'INVALID REF WITH SPACES!',
    make: '',
    model: 'RX 350',
    year: 1900,
    condition: 'Foreign Used',
    bodyType: 'SUV',
    isLuxury: true,
    priceNgn: -10,
    mileageKm: 1000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    engineCapacity: '3.5L',
    exteriorColor: 'White',
    interiorColor: 'Black',
    description: 'Clean',
    images: [],
    status: 'Available',
    featured: true,
    isDemo: false,
  });
  assert.ok(vehicleErrors.listingRef);
  assert.ok(vehicleErrors.make);
  assert.ok(vehicleErrors.year);
  assert.ok(vehicleErrors.priceNgn);
  assert.ok(vehicleErrors.images);
});
