import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalPageUrl, canonicalSitemapEntry } from '../src/lib/sitemap-policy.mjs';
const origin = 'https://www.promptandgo.ai';

test('canonical and sitemap use the URLs that end in HTTP 200 on Cloudflare Pages', () => {
  for (const path of ['/library', '/library/education', '/library/education/focus', '/packs', '/packs/starter', '/models', '/optimize']) {
    const entry = { url: origin + path, lastmod: '2026-11-28' };
    const expected = { ...entry, url: origin + path + '/' };
    assert.equal(canonicalPageUrl(entry.url), expected.url);
    assert.deepEqual(canonicalSitemapEntry(entry), expected);
    assert.deepEqual(canonicalSitemapEntry(expected), expected);
    assert.equal(entry.url, origin + path);
  }
});

test('does not change the home page, non-target routes, another site or query content', () => {
  for (const url of [origin + '/', origin + '/about/', origin + '/tips/example/', origin + '/account/saved', origin + '/libraryish', 'https://example.com/library']) {
    assert.equal(canonicalPageUrl(url), url);
  }
  assert.equal(canonicalPageUrl(origin + '/optimize?title=A%2FB#start'), origin + '/optimize/?title=A%2FB#start');
});
