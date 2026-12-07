/* الوحدة الثانية: الكهرباء والمغناطيسية */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, MU0 = 4 * Math.PI * 1e-7, deg = Math.PI / 180, e0 = 1.6e-19;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const relabel = (ro, arr) => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); dts.forEach((d, i) => { const a = arr[i]; d.style.display = dds[i].style.display = a ? '' : 'none'; if (a) { d.textContent = a[0]; dds[i].textContent = a[1]; } }); };
  const F = LAB.fmt;
  const ro4 = api => api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', ''], ['e', '—', '']]);
  function dot(D, x, y, r, out, col) { D.circle(x, y, r, col, null, 1.5); if (out) D.circle(x, y, r * 0.28, null, col); else { const q = r * 0.6; D.line(x - q, y - q, x + q, y + q, col, 1.5); D.line(x - q, y + q, x + q, y - q, col, 1.5); } }

  // تتبع خطوط الحقل: f(X,Y) يعيد [Bx,By] بإحداثيات فيزيائية (Y للأعلى)
  function trace(f, X, Y, h, n, stop) {
    const pts = [[X, Y]];
    for (let i = 0; i < n; i++) {
      let [bx, by] = f(X, Y), m = Math.hypot(bx, by); if (m === 0) break;
      const mx = X + bx / m * h / 2, my = Y + by / m * h / 2; [bx, by] = f(mx, my); m = Math.hypot(bx, by); if (m === 0) break;
      X += bx / m * h; Y += by / m * h; pts.push([X, Y]); if (stop(X, Y, i)) break;
    }
    return pts;
  }

  /* ===== 6. المغناطيسية ===== */
  const BH = 2e-5; // المركبة الأفقية للحقل الأرضي (T)
  LAB.add({
    id: 'magnetism', unit: 2, n: 6, title: 'المغناطيسية', short: 'الحقل المغناطيسي',
    sub: 'الحقل المغناطيسي لمغناطيس مستقيم، وللتيار في ناقل مستقيم، وفي وشيعة؛ وانحراف إبرة مغناطيسية تحت تأثير الحقل الأرضي والحقل المدروس.',
    concepts: ['الحقل المغناطيسي', 'خطوط الحقل المغناطيسي', 'الحقل المغناطيسي للأرض', 'الحقل المغناطيسي للتيار الكهربائي', 'الحقل المغناطيسي للوشيعة'],
    modes: [['bar', 'مغناطيس مستقيم'], ['wire', 'ناقل مستقيم'], ['coil', 'وشيعة']],
    laws: [['B = 2×10⁻⁷ · I / d', 'ناقل مستقيم طويل'], ['B = 4π×10⁻⁷ · N I / ℓ', 'داخل وشيعة طويلة'], ['tan α = B / B_H', 'انحراف الإبرة عن منحى الحقل الأرضي'], ['B_H ≈ 2×10⁻⁵ T', 'المركبة الأفقية للحقل الأرضي (قيمة تقريبية)']],
    cols: [['I', 'I', 'A'], ['d', 'd', 'cm'], ['B', 'B', 'T'], ['al', 'α', '°']],
    colsBy: {
      bar: [['d', 'البعد عن القطب', 'cm'], ['B', 'B', 'T'], ['al', 'α', '°']],
      wire: [['I', 'I', 'A'], ['d', 'd', 'cm'], ['B', 'B', 'T'], ['al', 'α', '°']],
      coil: [['N', 'N', 'لفة'], ['l', 'ℓ', 'cm'], ['I', 'I', 'A'], ['B', 'B', 'T'], ['al', 'α', '°']]
    },
    fitBy: { bar: ['d|inv2', 'B|x'], wire: ['d|inv', 'B|x'], coil: ['I|x', 'B|x'] },
    exps: [
      { t: 'رسم خطوط الحقل حول مغناطيس', mode: 'bar', set: { grid: true, lines: true, earth: false }, how: ['لاحظ اتجاه الإبر الصغيرة: تتجه وفق مماس خط الحقل.', 'خطوط الحقل تخرج من القطب الشمالي N وتدخل القطب الجنوبي S.', 'اسحب الإبرة الكبيرة (المسبار) وراقب شدة الحقل B: تتزايد قرب القطبين.'] },
      { t: 'دراسة الحقل حول سلك مستقيم', mode: 'wire', set: { I: 10, earth: true }, fit: ['d|inv', 'B|x'], how: ['السلك عمودي على الشاشة، والتيار خارج منها ⊙.', 'خطوط الحقل دوائر متمركزة على السلك، وجهتها بقاعدة اليد اليمنى.', 'اسحب الإبرة إلى أبعاد مختلفة d وسجّل B.', 'ارسم B بدلالة 1/d: مستقيم ميله 2×10⁻⁷ I.'] },
      { t: 'دراسة الحقل حول وشيعة', mode: 'coil', set: { N: 200, l: 20, I: 2, earth: false }, how: ['الحقل داخل الوشيعة منتظم تقريبًا (خطوط متوازية).', 'خارجها يشبه حقل مغناطيس مستقيم: للوشيعة وجه شمالي ووجه جنوبي.', 'اعكس جهة التيار ولاحظ تبادل الوجهين.'] },
      { t: 'قياس تأثير شدة التيار على الحقل', mode: 'coil', set: { N: 200, l: 20, I: 0.5, earth: true }, fit: ['I|x', 'B|x'], how: ['ثبّت N و ℓ، وغيّر I.', 'سجّل B وزاوية انحراف الإبرة α عند كل قيمة.', 'B يتناسب طردًا مع I، وكذلك tan α.'] },
      { t: 'دراسة تأثير عدد اللفات', mode: 'coil', set: { l: 20, I: 2, N: 50, earth: true }, fit: ['N|x', 'B|x'], how: ['ثبّت I و ℓ، وغيّر عدد اللفات N.', 'سجّل B عند كل قيمة، وارسم B بدلالة N.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('I', 'شدة التيار I', 0.5, 20, 0.5, 10, 'A', 1);
      api.slider('N', 'عدد اللفات N', 20, 500, 10, 200, '', 0);
      api.slider('l', 'طول الوشيعة ℓ', 5, 40, 1, 20, 'cm', 0);
      api.toggle('rev', 'اعكس جهة التيار (أو المغناطيس)', false);
      api.toggle('lines', 'أظهر خطوط الحقل', true);
      api.toggle('grid', 'أظهر إبرًا مغناطيسية صغيرة', false);
      api.toggle('earth', 'أضف الحقل الأرضي B_H (نحو أعلى الشاشة)', true);
      const ro = ro4(api);
      const P = api.P(); let probe = [0.1, 0.06], drag = false, cache = { key: '', lines: [] }, view = null;
      const vis = m => { api.show(['I'], m !== 'bar'); api.show(['N', 'l'], m === 'coil'); };
      // الحقل بإحداثيات فيزيائية (m)، المبدأ في مركز المشهد
      function field(X, Y, m) {
        const s = P.rev ? -1 : 1;
        if (m === 'bar') { const k = 5e-6 * s, a = 0.05; let bx = 0, by = 0; [[a, 1], [-a, -1]].forEach(([px, q]) => { const dx = X - px, dy = Y, r = Math.hypot(dx, dy) + 1e-4; bx += q * k * dx / (r * r * r); by += q * k * dy / (r * r * r); }); return [bx, by]; }
        if (m === 'wire') { const r2 = X * X + Y * Y + 1e-8, k = 2e-7 * P.I * s; return [-k * Y / r2, k * X / r2]; }
        // وشيعة: مقطع طولي، لفات أعلى (⊙) وأسفل (⊗)
        const L = P.l / 100, R = 0.03, nd = 14; let bx = 0, by = 0; const k = 2e-7 * P.I * s * P.N / nd;
        for (let i = 0; i < nd; i++) { const x = -L / 2 + L * (i + 0.5) / nd;[[R, 1], [-R, -1]].forEach(([y, q]) => { const dx = X - x, dy = Y - y, r2 = dx * dx + dy * dy + 2e-6; bx += q * k * -dy / r2; by += q * k * dx / r2; }); }
        return [bx, by];
      }
      function Bnum(m) { if (m === 'wire') return 2e-7 * P.I / Math.max(0.005, Math.hypot(probe[0], probe[1])); if (m === 'coil') { const L = P.l / 100, inside = Math.abs(probe[0]) < L / 2 && Math.abs(probe[1]) < 0.03; const f = field(probe[0], probe[1], m); return inside ? MU0 * P.N * P.I / L : Math.hypot(f[0], f[1]); } const f = field(probe[0], probe[1], m); return Math.hypot(f[0], f[1]); }
      function lines(m) {
        const key = [m, P.I, P.N, P.l, P.rev].join(); if (cache.key === key) return cache.lines; const out = [];
        const lim = 0.25, inb = (X, Y) => Math.abs(X) > lim * 1.6 || Math.abs(Y) > lim;
        if (m === 'bar') { const a = 0.05, sN = P.rev ? -a : a; for (let i = 0; i < 16; i++) { const t = (i + 0.5) / 16 * TAU, f = field; out.push(trace((X, Y) => f(X, Y, m), sN + 0.006 * Math.cos(t), 0.006 * Math.sin(t), 0.003, 900, (X, Y) => inb(X, Y) || Math.hypot(X + sN, Y) < 0.006)); } }
        else if (m === 'wire') { for (let r = 0.02; r < 0.3; r *= 1.45) { const c = []; for (let i = 0; i <= 72; i++) c.push([r * Math.cos(i / 72 * TAU), r * Math.sin(i / 72 * TAU)]); out.push(c); } }
        else { const L = P.l / 100; for (let i = -5; i <= 5; i++) { if (i === 0) continue; const y0 = i * 0.0052; out.push(trace((X, Y) => field(X, Y, m), 0, y0, 0.003, 1400, (X, Y, k) => inb(X, Y) || (k > 30 && Math.abs(X) < 0.003 && Math.abs(Y - y0) < 0.003))); } void L; }
        cache = { key, lines: out }; return out;
      }
      vis('bar');
      return {
        onMode(m) { vis(m); probe = m === 'wire' ? [0.06, 0.03] : m === 'coil' ? [0, 0.01] : [0.11, 0.04]; },
        change() { },
        sample() { const m = api.mode(), B = Bnum(m), f = field(probe[0], probe[1], m), al = Math.atan2(Math.hypot(f[0], f[1]) && B, BH) / deg; const d = m === 'bar' ? Math.hypot(probe[0] - (P.rev ? -0.05 : 0.05), probe[1]) * 100 : Math.hypot(probe[0], probe[1]) * 100; return { I: P.I, N: P.N, l: P.l, d, B, al }; },
        down(x, y) { if (!view) return; const px = view.X(probe[0]), py = view.Y(probe[1]); if (Math.hypot(x - px, y - py) < 40) drag = true; },
        move(x, y, b) { if (drag && b) probe = [view.iX(x), view.iY(y)]; },
        up() { drag = false; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), sc = Math.min(W / 0.62, H / 0.42), cx = W / 2, cy = H / 2;
          view = { X: X => cx + X * sc, Y: Y => cy - Y * sc, iX: x => (x - cx) / sc, iY: y => (cy - y) / sc };
          const vX = view.X, vY = view.Y;
          if (P.lines) lines(m).forEach(pts => { D.poly(pts.map(p => [vX(p[0]), vY(p[1])]), C.blue, 1.2); const k = Math.floor(pts.length / 3); if (pts.length > 10 && k + 1 < pts.length) { const a = pts[k], b = pts[k + 1]; D.arrow(vX(a[0]), vY(a[1]), vX(b[0]) + (vX(b[0]) - vX(a[0])) * 3, vY(b[1]) + (vY(b[1]) - vY(a[1])) * 3, C.blue, 1.4); } });
          if (P.grid) for (let gx = -0.28; gx <= 0.28; gx += 0.04) for (let gy = -0.18; gy <= 0.18; gy += 0.04) {
            const f = field(gx, gy, m); let bx = f[0], by = f[1] + (P.earth ? BH : 0); const mm = Math.hypot(bx, by); if (!mm) continue; bx /= mm; by /= mm; const x = vX(gx), y = vY(gy), r = 9;
            D.line(x - bx * r, y + by * r, x, y, C.mute, 2); D.line(x, y, x + bx * r, y - by * r, C.red, 2);
          }
          if (m === 'bar') { const s = P.rev ? -1 : 1, a = 0.08 * sc, h = 0.022 * sc; D.rect(cx - a, cy - h / 2, a, h, C.ink, s > 0 ? C.blue : C.red, 1.5); D.rect(cx, cy - h / 2, a, h, C.ink, s > 0 ? C.red : C.blue, 1.5); D.text(s > 0 ? 'S' : 'N', cx - a / 2, cy, '#fff', 14, 'center', true); D.text(s > 0 ? 'N' : 'S', cx + a / 2, cy, '#fff', 14, 'center', true); }
          else if (m === 'wire') { dot(D, cx, cy, 12, !P.rev, C.cu); D.text('I', cx + 18, cy - 16, C.cu, 14, 'center', true); }
          else { const L = P.l / 100, R = 0.03, nd = 14; D.rect(vX(-L / 2), vY(R), L * sc, 2 * R * sc, C.line, null, 1); for (let i = 0; i < nd; i++) { const x = vX(-L / 2 + L * (i + 0.5) / nd); dot(D, x, vY(R), 5, !P.rev, C.cu); dot(D, x, vY(-R), 5, P.rev, C.cu); } const right = P.rev ? 'S' : 'N'; D.tag('الوجه ' + (right === 'N' ? 'الشمالي' : 'الجنوبي'), vX(L / 2) + 60, cy, C.ink, 12); D.tag('الوجه ' + (right === 'N' ? 'الجنوبي' : 'الشمالي'), vX(-L / 2) - 60, cy, C.ink, 12); }
          // المسبار: إبرة مغناطيسية
          const f = field(probe[0], probe[1], m), B = Bnum(m); let bx = f[0], by = f[1]; const mm0 = Math.hypot(bx, by) || 1; bx = bx / mm0 * B; by = by / mm0 * B; if (P.earth) by += BH;
          const mm = Math.hypot(bx, by) || 1, px = vX(probe[0]), py = vY(probe[1]), r = 24;
          D.circle(px, py, r + 6, C.ink, C.bg, 1.5);
          D.poly([[px + bx / mm * r, py - by / mm * r], [px - by / mm * 5, py - bx / mm * 5], [px - bx / mm * r, py + by / mm * r], [px + by / mm * 5, py + bx / mm * 5]], null, 1, true, C.mute);
          D.poly([[px + bx / mm * r, py - by / mm * r], [px - by / mm * 5, py - bx / mm * 5], [px + by / mm * 5, py + bx / mm * 5]], null, 1, true, C.red);
          if (P.earth) D.arrow(W - 40, H - 30, W - 40, H - 80, C.ok, 2, 'B_H');
          const al = P.earth ? Math.atan2(Math.hypot(f[0], f[1]) ? B : 0, BH) / deg : NaN;
          const d = m === 'bar' ? Math.hypot(probe[0] - (P.rev ? -0.05 : 0.05), probe[1]) * 100 : Math.hypot(probe[0], probe[1]) * 100;
          relabel(ro, [['شدة الحقل عند الإبرة B', F(B, 3) + ' T'], [m === 'bar' ? 'البعد عن أقرب قطب (N)' : m === 'wire' ? 'البعد عن السلك d' : 'موضع الإبرة', m === 'coil' ? (Math.abs(probe[0]) < P.l / 200 && Math.abs(probe[1]) < 0.03 ? 'داخل الوشيعة' : 'خارج الوشيعة') : F(d, 3) + ' cm'], m === 'coil' ? ['B داخل الوشيعة (نظريًا)', F(MU0 * P.N * P.I / (P.l / 100), 3) + ' T'] : m === 'wire' ? ['2×10⁻⁷ I/d', F(2e-7 * P.I / (d / 100), 3) + ' T'] : null, P.earth ? ['انحراف الإبرة α', F(al, 3) + '°'] : null]);
          D.text('اسحب الإبرة الكبيرة', 12, H - 16, C.mute, 12, 'left');
        }
      };
    }
  });

  /* ===== 7. فعل الحقل المغناطيسي في التيار ===== */
  const PART = { e: [9.1e-31, -e0, 'إلكترون'], p: [1.67e-27, e0, 'بروتون'], a: [6.64e-27, 2 * e0, 'جسيم ألفا'] };
  LAB.add({
    id: 'laplace', unit: 2, n: 7, title: 'فعل الحقل المغناطيسي في التيار الكهربائي', short: 'قوة لابلاس',
    sub: 'تجربة السكتين (قوة لابلاس)، ومبدأ المحرك الكهربائي، وحركة جسيم مشحون في حقل مغناطيسي منتظم.',
    concepts: ['قوة لابلاس', 'القوة المؤثرة في ناقل يمر فيه تيار', 'اتجاه القوة المغناطيسية', 'المحرك الكهربائي', 'حركة الشحنات في حقل مغناطيسي'],
    modes: [['rails', 'تجربة السكتين'], ['motor', 'المحرك الكهربائي'], ['particle', 'جسيم مشحون في حقل']],
    laws: [['F = I · ℓ · B · sin α', 'شدة قوة لابلاس'], ['F⃗ = I ℓ⃗ ∧ B⃗', 'جهتها بقاعدة اليد اليمنى'], ['Γ = N I S B sin θ', 'عزم المزدوجة على إطار'], ['f = |q| v B ,  r = m v / (|q| B)', 'قوة لورنتز ونصف قطر المسار'], ['T = 2π m / (|q| B)', 'دور الحركة الدائرية']],
    cols: [['I', 'I', 'A'], ['L', 'ℓ', 'cm'], ['B', 'B', 'T'], ['F', 'F', 'N']],
    colsBy: {
      rails: [['I', 'I', 'A'], ['L', 'ℓ', 'cm'], ['B', 'B', 'T'], ['al', 'α', '°'], ['F', 'F', 'N']],
      motor: [['N', 'N', ''], ['I', 'I', 'A'], ['B', 'B', 'T'], ['G', 'Γmax', 'N·m']],
      particle: [['v', 'v', 'm/s'], ['B', 'B', 'T'], ['r', 'r', 'm'], ['T', 'T', 's']]
    },
    fitBy: { rails: ['I|x', 'F|x'], motor: ['I|x', 'G|x'], particle: ['v|x', 'r|x'] },
    exps: [
      { t: 'ناقل يمر فيه تيار داخل حقل مغناطيسي', mode: 'rails', set: { I: 5, L: 10, B: 0.1, al: 90, revI: false, revB: false }, fit: ['I|x', 'F|x'], how: ['الساق النحاسية تستند إلى سكتين أفقيتين داخل حقل شاقولي منتظم.', 'عند إغلاق الدارة تتحرك الساق تحت تأثير قوة لابلاس.', 'غيّر I وسجّل F: القوة تتناسب طردًا مع I.'] },
      { t: 'تغيير اتجاه التيار', mode: 'rails', set: { I: 5, L: 10, B: 0.1, al: 90 }, how: ['فعّل «اعكس جهة التيار» ولاحظ انعكاس جهة الحركة.', 'ثم اعكس جهة الحقل أيضًا: تعود القوة إلى جهتها الأولى.', 'طبّق قاعدة اليد اليمنى: الإبهام F، والسبابة I، والوسطى B.'] },
      { t: 'تغيير شدة الحقل المغناطيسي', mode: 'rails', set: { I: 5, L: 10, al: 90, B: 0.02 }, fit: ['B|x', 'F|x'], how: ['ثبّت I و ℓ وغيّر B.', 'سجّل F وارسمها بدلالة B: الميل يساوي Iℓ.'] },
      { t: 'دراسة تأثير طول الناقل', mode: 'rails', set: { I: 5, B: 0.1, al: 90, L: 4 }, fit: ['L|x', 'F|x'], how: ['غيّر المسافة بين السكتين ℓ (طول الجزء المغمور في الحقل).', 'سجّل F وارسمها بدلالة ℓ. ثم غيّر الزاوية α بين الناقل والحقل: F = IℓB sin α.'] },
      { t: 'بناء نموذج محرك كهربائي بسيط', mode: 'motor', set: { N: 50, I: 2, B: 0.2, S: 20 }, fit: ['I|x', 'G|x'], how: ['إطار مستطيل فيه N لفة يدور بين قطبي مغناطيس.', 'المبدّل (الحلقتان المشقوقتان) يعكس التيار كل نصف دورة فيبقى الدوران بجهة واحدة.', 'غيّر I وسجّل عزم المزدوجة الأعظمي.'] },
      { t: 'حركة جسيم مشحون في حقل مغناطيسي', mode: 'particle', set: { pt: 'e', v: 5, Bm: 0.3 }, fit: ['v|x', 'r|x'], how: ['يدخل الجسيم الحقل عموديًا عليه فيرسم قوسًا دائريًا.', 'غيّر السرعة وسجّل نصف القطر: r يتناسب طردًا مع v.', 'بدّل الجسيم: الإلكترون ينحرف بجهة معاكسة للبروتون.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('I', 'شدة التيار I', 0.5, 10, 0.5, 5, 'A', 1);
      api.slider('L', 'طول الناقل في الحقل ℓ', 2, 20, 1, 10, 'cm', 0);
      api.slider('B', 'شدة الحقل B', 0.01, 0.5, 0.01, 0.1, 'T', 2);
      api.slider('al', 'الزاوية بين الناقل والحقل α', 0, 90, 5, 90, '°', 0);
      api.toggle('revI', 'اعكس جهة التيار', false);
      api.toggle('revB', 'اعكس جهة الحقل', false);
      api.slider('N', 'عدد لفات الإطار N', 10, 200, 10, 50, '', 0);
      api.slider('S', 'مساحة الإطار S', 5, 50, 1, 20, 'cm²', 0);
      api.select('pt', 'الجسيم', Object.keys(PART).map(k => [k, PART[k][2]]), 'e');
      api.slider('v', 'السرعة v (×10⁶ m/s)', 0.5, 20, 0.5, 5, '', 1);
      api.slider('Bm', 'شدة الحقل B', 0.1, 50, 0.1, 0.3, 'mT', 1);
      const ro = ro4(api);
      const P = api.P(); let x = 0, vx = 0, th = 0.3, w = 0, trail = [], tp = 0;
      const vis = m => { api.show(['I', 'B'], m !== 'particle'); api.show(['L', 'al', 'revI', 'revB'], m === 'rails'); api.show(['N', 'S'], m === 'motor'); api.show(['pt', 'v', 'Bm'], m === 'particle'); };
      const Fr = () => P.I * P.L / 100 * P.B * Math.sin(P.al * deg);
      const part = () => { const [m, q] = PART[P.pt], v = P.v * 1e6, B = P.Bm * 1e-3, r = m * v / (Math.abs(q) * B); return { m, q, v, B, r, T: TAU * m / (Math.abs(q) * B) }; };
      return {
        onMode(m) { vis(m); }, reset() { x = 0; vx = 0; th = 0.3; w = 0; trail = []; tp = 0; }, change() { x = 0; vx = 0; trail = []; tp = 0; },
        step(dt) {
          const m = api.mode();
          if (m === 'rails') { const s = (P.revI ? -1 : 1) * (P.revB ? -1 : 1); vx += -s * Fr() / 0.02 * dt * 0.05; x += vx * dt; if (Math.abs(x) > 0.25) { x = 0; vx = 0; } }
          else if (m === 'motor') { const G = P.N * P.I * P.S * 1e-4 * P.B * Math.abs(Math.sin(th)); w += (G * 400 - w * 0.8) * dt; th += w * dt * 0.2; }
          else tp += dt;
        },
        sample() { const m = api.mode(); if (m === 'rails') return { I: P.I, L: P.L, B: P.B, al: P.al, F: Fr() }; if (m === 'motor') return { N: P.N, I: P.I, B: P.B, G: P.N * P.I * P.S * 1e-4 * P.B }; const p = part(); return { v: p.v, B: p.B, r: p.r, T: p.T }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'rails') {
            const sI = P.revI ? -1 : 1, sB = P.revB ? -1 : 1, s = sI * sB, sc = Math.min(W * 0.8 / 0.6, 1200), cx = W / 2, cy = H / 2, gap = P.L / 100 * sc * 0.9 + 30;
            relabel(ro, [['قوة لابلاس F', F(Fr(), 3) + ' N'], ['جهة القوة', s > 0 ? 'نحو اليسار' : 'نحو اليمين'], ['جهة الحقل', sB > 0 ? 'شاقولي نحو الأعلى ⊙' : 'شاقولي نحو الأسفل ⊗'], ['جهة التيار في الساق', sI > 0 ? 'من الأعلى إلى الأسفل' : 'من الأسفل إلى الأعلى']]);
            for (let gx = 40; gx < W - 20; gx += 46) for (let gy = 30; gy < H - 20; gy += 46) dot(D, gx, gy, 6, sB > 0, C.grid === '#1b263a' ? '#33476a' : '#c3cede');
            D.line(60, cy - gap / 2, W - 30, cy - gap / 2, C.metal, 6); D.line(60, cy + gap / 2, W - 30, cy + gap / 2, C.metal, 6);
            D.line(60, cy - gap / 2, 60, cy - 18, C.cu, 2); D.line(60, cy + gap / 2, 60, cy + 18, C.cu, 2);
            D.line(48, cy - 8, 72, cy - 8, C.ink, 3); D.line(54, cy + 8, 66, cy + 8, C.ink, 3); D.text(sI > 0 ? '+' : '−', 84, cy - 12, C.ink, 13); D.text(sI > 0 ? '−' : '+', 84, cy + 12, C.ink, 13);
            const rx = cx + x * sc; D.line(rx, cy - gap / 2 - 14, rx, cy + gap / 2 + 14, C.cu, 9);
            D.arrow(rx + 14, cy - 18 * sI, rx + 14, cy + 18 * sI, C.ink, 2, 'I');
            D.arrow(rx, cy, rx - s * clamp(Fr() * 90, 12, 160), cy, C.ok, 3.5, 'F');
            D.tag('B ' + (sB > 0 ? '⊙' : '⊗') + ' = ' + P.B + ' T', W - 80, 24, C.ink, 13);
          } else if (m === 'motor') {
            const G = P.N * P.I * P.S * 1e-4 * P.B;
            relabel(ro, [['عزم المزدوجة الأعظمي', F(G, 3) + ' N·m'], ['العزم الآن', F(G * Math.abs(Math.sin(th)), 3) + ' N·m'], ['زاوية الإطار', F(((th / deg) % 360 + 360) % 360, 3) + '°'], null]);
            const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.28;
            D.rect(cx - R - 90, cy - 60, 60, 120, C.ink, C.red, 1.5, 6); D.text('N', cx - R - 60, cy, '#fff', 20, 'center', true);
            D.rect(cx + R + 30, cy - 60, 60, 120, C.ink, C.blue, 1.5, 6); D.text('S', cx + R + 60, cy, '#fff', 20, 'center', true);
            for (let y = -45; y <= 45; y += 22) D.arrow(cx - R - 26, cy + y, cx + R + 24, cy + y, C.grid === '#1b263a' ? '#33476a' : '#c3cede', 1.2);
            // منظر علوي للإطار: قطعة تدور حول المحور
            const ex = R * Math.cos(th), ey = R * Math.sin(th) * 0.9;
            D.line(cx - ex, cy - ey, cx + ex, cy + ey, C.cu, 7); D.circle(cx, cy, 6, null, C.ink);
            const sgn = Math.sin(th) >= 0 ? 1 : -1;
            dot(D, cx + ex, cy + ey, 9, sgn > 0, C.ink); dot(D, cx - ex, cy - ey, 9, sgn < 0, C.ink);
            D.arrow(cx + ex, cy + ey, cx + ex, cy + ey - 46 * sgn, C.ok, 3, 'F'); D.arrow(cx - ex, cy - ey, cx - ex, cy - ey + 46 * sgn, C.ok, 3, 'F');
            D.text('منظر علوي للإطار والمبدّل يعكس التيار كل نصف دورة', W / 2, H - 18, C.mute, 12);
          } else {
            const p = part(), s = Math.sign(p.q);
            relabel(ro, [['نصف قطر المسار r', F(p.r, 3) + ' m'], ['الدور T', F(p.T, 3) + ' s'], ['قوة لورنتز f', F(Math.abs(p.q) * p.v * p.B, 3) + ' N'], ['الجسيم', PART[P.pt][2] + (s < 0 ? ' (شحنة سالبة)' : ' (شحنة موجبة)')]]);
            const fw = 0.4, sc = Math.min(W * 0.75 / fw, (H - 40) / fw), fx = W * 0.15, fy = H / 2 - fw * sc / 2;
            D.rect(fx, fy, fw * sc, fw * sc, C.line, C.panel, 1);
            for (let gx = fx + 20; gx < fx + fw * sc; gx += 40) for (let gy = fy + 20; gy < fy + fw * sc; gy += 40) dot(D, gx, gy, 5, false, C.mute);
            D.text('B ⊗', fx + fw * sc - 24, fy + 16, C.ink, 13, 'center', true);
            const y0 = fy + fw * sc / 2, rpx = p.r * sc, dir = -s; // جهة الانحناء على الشاشة
            const pts = [[fx - 50, y0], [fx, y0]]; let ex = null;
            for (let a = 0; a <= Math.PI; a += 0.02) { const px = fx + rpx * Math.sin(a), py = y0 + dir * rpx * (1 - Math.cos(a)); if (px > fx + fw * sc || py < fy || py > fy + fw * sc) { ex = [px, py, a]; break; } pts.push([px, py]); }
            if (ex) { const a = ex[2]; for (let k = 1; k < 30; k++) pts.push([ex[0] + Math.cos(a) * k * 10, ex[1] + dir * Math.sin(a) * k * 10]); } else for (let k = 1; k < 20; k++) pts.push([fx - k * 10, y0 + dir * 2 * rpx]);
            D.poly(pts, C.cu, 1.5, false); const L = pts.length, k = Math.floor((tp * 40) % L); D.circle(pts[k][0], pts[k][1], 7, C.ink, s < 0 ? C.blue : C.red);
            D.text(s < 0 ? '−' : '+', pts[k][0], pts[k][1], '#fff', 12, 'center', true);
            D.tag('r = ' + F(p.r, 3) + ' m', fx + fw * sc / 2, fy - 16, C.ink, 13);
          }
        }
      };
    }
  });

  /* ===== 8. التحريض الكهرطيسي ===== */
  LAB.add({
    id: 'induction', unit: 2, n: 8, title: 'التحريض الكهرطيسي', short: 'التحريض الكهرطيسي',
    sub: 'تغيّر التدفق المغناطيسي عبر دارة مغلقة يولّد فيها قوة محركة كهربائية متحرضة وتيارًا متحرضًا يعاكس سببه.',
    concepts: ['التدفق المغناطيسي', 'قانون فاراداي', 'قانون لنز', 'القوة المحركة الكهربائية المتحرضة', 'التيارات المتحرضة', 'تطبيقات التحريض'],
    modes: [['magnet', 'مغناطيس ووشيعة'], ['rod', 'ساق تتحرك على سكتين'], ['eddy', 'التيارات الدوامية']],
    laws: [['Φ = N · B · S · cos θ', 'التدفق المغناطيسي (Wb)'], ['ε = − dΦ/dt', 'قانون فاراداي'], ['ε = B ℓ v ,  i = ε / R', 'ساق تتحرك عموديًا على الحقل'], ['F = B i ℓ', 'قوة لابلاس المعاكسة للحركة (قانون لنز)']],
    cols: [['v', 'v', 'm/s'], ['N', 'N', ''], ['S', 'S', 'cm²'], ['e', 'εmax', 'V']],
    colsBy: {
      magnet: [['v', 'v', 'm/s'], ['N', 'N', ''], ['S', 'S', 'cm²'], ['e', 'εmax', 'V']],
      rod: [['B', 'B', 'T'], ['L', 'ℓ', 'm'], ['v', 'v', 'm/s'], ['e', 'ε', 'V'], ['i', 'i', 'A']],
      eddy: [['t1', 'زمن السقوط في أنبوب بلاستيكي', 's'], ['t2', 'زمن السقوط في أنبوب نحاسي', 's']]
    },
    fitBy: { magnet: ['v|x', 'e|x'], rod: ['v|x', 'e|x'], eddy: ['t1|x', 't2|x'] },
    exps: [
      { t: 'تحريك مغناطيس داخل وشيعة', mode: 'magnet', set: { v: 0.5, N: 200, S: 12 }, how: ['المغناطيس يقترب من الوشيعة ثم يبتعد عنها.', 'يتحرك مؤشر المقياس في جهة عند الاقتراب وفي الجهة المعاكسة عند الابتعاد.', 'لا يمر تيار عندما يتوقف المغناطيس: يلزم تغير التدفق.'] },
      { t: 'تغيير سرعة حركة المغناطيس', mode: 'magnet', set: { N: 200, S: 12, v: 0.2 }, fit: ['v|x', 'e|x'], how: ['غيّر السرعة v، وانتظر مرور المغناطيس، ثم سجّل εmax.', 'ارسم εmax بدلالة v: علاقة طردية.'] },
      { t: 'تغيير عدد لفات الوشيعة', mode: 'magnet', set: { v: 0.5, S: 12, N: 50 }, fit: ['N|x', 'e|x'], how: ['غيّر N وسجّل εmax بعد كل مرور.', 'القوة المحركة المتحرضة تتناسب طردًا مع عدد اللفات.'] },
      { t: 'تغيير مساحة الوشيعة', mode: 'rod', set: { B: 0.5, L: 0.2, v: 1, R: 2 }, fit: ['L|x', 'e|x'], how: ['الساق تتحرك فتتغير مساحة الدارة المغمورة في الحقل.', 'غيّر طول الساق ℓ والسرعة v وسجّل ε = Bℓv.'] },
      { t: 'دراسة جهة التيار المتحرض', mode: 'magnet', set: { v: 0.4, N: 200, S: 12 }, how: ['راقب القطب الذي يظهر على وجه الوشيعة المقابل للمغناطيس.', 'عند الاقتراب يكون الوجه المقابل من نوع قطب المغناطيس نفسه (تنافر).', 'عند الابتعاد يصبح من النوع المخالف (تجاذب): التيار المتحرض يعاكس سبب حدوثه.'] },
      { t: 'دراسة التيارات الدوامية', mode: 'eddy', set: { slit: false }, how: ['يسقط مغناطيسان متماثلان معًا في أنبوبين: بلاستيكي ونحاسي.', 'في النحاس تتولد تيارات دوامية تعاكس الحركة فيسقط المغناطيس ببطء.', 'فعّل «أنبوب نحاسي مشقوق»: تضعف التيارات الدوامية ويقصر زمن السقوط.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('v', 'السرعة v', 0.1, 2, 0.1, 0.5, 'm/s', 1);
      api.slider('N', 'عدد لفات الوشيعة N', 20, 500, 10, 200, '', 0);
      api.slider('S', 'مساحة مقطع الوشيعة S', 4, 30, 1, 12, 'cm²', 0);
      api.slider('B', 'شدة الحقل B', 0.1, 1, 0.05, 0.5, 'T', 2);
      api.slider('L', 'طول الساق ℓ', 0.05, 0.4, 0.01, 0.2, 'm', 2);
      api.slider('R', 'مقاومة الدارة R', 0.5, 10, 0.5, 2, 'Ω', 1);
      api.toggle('slit', 'أنبوب نحاسي مشقوق', false);
      const ro = ro4(api);
      const ge = api.graph('القوة المحركة المتحرضة ε (V)', [['ε', 'cu']], { win: 6 });
      const gf = api.graph('التدفق Φ (Wb)', [['Φ', 'blue']], { win: 6 });
      const P = api.P(); let z = -0.3, dirz = 1, emax = 0, xr = 0, y1 = 0, y2 = 0, v2 = 0, t1 = NaN, t2 = NaN, tf = 0, prevPhi = null, eNow = 0;
      const mm = 1.5; // العزم المغناطيسي للمغناطيس (A·m²)
      const phi = zz => { const R = Math.sqrt(P.S * 1e-4 / Math.PI); return P.N * MU0 * mm * R * R / (2 * Math.pow(zz * zz + R * R, 1.5)); };
      const vis = m => { api.show(['v'], m !== 'eddy'); api.show(['N', 'S'], m === 'magnet'); api.show(['B', 'L', 'R'], m === 'rod'); api.show(['slit'], m === 'eddy'); ge.show(m !== 'eddy'); gf.show(m !== 'eddy'); };
      return {
        onMode(m) { vis(m); }, reset() { z = -0.3; dirz = 1; emax = 0; xr = 0; y1 = y2 = v2 = 0; t1 = t2 = NaN; tf = 0; prevPhi = null; },
        change() { emax = 0; },
        step(dt) {
          const m = api.mode();
          if (m === 'magnet') { const z0 = z; z += dirz * P.v * dt; if (z > 0.3) { z = 0.3; dirz = -1; } if (z < -0.3) { z = -0.3; dirz = 1; } const p = phi(z); eNow = prevPhi === null ? 0 : -(p - phi(z0)) / dt; prevPhi = p; emax = Math.max(emax, Math.abs(eNow)); }
          else if (m === 'rod') { xr += P.v * dt; if (xr > 0.5) xr = 0; eNow = P.B * P.L * P.v; }
          else { tf += dt; const L = 1; if (y1 < L) { y1 = 0.5 * 9.8 * tf * tf; if (y1 >= L) { y1 = L; t1 = Math.sqrt(2 * L / 9.8); } } if (y2 < L) { const k = P.slit ? 0.35 : 1, vt = 0.12 / k; v2 += (9.8 - 9.8 * v2 / vt) * dt; y2 += v2 * dt; if (y2 >= L) { y2 = L; t2 = tf; } } }
        },
        sample() { const m = api.mode(); if (m === 'magnet') return { v: P.v, N: P.N, S: P.S, e: emax }; if (m === 'rod') return { B: P.B, L: P.L, v: P.v, e: P.B * P.L * P.v, i: P.B * P.L * P.v / P.R }; return { t1, t2 }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'magnet') {
            if (api.t() > 0) { ge.push(api.t(), [eNow]); gf.push(api.t(), [phi(z)]); }
            const approaching = (z < 0 && dirz > 0) || (z > 0 && dirz < 0);
            relabel(ro, [['ε الآن', F(eNow, 3) + ' V'], ['εmax', F(emax, 3) + ' V'], ['التدفق Φ', F(phi(z), 3) + ' Wb'], ['تأثير الوشيعة', Math.abs(eNow) < 1e-4 ? 'لا تيار' : approaching ? 'تنافر (الوجه المقابل من نوع القطب نفسه)' : 'تجاذب (الوجه المقابل من نوع مخالف)']]);
            const cx = W / 2, cy = H * 0.42, sc = W * 0.8 / 0.7, R = Math.sqrt(P.S * 1e-4 / Math.PI) * sc * 3 + 18, cl = 0.08 * sc;
            for (let i = 0; i < 16; i++) { const x = cx - cl / 2 + cl * i / 15; D.ctx.save(); D.ctx.strokeStyle = C.cu; D.ctx.lineWidth = 2.5; D.ctx.beginPath(); D.ctx.ellipse(x, cy, 6, R, 0, 0, 7); D.ctx.stroke(); D.ctx.restore(); }
            const mx = cx + z * sc, ml = 0.1 * sc; D.rect(mx - ml, cy - 12, ml / 2, 24, C.ink, C.blue, 1.5); D.rect(mx - ml / 2, cy - 12, ml / 2, 24, C.ink, C.red, 1.5); D.text('S', mx - ml * 0.75, cy, '#fff', 13, 'center', true); D.text('N', mx - ml * 0.25, cy, '#fff', 13, 'center', true);
            D.arrow(mx - ml / 2, cy - 30, mx - ml / 2 + dirz * 40, cy - 30, C.ink, 2, 'v');
            if (Math.abs(eNow) > 1e-4) { const face = approaching ? (z < 0 ? 'N' : 'S') : (z < 0 ? 'S' : 'N'); const fx = z < 0 ? cx - cl / 2 - 22 : cx + cl / 2 + 22; D.tag(face, fx, cy - R - 14, face === 'N' ? C.red : C.blue, 14); }
            // المقياس (غلفانومتر)
            const gx = cx, gy = H - 50, gr = 46; D.line(cx - cl / 2, cy + R, cx - cl / 2, gy, C.cu, 1.5); D.line(cx + cl / 2, cy + R, cx + cl / 2, gy, C.cu, 1.5);
            D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(gx, gy, gr, Math.PI, 0); D.ctx.closePath(); D.ctx.fillStyle = C.bg; D.ctx.fill(); D.ctx.strokeStyle = C.ink; D.ctx.lineWidth = 1.5; D.ctx.stroke(); D.ctx.restore();
            const ang = clamp(eNow / Math.max(0.02, P.N * 1.5e-4 * 4), -1, 1) * 1.3; D.line(gx, gy, gx + Math.sin(ang) * gr * 0.9, gy - Math.cos(ang) * gr * 0.9, C.red, 2.5); D.text('0', gx, gy - gr - 8, C.mute, 11);
          } else if (m === 'rod') {
            const e = P.B * P.L * P.v, i = e / P.R;
            if (api.t() > 0) { ge.push(api.t(), [e]); gf.push(api.t(), [P.B * P.L * xr]); }
            relabel(ro, [['ε = Bℓv', F(e, 3) + ' V'], ['i = ε/R', F(i, 3) + ' A'], ['قوة لابلاس المعاكسة', F(P.B * i * P.L, 3) + ' N'], ['الاستطاعة المبددة', F(e * i, 3) + ' W']]);
            const sc = Math.min(W * 0.8 / 0.6, (H - 60) / 0.45), x0 = W * 0.12, cy = H / 2, gap = P.L * sc;
            for (let gx = 30; gx < W; gx += 42) for (let gy = 25; gy < H; gy += 42) dot(D, gx, gy, 5, false, C.grid === '#1b263a' ? '#33476a' : '#c3cede');
            D.rect(x0, cy - gap / 2, xr * sc + 20, gap, null, C.water);
            D.line(x0, cy - gap / 2, W - 20, cy - gap / 2, C.metal, 5); D.line(x0, cy + gap / 2, W - 20, cy + gap / 2, C.metal, 5); D.line(x0, cy - gap / 2, x0, cy + gap / 2, C.metal, 5);
            D.rect(x0 - 8, cy - 18, 16, 36, C.ink, C.bg, 1.5); D.text('R', x0 - 22, cy, C.ink, 13, 'center', true);
            const rx = x0 + 20 + xr * sc; D.line(rx, cy - gap / 2 - 10, rx, cy + gap / 2 + 10, C.cu, 8);
            D.arrow(rx + 12, cy, rx + 60, cy, C.ink, 2, 'v'); D.arrow(rx - 12, cy, rx - 12 - clamp(P.B * i * P.L * 200, 10, 120), cy, C.ok, 3, 'F'); D.arrow(rx + 16, cy + gap / 4, rx + 16, cy - gap / 4, C.cu, 2, 'i');
            D.tag('B ⊗ = ' + P.B + ' T', W - 70, 22, C.ink, 13); D.tag('المساحة المغمورة تتزايد ← التدفق يتزايد', W / 2, H - 18, C.mute, 12);
          } else {
            relabel(ro, [['زمن السقوط في البلاستيك', isNaN(t1) ? '…' : F(t1, 3) + ' s'], ['زمن السقوط في النحاس', isNaN(t2) ? '…' : F(t2, 3) + ' s'], ['طول الأنبوب', '1 m'], ['السبب', 'التيارات الدوامية في جدار النحاس تعاكس الحركة']]);
            const top = 30, h = H - 70, x1 = W * 0.33, x2 = W * 0.66;
            [[x1, 'بلاستيك', y1, C.panel], [x2, P.slit ? 'نحاس مشقوق' : 'نحاس', y2, 'rgba(200,110,50,.35)']].forEach(([x, lab, y, col]) => { D.rect(x - 22, top, 44, h, C.ink, col, 1.5); D.rect(x - 12, top + y * (h - 30), 24, 30, C.ink, C.red, 1.5); D.text(lab, x, top + h + 18, C.ink, 13); });
            if (P.slit) D.line(x2, top, x2, top + h, C.bg, 3);
          }
        }
      };
    }
  });

  /* ===== 9. الدارات المهتزة ===== */
  LAB.add({
    id: 'lc', unit: 2, n: 9, title: 'الدارات المهتزة والتيارات عالية التواتر', short: 'الدارة المهتزة LC',
    sub: 'مكثفة مشحونة تُفرَّغ في وشيعة: تتبادل الطاقة دوريًا بين الحقل الكهربائي في المكثفة والحقل المغناطيسي في الوشيعة.',
    concepts: ['دارة LC', 'المكثفة والوشيعة', 'التبادل الدوري للطاقة الكهربائية والمغناطيسية', 'تواتر الاهتزازات', 'الدارات عالية التواتر'],
    laws: [['q = Qmax cos(ω₀t) ,  i = −ω₀ Qmax sin(ω₀t)', 'تابعا الشحنة والشدة'], ['T₀ = 2π √(L C) ,  f₀ = 1/(2π √(LC))', 'علاقة طومسون'], ['E = q²/(2C) + ½ L i² = Qmax²/(2C)', 'الطاقة الكلية'], ['Qmax = C · U₀', 'الشحنة الابتدائية']],
    cols: [['C', 'C', 'µF'], ['L', 'L', 'mH'], ['T', 'T₀ المقيس', 'ms'], ['f', 'f₀', 'Hz']],
    fit: ['C|x', 'T|x2'],
    exps: [
      { t: 'شحن مكثفة وتفريغها عبر وشيعة', set: { C: 10, L: 100, U: 6, R: 0 }, how: ['تُشحن المكثفة بالمولد (الوضع 1)، ثم تُقلب البادلة إلى الوشيعة (الوضع 2).', 'راقب الشحنة تنتقل بين لبوسي المكثفة جيئةً وذهابًا.', 'اضغط ↺ لإعادة الشحن والتفريغ.'] },
      { t: 'مراقبة تغير التوتر مع الزمن', set: { C: 10, L: 100, U: 6, R: 0 }, how: ['مخطط u_C(t) جيبي، ومخطط i(t) جيبي متأخر عنه ربع دور.', 'لاحظ أن i تكون عظمى حين تنعدم u_C.'] },
      { t: 'تغيير سعة المكثفة', set: { L: 100, U: 6, R: 0, C: 2 }, fit: ['C|x', 'T|x2'], how: ['ثبّت L وغيّر C.', 'انتظر ظهور T₀ المقيس ثم سجّل قياسًا.', 'ارسم T₀² بدلالة C: الميل 4π²L.'] },
      { t: 'تغيير ذاتية الوشيعة', set: { C: 10, U: 6, R: 0, L: 20 }, fit: ['L|x', 'T|x2'], how: ['ثبّت C وغيّر L، وسجّل T₀ المقيس.', 'ارسم T₀² بدلالة L: الميل 4π²C.'] },
      { t: 'أثر المتغيرات على تواتر الدارة', set: { C: 1, L: 10, U: 6, R: 0 }, fit: ['C|inv', 'f|x2'], how: ['f₀² يتناسب عكسًا مع C.', 'أضف مقاومة R صغيرة: تتخامد الاهتزازات ويبقى الدور شبه ثابت.', 'التيارات عالية التواتر تتطلب C و L صغيرتين.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('C', 'سعة المكثفة C', 0.5, 50, 0.5, 10, 'µF', 1);
      api.slider('L', 'ذاتية الوشيعة L', 5, 500, 5, 100, 'mH', 0);
      api.slider('U', 'توتر الشحن U₀', 1, 12, 0.5, 6, 'V', 1);
      api.slider('R', 'مقاومة الدارة R', 0, 100, 1, 0, 'Ω', 0);
      const ro = api.readouts([['T0', 'T₀ = 2π√(LC)', 'ms'], ['Tm', 'T₀ المقيس', 'ms'], ['f', 'f₀', 'Hz'], ['u', 'u_C', 'V'], ['i', 'i', 'mA'], ['E', 'الطاقة الكلية', 'mJ']]);
      const gu = api.graph('التوتر بين لبوسي المكثفة u_C (V) والشدة i (mA)', [['u_C', 'blue'], ['i', 'cu']], { win: 40, ts: 1 });
      const ge = api.graph('الطاقة (mJ)', [['كهربائية', 'blue'], ['مغناطيسية', 'cu'], ['الكلية', 'ink']], { win: 40, ts: 1 });
      const P = api.P(); let q, i, ts, Tm, lastZ, tsim;
      function reset() { q = P.C * 1e-6 * P.U; i = 0; tsim = 0; Tm = NaN; lastZ = null; const T0 = TAU * Math.sqrt(P.L * 1e-3 * P.C * 1e-6); ts = T0 / 2.5; gu.opt.ts = ge.opt.ts = ts * 1000; gu.opt.win = ge.opt.win = T0 * 3000; gu.clear(); ge.clear(); }
      reset();
      return {
        reset, change: reset,
        step(dt) {
          const h = dt * ts, n = 20, Ls = P.L * 1e-3, Cs = P.C * 1e-6;
          for (let k = 0; k < n; k++) { const hh = h / n, i0 = i; i += (-q / Cs - P.R * i) / Ls * hh; q += i * hh; tsim += hh; if (i0 < 0 && i >= 0) { if (lastZ !== null) Tm = tsim - lastZ; lastZ = tsim; } }
        },
        sample() { const T0 = TAU * Math.sqrt(P.L * 1e-3 * P.C * 1e-6); return { C: P.C, L: P.L, T: isNaN(Tm) ? T0 * 1000 : Tm * 1000, f: 1 / (isNaN(Tm) ? T0 : Tm) }; },
        draw(D, W, H) {
          const C = api.C(), Cs = P.C * 1e-6, Ls = P.L * 1e-3, T0 = TAU * Math.sqrt(Ls * Cs), u = q / Cs, We = q * q / (2 * Cs), Wm = 0.5 * Ls * i * i;
          ro.set('T0', T0 * 1000); ro.set('Tm', isNaN(Tm) ? 'ينتظر دورًا كاملًا' : Tm * 1000); ro.set('f', 1 / T0); ro.set('u', u); ro.set('i', i * 1000); ro.set('E', (We + Wm) * 1000);
          if (api.t() > 0) { gu.push(api.t(), [u, i * 1000]); ge.push(api.t(), [We * 1000, Wm * 1000, (We + Wm) * 1000]); }
          const x0 = W * 0.18, x1 = W * 0.72, y0 = H * 0.22, y1 = H * 0.78, cx = x0, cyc = (y0 + y1) / 2;
          // أسلاك
          D.line(x0, y0, x1, y0, C.ink, 2); D.line(x0, y1, x1, y1, C.ink, 2); D.line(x0, y0, x0, cyc - 14, C.ink, 2); D.line(x0, cyc + 14, x0, y1, C.ink, 2);
          D.line(x1, y0, x1, cyc - 50, C.ink, 2); D.line(x1, cyc + 50, x1, y1, C.ink, 2);
          // المكثفة
          D.line(cx - 34, cyc - 14, cx + 34, cyc - 14, C.ink, 4); D.line(cx - 34, cyc + 14, cx + 34, cyc + 14, C.ink, 4);
          const qn = clamp(u / P.U, -1, 1), nq = Math.round(Math.abs(qn) * 6);
          for (let k = 0; k < nq; k++) { const xx = cx - 28 + k * 11; D.text(qn > 0 ? '+' : '−', xx, cyc - 24, qn > 0 ? C.red : C.blue, 13, 'center', true); D.text(qn > 0 ? '−' : '+', xx, cyc + 26, qn > 0 ? C.blue : C.red, 13, 'center', true); }
          if (Math.abs(qn) > 0.05) { const a = Math.abs(qn) * 0.9; D.ctx.save(); D.ctx.globalAlpha = a * 0.35; D.rect(cx - 34, cyc - 12, 68, 24, null, C.blue); D.ctx.restore(); }
          D.text('C', cx - 50, cyc, C.ink, 15, 'center', true);
          // الوشيعة مع الحقل المغناطيسي
          for (let k = 0; k < 7; k++) { D.ctx.save(); D.ctx.strokeStyle = C.cu; D.ctx.lineWidth = 2.5; D.ctx.beginPath(); D.ctx.arc(x1, cyc - 43 + k * 14.3, 9, -Math.PI / 2, Math.PI / 2); D.ctx.stroke(); D.ctx.restore(); }
          const iI = clamp(Math.abs(i) / (P.U * Math.sqrt(Cs / Ls)), 0, 1); if (iI > 0.05) { D.ctx.save(); D.ctx.globalAlpha = iI * 0.35; D.rect(x1 - 10, cyc - 50, 20, 100, null, C.cu); D.ctx.restore(); }
          D.text('L', x1 + 30, cyc, C.ink, 15, 'center', true);
          if (P.R > 0) { D.rect((x0 + x1) / 2 - 22, y1 - 9, 44, 18, C.ink, C.bg, 1.5); D.text('R', (x0 + x1) / 2, y1 + 22, C.ink, 13, 'center', true); }
          if (iI > 0.05) { const s = Math.sign(i); D.arrow((x0 + x1) / 2 - 30 * s, y0, (x0 + x1) / 2 + 30 * s, y0, C.cu, 2.5, 'i'); }
          // أشرطة الطاقة
          const bx = W * 0.84, bh = H * 0.6, E = We + Wm || 1; [[We, C.blue, 'E_C'], [Wm, C.cu, 'E_L']].forEach(([v, col, lab], k) => { const x = bx + k * 34, h = v / E * bh; D.rect(x, H * 0.8 - bh, 24, bh, C.line, null, 1); D.rect(x, H * 0.8 - h, 24, h, null, col); D.text(lab, x + 12, H * 0.8 + 16, C.mute, 11); });
        }
      };
    }
  });

  /* ===== 10. التيار المتناوب الجيبي ===== */
  LAB.add({
    id: 'ac', unit: 2, n: 10, title: 'التيار المتناوب الجيبي', short: 'التيار المتناوب',
    sub: 'توليد توتر متناوب جيبي بإطار يدور في حقل منتظم، والقيم العظمى والفعالة، وسلوك المقاومة والوشيعة والمكثفة في التيار المتناوب، والاستطاعة.',
    concepts: ['التيار المتناوب', 'التوتر الجيبي', 'القيمة العظمى والفعالة', 'الدور والتواتر', 'المقاومة في التيار المتناوب', 'الاستطاعة الكهربائية'],
    modes: [['gen', 'المولد (الإطار الدوّار)'], ['rms', 'القيمة الفعالة والاستطاعة'], ['phase', 'الطور والممانعة']],
    laws: [['e = Emax sin(ωt) ,  Emax = N B S ω', 'التوتر الذي يولده إطار دوّار'], ['ω = 2π f ,  T = 1/f', 'النبض والتواتر'], ['U_eff = Umax/√2 ,  I_eff = Imax/√2', 'القيم الفعالة'], ['Z = √(R² + (Lω − 1/(Cω))²)', 'ممانعة دارة RLC على التسلسل'], ['tan φ = (Lω − 1/(Cω)) / R', 'فرق الطور بين u و i'], ['P = U_eff · I_eff · cos φ', 'الاستطاعة المتوسطة']],
    cols: [['f', 'f', 'Hz'], ['Em', 'Emax', 'V'], ['Ee', 'E_eff', 'V']],
    colsBy: {
      gen: [['f', 'f', 'Hz'], ['N', 'N', ''], ['Em', 'Emax', 'V'], ['Ee', 'E_eff', 'V']],
      rms: [['Um', 'Umax', 'V'], ['R', 'R', 'Ω'], ['Ue', 'U_eff', 'V'], ['Ie', 'I_eff', 'A'], ['P', 'P', 'W']],
      phase: [['f', 'f', 'Hz'], ['Z', 'Z', 'Ω'], ['Ie', 'I_eff', 'A'], ['ph', 'φ', '°'], ['P', 'P', 'W']]
    },
    fitBy: { gen: ['f|x', 'Em|x'], rms: ['Um|x', 'Ue|x'], phase: ['f|x', 'Ie|x'] },
    exps: [
      { t: 'توليد توتر متناوب', mode: 'gen', set: { f: 2, N: 100, B: 0.1, S: 50 }, how: ['إطار فيه N لفة يدور بانتظام في حقل منتظم.', 'يتغير التدفق جيبيًا فتتولد قوة محركة جيبية: e = NBSω sin(ωt).', 'التواتر هنا منخفض لتسهيل المراقبة.'] },
      { t: 'رسم منحني التوتر بدلالة الزمن', mode: 'gen', set: { N: 100, B: 0.1, S: 50, f: 1 }, fit: ['f|x', 'Em|x'], how: ['راقب مخطط e(t) وقِس الدور T من المخطط.', 'غيّر سرعة الدوران f وسجّل Emax: يتناسب طردًا مع f.'] },
      { t: 'قياس القيمة الفعالة', mode: 'rms', set: { Um: 311, R: 100, f: 50 }, fit: ['Um|x', 'Ue|x'], how: ['المقاومة R تُغذّى بتوتر متناوب قيمته العظمى Umax.', 'القيمة الفعالة هي قيمة التوتر المستمر الذي يُحدث في المقاومة نفسها الأثر الحراري نفسه.', 'غيّر Umax وسجّل U_eff: الميل 1/√2 ≈ 0.707.'] },
      { t: 'مقارنة القيم العظمى والفعالة', mode: 'rms', set: { Um: 311, R: 100, f: 50 }, how: ['التوتر المنزلي 220 V قيمة فعالة، وقيمته العظمى نحو 311 V.', 'الاستطاعة اللحظية p = u·i تتغير بين الصفر و Umax·Imax، ومتوسطها P = U_eff·I_eff.'] },
      { t: 'دراسة تغير التواتر', mode: 'phase', set: { el: 'rlc', R: 50, Lh: 0.5, Cu: 20, Ue: 220, f: 20 }, fit: ['f|x', 'Ie|x'], how: ['غيّر التواتر f وسجّل I_eff.', 'في دارة RLC تكون الشدة عظمى عند التجاوب: f₀ = 1/(2π√(LC)).', 'جرّب عنصرًا واحدًا: ممانعة الوشيعة تكبر مع f، وممانعة المكثفة تصغر.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('f', 'التواتر f', 0.5, 200, 0.5, 2, 'Hz', 1);
      api.slider('N', 'عدد لفات الإطار N', 10, 500, 10, 100, '', 0);
      api.slider('B', 'شدة الحقل B', 0.05, 1, 0.05, 0.1, 'T', 2);
      api.slider('S', 'مساحة الإطار S', 10, 200, 10, 50, 'cm²', 0);
      api.slider('Um', 'التوتر الأعظمي Umax', 10, 400, 1, 311, 'V', 0);
      api.select('el', 'الدارة', [['R', 'مقاومة صرفة R'], ['L', 'وشيعة صرفة L'], ['C', 'مكثفة C'], ['rlc', 'R و L و C على التسلسل']], 'rlc');
      api.slider('Ue', 'التوتر الفعال U_eff', 10, 240, 10, 220, 'V', 0);
      api.slider('R', 'المقاومة R', 10, 500, 10, 100, 'Ω', 0);
      api.slider('Lh', 'ذاتية الوشيعة L', 0.05, 2, 0.05, 0.5, 'H', 2);
      api.slider('Cu', 'سعة المكثفة C', 1, 100, 1, 20, 'µF', 0);
      const ro = ro4(api);
      const g1 = api.graph('', [['u', 'blue'], ['i', 'cu'], ['p', 'ok']], { win: 4 });
      const P = api.P(); let th = 0;
      const vis = m => { api.show(['N', 'B', 'S'], m === 'gen'); api.show(['Um'], m === 'rms'); api.show(['R'], m !== 'gen'); api.show(['el', 'Ue', 'Lh', 'Cu'], m === 'phase'); setTitle(m); };
      const setTitle = m => { g1.box.querySelector('.gt').textContent = { gen: 'القوة المحركة e(t) (V)، الزمن (ms)', rms: 'u (V) و i (A×100) و p (W÷10)، الزمن (ms)', phase: 'u (V) و i (A×100)، الزمن (ms)' }[m]; };
      function circ() { const w = TAU * P.f, R = P.el === 'L' ? 0 : P.el === 'C' ? 0 : P.R, XL = (P.el === 'L' || P.el === 'rlc') ? P.Lh * w : 0, XC = (P.el === 'C' || P.el === 'rlc') ? 1 / (P.Cu * 1e-6 * w) : 0, Z = Math.sqrt(R * R + (XL - XC) * (XL - XC)), ph = Math.atan2(XL - XC, R), Ie = P.Ue / Z; return { w, R, XL, XC, Z, ph, Ie, P: P.Ue * Ie * Math.cos(ph), f0: (P.el === 'rlc') ? 1 / (TAU * Math.sqrt(P.Lh * P.Cu * 1e-6)) : NaN }; }
      const tsFor = () => api.mode() === 'gen' ? 1 / (1.2 * P.f) : 1 / (2 * P.f);
      function setT() { const ts = tsFor(); g1.opt.ts = ts * 1000; g1.opt.win = 3 / P.f * 1000; g1.clear(); }
      return {
        onMode(m) { vis(m); setT(); if (m !== 'gen' && P.f < 5) { const el = document.querySelector('[data-k="f"]'); el._set(50); setT(); } }, reset() { th = 0; setT(); }, change() { setT(); },
        step(dt) { th += dt * tsFor() * TAU * P.f; },
        sample() { const m = api.mode(); if (m === 'gen') { const Em = P.N * P.B * P.S * 1e-4 * TAU * P.f; return { f: P.f, N: P.N, Em, Ee: Em / Math.SQRT2 }; } if (m === 'rms') { const Ue = P.Um / Math.SQRT2, Ie = Ue / P.R; return { Um: P.Um, R: P.R, Ue, Ie, P: Ue * Ie }; } const c = circ(); return { f: P.f, Z: c.Z, Ie: c.Ie, ph: c.ph / deg, P: c.P }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), t = api.t();
          if (m === 'gen') {
            const Em = P.N * P.B * P.S * 1e-4 * TAU * P.f, e = Em * Math.sin(th);
            if (t > 0) g1.push(t, [e, NaN, NaN]);
            relabel(ro, [['Emax = NBSω', F(Em, 3) + ' V'], ['E_eff = Emax/√2', F(Em / Math.SQRT2, 3) + ' V'], ['الدور T', F(1000 / P.f, 3) + ' ms'], ['e الآن', F(e, 3) + ' V']]);
            const cx = W * 0.42, cy = H / 2, R = Math.min(W, H) * 0.25;
            D.rect(cx - R - 80, cy - 70, 50, 140, C.ink, C.red, 1.5, 6); D.text('N', cx - R - 55, cy, '#fff', 18, 'center', true);
            D.rect(cx + R + 30, cy - 70, 50, 140, C.ink, C.blue, 1.5, 6); D.text('S', cx + R + 55, cy, '#fff', 18, 'center', true);
            const ex = R * Math.cos(th);
            D.rect(cx - Math.abs(ex), cy - R * 0.8, 2 * Math.abs(ex), R * 1.6, C.cu, Math.cos(th) > 0 ? 'rgba(212,86,30,.12)' : 'rgba(31,95,191,.12)', 4);
            D.line(cx, cy - R, cx, cy + R + 30, C.ink, 1.5, [4, 4]);
            D.circle(cx - 10, cy + R + 36, 8, C.ink, null, 2); D.circle(cx + 10, cy + R + 36, 8, C.ink, null, 2);
            D.text('حلقتا الجمع', cx + 70, cy + R + 36, C.mute, 12);
            D.tag('Φ = NBS cos(ωt)', cx, 22, C.blue, 13);
          } else if (m === 'rms') {
            const Ue = P.Um / Math.SQRT2, Ie = Ue / P.R, u = P.Um * Math.sin(th), i = u / P.R;
            if (t > 0) g1.push(t, [u, i * 100, u * i / 10]);
            relabel(ro, [['U_eff = Umax/√2', F(Ue, 4) + ' V'], ['I_eff', F(Ie, 3) + ' A'], ['الاستطاعة المتوسطة P', F(Ue * Ie, 4) + ' W'], ['الاستطاعة اللحظية العظمى', F(P.Um * P.Um / P.R, 4) + ' W']]);
            const cx = W / 2, cy = H / 2, glow = (u * u) / (P.Um * P.Um);
            D.rect(cx - 160, cy - 70, 320, 140, C.ink, null, 2, 8);
            D.circle(cx - 160, cy, 22, C.ink, C.bg, 2); D.text('~', cx - 160, cy, C.ink, 24, 'center', true);
            D.rect(cx + 120, cy - 40, 80, 80, null, C.bg); D.rect(cx + 136, cy - 34, 48, 68, C.ink, 'rgba(255,120,40,' + (0.15 + 0.6 * glow) + ')', 2, 4); D.text('R', cx + 160, cy, C.ink, 15, 'center', true);
            D.tag('مكافئ حراريًا لتوتر مستمر قيمته ' + F(Ue, 4) + ' V', cx, cy + 100, C.ink, 13);
          } else {
            const c = circ(), u = P.Ue * Math.SQRT2 * Math.sin(th), i = c.Ie * Math.SQRT2 * Math.sin(th - c.ph);
            if (t > 0) g1.push(t, [u, i * 100, NaN]);
            relabel(ro, [['الممانعة Z', F(c.Z, 4) + ' Ω'], ['I_eff', F(c.Ie, 3) + ' A'], ['فرق الطور φ', F(c.ph / deg, 3) + '° ' + (c.ph > 0.01 ? '(u متقدم)' : c.ph < -0.01 ? '(i متقدمة)' : '(على وفاق)')], ['الاستطاعة P = UIcosφ', F(c.P, 4) + ' W'], P.el === 'rlc' ? ['تواتر التجاوب f₀', F(c.f0, 4) + ' Hz'] : null]);
            // مخطط فرينل
            const cx = W * 0.5, cy = H * 0.5, sc = Math.min(W, H) * 0.32, Um = 1, Im = 0.8;
            D.line(cx - sc * 1.1, cy, cx + sc * 1.1, cy, C.mute, 1); D.line(cx, cy - sc * 1.1, cx, cy + sc * 1.1, C.mute, 1);
            const a = th; D.arrow(cx, cy, cx + Um * sc * Math.cos(a), cy - Um * sc * Math.sin(a), C.blue, 3, 'U');
            D.arrow(cx, cy, cx + Im * sc * Math.cos(a - c.ph), cy - Im * sc * Math.sin(a - c.ph), C.cu, 3, 'I');
            D.line(cx + Um * sc * Math.cos(a), cy - Um * sc * Math.sin(a), cx + Um * sc * Math.cos(a), cy, C.blue, 1, [3, 3]);
            D.text('مخطط فرينل الدوار: المسقط الشاقولي هو القيمة اللحظية', W / 2, H - 16, C.mute, 12);
          }
        }
      };
    }
  });

  /* ===== 11. المحولات الكهربائية ===== */
  LAB.add({
    id: 'transformer', unit: 2, n: 11, title: 'المحولات الكهربائية', short: 'المحولة',
    sub: 'محولة من وشيعتين على نواة حديدية مشتركة، ونقل الطاقة الكهربائية لمسافات بعيدة بتوتر مرتفع.',
    concepts: ['مبدأ عمل المحولة', 'المحولة الرافعة والخافضة', 'نسبة التحويل', 'عدد اللفات', 'الاستطاعة والمردود', 'ضياعات الطاقة'],
    modes: [['tr', 'المحولة'], ['line', 'نقل الطاقة الكهربائية']],
    laws: [['U₂ / U₁ = N₂ / N₁ = k', 'نسبة التحويل'], ['k > 1 رافعة ،  k < 1 خافضة', ''], ['I₁ / I₂ ≈ N₂ / N₁', 'محولة مثالية'], ['η = P₂ / P₁', 'المردود'], ['P_ضياع = r · I² ,  I = P / U', 'ضياع جول في خط النقل']],
    cols: [['N1', 'N₁', ''], ['N2', 'N₂', ''], ['U1', 'U₁', 'V'], ['U2', 'U₂', 'V']],
    colsBy: {
      tr: [['N1', 'N₁', ''], ['N2', 'N₂', ''], ['U1', 'U₁', 'V'], ['U2', 'U₂', 'V'], ['P1', 'P₁', 'W'], ['P2', 'P₂', 'W']],
      line: [['U', 'توتر النقل U', 'kV'], ['I', 'I', 'A'], ['Pl', 'الضياع', 'kW'], ['pct', 'نسبة الضياع', '%']]
    },
    fitBy: { tr: ['N2|x', 'U2|x'], line: ['U|inv2', 'Pl|x'] },
    exps: [
      { t: 'بناء محولة بسيطة', mode: 'tr', set: { N1: 200, N2: 400, U1: 12, RL: 50, eta: 95 }, how: ['التيار المتناوب في الوشيعة الأولية يولد تدفقًا متغيرًا في النواة الحديدية.', 'هذا التدفق يجتاز الوشيعة الثانوية فيتحرض فيها توتر متناوب له التواتر نفسه.', 'جرّب تيارًا مستمرًا: لا يتغير التدفق فلا يتحرض شيء.'] },
      { t: 'قياس التوتر الابتدائي والثانوي', mode: 'tr', set: { N1: 200, N2: 400, U1: 6, RL: 50, eta: 100 }, fit: ['U1|x', 'U2|x'], how: ['غيّر U₁ وسجّل U₂.', 'ارسم U₂ بدلالة U₁: مستقيم ميله N₂/N₁.'] },
      { t: 'تغيير نسبة اللفات', mode: 'tr', set: { N1: 200, U1: 12, RL: 50, eta: 100, N2: 50 }, fit: ['N2|x', 'U2|x'], how: ['ثبّت N₁ و U₁ وغيّر N₂.', 'سجّل U₂ وارسمها بدلالة N₂.'] },
      { t: 'دراسة المحولة الرافعة والخافضة', mode: 'tr', set: { N1: 400, N2: 100, U1: 220, RL: 20, eta: 95 }, how: ['N₂ < N₁: محولة خافضة (شاحن الهاتف مثلًا).', 'بدّل القيمتين لتحصل على محولة رافعة: يرتفع التوتر وتنخفض الشدة.'] },
      { t: 'مقارنة الاستطاعة الداخلة والخارجة', mode: 'tr', set: { N1: 200, N2: 100, U1: 220, RL: 20, eta: 90 }, fit: ['P1|x', 'P2|x'], how: ['المردود η أصغر من 1 بسبب ضياعات جول في الأسلاك والتيارات الدوامية والتخلف المغناطيسي في النواة.', 'غيّر الحمل وسجّل P₁ و P₂: الميل يساوي المردود.'] },
      { t: 'نقل الطاقة الكهربائية', mode: 'line', set: { Pw: 1, r: 5, U: 10 }, fit: ['U|inv2', 'Pl|x'], how: ['محطة تنقل استطاعة P عبر خط مقاومته r.', 'ارفع توتر النقل U بالمحولة الرافعة: تنخفض الشدة I = P/U، فينخفض الضياع rI² كثيرًا.', 'ارسم الضياع بدلالة 1/U²: علاقة خطية.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('N1', 'عدد لفات الأولية N₁', 50, 1000, 10, 200, '', 0);
      api.slider('N2', 'عدد لفات الثانوية N₂', 10, 2000, 10, 400, '', 0);
      api.slider('U1', 'التوتر الفعال الأولي U₁', 1, 240, 1, 12, 'V', 0);
      api.slider('RL', 'مقاومة الحمل', 5, 500, 5, 50, 'Ω', 0);
      api.slider('eta', 'المردود η', 70, 100, 1, 95, '%', 0);
      api.toggle('dc', 'تغذية بتيار مستمر', false);
      api.slider('Pw', 'الاستطاعة المنقولة P', 0.1, 10, 0.1, 1, 'MW', 1);
      api.slider('r', 'مقاومة خط النقل r', 1, 20, 1, 5, 'Ω', 0);
      api.slider('U', 'توتر النقل U', 1, 400, 1, 10, 'kV', 0);
      const ro = ro4(api);
      const g = api.graph('u₁ و u₂ (V) عند 50 Hz، الزمن (ms)', [['u₁', 'blue'], ['u₂', 'cu']], { win: 60, ts: 12 });
      const P = api.P(); let th = 0;
      const vis = m => { api.show(['N1', 'N2', 'U1', 'RL', 'eta', 'dc'], m === 'tr'); api.show(['Pw', 'r', 'U'], m === 'line'); g.show(m === 'tr'); };
      const tr = () => { const U2 = P.dc ? 0 : P.U1 * P.N2 / P.N1, I2 = U2 / P.RL, P2 = U2 * I2, P1 = P2 / (P.eta / 100), I1 = P.dc ? NaN : P1 / P.U1; return { U2, I2, P2, P1, I1 }; };
      const ln = () => { const I = P.Pw * 1e6 / (P.U * 1e3), Pl = P.r * I * I; return { I, Pl, pct: Pl / (P.Pw * 1e6) * 100 }; };
      return {
        onMode(m) { vis(m); }, reset() { th = 0; g.clear(); }, change() { },
        step(dt) { th += dt * TAU * 0.6; },
        sample() { if (api.mode() === 'tr') { const r = tr(); return { N1: P.N1, N2: P.N2, U1: P.U1, U2: r.U2, P1: r.P1, P2: r.P2 }; } const l = ln(); return { U: P.U, I: l.I, Pl: l.Pl / 1e3, pct: l.pct }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'tr') {
            const r = tr(), k = P.N2 / P.N1;
            if (api.t() > 0) g.push(api.t(), [P.dc ? P.U1 * Math.SQRT2 : P.U1 * Math.SQRT2 * Math.sin(th), r.U2 * Math.SQRT2 * Math.sin(th)]);
            relabel(ro, [['نسبة التحويل k', F(k, 3) + (P.dc ? '' : k > 1 ? ' (رافعة)' : k < 1 ? ' (خافضة)' : '')], ['U₂ الفعال', F(r.U2, 4) + ' V'], ['I₁ ، I₂', F(r.I1, 3) + ' A ، ' + F(r.I2, 3) + ' A'], ['P₁ ، P₂', F(r.P1, 4) + ' W ، ' + F(r.P2, 4) + ' W']]);
            const cx = W * 0.45, cy = H / 2, cw = Math.min(W * 0.4, 300), ch = Math.min(H * 0.6, 240), t = 34;
            D.rect(cx - cw / 2, cy - ch / 2, cw, ch, C.ink, C.metal, 1.5); D.rect(cx - cw / 2 + t, cy - ch / 2 + t, cw - 2 * t, ch - 2 * t, C.ink, C.bg, 1.5);
            const coil = (x, n, col) => { const k2 = clamp(Math.round(n / 40), 3, 18); for (let i = 0; i < k2; i++) { const y = cy - ch / 2 + t + 8 + (ch - 2 * t - 16) * i / (k2 - 1); D.line(x - t / 2 - 8, y, x + t / 2 + 8, y, col, 3); } };
            coil(cx - cw / 2 + t / 2, P.N1, C.blue); coil(cx + cw / 2 - t / 2, P.N2, C.cu);
            if (!P.dc) { const a = Math.sin(th); for (let k2 = 0; k2 < 4; k2++) { const s = ((th / TAU + k2 / 4) % 1); const pos = s * 2 * (cw + ch - 2 * t); D.circle(...perim(pos), 3 + 2 * Math.abs(a), null, a > 0 ? C.ok : C.vio); } }
            function perim(p) { const w = cw - t, h = ch - t, x0 = cx - w / 2, y0 = cy - h / 2; p = p % (2 * (w + h)); if (p < w) return [x0 + p, y0]; p -= w; if (p < h) return [x0 + w, y0 + p]; p -= h; if (p < w) return [x0 + w - p, y0 + h]; p -= w; return [x0, y0 + h - p]; }
            D.text('N₁ = ' + P.N1, cx - cw / 2 + t / 2, cy + ch / 2 + 18, C.blue, 13, 'center', true); D.text('N₂ = ' + P.N2, cx + cw / 2 - t / 2, cy + ch / 2 + 18, C.cu, 13, 'center', true);
            D.text(P.dc ? 'تيار مستمر: التدفق ثابت، لا توتر في الثانوية' : 'التدفق المتغير في النواة', cx, cy - ch / 2 - 16, P.dc ? C.red : C.mute, 13);
          } else {
            const l = ln();
            relabel(ro, [['شدة التيار في الخط I', F(l.I, 4) + ' A'], ['الضياع r·I²', F(l.Pl / 1e3, 4) + ' kW'], ['نسبة الضياع', F(l.pct, 3) + ' %'], ['الاستطاعة الواصلة', F(P.Pw - l.Pl / 1e6, 4) + ' MW']]);
            const y = H * 0.45, x0 = W * 0.08, x1 = W * 0.92;
            D.rect(x0, y - 40, 70, 60, C.ink, C.panel, 1.5, 4); D.text('محطة', x0 + 35, y - 10, C.ink, 13);
            D.rect(x1 - 70, y - 40, 70, 60, C.ink, C.panel, 1.5, 4); D.text('مدينة', x1 - 35, y - 10, C.ink, 13);
            for (let k = 0; k < 4; k++) { const px = x0 + 110 + (x1 - x0 - 220) * k / 3; D.line(px, y - 70, px, y + 40, C.mute, 3); D.line(px - 16, y - 60, px + 16, y - 60, C.mute, 3); }
            const heat = clamp(l.pct / 30, 0, 1); D.line(x0 + 70, y - 60, x1 - 70, y - 60, 'rgb(' + Math.round(80 + 175 * heat) + ',' + Math.round(110 - 60 * heat) + ',' + Math.round(140 - 100 * heat) + ')', 3 + 5 * heat);
            D.tag('U = ' + P.U + ' kV ، I = ' + F(l.I, 4) + ' A', W / 2, y - 90, C.ink, 13);
            D.tag(l.pct > 10 ? 'ضياع كبير: ارفع توتر النقل' : 'ضياع صغير', W / 2, y + 70, l.pct > 10 ? C.red : C.ok, 13);
          }
        }
      };
    }
  });
})();
