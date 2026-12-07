/* الوحدة الخامسة: الفيزياء الفلكية */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, F = LAB.fmt, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const relabel = (ro, arr) => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); dts.forEach((d, i) => { const a = arr[i]; d.style.display = dds[i].style.display = a ? '' : 'none'; if (a) { d.textContent = a[0]; dds[i].textContent = a[1]; } }); };
  const AU = 1.496e11, GMsun = 1.327e20, c = 3e8;
  // لون جسم أسود تقريبي حسب درجة الحرارة
  function bbColor(T) {
    const t = T / 100; let r, g, b;
    r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332); g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755); b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305;
    return 'rgb(' + [r, g, b].map(v => Math.round(clamp(v, 0, 255))).join(',') + ')';
  }
  const STARS = [['الشمس', 5778, 1, 1], ['الشعرى اليمانية A', 9940, 25.4, 1.71], ['الشعرى اليمانية B (قزم أبيض)', 25200, 0.056, 0.0084], ['منكب الجوزاء', 3600, 1.26e5, 764], ['رجل الجبار', 12100, 1.2e5, 79], ['النسر الواقع', 9600, 40, 2.36], ['قنطور الأقرب', 3042, 0.0017, 0.154], ['الدبران', 3910, 518, 44], ['قلب العقرب', 3660, 7.5e4, 680], ['النجم القطبي', 6015, 1260, 37.5], ['السماك الأعزل', 22400, 20500, 7.5]];
  const H0 = 70; // km/s/Mpc

  LAB.add({
    id: 'astro', unit: 5, n: 21, title: 'الفيزياء الفلكية', short: 'الفيزياء الفلكية',
    sub: 'مدارات الكواكب وقوانين كبلر، وقياس قطر الشمس واختلاف المنظر، وطيف النجوم ومخطط هرتزشبرونغ-راسل وتطور النجوم، والنجوم المتغيرة، ومفعول دوبلر وتمدد الكون، ودوران المجرات والثقوب السوداء.',
    concepts: ['النجوم', 'المجرات', 'الإشعاع الكهرطيسي', 'الطيف النجمي', 'تصنيف النجوم', 'اللمعان والسطوع', 'درجات الحرارة النجمية', 'تطور النجوم', 'الثقوب السوداء', 'الكون والتمدد الكوني'],
    modes: [['orbit', 'مدارات الكواكب'], ['sun', 'قطر الشمس'], ['parallax', 'اختلاف المنظر'], ['spectrum', 'طيف النجم'], ['hr', 'مخطط H-R'], ['life', 'دورة حياة النجم'], ['variable', 'النجوم المتغيرة'], ['doppler', 'دوبلر وتمدد الكون'], ['galaxy', 'دوران المجرة'], ['bh', 'الثقب الأسود'], ['lens', 'التعديس التثاقلي']],
    laws: [['T² / a³ = 1 / M   (T بالسنة، a بالوحدة الفلكية، M بكتلة الشمس)', 'قانون كبلر الثالث'], ['λ_max · T = 2.898×10⁻³ m·K', 'قانون فين'], ['L = 4π R² σ T⁴', 'قانون ستيفان-بولتزمان'], ['d (pc) = 1 / p (″)', 'اختلاف المنظر'], ['z = Δλ/λ₀ ≈ v/c ,  v = H₀ d', 'مفعول دوبلر وقانون هابل (H₀ ≈ 70 km/s/Mpc)'], ['R_s = 2GM / c²', 'نصف قطر شفارتزشيلد'], ['M = −2.43 (log P − 1) − 4.05', 'علاقة الدور-اللمعان للقيفاويات']],
    cols: [['a', 'a', 'AU'], ['T', 'T', 'yr']],
    colsBy: {
      orbit: [['a', 'a', 'AU'], ['a3', 'a³', 'AU³'], ['M', 'M', 'M☉'], ['T', 'T', 'سنة']],
      sun: [['L', 'بعد الشاشة L', 'm'], ['d', 'قطر الصورة d', 'mm'], ['Ds', 'قطر الشمس المستنتج', 'km']],
      parallax: [['d', 'd', 'pc'], ['p', 'p', '″']],
      spectrum: [['T', 'T', 'K'], ['lm', 'λ_max', 'nm']],
      hr: [['T', 'T', 'K'], ['R', 'R', 'R☉'], ['L', 'L', 'L☉']],
      life: [['M', 'M', 'M☉'], ['t', 'العمر على النسق الرئيسي', 'مليار سنة']],
      variable: [['P', 'P', 'يوم'], ['Mv', 'M (المطلق)', ''], ['m', 'm (الظاهري)', ''], ['d', 'd', 'pc']],
      doppler: [['d', 'd', 'Mpc'], ['v', 'v', 'km/s'], ['z', 'z', '']],
      galaxy: [['r', 'r', 'kpc'], ['vo', 'v المرصودة', 'km/s'], ['vv', 'v من المادة المرئية', 'km/s']],
      bh: [['M', 'M', 'M☉'], ['Rs', 'R_s', 'km']],
      lens: [['M', 'M', 'M☉'], ['Rs', 'R_s', 'km']]
    },
    fitBy: { orbit: ['a3|x', 'T|x2'], sun: ['L|x', 'd|x'], parallax: ['d|inv', 'p|x'], spectrum: ['T|inv', 'lm|x'], hr: ['T|x', 'L|x'], life: ['M|x', 't|x'], variable: ['P|ln', 'Mv|x'], doppler: ['d|x', 'v|x'], galaxy: ['r|x', 'vo|x'], bh: ['M|x', 'Rs|x'], lens: ['M|x', 'Rs|x'] },
    exps: [
      { t: 'قياس قطر الشمس بطريقة الإسقاط الآمن', mode: 'sun', set: { L: 1 }, fit: ['L|x', 'd|x'], how: ['لا تنظر إلى الشمس مباشرة أبدًا. ثقب صغير في ورقة يُسقط صورة الشمس على شاشة خلفه.', 'غيّر بعد الشاشة L وسجّل قطر الصورة d.', 'الميل d/L يساوي قطر الشمس/بعدها: اضربه في 1.496×10⁸ km.'] },
      { t: 'دراسة حركة الكواكب (قانون كبلر)', mode: 'orbit', set: { a: 1, e: 0.0167, M: 1 }, fit: ['a3|x', 'T|x2'], how: ['اختر الكواكب واحدًا تلو الآخر من القائمة وسجّل a و T.', 'ارسم T² بدلالة a³: مستقيم ميله 1 للشمس.', 'زِد الاستطالة e ولاحظ تساوي المساحات الممسوحة في أزمنة متساوية (القانون الثاني).'] },
      { t: 'تحليل طيف ضوء النجوم', mode: 'spectrum', set: { T: 5800 }, fit: ['T|inv', 'lm|x'], how: ['غيّر درجة حرارة سطح النجم وراقب منحني الإشعاع ولون النجم.', 'سجّل λ_max عند درجات حرارة مختلفة، وارسمها بدلالة 1/T: الميل ثابت فين.', 'الخطوط السوداء خطوط امتصاص الهيدروجين: أشدها نحو 10000 K.'] },
      { t: 'حساب المسافة الفلكية باختلاف المنظر', mode: 'parallax', set: { d: 1.3 }, fit: ['d|inv', 'p|x'], how: ['يُرصد النجم من موقعين للأرض بينهما ستة أشهر.', 'زاوية اختلاف المنظر p نصف الانزياح الزاوي الظاهري.', 'd = 1/p: أقرب نجم (قنطور الأقرب) على نحو 1.3 pc.'] },
      { t: 'تأثير دوبلر على الأطياف الفلكية', mode: 'doppler', set: { src: 'galaxy', d: 100 }, fit: ['d|x', 'v|x'], how: ['خطوط طيف المجرات البعيدة منزاحة نحو الأحمر: المجرات تبتعد.', 'غيّر البعد وسجّل السرعة: v تتناسب طردًا مع d (قانون هابل).', 'الميل هو ثابت هابل H₀، ومقلوبه يقدّر عمر الكون.'] },
      { t: 'منحنيات الضوء للنجوم المتغيرة', mode: 'variable', set: { P: 10, m: 8 }, fit: ['P|ln', 'Mv|x'], how: ['النجم القيفاوي ينبض فيتغير لمعانه دوريًا.', 'قِس الدور P من منحني الضوء، واستنتج اللمعان المطلق M من علاقة الدور-اللمعان.', 'من الفرق m − M تُحسب المسافة: d = 10^((m − M + 5)/5).'] },
      { t: 'مخطط هرتزشبرونغ-راسل', mode: 'hr', set: { T: 5778, R: 1 }, how: ['النجوم مصنفة حسب درجة الحرارة (المحور الأفقي، معكوس) واللمعان (المحور العمودي).', 'معظم النجوم على النسق الرئيسي. العمالقة فوقه، والأقزام البيض تحته.', 'غيّر T و R لنجمك وراقب موضعه: L = R²(T/5778)⁴ بوحدات الشمس.'] },
      { t: 'دورة حياة النجم', mode: 'life', set: { M: 1 }, fit: ['M|x', 't|x'], how: ['غيّر كتلة النجم وراقب مراحل تطوره.', 'النجوم الأثقل تعيش أقصر بكثير: t ≈ 10 مليار سنة × M^−2.5.', 'النجوم فوق نحو 8 كتل شمسية تنتهي بانفجار مستعر أعظم.'] },
      { t: 'دوران المجرة والمادة المظلمة', mode: 'galaxy', set: { dark: true }, how: ['منحني الدوران المرصود يبقى مسطحًا بعيدًا عن المركز.', 'لو كانت الكتلة كلها مرئية لتناقصت السرعة كما في المجموعة الشمسية.', 'الفرق دليل على وجود مادة مظلمة.'] },
      { t: 'الثقب الأسود والتعديس التثاقلي', mode: 'lens', set: { lm: 6 }, how: ['اسحب الجسم الكثيف أمام حقل النجوم الخلفي.', 'يحني الضوء المار قربه فتظهر صورتان لكل نجم، وتتشكل حلقة أينشتاين عند الاصطفاف التام.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('pl', 'كوكب', [['', '—'], ['0.387|0.206', 'عطارد'], ['0.723|0.007', 'الزهرة'], ['1|0.0167', 'الأرض'], ['1.524|0.093', 'المريخ'], ['5.203|0.049', 'المشتري'], ['9.537|0.054', 'زحل'], ['19.19|0.047', 'أورانوس'], ['30.07|0.009', 'نبتون']], '');
      api.slider('a', 'نصف المحور الكبير a', 0.3, 31, 0.01, 1, 'AU', 3);
      api.slider('e', 'الاستطالة e', 0, 0.9, 0.001, 0.0167, '', 3);
      api.slider('M', 'كتلة النجم M', 0.1, 40, 0.1, 1, 'M☉', 1);
      api.slider('L', 'بعد الشاشة عن الثقب L', 0.5, 3, 0.05, 1, 'm', 2);
      api.slider('d', 'المسافة', 1, 1000, 0.1, 1.3, '', 1);
      api.slider('T', 'درجة حرارة السطح T', 2500, 30000, 100, 5800, 'K', 0);
      api.slider('R', 'نصف قطر النجم R', 0.01, 1000, 0.01, 1, 'R☉', 2);
      api.slider('P', 'دور النبض P', 1, 50, 0.5, 10, 'يوم', 1);
      api.slider('m', 'القدر الظاهري المتوسط m', 2, 18, 0.1, 8, '', 1);
      api.select('src', 'المصدر', [['galaxy', 'مجرة بعيدة (قانون هابل)'], ['star', 'نجم يتحرك نسبةً إلينا']], 'galaxy');
      api.slider('vr', 'السرعة الشعاعية (+ ابتعاد)', -300, 300, 5, 100, 'km/s', 0);
      api.toggle('dark', 'أضف هالة المادة المظلمة', true);
      api.slider('lm', 'لوغاريتم الكتلة log₁₀(M/M☉)', 0, 10, 0.1, 1, '', 1);
      const ro = api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', ''], ['e', '—', '']]);
      const g = api.graph('', [['', 'blue'], ['', 'mute', 'dash']], {});
      const P = api.P(); let tt = 0, lens = [0, 0], drag = false, view = null, bgStars = [], sweeps = [];
      for (let i = 0; i < 260; i++) bgStars.push([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 1.5 + 0.6]);
      const SH = {
        orbit: ['pl', 'a', 'e', 'M'], sun: ['L'], parallax: ['d'], spectrum: ['T'], hr: ['T', 'R'], life: ['M'], variable: ['P', 'm'], doppler: ['src', 'd', 'vr'], galaxy: ['dark'], bh: ['lm'], lens: ['lm']
      };
      const ALL = ['pl', 'a', 'e', 'M', 'L', 'd', 'T', 'R', 'P', 'm', 'src', 'vr', 'dark', 'lm'];
      const setLab = (k, t, u) => { const el = document.querySelector('[data-k="' + k + '"] label span'); if (el) el.textContent = t; };
      function vis(m) {
        api.show(ALL, false); api.show(SH[m], true);
        if (m === 'parallax') setLab('d', 'بعد النجم d (pc)'); if (m === 'doppler') setLab('d', 'بعد المجرة d (Mpc)');
        if (m === 'doppler') { api.show(['d'], P.src === 'galaxy'); api.show(['vr'], P.src === 'star'); }
        g.show(['spectrum', 'variable', 'galaxy', 'life'].includes(m)); curve(m); sweeps = [];
      }
      const life = M => M < 0.5 ? ['قزم أحمر', 'قزم أبيض'] : M < 8 ? ['نجم على النسق الرئيسي', 'عملاق أحمر', 'سديم كوكبي', 'قزم أبيض'] : M < 25 ? ['نجم أزرق ضخم', 'عملاق أحمر فائق', 'مستعر أعظم', 'نجم نيوتروني'] : ['نجم أزرق فائق الضخامة', 'عملاق أحمر فائق', 'مستعر أعظم', 'ثقب أسود'];
      const cephM = Pd => -2.43 * (Math.log10(Pd) - 1) - 4.05;
      const vGal = (r, dark) => { const rd = 3, M0 = 6e10 * 4.3e-6; const Mr = M0 * (1 - Math.exp(-r / rd) * (1 + r / rd)); let v2 = Mr / Math.max(r, 0.05); if (dark) { const vinf = 200, rc = 5; v2 += vinf * vinf * (1 - (rc / r) * Math.atan(r / rc)); } return Math.sqrt(v2); };
      function curve(m) {
        const t = g.box.querySelector('.gt'), ii = g.box.querySelectorAll('h4 i'); const lab = (a, b) => { ii[0].textContent = a; ii[1].textContent = b; ii[1].style.display = b ? '' : 'none'; };
        g.opt = { ymin: 0 };
        if (m === 'spectrum') { t.textContent = 'شدة الإشعاع (نسبية) بدلالة طول الموجة (nm)'; lab('T النجم', 'الشمس 5778 K'); const pl = (l, T) => { const x = l * 1e-9; return 1 / (Math.pow(x, 5) * (Math.exp(1.4388e-2 / (x * T)) - 1)); }; const A = [], B = []; const nrm = pl(2.898e6 / P.T, P.T); for (let l = 100; l <= 2500; l += 10) { A.push([l, pl(l, P.T) / nrm]); B.push([l, pl(l, 5778) / nrm]); } g.set(0, A); g.set(1, B); g.opt.xmin = 100; g.opt.xmax = 2500; g.opt.mark = [{ x: 2.898e6 / P.T, t: 'λ_max' }]; g.opt.xl = 'λ (nm)'; }
        else if (m === 'variable') { t.textContent = 'منحني الضوء: القدر الظاهري بدلالة الزمن (يوم)'; lab('m', ''); const A = []; for (let d = 0; d <= 3 * P.P; d += P.P / 60) { const ph = (d / P.P) % 1, s = ph < 0.25 ? ph / 0.25 : 1 - (ph - 0.25) / 0.75; A.push([d, -(P.m - 0.4 + 0.8 * (1 - s))]); } g.set(0, A); g.set(1, []); g.opt.ymin = -(P.m + 0.6); g.opt.ymax = -(P.m - 0.6); g.opt.xl = 'يوم (المحور العمودي: −m)'; }
        else if (m === 'galaxy') { t.textContent = 'منحني دوران المجرة: السرعة (km/s) بدلالة البعد عن المركز (kpc)'; lab('مرصود (مع مادة مظلمة)', 'من المادة المرئية وحدها'); const A = [], B = []; for (let r = 0.2; r <= 40; r += 0.2) { A.push([r, vGal(r, true)]); B.push([r, vGal(r, false)]); } g.set(0, A); g.set(1, B); g.opt.xmin = 0; g.opt.xmax = 40; g.opt.xl = 'r (kpc)'; }
        else if (m === 'life') { t.textContent = 'العمر على النسق الرئيسي (مليار سنة) بدلالة الكتلة (M☉)، مقياس لوغاريتمي'; lab('log₁₀ t', ''); const A = []; for (let M = 0.1; M <= 40; M *= 1.05) A.push([Math.log10(M), Math.log10(10 * Math.pow(M, -2.5))]); g.set(0, A); g.set(1, []); g.opt.ymin = undefined; g.opt.mark = [{ x: Math.log10(P.M), t: 'M' }]; g.opt.xl = 'log₁₀ M'; }
      }
      const kep = () => { const T = Math.sqrt(Math.pow(P.a, 3) / P.M); return T; };
      return {
        onMode(m) { vis(m); }, reset() { tt = 0; sweeps = []; curve(api.mode()); },
        change(k) { if (k === 'pl' && P.pl) { const [a, e] = P.pl.split('|').map(Number); document.querySelector('[data-k="a"]')._set(a); document.querySelector('[data-k="e"]')._set(e); } if (k === 'src') vis(api.mode()); sweeps = []; tt = 0; curve(api.mode()); },
        step(dt) { tt += dt; },
        down(x, y) { if (api.mode() === 'lens' && view) drag = true; }, move(x, y, b) { if (drag && b && view) lens = [(x - view.cx) / view.s, (y - view.cy) / view.s]; }, up() { drag = false; },
        sample() {
          const m = api.mode();
          if (m === 'orbit') return { a: P.a, a3: Math.pow(P.a, 3), M: P.M, T: kep() };
          if (m === 'sun') { const d = P.L * 1.392e9 / AU * 1000; return { L: P.L, d, Ds: d / 1000 / P.L * AU / 1000 }; }
          if (m === 'parallax') return { d: P.d, p: 1 / P.d };
          if (m === 'spectrum') return { T: P.T, lm: 2.898e6 / P.T };
          if (m === 'hr') return { T: P.T, R: P.R, L: P.R * P.R * Math.pow(P.T / 5778, 4) };
          if (m === 'life') return { M: P.M, t: 10 * Math.pow(P.M, -2.5) };
          if (m === 'variable') { const Mv = cephM(P.P); return { P: P.P, Mv, m: P.m, d: Math.pow(10, (P.m - Mv + 5) / 5) }; }
          if (m === 'doppler') { const v = P.src === 'galaxy' ? H0 * P.d : P.vr; return { d: P.src === 'galaxy' ? P.d : NaN, v, z: v / 3e5 }; }
          if (m === 'galaxy') { const r = 8 + Math.round(tt) % 30; return { r, vo: vGal(r, true), vv: vGal(r, false) }; }
          const M = Math.pow(10, P.lm); return { M, Rs: 2 * GMsun * M / (c * c) / 1000 };
        },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), sky = C.bg === '#0f1828' ? '#070b14' : '#0d1530';
          if (m === 'orbit') {
            const T = kep(), a = P.a, e = P.e, sc = Math.min(W * 0.42, H * 0.42) / (a * (1 + e)), cx = W / 2 - a * e * sc * 0, cy = H / 2;
            const Mm = TAU * (tt / 8 % 1); let E = Mm; for (let k = 0; k < 12; k++) E = E - (E - e * Math.sin(E) - Mm) / (1 - e * Math.cos(E));
            const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), r = Math.hypot(x, y), v = Math.sqrt(GMsun * P.M * (2 / (r * AU) - 1 / (a * AU))) / 1000;
            relabel(ro, [['الدور T', F(T, 4) + ' سنة'], ['T² / a³', F(T * T / Math.pow(a, 3), 4)], ['الحضيض ، الأوج', F(a * (1 - e), 3) + ' ، ' + F(a * (1 + e), 3) + ' AU'], ['السرعة المدارية الآن', F(v, 3) + ' km/s'], null]);
            const fx = cx, X = q => fx + q * sc, Y = q => cy - q * sc;
            const orb = []; for (let k = 0; k <= 200; k++) { const EE = TAU * k / 200; orb.push([X(a * (Math.cos(EE) - e)), Y(a * Math.sqrt(1 - e * e) * Math.sin(EE))]); } D.poly(orb, C.mute, 1.2, true);
            const kNow = Math.floor((tt / 8 % 1) * 12); if (!sweeps.length || sweeps[sweeps.length - 1].k !== kNow) { sweeps.push({ k: kNow, pts: [] }); if (sweeps.length > 3) sweeps.shift(); } sweeps[sweeps.length - 1].pts.push([X(x), Y(y)]);
            sweeps.forEach((s, i) => { if (s.pts.length > 1 && i % 2 === 0) D.poly([[X(0), Y(0)]].concat(s.pts), null, 1, true, 'rgba(110,164,255,.22)'); });
            D.circle(X(0), Y(0), 10 + Math.cbrt(P.M) * 4, null, '#ffb627'); D.circle(X(x), Y(y), 6, null, C.blue);
            D.tag('المساحات الملونة مُسحت في أزمنة متساوية', W / 2, H - 16, C.mute, 12);
          } else if (m === 'sun') {
            const d = P.L * 1.392e9 / AU * 1000; relabel(ro, [['قطر الصورة d', F(d, 3) + ' mm'], ['d / L', F(d / 1000 / P.L, 4)], ['قطر الشمس المستنتج', F(d / 1000 / P.L * AU / 1000, 4) + ' km'], ['القيمة المقبولة', '1.392×10⁶ km'], null]);
            const cy = H / 2, x0 = W * 0.1, hx = W * 0.4, sx = hx + P.L / 3 * W * 0.5;
            D.circle(x0, cy, 30, null, '#ffb627'); D.line(x0 + 30, cy - 20, hx, cy, '#ffb627', 1); D.line(x0 + 30, cy + 20, hx, cy, '#ffb627', 1);
            D.line(hx, cy - 80, hx, cy - 3, C.ink, 4); D.line(hx, cy + 3, hx, cy + 80, C.ink, 4); D.text('ورقة بثقب صغير', hx, cy + 96, C.ink, 12);
            const ip = d * 4; D.line(hx, cy, sx, cy - ip / 2, '#ffb627', 1); D.line(hx, cy, sx, cy + ip / 2, '#ffb627', 1);
            D.line(sx, cy - 90, sx, cy + 90, C.ink, 3); D.circle(sx - 3, cy, ip / 2, null, '#ffb627'); D.text('صورة الشمس', sx, cy + 106, C.ink, 12);
            D.line(hx, cy + 120, sx, cy + 120, C.mute, 1); D.text('L = ' + P.L + ' m', (hx + sx) / 2, cy + 134, C.mute, 12);
            D.tag('لا تنظر إلى الشمس مباشرة', W / 2, 22, C.red, 13);
          } else if (m === 'parallax') {
            const p = 1 / P.d; relabel(ro, [['زاوية اختلاف المنظر p', F(p, 4) + '″'], ['المسافة', F(P.d, 4) + ' pc = ' + F(P.d * 3.26, 4) + ' سنة ضوئية'], ['1 pc', '3.086×10¹³ km'], null, null]);
            const cx = W * 0.3, cy = H * 0.6, R = Math.min(70, H * 0.2); D.circle(cx, cy, R, C.mute, null, 1); D.circle(cx, cy, 9, null, '#ffb627');
            const sxp = cx + W * 0.4 * clamp(1 - Math.log10(P.d) / 3.2, 0.15, 1), syp = cy - R * 0.2;
            const e1 = [cx, cy - R], e2 = [cx, cy + R]; D.circle(e1[0], e1[1], 5, null, C.blue); D.circle(e2[0], e2[1], 5, null, C.blue); D.text('كانون الثاني', e1[0] - 10, e1[1] - 14, C.mute, 11); D.text('تموز', e2[0], e2[1] + 16, C.mute, 11);
            D.circle(sxp, syp, 5, null, C.ink); D.line(e1[0], e1[1], sxp, syp, C.cu, 1.2); D.line(e2[0], e2[1], sxp, syp, C.cu, 1.2); D.line(cx, cy, sxp, syp, C.mute, 1, [4, 4]);
            D.tag('p (مكبّرة)', sxp - 40, syp - 26, C.cu, 12);
            for (let i = 0; i < 30; i++) { const b = bgStars[i]; D.circle(W * 0.92 + b[0] * 30, H * 0.5 + b[1] * H * 0.35, 1.2, null, C.mute); }
          } else if (m === 'spectrum') {
            const lm = 2.898e6 / P.T, L = 0; relabel(ro, [['λ_max (فين)', F(lm, 4) + ' nm'], ['لون النجم', P.T < 3500 ? 'أحمر' : P.T < 5000 ? 'برتقالي' : P.T < 6000 ? 'أصفر' : P.T < 7500 ? 'أبيض مصفر' : P.T < 10000 ? 'أبيض' : 'أزرق'], ['الصنف الطيفي', P.T < 3700 ? 'M' : P.T < 5200 ? 'K' : P.T < 6000 ? 'G' : P.T < 7500 ? 'F' : P.T < 10000 ? 'A' : P.T < 30000 ? 'B' : 'O'], ['شدة خطوط الهيدروجين', P.T > 7000 && P.T < 15000 ? 'قوية' : 'ضعيفة'], null]); void L;
            const cx = W * 0.25, cy = H / 2; D.rect(0, 0, W, H, null, sky); D.circle(cx, cy, 70, null, bbColor(P.T)); D.circle(cx, cy, 90, null, bbColor(P.T).replace('rgb', 'rgba').replace(')', ',.2)'));
            const x0 = W * 0.48, w = W * 0.46, y = cy - 20; for (let i = 0; i < w; i++) { const l = 380 + 400 * i / w; const x = l * 1e-9, I = 1 / (Math.pow(x, 5) * (Math.exp(1.4388e-2 / (x * P.T)) - 1)), Ip = 1 / (Math.pow(lm * 1e-9, 5) * (Math.exp(1.4388e-2 / (lm * 1e-9 * P.T)) - 1)); const a = clamp(I / Ip * 1.4, 0.05, 1); const col = l < 440 ? [130, 0, 255] : l < 490 ? [0, 120, 255] : l < 510 ? [0, 220, 180] : l < 580 ? [120, 230, 0] : l < 645 ? [255, 160, 0] : [255, 30, 0]; D.line(x0 + i, y, x0 + i, y + 40, 'rgba(' + col.join(',') + ',' + a + ')', 1.2); }
            const s = P.T > 7000 && P.T < 15000 ? 1 : 0.35;[656.3, 486.1, 434.0, 410.2].forEach(l => { const xx = x0 + (l - 380) / 400 * w; D.line(xx, y, xx, y + 40, 'rgba(0,0,0,' + s + ')', 2); });
            D.text('الطيف المرئي مع خطوط امتصاص الهيدروجين', x0 + w / 2, y + 58, '#cfd8e6', 12);
          } else if (m === 'hr') {
            const L = P.R * P.R * Math.pow(P.T / 5778, 4); relabel(ro, [['لمعان نجمك L', F(L, 3) + ' L☉'], ['λ_max', F(2.898e6 / P.T, 4) + ' nm'], ['التصنيف', L > 1000 && P.R > 10 ? 'عملاق / عملاق فائق' : P.R < 0.05 ? 'قزم أبيض' : 'قريب من النسق الرئيسي'], null, null]);
            const x0 = 60, x1 = W - 20, y0 = 20, y1 = H - 40, X = T => x1 - (Math.log10(T) - Math.log10(2500)) / (Math.log10(40000) - Math.log10(2500)) * (x1 - x0), Y = Lx => y1 - (Math.log10(Lx) + 5) / 11 * (y1 - y0);
            D.rect(x0, y0, x1 - x0, y1 - y0, C.line, sky, 1);
            const ms = []; for (let M = 0.1; M <= 40; M *= 1.1) { const Lm = Math.pow(M, 3.5), R = Math.pow(M, 0.8), T = 5778 * Math.pow(Lm / (R * R), 0.25); ms.push([X(T), Y(Lm)]); } D.poly(ms, 'rgba(255,255,255,.25)', 14); D.text('النسق الرئيسي', X(9000), Y(2) + 26, '#cfd8e6', 12);
            STARS.forEach(s => { D.circle(X(s[1]), Y(s[2]), clamp(3 + Math.log10(s[3] + 1) * 3, 3, 12), null, bbColor(s[1])); D.text(s[0], X(s[1]), Y(s[2]) - 14, '#cfd8e6', 10); });
            D.circle(X(P.T), Y(L), 8, '#fff', null, 2); D.text('نجمك', X(P.T) + 14, Y(L), '#fff', 12, 'left', true);
            [40000, 20000, 10000, 5000, 3000].forEach(T => D.text(T + ' K', X(T), y1 + 14, C.mute, 10)); [-4, -2, 0, 2, 4, 6].forEach(k => D.text('10' + (k < 0 ? '⁻' : '') + '⁰¹²³⁴⁵⁶'[Math.abs(k)], x0 - 8, Y(Math.pow(10, k)), C.mute, 10, 'right'));
            D.text('اللمعان L/L☉', x0 + 6, y0 + 12, '#cfd8e6', 11, 'left');
          } else if (m === 'life') {
            const st = life(P.M), t = 10 * Math.pow(P.M, -2.5); relabel(ro, [['العمر على النسق الرئيسي', F(t, 3) + ' مليار سنة'], ['المصير', st[st.length - 1]], ['المراحل', String(st.length)], null, null]);
            const k = Math.floor(tt / 2) % st.length, n = st.length, cy = H / 2; D.rect(0, 0, W, H, null, sky);
            st.forEach((s, i) => { const x = W * (0.12 + 0.76 * i / Math.max(1, n - 1)), on = i === k; const col = /أبيض|أزرق/.test(s) ? '#cfe3ff' : /أحمر/.test(s) ? '#ff7a50' : /نيوتروني/.test(s) ? '#a0b4ff' : /ثقب/.test(s) ? '#000' : /مستعر/.test(s) ? '#fff3a0' : /سديم/.test(s) ? '#6fd3c6' : '#ffd36b'; const r = /عملاق/.test(s) ? 34 : /قزم|نيوتروني/.test(s) ? 7 : /ثقب/.test(s) ? 14 : /مستعر|سديم/.test(s) ? 30 : 20; if (/ثقب/.test(s)) D.circle(x, cy, r + 4, '#ff9d4d', null, 2); D.circle(x, cy, r * (on ? 1.15 : 1), on ? '#fff' : null, col, 2); D.text(s, x, cy + 58, on ? '#fff' : '#9fb0c8', on ? 13 : 12, 'center', on); if (i < n - 1) D.arrow(x + r + 10, cy, x + W * 0.76 / Math.max(1, n - 1) - 40, cy, '#56657d', 1.5); });
          } else if (m === 'variable') {
            const Mv = cephM(P.P), d = Math.pow(10, (P.m - Mv + 5) / 5); relabel(ro, [['اللمعان المطلق M', F(Mv, 3)], ['معامل المسافة m − M', F(P.m - Mv, 3)], ['المسافة d', F(d, 4) + ' pc'], ['بالسنوات الضوئية', F(d * 3.26, 4)], null]);
            const ph = (tt / 3) % 1, s = ph < 0.25 ? ph / 0.25 : 1 - (ph - 0.25) / 0.75; D.rect(0, 0, W, H, null, sky); D.circle(W / 2, H / 2, 40 + 10 * s, null, bbColor(5500 + 1000 * s)); D.circle(W / 2, H / 2, 70 + 20 * s, null, 'rgba(255,220,150,' + (0.08 + 0.15 * s) + ')'); D.text('نجم قيفاوي ينبض', W / 2, H - 20, '#cfd8e6', 12);
          } else if (m === 'doppler') {
            const v = P.src === 'galaxy' ? H0 * P.d : P.vr, z = v / 3e5; relabel(ro, [['السرعة الشعاعية v', F(v, 4) + ' km/s' + (v > 0 ? ' (ابتعاد)' : v < 0 ? ' (اقتراب)' : '')], ['الانزياح z = v/c', F(z, 4)], ['خط Hα يصبح', F(656.3 * (1 + z), 5) + ' nm'], P.src === 'galaxy' ? ['قانون هابل', 'v = ' + H0 + ' × ' + P.d] : null, null]);
            D.rect(0, 0, W, H * 0.55, null, sky);
            const sc = 1 + ((tt * 0.08) % 0.6); for (let i = 0; i < 40; i++) { const b = bgStars[i]; const x = W / 2 + b[0] * W * 0.28 * sc, y = H * 0.27 + b[1] * H * 0.2 * sc; if (y < H * 0.55 && y > 0) D.circle(x, y, 2.5, null, '#cfd8e6'); }
            D.circle(W / 2, H * 0.27, 4, null, '#ffd36b'); D.text('المجرات تتباعد عن كل مراقب: السرعة ∝ البعد', W / 2, H * 0.55 - 14, '#cfd8e6', 12);
            const x0 = W * 0.08, w = W * 0.84, y = H * 0.62; const strip = (yy, zz, lab) => { for (let i = 0; i < w; i++) { const l = 380 + 400 * i / w; const col = l < 440 ? [130, 0, 255] : l < 490 ? [0, 120, 255] : l < 510 ? [0, 220, 180] : l < 580 ? [120, 230, 0] : l < 645 ? [255, 160, 0] : [255, 30, 0]; D.line(x0 + i, yy, x0 + i, yy + 24, 'rgb(' + col.join(',') + ')', 1.2); } [656.3, 486.1, 434.0, 410.2].forEach(l0 => { const l = l0 * (1 + zz); if (l > 380 && l < 780) { const xx = x0 + (l - 380) / 400 * w; D.line(xx, yy, xx, yy + 24, '#000', 2.5); } }); D.text(lab, x0 - 6, yy + 12, C.ink, 11, 'right'); };
            strip(y, 0, 'مختبر'); strip(y + 40, z, 'مرصود'); for (let l = 400; l <= 750; l += 50) D.text(l + '', x0 + (l - 380) / 400 * w, y + 78, C.mute, 10);
          } else if (m === 'galaxy') {
            const r = 25; relabel(ro, [['v عند 25 kpc (مرصودة)', F(vGal(r, true), 3) + ' km/s'], ['v من المادة المرئية وحدها', F(vGal(r, false), 3) + ' km/s'], ['الاستنتاج', 'كتلة غير مرئية (مادة مظلمة)'], null, null]);
            D.rect(0, 0, W, H, null, sky); const cx = W / 2, cy = H / 2, sc = Math.min(W, H) * 0.45 / 40;
            for (let i = 0; i < 220; i++) { const b = bgStars[i], rr = Math.abs(b[0]) * 38 + 1, a0 = b[1] * Math.PI * 3, w = vGal(rr, P.dark) / rr * 0.004, a = a0 + tt * w * 60, arm = a0 + Math.log(rr) * 1.2; D.circle(cx + rr * sc * Math.cos(a + arm * 0), cy + rr * sc * Math.sin(a) * 0.45, b[2], null, rr < 6 ? '#ffe2a8' : '#bcd3ff'); }
            D.circle(cx, cy, 10, null, 'rgba(255,230,170,.8)');
          } else {
            const M = Math.pow(10, P.lm), Rs = 2 * GMsun * M / (c * c); relabel(ro, [['الكتلة M', F(M, 3) + ' M☉'], ['نصف قطر شفارتزشيلد R_s', F(Rs / 1000, 4) + ' km'], ['كرة الفوتون 1.5 R_s', F(1.5 * Rs / 1000, 4) + ' km'], ['للمقارنة: نصف قطر الشمس', '696000 km'], null]);
            D.rect(0, 0, W, H, null, '#03050a'); const cx = W / 2, cy = H / 2, s = Math.min(W, H) / 2; view = { cx, cy, s };
            if (m === 'bh') { const R = clamp(20 + P.lm * 6, 20, 90); D.circle(cx, cy, R * 2.6, null, 'rgba(255,140,40,.10)'); for (let k = 0; k < 3; k++) { D.ctx.save(); D.ctx.strokeStyle = 'rgba(255,' + (150 + k * 30) + ',60,' + (0.7 - k * 0.2) + ')'; D.ctx.lineWidth = 6 - k * 1.5; D.ctx.beginPath(); D.ctx.ellipse(cx, cy, R * (1.8 + k * 0.35), R * (0.42 + k * 0.08), 0, 0, 7); D.ctx.stroke(); D.ctx.restore(); } D.circle(cx, cy, R, null, '#000'); D.circle(cx, cy, R * 1.5, 'rgba(255,255,255,.25)', null, 1); D.text('أفق الحدث (R_s)', cx, cy + R + 16, '#cfd8e6', 12); D.text('قرص التنامي', cx + R * 2.3, cy - R * 0.6, '#ffb36b', 12); return; }
            const thE = clamp(0.04 + P.lm * 0.012, 0.03, 0.18);
            bgStars.forEach(b => { const bx = b[0] - lens[0], by = b[1] - lens[1], be = Math.hypot(bx, by) || 1e-6, ux = bx / be, uy = by / be, q = Math.sqrt(be * be + 4 * thE * thE), t1 = (be + q) / 2, t2 = (be - q) / 2; const mag1 = clamp(Math.abs(t1 / be * (t1 / Math.max(1e-4, Math.abs(t1 - thE * thE / t1)))) ** 0.5, 0.4, 4); D.circle(cx + (lens[0] + ux * t1) * s, cy + (lens[1] + uy * t1) * s, b[2] * mag1 * 0.8, null, '#dfe8ff'); if (be < 0.6) D.circle(cx + (lens[0] + ux * t2) * s, cy + (lens[1] + uy * t2) * s, b[2] * 0.6, null, 'rgba(223,232,255,.7)'); });
            D.circle(cx + lens[0] * s, cy + lens[1] * s, thE * s, 'rgba(255,200,120,.35)', null, 1); D.circle(cx + lens[0] * s, cy + lens[1] * s, 4, null, '#000');
            D.text('اسحب لتحريك الجسم الكثيف. الدائرة: نصف قطر أينشتاين', W / 2, H - 14, '#cfd8e6', 12);
          }
        }
      };
    }
  });
})();
