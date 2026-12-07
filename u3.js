/* الوحدة الثالثة: الأمواج المستقرة */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, F = LAB.fmt, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ===== 12. الأمواج المستقرة العرضية: تجربة ملد ===== */
  LAB.add({
    id: 'string', unit: 3, n: 12, title: 'الأمواج المستقرة العرضية', short: 'الأمواج المستقرة العرضية',
    sub: 'وتر مشدود طرفاه ثابتان يهتز بتواتر f (تجربة ملد): تتراكب الموجة الواردة والمنعكسة فتتشكل موجة مستقرة عند تواترات محددة.',
    concepts: ['الموجات المستقرة', 'التداخل', 'العقد والبطون', 'التواتر الأساسي', 'التوافقيات', 'الأوتار المهتزة'],
    laws: [['v = √(F / μ)', 'سرعة انتشار الموجة في الوتر'], ['λ = v / f', 'طول الموجة'], ['L = n · λ/2', 'شرط الموجة المستقرة (n عدد المغازل)'], ['f_n = n · v / (2L) = (n / 2L) √(F/μ)', 'تواترات الوتر الخاصة'], ['البعد بين عقدتين متتاليتين = λ/2', '']],
    cols: [['n', 'n', 'مغزل'], ['f', 'f', 'Hz'], ['L', 'L', 'm'], ['T', 'F', 'N'], ['mu', 'μ', 'g/m'], ['lam', 'λ', 'm']],
    fit: ['n|x', 'f|x'],
    exps: [
      { t: 'إنشاء موجة مستقرة على وتر', set: { L: 1, T: 10, mu: 5, f: 22 }, how: ['الهزاز يهتز بتواتر f عند الطرف الأيسر، والطرف الأيمن مثبت على بكرة يتدلى منها ثقل يحدد قوة الشد F.', 'اضبط f قرب 22.4 Hz: يهتز الوتر بمغزل واحد بسعة كبيرة (تجاوب).', 'خارج تواترات التجاوب تبقى السعة صغيرة.'] },
      { t: 'تغيير شد الوتر', set: { L: 1, mu: 5, f: 50, T: 5 }, fit: ['T|sqrt', 'f|x'], how: ['ثبّت n (عدد المغازل) وابحث عن تواتر التجاوب عند كل قيمة للشد F.', 'استعمل زر «اقفز إلى أقرب تجاوب» ثم سجّل.', 'ارسم f بدلالة √F: مستقيم.'] },
      { t: 'تغيير طول الوتر', set: { T: 10, mu: 5, f: 40, L: 0.5 }, fit: ['L|inv', 'f|x'], how: ['غيّر L وابحث عن تجاوب بمغزلين، ثم سجّل.', 'ارسم f بدلالة 1/L: التواتر يتناسب عكسًا مع الطول.'] },
      { t: 'تغيير تواتر الاهتزاز', set: { L: 1, T: 10, mu: 5, f: 10 }, fit: ['n|x', 'f|x'], how: ['زِد f تدريجيًا، وسجّل التواترات التي يظهر عندها 1 ثم 2 ثم 3 ثم 4 مغازل.', 'ارسم f بدلالة n: مستقيم ميله التواتر الأساسي f₁ = v/2L.'] },
      { t: 'تحديد العقد والبطون', set: { L: 1, T: 10, mu: 5, f: 67.1 }, how: ['عند التجاوب بثلاثة مغازل: العقد (N) نقاط ساكنة، والبطون (V) سعتها عظمى.', 'قِس البعد بين عقدتين متتاليتين: يساوي λ/2.', 'فعّل «أظهر الموجتين الواردة والمنعكسة» لترى التراكب.'] },
      { t: 'دراسة التوافقيات', set: { L: 1, T: 10, mu: 5, f: 44.7 }, how: ['التواتر الأساسي f₁ يعطي مغزلًا واحدًا.', 'التوافقيات f₂ = 2f₁ ، f₃ = 3f₁ ... تعطي مغزلين وثلاثة...', 'انظر منحني التجاوب: ذرى عند مضاعفات f₁.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('L', 'طول الوتر L', 0.4, 2, 0.05, 1, 'm', 2);
      api.slider('T', 'قوة الشد F', 1, 50, 0.5, 10, 'N', 1);
      api.slider('mu', 'الكتلة الخطية μ', 1, 20, 0.5, 5, 'g/m', 1);
      api.slider('f', 'تواتر الهزاز f', 2, 200, 0.1, 22.4, 'Hz', 1);
      api.toggle('two', 'أظهر الموجتين الواردة والمنعكسة', false);
      api.button('اقفز إلى أقرب تجاوب', () => { const v = vel(), f1 = v / (2 * P.L), n = Math.max(1, Math.round(P.f / f1)); document.querySelector('[data-k="f"]')._set(Math.round(n * f1 * 10) / 10); curve(); }, true);
      const ro = api.readouts([['v', 'سرعة الانتشار v', 'm/s'], ['lam', 'طول الموجة λ', 'm'], ['f1', 'التواتر الأساسي f₁', 'Hz'], ['n', 'عدد المغازل', ''], ['st', 'الحالة', '']]);
      const gr = api.graph('منحني التجاوب: سعة البطن بدلالة التواتر (Hz)', [['السعة', 'blue']], { xl: 'f (Hz)', ymin: 0 });
      const P = api.P(); let t = 0;
      const vel = () => Math.sqrt(P.T / (P.mu * 1e-3)), dl = 0.025;
      const amp = (f, x) => { const k = TAU * f / vel(); return Math.sin(k * (P.L - x)) / Math.sqrt(Math.pow(Math.sin(k * P.L), 2) + dl * dl); };
      function curve() { const pts = [], f1 = vel() / (2 * P.L), fm = Math.min(200, Math.max(6 * f1, P.f * 1.3)); for (let i = 0; i <= 400; i++) { const f = 1 + fm * i / 400; pts.push([f, Math.min(1 / dl, 1 / Math.sqrt(Math.pow(Math.sin(TAU * f / vel() * P.L), 2) + dl * dl))]); } gr.set(0, pts); gr.opt.mark = [{ x: P.f, t: 'f = ' + F(P.f, 3) }]; gr.opt.xmin = 0; gr.opt.xmax = fm; }
      curve();
      return {
        reset() { t = 0; curve(); }, change() { curve(); },
        step(dt) { t += dt; },
        sample() { const v = vel(), lam = v / P.f; return { n: Math.round(2 * P.L / lam * 100) / 100, f: P.f, L: P.L, T: P.T, mu: P.mu, lam }; },
        draw(D, W, H) {
          const C = api.C(), v = vel(), lam = v / P.f, f1 = v / (2 * P.L), nr = 2 * P.L / lam, near = Math.abs(nr - Math.round(nr)) < 0.03 && Math.round(nr) >= 1;
          ro.set('v', v); ro.set('lam', lam); ro.set('f1', f1); ro.set('n', near ? String(Math.round(nr)) : F(nr, 3) + ' (ليس تجاوبًا)'); ro.set('st', near ? 'تجاوب: موجة مستقرة' : 'سعة صغيرة');
          const x0 = W * 0.08, x1 = W * 0.86, cy = H * 0.45, sx = (x1 - x0) / P.L, Amax = Math.min(H * 0.32, 120), ws = 2 * Math.PI * Math.min(P.f, 3) * 0.6;
          const A0 = Math.max(...Array.from({ length: 50 }, (_, i) => Math.abs(amp(P.f, P.L * i / 49)))), sc = Amax / Math.max(A0, 1 / dl * 0.6);
          const phase = Math.cos(ws * t), pts = [];
          for (let i = 0; i <= 240; i++) { const x = P.L * i / 240; pts.push([x0 + x * sx, cy - amp(P.f, x) * sc * phase]); }
          // غلاف المغازل
          const env = []; for (let i = 0; i <= 240; i++) { const x = P.L * i / 240; env.push([x0 + x * sx, cy - Math.abs(amp(P.f, x)) * sc]); }
          D.poly(env, C.grid, 1); D.poly(env.map(p => [p[0], 2 * cy - p[1]]), C.grid, 1);
          if (P.two) { const k = TAU / lam, A = Math.abs(amp(P.f, P.L)) * 0 + sc * 0.5 / Math.sqrt(Math.pow(Math.sin(k * P.L), 2) + dl * dl) * 1; const w2 = ws, inc = [], ref = []; for (let i = 0; i <= 240; i++) { const x = P.L * i / 240, u = k * (P.L - x); inc.push([x0 + x * sx, cy - A * Math.cos(w2 * t - u + Math.PI / 2) * 0.5]); ref.push([x0 + x * sx, cy - A * Math.cos(w2 * t + u - Math.PI / 2) * 0.5]); } D.poly(inc, C.ok, 1.2); D.poly(ref, C.vio, 1.2); }
          D.poly(pts, C.cu, 2.5);
          // الهزاز والبكرة
          D.rect(x0 - 38, cy - 22, 30, 44, C.ink, C.panel, 1.5, 4); D.line(x0 - 8, cy, x0, cy, C.ink, 2); D.text('~', x0 - 23, cy, C.ink, 18, 'center', true);
          D.circle(x1 + 14, cy + 14, 14, C.ink, C.panel, 1.5); D.line(x1, cy, x1 + 14, cy, C.cu, 2); D.line(x1 + 28, cy + 14, x1 + 28, cy + 70, C.ink, 1.5);
          const mw = 14 + Math.sqrt(P.T) * 3; D.rect(x1 + 28 - mw / 2, cy + 70, mw, mw, C.ink, C.metal, 1.5); D.text('F', x1 + 28 + mw / 2 + 10, cy + 70 + mw / 2, C.ink, 13, 'center', true);
          if (near) { const n = Math.round(nr); for (let j = 0; j <= n; j++) { const x = x0 + j * lam / 2 * sx; D.circle(x, cy, 4, null, C.blue); D.text('N', x, cy + 18, C.blue, 12, 'center', true); } for (let j = 0; j < n; j++) { const x = x0 + (j + 0.5) * lam / 2 * sx; D.text('V', x, cy - Amax - 12, C.red, 12, 'center', true); } D.line(x0, cy + 34, x0 + lam / 2 * sx, cy + 34, C.ink, 1); D.text('λ/2 = ' + F(lam / 2, 3) + ' m', x0 + lam / 4 * sx, cy + 48, C.ink, 12); }
          D.line(x0, H - 24, x1, H - 24, C.mute, 1); for (let q = 0; q <= P.L + 1e-6; q += P.L > 1 ? 0.25 : 0.1) { D.line(x0 + q * sx, H - 28, x0 + q * sx, H - 20, C.mute, 1); D.text(F(q, 2), x0 + q * sx, H - 10, C.mute, 10); }
        }
      };
    }
  });

  /* ===== 13. الأمواج المستقرة الطولية ===== */
  LAB.add({
    id: 'aircol', unit: 3, n: 13, title: 'الأمواج المستقرة الطولية', short: 'الأمواج المستقرة الطولية',
    sub: 'عمود هوائي في أنبوب مفتوح الطرفين أو مغلق من طرف، أمام مصدر صوتي تواتره f: تتشكل موجة صوتية مستقرة عند التجاوب.',
    concepts: ['الموجات الطولية', 'التضاغطات والتخلخلات', 'الموجات الصوتية المستقرة', 'التجاوب في الأعمدة الهوائية', 'العقد والبطون الصوتية', 'التواترات الأساسية والتوافقية'],
    modes: [['open', 'أنبوب مفتوح الطرفين'], ['closed', 'أنبوب مغلق من طرف']],
    laws: [['v ≈ 331 √(1 + θ/273) m/s', 'سرعة الصوت في الهواء عند درجة الحرارة θ (°C)'], ['مفتوح الطرفين:  L = n λ/2 ,  f_n = n v / (2L)', 'جميع التوافقيات'], ['مغلق من طرف:  L = (2n − 1) λ/4 ,  f = (2n − 1) v / (4L)', 'التوافقيات الفردية فقط'], ['عند الطرف المفتوح بطن اهتزاز وعقدة ضغط، وعند الطرف المغلق عقدة اهتزاز وبطن ضغط', '']],
    cols: [['n', 'رتبة التجاوب', ''], ['L', 'L', 'm'], ['f', 'f', 'Hz'], ['lam', 'λ', 'm'], ['th', 'θ', '°C']],
    fit: ['L|inv', 'f|x'],
    exps: [
      { t: 'إنشاء أمواج صوتية مستقرة في أنبوب', mode: 'open', set: { L: 0.5, f: 343, th: 20 }, how: ['المصدر أمام الفتحة اليسرى. النقاط تمثل جزيئات الهواء تهتز طوليًا.', 'عند التجاوب تكبر سعة الاهتزاز وتظهر بطون (V) وعقد (N) ثابتة.', 'لاحظ تناوب التضاغطات والتخلخلات في منحني الضغط.'] },
      { t: 'دراسة التجاوب في أنبوب هوائي', mode: 'closed', set: { L: 0.25, f: 343, th: 20 }, how: ['أنبوب مغلق من الطرف الأيمن: عقدة اهتزاز عند الطرف المغلق.', 'التجاوب الأول عندما L = λ/4.', 'غيّر f وابحث عن التجاوبات التالية: 3f₁ و 5f₁ فقط.'] },
      { t: 'تغيير طول عمود الهواء', mode: 'closed', set: { f: 512, th: 20, L: 0.1 }, fit: ['n|x', 'L|x'], how: ['شوكة رنانة تواترها 512 Hz فوق أنبوب فيه ماء: تغيير مستوى الماء يغيّر L.', 'زِد L تدريجيًا وسجّل الأطوال التي يحدث عندها التجاوب (استعمل زر القفز).', 'الفرق بين طولي تجاوب متتاليين يساوي λ/2: احسب منه سرعة الصوت.'] },
      { t: 'قياس التواتر التجاوبي', mode: 'open', set: { L: 0.6, th: 20, f: 200 }, fit: ['L|inv', 'f|x'], how: ['ثبّت n = 1 وغيّر L، وابحث في كل مرة عن تواتر التجاوب.', 'ارسم f بدلالة 1/L: الميل v/2.'] },
      { t: 'تحديد العقد والبطون', mode: 'open', set: { L: 1, th: 20, f: 514.5 }, how: ['عند التجاوب الثالث في أنبوب مفتوح: 3 بطون داخلية وعقدتان... عُدّها على الرسم.', 'عقد الاهتزاز تقابل بطون الضغط والعكس.'] },
      { t: 'دراسة التوافقيات الصوتية', mode: 'closed', set: { L: 0.5, th: 20, f: 171.5 }, how: ['التواتر الأساسي لأنبوب مغلق طوله 0.5 m نحو 171.5 Hz.', 'جرّب 2f₁: لا تجاوب. جرّب 3f₁ و 5f₁: تجاوب.', 'غيّر درجة الحرارة θ: تتغير سرعة الصوت فتتغير تواترات التجاوب.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('L', 'طول عمود الهواء L', 0.1, 2, 0.01, 0.5, 'm', 2);
      api.slider('f', 'تواتر المصدر f', 50, 1500, 0.5, 343, 'Hz', 1);
      api.slider('th', 'درجة حرارة الهواء θ', -10, 40, 1, 20, '°C', 0);
      api.button('اقفز إلى أقرب تجاوب (بتغيير f)', () => jump('f'), true);
      api.button('اقفز إلى أقرب تجاوب (بتغيير L)', () => jump('L'), true);
      const ro = api.readouts([['v', 'سرعة الصوت v', 'm/s'], ['lam', 'طول الموجة λ', 'm'], ['f1', 'التواتر الأساسي f₁', 'Hz'], ['n', 'رتبة التجاوب', ''], ['Ls', 'أطوال التجاوب عند f', '']]);
      const gr = api.graph('منحني التجاوب: السعة بدلالة f (Hz)', [['السعة', 'blue']], { xl: 'f (Hz)', ymin: 0 });
      const P = api.P(); let t = 0; const dl = 0.03;
      const vel = () => 331 * Math.sqrt(1 + P.th / 273);
      const closed = () => api.mode() === 'closed';
      const res = (f, L) => { const k = TAU * f / vel(); return closed() ? 1 / Math.sqrt(Math.pow(Math.cos(k * L), 2) + dl * dl) : 1 / Math.sqrt(Math.pow(Math.sin(k * L), 2) + dl * dl); };
      const order = () => { const lam = vel() / P.f; return closed() ? (4 * P.L / lam + 1) / 2 : 2 * P.L / lam; };
      function jump(k) { const v = vel(); if (k === 'f') { const f1 = closed() ? v / (4 * P.L) : v / (2 * P.L); let n = Math.max(1, Math.round(P.f / f1)); if (closed() && n % 2 === 0) n += (P.f / f1 > n) ? 1 : -1; n = Math.max(1, n); document.querySelector('[data-k="f"]')._set(Math.round(n * f1 * 2) / 2); } else { const lam = v / P.f; let n = closed() ? Math.max(1, Math.round((4 * P.L / lam + 1) / 2)) : Math.max(1, Math.round(2 * P.L / lam)); const L = closed() ? (2 * n - 1) * lam / 4 : n * lam / 2; document.querySelector('[data-k="L"]')._set(clamp(Math.round(L * 1000) / 1000, 0.1, 2)); } curve(); }
      function curve() { const pts = [], fm = 1500; for (let i = 0; i <= 600; i++) { const f = 50 + (fm - 50) * i / 600; pts.push([f, Math.min(1 / dl, res(f, P.L))]); } gr.set(0, pts); gr.opt.xmin = 0; gr.opt.xmax = fm; gr.opt.mark = [{ x: P.f, t: 'f' }]; }
      curve();
      return {
        onMode() { curve(); }, reset() { t = 0; curve(); }, change() { curve(); },
        step(dt) { t += dt; },
        sample() { const lam = vel() / P.f; return { n: Math.round(order() * 100) / 100, L: P.L, f: P.f, lam, th: P.th }; },
        draw(D, W, H) {
          const C = api.C(), v = vel(), lam = v / P.f, cl = closed(), f1 = cl ? v / (4 * P.L) : v / (2 * P.L), ord = order(), near = Math.abs(ord - Math.round(ord)) < 0.04 && Math.round(ord) >= 1;
          const Ls = []; for (let n = 1; n < 12; n++) { const L = cl ? (2 * n - 1) * lam / 4 : n * lam / 2; if (L <= 2.05) Ls.push(F(L, 3)); }
          ro.set('v', v); ro.set('lam', lam); ro.set('f1', f1); ro.set('n', near ? String(Math.round(ord)) + (cl ? ' (التوافقية ' + (2 * Math.round(ord) - 1) + ')' : '') : 'لا تجاوب'); ro.set('Ls', Ls.slice(0, 4).join('، ') + ' m');
          const x0 = W * 0.12, x1 = W * 0.9, cy = H * 0.34, th = Math.min(70, H * 0.16), sx = (x1 - x0) / P.L, k = TAU / lam, A = Math.min(res(P.f, P.L), 1 / dl), a = clamp(A * dl, 0.03, 1);
          const disp = x => cl ? Math.sin(k * (P.L - x)) : Math.cos(k * x);
          const pres = x => cl ? Math.cos(k * (P.L - x)) : Math.sin(k * x);
          const ph = Math.cos(TAU * 0.8 * t);
          D.line(x0, cy - th, x1, cy - th, C.ink, 3); D.line(x0, cy + th, x1, cy + th, C.ink, 3); if (cl) D.line(x1, cy - th, x1, cy + th, C.ink, 5);
          const amp = Math.min(lam / 8, P.L / 10) * sx * 0.9 * a;
          for (let i = 0; i < 26; i++) for (let j = 0; j < 7; j++) { const x = P.L * (i + 0.5) / 26, dx = disp(x) * amp * ph; D.circle(x0 + x * sx + dx, cy - th + 10 + j * (2 * th - 20) / 6, 2.6, null, C.blue); }
          D.circle(x0 - 34, cy, 18, C.ink, C.panel, 1.5); D.text('))', x0 - 12, cy, C.cu, 16, 'center', true);
          // منحنيا الاهتزاز والضغط
          const gy = H * 0.72, gh = Math.min(50, H * 0.13);
          D.line(x0, gy, x1, gy, C.mute, 1); D.text('سعة الاهتزاز', x1 + 4, gy - gh * 0.5, C.blue, 11, 'left');
          const p1 = [], p2 = [], p3 = []; for (let i = 0; i <= 200; i++) { const x = P.L * i / 200; p1.push([x0 + x * sx, gy - Math.abs(disp(x)) * gh * a]); p2.push([x0 + x * sx, gy + Math.abs(disp(x)) * gh * a]); p3.push([x0 + x * sx, gy - pres(x) * gh * a * ph]); }
          D.poly(p1, C.blue, 1.5); D.poly(p2, C.blue, 1.5); D.poly(p3, C.cu, 1.5, false); D.text('الضغط', x1 + 4, gy + gh * 0.5, C.cu, 11, 'left');
          if (near) { for (let i = 0; i <= 400; i++) { } const step = lam / 2; const nodes = cl ? [] : []; for (let x = cl ? P.L : 0; cl ? x >= -1e-6 : x <= P.L + 1e-6; x += cl ? -step : step) nodes.push(x); nodes.forEach(x => { const vx = cl ? x : x; const isNodeDisp = Math.abs(disp(vx)) < 0.1; D.text(isNodeDisp ? 'N' : 'V', x0 + vx * sx, cy + th + 16, isNodeDisp ? C.blue : C.red, 12, 'center', true); }); const mids = []; for (let x = (cl ? P.L - lam / 4 : lam / 4); x > -1e-6 && x < P.L + 1e-6; x += cl ? -step : step) mids.push(x); mids.forEach(x => { const isNodeDisp = Math.abs(disp(x)) < 0.1; D.text(isNodeDisp ? 'N' : 'V', x0 + x * sx, cy + th + 16, isNodeDisp ? C.blue : C.red, 12, 'center', true); }); D.tag('N: عقدة اهتزاز   V: بطن اهتزاز', W / 2, H - 16, C.mute, 12); }
          else D.tag('لا تجاوب: السعة صغيرة', W / 2, H - 16, C.mute, 12);
        }
      };
    }
  });
})();
