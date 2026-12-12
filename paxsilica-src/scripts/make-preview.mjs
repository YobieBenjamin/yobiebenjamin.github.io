// Makes a relative-link copy of dist/ (preview/) that works from any folder or file host, without the base path.
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'dist'), OUT = path.join(ROOT, 'preview');
const BASE = '/paxsilica';
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true });
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(OUT).filter(f => f.endsWith('.html'))) {
  const depth = path.relative(OUT, path.dirname(f)).split(path.sep).filter(Boolean).length;
  const up = '../'.repeat(depth) || './';
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/(href|src|data-land)="\/paxsilica\/([^"#]*)(#[^"]*)?"/g, (_, a, p, h = '') => `${a}="${up}${p}${p === '' || p.endsWith('/') ? 'index.html' : ''}${h}"`);
  s = s.replace(/(href|src)="\/paxsilica"/g, `$1="${up}index.html"`);
  if (depth === 0) s = s.replace(/(<title>[^<]*<\/title>)/, '$1\n<meta name="claude:search" content="A fact-only reference website on the US-led Pax Silica initiative and the Philippines. Readers browse sourced pages on the economy, submarine cables, data centers, power and AI jobs, with evidence labels on every number, charts, maps and calculators. An encyclopedic explainer and research site.">');
  fs.writeFileSync(f, s);
}
console.log('preview/ ready:', walk(OUT).length, 'files');
