// Build-time SVG charts. Every bar is a fact with numeric x; labels carry footnote numbers.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function renderChart(id, c, facts, fnNum) {
  const rows = c.series.map((s, i) => ({ label: s.label, group: s.group || '', x: facts[s.f]?.x ?? 0, v: facts[s.f]?.v ?? '', t: facts[s.f]?.t, n: fnNum(i) }));
  const groups = [...new Set(rows.map(r => r.group))];
  const max = Math.max(...rows.map(r => r.x)) || 1;
  const W = 720, labelW = 200, valW = 150, barH = 24, gap = 10, top = 6;
  const plotW = W - labelW - valW;
  const H = top + rows.length * (barH + gap) + 10;
  const bars = rows.map((r, i) => {
    const lab = i > 0 && rows[i - 1].label === r.label ? '' : r.label;
    const y = top + i * (barH + gap);
    const w = Math.max(2, (r.x / max) * plotW);
    const gi = groups.indexOf(r.group);
    return `<g><text x="${labelW - 8}" y="${y + barH * 0.7}" text-anchor="end" class="cl">${esc(lab)}</text><rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="${barH}" class="bar b${gi % 4}${r.t === 'P' ? ' proj' : ''}" rx="3"/><text x="${labelW + w + 6}" y="${y + barH * 0.7}" class="cv">${esc(r.v)} [${r.n}]</text></g>`;
  }).join('');
  const legend = groups.length > 1 ? `<p class="legend">${groups.map((g, i) => `<span><i class="sw b${i % 4}"></i>${esc(g)}</span>`).join('')}</p>` : '';
  const table = `<details class="ctable"><summary>Chart data as a table</summary><table><thead><tr><th>Item</th>${groups.length > 1 ? '<th>Group</th>' : ''}<th>Value</th><th>Note</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td>${groups.length > 1 ? `<td>${esc(r.group)}</td>` : ''}<td>${esc(r.v)}</td><td><a href="#fn-${r.n}">${r.n}</a></td></tr>`).join('')}</tbody></table></details>`;
  return `<figure class="chart" id="chart-${id}"><figcaption><b>${esc(c.title)}</b>${c.note ? ` <span class="nmeta">${esc(c.note)}</span>` : ''}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}: ${esc(rows.map(r => r.label + ' ' + r.v).join('; '))}">${bars}</svg>${legend}${table}</figure>`;
}
