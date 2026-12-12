// Proves the validator catches each class of error: copies the repo to a temp dir, injects one fault at a time,
// and expects the build to fail with the matching message. Run: npm run selftest
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cases = [
  { name: 'bare number in prose', file: 'content/02-economy.md', from: 'GDP grew {{f:econ.gdp_growth_2025}}', to: 'GDP grew 4.4%', expect: /bare number/ },
  { name: 'unknown fact', file: 'content/02-economy.md', from: '{{f:econ.gdp_growth_2025}}', to: '{{f:econ.nope}}', expect: /unknown fact/ },
  { name: 'derived value drift', file: 'data/facts.yaml', from: 'x: 7.884, calc', to: 'x: 9.9, calc', expect: /formula gives/ },
  { name: 'unknown source', file: 'data/facts.yaml', from: 's: [gma_gdp_2025]}', to: 's: [no_such_source]}', expect: /unknown source/ },
  { name: 'loaded word', file: 'content/02-economy.md', from: '## Growth', to: '## Growth\n\nA massive change.', expect: /loaded word/ },
  { name: 'stale live fact', args: ['--today=2027-03-01'], expect: /last reviewed/ },
  { name: 'broken internal link', file: 'content/02-economy.md', from: '## Growth', to: '## Growth\n\nSee [x]({{u:/nowhere}}).', expect: /broken internal link/ },
  { name: 'inline script in a page', file: 'content/02-economy.md', from: '## Growth', to: '## Growth\n\n<script>alert(1)</script>', expect: /inline <script>/ },
  { name: 'javascript: link', file: 'content/02-economy.md', from: '## Growth', to: '## Growth\n\n<a href="javascript:alert(1)">x</a>', expect: /javascript: link/ },
  { name: 'non-http news link', file: 'data/news.json', from: '"url": "https://', to: '"url": "javascript:', expect: /non-http link/ },
  { name: 'changed fact without correction', publishFirst: true, file: 'data/facts.yaml', from: 'v: "4.4%"', to: 'v: "4.5%"', expect: /without an entry/ },
];
let failed = 0;
for (const c of cases) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-selftest-'));
  fs.cpSync(ROOT, tmp, { recursive: true, filter: s => !/^(dist|\.git)(\/|$)/.test(path.relative(ROOT, s)) });
  fs.rmSync(path.join(tmp, 'data/.published-facts.json'), { force: true });
  const run = (extra = []) => spawnSync('node', ['scripts/build.mjs', '--today=2026-12-12', ...extra], { cwd: tmp, encoding: 'utf8' });
  if (c.publishFirst) { const r = run(['--publish']); if (r.status !== 0) { console.log(`✗ ${c.name}: clean publish build failed`); failed++; continue; } }
  if (c.file) { const p = path.join(tmp, c.file); const s = fs.readFileSync(p, 'utf8'); if (!s.includes(c.from)) { console.log(`✗ ${c.name}: fixture text not found`); failed++; continue; } fs.writeFileSync(p, s.replace(c.from, c.to)); }
  const r = run(c.args || []);
  const ok = r.status !== 0 && c.expect.test(r.stdout);
  console.log(`${ok ? '✓' : '✗'} ${c.name}`);
  if (!ok) { failed++; console.log((r.stdout + r.stderr).split('\n').slice(-8).join('\n')); }
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(failed ? `SELFTEST: ${failed} failed` : 'SELFTEST: all validator checks fire');
process.exit(failed ? 1 : 0);
