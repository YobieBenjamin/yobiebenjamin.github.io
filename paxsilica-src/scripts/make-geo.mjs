// Generates data/geo/*.geojson from the tables below. Coordinates are approximate (town level) for orientation.
import fs from 'node:fs';
const pt = (lat, lon, p) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [lon, lat] }, properties: p });
const ln = (coords, p) => ({ type: 'Feature', geometry: { type: 'LineString', coordinates: coords.map(([a, b]) => [b, a]) }, properties: p });
const fc = f => ({ type: 'FeatureCollection', features: f });
const REG = 'Project cable register (24 Nov 2026), compiled from SubmarineNetworks and operator releases';
const landings = [
  [14.07, 120.63, 'Batangas / Nasugbu', 'APCN-2, Guam–Philippines, EAC-C2C, SJC, ADC in service; Candle planned. SEA-ME-WE 3 retired Dec 2024.'],
  [14.28, 120.72, 'Cavite', 'EAC-C2C in service.'],
  [16.62, 120.32, 'La Union', 'AAG in service; SEA-H2X under construction (supplier HMN Tech).'],
  [18.41, 121.52, 'Ballesteros, Cagayan', 'TGN-Intra Asia in service.'],
  [18.61, 121.08, 'Claveria, Cagayan', 'TPU (Google) under construction.'],
  [15.76, 121.56, 'Baler, Aurora', 'PLCN in service (BCDA landing); Apricot branch landed 2025; Candle planned.'],
  [14.12, 122.95, 'Daet, Camarines Norte', 'ASE and Jupiter in service.'],
  [7.07, 125.61, 'Davao', 'SEA-US and Bifrost in service.'],
  [6.75, 125.36, 'Digos, Davao del Sur', 'Apricot branch landed 2025.'],
];
const cablesPH = fc(landings.map(([a, b, n, d]) => pt(a, b, { name: n, detail: d, tier: 'M', source: REG })));
const transpac = [
  ['Jupiter (to Japan and US)', [14.12, 122.95], 'In service; Amazon, Meta, NTT, PCCW Global, PLDT, SoftBank; 60 Tbps design'],
  ['PLCN (to US via Taiwan)', [15.76, 121.56], 'In service; Google, Meta, PLDC; 144 Tbps design'],
  ['Bifrost (to US via Indonesia/Guam)', [7.07, 125.61], 'In service Oct 2025; Meta, Keppel, Telin; 260 Tbps design'],
  ['SEA-US (to Guam, Hawaii, US)', [7.07, 125.61], 'In service; consortium incl. Globe; 20 Tbps design'],
  ['TPU (to Taiwan and US)', [18.61, 121.08], 'Under construction; Google; 260 Tbps design'],
];
const transpacLines = fc(transpac.map(([n, s, d]) => ln([s, [s[0] + 1.5, 132]], { name: n, detail: d + '. Line shows direction only, not the route.', tier: 'M', source: REG })));
const sites = [
  [15.33, 120.53, 'New Clark City, Tarlac', 'Pax Silica zone (about 1,620 ha) inside a 9,450 ha BCDA city; 230 kV Capas substation targeted end-2028; no cable landing.', 'BCDA, NGCP, PHIVOLCS statements compiled in the project siting file'],
  [8.53, 124.75, 'PHIVIDEC, Misamis Oriental', 'Mindanao reserve margin; deepwater port; no cable landing.', 'Project siting file (PHIVIDEC, DOE)'],
  [14.43, 120.49, 'Freeport Area of Bataan', 'Dedicated coal plant; harbor; coal-based power.', 'Project siting file (AFAB)'],
  [7.10, 125.55, 'Davao', 'Three trans-Pacific systems; Cotabato Trench seismic exposure.', 'Project cable register; PHIVOLCS'],
  [14.31, 121.11, 'Sta. Rosa, Laguna (Manila ring)', 'Operating and planned inference-scale builds.', 'Project siting file (operator releases)'],
  [14.58, 121.12, 'Cainta, Rizal (Manila ring)', 'Operating and planned inference-scale builds.', 'Project siting file (operator releases)'],
  [14.39, 120.88, 'General Trias, Cavite (Manila ring)', 'Operating and planned inference-scale builds.', 'Project siting file (operator releases)'],
  [14.04, 121.16, 'Malvar, Batangas (Manila ring)', 'Planned builds.', 'Project siting file (operator releases)'],
];
const sitesFC = fc(sites.map(([a, b, n, d, s]) => pt(a, b, { name: n, detail: d, tier: 'M', source: s })));
const hazard = fc([ln([[14.80, 121.12], [14.62, 121.09], [14.45, 121.06], [14.25, 121.02]], { name: 'West Valley Fault (approximate trace)', detail: 'PHIVOLCS scenario: M7.2, about 168,000 buildings, 33,000–48,000 deaths.', tier: 'P', source: 'PHIVOLCS West Valley Fault scenario' })]);
const power = fc([
  pt(13.46, 123.65, { name: 'Tiwi geothermal field', detail: 'Luzon geothermal field.', tier: 'M', source: 'DOE / project power file' }),
  pt(14.10, 121.21, { name: 'Mak-Ban geothermal field', detail: 'Luzon geothermal field.', tier: 'M', source: 'DOE / project power file' }),
  pt(12.97, 123.95, { name: 'Bacon-Manito geothermal field', detail: 'Luzon geothermal field.', tier: 'M', source: 'DOE / project power file' }),
  pt(11.13, 124.79, { name: 'Leyte geothermal fields', detail: 'Visayas geothermal.', tier: 'M', source: 'DOE / project power file' }),
  pt(9.29, 123.18, { name: 'Negros geothermal fields', detail: 'Visayas geothermal.', tier: 'M', source: 'DOE / project power file' }),
  pt(7.00, 125.27, { name: 'Mt. Apo geothermal field', detail: 'Mindanao geothermal.', tier: 'M', source: 'DOE / project power file' }),
  pt(15.25, 120.90, { name: 'MTerra Solar (Nueva Ecija / Bulacan)', detail: '3,500 MWdc and 4,500 MWh planned on about 3,500 ha.', tier: 'P', source: 'MTerra Solar project data' }),
  pt(18.53, 120.76, { name: 'Bangui, Ilocos Norte (onshore wind)', detail: 'Onshore wind area; national onshore total 450 MW at end-March 2026.', tier: 'M', source: 'Splash247 / DOE' }),
  pt(11.53, 119.12, { name: 'Malampaya gas field', detail: 'Domestic gas; depletion expected around 2027.', tier: 'E', source: 'Project master index' }),
]);
const asia = [
  [14.6, 121.0, 'Philippines', 'US-hyperscaler-owned systems: 8 (1,533 Tbps). PRC-carrier-owned: 5 (689 Tbps). Pax Silica signatory.', 'M', REG],
  [21.0, 105.8, 'Vietnam', 'Plans 10 new cables by 2030; US urged it to avoid HMN Tech. Ownership split: NO DATA.', 'M', 'The Star / Reuters, Sept 2024'],
  [3.1, 101.7, 'Malaysia', 'Party to a US-backed MY–VN–SG–TH cable choosing between NEC and Alcatel (Oct 2026). Ownership split: NO DATA.', 'M', 'New Straits Times, Oct 2026'],
  [-6.2, 106.8, 'Indonesia', 'ISEAS reports Chinese firms present in its cable sector. WAICO member. Ownership split: NO DATA.', 'M', 'ISEAS Perspective'],
  [1.35, 103.8, 'Singapore', 'Pax Silica founding signatory; regional landing hub. Ownership split: NO DATA.', 'M', 'Inquirer, Dec 2025'],
  [13.75, 100.5, 'Thailand', 'TeleGeography (2024): its cloud regions then all Chinese-owned. THUS cable to US via Manila under study. Ownership split: NO DATA.', 'M', 'TeleGeography 2024; Inquirer Sept 2026'],
  [11.55, 104.9, 'Cambodia', 'ISEAS reports a strong Chinese presence in its cable sector. Ownership split: NO DATA.', 'M', 'ISEAS Perspective'],
  [25.03, 121.5, 'Taiwan', 'PLCN and TPU land in both Taiwan and the Philippines. Ownership split: NO DATA.', 'M', REG],
  [35.68, 139.7, 'Japan', 'Pax Silica founding signatory. Ownership split: NO DATA.', 'M', 'Inquirer, Dec 2025'],
  [37.56, 126.97, 'South Korea', 'Pax Silica founding signatory. Ownership split: NO DATA.', 'M', 'Inquirer, Dec 2025'],
];
const asiaFC = fc(asia.map(([a, b, n, d, t, s]) => pt(a, b, { name: n, detail: d, tier: t, source: s })));
const out = { 'cables_ph.geojson': cablesPH, 'transpacific.geojson': transpacLines, 'sites.geojson': sitesFC, 'hazard.geojson': hazard, 'power.geojson': power, 'asia_cables.geojson': asiaFC };
for (const [f, d] of Object.entries(out)) fs.writeFileSync(new URL('../data/geo/' + f, import.meta.url), JSON.stringify(d));
console.log('geo files:', Object.keys(out).join(', '));
