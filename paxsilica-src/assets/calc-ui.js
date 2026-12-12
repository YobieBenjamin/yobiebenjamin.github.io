(function () {
  'use strict';
  var C = window.PSCalc;
  var nf = function (x, d) { return Number(x).toLocaleString('en-US', { maximumFractionDigits: d === undefined ? 0 : d }); };
  var big = function (l) { return l >= 1e9 ? nf(l / 1e9, 2) + ' billion' : l >= 1e6 ? nf(l / 1e6, 2) + ' million' : nf(l); };
  function val(f, n) { var el = f.elements[n]; return el ? el.value : undefined; }
  function row(k, v) { return '<tr><th scope="row">' + k + '</th><td>' + v + '</td></tr>'; }
  var run = {
    footprint: function (f) {
      var r = C.footprint({ it_mw: val(f, 'it_mw'), pue: val(f, 'pue'), load_factor: val(f, 'load_factor') / 100, price_kwh: val(f, 'price_kwh'), national_twh: val(f, 'national_twh'), peak_mw: val(f, 'peak_mw') });
      return row('Electricity drawn', nf(r.energy_twh, 2) + ' TWh a year') + row('Power drawn at full load (IT × PUE)', nf(r.drawn_mw) + ' MW') + row('Power bill', 'US$' + big(r.bill_usd) + ' a year') + row('Share of national generation', nf(r.share_generation * 100, 1) + '%') + row('Share of grid peak', nf(r.share_peak * 100, 1) + '%') +
        '<tr><td colspan="2" class="formula">energy (TWh) = IT MW × PUE × 8,760 h × load ÷ 1,000,000</td></tr>';
    },
    water: function (f) {
      var r = C.water({ it_mw: val(f, 'it_mw'), wue: val(f, 'wue'), pue: val(f, 'pue'), grid_l_per_kwh: val(f, 'grid_l_per_kwh') });
      var share = r.total_l_day ? nf(r.onsite_l_day / r.total_l_day * 100, 1) + '%' : '—';
      return row('On-site cooling water', big(r.onsite_l_day) + ' L a day') + row('Water at the power plants', big(r.offsite_l_day) + ' L a day') + row('Total', big(r.total_l_day) + ' L a day') + row('On-site share of total', share) +
        '<tr><td colspan="2" class="formula">on-site = IT MW × 1,000 × 24 × WUE · off-site = IT MW × PUE × 1,000 × 24 × grid L/kWh</td></tr>';
    },
    firm: function (f) {
      var r = C.firmMix({ load_mw: val(f, 'load_mw'), solar_pct: val(f, 'solar_pct'), geo_pct: val(f, 'geo_pct'), gas_pct: val(f, 'gas_pct'), diesel_pct: val(f, 'diesel_pct'), solar_cf: val(f, 'solar_cf') / 100, storage_hours: val(f, 'storage_hours'), ha_per_mwac: val(f, 'ha_per_mwac'), gas_t_mwh: val(f, 'gas_t_mwh'), diesel_t_mwh: val(f, 'diesel_t_mwh'), geo_l_mwh: val(f, 'geo_l_mwh') });
      return row('Energy needed', nf(r.annual_mwh / 1e6, 2) + ' TWh a year') + row('Solar panels (energy basis)', nf(r.solar_mwac) + ' MWac') + row('Storage for the solar share', nf(r.storage_mwh) + ' MWh') + row('Solar land', nf(r.land_ha) + ' ha') + row('CO2 from gas and diesel', nf(r.co2_t / 1e6, 2) + ' million t a year') + row('Geothermal water', big(r.geo_water_l_day) + ' L a day') +
        '<tr><td colspan="2" class="formula">solar MWac = load × 8,760 × solar share ÷ (8,760 × capacity factor). Ignores monsoon weeks, losses and reserve margins.</td></tr>';
    },
    jobs: function (f) {
      var r = C.jobsPerInvestment({ usd_bn: val(f, 'usd_bn'), rates: { 'Data center (permanent)': val(f, 'r_dc'), 'Server assembly': val(f, 'r_server'), 'Chip assembly, test, packaging': val(f, 'r_atp'), 'US non-data-center average': val(f, 'r_avg') } });
      return Object.keys(r).map(function (k) { return row(k, nf(r[k]) + ' jobs'); }).join('') + '<tr><td colspan="2" class="formula">jobs = investment (US$ bn) × jobs per US$1 bn</td></tr>';
    },
    sites: function (f) {
      var names = JSON.parse(f.dataset.sites), crit = JSON.parse(f.dataset.criteria), w = {};
      crit.forEach(function (k) { w[k] = val(f, 'w_' + k); });
      var sites = names.map(function (n, i) { var s = {}; crit.forEach(function (k) { var v = val(f, 's_' + i + '_' + k); s[k] = v === '' ? null : v; }); return { name: n, scores: s }; });
      return C.siteScores(sites, w).map(function (s, i) { return row((i + 1) + '. ' + s.name, nf(s.score, 2) + ' of 5' + (s.missing ? ' (' + s.missing + ' unknown)' : '')); }).join('');
    }
  };
  function update(f) {
    var out = f.querySelector('output');
    try { out.innerHTML = '<table class="restable"><tbody>' + run[f.dataset.calc](f) + '</tbody></table>'; out.classList.remove('err'); }
    catch (e) { out.textContent = 'Check the inputs: ' + e.message; out.classList.add('err'); }
  }
  document.querySelectorAll('form.calc').forEach(function (f) {
    f.addEventListener('input', function () { update(f); });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    update(f);
  });
})();
