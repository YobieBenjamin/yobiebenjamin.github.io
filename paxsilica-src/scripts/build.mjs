// Pax Silica and the Philippines — static site builder + validator.
// Usage: node scripts/build.mjs [--today=YYYY-MM-DD]
// Prints "PROBLEMS: none" or a numbered list, and exits non-zero on failure.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import * as yaml from 'js-yaml';
import MarkdownIt from 'markdown-it';
import { renderChart } from './lib/charts.mjs';
import { renderMap } from './lib/maps.mjs';
import { renderCalc } from './lib/calcui.mjs';
import { layout, TIER, icon } from './lib/layout.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const BASE = (process.env.BASE_PATH ?? cfg.base).replace(/\/$/, '');
if (process.env.SITE_ORIGIN) cfg.origin = process.env.SITE_ORIGIN;
const OUT = path.join(ROOT, 'dist');
const argToday = process.argv.filter(a => a.startsWith('--today=')).pop();
const TODAY = new Date((argToday ? argToday.split('=')[1] : cfg.today || new Date().toISOString().slice(0, 10)) + 'T00:00:00Z');

const problems = [];   // failures
const warnings = [];
const fail = m => problems.push(m);
const warn = m => warnings.push(m);

const load = f => yaml.load(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'), { schema: yaml.CORE_SCHEMA });
const sources = load('sources.yaml');
const factsRaw = load('facts.yaml');
const meta = factsRaw._meta || {}; delete factsRaw._meta;
const facts = factsRaw;
const charts = load('charts.yaml');
const maps = load('maps.yaml');
const claims = load('claims.yaml');
const timeline = load('timeline.yaml');
const images = load('images.yaml') || {};
const corrections = load('corrections.yaml') || [];
const glossary = load('glossary.yaml');
const news = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'news.json'), 'utf8'));
const newsSources = load('news_sources.yaml');

// ---------- 1. schema check ----------
const TIERS = Object.keys(TIER);
for (const [k, s] of Object.entries(sources)) {
  for (const f of ['pub', 'title', 'url', 'date', 'acc']) if (!s[f]) fail(`source ${k}: missing ${f}`);
  if (s.exact === false) warn(`source ${k}: exact article URL not yet recorded (links to publisher home)`);
}
for (const [id, f] of Object.entries(facts)) {
  if (!f || typeof f !== 'object') { fail(`fact ${id}: not an object`); continue; }
  if (!f.v && f.v !== 0) fail(`fact ${id}: missing display value`);
  if (!TIERS.includes(f.t)) fail(`fact ${id}: bad tier ${f.t}`);
  if (!f.d) fail(`fact ${id}: missing as-of date`);
  if (!Array.isArray(f.s) || !f.s.length) fail(`fact ${id}: no sources`);
  else for (const s of f.s) if (!sources[s]) fail(`fact ${id}: unknown source ${s}`);
  if (f.t === 'D' && !(f.pos?.length >= 2) && !f.s?.length) fail(`fact ${id}: disputed without positions`);
}

// ---------- 2. recompute derived ----------
const F = id => { const f = facts[id]; if (!f || typeof f.x !== 'number') throw new Error(`no numeric x for ${id}`); return f.x; };
for (const [id, f] of Object.entries(facts)) {
  if (!f.calc) { if (f.t === 'X' && f.x !== undefined && !f.n) warn(`fact ${id}: derived without formula note`); continue; }
  try {
    const val = Function('F', `return (${f.calc});`)(F);
    if (typeof f.x !== 'number') { fail(`fact ${id}: calc present but no stored x`); continue; }
    const rel = Math.abs(val - f.x) / Math.max(Math.abs(f.x), 1e-9);
    if (rel > 0.01) fail(`fact ${id}: stored ${f.x} but formula gives ${val.toFixed(4)}`);
  } catch (e) { fail(`fact ${id}: formula error ${e.message}`); }
}

// ---------- 5. staleness ----------
const daysBetween = (a, b) => Math.floor((b - a) / 86400000);
for (const [id, f] of Object.entries(facts)) {
  if (!f.live) continue;
  const rev = new Date((f.reviewed || meta.reviewed) + 'T00:00:00Z');
  const age = daysBetween(rev, TODAY);
  if (age > 60) fail(`live fact ${id}: last reviewed ${age} days ago (limit 60)`);
  else if (age > 30) warn(`live fact ${id}: last reviewed ${age} days ago — review due`);
}

