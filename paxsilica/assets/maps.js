(function () {
  'use strict';
  var me = document.currentScript || document.querySelector('script[data-land]');
  var landUrl = me && me.dataset.land;
  var landP = landUrl && window.fetch ? fetch(landUrl).then(function (r) { return r.json(); }).catch(function () { return null; }) : Promise.resolve(null);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function init() {
    document.querySelectorAll('.mapbox').forEach(function (el) {
      if (!window.L) { el.classList.add('nojs'); return; }
      var cfg = JSON.parse(el.dataset.map);
      var map = L.map(el, { scrollWheelZoom: false, maxZoom: 8, minZoom: 3, attributionControl: true }).setView(cfg.center, cfg.zoom);
      var dark = matchMedia('(prefers-color-scheme: dark)').matches || document.documentElement.dataset.theme === 'dark';
      map.attributionControl.setPrefix('').addAttribution('Coastlines: Natural Earth');
      landP.then(function (land) { if (land) L.geoJSON(land, { interactive: false, style: { color: dark ? '#3b5866' : '#8aa6b3', weight: .8, fillColor: dark ? '#1d3542' : '#f4f1ea', fillOpacity: 1 } }).addTo(map).bringToBack(); });
      var overlays = {};
      cfg.layers.forEach(function (l) {
        var layer = L.geoJSON(l.gj, {
          style: function () { return { color: l.color, weight: 2.5, dashArray: l.dash, opacity: .9 }; },
          pointToLayer: function (f, ll) { return L.circleMarker(ll, { radius: 6, color: '#fff', fillColor: l.color, fillOpacity: 1, weight: 2 }); },
          onEachFeature: function (f, lay) { var p = f.properties; lay.bindPopup('<b>' + esc(p.name) + '</b><br>' + esc(p.detail) + '<br><small>' + esc(p.tier) + ' · ' + esc(p.source) + '</small>'); }
        }).addTo(map);
        overlays['<span style="color:' + esc(l.color) + '">■</span> ' + esc(l.name)] = layer;
      });
      L.control.layers(null, overlays, { collapsed: false }).addTo(map);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', function () { if (!window.L) document.querySelectorAll('.mapbox').forEach(function (el) { el.classList.add('nojs'); }); });
})();
