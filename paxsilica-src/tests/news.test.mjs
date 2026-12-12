import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
test('news fetcher parses, filters, flags and is idempotent', () => {
  const before = fs.readFileSync('data/news.json', 'utf8');
  try {
    const out = execFileSync('node', ['scripts/fetch-news.mjs', '--fixture=tests/fixtures/feed.xml'], { encoding: 'utf8' });
    assert.match(out, /1 new item\(s\), 1 flagged/);
    const n = JSON.parse(fs.readFileSync('data/news.json', 'utf8'));
    const it = n.items.find(i => i.url === 'https://example.com/a');
    assert.ok(it, 'fixture item stored');
    assert.equal(it.title, 'Palace eyes Pax Silica signing in December');
    assert.equal(it.outlet, 'Example Daily');
    assert.ok(!('summary' in it), 'no article text stored');
    assert.ok(!n.items.some(i => i.url === 'https://example.com/b'), 'off-topic item filtered');
    const again = execFileSync('node', ['scripts/fetch-news.mjs', '--fixture=tests/fixtures/feed.xml'], { encoding: 'utf8' });
    assert.match(again, /0 new item/);
  } finally { fs.writeFileSync('data/news.json', before); fs.rmSync('data/news-review.json', { force: true }); }
});
