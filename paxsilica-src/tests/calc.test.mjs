import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
// Load the exact browser file: evaluate it with a CommonJS-style module object.
const mod = { exports: {} };
vm.runInNewContext(fs.readFileSync(new URL('../assets/calc-core.js', import.meta.url), 'utf8'), { module: mod, self: undefined, Number, Math, RangeError, Object });
const C = mod.exports;
const near = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) / Math.abs(b) <= tol, `${a} not within ${tol * 100}% of ${b}`);

test('1,000 MW, PUE 1.2, load 0.9 → 9.46 TWh', () => near(C.footprint({ it_mw: 1000, pue: 1.2, load_factor: 0.9 }).energy_twh, 9.4608));
test('1,000 MW, PUE 1.3, load 1.0 → 11.39 TWh', () => near(C.footprint({ it_mw: 1000, pue: 1.3, load_factor: 1 }).energy_twh, 11.388));
test('350 MW, PUE 1.3 → 3.99 TWh and $438M at $0.110', () => {
  const r = C.footprint({ it_mw: 350, pue: 1.3, load_factor: 1, price_kwh: 0.110 });
  near(r.energy_twh, 3.9858); near(r.bill_usd, 438.4e6);
});
test('share of generation and peak', () => {
  const r = C.footprint({ it_mw: 1000, pue: 1.2, load_factor: 0.9, national_twh: 126.9, peak_mw: 14016 });
  near(r.share_generation, 0.07455); near(r.share_peak, 0.0856);
});
test('1,000 MW at WUE 0.12 → 2.88M L/day', () => near(C.water({ it_mw: 1000, wue: 0.12 }).onsite_l_day, 2.88e6));
test('1,000 MW at WUE 0.0004 → 9,600 L/day', () => near(C.water({ it_mw: 1000, wue: 0.0004 }).onsite_l_day, 9600));
test('1,000 MW, PUE 1.19, grid 4.0 L/kWh → ~114M L/day', () => near(C.water({ it_mw: 1000, wue: 0, pue: 1.19, grid_l_per_kwh: 4.0 }).offsite_l_day, 114.24e6));
test('geothermal 0.038 L/kWh → ~1.09M L/day', () => near(C.water({ it_mw: 1000, wue: 0, pue: 1.19, grid_l_per_kwh: 0.038 }).offsite_l_day, 1.0853e6));
test('jobs band = MW × [1.1, 1.5]', () => { const j = C.jobs({ mw: 1000 }); near(j.low, 1100); near(j.high, 1500); });
test('land bands', () => {
  const l = C.land({ mw: 1000 });
  near(l.ph_low_ha, 50); near(l.ph_high_ha, 160); near(l.us_low_ha, 200); near(l.us_high_ha, 325);
});
test('jobs per investment', () => near(C.jobsPerInvestment({ usd_bn: 2, rates: { dc: 18.5 } }).dc, 37));
test('firm mix: all solar 1,000 MW at 18.5% → ~5.4 GWac', () => {
  const r = C.firmMix({ load_mw: 1000, solar_pct: 100, geo_pct: 0, gas_pct: 0, diesel_pct: 0, solar_cf: 0.185, storage_hours: 14, ha_per_mwac: 1.2, gas_t_mwh: 0.35, diesel_t_mwh: 0.79, geo_l_mwh: 38 });
  near(r.solar_mwac, 5405.4); near(r.storage_mwh, 14000); assert.equal(r.co2_t, 0);
});
test('firm mix rejects shares not summing to 100', () => assert.throws(() => C.firmMix({ load_mw: 1, solar_pct: 50, geo_pct: 0, gas_pct: 0, diesel_pct: 0, solar_cf: 0.2, storage_hours: 1, ha_per_mwac: 1, gas_t_mwh: 0, diesel_t_mwh: 0, geo_l_mwh: 0 })));
test('rejects bad input', () => { assert.throws(() => C.footprint({ it_mw: -1, pue: 1.2, load_factor: 1 })); assert.throws(() => C.footprint({ it_mw: 1, pue: 0.9, load_factor: 1 })); });
test('site scores rank and count gaps', () => {
  const r = C.siteScores([{ name: 'A', scores: { p: 5, s: null } }, { name: 'B', scores: { p: 3, s: 3 } }], { p: 1, s: 1 });
  assert.equal(r[0].name, 'B'); assert.equal(r[1].missing, 1);
});
