import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isStoreUrl, isExternalUrl, readLocation, sectionUrl, safeFilename } from '../src/lib/navigation.ts';

test('only the configured HTTPS origin is trusted', () => {
  assert.equal(isStoreUrl('https://www.pikipikimarket.com/sw/bikes'), true);
  for (const url of ['http://www.pikipikimarket.com', 'https://www.pikipikimarket.com.evil.test', 'https://evil.test', 'javascript:alert(1)', 'file:///etc/passwd']) assert.equal(isStoreUrl(url), false);
});
test('external links support contact actions but never executable schemes', () => {
  for (const url of ['https://wa.me/255764400400', 'tel:+255764400400', 'mailto:shop@example.com', 'whatsapp://send']) assert.equal(isExternalUrl(url), true);
  for (const url of ['javascript:alert(1)', 'file:///tmp/foo', 'data:text/html,hi', 'intent://bad']) assert.equal(isExternalUrl(url), false);
});
test('routes retain language while admin stays authenticated on the server', () => {
  assert.equal(sectionUrl('bikes', 'sw'), 'https://www.pikipikimarket.com/sw/bikes');
  assert.equal(sectionUrl('admin', 'sw'), 'https://www.pikipikimarket.com/admin');
  assert.deepEqual(readLocation('https://www.pikipikimarket.com/sw/bikes/boxer'), {section:'bikes',locale:'sw'});
  assert.deepEqual(readLocation('https://www.pikipikimarket.com/admin/login'), {section:'admin'});
  assert.equal(readLocation('https://evil.test/admin'), null);
});
test('export filenames cannot traverse local directories', () => {
  assert.equal(safeFilename('../../leads.xlsx'), 'leads.xlsx');
  assert.equal(safeFilename('C:\\data\\leads.csv'), 'leads.csv');
});