// ---------- 11. change log ----------
const snapPath = path.join(ROOT, 'data', '.published-facts.json');
const snap = fs.existsSync(snapPath) ? JSON.parse(fs.readFileSync(snapPath, 'utf8')) : null;
if (snap) {
  for (const [id, f] of Object.entries(facts)) {
    if (snap[id] !== undefined && snap[id] !== String(f.v)) {
      if (!corrections.some(c => c.fact === id && String(c.new) === String(f.v))) fail(`fact ${id} changed ("${snap[id]}" → "${f.v}") without an entry in data/corrections.yaml`);
    }
  }
}

// ---------- rendering helpers ----------
const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = p => `${BASE}${p === '/' ? '/' : /\.\w+$/.test(p) ? p : p.replace(/\/?$/, '/')}`;
const fmtDate = d => { const x = new Date(d + (String(d).length === 10 ? 'T00:00:00Z' : '')); return x.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); };
const usedFacts = new Set();

function factHTML(id, ctx) {
  const f = facts[id];
  if (!f) { fail(`${ctx.slug}: unknown fact {{f:${id}}}`); return `<mark>MISSING ${esc(id)}</mark>`; }
  usedFacts.add(id);
  let n = ctx.fn.indexOf(id); if (n < 0) { ctx.fn.push(id); n = ctx.fn.length - 1; }
  const t = TIER[f.t];
  return `<span class="fact" data-tier="${f.t}"><span class="fv">${esc(f.v)}</span><a class="tb tb-${f.t}" href="#fn-${n + 1}" title="${t.label}: see note ${n + 1}" aria-label="${t.label}, note ${n + 1}">${t.short}<sup>${n + 1}</sup></a></span>`;
}
function footnotesHTML(ctx) {
  if (!ctx.fn.length) return '';
  const items = ctx.fn.map((id, i) => {
    const f = facts[id]; const t = TIER[f.t];
    const srcs = f.s.filter(k => sources[k]).map(k => { const s = sources[k]; return `<a href="${esc(s.url)}" rel="noopener">${esc(s.pub)}, “${esc(s.title)}”</a> (${fmtDate(s.date)}${s.exact === false ? '; exact article link not yet recorded' : ''})`; }).join('; ');
    const pos = f.pos ? `<ul class="pos">${f.pos.map(p => `<li><b>${esc(p.who)}:</b> ${esc(p.v)}</li>`).join('')}</ul>` : '';
    const calc = f.t === 'X' ? `<div class="calcnote">Derived by this site${f.calc ? `: <code>${esc(f.calc)}</code>` : ''}.</div>` : '';
    return `<li id="fn-${i + 1}"><span class="tb tb-${f.t}">${t.label}</span> <b>${esc(f.v)}</b> — as of ${fmtDate(f.d)}${f.live ? ' <span class="live">live fact, reviewed ' + fmtDate(f.reviewed || meta.reviewed) + '</span>' : ''}. ${f.n ? esc(f.n) + ' ' : ''}${calc}${pos}<div class="src">Source: ${srcs}</div></li>`;
  }).join('');
  return `<section class="notes" aria-labelledby="notes-h"><h2 id="notes-h">Notes and sources</h2><ol>${items}</ol></section>`;
}

