// Fetches Pax Silica headlines into data/news.json. Headline, outlet, date and link only — no article text.
// Failure-safe: if every source fails, the existing file is kept and the script exits 0 with a warning.
// Writes data/news-review.json listing new items that mention live-fact keywords, for a human to review.
// Usage: node scripts/fetch-news.mjs [--fixture=path/to/feed.xml]
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cfg = yaml.load(fs.readFileSync(path.join(ROOT, 'data/news_sources.yaml'), 'utf8'));
const newsPath = path.join(ROOT, 'data/news.json');
const current = JSON.parse(fs.readFileSync(newsPath, 'utf8'));
const fixture = process.argv.find(a => a.startsWith('--fixture='))?.split('=')[1];

const decode = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'i')); return m ? decode(m[1]) : ''; };
export function parseRSS(xml, fallbackOutlet) {
  return [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].map(([it]) => {
    let title = tag(it, 'title'); let outlet = tag(it, 'source') || fallbackOutlet;
    if (title.endsWith(' - ' + outlet)) title = title.slice(0, -(' - ' + outlet).length);
    const pub = new Date(tag(it, 'pubDate') || tag(it, 'dc:date') || Date.now());
    return { title, outlet, published: isNaN(pub) ? new Date().toISOString() : pub.toISOString(), url: tag(it, 'link'), summary: tag(it, 'description').slice(0, 400) };
  }).map(i => ({ ...i, title: i.title.replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 300), outlet: i.outlet.replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 120) }))
    .filter(i => i.title && /^https?:\/\/[^\s"'<>]+$/i.test(i.url));
}

const excluded = new Set((cfg.exclude_outlets || []).map(o => o.toLowerCase()));
const q = new RegExp(cfg.query.replace(/\s+/g, '\\s+'), 'i');
let ok = 0; const fetched = [];
const feeds = fixture ? [{ name: 'fixture', xml: fs.readFileSync(fixture, 'utf8') }] : cfg.sources;
for (const s of feeds) {
  try {
    const xml = s.xml ?? await (await fetch(s.url, { headers: { 'user-agent': 'yobie.com/paxsilica news bot' }, signal: AbortSignal.timeout(20000) })).text();
    const items = parseRSS(xml, s.name).filter(i => (q.test(i.title) || q.test(i.summary)) && !excluded.has(i.outlet.toLowerCase()));
    fetched.push(...items); ok++;
  } catch (e) { console.warn(`news: ${s.name} failed: ${e.message}`); }
}
if (!ok) { console.warn('news: every source failed; keeping existing news.json'); process.exit(0); }

const norm = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const seen = new Set(current.items.flatMap(i => [i.url, norm(i.title)]));
const fresh = fetched.filter(i => !seen.has(i.url) && !seen.has(norm(i.title)) && (seen.add(i.url), seen.add(norm(i.title)), true));
const items = [...fresh.map(({ summary, ...rest }) => rest), ...current.items.filter(i => !excluded.has(String(i.outlet).toLowerCase()))].sort((a, b) => b.published.localeCompare(a.published)).slice(0, cfg.max_items);
const kw = new RegExp(`\\b(${cfg.live_fact_keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'i');
const review = fresh.filter(i => kw.test(i.title) || kw.test(i.summary)).map(i => ({ title: i.title, outlet: i.outlet, url: i.url, published: i.published }));
fs.writeFileSync(newsPath, JSON.stringify({ updated: new Date().toISOString(), items }, null, 1));
fs.writeFileSync(path.join(ROOT, 'data/news-review.json'), JSON.stringify(review, null, 1));
console.log(`news: ${ok}/${feeds.length} sources ok, ${fresh.length} new item(s), ${review.length} flagged for live-fact review`);
