export const TIER = {
  M: { label: 'MEASURED', short: 'M' },
  P: { label: 'OFFICIAL PROJECTION', short: 'P' },
  E: { label: 'INDUSTRY ESTIMATE', short: 'E' },
  D: { label: 'DISPUTED', short: 'D' },
  X: { label: 'DERIVED', short: 'X' },
  N: { label: 'NO DATA', short: 'N' },
};

// Line illustrations, one per section group (drawn by this site).
const ICON = {
  Start: '<path d="M30 18h60l14 14v70H30z"/><path d="M90 18v14h14"/><path d="M44 46h44M44 58h44M44 70h30"/><circle cx="82" cy="86" r="10"/><path d="M76 94l-4 14 10-5 10 5-4-14"/>',
  'The economy': '<path d="M20 104h96"/><rect x="28" y="64" width="14" height="40"/><rect x="52" y="44" width="14" height="60"/><rect x="76" y="54" width="14" height="50"/><rect x="100" y="28" width="14" height="76"/><path d="M24 50l26-18 24 10 36-26"/>',
  Infrastructure: '<path d="M10 78c14-12 28-12 42 0s28 12 42 0 22-10 32-4"/><path d="M10 96c14-12 28-12 42 0s28 12 42 0 22-10 32-4" opacity=".5"/><path d="M22 60C40 40 58 30 116 22"/><circle cx="22" cy="60" r="6"/><circle cx="116" cy="22" r="6"/>',
  'Data centers': '<rect x="30" y="14" width="76" height="98" rx="4"/><path d="M30 38h76M30 62h76M30 86h76"/><circle cx="44" cy="26" r="3"/><circle cx="44" cy="50" r="3"/><circle cx="44" cy="74" r="3"/><circle cx="44" cy="98" r="3"/><path d="M58 26h36M58 50h36M58 74h36M58 98h36"/>',
  Industry: '<rect x="38" y="38" width="52" height="52" rx="4"/><rect x="52" y="52" width="24" height="24"/><path d="M48 38V22M64 38V22M80 38V22M48 106V90M64 106V90M80 106V90M38 48H22M38 64H22M38 80H22M106 48H90M106 64H90M106 80H90"/>',
  Power: '<path d="M72 10L34 70h26l-8 48 40-64H66z"/><path d="M14 110h20M104 110h20" opacity=".5"/>',
  'People and spillovers': '<circle cx="46" cy="36" r="12"/><path d="M24 104c0-24 10-40 22-40s22 16 22 40"/><path d="M96 18c10 10 14 26 8 44l-10 8-10-8c-6-18-2-34 12-44z"/><circle cx="96" cy="44" r="4"/><path d="M88 74l-4 14M100 74l4 14"/>',
  Reference: '<path d="M20 26c16-6 32-6 44 4v80c-12-10-28-10-44-4z"/><path d="M108 26c-16-6-32-6-44 4v80c12-10 28-10 44-4z"/><path d="M30 44h22M30 58h22M76 44h22M76 58h22"/>',
  Tools: '<path d="M24 34h80M24 64h80M24 94h80"/><circle cx="48" cy="34" r="8"/><circle cx="84" cy="64" r="8"/><circle cx="58" cy="94" r="8"/>',
};
export const icon = (g, cls = 'gi') => `<svg class="${cls}" viewBox="0 0 128 128" aria-hidden="true">${ICON[g] || ICON.Reference}</svg>`;