// ---------- 3. bare-number lint ----------
const ALLOW = [
  /\b(19|20)\d{2}s?\b/g,                  // years and decades
  /\b(RA|EO|DC|Res\.?|S\.|WP\/)\s?\d[\d\-\/.]*/g, // laws, papers
  /\bM\d(\.\d)?\b/g,                      // magnitudes
  /\bQ[1-4]\b/g, /\b[A-Z]{2,}[\- ]?\d+\b/g, // product/system names e.g. SEA-H2X, BWRX-300, PE6000, CF6-80C2, GEA-5
  /\bCO2\b/g, /\b1 GW\b/g, /\b24\/7\b/g, /\b45Q\b/g, /\b230 kV\b/g, /\bWorld War \d\b/g, /\b\d+(st|nd|rd|th)\b/g, /\b\d+[a-c]\b/g, /\bGB200\b/g, /\b2\.5D\b|\b3D\b/g,
];
function lintNumbers(text, slug) {
  let t = text
    .replace(/\{\{[^}]+\}\}/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#+ .*$/gm, ' ')
    .replace(/^\s*\d+\.\s/gm, ' ')
    .replace(/`[^`]*`/g, ' ');
  for (const r of ALLOW) t = t.replace(r, ' ');
  const hits = t.match(/(?<![A-Za-z])[\d][\d,.]*%?/g);
  if (hits) fail(`${slug}: bare number(s) in prose — use {{f:...}}: ${[...new Set(hits)].slice(0, 8).join(', ')}`);
}

// ---------- 10. neutral-language lint ----------
const LOADED = cfg.loadedWords;
function lintWords(text, slug) {
  const prose = text.replace(/“[^”]*”|"[^"]*"/g, ' ');
  for (const w of LOADED) if (new RegExp(`\\b${w}\\b`, 'i').test(prose)) fail(`${slug}: loaded word "${w}" in site prose`);
}

// ---------- pages ----------
const pageDir = path.join(ROOT, 'content');
const pages = fs.readdirSync(pageDir).filter(f => f.endsWith('.md')).map(f => {
  const raw = fs.readFileSync(path.join(pageDir, f), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { fail(`${f}: missing front matter`); return null; }
  const fm = yaml.load(m[1], { schema: yaml.CORE_SCHEMA });
  for (const k of ['title', 'slug', 'summary', 'asof', 'order']) if (fm[k] === undefined) fail(`${f}: front matter missing ${k}`);
  return { file: f, ...fm, body: m[2] };
}).filter(Boolean).sort((a, b) => a.order - b.order);

const nav = pages.filter(p => !p.hidden).map(p => ({ title: p.nav || p.title, slug: p.slug, group: p.group || 'Main' }));

function expand(body, ctx) {
  // number notes in reading order: pre-register facts as they appear (inline tokens and chart series)
  for (const m of body.matchAll(/\{\{(f|chart):([\w.-]+)\}\}/g)) {
    const ids = m[1] === 'f' ? [m[2]] : (charts[m[2]]?.series || []).map(s => s.f);
    for (const id of ids) if (facts[id] && !ctx.fn.includes(id)) ctx.fn.push(id);
  }
  // block directives first (own line)
  body = body.replace(/^\{\{chart:([\w.-]+)\}\}$/gm, (_, id) => {
    const c = charts[id]; if (!c) { fail(`${ctx.slug}: unknown chart ${id}`); return ''; }
    for (const s of c.series) { if (!facts[s.f]) fail(`chart ${id}: unknown fact ${s.f}`); else if (typeof facts[s.f].x !== 'number') fail(`chart ${id}: fact ${s.f} has no numeric x`); else usedFacts.add(s.f); }
    return renderChart(id, c, facts, n => { const fid = c.series[n].f; let i = ctx.fn.indexOf(fid); if (i < 0) { ctx.fn.push(fid); i = ctx.fn.length - 1; } return i + 1; });
  });
  body = body.replace(/^\{\{map:([\w.-]+)\}\}$/gm, (_, id) => {
    const m = maps[id]; if (!m) { fail(`${ctx.slug}: unknown map ${id}`); return ''; }
    ctx.needsMap = true;
    return renderMap(id, m, ROOT, fail);
  });
  body = body.replace(/^\{\{calc:([\w.-]+)\}\}$/gm, (_, id) => { ctx.needsCalc = true; return renderCalc(id, facts, usedFacts, fail, ctx); });
  body = body.replace(/^\{\{box:(steelman|change|caveat)\}\}\n([\s\S]*?)\n\{\{\/box\}\}$/gm, (_, kind, inner) => {
    const titles = { steelman: 'Strongest case on the other side', change: 'What would change this', caveat: 'Caveats' };
    return `<aside class="box box-${kind}"><h3>${titles[kind]}</h3>\n\n${inner}\n\n</aside>`;
  });
  body = body.replace(/^\{\{(claims|timeline|news|sourcesall|glossary|corrections|calcindex|mapindex|newsfull|status|cards)\}\}$/gm, (_, k) => special(k, ctx));
  // internal links
  body = body.replace(/\{\{u:([^}]+)\}\}/g, (_, p) => url(p));
  // inline facts
  body = body.replace(/\{\{f:([\w.-]+)\}\}/g, (_, id) => factHTML(id, ctx));
  return body;
}

function special(k, ctx) {
  if (k === 'claims') {
    const rows = claims.map(c => `<tr><td>${esc(c.claim)}</td><td>${esc(c.who)}</td><td>${esc(c.date)}</td><td><span class="ruling r-${c.ruling.replace(/\s+/g, '-').toLowerCase()}">${esc(c.ruling)}</span></td><td>${c.facts.map(id => factHTML(id, ctx)).join('; ')}</td></tr>`).join('');
    return `<div class="tablewrap"><table class="sortable"><thead><tr><th>Claim</th><th>Who said it</th><th>When</th><th>Ruling</th><th>Evidence</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  if (k === 'timeline') {
    const actors = [...new Set(timeline.map(e => e.actor))];
    const filt = `<div class="filters" role="group" aria-label="Filter by actor"><button class="on" data-actor="all">All</button>${actors.map(a => `<button data-actor="${esc(a)}">${esc(a)}</button>`).join('')}</div>`;
    const items = [...timeline].sort((a, b) => String(b.date).localeCompare(String(a.date))).map(e => {
      for (const s of e.s) if (!sources[s]) fail(`timeline: unknown source ${s}`);
      return `<li data-actor="${esc(e.actor)}"><time>${fmtDate(e.date)}</time><span class="actor">${esc(e.actor)}</span><p>${esc(e.event)} <span class="tsrc">${e.s.map(s => `<a href="${esc(sources[s].url)}">${esc(sources[s].pub)}</a>`).join(', ')}</span></p></li>`;
    }).join('');
    return `${filt}<ol class="timeline">${items}</ol>`;
  }
  if (k === 'news' || k === 'newsfull') {
    for (const n of news.items) if (!/^https?:\/\//i.test(n.url)) fail(`news: non-http link refused: ${n.url}`);
    const list = [...news.items].sort((a, b) => b.published.localeCompare(a.published)).slice(0, k === 'news' ? 5 : 200);
    const items = list.map(n => `<li><a href="${esc(n.url)}" rel="noopener">${esc(n.title)}</a><span class="nmeta">${esc(n.outlet)} · ${fmtDate(n.published.slice(0, 10))}</span></li>`).join('');
    return `<div class="newsbox"><p class="newsnote">Headlines from other publishers, collected automatically. This site has not verified them. Fact pages change only after review. Last updated ${fmtDate(news.updated.slice(0, 10))}.</p><ul class="news">${items}</ul>${k === 'news' ? `<p><a href="${url('/news')}">All headlines →</a></p>` : `<details><summary>Sources the feed checks</summary><ul>${newsSources.sources.map(s => `<li>${esc(s.name)}</li>`).join('')}</ul></details>`}</div>`;
  }
  if (k === 'sourcesall') {
    const bySrc = {};
    for (const [id, f] of Object.entries(facts)) for (const s of f.s) (bySrc[s] ||= []).push(id);
    const keys = Object.keys(sources).sort((a, b) => sources[a].pub.localeCompare(sources[b].pub));
    return `<p>${keys.length} sources. Each entry shows the publisher, title, publication date, the date it was opened for this site, and how many facts rely on it.</p><ol class="srclist">${keys.map(k => { const s = sources[k]; return `<li id="src-${k}"><a href="${esc(s.url)}" rel="noopener">${esc(s.pub)} — “${esc(s.title)}”</a> <span class="nmeta">published ${fmtDate(s.date)} · opened ${fmtDate(s.acc)} · cited by ${(bySrc[k] || []).length} facts${s.exact === false ? ' · exact article link not yet recorded' : ''}</span></li>`; }).join('')}</ol>`;
  }
  if (k === 'glossary') return `<dl class="glossary">${Object.entries(glossary).sort((a, b) => a[0].localeCompare(b[0])).map(([t, d]) => `<dt id="g-${t.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>`;
  if (k === 'corrections') return corrections.length ? `<div class="tablewrap"><table><thead><tr><th>Date</th><th>Fact</th><th>Old</th><th>New</th><th>Reason</th></tr></thead><tbody>${corrections.map(c => `<tr><td>${esc(c.date)}</td><td>${esc(c.fact)}</td><td>${esc(c.old)}</td><td>${esc(c.new)}</td><td>${esc(c.reason)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="empty">No published fact has been changed since launch.</p>`;
  if (k === 'calcindex') return `<ul class="cards">${['footprint', 'firm', 'water', 'sites', 'jobs'].map(c => `<li><a href="${url('/calculators/' + c)}">${esc(cfg.calcTitles[c])}</a></li>`).join('')}</ul>`;
  if (k === 'mapindex') return `<ul class="cards">${Object.entries(maps).map(([id, m]) => `<li><a href="${url(m.page)}#map-${id}">${esc(m.title)}</a><span class="nmeta">${m.layers.length} layer(s) · on ${esc(m.page)}</span></li>`).join('')}</ul>`;
  if (k === 'status') {
    const ids = ['status.framework', 'status.signatories', 'status.groundbreakings', 'status.bcda_desc'];
    const labels = ['US–Philippines zone framework', 'Pax Silica signatories', 'Groundbreakings under Pax Silica', 'BCDA\'s current description of the site'];
    return `<div class="status" role="region" aria-label="Status"><h2>Status</h2><dl>${ids.map((id, i) => `<dt>${labels[i]}</dt><dd>${factHTML(id, ctx)}</dd>`).join('')}</dl><p class="nmeta">Live facts are re-checked at least every 30 days. Last review ${fmtDate(meta.reviewed)}.</p></div>`;
  }
  if (k === 'cards') {
    const cards = pages.filter(p => p.card).map(p => `<li><a href="${url(p.slug)}">${icon(p.group, 'ci2')}<span class="ct">${esc(p.nav || p.title)}</span><span class="cs">${esc(p.card)}</span></a></li>`).join('');
    return `<ul class="cards big">${cards}</ul>`;
  }
  return '';
}

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const builtLinks = [];
for (const p of pages) {
  const ctx = { slug: p.slug, fn: [], needsMap: false, needsCalc: false };
  lintNumbers(p.body, p.file);
  lintNumbers(p.summary, p.file + ' (summary)');
  lintWords(p.summary, p.file + ' (summary)');
  lintWords(p.body, p.file);
  const keyHTML = (p.key || []).length ? `<dl class="keys">${p.key.map(k => `<div class="kf${String(facts[k.f]?.v ?? '').length > 16 ? ' long' : ''}"><dt>${esc(k.l)}</dt><dd>${factHTML(k.f, ctx)}</dd></div>`).join('')}</dl>` : '';
  const summary = p.summary.replace(/\{\{f:([\w.-]+)\}\}/g, (_, id) => factHTML(id, ctx));
  let hero = '';
  if (p.slug === '/') {
    const st = [['status.framework', 'US–Philippine zone framework'], ['status.ph_order', 'Philippines in the signing order'], ['status.groundbreakings', 'Groundbreakings under Pax Silica'], ['cab.inservice', 'International cable systems in service']];
    hero = `<header class="hero"><div class="wrap heroin"><div class="herotext"><p class="kicker">A fact-only reference · as of ${fmtDate(p.asof)}</p><h1>Pax Silica and the Philippines</h1><p class="summary">${summary}</p><dl class="keys hk">${st.map(([f, l]) => `<div class="kf"><dt>${esc(l)}</dt><dd>${factHTML(f, ctx)}</dd></div>`).join('')}</dl></div><figure class="herofig">${fs.readFileSync(path.join(ROOT, 'assets/hero-map.svg'), 'utf8')}<figcaption>Red dots: international cable landing areas. Lines show direction only. Coastlines: Natural Earth.</figcaption></figure></div></header>`;
  }
  const expanded = expand(p.body, ctx);
  let html = md.render(expanded);
  html = html.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="tablewrap"><table>$1</table></div>');
  const toc = [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((m, i) => ({ id: 's' + (i + 1), text: m[1].replace(/<[^>]+>/g, '') }));
  let i = 0; html = html.replace(/<h2>/g, () => `<h2 id="s${++i}">`);
  html += footnotesHTML(ctx);
  const idx = pages.indexOf(p);
  const page = layout({ cfg, BASE, url, page: p, summary, html, toc, nav, keyHTML, hero, prev: pages[idx - 1], next: pages[idx + 1], needsMap: ctx.needsMap, needsCalc: ctx.needsCalc, fmtDate, esc });
  if (/<img\b/.test(page)) for (const m of page.matchAll(/<img[^>]*src="([^"]+)"/g)) { const reg = Object.values(images).find(im => m[1].endsWith(im.file)); if (!reg || !reg.license_confirmed) fail(`${p.slug}: image ${m[1]} lacks a confirmed licence record`); }
  for (const m of page.matchAll(/href="([^"#]+)/g)) if (m[1].startsWith('/')) builtLinks.push({ from: p.slug, to: m[1] });
  // 13. page safety: no inline scripts, no event-handler attributes, scripts only from our own assets, no javascript: links
  for (const m of page.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const src = (m[1].match(/src="([^"]+)"/) || [])[1];
    if (!src) fail(`${p.slug}: inline <script> (blocked by CSP)`);
    else if (!src.startsWith(BASE + '/assets/')) fail(`${p.slug}: script from outside the site: ${src}`);
  }
  if (/\son[a-z]+\s*=\s*["']/i.test(page.replace(/<svg[\s\S]*?<\/svg>/gi, ''))) fail(`${p.slug}: inline event handler attribute`);
  if (/href\s*=\s*["']\s*javascript:/i.test(page)) fail(`${p.slug}: javascript: link`);
  if (/<(iframe|object|embed)\b/i.test(page)) fail(`${p.slug}: embedded frame or object`);
  if (!page.includes('http-equiv="Content-Security-Policy"')) fail(`${p.slug}: missing Content-Security-Policy`);
  const dir = path.join(OUT, p.slug === '/' ? '' : p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page);
}

// assets
fs.cpSync(path.join(ROOT, 'assets'), path.join(OUT, 'assets'), { recursive: true, filter: f => !f.endsWith('hero-map.svg') });
fs.writeFileSync(path.join(OUT, 'assets', 'facts.json'), JSON.stringify(Object.fromEntries(Object.entries(facts).map(([k, f]) => [k, { v: f.v, x: f.x, t: f.t }]))));
fs.mkdirSync(path.join(OUT, 'data'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'data', 'facts.json'), JSON.stringify({ facts, sources }, null, 1));
fs.copyFileSync(path.join(ROOT, 'data', 'compare.csv'), path.join(OUT, 'data', 'compare.csv'));
fs.copyFileSync(path.join(ROOT, 'data', 'cables_asia.csv'), path.join(OUT, 'data', 'cables_asia.csv'));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p => `<url><loc>${cfg.origin}${url(p.slug)}</loc></url>`).join('')}</urlset>`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap);

// ---------- 4/6/12. orphans, internal links, base path ----------
for (const id of Object.keys(facts)) if (!usedFacts.has(id)) warn(`fact ${id}: defined but not used on any page`);
for (const l of builtLinks) {
  if (!l.to.startsWith(BASE + '/') && l.to !== BASE + '/') { fail(`${l.from}: link outside base path: ${l.to}`); continue; }
  const rel = l.to.slice(BASE.length).split('?')[0];
  const target = path.join(OUT, rel, rel.endsWith('/') || !path.extname(rel) ? 'index.html' : '');
  if (!fs.existsSync(target) && !fs.existsSync(path.join(OUT, rel))) fail(`${l.from}: broken internal link ${l.to}`);
}

// ---------- 8. calculator unit tests ----------
try { execSync('node --test tests/*.test.mjs', { cwd: ROOT, stdio: 'pipe' }); }
catch (e) { fail('calculator unit tests failed:\n' + (e.stdout?.toString() || '') .split('\n').filter(l => /not ok|Error|expected|actual/.test(l)).slice(0, 12).join('\n')); }

// ---------- report ----------
const tierCount = {}; for (const f of Object.values(facts)) tierCount[f.t] = (tierCount[f.t] || 0) + 1;
const report = {
  built: new Date().toISOString(), today: TODAY.toISOString().slice(0, 10), base: BASE, pages: pages.length,
  facts: Object.keys(facts).length, sources: Object.keys(sources).length,
  facts_by_tier: Object.fromEntries(Object.entries(tierCount).map(([k, v]) => [TIER[k].label, v])),
  no_data_items: Object.entries(facts).filter(([, f]) => f.t === 'N').map(([k]) => k),
  warnings, problems,
};
fs.writeFileSync(path.join(ROOT, 'build-report.json'), JSON.stringify(report, null, 2));
if (!problems.length && process.argv.includes('--publish')) fs.writeFileSync(snapPath, JSON.stringify(Object.fromEntries(Object.entries(facts).map(([k, f]) => [k, String(f.v)])), null, 1));
console.log(`Built ${pages.length} pages, ${report.facts} facts, ${report.sources} sources → dist/ (base ${BASE})`);
console.log(`Warnings: ${warnings.length} (see build-report.json)`);
console.log(problems.length ? `PROBLEMS:\n${problems.map((p, i) => `${i + 1}. ${p}`).join('\n')}` : 'PROBLEMS: none');
process.exit(problems.length ? 1 : 0);
