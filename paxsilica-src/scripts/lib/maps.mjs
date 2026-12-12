// Map blocks: Leaflet in the browser + an always-present table of the same features.
import fs from 'node:fs';
import path from 'node:path';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function renderMap(id, m, ROOT, fail) {
  const layers = m.layers.map(l => {
    const p = path.join(ROOT, 'data', 'geo', l.file);
    if (!fs.existsSync(p)) { fail(`map ${id}: missing layer file ${l.file}`); return null; }
    const gj = JSON.parse(fs.readFileSync(p, 'utf8'));
    for (const f of gj.features) {
      if (!f.properties?.name) fail(`map ${id}/${l.file}: feature without name`);
      if (!f.properties?.source) fail(`map ${id}/${l.file}: feature ${f.properties?.name} without source`);
      if (!f.properties?.tier) fail(`map ${id}/${l.file}: feature ${f.properties?.name} without tier`);
    }
    return { ...l, gj };
  }).filter(Boolean);
  const data = JSON.stringify({ center: m.center, zoom: m.zoom, layers: layers.map(l => ({ name: l.name, color: l.color, dash: l.dash || null, gj: l.gj })) }).replace(/</g, '\\u003c');
  const rows = layers.flatMap(l => l.gj.features.map(f => `<tr><td>${esc(l.name)}</td><td>${esc(f.properties.name)}</td><td>${esc(f.properties.detail || '')}</td><td><span class="tb tb-${f.properties.tier}">${f.properties.tier}</span></td><td>${esc(f.properties.source)}</td></tr>`)).join('');
  return `<figure class="map" id="map-${id}"><figcaption><b>${esc(m.title)}</b> <span class="nmeta">${esc(m.note || '')} Positions are approximate and for orientation only.</span></figcaption><div class="mapbox" data-map='${data.replace(/'/g, '&#39;')}' role="region" aria-label="Map: ${esc(m.title)}. The same information is in the table below."></div><details class="ctable"${m.open ? ' open' : ''}><summary>Map data as a table</summary><div class="tablewrap"><table><thead><tr><th>Layer</th><th>Feature</th><th>Detail</th><th>Tier</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table></div></details></figure>`;
}
