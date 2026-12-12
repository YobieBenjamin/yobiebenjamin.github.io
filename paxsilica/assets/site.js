(function () {
  'use strict';
  var b = document.querySelector('.navbtn'), n = document.getElementById('topnav');
  if (b) b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  document.querySelectorAll('.filters').forEach(function (f) {
    f.addEventListener('click', function (e) {
      var a = e.target.dataset && e.target.dataset.actor; if (!a) return;
      f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === e.target); });
      document.querySelectorAll('.timeline li').forEach(function (li) { li.hidden = a !== 'all' && li.dataset.actor !== a; });
    });
  });
  document.querySelectorAll('table.sortable thead th').forEach(function (th, i) {
    th.style.cursor = 'pointer'; th.title = 'Sort';
    th.addEventListener('click', function () {
      var tb = th.closest('table').tBodies[0], rows = Array.prototype.slice.call(tb.rows), asc = th.dataset.asc !== '1';
      rows.sort(function (a, b) { return (a.cells[i].innerText > b.cells[i].innerText ? 1 : -1) * (asc ? 1 : -1); });
      th.dataset.asc = asc ? '1' : '0'; rows.forEach(function (r) { tb.appendChild(r); });
    });
  });
})();