export function layout({ cfg, BASE, url, page, summary, html, toc, nav, prev, next, needsMap, needsCalc, fmtDate, esc, keyHTML, hero }) {
  const groups = [];
  for (const n of nav) { let g = groups.find(x => x.name === n.group); if (!g) groups.push(g = { name: n.group, items: [] }); g.items.push(n); }
  const topnav = groups.map(g => { const first = g.name === 'Start' ? g.items.find(i => i.slug !== '/') : g.items[0]; const label = g.name === 'Start' ? 'The framework' : g.name; return first ? `<a href="${url(first.slug)}"${g.name === page.group && page.slug !== '/' ? ' aria-current="true"' : ''}>${esc(label)}</a>` : ''; }).join('');
  const current = groups.find(g => g.name === page.group);
  const side = page.slug !== '/' && current && current.items.length > 1 ? `<nav class="side" aria-label="${esc(page.group)}"><p class="sidet">${esc(page.group)}</p><ul>${current.items.map(n => `<li><a href="${url(n.slug)}"${n.slug === page.slug ? ' aria-current="page"' : ''}>${esc(n.title)}</a></li>`).join('')}</ul></nav>` : '';
  const tocHTML = page.slug !== '/' && toc.length > 2 ? `<nav class="toc" aria-label="On this page"><p class="sidet">On this page</p><ol>${toc.map(t => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ol></nav>` : '';
  const leaflet = needsMap ? `<link rel="stylesheet" href="${BASE}/assets/vendor/leaflet.css"><script defer src="${BASE}/assets/vendor/leaflet.js"></script><script defer src="${BASE}/assets/maps.js" data-land="${BASE}/assets/land.geojson"></script>` : '';
  const calc = needsCalc ? `<script defer src="${BASE}/assets/calc-core.js"></script><script defer src="${BASE}/assets/calc-ui.js"></script>` : '';
  const isHome = page.slug === '/';
  const title = isHome ? cfg.title : `${page.title} — ${cfg.title}`;
  const plainSummary = page.summary.replace(/\{\{f:[^}]+\}\}/g, '').replace(/\s+/g, ' ');
  const header = isHome ? hero : `<header class="band">
  <div class="wrap bandin">
    <div class="bandtext">
      <p class="kicker"><a href="${url('/')}">Home</a><span aria-hidden="true"> / </span>${esc(page.group)}</p>
      <h1>${esc(page.title)}</h1>
      <p class="summary">${summary}</p>
      <p class="asof">As of ${fmtDate(page.asof)} · <a href="${url('/method')}">How to read the evidence labels</a></p>
    </div>
    ${icon(page.group)}
  </div>
  ${keyHTML ? `<div class="wrap">${keyHTML}</div>` : ''}
</header>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.title + '. ' + plainSummary)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${cfg.origin}${url(page.slug)}">
<link rel="canonical" href="${cfg.origin}${url(page.slug)}">
<link rel="stylesheet" href="${BASE}/assets/vendor/fonts.css">
<link rel="stylesheet" href="${BASE}/assets/site.css">
<link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
${leaflet}${calc}
<script defer src="${BASE}/assets/site.js"></script>
</head>
<body class="${isHome ? 'home' : 'inner'}">
<a class="skip" href="#main">Skip to content</a>
<header class="mast">
  <div class="wrap mastin">
    <div class="brand"><a class="bhome" href="${url('/')}"><svg class="mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><g class="pins"><path d="M13 3v5M20 3v5M27 3v5M13 32v5M20 32v5M27 32v5M3 13h5M3 20h5M3 27h5M32 13h5M32 20h5M32 27h5"/></g><rect class="die" x="8" y="8" width="24" height="24" rx="3"/><g class="trace"><path d="M14 14l6 6 6-6M20 20v7"/></g><g class="node"><circle cx="14" cy="14" r="1.7"/><circle cx="26" cy="14" r="1.7"/><circle cx="20" cy="27" r="1.7"/><circle cx="20" cy="20" r="2.4"/></g></svg><span class="bt"><span class="bname"><b>Pax Silica</b> and the Philippines</span></span></a><a class="bby" href="https://yobie.com/">A research project by <span>Yobie Benjamin</span></a></div>
    <button class="navbtn" aria-expanded="false" aria-controls="topnav">Sections</button>
  </div>
  <nav id="topnav" class="topnav" aria-label="Sections"><div class="wrap scroll">${topnav}</div></nav>
</header>
${header}
<div class="wrap grid${side || tocHTML ? '' : ' single'}">
  ${side || tocHTML ? `<aside class="rail">${side}${tocHTML}</aside>` : ''}
  <main id="main">
    <article class="body">${html}</article>
    <nav class="pn" aria-label="Previous and next">${prev && !prev.hidden ? `<a rel="prev" href="${url(prev.slug)}"><small>Previous</small>${esc(prev.nav || prev.title)}</a>` : '<span></span>'}${next && !next.hidden ? `<a rel="next" href="${url(next.slug)}"><small>Next</small>${esc(next.nav || next.title)}</a>` : ''}</nav>
  </main>
</div>
<footer class="foot">
  <div class="wrap footin">
    <div>
      <p class="fbrand"><svg class="mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><g class="pins"><path d="M13 3v5M20 3v5M27 3v5M13 32v5M20 32v5M27 32v5M3 13h5M3 20h5M3 27h5M32 13h5M32 20h5M32 27h5"/></g><rect class="die" x="8" y="8" width="24" height="24" rx="3"/><g class="trace"><path d="M14 14l6 6 6-6M20 20v7"/></g><g class="node"><circle cx="14" cy="14" r="1.7"/><circle cx="26" cy="14" r="1.7"/><circle cx="20" cy="27" r="1.7"/><circle cx="20" cy="20" r="2.4"/></g></svg> <span><b>Pax Silica</b> and the Philippines · a research project by <a href="https://yobie.com/">Yobie Benjamin</a></span></p>
      <p>A fact-only reference. Every number links to its source and carries a label for the kind of evidence behind it.</p>
      <p class="legend2"><span class="tb tb-M">MEASURED</span> <span class="tb tb-P">OFFICIAL PROJECTION</span> <span class="tb tb-E">INDUSTRY ESTIMATE</span> <span class="tb tb-D">DISPUTED</span> <span class="tb tb-X">DERIVED</span> <span class="tb tb-N">NO DATA</span></p>
    </div>
    <div>
      <p>Found an error? Write to ${esc(cfg.contact)}. Every change is logged on the <a href="${url('/corrections')}">corrections page</a>.</p>
      <p><a href="${url('/sources')}">Sources</a> · <a href="${url('/method')}">Method</a> · <a href="${url('/glossary')}">Glossary</a> · <a href="${BASE}/data/facts.json">All facts (JSON)</a></p>
      <p class="small">By ${esc(cfg.author)}. Coastlines: Natural Earth (public domain). Interactive maps: Leaflet.</p>
    </div>
  </div>
</footer>
</body>
</html>`;
}
