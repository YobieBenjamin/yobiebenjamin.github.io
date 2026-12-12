// Server-rendered calculator forms. Defaults come from the fact store; the browser computes with calc-core.js.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function inp(name, label, value, { step = 'any', min = 0, max, unit = '', hint = '' } = {}) {
  return `<label class="ci"><span>${esc(label)}${unit ? ` <i>(${esc(unit)})</i>` : ''}</span><input type="number" name="${name}" value="${value}" step="${step}" min="${min}"${max !== undefined ? ` max="${max}"` : ''} inputmode="decimal">${hint ? `<small>${hint}</small>` : ''}</label>`;
}
export const SITES = [
  { name: 'New Clark City, Tarlac', note: 'Single-title land, lower assessed seismic risk; 230 kV by end-2028; no cable landing; water questions.', scores: { grid: 2, seismic: 4, typhoon: 3, cable: 1, water: 2, land: 5, workforce: 3 } },
  { name: 'PHIVIDEC, Misamis Oriental', note: 'Mindanao reserve margin; best seismic profile of the candidates; no cable landing; small technical workforce.', scores: { grid: 4, seismic: 5, typhoon: 4, cable: 1, water: 3, land: 4, workforce: 2 } },
  { name: 'Freeport Area of Bataan', note: 'Dedicated coal plant and harbor water; coal conflicts with buyers’ clean-energy targets.', scores: { grid: 4, seismic: 3, typhoon: 3, cable: 2, water: 4, land: 3, workforce: 3 } },
  { name: 'Davao', note: 'Three trans-Pacific cables; low typhoon frequency; Cotabato Trench seismic exposure.', scores: { grid: 3, seismic: 2, typhoon: 5, cable: 5, water: 3, land: 3, workforce: 3 } },
  { name: 'Manila ring (Sta. Rosa, Cainta, Gen. Trias, Malvar)', note: 'Near customers and proven builds; not sized for 1 GW; fault and volcano exposure.', scores: { grid: 3, seismic: 1, typhoon: 3, cable: 4, water: 3, land: 1, workforce: 5 } },
];
export const CRITERIA = { grid: 'Grid readiness', seismic: 'Seismic safety', typhoon: 'Typhoon exposure (5 = least)', cable: 'Cable access', water: 'Water availability', land: 'Land in one parcel', workforce: 'Technical workforce' };

