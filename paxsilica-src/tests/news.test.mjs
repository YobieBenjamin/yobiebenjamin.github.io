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
    assert.equal(n.items[0].title, 'Palace eyes Pax Silica signing in December');
    assert.equal(n.items[0].outlet, 'Example Daily');
    assert.ok(!('summary' in n.items[0]), 'no article text stored');
    const again = execFileSync('node', ['scripts/fetch-news.mjs', '--fixture=tests/fixtures/feed.xml'], { encoding: 'utf8' });
    assert.match(again, /0 new item/);
  } finally { fs.writeFileSync('data/news.json', before); fs.rmSync('data/news-review.json', { force: true }); }
});
