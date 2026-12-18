import { test } from 'node:test';
import assert from 'node:assert/strict';
import app from '../worker/app.js';

test('serves HTML shell with security headers, SEO metadata, canvases, and valid inline script', async () => {
  const res = await app.fetch(new Request('https://wallet.example/'), {});
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'text/html;charset=utf-8');
  assert.equal(res.headers.get('cache-control'), 'no-store');
  assert.equal(res.headers.get('x-frame-options'), 'DENY');
  assert.equal(res.headers.get('referrer-policy'), 'no-referrer');
  assert.equal(res.headers.get('x-robots-tag'), 'noindex');

  const html = await res.text();
  assert.match(html, /<title>.*우리 부서 달란트.*<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+">/);
  assert.match(html, /<main id="app"/);
  assert.match(html, /<div id="modal-root"><\/div>/);
  assert.match(html, /<div id="toast" role="status"/);
  assert.match(html, /<canvas id="snow-canvas"/);
  assert.match(html, /<canvas id="fx-canvas"/);

  const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scriptMatches.length, 1, 'Expected exactly one inline script block without premature closing tags');

  const scriptBody = scriptMatches[0][1];
  assert.doesNotThrow(() => new Function(scriptBody), 'Inline client script must parse cleanly');
});

test('serves bundled Christmas WebP illustrations with valid headers and RIFF/WEBP bytes', async () => {
  const routes = [
    '/assets/xmas-coin.webp',
    '/assets/xmas-gift.webp',
    '/assets/xmas-trophy.webp'
  ];

  for (const path of routes) {
    const res = await app.fetch(new Request('https://wallet.example' + path), {});
    assert.equal(res.status, 200, `${path} should return 200`);
    assert.equal(res.headers.get('content-type'), 'image/webp');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');

    const buf = Buffer.from(await res.arrayBuffer());
    assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF', `${path} must start with RIFF`);
    assert.equal(buf.subarray(8, 12).toString('ascii'), 'WEBP', `${path} must contain WEBP signature`);
  }
});
