// Home Ledger — charts. One clear job: small SVG charts from numbers.
'use strict';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

// Horizontal bars for spending by category.
function shareBars(rows) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return rows.map((r) =>
    '<div class="share-row"><span class="share-label">' + esc(r.label) + '</span>'
    + '<span class="share-bar"><span style="width:' + (r.value / max * 100).toFixed(1) + '%"></span></span>'
    + '<span class="share-value">' + money(r.value) + '</span></div>'
  ).join('');
}

// One rule bar: actual % vs the 50/30/20 target, with a marker line.
// goodWhenOver: for savings, being above target is good, not a warning.
function ruleBar(label, actualPct, targetPct, goodWhenOver) {
  const over = actualPct > targetPct;
  const verdict = over
    ? (goodWhenOver ? ' · <span class="ok">above target — good</span>' : ' · <span class="over">over target</span>')
    : ' · <span class="ok">on target</span>';
  return '<div class="rule"><div class="rule-head"><span>' + esc(label) + '</span>'
    + '<span><strong>' + actualPct.toFixed(1) + '%</strong> of income · target ' + targetPct + '%' + verdict + '</span></div>'
    + '<div class="rule-track"><span class="rule-fill' + (over && !goodWhenOver ? ' over' : '') + '" style="width:' + Math.min(100, actualPct).toFixed(1) + '%"></span>'
    + '<span class="rule-marker" style="left:' + targetPct + '%"></span></div></div>';
}

// Donut of the three-way split.
function splitDonut(needs, wants, saves) {
  const total = needs + wants + saves || 1;
  const parts = [
    { label: 'Needs', value: needs, color: '#2563eb' },
    { label: 'Wants', value: wants, color: '#f59e0b' },
    { label: 'Savings', value: saves, color: '#16a34a' },
  ];
  const R = 80, C = 2 * Math.PI * R;
  let acc = 0, circles = '';
  for (const p of parts) {
    const frac = p.value / total;
    circles += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="' + p.color + '" stroke-width="34" stroke-dasharray="' + (frac * C).toFixed(1) + ' ' + C.toFixed(1) + '" stroke-dashoffset="' + (-acc * C).toFixed(1) + '"/>';
    acc += frac;
  }
  const legend = parts.map((p) =>
    '<li><span class="dot" style="background:' + p.color + '"></span>' + p.label + ' — <strong>' + money(p.value) + '</strong> (' + (p.value / total * 100).toFixed(1) + '%)</li>'
  ).join('');
  return '<div class="donut-wrap"><svg viewBox="0 0 200 200" role="img" aria-label="Budget split">' + circles
    + '<text x="100" y="96" text-anchor="middle" font-size="14" fill="#475569">Monthly</text>'
    + '<text x="100" y="116" text-anchor="middle" font-size="14" fill="#475569">split</text></svg>'
    + '<ul class="legend">' + legend + '</ul></div>';
}
