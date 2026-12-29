import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { legacyTarget } from '../worker.mjs';

test('retired collection and homepage URLs permanently redirect to current content', async () => {
  const mappings = [
    ['/home', '/'], ['/home/', '/'],
    ['/duas/dua-from-quran', '/quranic-duas.html'],
    ['/duas/dua-from-quran/', '/quranic-duas.html'],
    ['/duas/dua-from-quran/page-1', '/quranic-duas.html'],
    ['/duas/dua-from-quran/page-7/', '/quranic-duas.html'],
    ['/duas/dua-from-quran/page-12', '/quranic-duas.html'],
    ['/duas/all-dua-in-urdu', '/urdu-duas.html'],
    ['/duas/all-dua-in-urdu/', '/urdu-duas.html']
  ];
  for (const host of ['http://muslimduas.com', 'https://muslimduas.com', 'https://www.muslimduas.com']) {
    for (const [from, to] of mappings) {
      for (const method of ['GET', 'HEAD']) {
        const response = await worker.fetch(new Request(host + from + '?old=1', { method }));
        assert.equal(response.status, 301);
        assert.equal(response.headers.get('Location'), 'https://muslimduas.com' + to);
        assert.equal(await response.text(), '');
      }
    }
  }
});

test('unrelated addresses and write requests pass through without a blanket redirect', async t => {
  const urls = ['/homepage', '/home/another', '/duas/dua-from-quran-something',
    '/duas/dua-from-quran/page-0', '/duas/dua-from-quran/page-1-extra',
    '/duas/all-dua-in-urdu-extra', '/save-marriage-dua/', '/_/view/prefs',
    '/quranic-duas.html', '/urdu-duas.html', '/api/reflections/config'];
  const calls = [];
  t.mock.method(globalThis, 'fetch', async request => {
    calls.push(request);
    return new Response('Origin response', { status: 404 });
  });
  for (const path of urls) {
    const request = new Request('https://muslimduas.com' + path);
    assert.equal(legacyTarget(request.url), null);
    const response = await worker.fetch(request);
    assert.equal(response.status, 404);
    assert.equal(response.headers.get('Location'), null);
    assert.equal(calls.at(-1), request);
  }
  const post = new Request('https://muslimduas.com/home', { method: 'POST', body: 'unchanged' });
  assert.equal((await worker.fetch(post)).status, 404);
  assert.equal(calls.at(-1), post);
  assert.equal(legacyTarget('https://unrelated.example/home'), null);
});
