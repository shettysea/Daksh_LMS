/* Extra widgets for the media modules: charts, pivot, descriptive stats, sentiment. */
(function () {
  'use strict';
  var LMS = window.LMS, h = LMS.h, uid = LMS.uid, esc = LMS.esc || function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PAL = ['var(--btn, #023ff9)', 'var(--yellow, #f0b84a)', 'var(--ink)', '#bcbcbc', '#17734a', '#b4235a']; // brand colours first

  /* ---------- helpers ---------- */
  function parseCSV(text) {
    var rows = [], row = [], cur = '', q = false, i, c;
    text = String(text || '').replace(/\r/g, '');
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cur.trim()); cur = ''; }
      else if (c === '\n') { row.push(cur.trim()); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    row.push(cur.trim()); rows.push(row);
    return rows.filter(function (r) { return r.some(function (x) { return x !== ''; }); });
  }
  function num(x) { var t = String(x).replace(/[,₹$%\s]/g, ''); return t !== '' && isFinite(t) ? parseFloat(t) : NaN; }
  function isNumCol(rows, j) { var n = 0; for (var i = 1; i < rows.length; i++) { if (rows[i][j] === undefined || rows[i][j] === '') continue; if (isNaN(num(rows[i][j]))) return false; n++; } return n > 0; }
  function fmtN(n) { if (n === '' || n === undefined) return ''; if (typeof n !== 'number' || !isFinite(n)) return '-'; var a = Math.abs(n); return a >= 1000 ? Number(n.toFixed(0)).toLocaleString('en-IN') : String(Number(n.toFixed(2))); }
  function niceMax(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
  function short(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* ---------- SVG chart renderer ---------- */
  function drawChart(type, labels, series, o) {
    o = o || {};
    var W = 640, H = 360, L = 58, R = 16, T = 20, B = 62, pw = W - L - R, ph = H - T - B, s = [], i, j, g;
    var title = esc(o.title || 'Chart');
    function open() { return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + title + '" style="width:100%;height:auto;display:block;font-family:inherit">'; }
    if (!labels.length || !series.length) return '<p class="muted">Nothing to draw yet.</p>';
    if (type === 'pie') {
      var vals = series[0].values.map(function (v) { return Math.max(0, v); }), tot = vals.reduce(function (a, b) { return a + b; }, 0) || 1, a0 = -Math.PI / 2, cx = 170, cy = 180, r = 130;
      s.push(open());
      vals.forEach(function (v, k) {
        var a1 = a0 + v / tot * Math.PI * 2, x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        if (v / tot > 0.9999) s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PAL[k % 6] + '"/>');
        else if (v > 0) s.push('<path d="M' + cx + ',' + cy + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" fill="' + PAL[k % 6] + '" stroke="var(--card)" stroke-width="2"/>');
        a0 = a1;
      });
      labels.slice(0, 10).forEach(function (l, k) {
        var y = 40 + k * 28;
        s.push('<rect x="340" y="' + (y - 11) + '" width="14" height="14" rx="3" fill="' + PAL[k % 6] + '"/><text x="362" y="' + y + '" font-size="14" fill="var(--ink)">' + esc(short(l, 22)) + ' ' + (vals[k] / tot * 100).toFixed(0) + '%</text>');
      });
      return s.join('') + '</svg>';
    }
    var all = [], max, min = 0;
    series.forEach(function (se) { se.values.forEach(function (v) { if (isFinite(v)) all.push(v); }); });
    if (type === 'stacked') { max = 0; labels.forEach(function (_, k) { var t = 0; series.forEach(function (se) { t += Math.max(0, se.values[k] || 0); }); max = Math.max(max, t); }); }
    else max = Math.max.apply(null, all.concat([0]));
    if (type === 'line' || type === 'scatter') { var mn = Math.min.apply(null, all); if (o.zero === false && mn > 0) min = Math.floor(mn / niceMax(mn) * 10) / 10 * niceMax(mn) * 0; }
    var top = niceMax(max), ticks = 5;
    s.push(open());
    function yv(v) { return T + ph - (v - min) / (top - min) * ph; }
    for (i = 0; i <= ticks; i++) { var tv = min + (top - min) * i / ticks, ty = yv(tv); s.push('<line x1="' + L + '" y1="' + ty + '" x2="' + (W - R) + '" y2="' + ty + '" stroke="var(--line)"/><text x="' + (L - 8) + '" y="' + (ty + 4) + '" text-anchor="end" font-size="12" fill="var(--muted)">' + fmtN(tv) + '</text>'); }
    if (o.yTitle) s.push('<text x="14" y="' + (T + ph / 2) + '" font-size="12" fill="var(--muted)" transform="rotate(-90 14 ' + (T + ph / 2) + ')" text-anchor="middle">' + esc(o.yTitle) + '</text>');
    if (type === 'scatter') {
      var xs = series[0].xs, xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs); if (xmax === xmin) xmax = xmin + 1;
      var xt = niceMax(xmax - Math.min(0, xmin)); xmin = Math.min(0, xmin); xmax = xmin + xt;
      for (i = 0; i <= ticks; i++) { var xv = xmin + xt * i / ticks, tx = L + pw * i / ticks; s.push('<text x="' + tx + '" y="' + (T + ph + 18) + '" text-anchor="middle" font-size="12" fill="var(--muted)">' + fmtN(xv) + '</text>'); }
      series[0].values.forEach(function (v, k) { if (isFinite(v) && isFinite(xs[k])) s.push('<circle cx="' + (L + (xs[k] - xmin) / (xmax - xmin) * pw).toFixed(1) + '" cy="' + yv(v).toFixed(1) + '" r="5.5" fill="' + PAL[0] + '" fill-opacity=".75" stroke="var(--card)"/>'); });
      if (o.xTitle) s.push('<text x="' + (L + pw / 2) + '" y="' + (H - 8) + '" font-size="12" fill="var(--muted)" text-anchor="middle">' + esc(o.xTitle) + '</text>');
      return s.join('') + '</svg>';
    }
    var n = labels.length, band = pw / n, rot = n > 7;
    s.push('<line x1="' + L + '" y1="' + yv(0) + '" x2="' + (W - R) + '" y2="' + yv(0) + '" stroke="var(--muted)"/>');
    labels.forEach(function (l, k) {
      var cxk = L + band * (k + .5);
      s.push('<text x="' + cxk + '" y="' + (T + ph + 16) + '" font-size="12" fill="var(--muted)" text-anchor="' + (rot ? 'end' : 'middle') + '"' + (rot ? ' transform="rotate(-35 ' + cxk + ' ' + (T + ph + 16) + ')"' : '') + '>' + esc(short(l, rot ? 12 : 14)) + '</text>');
    });
    if (type === 'line') {
      series.forEach(function (se, si) {
        var pts = se.values.map(function (v, k) { return isFinite(v) ? [L + band * (k + .5), yv(v)] : null; }).filter(Boolean);
        s.push('<polyline fill="none" stroke="' + PAL[si % 6] + '" stroke-width="3" stroke-linejoin="round" points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>');
        pts.forEach(function (p) { s.push('<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="' + PAL[si % 6] + '" stroke="var(--card)" stroke-width="1.5"/>'); });
      });
    } else if (type === 'hbar') {
      return hbar(labels, series[0].values, o);
    } else {
      var ns = type === 'stacked' ? 1 : series.length, bw = Math.min(46, band * 0.78 / ns);
      labels.forEach(function (l, k) {
        var base = 0;
        series.forEach(function (se, si) {
          var v = Math.max(0, se.values[k] || 0), x, y0, hgt;
          if (type === 'stacked') { x = L + band * (k + .5) - bw / 2; y0 = yv(base + v); hgt = yv(base) - y0; base += v; }
          else { x = L + band * (k + .5) - bw * ns / 2 + si * bw; y0 = yv(v); hgt = yv(0) - y0; }
          s.push('<rect x="' + x.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + (bw - 2).toFixed(1) + '" height="' + Math.max(0, hgt).toFixed(1) + '" rx="3" fill="' + PAL[si % 6] + '"/>');
          if (ns === 1 && n <= 8 && type !== 'stacked') s.push('<text x="' + (x + (bw - 2) / 2).toFixed(1) + '" y="' + (y0 - 5).toFixed(1) + '" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">' + fmtN(v) + '</text>');
        });
      });
    }
    if (series.length > 1) series.forEach(function (se, si) { s.push('<rect x="' + (L + si * 120) + '" y="' + (H - 18) + '" width="12" height="12" rx="3" fill="' + PAL[si % 6] + '"/><text x="' + (L + si * 120 + 18) + '" y="' + (H - 8) + '" font-size="12" fill="var(--ink)">' + esc(short(se.name, 14)) + '</text>'); });
    else if (o.xTitle) s.push('<text x="' + (L + pw / 2) + '" y="' + (H - 6) + '" font-size="12" fill="var(--muted)" text-anchor="middle">' + esc(o.xTitle) + '</text>');
    return s.join('') + '</svg>';
  }
  function hbar(labels, values, o) {
    var W = 640, n = labels.length, rowH = 32, H = Math.max(120, n * rowH + 30), L = 130, R = 50, pw = W - L - R, max = niceMax(Math.max.apply(null, values.concat([0]))), s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.title || 'Bar chart') + '" style="width:100%;height:auto;display:block;font-family:inherit">');
    labels.forEach(function (l, k) {
      var y = 10 + k * rowH, w = Math.max(0, values[k]) / max * pw;
      s.push('<text x="' + (L - 8) + '" y="' + (y + 18) + '" font-size="13" text-anchor="end" fill="var(--ink)">' + esc(short(l, 18)) + '</text><rect x="' + L + '" y="' + y + '" width="' + w.toFixed(1) + '" height="24" rx="3" fill="' + PAL[0] + '"/><text x="' + (L + w + 6) + '" y="' + (y + 17) + '" font-size="12" font-weight="700" fill="var(--ink)">' + fmtN(values[k]) + '</text>');
    });
    return s.join('') + '</svg>';
  }
  LMS.drawChart = drawChart;

  /* static chart block */
  LMS.widget('chart', function (b) {
    var box = h('div', { class: 'chartbox', html: drawChart(b.type || 'bar', b.labels, b.series.map(function (x) { return { name: x.name, values: x.values, xs: x.xs }; }), { title: b.title, yTitle: b.yTitle, xTitle: b.xTitle }) });
    return h('div', { class: 'widget read' }, h('h4', null, b.title), box, b.note ? h('p', { class: 'muted', html: b.note }) : null);
  });

  /* interactive chart lab */
  LMS.widget('chartLab', function (b) {
    var ta = h('textarea', { 'aria-label': 'Data in CSV form', style: 'min-height:150px;font-family:var(--mono);font-size:.85rem' }); ta.value = b.csv;
    var selX = h('select'), selY = h('select'), selT = h('select'), selA = h('select'), box = h('div', { class: 'chartbox' }), msg = h('p', { class: 'take', 'aria-live': 'polite' });
    [['bar', 'Column chart'], ['hbar', 'Bar chart (horizontal)'], ['line', 'Line chart'], ['pie', 'Pie chart'], ['scatter', 'Scatter plot']].forEach(function (t) { selT.append(h('option', { value: t[0] }, t[1])); });
    [['sum', 'Total'], ['avg', 'Average'], ['count', 'Count']].forEach(function (t) { selA.append(h('option', { value: t[0] }, t[1])); });
    var rows = [];
    function load() {
      rows = parseCSV(ta.value); selX.replaceChildren(); selY.replaceChildren();
      if (!rows.length) return;
      rows[0].forEach(function (c, j) { selX.append(h('option', { value: j }, c)); if (isNumCol(rows, j)) selY.append(h('option', { value: j }, c)); });
      if (b.x && rows[0].indexOf(b.x) > -1) selX.value = rows[0].indexOf(b.x);
      if (b.y && rows[0].indexOf(b.y) > -1) selY.value = rows[0].indexOf(b.y);
      if (b.type) selT.value = b.type;
      draw();
    }
    function draw() {
      if (rows.length < 2 || !selY.options.length) { box.innerHTML = '<p class="muted">Add a header row and at least one numeric column.</p>'; msg.textContent = ''; return; }
      var jx = +selX.value, jy = +selY.value, t = selT.value, labels = [], vals = [], k, r;
      if (t === 'scatter') {
        if (!isNumCol(rows, jx)) { box.innerHTML = '<p class="muted">A scatter plot needs a number on both axes. Pick a numeric X column.</p>'; msg.textContent = ''; return; }
        var xs = []; for (k = 1; k < rows.length; k++) { var xx = num(rows[k][jx]), yy = num(rows[k][jy]); if (isFinite(xx) && isFinite(yy)) { xs.push(xx); vals.push(yy); } }
        box.innerHTML = drawChart('scatter', xs.map(String), [{ name: rows[0][jy], values: vals, xs: xs }], { title: rows[0][jy] + ' against ' + rows[0][jx], xTitle: rows[0][jx], yTitle: rows[0][jy] });
        var n = xs.length, mx = xs.reduce(function (a, c) { return a + c; }, 0) / n, my = vals.reduce(function (a, c) { return a + c; }, 0) / n, sxy = 0, sxx = 0, syy = 0;
        xs.forEach(function (x, i) { sxy += (x - mx) * (vals[i] - my); sxx += (x - mx) * (x - mx); syy += (vals[i] - my) * (vals[i] - my); });
        var rr = sxx && syy ? sxy / Math.sqrt(sxx * syy) : NaN;
        msg.textContent = 'Correlation r = ' + (isFinite(rr) ? rr.toFixed(2) : 'n/a') + '. Near +1 the points rise together, near 0 there is no straight-line link, near -1 one rises as the other falls. Correlation is not proof of cause.';
        return;
      }
      var groups = {}, order = [];
      for (k = 1; k < rows.length; k++) {
        r = rows[k]; var key = r[jx] === undefined || r[jx] === '' ? '(blank)' : r[jx];
        if (!groups[key]) { groups[key] = { s: 0, n: 0 }; order.push(key); }
        var v = num(r[jy]); groups[key].n++; if (isFinite(v)) groups[key].s += v;
      }
      labels = order; vals = order.map(function (key) { var g = groups[key]; return selA.value === 'sum' ? g.s : selA.value === 'avg' ? g.s / g.n : g.n; });
      box.innerHTML = drawChart(t, labels, [{ name: rows[0][jy], values: vals }], { title: rows[0][jy] + ' by ' + rows[0][jx], yTitle: (selA.options[selA.selectedIndex].text) + ' of ' + rows[0][jy], xTitle: rows[0][jx] });
      var tips = { pie: labels.length > 5 ? 'Pie warning: ' + labels.length + ' slices are hard to compare. Try a bar chart.' : 'A pie works only for parts of one whole with few slices.', line: 'A line chart suits ordered categories such as dates. If your X is not an order, use bars.', bar: 'Bars compare categories. Compare the heights, they start at zero.', hbar: 'Horizontal bars are best when labels are long.' };
      msg.textContent = tips[t] || '';
    }
    [selX, selY, selT, selA].forEach(function (s) { s.addEventListener('change', draw); });
    ta.addEventListener('input', load);
    function lab(t, el) { return h('label', null, t, el); }
    var w = h('div', { class: 'widget' }, h('h4', null, b.title), b.help ? h('p', { class: 'muted' }, b.help) : null, ta,
      h('div', { class: 'fields' }, lab('Chart type', selT), lab('Category or X column', selX), lab('Value or Y column', selY), lab('Summarise by', selA)), box, msg);
    load(); return w;
  });

  /* pivot table lab */
  LMS.widget('pivotLab', function (b) {
    var ta = h('textarea', { 'aria-label': 'Data in CSV form', style: 'min-height:150px;font-family:var(--mono);font-size:.85rem' }); ta.value = b.csv;
    var selR = h('select'), selC = h('select'), selV = h('select'), selA = h('select'), out = h('div', { 'aria-live': 'polite' }), rows = [];
    [['sum', 'Sum'], ['avg', 'Average'], ['count', 'Count'], ['max', 'Max'], ['min', 'Min']].forEach(function (t) { selA.append(h('option', { value: t[0] }, t[1])); });
    function load() {
      rows = parseCSV(ta.value); selR.replaceChildren(); selC.replaceChildren(h('option', { value: -1 }, '(none)')); selV.replaceChildren();
      if (!rows.length) return;
      rows[0].forEach(function (c, j) { selR.append(h('option', { value: j }, c)); selC.append(h('option', { value: j }, c)); if (isNumCol(rows, j)) selV.append(h('option', { value: j }, c)); });
      if (b.row && rows[0].indexOf(b.row) > -1) selR.value = rows[0].indexOf(b.row);
      if (b.col && rows[0].indexOf(b.col) > -1) selC.value = rows[0].indexOf(b.col);
      if (b.val && rows[0].indexOf(b.val) > -1) selV.value = rows[0].indexOf(b.val);
      draw();
    }
    function agg(list, how) { if (!list.length) return ''; var vs = list.filter(isFinite); if (how === 'count') return list.length; if (!vs.length) return ''; var s = vs.reduce(function (a, c) { return a + c; }, 0); return how === 'sum' ? s : how === 'avg' ? s / vs.length : how === 'max' ? Math.max.apply(null, vs) : Math.min.apply(null, vs); }
    function draw() {
      if (rows.length < 2 || !selV.options.length) { out.innerHTML = '<p class="muted">Add a header row and at least one numeric column.</p>'; return; }
      var jr = +selR.value, jc = +selC.value, jv = +selV.value, how = selA.value, rk = [], ck = [], cell = {}, rowAll = {}, colAll = {}, all = [], k, r;
      for (k = 1; k < rows.length; k++) {
        r = rows[k]; var a = r[jr] || '(blank)', c = jc > -1 ? (r[jc] || '(blank)') : 'Value', v = num(r[jv]);
        if (rk.indexOf(a) < 0) rk.push(a); if (ck.indexOf(c) < 0) ck.push(c);
        (cell[a + '\u0001' + c] = cell[a + '\u0001' + c] || []).push(v); (rowAll[a] = rowAll[a] || []).push(v); (colAll[c] = colAll[c] || []).push(v); all.push(v);
      }
      rk.sort(); ck.sort();
      var html = '<div class="tablewrap"><table><thead><tr><th>' + esc(rows[0][jr]) + (jc > -1 ? ' \\ ' + esc(rows[0][jc]) : '') + '</th>' + ck.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + (jc > -1 ? '<th>Grand total</th>' : '') + '</tr></thead><tbody>';
      rk.forEach(function (a) { html += '<tr><td><b>' + esc(a) + '</b></td>' + ck.map(function (c) { return '<td>' + fmtN(agg(cell[a + '\u0001' + c] || [], how)) + '</td>'; }).join('') + (jc > -1 ? '<td><b>' + fmtN(agg(rowAll[a], how)) + '</b></td>' : '') + '</tr>'; });
      if (jc > -1) html += '<tr><td><b>Grand total</b></td>' + ck.map(function (c) { return '<td><b>' + fmtN(agg(colAll[c], how)) + '</b></td>'; }).join('') + '<td><b>' + fmtN(agg(all, how)) + '</b></td></tr>';
      out.innerHTML = html + '</tbody></table></div>';
    }
    [selR, selC, selV, selA].forEach(function (s) { s.addEventListener('change', draw); }); ta.addEventListener('input', load);
    function lab(t, el) { return h('label', null, t, el); }
    var w = h('div', { class: 'widget' }, h('h4', null, b.title), b.help ? h('p', { class: 'muted' }, b.help) : null, ta,
      h('div', { class: 'fields' }, lab('Rows', selR), lab('Columns', selC), lab('Values', selV), lab('Summarise', selA)), out, b.takeaway ? h('p', { class: 'take' }, b.takeaway) : null);
    load(); return w;
  });

  /* descriptive statistics lab */
  LMS.widget('statsLab', function (b) {
    var ta = h('textarea', { 'aria-label': 'Numbers', style: 'min-height:80px' }); ta.value = b.values;
    var out = h('div', { 'aria-live': 'polite' });
    function q(sorted, p) { var idx = (sorted.length - 1) * p, lo = Math.floor(idx), hi = Math.ceil(idx); return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo); }
    function run() {
      var xs = ta.value.split(/[\s,;]+/).map(num).filter(isFinite);
      if (xs.length < 2) { out.innerHTML = '<p class="muted">Enter at least two numbers.</p>'; return; }
      var s = xs.slice().sort(function (a, c) { return a - c; }), n = s.length, sum = s.reduce(function (a, c) { return a + c; }, 0), mean = sum / n;
      var med = q(s, .5), q1 = q(s, .25), q3 = q(s, .75), iqr = q3 - q1, sd = Math.sqrt(s.reduce(function (a, c) { return a + (c - mean) * (c - mean); }, 0) / (n - 1));
      var cnt = {}, mode = [], best = 0; s.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; best = Math.max(best, cnt[v]); });
      if (best > 1) Object.keys(cnt).forEach(function (k) { if (cnt[k] === best) mode.push(k); });
      var lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr, outl = s.filter(function (v) { return v < lo || v > hi; });
      var cells = [['Count', n], ['Sum', sum], ['Mean', mean], ['Median', med], ['Mode', mode.length ? mode.join(', ') : 'none'], ['Min', s[0]], ['Max', s[n - 1]], ['Range', s[n - 1] - s[0]], ['Q1', q1], ['Q3', q3], ['IQR', iqr], ['Std deviation', sd]];
      var grid = h('div', { class: 'outs' }, cells.map(function (c) { return h('div', { class: 'out' }, h('span', { class: 'k' }, c[0]), h('strong', null, typeof c[1] === 'string' ? c[1] : fmtN(c[1]))); }));
      var verdict = outl.length ? 'Outliers by the 1.5 x IQR rule (below ' + fmtN(lo) + ' or above ' + fmtN(hi) + '): ' + outl.map(fmtN).join(', ') + '.' : 'No outliers by the 1.5 x IQR rule (fences ' + fmtN(lo) + ' to ' + fmtN(hi) + ').';
      var skew = mean > med * 1.1 ? 'The mean is well above the median, so a few large values pull it up. For typical performance, quote the median.' : mean < med * 0.9 ? 'The mean is below the median, so a few small values pull it down.' : 'Mean and median are close, so the data is fairly balanced.';
      out.replaceChildren(grid, h('p', { class: 'take' }, verdict + ' ' + skew));
    }
    ta.addEventListener('input', run); run();
    return h('div', { class: 'widget' }, h('h4', null, b.title), h('p', { class: 'muted' }, b.help || 'Edit the numbers, separated by commas, spaces or new lines.'), ta, out);
  });

  /* sentiment lab (lexicon based) */
  var POS = 'good great love loved amazing awesome excellent best fantastic brilliant superb happy fun nice wonderful perfect helpful smooth fast beautiful worth recommend impressed enjoy enjoyed favourite favorite win super mast zabardast badhiya shandar lit'.split(' ');
  var NEG = 'bad worst hate hated terrible awful poor boring slow broken waste disappointed disappointing useless scam fake angry annoying rude late cheap buggy crash crashed lag laggy refund fail failed horrible pathetic bakwas bekar faltu cringe'.split(' ');
  var NOT = ['not', 'no', 'never', "isn't", "wasn't", "don't", "didn't", "can't", 'nahi', 'nahin'];
  LMS.widget('sentimentLab', function (b) {
    var ta = h('textarea', { 'aria-label': 'Comments, one per line', style: 'min-height:170px' }); ta.value = b.comments;
    var out = h('div', { 'aria-live': 'polite' });
    function score(t) {
      var words = t.toLowerCase().replace(/[^a-z0-9'\s\u{1F300}-\u{1FAFF}\u2764]/gu, ' ').split(/\s+/).filter(Boolean), sc = 0, hits = [];
      words.forEach(function (w, i) {
        var p = POS.indexOf(w) > -1 ? 1 : NEG.indexOf(w) > -1 ? -1 : 0;
        if (/[\u{1F600}-\u{1F64F}\u2764\u{1F525}\u{1F44D}\u{1F60D}]/u.test(w)) p = /[\u{1F620}\u{1F621}\u{1F44E}\u{1F612}]/u.test(w) ? -1 : 1;
        if (!p) return;
        var neg = NOT.indexOf(words[i - 1]) > -1 || NOT.indexOf(words[i - 2]) > -1;
        sc += neg ? -p : p; hits.push((neg ? 'not ' : '') + w + (p > 0 ? ' (+1)' : ' (-1)'));
      });
      return { sc: sc, hits: hits };
    }
    function run() {
      var lines = ta.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), c = { Positive: 0, Neutral: 0, Negative: 0 };
      var rows = lines.map(function (t) { var r = score(t), lab = r.sc > 0 ? 'Positive' : r.sc < 0 ? 'Negative' : 'Neutral'; c[lab]++; return '<tr><td>' + esc(t) + '</td><td>' + r.sc + '</td><td><b>' + lab + '</b></td><td class="muted">' + esc(r.hits.join(', ') || 'no sentiment words') + '</td></tr>'; });
      var n = lines.length || 1, net = (c.Positive - c.Negative) / n * 100;
      out.innerHTML = '<div class="outs"><div class="out"><span class="k">Positive</span><strong>' + Math.round(c.Positive / n * 100) + '%</strong></div><div class="out"><span class="k">Neutral</span><strong>' + Math.round(c.Neutral / n * 100) + '%</strong></div><div class="out"><span class="k">Negative</span><strong>' + Math.round(c.Negative / n * 100) + '%</strong></div><div class="out"><span class="k">Net sentiment</span><strong>' + net.toFixed(0) + '</strong><small>% positive minus % negative</small></div></div>' +
        '<div class="tablewrap"><table><thead><tr><th>Comment</th><th>Score</th><th>Label</th><th>Words that counted</th></tr></thead><tbody>' + rows.join('') + '</tbody></table></div>';
    }
    ta.addEventListener('input', run); run();
    return h('div', { class: 'widget' }, h('h4', null, b.title), h('p', { class: 'muted' }, b.help || 'A simple word-list scorer. Edit the comments or add your own, one per line, and watch where it gets fooled.'), ta, out);
  });
})();
