/* الوحدة الرابعة: الإلكترونيات والجسم الصلب */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, F = LAB.fmt, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const e = 1.6e-19, me = 9.1e-31, h = 6.63e-34, c = 3e8, kB = 1.38e-23, hc_eVnm = 1240;
  const relabel = (ro, arr) => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); dts.forEach((d, i) => { const a = arr[i]; d.style.display = dds[i].style.display = a ? '' : 'none'; if (a) { d.textContent = a[0]; dds[i].textContent = a[1]; } }); };
  const ro5 = api => api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', ''], ['e', '—', '']]);
  // لون طول موجي مرئي (nm) تقريبي
  function wl2rgb(l, a) {
    let r = 0, g = 0, b = 0;
    if (l >= 380 && l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else if (l <= 780) { r = 1; }
    let f = l < 380 || l > 780 ? 0 : l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
    return 'rgba(' + Math.round(255 * r * f) + ',' + Math.round(255 * g * f) + ',' + Math.round(255 * b * f) + ',' + (a === undefined ? 1 : a) + ')';
  }
  function spectrumStrip(D, x, y, w, hgt, lines, absorb, C) {
    for (let i = 0; i < w; i++) { const l = 380 + 400 * i / w; D.line(x + i, y, x + i, y + hgt, absorb ? wl2rgb(l) : 'rgba(0,0,0,0)', 1.2); }
    if (!absorb) D.rect(x, y, w, hgt, null, '#05070c');
    lines.forEach(l => { if (l < 380 || l > 780) return; const xx = x + (l - 380) / 400 * w; D.line(xx, y, xx, y + hgt, absorb ? '#05070c' : wl2rgb(l), 2.5); });
    D.rect(x, y, w, hgt, C.line, null, 1);
    for (let l = 400; l <= 750; l += 50) { const xx = x + (l - 380) / 400 * w; D.line(xx, y + hgt, xx, y + hgt + 5, C.mute, 1); D.text(l + '', xx, y + hgt + 14, C.mute, 10); }
  }

  /* ===== 14. النماذج الذرية والطيوف ===== */
  const SPEC = { H: ['هيدروجين', [656.3, 486.1, 434.0, 410.2]], He: ['هيليوم', [447.1, 471.3, 492.2, 501.6, 587.6, 667.8, 706.5]], Na: ['صوديوم', [589.0, 589.6, 568.8, 498.3]], Hg: ['زئبق', [404.7, 435.8, 546.1, 577.0, 579.1]], Ne: ['نيون', [585.2, 588.2, 594.5, 614.3, 640.2, 650.7, 659.9, 692.9, 703.2]] };
  LAB.add({
    id: 'atom', unit: 4, n: 14, title: 'النماذج الذرية والطيوف', short: 'النماذج الذرية والطيوف',
    sub: 'تجربة رذرفورد، ونموذج بور لذرة الهيدروجين ومستويات الطاقة، وطيوف الإصدار والامتصاص للعناصر.',
    concepts: ['النموذج الذري', 'نموذج رذرفورد', 'نموذج بور', 'مستويات الطاقة', 'انتقال الإلكترونات', 'الطيف الذري', 'طيف الإصدار والامتصاص'],
    modes: [['bohr', 'نموذج بور'], ['spec', 'طيوف العناصر'], ['ruth', 'تجربة رذرفورد']],
    laws: [['E_n = −13.6 / n²  (eV)', 'سويات الطاقة في ذرة الهيدروجين'], ['r_n = n² · 0.053 nm', 'أنصاف أقطار مدارات بور'], ['ΔE = E_i − E_f = h f = h c / λ', 'طاقة الفوتون الصادر'], ['1/λ = R_H (1/n_f² − 1/n_i²) ,  R_H ≈ 1.097×10⁷ m⁻¹', 'علاقة ريدبرغ'], ['λ (nm) ≈ 1240 / ΔE (eV)', '']],
    cols: [['ni', 'n_i', ''], ['nf', 'n_f', ''], ['dE', 'ΔE', 'eV'], ['lam', 'λ', 'nm']],
    colsBy: { bohr: [['ni', 'n_i', ''], ['nf', 'n_f', ''], ['dE', 'ΔE', 'eV'], ['lam', 'λ', 'nm']], spec: [['lam', 'λ', 'nm']], ruth: [['b', 'بارامتر التصادم b', 'fm'], ['th', 'زاوية الانحراف θ', '°']] },
    fitBy: { bohr: ['ni|inv2', 'lam|inv'], spec: ['lam|x', 'lam|x'], ruth: ['b|x', 'th|x'] },
    exps: [
      { t: 'دراسة أطياف إصدار الغازات', mode: 'spec', set: { el: 'H', abs: false }, how: ['أنبوب تفريغ فيه غاز عنصر واحد، يُثار بتوتر مرتفع.', 'يُحلَّل الضوء الصادر بموشور أو محزوز: يظهر طيف خطي.', 'لكل عنصر خطوط خاصة به كبصمة الإصبع.'] },
      { t: 'مقارنة أطياف عناصر مختلفة', mode: 'spec', set: { el: 'Na', abs: false }, how: ['بدّل العنصر وقارن مواضع الخطوط.', 'فعّل «طيف امتصاص»: يمر ضوء أبيض عبر الغاز البارد فتظهر خطوط سوداء في المواضع نفسها لخطوط الإصدار.'] },
      { t: 'دراسة خطوط طيف الهيدروجين', mode: 'bohr', set: { ni: 3, nf: 2 }, fit: ['ni|inv2', 'lam|inv'], how: ['ثبّت n_f = 2 (سلسلة بالمر) وغيّر n_i من 3 إلى 6، وسجّل λ كل مرة.', 'ارسم 1/λ بدلالة 1/n_i²: مستقيم ميله −R_H وتقاطعه R_H/4.'] },
      { t: 'محاكاة انتقال الإلكترون بين مستويات الطاقة', mode: 'bohr', set: { ni: 4, nf: 1 }, how: ['اختر سويتي البداية والنهاية ثم اضغط «أطلق الانتقال».', 'الانتقال إلى n = 1 (سلسلة ليمان) يعطي أشعة فوق بنفسجية، وإلى n = 2 مرئية، وإلى n = 3 تحت حمراء.'] },
      { t: 'تجربة رذرفورد (رقائق الذهب)', mode: 'ruth', set: { model: 'ruth' }, fit: ['b|x', 'th|x'], how: ['تُقذف جسيمات ألفا نحو نوى الذهب.', 'معظمها يعبر دون انحراف تقريبًا، وقليل جدًا ينحرف بزوايا كبيرة: النواة صغيرة وكثيفة وموجبة.', 'بدّل إلى نموذج طومسون: لا انحرافات كبيرة.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('ni', 'سوية البداية n_i', 2, 7, 1, 3, '', 0);
      api.slider('nf', 'سوية النهاية n_f', 1, 6, 1, 2, '', 0);
      api.button('أطلق الانتقال', () => { anim = 0; }, false, 'fire');
      api.select('el', 'العنصر', Object.keys(SPEC).map(k => [k, SPEC[k][0]]), 'H');
      api.toggle('abs', 'طيف امتصاص', false);
      api.select('model', 'النموذج', [['ruth', 'نموذج رذرفورد (نواة)'], ['thom', 'نموذج طومسون (كرة موجبة)']], 'ruth');
      api.slider('Ea', 'طاقة جسيمات ألفا', 2, 10, 0.5, 5, 'MeV', 1);
      const ro = ro5(api);
      const P = api.P(); let anim = 0, tt = 0, alphas = [], lastB = 0;
      const vis = m => { api.show(['ni', 'nf', 'fire'], m === 'bohr'); api.show(['el', 'abs'], m === 'spec'); api.show(['model', 'Ea'], m === 'ruth'); };
      const En = n => -13.6 / (n * n);
      const series = nf => ['ليمان (فوق بنفسجي)', 'بالمر (مرئي)', 'باشن (تحت أحمر)', 'براكت (تحت أحمر)', 'بفوند (تحت أحمر)', 'همفريز'][nf - 1];
      // زاوية الانحراف بنموذج رذرفورد: tan(θ/2) = d/(2b), d = k·2·79·e²/E
      const dmin = () => 1.44 * 2 * 79 / P.Ea; // fm (1.44 MeV·fm)
      return {
        onMode(m) { vis(m); }, reset() { anim = 0; tt = 0; alphas = []; }, change() { anim = 0; },
        step(dt) { anim += dt; tt += dt; },
        sample() { const m = api.mode(); if (m === 'bohr') { const ni = Math.max(P.ni, P.nf + 1), dE = En(ni) - En(P.nf); return { ni, nf: P.nf, dE, lam: hc_eVnm / dE }; } if (m === 'spec') return { lam: SPEC[P.el][1][0] }; const b = lastB; return { b, th: P.model === 'ruth' ? 2 * Math.atan(dmin() / (2 * Math.max(b, 0.1))) * 180 / Math.PI : Math.min(1, 0.02 * 5 / P.Ea) }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'bohr') {
            const ni = Math.max(P.ni, P.nf + 1), dE = En(ni) - En(P.nf), lam = hc_eVnm / dE;
            relabel(ro, [['E_i ، E_f', F(En(ni), 3) + ' ، ' + F(En(P.nf), 3) + ' eV'], ['طاقة الفوتون ΔE', F(dE, 4) + ' eV'], ['طول الموجة λ', F(lam, 4) + ' nm'], ['السلسلة', series(P.nf)], ['المجال', lam < 380 ? 'فوق بنفسجي' : lam > 780 ? 'تحت أحمر' : 'مرئي']]);
            // مخطط السويات
            const lx = W * 0.56, lw = W * 0.38, top = 30, bot = H - 70, Y = E => top + (E / -13.6) * (bot - top);
            for (let n = 1; n <= 7; n++) { const y = Y(En(n)); D.line(lx, y, lx + lw, y, n === ni || n === P.nf ? C.ink : C.mute, n === ni || n === P.nf ? 2.5 : 1); D.text('n=' + n, lx + lw + 6, y, C.mute, 11, 'left'); if (n <= 3) D.text(F(En(n), 3) + ' eV', lx - 6, y, C.mute, 11, 'right'); }
            D.line(lx, top - 8, lx + lw, top - 8, C.mute, 1, [4, 4]); D.text('0 eV (التأين)', lx - 6, top - 8, C.mute, 11, 'right');
            const ax = lx + lw * 0.5, k = clamp(anim / 1.2, 0, 1); D.arrow(ax, Y(En(ni)), ax, Y(En(ni)) + (Y(En(P.nf)) - Y(En(ni))) * Math.max(k, 0.02), C.cu, 3);
            // الذرة
            const cx = W * 0.26, cy = H * 0.46, s = Math.min(W * 0.2, H * 0.4) / 49;
            for (let n = 1; n <= 7; n++) D.circle(cx, cy, n * n * s, n === ni || n === P.nf ? C.ink : C.grid, null, n === ni || n === P.nf ? 1.5 : 1);
            D.circle(cx, cy, 5, null, C.red);
            const rr = (ni + (P.nf - ni) * k), r = rr * rr * s, a = tt * 2; D.circle(cx + r * Math.cos(a), cy + r * Math.sin(a), 5, null, C.blue);
            if (k >= 1) { const d = (anim - 1.2) * 120; if (d < Math.max(W, H)) { const px = cx + r * Math.cos(a) + d * 0.9, py = cy + r * Math.sin(a) - d * 0.4; const col = lam >= 380 && lam <= 780 ? wl2rgb(lam) : C.vio; const pts = []; for (let q = 0; q < 50; q++) pts.push([px - q * 0.9, py + q * 0.4 + 5 * Math.sin(q * 0.8)]); D.poly(pts, col, 2.5); } }
            spectrumStrip(D, W * 0.08, H - 46, W * 0.84, 18, lam >= 380 && lam <= 780 ? [lam] : [], false, C);
          } else if (m === 'spec') {
            const L = SPEC[P.el][1];
            relabel(ro, [['العنصر', SPEC[P.el][0]], ['عدد الخطوط المرئية', String(L.length)], ['أشد الخطوط', F(L[0], 4) + ' nm'], ['طاقة فوتونه', F(hc_eVnm / L[0], 3) + ' eV'], null]);
            const x = W * 0.08, w = W * 0.84;
            D.text(P.abs ? 'طيف امتصاص: ضوء أبيض بعد عبوره الغاز البارد' : 'طيف إصدار: ضوء الغاز المُثار', W / 2, 30, C.ink, 14);
            spectrumStrip(D, x, 54, w, 60, L, P.abs, C);
            D.text('طيف مستمر (ضوء أبيض) للمقارنة', W / 2, 150, C.mute, 12); spectrumStrip(D, x, 164, w, 26, [], true, C);
            // أنبوب التفريغ
            const ty = H - 60; D.rect(W * 0.3, ty - 14, W * 0.4, 28, C.ink, P.abs ? C.panel : wl2rgb(L[0], 0.45), 1.5, 14); D.text('أنبوب ' + SPEC[P.el][0], W / 2, ty, C.ink, 13);
          } else {
            relabel(ro, [['النموذج', P.model === 'ruth' ? 'نواة صغيرة موجبة' : 'كرة موجبة متجانسة'], ['أقصر مسافة اقتراب (تصادم مباشر)', F(dmin(), 3) + ' fm'], ['آخر جسيم: b', F(lastB, 3) + ' fm'], ['انحرافه', F(this.sample().th, 3) + '°'], null]);
            const cx = W * 0.55, cy = H / 2, sc = Math.min(W, H) / 260; // px لكل fm
            if (P.model === 'ruth') { D.circle(cx, cy, 6, null, C.red); D.text('+79e', cx, cy + 18, C.red, 12); } else { D.circle(cx, cy, 90, C.red, 'rgba(201,48,44,.12)', 1); for (let i = 0; i < 18; i++) { const a = i * 2.4, rr = 20 + (i * 37) % 65; D.circle(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 3, null, C.blue); } }
            if (Math.random() < 0.6 && alphas.length < 60) { const b = (Math.random() * 2 - 1) * 110; alphas.push({ x: -130, y: b, vx: 1, vy: 0, b: Math.abs(b), tr: [] }); }
            alphas.forEach(a => {
              for (let k = 0; k < 6; k++) { if (P.model === 'ruth') { const r2 = a.x * a.x + a.y * a.y, r = Math.sqrt(r2) + 0.5, f = dmin() * 0.5 / r2 * 1.0; a.vx += f * a.x / r; a.vy += f * a.y / r; } else { const r = Math.hypot(a.x, a.y); if (r < 90 / sc) { a.vy += 0.00002 * Math.sign(a.y) * 5 / P.Ea; } } const sp = Math.hypot(a.vx, a.vy); a.vx /= sp; a.vy /= sp; a.x += a.vx * 1.2; a.y += a.vy * 1.2; }
              a.tr.push([cx + a.x * sc, cy + a.y * sc]); if (a.tr.length > 40) a.tr.shift(); D.poly(a.tr, 'rgba(212,86,30,.35)', 1); D.circle(cx + a.x * sc, cy + a.y * sc, 2.5, null, C.cu);
            });
            alphas = alphas.filter(a => { const out = Math.abs(a.x) > 150 || Math.abs(a.y) > 150; if (out) lastB = a.b; return !out; });
            D.text('جسيمات ألفا تأتي من اليسار', 12, 20, C.mute, 12, 'left');
          }
        }
      };
    }
  });

  /* ===== 15. انتزاع الإلكترونات وتسريعها ===== */
  LAB.add({
    id: 'accel', unit: 4, n: 15, title: 'انتزاع الإلكترونات وتسريعها', short: 'تسريع الإلكترونات',
    sub: 'إلكترونات تُنتزع من المهبط ثم تُسرَّع بفرق كمون U نحو المصعد في حقل كهربائي منتظم.',
    concepts: ['انتزاع الإلكترونات', 'تسريع الإلكترونات', 'فرق الكمون', 'الطاقة الحركية', 'حركة الإلكترونات في الحقول الكهربائية'],
    laws: [['E = U / d', 'شدة الحقل بين لبوسين متوازيين'], ['F = e E ,  a = e E / m', 'القوة والتسارع'], ['Ek = e U = ½ m v²', 'مبرهنة الطاقة الحركية'], ['v = √(2 e U / m)', 'سرعة الإلكترون عند المصعد'], ['t = √(2 d / a)', 'زمن العبور']],
    cols: [['U', 'U', 'V'], ['d', 'd', 'cm'], ['v', 'v', 'm/s'], ['Ek', 'Ek', 'J'], ['t', 't', 'ns']],
    fit: ['U|x', 'v|x2'],
    exps: [
      { t: 'حركة إلكترون بين لوحين مشحونين', set: { U: 100, d: 5 }, how: ['الإلكترون يغادر المهبط (−) بسرعة مهملة، فيتسارع بانتظام نحو المصعد (+).', 'لاحظ أن القوة الكهربائية تعاكس جهة الحقل لأن شحنة الإلكترون سالبة.'] },
      { t: 'تأثير فرق الكمون على سرعة الإلكترون', set: { d: 5, U: 50 }, fit: ['U|x', 'v|x2'], how: ['غيّر U وسجّل v.', 'ارسم v² بدلالة U: مستقيم ميله 2e/m. احسب منه e/m.'] },
      { t: 'حساب طاقة الإلكترون', set: { d: 5, U: 200 }, fit: ['U|x', 'Ek|x'], how: ['Ek = eU لا تتعلق بالمسافة d.', 'غيّر d عند U ثابت: تتغير شدة الحقل وزمن العبور، وتبقى الطاقة النهائية نفسها.', '1 eV = 1.6×10⁻¹⁹ J.'] },
      { t: 'محاكاة تسريع الإلكترونات في حقل كهربائي', set: { U: 1000, d: 2 }, fit: ['d|x', 't|x'], how: ['غيّر d وسجّل زمن العبور t.', 'عند توترات عالية جدًا تقترب السرعة من سرعة الضوء ويلزم الحساب النسبي (الوحدة الأولى).'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('U', 'فرق الكمون U', 10, 5000, 10, 100, 'V', 0);
      api.slider('d', 'المسافة بين اللبوسين d', 1, 10, 0.5, 5, 'cm', 1);
      const ro = api.readouts([['E', 'شدة الحقل E', 'V/m'], ['a', 'التسارع a', 'm/s²'], ['v', 'السرعة عند المصعد v', 'm/s'], ['vc', 'v/c', ''], ['Ek', 'الطاقة الحركية', 'J'], ['t', 'زمن العبور', 'ns']]);
      const gv = api.graph('سرعة الإلكترون (×10⁶ m/s) بدلالة الزمن (ns)', [['v', 'blue']], { win: 30 });
      const P = api.P(); let x = 0, tsim = 0, trails = [];
      const calc = () => { const d = P.d / 100, E = P.U / d, a = e * E / me, v = Math.sqrt(2 * e * P.U / me), t = Math.sqrt(2 * d / a); return { d, E, a, v, t }; };
      return {
        reset() { x = 0; tsim = 0; gv.clear(); }, change() { x = 0; tsim = 0; gv.clear(); },
        step(dt) { const k = calc(), ts = k.t / 2.5; tsim += dt * ts; x = 0.5 * k.a * tsim * tsim; if (x > k.d) { trails.push(1); x = 0; tsim = 0; gv.clear(); } gv.opt.win = k.t * 1e9 * 1.1; gv.opt.xmin = 0; },
        sample() { const k = calc(); return { U: P.U, d: P.d, v: k.v, Ek: e * P.U, t: k.t * 1e9 }; },
        draw(D, W, H) {
          const C = api.C(), k = calc();
          ro.set('E', k.E); ro.set('a', k.a); ro.set('v', k.v); ro.set('vc', k.v / c); ro.set('Ek', e * P.U); ro.set('t', k.t * 1e9);
          gv.set(0, (() => { const p = []; for (let i = 0; i <= 50; i++) { const t = Math.min(tsim, k.t) * i / 50; p.push([t * 1e9, k.a * t / 1e6]); } return p; })()); gv.opt.xmax = k.t * 1e9; gv.opt.ymin = 0; gv.opt.ymax = k.v / 1e6 * 1.05; gv.opt.win = 0;
          const x0 = W * 0.2, x1 = x0 + Math.min(W * 0.6, P.d * W * 0.06), cy = H / 2, ph = H * 0.6;
          D.rect(x0 - 10, cy - ph / 2, 10, ph, C.ink, C.blue, 1.5); D.rect(x1, cy - ph / 2, 10, ph, C.ink, C.red, 1.5);
          D.text('المهبط −', x0 - 5, cy + ph / 2 + 16, C.ink, 13); D.text('المصعد +', x1 + 5, cy + ph / 2 + 16, C.ink, 13);
          for (let y = cy - ph / 2 + 20; y < cy + ph / 2; y += 40) D.arrow(x1 - 6, y, x0 + 6, y, C.grid === '#1b263a' ? '#33476a' : '#c3cede', 1.2);
          D.text('E⃗', (x0 + x1) / 2, cy - ph / 2 - 12, C.mute, 14, 'center', true);
          const ex = x0 + (x / k.d) * (x1 - x0); D.circle(ex, cy, 7, C.ink, C.blue); D.text('−', ex, cy, '#fff', 12, 'center', true);
          D.arrow(ex, cy - 20, ex + 30, cy - 20, C.cu, 2.5, 'F'); D.arrow(ex, cy + 22, ex + 10 + 50 * Math.sqrt(x / k.d), cy + 22, C.ok, 2.5, 'v');
          D.line(x0 - 60, cy - ph / 2, x0 - 60, cy - ph / 2 - 20, C.ink, 1.5); D.line(x0 - 60, cy - ph / 2 - 20, x1 + 60, cy - ph / 2 - 20, C.ink, 1.5); D.line(x1 + 60, cy - ph / 2 - 20, x1 + 60, cy - ph / 2, C.ink, 1.5);
          D.tag('U = ' + P.U + ' V', (x0 + x1) / 2, cy - ph / 2 - 20, C.ink, 13);
        }
      };
    }
  });

  /* ===== 16. الأشعة المهبطية ===== */
  LAB.add({
    id: 'crt', unit: 4, n: 16, title: 'الأشعة المهبطية', short: 'الأشعة المهبطية',
    sub: 'أنبوب أشعة مهبطية: مدفع إلكتروني يسرّع حزمة إلكترونات بتوتر U، ثم تنحرف بين لبوسين أو في حقل مغناطيسي قبل أن تصل الشاشة؛ وتجربة طومسون لقياس e/m.',
    concepts: ['الأشعة المهبطية', 'خصائص الإلكترونات', 'انحراف الإلكترونات في الحقول', 'نسبة الشحنة إلى الكتلة', 'أنبوب الأشعة المهبطية'],
    modes: [['elec', 'انحراف كهربائي'], ['mag', 'انحراف مغناطيسي'], ['thom', 'تجربة طومسون']],
    laws: [['v₀ = √(2 e U / m)', 'السرعة بعد المدفع'], ['y = e U_d x² / (2 m d v₀²)', 'المسار بين اللبوسين قطع مكافئ'], ['Y = (e U_d ℓ / (m d v₀²)) (ℓ/2 + D)', 'الانحراف على الشاشة'], ['r = m v₀ / (e B)', 'نصف قطر المسار في الحقل المغناطيسي'], ['v₀ = E / B', 'شرط عدم الانحراف في الحقلين المتعامدين (طومسون)'], ['e/m ≈ 1.76×10¹¹ C/kg', '']],
    cols: [['Ua', 'U', 'V'], ['Ud', 'U_d', 'V'], ['B', 'B', 'mT'], ['Y', 'Y', 'cm']],
    colsBy: { elec: [['Ua', 'U', 'V'], ['Ud', 'U_d', 'V'], ['Y', 'Y', 'cm']], mag: [['Ua', 'U', 'V'], ['B', 'B', 'mT'], ['Y', 'Y', 'cm']], thom: [['Ua', 'U', 'V'], ['E', 'E', 'V/m'], ['B', 'B', 'mT'], ['v', 'v = E/B', 'm/s'], ['em', 'e/m', 'C/kg']] },
    fitBy: { elec: ['Ud|x', 'Y|x'], mag: ['B|x', 'Y|x'], thom: ['Ua|x', 'v|x2'] },
    exps: [
      { t: 'محاكاة مسار الأشعة المهبطية', mode: 'elec', set: { Ua: 2000, Ud: 0 }, how: ['المهبط الساخن يصدر إلكترونات يسرّعها المصعد المثقوب.', 'دون حقل حارف تسير الحزمة مستقيمة وتصدم مركز الشاشة فيتألق.'] },
      { t: 'دراسة الانحراف الكهربائي للحزمة', mode: 'elec', set: { Ua: 2000, Ud: 20 }, fit: ['Ud|x', 'Y|x'], how: ['طبّق توترًا U_d بين لبوسي الانحراف: تنحرف الحزمة نحو اللبوس الموجب.', 'غيّر U_d وسجّل انحراف البقعة Y: علاقة طردية.', 'غيّر توتر التسريع U: الحزمة الأسرع تنحرف أقل (Y تتناسب مع 1/U).'] },
      { t: 'دراسة الانحراف المغناطيسي للحزمة', mode: 'mag', set: { Ua: 2000, B: 0.5 }, fit: ['B|x', 'Y|x'], how: ['حقل مغناطيسي منتظم عمودي على الحزمة في منطقة طولها ℓ.', 'تسلك الحزمة قوسًا دائريًا ثم تستقيم حتى الشاشة.', 'اعكس جهة الحقل: تنعكس جهة الانحراف.'] },
      { t: 'حساب نسبة الشحنة إلى الكتلة', mode: 'thom', set: { Ua: 2000, Ud: 100, B: -0.3 }, how: ['طبّق الحقلين الكهربائي والمغناطيسي معًا.', 'اضغط «وازن الحقلين» ليضبط B حتى لا تنحرف الحزمة: عندها v = E/B.', 'من v و U: e/m = v² / (2U). سجّل وقارن بالقيمة المقبولة.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('Ua', 'توتر التسريع U', 500, 5000, 50, 2000, 'V', 0);
      api.slider('Ud', 'توتر الانحراف U_d', -200, 200, 5, 20, 'V', 0);
      api.slider('B', 'الحقل المغناطيسي B', -2, 2, 0.01, 0.5, 'mT', 2);
      api.button('وازن الحقلين (v = E/B)', () => { const v0 = Math.sqrt(2 * e * P.Ua / me), E = P.Ud / geo.d, B = -E / v0 * 1000; document.querySelector('[data-k="B"]')._set(Math.round(B * 1000) / 1000); }, true, 'bal');
      const ro = ro5(api);
      const P = api.P(); const geo = { l: 0.05, d: 0.02, D: 0.15 };
      const vis = m => { api.show(['Ud'], m !== 'mag'); api.show(['B'], m !== 'elec'); api.show(['bal'], m === 'thom'); };
      function path() {
        const m = api.mode(), v0 = Math.sqrt(2 * e * P.Ua / me), E = m === 'mag' ? 0 : P.Ud / geo.d, B = m === 'elec' ? 0 : P.B * 1e-3, pts = [[0, 0]];
        let x = 0, y = 0, vx = v0, vy = 0; const dt = geo.l / v0 / 300;
        while (x < geo.l + geo.D && pts.length < 4000) { const inF = x < geo.l; const ax = inF ? -(e / me) * vy * B : 0, ay = inF ? (e / me) * (E + vx * B) : 0; vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; pts.push([x, y]); if (inF && Math.abs(y) > geo.d / 2) return { pts, hit: true, v0, E }; if (vx <= 0) return { pts, hit: true, v0, E }; }
        return { pts, hit: false, Y: y, v0, E };
      }
      return {
        onMode(m) { vis(m); }, change() { },
        sample() { const p = path(), m = api.mode(); return { Ua: P.Ua, Ud: P.Ud, B: P.B, Y: p.hit ? NaN : p.Y * 100, E: p.E, v: Math.abs(p.E / (P.B * 1e-3)), em: Math.pow(p.E / (P.B * 1e-3), 2) / (2 * P.Ua), _m: m }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), p = path(), sx = W * 0.62 / (geo.l + geo.D), sy = Math.min(H * 0.35 / 0.06, sx), x0 = W * 0.22, cy = H / 2;
          const Y = p.hit ? NaN : p.Y;
          relabel(ro, [['سرعة الحزمة v₀', F(p.v0, 3) + ' m/s'], ['انحراف البقعة Y', p.hit ? 'الحزمة تصطدم باللبوس' : F(Y * 100, 3) + ' cm'], m !== 'mag' ? ['الحقل الكهربائي E = U_d/d', F(p.E, 4) + ' V/m'] : ['r = mv₀/(eB)', F(me * p.v0 / (e * Math.abs(P.B * 1e-3)), 3) + ' m'], m === 'thom' ? ['|E/B|', F(Math.abs(p.E / (P.B * 1e-3)), 3) + ' m/s'] : null, m === 'thom' ? ['e/m المستنتجة', F(Math.pow(p.E / (P.B * 1e-3), 2) / (2 * P.Ua), 3) + ' C/kg'] : null]);
          // الأنبوب
          D.poly([[x0 - 130, cy - 26], [x0, cy - 26], [x0 + geo.l * sx + 10, cy - 30], [x0 + (geo.l + geo.D) * sx, cy - H * 0.38], [x0 + (geo.l + geo.D) * sx, cy + H * 0.38], [x0 + geo.l * sx + 10, cy + 30], [x0, cy + 26], [x0 - 130, cy + 26]], C.mute, 1.5, true, 'rgba(120,150,200,.06)');
          D.rect(x0 - 120, cy - 8, 18, 16, C.ink, C.cu, 1.5); D.text('مهبط', x0 - 111, cy + 38, C.mute, 11);
          D.rect(x0 - 50, cy - 22, 8, 17, null, C.ink); D.rect(x0 - 50, cy + 5, 8, 17, null, C.ink); D.text('مصعد', x0 - 46, cy + 38, C.mute, 11);
          if (m !== 'mag') { const s = Math.sign(P.Ud) || 1; D.rect(x0, cy - geo.d / 2 * sy - 6, geo.l * sx, 6, C.ink, s > 0 ? C.blue : C.red); D.rect(x0, cy + geo.d / 2 * sy, geo.l * sx, 6, C.ink, s > 0 ? C.red : C.blue); D.text(s > 0 ? '−' : '+', x0 + geo.l * sx / 2, cy - geo.d / 2 * sy - 16, C.ink, 13); D.text(s > 0 ? '+' : '−', x0 + geo.l * sx / 2, cy + geo.d / 2 * sy + 18, C.ink, 13); }
          if (m !== 'elec') { D.rect(x0, cy - 40, geo.l * sx, 80, null, 'rgba(110,164,255,.10)'); for (let gx = x0 + 10; gx < x0 + geo.l * sx; gx += 22) for (let gy = cy - 30; gy <= cy + 30; gy += 22) { D.circle(gx, gy, 4, C.mute, null, 1); if (P.B > 0) { D.line(gx - 2.5, gy - 2.5, gx + 2.5, gy + 2.5, C.mute, 1); D.line(gx - 2.5, gy + 2.5, gx + 2.5, gy - 2.5, C.mute, 1); } else D.circle(gx, gy, 1.2, null, C.mute); } }
          D.poly([[x0 - 102, cy], [x0, cy]].concat(p.pts.map(q => [x0 + q[0] * sx, cy + q[1] * sy])), C.ok, 2);
          // الشاشة
          const scX = x0 + (geo.l + geo.D) * sx; D.line(scX, cy - H * 0.38, scX, cy + H * 0.38, C.ink, 3);
          for (let q = -6; q <= 6; q += 2) { D.line(scX - 6, cy + q / 100 * sy, scX, cy + q / 100 * sy, C.mute, 1); D.text(q + '', scX + 14, cy + q / 100 * sy, C.mute, 10); }
          if (!p.hit) { D.circle(scX - 2, cy + Y * sy, 9, null, 'rgba(79,208,139,.35)'); D.circle(scX - 2, cy + Y * sy, 4, null, C.ok); }
          D.text('cm', scX + 14, cy - H * 0.38 - 10, C.mute, 10);
        }
      };
    }
  });

  /* ===== 17. الفعل الكهرحراري ===== */
  const WF = { W: [4.5, 'تنغستن'], Th: [2.6, 'تنغستن مثورن'], Ta: [4.1, 'تانتال'], BaO: [1.1, 'مهبط مطلي بالأكاسيد']};
  LAB.add({
    id: 'thermionic', unit: 4, n: 17, title: 'الفعل الكهرحراري', short: 'الفعل الكهرحراري',
    sub: 'مهبط يُسخَّن في أنبوب مفرغ (صمام ثنائي) فيصدر إلكترونات تجمعها المصعد؛ تزداد شدة الإصدار بسرعة كبيرة مع درجة الحرارة.',
    concepts: ['الإصدار الحراري للإلكترونات', 'المهبط الساخن', 'درجة الحرارة وشدة الإصدار', 'التطبيقات الإلكترونية'],
    laws: [['J = A T² e^(−W / kT)', 'علاقة ريتشاردسون-دوشمان، A ≈ 1.2×10⁶ A·m⁻²·K⁻²'], ['ln(J/T²) = ln A − (W/k) · (1/T)', 'الشكل الخطي لتعيين عمل الانتزاع W'], ['I_sat = J · S', 'تيار الإشباع'], ['I ∝ U^(3/2)', 'قبل الإشباع (تأثير الشحنة الفراغية)']],
    cols: [['T', 'T', 'K'], ['J', 'J', 'A/m²'], ['y', 'ln(J/T²)', '']],
    fit: ['T|inv', 'y|x'],
    exps: [
      { t: 'محاكاة انبعاث الإلكترونات من سطح ساخن', set: { mat: 'W', T: 2400, U: 100 }, how: ['يُسخَّن السلك بتيار التسخين حتى يتوهج.', 'تكتسب بعض الإلكترونات طاقة تكفي للتغلب على عمل الانتزاع W فتغادر السطح.', 'المصعد الموجب يجمعها فيمر تيار في الدارة؛ لو جُعل المصعد سالبًا لانقطع التيار (فعل التقويم).'] },
      { t: 'دراسة أثر درجة الحرارة', set: { mat: 'W', U: 200, T: 2000 }, fit: ['T|inv', 'y|x'], how: ['غيّر T من 2000 إلى 2800 K وسجّل J.', 'ارسم ln(J/T²) بدلالة 1/T: مستقيم ميله −W/k. احسب W بالإلكترون فولط (k = 8.62×10⁻⁵ eV/K).'] },
      { t: 'دراسة تأثير طبيعة المادة', set: { T: 1200, U: 200, mat: 'BaO' }, how: ['قارن المواد عند درجة الحرارة نفسها.', 'المهبط المطلي بالأكاسيد (W صغير) يصدر بغزارة عند حرارة أخفض بكثير، ولذلك يُستعمل في الصمامات وأنابيب الأشعة.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('mat', 'مادة المهبط', Object.keys(WF).map(k => [k, WF[k][1] + ' (W = ' + WF[k][0] + ' eV)']), 'W');
      api.slider('T', 'درجة حرارة المهبط T', 800, 3000, 20, 2400, 'K', 0);
      api.slider('U', 'توتر المصعد U', -50, 300, 5, 100, 'V', 0);
      const ro = api.readouts([['J', 'كثافة التيار J', 'A/m²'], ['Is', 'تيار الإشباع I_sat', 'mA'], ['I', 'التيار المار I', 'mA'], ['W', 'عمل الانتزاع W', 'eV']]);
      const giv = api.graph('مميزة الصمام الثنائي: I (mA) بدلالة U (V)', [['I', 'blue']], { xl: 'U (V)', xmin: -50, xmax: 300, ymin: 0 });
      const P = api.P(); let el = [];
      const S = 1e-5; // مساحة المهبط m²
      const J = () => 1.2e6 * P.T * P.T * Math.exp(-WF[P.mat][0] * e / (kB * P.T));
      const Iof = U => { const Is = J() * S * 1000; if (U <= 0) return 0; return Math.min(Is, 0.004 * Math.pow(U, 1.5)); };
      function curve() { const pts = []; for (let U = -50; U <= 300; U += 2) pts.push([U, Iof(U)]); giv.set(0, pts); giv.opt.mark = [{ x: P.U, t: 'U' }]; }
      curve();
      return {
        reset() { el = []; curve(); }, change() { curve(); },
        step(dt) { const rate = clamp(Math.log10(J() + 1e-9) + 4, 0, 10) * 4; if (Math.random() < rate * dt) el.push({ x: 0, y: Math.random() - 0.5, v: 0.2 + Math.random() * 0.3 }); el.forEach(p => { p.x += (P.U > 0 ? p.v + P.U / 300 : p.v * (1 - p.x * 4)) * dt; }); el = el.filter(p => p.x < 1 && p.x >= -0.01 && el.length < 200); },
        sample() { const j = J(); return { T: P.T, J: j, y: Math.log(j / (P.T * P.T)) }; },
        draw(D, W, H) {
          const C = api.C(), j = J(), I = Iof(P.U);
          ro.set('J', j); ro.set('Is', j * S * 1000); ro.set('I', I); ro.set('W', WF[P.mat][0]);
          const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.36;
          D.circle(cx, cy, R, C.mute, 'rgba(120,150,200,.06)', 1.5);
          const glow = clamp((P.T - 900) / 2000, 0, 1), col = 'rgb(' + Math.round(120 + 135 * glow) + ',' + Math.round(60 + 160 * glow * glow) + ',' + Math.round(40 + 120 * Math.pow(glow, 3)) + ')';
          const kx = cx - R * 0.55; D.line(kx, cy - R * 0.5, kx, cy + R * 0.5, col, 6); if (glow > 0.3) D.circle(kx, cy, 30 * glow, null, 'rgba(255,170,60,' + 0.25 * glow + ')');
          const ax = cx + R * 0.55; D.rect(ax - 4, cy - R * 0.5, 8, R, C.ink, C.metal, 1.5);
          D.text('مهبط', kx, cy + R * 0.5 + 18, C.ink, 12); D.text('مصعد ' + (P.U >= 0 ? '+' : '−'), ax, cy + R * 0.5 + 18, C.ink, 12);
          el.forEach(p => D.circle(kx + 6 + p.x * (ax - kx - 10), cy + p.y * R * 0.9, 2.5, null, C.blue));
          D.tag(P.U > 0 ? 'I = ' + F(I, 3) + ' mA' : 'المصعد سالب: لا تيار', cx, cy - R - 12, C.ink, 13);
        }
      };
    }
  });

  /* ===== 18. نظرية الكم والفعل الكهرضوئي ===== */
  const MET = { Cs: [2.1, 'سيزيوم'], K: [2.3, 'بوتاسيوم'], Na: [2.28, 'صوديوم'], Ca: [2.9, 'كالسيوم'], Zn: [4.3, 'توتياء'], Cu: [4.7, 'نحاس'], Pt: [5.6, 'بلاتين'] };
  LAB.add({
    id: 'photo', unit: 4, n: 18, title: 'نظرية الكم والفعل الكهرضوئي', short: 'الفعل الكهرضوئي',
    sub: 'ضوء أحادي اللون يسقط على مهبط معدني في خلية كهرضوئية: تُنتزع إلكترونات فقط إذا تجاوز تواتر الضوء تواترًا حديًا f₀ خاصًا بالمعدن.',
    concepts: ['الفوتون', 'طاقة الفوتون', 'فرضية بلانك', 'الفعل الكهرضوئي', 'عمل الانتزاع', 'التواتر الحدي', 'كمون الإيقاف', 'معادلة أينشتاين'],
    laws: [['E = h f = h c / λ', 'طاقة الفوتون (بلانك)'], ['h f = W + Ek_max', 'معادلة أينشتاين'], ['f₀ = W / h', 'التواتر الحدي'], ['e U_s = Ek_max = h f − W', 'كمون الإيقاف'], ['U_s = (h/e) f − W/e', 'مستقيم ميله h/e']],
    cols: [['f', 'f', 'Hz'], ['lam', 'λ', 'nm'], ['Us', 'U_s', 'V'], ['Is', 'I_sat', 'µA']],
    fit: ['f|x', 'Us|x'],
    exps: [
      { t: 'تسليط ضوء بتواترات مختلفة على سطح معدني', set: { met: 'Na', lam: 600, I: 60, U: 2 }, how: ['المهبط من الصوديوم (W = 2.28 eV، λ₀ ≈ 544 nm).', 'بضوء أحمر أو برتقالي لا تخرج إلكترونات مهما زادت الشدة.', 'أنقص λ دون 544 nm: تبدأ الإلكترونات بالخروج فورًا.'] },
      { t: 'تغيير شدة الضوء', set: { met: 'Na', lam: 400, U: 2, I: 20 }, fit: ['f|x', 'Is|x'], how: ['ثبّت λ = 400 nm وغيّر الشدة.', 'يتغير عدد الإلكترونات (تيار الإشباع)، أما طاقتها العظمى (كمون الإيقاف) فلا تتغير.'] },
      { t: 'قياس كمون الإيقاف', set: { met: 'Na', I: 60, lam: 450, U: 0 }, fit: ['f|x', 'Us|x'], how: ['اجعل المصعد سالبًا وزِد |U| حتى ينعدم التيار: هذه قيمة U_s.', 'استعمل زر «اضبط على كمون الإيقاف» للتحقق.', 'كرر عند أطوال موجية عدة وسجّل.'] },
      { t: 'دراسة تأثير نوع المعدن', set: { lam: 300, I: 60, U: 1, met: 'Zn' }, how: ['بدّل المعدن عند λ ثابتة.', 'التوتياء والنحاس يحتاجان أشعة فوق بنفسجية، والسيزيوم يستجيب حتى للضوء الأحمر القريب.'] },
      { t: 'مقارنة النتائج مع معادلة أينشتاين', set: { met: 'K', I: 60, U: 0, lam: 300 }, fit: ['f|x', 'Us|x'], how: ['سجّل U_s عند خمسة أطوال موجية على الأقل.', 'ارسم U_s بدلالة f: الميل h/e ≈ 4.14×10⁻¹⁵ V·s، وتقاطع المستقيم مع محور f هو f₀.', 'احسب h من الميل وقارنها بقيمة ثابت بلانك.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('met', 'معدن المهبط', Object.keys(MET).map(k => [k, MET[k][1] + ' (W = ' + MET[k][0] + ' eV)']), 'Na');
      api.slider('lam', 'طول موجة الضوء λ', 150, 800, 5, 450, 'nm', 0);
      api.slider('I', 'شدة الضوء', 0, 100, 5, 60, '%', 0);
      api.slider('U', 'توتر المصعد U', -6, 6, 0.05, 1, 'V', 2);
      api.button('اضبط على كمون الإيقاف', () => { const r = calc(); if (r.Ek > 0) document.querySelector('[data-k="U"]')._set(-Math.round(r.Us * 100) / 100); }, true);
      const ro = api.readouts([['f', 'التواتر f', 'Hz'], ['Ef', 'طاقة الفوتون hf', 'eV'], ['f0', 'التواتر الحدي f₀', 'Hz'], ['Ek', 'Ek_max', 'eV'], ['Us', 'كمون الإيقاف U_s', 'V'], ['I', 'التيار I', 'µA']]);
      const giv = api.graph('مميزة الخلية: I (µA) بدلالة U (V)', [['I', 'blue']], { xl: 'U (V)', xmin: -6, xmax: 6, ymin: 0 });
      const P = api.P(); let el = [], ph = [];
      const calc = () => { const f = c / (P.lam * 1e-9), Ef = hc_eVnm / P.lam, W = MET[P.met][0], Ek = Ef - W, Is = Ek > 0 ? P.I * 0.5 : 0; return { f, Ef, W, Ek, Us: Math.max(0, Ek), Is, f0: W * e / h }; };
      const Iof = U => { const r = calc(); if (r.Ek <= 0) return 0; if (U >= 0) return r.Is; return Math.max(0, r.Is * (1 + U / r.Us)); };
      function curve() { const pts = []; for (let U = -6; U <= 6; U += 0.05) pts.push([U, Iof(U)]); giv.set(0, pts); giv.opt.mark = [{ x: P.U, t: 'U' }]; giv.opt.ymax = 55; }
      curve();
      return {
        reset() { el = []; ph = []; curve(); }, change() { curve(); },
        step(dt) {
          const r = calc(); if (Math.random() < P.I / 100 * 30 * dt) ph.push({ t: 0, y: Math.random() - 0.5 });
          ph.forEach(p => p.t += dt * 1.5); ph = ph.filter(p => { if (p.t >= 1) { if (r.Ek > 0) el.push({ x: 0, y: p.y, v: Math.sqrt(Math.random()) * Math.sqrt(r.Ek) }); return false; } return true; });
          el.forEach(p => { p.v += P.U * 0.6 * dt; p.x += p.v * 0.35 * dt; }); el = el.filter(p => p.x >= 0 && p.x < 1).slice(-120);
        },
        sample() { const r = calc(); return { f: r.f, lam: P.lam, Us: r.Us, Is: r.Is }; },
        draw(D, W, H) {
          const C = api.C(), r = calc();
          ro.set('f', r.f); ro.set('Ef', r.Ef); ro.set('f0', r.f0); ro.set('Ek', r.Ek > 0 ? r.Ek : 'لا انتزاع (f < f₀)'); ro.set('Us', r.Ek > 0 ? r.Us : 0); ro.set('I', Iof(P.U));
          const cx = W * 0.55, cy = H / 2, R = Math.min(W * 0.32, H * 0.42);
          D.circle(cx, cy, R, C.mute, 'rgba(120,150,200,.06)', 1.5);
          const kx = cx - R * 0.6, ax = cx + R * 0.6;
          D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(kx + R * 0.35, cy, R * 0.6, Math.PI * 0.72, Math.PI * 1.28); D.ctx.strokeStyle = C.metal; D.ctx.lineWidth = 8; D.ctx.stroke(); D.ctx.restore();
          D.line(ax, cy - R * 0.45, ax, cy + R * 0.45, C.ink, 3);
          D.text('المهبط (' + MET[P.met][1] + ')', kx - 10, cy + R * 0.62, C.ink, 12); D.text('المصعد', ax, cy + R * 0.58, C.ink, 12);
          const col = P.lam >= 380 && P.lam <= 780 ? wl2rgb(P.lam) : P.lam < 380 ? C.vio : '#7a1f1f';
          D.poly([[cx - R * 1.6, cy - R * 0.9], [kx + R * 0.0, cy - R * 0.2], [kx + R * 0.0, cy + R * 0.2], [cx - R * 1.6, cy - R * 0.5]], null, 1, true, wl2rgb(clamp(P.lam, 380, 780), 0.12 + P.I / 400));
          ph.forEach(p => { const x = cx - R * 1.6 + (kx - cx + R * 1.6) * p.t, y = cy - R * 0.7 + (R * 0.7 + p.y * R * 0.3) * p.t; D.circle(x, y, 3, null, col); });
          el.forEach(p => D.circle(kx + 8 + p.x * (ax - kx - 8), cy + p.y * R * 0.5, 2.5, null, C.blue));
          D.text(P.lam < 380 ? 'فوق بنفسجي' : P.lam > 780 ? 'تحت أحمر' : 'ضوء مرئي', cx - R * 1.3, cy - R * 0.95, C.mute, 12);
          if (r.Ek <= 0) D.tag('f < f₀ : لا تُنتزع إلكترونات مهما كانت الشدة', W / 2, H - 16, C.red, 13);
        }
      };
    }
  });

  /* ===== 19. الأشعة السينية ===== */
  const TGT = { W: [74, 'تنغستن', [59.3, 67.2], 69.5], Mo: [42, 'موليبدن', [17.5, 19.6], 20.0], Cu: [29, 'نحاس', [8.05, 8.9], 8.98] };
  const ABS = { soft: [0.2, 'نسيج رخو'], bone: [0.5, 'عظم'], al: [0.7, 'ألمنيوم'], cu: [5, 'نحاس'], pb: [30, 'رصاص'] }; // µ (cm⁻¹) تقريبية عند نحو 60 keV
  LAB.add({
    id: 'xray', unit: 4, n: 19, title: 'الأشعة السينية', short: 'الأشعة السينية',
    sub: 'أنبوب كوليدج: إلكترونات تُسرَّع بتوتر عالٍ وتصدم هدفًا معدنيًا فتصدر أشعة سينية بطيف مستمر وخطوط مميزة؛ وتوهين الأشعة في المواد. نماذج رقمية فقط.',
    concepts: ['إنتاج الأشعة السينية', 'طيف الأشعة السينية', 'الأشعة السينية المميزة', 'الأشعة السينية المستمرة', 'تطبيقات الأشعة السينية'],
    modes: [['spec', 'الإنتاج والطيف'], ['abs', 'التوهين والامتصاص']],
    laws: [['λ_min = h c / (e U) ≈ 1240 / U(kV)  pm', 'حد دوان-هنت للطيف المستمر'], ['E_photon,max = e U', ''], ['λ = h c / (E_K − E_L)', 'الخط المميز Kα'], ['I = I₀ e^(−μ x)', 'قانون التوهين'], ['x½ = ln 2 / μ', 'سماكة نصف التوهين']],
    cols: [['U', 'U', 'kV'], ['lmin', 'λ_min', 'pm']],
    colsBy: { spec: [['U', 'U', 'kV'], ['lmin', 'λ_min', 'pm']], abs: [['x', 'x', 'cm'], ['r', 'I/I₀', '']] },
    fitBy: { spec: ['U|inv', 'lmin|x'], abs: ['x|x', 'r|ln'] },
    exps: [
      { t: 'محاكاة إنتاج الأشعة السينية', mode: 'spec', set: { tg: 'W', U: 80 }, how: ['المهبط الساخن يصدر إلكترونات يسرّعها توتر U نحو الهدف.', 'معظم طاقة الإلكترونات تتحول إلى حرارة (أكثر من 99%)، وجزء صغير إلى أشعة سينية.', 'الطيف المستمر ناتج عن كبح الإلكترونات (إشعاع الكبح).'] },
      { t: 'دراسة تأثير جهد التسريع', mode: 'spec', set: { tg: 'W', U: 30 }, fit: ['U|inv', 'lmin|x'], how: ['غيّر U وسجّل λ_min.', 'ارسم λ_min بدلالة 1/U: مستقيم ميله hc/e. احسب منه h.'] },
      { t: 'دراسة تأثير مادة الهدف', mode: 'spec', set: { U: 35, tg: 'Mo' }, how: ['بدّل الهدف: موضع الطيف المستمر لا يتغير، أما الخطوط المميزة فتتعلق بالعنصر.', 'تظهر خطوط K فقط حين تتجاوز eU طاقة تأين السوية K للهدف.'] },
      { t: 'تحليل طيف الأشعة السينية', mode: 'spec', set: { tg: 'W', U: 100 }, how: ['حدد على المخطط: الطيف المستمر، وحد λ_min، والخطين Kα و Kβ.', 'احسب طاقة فوتون Kα من موضعه: E = 1240/λ (keV إذا كانت λ بالبيكومتر).'] },
      { t: 'دراسة التوهين والامتصاص', mode: 'abs', set: { mat: 'al', x: 0 }, fit: ['x|x', 'r|ln'], how: ['زِد سماكة الحاجز x وسجّل I/I₀.', 'ارسم ln(I/I₀) بدلالة x: مستقيم ميله −µ.', 'قارن العظم بالنسيج الرخو: هذا الفرق يصنع صورة الأشعة الطبية.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('tg', 'مادة الهدف', Object.keys(TGT).map(k => [k, TGT[k][1]]), 'W');
      api.slider('U', 'توتر التسريع U', 10, 120, 1, 80, 'kV', 0);
      api.select('mat', 'مادة الحاجز', Object.keys(ABS).map(k => [k, ABS[k][1] + ' (µ ≈ ' + ABS[k][0] + ' cm⁻¹)']), 'al');
      api.slider('x', 'سماكة الحاجز x', 0, 5, 0.05, 1, 'cm', 2);
      const ro = api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', '']]);
      const gs = api.graph('', [['', 'blue']], { ymin: 0 });
      const P = api.P(); let tt = 0;
      const vis = m => { api.show(['tg', 'U'], m === 'spec'); api.show(['mat', 'x'], m === 'abs'); };
      function curve() {
        const m = api.mode(); const title = gs.box.querySelector('.gt');
        if (m === 'spec') {
          title.textContent = 'شدة الأشعة بدلالة طول الموجة λ (pm)'; const T = TGT[P.tg], lmin = 1240 / P.U, pts = [];
          for (let l = 5; l <= 200; l += 0.5) { let I = l < lmin ? 0 : T[0] * (l / lmin - 1) / (l * l) * 400; if (P.U > T[3]) T[2].forEach((E, k) => { const lk = 1240 / E, w = 0.6; I += (k ? 0.35 : 1) * T[0] * 2.5 * (1 - T[3] / P.U) * Math.exp(-Math.pow((l - lk) / w, 2)) * 4; }); pts.push([l, I]); }
          gs.set(0, pts); gs.opt.xmin = 0; gs.opt.xmax = 200; gs.opt.mark = [{ x: lmin, t: 'λ_min' }]; gs.opt.xl = 'λ (pm)'; gs.opt.ymax = undefined;
        } else {
          title.textContent = 'النسبة I/I₀ بدلالة السماكة x (cm)'; const mu = ABS[P.mat][0], pts = []; for (let x = 0; x <= 5; x += 0.02) pts.push([x, Math.exp(-mu * x)]); gs.set(0, pts); gs.opt.xmin = 0; gs.opt.xmax = 5; gs.opt.ymax = 1.05; gs.opt.mark = [{ x: P.x, t: 'x' }]; gs.opt.xl = 'x (cm)';
        }
      }
      return {
        onMode(m) { vis(m); curve(); }, reset() { curve(); }, change() { curve(); },
        step(dt) { tt += dt; },
        sample() { if (api.mode() === 'spec') return { U: P.U, lmin: 1240 / P.U }; return { x: P.x, r: Math.exp(-ABS[P.mat][0] * P.x) }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'spec') {
            const T = TGT[P.tg], lmin = 1240 / P.U;
            relabel(ro, [['λ_min', F(lmin, 4) + ' pm'], ['أعظم طاقة فوتون', P.U + ' keV'], ['الخطوط المميزة', P.U > T[3] ? 'Kα ' + F(1240 / T[2][0], 3) + ' pm ، Kβ ' + F(1240 / T[2][1], 3) + ' pm' : 'لا تظهر (eU < ' + T[3] + ' keV)'], ['الهدف', T[1] + ' (Z = ' + T[0] + ')']]);
            const cx = W / 2, cy = H / 2, L = W * 0.6;
            D.rect(cx - L / 2, cy - 40, L, 80, C.mute, 'rgba(120,150,200,.06)', 1.5, 40);
            D.line(cx - L / 2 + 40, cy - 12, cx - L / 2 + 40, cy + 12, C.cu, 6); D.text('مهبط', cx - L / 2 + 40, cy + 58, C.ink, 12);
            D.poly([[cx + L / 2 - 60, cy - 30], [cx + L / 2 - 30, cy - 30], [cx + L / 2 - 30, cy + 30], [cx + L / 2 - 80, cy + 30]], C.ink, 1.5, true, C.metal); D.text('الهدف (' + T[1] + ')', cx + L / 2 - 50, cy + 58, C.ink, 12);
            for (let k = 0; k < 8; k++) { const f = ((tt * 1.2 + k / 8) % 1); D.circle(cx - L / 2 + 50 + f * (L - 120), cy + ((k * 7) % 5 - 2) * 3, 2.5, null, C.blue); }
            for (let k = 0; k < 5; k++) { const f = ((tt * 0.8 + k / 5) % 1), x = cx + L / 2 - 60, y = cy + 20 + f * (H / 2 - 40); const pts = []; for (let q = 0; q < 18; q++) pts.push([x - q * 1.2 + 5 * Math.sin(q * 1.4 + tt * 10), y - q * 2]); D.poly(pts, C.vio, 2); }
            D.tag('U = ' + P.U + ' kV', cx, cy - 58, C.ink, 13);
          } else {
            const mu = ABS[P.mat][0], r = Math.exp(-mu * P.x);
            relabel(ro, [['I/I₀', F(r, 4)], ['µ', F(mu, 3) + ' cm⁻¹'], ['سماكة نصف التوهين', F(Math.LN2 / mu, 3) + ' cm'], ['الحاجز', ABS[P.mat][1]]]);
            const cy = H / 2, x0 = W * 0.1, bx = W * 0.45, bw = Math.max(4, P.x * W * 0.06);
            for (let k = -3; k <= 3; k++) { D.arrow(x0, cy + k * 22, bx - 4, cy + k * 22, C.vio, 2); if (r > 0.02) D.arrow(bx + bw + 4, cy + k * 22, bx + bw + 4 + (W * 0.35) * 1, cy + k * 22, 'rgba(123,63,191,' + clamp(r, 0.05, 1) + ')', 2); }
            D.rect(bx, cy - 90, bw, 180, C.ink, C.metal, 1.5);
            D.rect(W * 0.88, cy - 90, 18, 180, C.ink, 'rgba(123,63,191,' + clamp(r, 0, 1) * 0.8 + ')', 1.5); D.text('كاشف', W * 0.88 + 9, cy + 106, C.ink, 12);
            D.tag('I/I₀ = ' + F(r * 100, 3) + ' %', W * 0.7, cy - 110, C.ink, 13);
          }
        }
      };
    }
  });

  /* ===== 20. أشعة الليزر ===== */
  LAB.add({
    id: 'laser', unit: 4, n: 20, title: 'أشعة الليزر', short: 'الليزر',
    sub: 'مبدأ الليزر: الضخ والانقلاب السكاني والإصدار المحرَّض في تجويف رنيني، وخصائص الحزمة، وقياس طول الموجة بمحزوز انعراج.',
    concepts: ['الإصدار المحرَّض', 'الإصدار التلقائي', 'الانقلاب السكاني', 'التجويف الرنيني', 'خصائص أشعة الليزر', 'تطبيقات الليزر'],
    modes: [['levels', 'الضخ والانقلاب السكاني'], ['beam', 'تباعد الحزمة والانعكاس'], ['grating', 'محزوز الانعراج']],
    laws: [['h f = E₂ − E₁', 'طاقة الفوتون المحرِّض والمحرَّض'], ['N₂ > N₁', 'شرط الانقلاب السكاني اللازم للتضخيم'], ['d · sin θ_k = k λ ,  d = 1/n', 'محزوز الانعراج (n عدد الخطوط في المتر)'], ['tan θ₁ = x₁ / D', 'من موضع البقعة الأولى على الشاشة'], ['θ ≈ λ / a', 'زاوية تباعد حزمة قطرها a']],
    cols: [['n', 'n', 'خط/mm'], ['D', 'D', 'm'], ['x1', 'x₁', 'cm'], ['s1', 'sin θ₁', ''], ['lam', 'λ', 'nm']],
    colsBy: { levels: [['Wp', 'معدل الضخ', ''], ['N2', 'N₂', '%'], ['N1', 'N₁', '%'], ['ph', 'شدة الحزمة', '']], beam: [['d', 'المسافة', 'm'], ['wl', 'قطر بقعة الليزر', 'mm'], ['wb', 'قطر بقعة المصباح', 'mm']], grating: [['n', 'n', 'خط/mm'], ['D', 'D', 'm'], ['x1', 'x₁', 'cm'], ['s1', 'sin θ₁', ''], ['lam', 'λ', 'nm']] },
    fitBy: { levels: ['Wp|x', 'ph|x'], beam: ['d|x', 'wl|x'], grating: ['lam|x', 's1|x'] },
    exps: [
      { t: 'مقارنة الضوء العادي بضوء الليزر', mode: 'beam', set: { d: 5 }, how: ['المصباح يصدر ضوءًا في جميع الاتجاهات بأطوال موجية مختلفة وأطوار عشوائية.', 'الليزر: أحادي اللون، مترابط الطور، وحزمته شبه متوازية.', 'زِد المسافة وقارن قطري البقعتين.'] },
      { t: 'دراسة تباعد الحزمة', mode: 'beam', set: { d: 1 }, fit: ['d|x', 'wl|x'], how: ['سجّل قطر بقعة الليزر على مسافات مختلفة.', 'ارسم القطر بدلالة المسافة: الميل يساوي زاوية التباعد (صغيرة جدًا، نحو 1 mrad).'] },
      { t: 'دراسة انعكاس الليزر', mode: 'beam', set: { d: 3, mir: 30 }, how: ['أدِر المرآة وراقب الحزمة المنعكسة.', 'زاوية الانعكاس تساوي زاوية الورود.'] },
      { t: 'قياس طول موجي باستخدام محزوز انعراج', mode: 'grating', set: { n: 300, D: 1, lam: 650 }, fit: ['lam|x', 's1|x'], how: ['يمر شعاع الليزر عبر محزوز فيه n خط في الميليمتر، وتظهر بقع على شاشة تبعد D.', 'قِس x₁ (بعد البقعة الأولى عن المركز) واحسب sin θ₁ ثم λ = d sin θ₁.', 'بدّل لون الليزر وسجّل: sin θ₁ يتناسب طردًا مع λ.'] },
      { t: 'محاكاة الإصدار المحرَّض', mode: 'levels', set: { Wp: 0.5 }, fit: ['Wp|x', 'ph|x'], how: ['الضخ يرفع الذرات من السوية الأساسية E₁ إلى E₃، فتهبط سريعًا إلى السوية شبه المستقرة E₂.', 'حين يتجاوز N₂ قيمة N₁ (انقلاب سكاني) يتغلب الإصدار المحرَّض فتتضخم الحزمة بين المرآتين.', 'زِد معدل الضخ وسجّل شدة الحزمة: لا ليزر تحت عتبة معينة.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('Wp', 'معدل الضخ', 0, 1, 0.02, 0.5, '', 2);
      api.slider('d', 'المسافة إلى الحائط', 0.5, 20, 0.5, 5, 'm', 1);
      api.slider('mir', 'زاوية المرآة', 0, 60, 1, 30, '°', 0);
      api.select('lam', 'لون الليزر', [[650, 'أحمر 650 nm'], [633, 'أحمر He-Ne 633 nm'], [532, 'أخضر 532 nm'], [405, 'بنفسجي 405 nm']], 650);
      api.slider('n', 'عدد خطوط المحزوز', 100, 1000, 50, 300, 'خط/mm', 0);
      api.slider('D', 'بعد الشاشة D', 0.3, 2, 0.05, 1, 'm', 2);
      const ro = ro5(api);
      const P = api.P(); let N = [1, 0, 0], ph = 0.001, tt = 0, hist = [];
      const vis = m => { api.show(['Wp'], m === 'levels'); api.show(['d', 'mir'], m === 'beam'); api.show(['lam', 'n', 'D'], m === 'grating'); };
      const grat = () => { const d = 1e-3 / P.n, lam = P.lam * 1e-9, s1 = lam / d, th = Math.asin(Math.min(1, s1)), x1 = P.D * Math.tan(th); return { d, s1, th, x1, kmax: Math.floor(d / lam) }; };
      return {
        onMode(m) { vis(m); }, reset() { N = [1, 0, 0]; ph = 0.001; tt = 0; hist = []; }, change() { },
        step(dt) {
          tt += dt; if (api.mode() !== 'levels') return; const h2 = dt * 2;
          for (let k = 0; k < 4; k++) { const [n1, n2, n3] = N, pump = P.Wp * 3 * n1, d32 = n3 * 20, d21 = n2 * 0.3, st = 6 * ph * (n2 - n1); N = [n1 + (-pump + d21 + st) * h2 / 4, n2 + (d32 - d21 - st) * h2 / 4, n3 + (pump - d32) * h2 / 4]; ph = Math.max(1e-4, ph + (st - ph * 1.2 + n2 * 0.002) * h2 / 4); }
        },
        sample() { const m = api.mode(); if (m === 'levels') return { Wp: P.Wp, N1: N[0] * 100, N2: N[1] * 100, ph }; if (m === 'beam') return { d: P.d, wl: 2 + P.d * 1, wb: 30 + P.d * 400 }; const g = grat(); return { n: P.n, D: P.D, x1: g.x1 * 100, s1: g.s1, lam: P.lam }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'levels') {
            relabel(ro, [['N₁ (السوية الأساسية)', F(N[0] * 100, 3) + ' %'], ['N₂ (شبه مستقرة)', F(N[1] * 100, 3) + ' %'], ['N₃', F(N[2] * 100, 3) + ' %'], ['الحالة', N[1] > N[0] ? 'انقلاب سكاني: يعمل الليزر' : 'لا انقلاب سكاني'], ['شدة الحزمة (نسبية)', F(ph, 3)]]);
            const lx = W * 0.08, lw = W * 0.34, ys = [H * 0.82, H * 0.42, H * 0.18];
            ys.forEach((y, k) => { D.line(lx, y, lx + lw, y, C.ink, 2); D.text('E' + (k + 1), lx - 8, y, C.ink, 13, 'right', true); const n = Math.round(N[k] * 24); for (let j = 0; j < n; j++) D.circle(lx + 8 + (j % 12) * (lw - 16) / 11, y - 8 - Math.floor(j / 12) * 10, 3.5, null, C.blue); });
            D.arrow(lx + lw + 16, ys[0], lx + lw + 16, ys[2], C.ok, 2.5, 'ضخ'); D.arrow(lx + lw + 40, ys[2], lx + lw + 40, ys[1], C.mute, 1.5, ''); D.arrow(lx + lw + 64, ys[1], lx + lw + 64, ys[0], C.red, 2.5, 'hf');
            const cx0 = W * 0.6, cx1 = W * 0.95, cy = H / 2;
            D.rect(cx0 + 10, cy - 30, cx1 - cx0 - 20, 60, C.mute, 'rgba(201,48,44,.08)', 1.5, 6);
            D.line(cx0, cy - 45, cx0, cy + 45, C.ink, 5); D.line(cx1, cy - 45, cx1, cy + 45, C.metal, 5);
            D.text('مرآة عاكسة', cx0, cy + 60, C.mute, 11); D.text('مرآة نصف عاكسة', cx1, cy + 60, C.mute, 11);
            const np = Math.min(40, Math.round(ph * 30)); for (let k = 0; k < np; k++) { const f = (tt * 0.9 + k / np) % 2, x = cx0 + 8 + (f < 1 ? f : 2 - f) * (cx1 - cx0 - 16); D.circle(x, cy - 20 + (k * 13) % 40, 2.5, null, C.red); }
            if (ph > 0.05) D.line(cx1, cy, Math.min(W, cx1 + 40), cy, C.red, 1 + Math.min(6, ph * 3));
          } else if (m === 'beam') {
            const wl = 2 + P.d * 1, wb = 30 + P.d * 400;
            relabel(ro, [['قطر بقعة الليزر', F(wl, 3) + ' mm'], ['قطر بقعة المصباح', F(wb, 4) + ' mm'], ['زاوية تباعد الليزر', '≈ 1 mrad'], ['زاوية الانعكاس', P.mir + '° = زاوية الورود'], null]);
            const x0 = W * 0.08, x1 = W * 0.62, y1 = H * 0.28, y2 = H * 0.62, sc = (x1 - x0) / 20;
            D.rect(x0 - 30, y1 - 10, 30, 20, C.ink, C.panel, 1.5, 3); D.text('ليزر', x0 - 15, y1 - 22, C.ink, 12);
            const xd = x0 + P.d * sc; D.poly([[x0, y1 - 1], [xd, y1 - wl / 2 * 0.4], [xd, y1 + wl / 2 * 0.4], [x0, y1 + 1]], null, 1, true, 'rgba(230,40,40,.8)');
            D.line(xd, y1 - 40, xd, y1 + 40, C.ink, 2); D.circle(xd, y1, Math.max(2, wl * 0.4), null, 'rgb(230,40,40)');
            D.circle(x0 - 15, y2, 10, C.ink, '#ffd84d', 1.5); D.text('مصباح', x0 - 15, y2 + 24, C.ink, 12);
            D.poly([[x0, y2 - 3], [xd, y2 - Math.min(H * 0.25, wb * 0.05)], [xd, y2 + Math.min(H * 0.25, wb * 0.05)], [x0, y2 + 3]], null, 1, true, 'rgba(255,216,77,.25)'); D.line(xd, y2 - 60, xd, y2 + 60, C.ink, 2);
            // مرآة
            const mx = W * 0.82, my = H * 0.45, a = P.mir * Math.PI / 180, L = 50;
            D.line(mx - L * Math.cos(Math.PI / 2 - a), my - L * Math.sin(Math.PI / 2 - a), mx + L * Math.cos(Math.PI / 2 - a), my + L * Math.sin(Math.PI / 2 - a), C.metal, 5);
            const inc = [mx - 120, my]; D.line(inc[0], inc[1], mx, my, 'rgb(230,40,40)', 2.5);
            const ang = Math.PI - 2 * a; D.line(mx, my, mx + 120 * Math.cos(ang), my - 120 * Math.sin(ang), 'rgb(230,40,40)', 2.5);
            const nx = Math.cos(Math.PI - a), ny = -Math.sin(Math.PI - a); D.line(mx, my, mx + 50 * nx, my + 50 * ny, C.mute, 1, [4, 4]);
          } else {
            const g = grat(); relabel(ro, [['ثابت المحزوز d', F(g.d * 1e6, 4) + ' µm'], ['sin θ₁ = λ/d', F(g.s1, 4)], ['θ₁', F(g.th * 180 / Math.PI, 3) + '°'], ['x₁ على الشاشة', F(g.x1 * 100, 3) + ' cm'], ['أعلى رتبة مرئية', String(g.kmax)]]);
            const x0 = W * 0.12, gx = W * 0.3, sx = W * 0.85, cy = H / 2, col = wl2rgb(P.lam), sc = (H * 0.42) / Math.max(0.3, P.D * Math.tan(Math.min(1.2, Math.asin(Math.min(0.95, g.s1 * Math.min(2, g.kmax))))));
            D.rect(x0 - 30, cy - 8, 30, 16, C.ink, C.panel, 1.5, 3); D.line(x0, cy, gx, cy, col, 3);
            D.line(gx, cy - 50, gx, cy + 50, C.ink, 3); D.text('محزوز', gx, cy + 66, C.ink, 12);
            D.line(sx, cy - H * 0.45, sx, cy + H * 0.45, C.ink, 3); D.text('شاشة', sx, cy + H * 0.45 + 12, C.ink, 12);
            for (let k = -g.kmax; k <= g.kmax; k++) { const th = Math.asin(k * g.s1), y = cy - P.D * Math.tan(th) * sc; if (Math.abs(y - cy) > H * 0.45) continue; D.line(gx, cy, sx, y, wl2rgb(P.lam, 0.5), 1.2); D.circle(sx, y, 6, null, col); D.text(String(k), sx + 16, y, C.mute, 11); }
            D.text('D = ' + P.D + ' m', (gx + sx) / 2, cy + 20, C.mute, 12);
          }
        }
      };
    }
  });
})();
