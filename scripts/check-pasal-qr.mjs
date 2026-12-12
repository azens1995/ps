import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// A 200 after following redirects could just be the portfolio homepage.
const site = new URL(process.argv[2] || 'https://eklak.dev');
const files = [
  ['/pasal-qr/privacy/', 'pasal-qr/privacy/index.html', 'text/html'],
  ['/app-ads.txt', 'app-ads.txt', 'text/plain'],
];

for (const [route, file, type] of files) {
  const url = new URL(route, site);
  try {
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
    const location = response.headers.get('location');
    assert.equal(
      response.status,
      200,
      `HTTP ${response.status}${location ? ' to ' + location : ''}`,
    );
    assert.equal(response.headers.get('content-type')?.split(';')[0], type, `Expected ${type}`);
    const expected = await readFile(new URL('../static/' + file, import.meta.url), 'utf8');
    assert.equal((await response.text()).trim(), expected.trim(), 'Content differs from ' + file);
    console.log(`OK ${url.href}`);
  } catch (error) {
    console.error(`FAILED ${url.href} — ${error.message}`);
    process.exitCode = 1;
  }
}
