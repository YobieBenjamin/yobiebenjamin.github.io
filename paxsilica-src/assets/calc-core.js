/* Pure calculator functions. Shared by the browser (window.PSCalc) and the unit tests (require). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PSCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function num(x, name) { const v = Number(x); if (!Number.isFinite(v) || v < 0) throw new RangeError(name + ' must be a non-negative number'); return v; }

  // 1. Footprint: IT MW, PUE, load factor (0-1), price $/kWh, national generation TWh, peak MW
  function footprint(p) {
    const it = num(p.it_mw, 'IT load'), pue = num(p.pue, 'PUE'), lf = num(p.load_factor, 'load factor');
    if (pue < 1) throw new RangeError('PUE cannot be below 1');
    if (lf > 1) throw new RangeError('load factor cannot exceed 1');
    const energy_twh = it * pue * 8760 * lf / 1e6;
    const drawn_mw = it * pue;
    const out = { energy_twh, drawn_mw };
    if (p.price_kwh !== undefined) out.bill_usd = energy_twh * 1e9 * num(p.price_kwh, 'price');
    if (p.national_twh) out.share_generation = energy_twh / num(p.national_twh, 'generation');
    if (p.peak_mw) out.share_peak = drawn_mw / num(p.peak_mw, 'peak');
    return out;
  }

  // 2. Water: on-site (WUE on IT energy) and off-site (grid water on drawn energy)
  function water(p) {
    const it = num(p.it_mw, 'IT load'), wue = num(p.wue, 'WUE');
    const onsite_l_day = it * 1000 * 24 * wue;
    const out = { onsite_l_day };
    if (p.pue !== undefined && p.grid_l_per_kwh !== undefined) {
      out.offsite_l_day = it * num(p.pue, 'PUE') * 1000 * 24 * num(p.grid_l_per_kwh, 'grid water');
      out.total_l_day = onsite_l_day + out.offsite_l_day;
    }
    return out;
  }

  // 3. Jobs and land bands
  function jobs(p) { const mw = num(p.mw, 'MW'); return { low: mw * 1.1, high: mw * 1.5 }; }
  function land(p) {
    const mw = num(p.mw, 'MW');
    return { ph_low_ha: mw * 0.05, ph_high_ha: mw * 0.16, us_low_ha: mw * 0.2, us_high_ha: mw * 0.325 };
  }
  function jobsPerInvestment(p) {
    const usd_bn = num(p.usd_bn, 'investment');
    const rates = p.rates; // {sector: jobs per $1bn}
    const out = {};
    for (const k of Object.keys(rates)) out[k] = usd_bn * num(rates[k], k);
    return out;
  }

  // 4. Firm-power mix for a continuous load. Shares in percent must sum to 100.
  function firmMix(p) {
    const load = num(p.load_mw, 'load');
    const shares = { solar: num(p.solar_pct, 'solar'), geo: num(p.geo_pct, 'geothermal'), gas: num(p.gas_pct, 'gas'), diesel: num(p.diesel_pct, 'diesel') };
    const sum = shares.solar + shares.geo + shares.gas + shares.diesel;
    if (Math.abs(sum - 100) > 0.01) throw new RangeError('shares must add up to 100% (now ' + sum + '%)');
    const cf = num(p.solar_cf, 'solar capacity factor');
    if (cf <= 0 || cf > 1) throw new RangeError('solar capacity factor must be between 0 and 1');
    const annual_mwh = load * 8760;
    const solar_mwh = annual_mwh * shares.solar / 100;
    const solar_mwac = solar_mwh / (8760 * cf);
    const night_hours = num(p.storage_hours, 'storage hours');
    const storage_mwh = load * shares.solar / 100 * night_hours;
    const land_ha = solar_mwac * num(p.ha_per_mwac, 'hectares per MWac');
    const co2_t = annual_mwh * (shares.gas / 100 * num(p.gas_t_mwh, 'gas emissions') + shares.diesel / 100 * num(p.diesel_t_mwh, 'diesel emissions'));
    const geo_water_l = annual_mwh * shares.geo / 100 * num(p.geo_l_mwh, 'geothermal water');
    return { annual_mwh, solar_mwac, storage_mwh, land_ha, co2_t, geo_water_l_day: geo_water_l / 365 };
  }

  // 5. Weighted site score: criteria scores 0-5, weights >= 0
  function siteScores(sites, weights) {
    const keys = Object.keys(weights);
    const wsum = keys.reduce((a, k) => a + num(weights[k], k), 0);
    if (wsum === 0) throw new RangeError('at least one weight must be above zero');
    return sites.map(s => {
      let missing = 0, total = 0;
      for (const k of keys) {
        const v = s.scores[k];
        if (v === null || v === undefined) { missing++; continue; }
        total += num(v, k) * weights[k];
      }
      return { name: s.name, score: total / wsum, missing };
    }).sort((a, b) => b.score - a.score);
  }

  return { footprint, water, jobs, land, jobsPerInvestment, firmMix, siteScores };
});
