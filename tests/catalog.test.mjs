import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesPrice, isAvailable } from '../src/lib/catalog.ts';
import { sparePhotos } from '../src/lib/spare-photos.ts';
import { localizedPath, translate, isLocale } from '../src/lib/i18n.ts';

test('price bounds are inclusive and unknown prices are excluded only when filtering', () => {
  assert.equal(matchesPrice(100, '100', '100'), true);
  assert.equal(matchesPrice(99, '100', ''), false);
  assert.equal(matchesPrice(101, '', '100'), false);
  assert.equal(matchesPrice(0, '', ''), true);
  assert.equal(matchesPrice(0, '0', ''), false);
  assert.equal(matchesPrice(150, '200', '100'), false);
});
test('availability counts exclude preorders and sold motorcycles', () => {
  assert.equal(isAvailable('in_stock'), true);
  assert.equal(isAvailable('low_stock'), true);
  assert.equal(isAvailable('pre_order'), false);
  assert.equal(isAvailable('sold_out'), false);
});
test('legacy photos survive migration and gallery cover order is preserved', () => {
  const legacy = { image_url: '/old.jpg', storage_path: 'old.jpg' };
  assert.deepEqual(sparePhotos(legacy), [{ url: '/old.jpg', storage_path: 'old.jpg' }]);
  const photos = Array.from({length: 5}, (_, i) => ({url: `/${i}.jpg`, storage_path: `${i}.jpg`}));
  assert.deepEqual(sparePhotos({...legacy, photos}), photos);
  assert.deepEqual(sparePhotos({ image_url: null, storage_path: null }), []);
});
test('locale links retain queries and anchors without changing external or admin links', () => {
  assert.equal(localizedPath('sw', '/bikes?min=100#stock'), '/sw/bikes?min=100#stock');
  assert.equal(localizedPath('sw', '/#brands'), '/sw#brands');
  assert.equal(localizedPath('sw', '/'), '/sw');
  assert.equal(localizedPath('sw', '/en/bikes'), '/en/bikes');
  assert.equal(localizedPath('sw', '/admin'), '/admin');
  assert.equal(localizedPath('sw', 'https://example.com'), 'https://example.com');
  assert.equal(localizedPath('sw', '//example.com'), '//example.com');
  assert.equal(isLocale('fr'), false);
  assert.equal(translate('sw', 'Available motorcycles'), 'Pikipiki zilizopo');
  assert.equal(translate('en', 'Available motorcycles'), 'Available motorcycles');
});