export function renderCalc(id, facts, used, fail, ctx) {
  const fv = k => { used.add(k); if (!facts[k]) fail(`calc ${id}: unknown fact ${k}`); return facts[k]; };
  const cite = k => { const n = ctx.fn.indexOf(k); if (n < 0) { ctx.fn.push(k); return ctx.fn.length; } return n + 1; };
  const note = (k, text) => { fv(k); return `${text} <a href="#fn-${cite(k)}">[${cite(k)}]</a>`; };
  if (id === 'footprint') {
    return `<form class="calc" data-calc="footprint" novalidate>
${inp('it_mw', 'IT load', 1000, { unit: 'MW', hint: note('dc.inference_mw', 'Inference campuses: 20–100 MW.') })}
${inp('pue', 'PUE (power usage effectiveness)', 1.2, { step: 0.01, min: 1, hint: 'Total power ÷ IT power. 1.2–1.3 is typical for new AI builds.' })}
${inp('load_factor', 'Average load', 90, { unit: '% of capacity', max: 100 })}
${inp('price_kwh', 'Electricity price', 0.110, { step: 0.001, unit: 'US$ per kWh', hint: note('dc.price_ll', 'Philippine large-load range:') })}
${inp('national_twh', 'National generation', fv('gw.ph_gen').x, { unit: 'TWh a year', hint: note('gw.ph_gen', 'Philippines, 2024.') })}
${inp('peak_mw', 'Grid peak demand', fv('gw.luzon_peak').x, { unit: 'MW', hint: note('gw.luzon_peak', 'Luzon peak.') })}
<output class="res" aria-live="polite"></output></form>`;
  }
  if (id === 'water') {
    return `<form class="calc" data-calc="water" novalidate>
${inp('it_mw', 'IT load', 1000, { unit: 'MW' })}
<label class="ci"><span>Cooling (on-site water per kWh of IT energy)</span><select name="wue">
<option value="0.0004">Closed-loop liquid, Fairwater-type (about 0.0004 L/kWh)</option>
<option value="0.12" selected>AWS fleet 2025 (0.12 L/kWh)</option>
<option value="0.20">Meta new facilities (0.20 L/kWh)</option>
<option value="0.30">Microsoft fleet FY2024 (0.30 L/kWh)</option>
<option value="1.8">Legacy open evaporative tower (about 1.8 L/kWh)</option>
</select><small>${note('dc.wue_aws', 'AWS')} · ${note('dc.wue_meta', 'Meta')} · ${note('dc.wue_ms', 'Microsoft')} · ${note('dc.fw_wue', 'Fairwater')} · ${note('dc.wue_evap', 'Evaporative')}</small></label>
${inp('pue', 'PUE', 1.19, { step: 0.01, min: 1 })}
<label class="ci"><span>Power source (water used at the power plant)</span><select name="grid_l_per_kwh">
<option value="4.0" selected>Coal-heavy grid (about 4 L/kWh)</option>
<option value="0.038">Flash geothermal (about 0.038 L/kWh)</option>
<option value="0">Solar or wind (near zero; not modelled)</option>
</select><small>${note('gw.offsite_coal', 'Coal-heavy grid')} · ${note('pw.geo_water', 'Geothermal')}</small></label>
<output class="res" aria-live="polite"></output></form>`;
  }
  if (id === 'firm') {
    return `<form class="calc" data-calc="firm" novalidate>
${inp('load_mw', 'Continuous load to serve', 1000, { unit: 'MW' })}
<fieldset><legend>Share of annual energy from each source (must add up to 100%)</legend>
${inp('solar_pct', 'Solar with storage', 50, { unit: '%', max: 100 })}
${inp('geo_pct', 'Geothermal', 20, { unit: '%', max: 100 })}
${inp('gas_pct', 'Gas (combined cycle, no capture)', 30, { unit: '%', max: 100 })}
${inp('diesel_pct', 'Diesel', 0, { unit: '%', max: 100 })}
</fieldset>
${inp('solar_cf', 'Solar capacity factor', 18.5, { unit: '%', step: 0.1, max: 100, hint: note('pw.solar_cf', 'Philippines, AC basis:') })}
${inp('storage_hours', 'Hours of storage for the solar share', 14, { unit: 'hours', hint: 'Night hours to carry. Monsoon weeks need far more; see the overbuild note on the power page.' })}
${inp('ha_per_mwac', 'Land per MWac of solar', 1.2, { step: 0.1, unit: 'ha', hint: note('pw.mterra', 'Dense Philippine example:') + ' ' + note('pw.nrel_acres', 'US benchmark:') })}
${inp('gas_t_mwh', 'Gas emissions', 0.35, { step: 0.01, unit: 't CO2 per MWh', hint: note('cc.ngcc_em', 'Combined cycle:') })}
${inp('diesel_t_mwh', 'Diesel emissions', 0.79, { step: 0.01, unit: 't CO2 per MWh', hint: note('cc.diesel_em', 'Backup diesel:') })}
${inp('geo_l_mwh', 'Geothermal water', 38, { unit: 'L per MWh', hint: note('pw.geo_water', 'Flash geothermal:') })}
<p class="nmeta">Geothermal and solar lifecycle emissions are not included: this site has no sourced Philippine figure for them (NO DATA).</p>
<output class="res" aria-live="polite"></output></form>`;
  }
  if (id === 'sites') {
    const head = `<tr><th>Criterion</th><th>Your weight (0–5)</th></tr>`;
    const w = Object.entries(CRITERIA).map(([k, l]) => `<tr><td>${esc(l)}</td><td><input type="number" name="w_${k}" value="3" min="0" max="5" step="1" aria-label="Weight for ${esc(l)}"></td></tr>`).join('');
    const sc = SITES.map((s, i) => `<tr><th scope="row">${esc(s.name)}<small>${esc(s.note)}</small></th>${Object.keys(CRITERIA).map(k => `<td><input type="number" name="s_${i}_${k}" value="${s.scores[k]}" min="0" max="5" step="1" aria-label="${esc(s.name)}: ${esc(CRITERIA[k])}"></td>`).join('')}</tr>`).join('');
    return `<form class="calc" data-calc="sites" data-sites='${esc(JSON.stringify(SITES.map(s => s.name)))}' data-criteria='${esc(JSON.stringify(Object.keys(CRITERIA)))}' novalidate>
<p class="nmeta">The starting scores (0–5) are this site's reading of the strengths and constraints listed on the design-and-location page. They are a judgment, not a measurement. Change any score or weight; leave a score blank to mark it unknown.</p>
<div class="tablewrap"><table class="weights"><thead>${head}</thead><tbody>${w}</tbody></table></div>
<div class="tablewrap"><table class="scores"><thead><tr><th>Location</th>${Object.values(CRITERIA).map(l => `<th>${esc(l)}</th>`).join('')}</tr></thead><tbody>${sc}</tbody></table></div>
<output class="res" aria-live="polite"></output></form>`;
  }
  if (id === 'jobs') {
    return `<form class="calc" data-calc="jobs" novalidate>
${inp('usd_bn', 'Investment', 1, { step: 0.1, unit: 'US$ billion' })}
<fieldset><legend>Jobs per US$1 billion invested (editable)</legend>
${inp('r_dc', 'Data center (permanent)', fv('jp.dc').x, { hint: note('jp.dc', '') })}
${inp('r_server', 'Server assembly', fv('jp.server').x, { hint: note('jp.server', '') })}
${inp('r_atp', 'Chip assembly, test, packaging', fv('jp.atp').x, { hint: note('jp.atp', '') })}
${inp('r_avg', 'US non-data-center average', fv('jp.us_avg').x, { hint: note('jp.us_avg', '') })}
</fieldset>
<output class="res" aria-live="polite"></output></form>`;
  }
  fail(`unknown calculator ${id}`); return '';
}
