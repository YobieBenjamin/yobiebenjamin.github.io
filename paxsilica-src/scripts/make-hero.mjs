// Builds assets/hero-map.svg (Philippine archipelago with cable landings and trans-Pacific systems)
// and assets/land.geojson (regional coastlines drawn under the interactive maps, so maps read even without tiles).
// Coastlines: Natural Earth via the world-atlas package (public domain).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';
const require = createRequire(import.meta.url);
const ROOT = new URL('..', import.meta.url);
const w10 = require('world-atlas/countries-10m.json');
const w50 = require('world-atlas/countries-50m.json');
const c10 = feature(w10, w10.objects.countries).features;
const c50 = feature(w50, w50.objects.countries).features;

// ---- regional land layer for Leaflet (50m, clipped by bbox test) ----
const inBox = (f, [x0, y0, x1, y1]) => JSON.stringify(f.geometry.coordinates).match(/-?\d+\.?\d*,-?\d+\.?\d*/g).some(p => { const [x, y] = p.split(',').map(Number); return x >= x0 && x <= x1 && y >= y0 && y <= y1; });
const round = g => JSON.parse(JSON.stringify(g, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v));
const land = c50.filter(f => inBox(f, [90, -12, 150, 45])).map(f => ({ type: 'Feature', properties: { name: f.properties.name }, geometry: round(f.geometry) }));
fs.writeFileSync(new URL('assets/land.geojson', ROOT), JSON.stringify({ type: 'FeatureCollection', features: land }));

// ---- hero SVG ----
const LON0 = 112.5, LON1 = 137, LAT0 = 3.2, LAT1 = 22.8, W = 900;
const k = Math.cos(12.5 * Math.PI / 180);
const H = Math.round(W * (LAT1 - LAT0) / ((LON1 - LON0) * k));
const X = lon => ((lon - LON0) / (LON1 - LON0)) * W, Y = lat => ((LAT1 - lat) / (LAT1 - LAT0)) * H;
const ring = r => { const pts = r.map(([x, y]) => `${X(x).toFixed(0)},${Y(y).toFixed(0)}`).filter((p, i, a) => i === 0 || p !== a[i - 1]); return pts.length < 3 ? '' : 'M' + pts.join('L') + 'Z'; };
const pathOf = g => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map(p => p.map(ring).join('')).join('');
const ph = c10.find(f => f.properties.name === 'Philippines');
const neighbours = c50.filter(f => f.properties.name !== 'Philippines' && inBox(f, [LON0, LAT0, LON1, LAT1]));
const landings = JSON.parse(fs.readFileSync(new URL('data/geo/cables_ph.geojson', ROOT)));
const transp = JSON.parse(fs.readFileSync(new URL('data/geo/transpacific.geojson', ROOT)));
const curves = transp.features.map((f, i) => {
  const [[lon, lat]] = f.geometry.coordinates; const x = X(lon), y = Y(lat);
  const ex = W + 20, ey = y - 30 - i * 18;
  return `<path class="hc" d="M${x.toFixed(1)},${y.toFixed(1)} C${(x + 140).toFixed(1)},${(y + 10).toFixed(1)} ${(ex - 200).toFixed(1)},${ey.toFixed(1)} ${ex},${ey.toFixed(1)}"/>`;
}).join('');
const dots = landings.features.map(f => { const [lon, lat] = f.geometry.coordinates; return `<circle class="hd" cx="${X(lon).toFixed(1)}" cy="${Y(lat).toFixed(1)}" r="5"/>`; }).join('');
const zone = `<circle class="hz" cx="${X(120.53).toFixed(1)}" cy="${Y(15.33).toFixed(1)}" r="9"/><text class="ht" x="${(X(120.53) - 14).toFixed(1)}" y="${(Y(15.33) + 4).toFixed(1)}" text-anchor="end">New Clark City</text>`;
const labels = [[121.0, 14.55, 'Manila'], [125.61, 7.07, 'Davao']].map(([lon, lat, t]) => `<text class="ht" x="${(X(lon) + 12).toFixed(1)}" y="${(Y(lat) + 4).toFixed(1)}">${t}</text>`).join('');
const svg = `<svg class="heromap" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of the Philippines showing international cable landing areas, trans-Pacific cable systems heading east, and the New Clark City site.">
<g class="hn">${neighbours.map(f => `<path d="${pathOf(f.geometry)}"/>`).join('')}</g>
${curves}
<path class="hp" d="${pathOf(ph.geometry)}"/>
${dots}${zone}${labels}
<text class="hl" x="${W - 12}" y="${H - 14}" text-anchor="end">Trans-Pacific systems → United States</text>
</svg>`;
fs.writeFileSync(new URL('assets/hero-map.svg', ROOT), svg);
console.log(`hero-map.svg ${(svg.length / 1024).toFixed(0)} KB, land.geojson ${land.length} countries ${(fs.statSync(new URL('assets/land.geojson', ROOT)).size / 1024).toFixed(0)} KB`);
