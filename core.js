/* مختبر الفيزياء الافتراضي — النواة: التنقل، الضوابط، المخططات، جدول القياسات، أدوات الرسم */
var LAB = (function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const UNITS = ['الحركة والتحريك', 'الكهرباء والمغناطيسية', 'الأمواج المستقرة', 'الإلكترونيات والجسم الصلب', 'الفيزياء الفلكية', 'إثراء: تجارب من مناهج عربية أخرى'];
  const UNOTE = { 6: 'دروس إثرائية من خارج المنهاج السوري. مبدأ باسكال في الدرس 4، والفعل الكهرضوئي في الدرس 18، وقوانين كبلر في الدرس 21.' };
  const lessons = [];
  const PAL = {
    light: { bg: '#fbfcfe', ink: '#13213c', mute: '#566479', line: '#d8dfea', grid: '#e7ecf4', blue: '#1f5fbf', cu: '#d4561e', ok: '#16794a', red: '#c9302c', vio: '#7b3fbf', panel: '#f3f6fb', water: 'rgba(52,130,220,.22)', metal: '#8d99ab', paper: '#ffffff' },
    dark: { bg: '#0f1828', ink: '#e6ecf6', mute: '#97a5bb', line: '#2a3853', grid: '#1b263a', blue: '#6ea4ff', cu: '#ff8a4c', ok: '#4fd08b', red: '#ff6b66', vio: '#b98cff', panel: '#131c2d', water: 'rgba(80,160,255,.25)', metal: '#7d8ba1', paper: '#0c1320' }
  };
  function isDark() {
    const t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark') return true; if (t === 'light') return false;
    return matchMedia('(prefers-color-scheme: dark)').matches;
  }
  let C = PAL.light;

  /* ---------- تنسيق الأعداد ---------- */
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function fmt(v, d) {
    if (v === undefined || v === null || isNaN(v)) return '—';
    if (!isFinite(v)) return '∞';
    d = d === undefined ? 3 : d;
    const a = Math.abs(v);
    if (a !== 0 && (a < 1e-3 || a >= 1e6)) {
      const [m, e] = v.toExponential(Math.max(1, d - 1)).split('e');
      return m + '×10' + String(+e).split('').map(ch => SUP[ch]).join('');
    }
    return (+v.toFixed(d)).toString();
  }

  /* ---------- أدوات الرسم على اللوحة ---------- */
  function Draw(ctx) {
    const D = {
      ctx,
      line(x1, y1, x2, y2, col, w, dash) { ctx.save(); ctx.strokeStyle = col || C.ink; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
      poly(pts, col, w, close, fill) { ctx.save(); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (close) ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; ctx.stroke(); } ctx.restore(); },
      arrow(x1, y1, x2, y2, col, w, label) {
        const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
        const a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(11, L * 0.45);
        ctx.save(); ctx.strokeStyle = ctx.fillStyle = col || C.cu; ctx.lineWidth = w || 2.5;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4)); ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
        ctx.restore(); if (label) D.text(label, x2 + 8 * Math.cos(a) , y2 + 8 * Math.sin(a) - 4, col, 14, Math.cos(a) >= 0 ? 'left' : 'right');
      },
      circle(x, y, r, stroke, fill, w) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r), 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.5; ctx.stroke(); } ctx.restore(); },
      rect(x, y, w, h, stroke, fill, lw, r) { ctx.save(); ctx.beginPath(); if (r && ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); } ctx.restore(); },
      text(s, x, y, col, size, align, bold) { ctx.save(); ctx.fillStyle = col || C.ink; ctx.font = (bold ? '600 ' : '500 ') + (size || 14) + 'px "IBM Plex Sans Arabic",system-ui,sans-serif'; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.direction = /[؀-ۿ]/.test(s) ? 'rtl' : 'ltr'; ctx.fillText(s, x, y); ctx.restore(); },
      tag(s, x, y, col, size) { ctx.save(); ctx.font = '600 ' + (size || 13) + 'px "IBM Plex Sans Arabic",system-ui,sans-serif'; ctx.direction = /[؀-ۿ]/.test(s) ? 'rtl' : 'ltr'; const w = ctx.measureText(s).width + 12; ctx.restore(); D.rect(x - w / 2, y - 11, w, 22, null, C.bg, 1, 6); D.text(s, x, y, col || C.ink, size || 13, 'center', true); },
      spring(x1, y1, x2, y2, n, wid, col) {
        const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux, e = Math.min(14, L * 0.12), pts = [[x1, y1], [x1 + ux * e, y1 + uy * e]];
        for (let i = 0; i < n * 2; i++) { const s = e + (L - 2 * e) * (i + 0.5) / (n * 2), sg = i % 2 ? -1 : 1; pts.push([x1 + ux * s + px * wid * sg, y1 + uy * s + py * wid * sg]); }
        pts.push([x2 - ux * e, y2 - uy * e], [x2, y2]); D.poly(pts, col || C.metal, 2);
      },
      hatch(x, y, w, col) { D.line(x, y, x + w, y, col || C.ink, 2); for (let i = 0; i < w; i += 9) D.line(x + i, y, x + i + 7, y - 7, col || C.mute, 1); },
      ground(x, y, w) { D.line(x, y, x + w, y, C.ink, 2); for (let i = 0; i < w; i += 9) D.line(x + i, y, x + i - 7, y + 7, C.mute, 1); }
    };
    return D;
  }

  /* ---------- المخططات ---------- */
  function setupCanvas(cv) {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height));
    if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { ctx, W: w, H: h };
  }
  function niceTicks(a, b, n) {
    const span = b - a || 1, step0 = span / n, p = Math.pow(10, Math.floor(Math.log10(step0))), m = step0 / p;
    const step = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, out = [];
    for (let v = Math.ceil(a / step) * step; v <= b + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  }
  // يرسم محاور ونقاطًا/خطوطًا: series = [{c, pts:[[x,y]], dots, w}]
  function plotXY(cv, series, o) {
    const { ctx, W, H } = setupCanvas(cv); ctx.clearRect(0, 0, W, H);
    const D = Draw(ctx); const R = 12, T = 10, B = 26;
    let xs = [], ys = []; series.forEach(s => s.pts.forEach(p => { if (isFinite(p[0]) && isFinite(p[1])) { xs.push(p[0]); ys.push(p[1]); } }));
    let x0 = o.xmin !== undefined ? o.xmin : Math.min(...xs, o.x0incl ? 0 : Infinity), x1 = o.xmax !== undefined ? o.xmax : Math.max(...xs);
    let y0 = o.ymin !== undefined ? o.ymin : Math.min(...ys, o.y0incl ? 0 : Infinity), y1 = o.ymax !== undefined ? o.ymax : Math.max(...ys, o.y0incl ? 0 : -Infinity);
    if (!isFinite(x0) || !isFinite(x1)) { x0 = 0; x1 = 1; } if (!isFinite(y0) || !isFinite(y1)) { y0 = -1; y1 = 1; }
    if (x1 - x0 < 1e-12) { x1 = x0 + 1; } if (y1 - y0 < 1e-12) { const m = Math.abs(y0) || 1; y0 -= m * 0.5; y1 += m * 0.5; }
    if (o.ymin === undefined || o.ymax === undefined) { const pad = (y1 - y0) * 0.08; if (o.ymin === undefined) y0 -= pad; if (o.ymax === undefined) y1 += pad; }
    const small = W < 420, yt = niceTicks(y0, y1, small ? 3 : 5);
    ctx.font = '500 11px system-ui'; const L = 12 + Math.max(28, ...yt.map(v => ctx.measureText(fmt(v, 3)).width)), pw = W - L - R, ph = H - T - B;
    const X = x => L + (x - x0) / (x1 - x0) * pw, Y = y => T + (1 - (y - y0) / (y1 - y0)) * ph;
    yt.forEach(v => { D.line(L, Y(v), L + pw, Y(v), C.grid, 1); D.text(fmt(v, 3), L - 5, Y(v), C.mute, 11, 'right'); });
    niceTicks(x0, x1, small ? 4 : 7).forEach(v => { D.line(X(v), T, X(v), T + ph, C.grid, 1); D.text(fmt(v, 3), X(v), T + ph + 12, C.mute, 11); });
    if (y0 < 0 && y1 > 0) D.line(L, Y(0), L + pw, Y(0), C.mute, 1);
    D.rect(L, T, pw, ph, C.line, null, 1);
    ctx.save(); ctx.beginPath(); ctx.rect(L, T, pw, ph); ctx.clip();
    series.forEach(s => {
      if (s.bars) { s.pts.forEach(p => D.line(X(p[0]), Y(y0), X(p[0]), Y(p[1]), s.c, s.w || 2)); return; }
      if (s.dots) s.pts.forEach(p => D.circle(X(p[0]), Y(p[1]), 4, s.c, s.c));
      else if (s.pts.length) { ctx.strokeStyle = s.c; ctx.lineWidth = s.w || 2; if (s.dash) ctx.setLineDash(s.dash); else ctx.setLineDash([]); ctx.beginPath(); let st = false; s.pts.forEach(p => { if (!isFinite(p[1])) { st = false; return; } st ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); st = true; }); ctx.stroke(); }
    });
    if (o.mark) o.mark.forEach(m => { D.line(X(m.x), T, X(m.x), T + ph, m.c || C.cu, 1.5, [5, 4]); if (m.t) D.tag(m.t, Math.min(Math.max(X(m.x), L + 40), L + pw - 40), T + 14, m.c || C.cu, 12); });
    ctx.restore();
    if (o.xl) D.text(o.xl, L + pw - 4, T + ph - 10, C.mute, 12, 'right');
    if (o.yl) D.text(o.yl, L + 6, T + 10, C.mute, 12, 'left');
    return { X, Y, D };
  }

  /* ---------- حالة الدرس الحالي ---------- */
  let cur = null, sim = null, P = {}, graphs = [], rows = {}, running = true, speed = 1, simT = 0, mode = null, meta = [], tab = 'exp', selExp = -1;
  const stageCv = $('stage');
  const rk = () => cur.id + (cur.colsBy ? ':' + mode : '');
  function setCols() {
    if (cur.colsBy) cur.cols = cur.colsBy[mode];
    $('fx').innerHTML = $('fy').innerHTML = colOpts();
    const f = (cur.fitBy && cur.fitBy[mode]) || cur.fit;
    if (f) { $('fx').value = f[0]; $('fy').value = f[1]; } else if (cur.cols.length > 1) { $('fx').value = cur.cols[0][0] + '|x'; $('fy').value = cur.cols[cur.cols.length - 1][0] + '|x'; }
  }

  function graph(title, series, opt) {
    opt = opt || {};
    const box = document.createElement('div'); box.className = 'gbox';
    box.innerHTML = '<h4><span class="gt">' + esc(title) + '</span>' + series.map(s => '<i style="--c:' + C[s[1]] + '">' + esc(s[0]) + '</i>').join('') + '</h4><div class="gfig"><canvas></canvas></div>';
    $('graphs').appendChild(box);
    const cv = box.querySelector('canvas');
    const g = {
      box, data: series.map(() => []), opt,
      push(t, vals) { t *= (g.opt.ts || 1); vals.forEach((v, i) => { const d = g.data[i]; d.push([t, v]); while (d.length && d[0][0] < t - (g.opt.win || 8)) d.shift(); }); },
      set(i, pts) { g.data[i] = pts; },
      clear() { g.data = series.map(() => []); },
      draw() {
        if (!box.offsetParent) return;
        const o = Object.assign({}, g.opt);
        if (g.opt.win) { const tl = Math.max(simT * (g.opt.ts || 1), g.opt.win); o.xmin = tl - g.opt.win; o.xmax = tl; }
        plotXY(cv, g.data.map((d, i) => ({ c: C[series[i][1]], pts: d, dots: series[i][2] === 'dots', bars: series[i][2] === 'bars', dash: series[i][2] === 'dash' ? [6, 4] : null })), o);
      },
      show(on) { box.style.display = on ? '' : 'none'; }
    };
    graphs.push(g); return g;
  }

  function ctlEl(html) { const d = document.createElement('div'); d.innerHTML = html; const el = d.firstElementChild; $('ctl').appendChild(el); return el; }
  const api = {
    C: () => C, fmt, P: () => P,
    head(t) { ctlEl('<h3>' + esc(t) + '</h3>'); },
    slider(key, label, min, max, step, val, unit, digits) {
      P[key] = val; meta.push({ key, label, kind: 's', min, max, unit, digits });
      const el = ctlEl('<div class="sl" data-k="' + key + '"><label><span>' + esc(label) + '</span><output></output></label><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-label="' + esc(label) + '"></div>');
      const inp = el.querySelector('input'), out = el.querySelector('output');
      const show = () => { out.textContent = fmt(P[key], digits === undefined ? 3 : digits) + (unit ? ' ' + unit : ''); };
      inp.addEventListener('input', () => { P[key] = +inp.value; show(); if (sim.change) sim.change(key); });
      el._set = v => { P[key] = v; inp.value = v; show(); }; show(); return el;
    },
    select(key, label, opts, val) {
      P[key] = val; meta.push({ key, label, kind: 'c', opts });
      const el = ctlEl('<div class="sl" data-k="' + key + '"><label><span>' + esc(label) + '</span></label><select aria-label="' + esc(label) + '">' + opts.map(o => '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>').join('') + '</select></div>');
      const s = el.querySelector('select'); s.value = val;
      s.addEventListener('change', () => { P[key] = isNaN(+s.value) ? s.value : +s.value; if (sim.change) sim.change(key); });
      el._set = v => { P[key] = v; s.value = v; }; return el;
    },
    toggle(key, label, val) {
      P[key] = val; meta.push({ key, label, kind: 't' });
      const el = ctlEl('<label class="tg" data-k="' + key + '"><input type="checkbox"' + (val ? ' checked' : '') + '><span>' + esc(label) + '</span></label>');
      const c = el.querySelector('input'); c.addEventListener('change', () => { P[key] = c.checked; if (sim.change) sim.change(key); });
      el._set = v => { P[key] = v; c.checked = !!v; }; return el;
    },
    button(label, fn, ghost, key) { const el = ctlEl('<button class="btn' + (ghost ? ' ghost' : '') + '"' + (key ? ' data-k="' + key + '"' : '') + '>' + esc(label) + '</button>'); el.addEventListener('click', fn); return el; },
    readouts(list) { // [[key,label,unit,digits]]
      const el = ctlEl('<dl class="ro">' + list.map(r => '<dt>' + esc(r[1]) + '</dt><dd data-r="' + r[0] + '">—</dd>').join('') + '</dl>');
      const map = {}; list.forEach(r => map[r[0]] = r);
      return { el, set(k, v) { const d = el.querySelector('[data-r="' + k + '"]'); if (d) d.textContent = (typeof v === 'string' ? v : fmt(v, map[k][3] === undefined ? 3 : map[k][3])) + (map[k][2] && typeof v !== 'string' ? ' ' + map[k][2] : ''); } };
    },
    show(keys, on) { keys.forEach(k => { const el = $('ctl').querySelector('[data-k="' + k + '"]'); if (el) el.style.display = on ? '' : 'none'; }); },
    graph, plotXY,
    t: () => simT,
    mode: () => mode,
    record(row) { const r = rows[rk()] || (rows[rk()] = []); r.push(row); renderTable(); }
  };

  /* ---------- الجدول والملاءمة الخطية ---------- */
  const TR = { x: [v => v, s => s], x2: [v => v * v, s => s + '²'], sqrt: [v => Math.sqrt(v), s => '√' + s], inv: [v => 1 / v, s => '1/' + s], inv2: [v => 1 / (v * v), s => '1/' + s + '²'], ln: [v => Math.log(v), s => 'ln ' + s] };
  function colOpts() { const o = []; cur.cols.forEach(c => Object.keys(TR).forEach(t => o.push('<option value="' + c[0] + '|' + t + '">' + esc(TR[t][1](c[1])) + (c[2] ? ' (' + esc(c[2]) + (t === 'x' ? '' : t === 'x2' ? '²' : t === 'sqrt' ? '½' : t === 'inv' ? '⁻¹' : t === 'ln' ? '' : '⁻²') + ')' : '') + '</option>'))); return o.join(''); }
  function renderTable() {
    const r = rows[rk()] || [];
    $('tbl').innerHTML = '<thead><tr><th>#</th>' + cur.cols.map(c => '<th>' + esc(c[1]) + (c[2] ? ' (' + esc(c[2]) + ')' : '') + '</th>').join('') + '<th></th></tr></thead><tbody>' +
      (r.length ? r.map((row, i) => '<tr><td>' + (i + 1) + '</td>' + cur.cols.map(c => '<td>' + esc(fmt(row[c[0]], 4)) + '</td>').join('') + '<td><button data-del="' + i + '" aria-label="احذف السطر">✕</button></td></tr>').join('') :
        '<tr><td colspan="' + (cur.cols.length + 2) + '" class="empty" style="direction:rtl;text-align:right">اضبط المتغيرات ثم اضغط «سجّل قياسًا». سجّل خمسة قياسات على الأقل لترسم العلاقة.</td></tr>') + '</tbody>';
    drawFit();
  }
  function drawFit() {
    const r = rows[rk()] || [], fx = $('fx').value.split('|'), fy = $('fy').value.split('|');
    const pts = r.map(row => [TR[fx[1]][0](row[fx[0]]), TR[fy[1]][0](row[fy[0]])]).filter(p => isFinite(p[0]) && isFinite(p[1]));
    const ser = [{ c: C.blue, pts, dots: true }]; let res = 'سجّل نقطتين على الأقل لحساب الميل.';
    if (pts.length >= 2) {
      const n = pts.length, sx = pts.reduce((a, p) => a + p[0], 0), sy = pts.reduce((a, p) => a + p[1], 0), sxx = pts.reduce((a, p) => a + p[0] * p[0], 0), sxy = pts.reduce((a, p) => a + p[0] * p[1], 0), syy = pts.reduce((a, p) => a + p[1] * p[1], 0);
      const den = n * sxx - sx * sx;
      if (Math.abs(den) > 1e-30) {
        const a = (n * sxy - sx * sy) / den, b = (sy - a * sx) / n, rr = (n * sxy - sx * sy) / Math.sqrt(den * (n * syy - sy * sy) || 1);
        const xmin = Math.min(0, ...pts.map(p => p[0])), xmax = Math.max(...pts.map(p => p[0]));
        ser.push({ c: C.cu, pts: [[xmin, a * xmin + b], [xmax, a * xmax + b]], w: 1.5 });
        res = 'المستقيم الأنسب: الميل <b>' + esc(fmt(a, 4)) + '</b>، والتقاطع مع المحور العمودي <b>' + esc(fmt(b, 4)) + '</b>، ومعامل الارتباط <b>r = ' + esc(fmt(rr, 4)) + '</b>' + (Math.abs(rr) > 0.995 ? ' — العلاقة خطية.' : '');
      } else res = 'غيّر المتغير المستقل بين القياسات.';
    }
    plotXY($('fit'), ser, { x0incl: true, y0incl: true, xl: $('fx').selectedOptions[0]?.textContent || '', yl: $('fy').selectedOptions[0]?.textContent || '' });
    $('fitres').innerHTML = res;
  }
  $('tbl').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (b) { rows[rk()].splice(+b.dataset.del, 1); renderTable(); } });
  $('fx').addEventListener('change', drawFit); $('fy').addEventListener('change', drawFit);
  $('rec').addEventListener('click', () => { if (sim && sim.sample) api.record(sim.sample()); });
  $('clr').addEventListener('click', () => { rows[rk()] = []; renderTable(); });
  $('copy').addEventListener('click', () => {
    const r = rows[rk()] || [], txt = [cur.cols.map(c => c[1] + (c[2] ? ' (' + c[2] + ')' : '')).join('\t')].concat(r.map(row => cur.cols.map(c => row[c[0]]).join('\t'))).join('\n');
    const b = $('copy'); navigator.clipboard.writeText(txt).then(() => { b.textContent = 'نُسخ ✓'; setTimeout(() => b.textContent = 'انسخ الجدول', 1500); }, () => { b.textContent = 'تعذّر النسخ'; setTimeout(() => b.textContent = 'انسخ الجدول', 1500); });
  });

  /* ---------- التجارب ---------- */
  function renderExps() {
    $('exps').innerHTML = cur.exps.map((e, i) => '<li><button data-e="' + i + '" aria-pressed="false"><b>' + (i + 1) + '</b><span>' + esc(e.t) + '</span></button></li>').join('');
    $('laws').innerHTML = (cur.laws || []).map(l => '<div>' + esc(l[0]) + (l[1] ? ' &nbsp;<small>' + esc(l[1]) + '</small>' : '') + '</div>').join('');
    $('how').className = 'how';
  }
  $('exps').addEventListener('click', ev => {
    const b = ev.target.closest('[data-e]'); if (!b) return; const e = cur.exps[+b.dataset.e];
    $('exps').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    applySet(e.mode, e.set); selExp = +b.dataset.e;
    if (e.fit) { $('fx').value = e.fit[0]; $('fy').value = e.fit[1]; }
    if (e.clear !== false && e.fit) { rows[rk()] = []; }
    renderTable();
    const ec = (cur.ec || [])[selExp];
    $('how').innerHTML = '<b>' + esc(e.t) + '</b><ol>' + e.how.map(h => '<li>' + esc(h) + '</li>').join('') + '</ol>' + (ec ? '<p style="margin:8px 0 0"><b>الاستنتاج:</b> ' + esc(ec) + '</p>' : '');
    renderConcl();
    $('how').className = 'how on';
    if (sim.reset) sim.reset(); simT = 0; graphs.forEach(g => g.clear());
  });

  function applySet(m, set) {
    if (m) setMode(m);
    if (set) Object.keys(set).forEach(k => { const el = $('ctl').querySelector('[data-k="' + k + '"]'); if (el && el._set) el._set(set[k]); else P[k] = set[k]; if (sim.change) sim.change(k); });
  }

  /* ---------- عناصر الدرس: النظرية، المتغيرات، الاستنتاج، الأسئلة، التقييم ---------- */
  const para = arr => (arr || []).map(t => t.startsWith('## ') ? '<h4>' + esc(t.slice(3)) + '</h4>' : t.startsWith('- ') ? '<ul><li>' + esc(t.slice(2)) + '</li></ul>' : '<p>' + esc(t) + '</p>').join('').replace(/<\/ul><ul>/g, '');
  function renderVars() {
    const vis = k => { const el = $('ctl').querySelector('[data-k="' + k + '"]'); return el && el.style.display !== 'none'; };
    const rowsH = meta.filter(m => vis(m.key)).map(m => {
      const range = m.kind === 's' ? fmt(m.min, 4) + ' … ' + fmt(m.max, 4) + (m.unit ? ' ' + m.unit : '') : m.kind === 'c' ? m.opts.map(o => o[1]).join(' / ') : 'نعم / لا';
      let v = P[m.key]; v = m.kind === 's' ? fmt(v, m.digits === undefined ? 3 : m.digits) + (m.unit ? ' ' + m.unit : '') : m.kind === 'c' ? ((m.opts.find(o => String(o[0]) === String(v)) || [0, v])[1]) : (v ? 'نعم' : 'لا');
      return '<tr><td>' + esc(m.label) + '</td><td>' + (m.kind === 's' ? 'منزلق' : m.kind === 'c' ? 'اختيار' : 'مفتاح') + '</td><td style="direction:rtl;white-space:normal;min-width:160px">' + esc(range) + '</td><td>' + esc(v) + '</td></tr>';
    });
    $('vars').innerHTML = '<thead><tr><th>المتغير</th><th>النوع</th><th>المجال</th><th>القيمة الحالية</th></tr></thead><tbody>' + rowsH.join('') + '</tbody>';
  }
  function renderConcl() {
    const ec = (cur.ec || [])[selExp], e = cur.exps[selExp];
    $('concl').innerHTML = (ec ? '<h4>استنتاج التجربة المختارة: ' + esc(e.t) + '</h4><p>' + esc(ec) + '</p>' : '') + '<h4>الاستنتاج العام للدرس</h4>' + para(cur.concl) +
      (cur.ec ? '<h4>استنتاجات التجارب</h4><ol>' + cur.exps.map((x, i) => cur.ec[i] ? '<li><b>' + esc(x.t) + ':</b> ' + esc(cur.ec[i]) + '</li>' : '').join('') + '</ol>' : '');
  }
  const num = s => +String(s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g, '.').replace(/\s/g, '').replace(/[×x]10\^?/i, 'e');
  function renderQs() {
    $('qs').innerHTML = (cur.qs || []).map((q, i) => '<li data-q="' + i + '"><div>' + esc(q.q) + '</div><div class="qrow">' + (q.set || q.mode ? '<button type="button" class="btn ghost" data-apply="' + i + '">طبّق في المحاكاة</button>' : '') + '<input inputmode="decimal" aria-label="الجواب" placeholder="جوابك"><span>' + esc(q.u || '') + '</span><button type="button" class="btn" data-check="' + i + '">تحقق</button></div><div class="fb"></div></li>').join('') || '<p class="hint">لا أسئلة بعد.</p>';
  }
  $('qs').addEventListener('click', ev => {
    const a = ev.target.closest('[data-apply]'), c = ev.target.closest('[data-check]');
    if (a) { const q = cur.qs[+a.dataset.apply]; applySet(q.mode, q.set); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    if (c) {
      const li = c.closest('li'), q = cur.qs[+c.dataset.check], v = num(li.querySelector('input').value), fb = li.querySelector('.fb'), tol = q.tol || 0.03;
      const ok = isFinite(v) && String(li.querySelector('input').value).trim() !== '' && (q.a === 0 ? Math.abs(v) < 1e-9 : Math.abs(v - q.a) / Math.abs(q.a) <= tol);
      fb.className = 'fb on ' + (ok ? 'ok' : 'no');
      fb.textContent = (ok ? 'صحيح. ' : isFinite(v) ? 'ليس بعد. الجواب الصحيح ' + fmt(q.a, 4) + ' ' + (q.u || '') + '. ' : 'اكتب عددًا. ') + (q.ex || '');
    }
  });
  function renderQuiz() {
    const Q = cur.quiz || []; let best = null; try { best = localStorage.getItem('physlab-quiz-' + cur.id); } catch (e) { }
    $('quiz').className = ''; $('quiz').innerHTML = Q.length ? Q.map((q, i) => '<fieldset><legend>' + (i + 1) + '. ' + esc(q.q) + '</legend>' + q.o.map((o, j) => '<label><input type="radio" name="q' + i + '" value="' + j + '"><span>' + esc(o) + '</span></label>').join('') + '<p class="qex">' + esc(q.ex || '') + '</p></fieldset>').join('') +
      '<div class="tbar"><button class="btn" type="submit">صحّح الاختبار</button><button class="btn ghost" type="button" id="qreset">أعد الاختبار</button></div><div class="score" id="qscore">' + (best !== null ? 'أفضل نتيجة سابقة: ' + esc(best) + ' من ' + Q.length : '') + '</div>' : '<p class="hint">لا اختبار بعد.</p>';
  }
  $('quiz').addEventListener('submit', ev => {
    ev.preventDefault(); const Q = cur.quiz || []; let sc = 0;
    Q.forEach((q, i) => { const sel = $('quiz').querySelector('input[name="q' + i + '"]:checked'); $('quiz').querySelectorAll('input[name="q' + i + '"]').forEach(inp => { const lab = inp.closest('label'); lab.classList.toggle('right', +inp.value === q.c); lab.classList.toggle('wrong', inp.checked && +inp.value !== q.c); }); if (sel && +sel.value === q.c) sc++; });
    $('quiz').className = 'done';
    let best = 0; try { best = Math.max(sc, +(localStorage.getItem('physlab-quiz-' + cur.id) || 0)); localStorage.setItem('physlab-quiz-' + cur.id, best); } catch (e) { best = sc; }
    $('qscore').textContent = 'نتيجتك: ' + sc + ' من ' + Q.length + (sc === Q.length ? ' — ممتاز!' : sc >= Q.length * 0.6 ? ' — جيد، راجع الأسئلة الخاطئة.' : ' — راجع النظرية والقوانين ثم أعد المحاولة.') + ' (أفضل نتيجة: ' + best + ')';
  });
  $('quiz').addEventListener('click', ev => { if (ev.target.id === 'qreset') renderQuiz(); });
  function setTab(t) {
    tab = t; try { localStorage.setItem('physlab-tab', t); } catch (e) { }
    $('btabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    document.querySelectorAll('.pane').forEach(p => p.classList.toggle('on', p.dataset.p === t));
    if (t === 'vars') renderVars(); if (t === 'res') drawFit();
  }
  $('btabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) setTab(b.dataset.t); });
  $('ctl').addEventListener('input', () => { if (tab === 'vars') renderVars(); });
  $('ctl').addEventListener('change', () => { if (tab === 'vars') renderVars(); });

  /* ---------- الأنماط داخل الدرس ---------- */
  function setMode(m) {
    mode = m;
    $('modes').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
    if (sim && sim.onMode) sim.onMode(m);
    if (cur.colsBy) { setCols(); renderTable(); }
    if (tab === 'vars') renderVars();
    simT = 0; graphs.forEach(g => g.clear()); if (sim && sim.reset) sim.reset();
  }
  $('modes').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) setMode(b.dataset.m); });

  /* ---------- فتح درس ---------- */
  function open(id) {
    const L = lessons.find(l => l.id === id) || lessons[0]; cur = L;
    try { localStorage.setItem('physlab-last', L.id); } catch (e) { }
    $('units').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-selected', i + 1 === L.unit));
    $('lessons').querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.id === L.id));
    $('ltitle').textContent = L.n + '. ' + L.title; $('lsub').textContent = L.sub || '';
    $('lconcepts').innerHTML = L.concepts.map(c => '<span>' + esc(c) + '</span>').join('');
    $('ctl').innerHTML = ''; $('graphs').innerHTML = ''; graphs = []; P = {}; simT = 0; meta = []; selExp = -1;
    $('len').textContent = L.en || ''; $('lmeta').innerHTML = [['الصف', L.grade || 'الثالث الثانوي العلمي'], ['الوحدة', (L.unit) + '. ' + UNITS[L.unit - 1]], ['الدرس', L.n + '. ' + L.title]].map(x => '<div><dt>' + x[0] + ':</dt><dd>' + esc(x[1]) + '</dd></div>').join('');
    $('theory').innerHTML = para(L.theory) || '<p class="hint">' + esc(L.sub || '') + '</p>';
    $('graphs').className = 'graphs';
    $('modes').innerHTML = (L.modes || []).map(m => '<button data-m="' + m[0] + '" aria-pressed="false">' + esc(m[1]) + '</button>').join('');
    mode = L.modes ? L.modes[0][0] : null;
    setCols();
    sim = L.setup(api) || {};
    if (L.modes) setMode(mode);
    renderExps(); renderTable(); renderConcl(); renderQs(); renderQuiz(); setTab(tab);
    if (sim.reset) sim.reset();
  }

  /* ---------- حلقة الرسم ---------- */
  let last = performance.now(), frameN = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; frameN++;
    C = isDark() ? PAL.dark : PAL.light;
    if (sim) {
      if (running && sim.step) { const h = dt * speed, n = Math.max(1, Math.ceil(h / 0.002)); for (let i = 0; i < n; i++) { sim.step(h / n, simT); simT += h / n; } }
      if (sim.draw) { const { ctx, W, H } = setupCanvas(stageCv); ctx.clearRect(0, 0, W, H); sim.draw(Draw(ctx), W, H); }
      if (frameN % 2 === 0) graphs.forEach(g => g.draw());
    }
    requestAnimationFrame(frame);
  }
  $('play').addEventListener('click', () => { running = !running; $('play').textContent = running ? '⏸' : '▶'; $('play').setAttribute('aria-label', running ? 'إيقاف مؤقت' : 'تشغيل'); });
  $('reset').addEventListener('click', () => { simT = 0; graphs.forEach(g => g.clear()); if (sim && sim.reset) sim.reset(); });
  $('speed').addEventListener('change', e => speed = +e.target.value);
  // تفاعل الفأرة/اللمس مع المسرح
  function pos(e) { const r = stageCv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  stageCv.addEventListener('pointerdown', e => { if (sim && sim.down) { stageCv.setPointerCapture(e.pointerId); sim.down(...pos(e)); } });
  stageCv.addEventListener('pointermove', e => { if (sim && sim.move) sim.move(...pos(e), e.buttons > 0); });
  stageCv.addEventListener('pointerup', e => { if (sim && sim.up) sim.up(...pos(e)); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => drawFit());
  new MutationObserver(() => { if (cur) { C = isDark() ? PAL.dark : PAL.light; drawFit(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  new ResizeObserver(() => { if (cur) drawFit(); }).observe($('fit'));

  function start() {
    C = isDark() ? PAL.dark : PAL.light;
    lessons.sort((a, b) => a.n - b.n);
    $('units').innerHTML = UNITS.map((u, i) => '<button role="tab" data-u="' + (i + 1) + '">' + esc(u) + '</button>').join('');
    $('lessons').innerHTML = UNITS.map((u, i) => '<h3>' + esc(u) + '</h3>' + (UNOTE[i + 1] ? '<p class="unote">' + esc(UNOTE[i + 1]) + '</p>' : '') + lessons.filter(l => l.unit === i + 1).map(l => '<a href="#' + l.id + '" data-id="' + l.id + '"><b>' + l.n + '</b><span>' + esc(l.short || l.title) + '</span></a>').join('')).join('');
    $('units').addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (!b) return; const l = lessons.find(x => x.unit === +b.dataset.u); if (l) location.hash = l.id; });
    window.addEventListener('hashchange', () => open(location.hash.slice(1)));
    try { tab = localStorage.getItem('physlab-tab') || 'exp'; } catch (e) { }
    let first = location.hash.slice(1); if (!lessons.some(l => l.id === first)) { try { first = localStorage.getItem('physlab-last') || ''; } catch (e) { first = ''; } }
    open(first); requestAnimationFrame(frame);
  }
  return { add: l => lessons.push(l), content: (id, o) => { const l = lessons.find(x => x.id === id); if (l) Object.assign(l, o); }, start, fmt, Draw };
})();
