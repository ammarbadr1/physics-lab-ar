/* الوحدة السادسة (إثراء): الفيزياء النووية والقمر */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, F = LAB.fmt, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), deg = Math.PI / 180;
  const GR = 'إثرائي — من مناهج عربية أخرى، غير مقرر في المنهاج السوري';
  const relabel = (ro, arr) => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); dts.forEach((d, i) => { const a = arr[i]; d.style.display = dds[i].style.display = a ? '' : 'none'; if (a) { d.textContent = a[0]; dds[i].textContent = a[1]; } }); };
  const ro5 = api => api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', ''], ['e', '—', '']]);

  /* ===== 31. النشاط الإشعاعي، الانشطار والاندماج ===== */
  const ISO = { v: [10, 's', 'نظير افتراضي'], I: [8.02, 'يوم', 'اليود 131'], Co: [5.27, 'سنة', 'الكوبالت 60'], C: [5730, 'سنة', 'الكربون 14'] };
  const N0 = 400;
  LAB.add({
    id: 'nuclear', unit: 6, n: 31, grade: GR, title: 'النشاط الإشعاعي وعمر النصف، والانشطار والاندماج النوويان', short: 'النشاط الإشعاعي والطاقة النووية', en: 'Radioactivity and Half-Life, Nuclear Fission and Fusion',
    sub: 'تفكك عشوائي لعدد كبير من النوى وقانون التناقص الأسي، والتفاعل المتسلسل في الانشطار، والطاقة الناتجة عن الاندماج.',
    concepts: ['النشاط الإشعاعي', 'التفكك العشوائي', 'ثابت التفكك', 'عمر النصف', 'النشاطية', 'الانشطار النووي', 'التفاعل المتسلسل', 'الكتلة الحرجة', 'الاندماج النووي', 'النقص الكتلي'],
    modes: [['decay', 'عمر النصف'], ['fission', 'الانشطار والتفاعل المتسلسل'], ['fusion', 'الاندماج']],
    laws: [['N = N₀ e^(−λt)', 'قانون التناقص الإشعاعي'], ['T½ = ln 2 / λ', 'عمر النصف'], ['A = λ N', 'النشاطية (Bq)'], ['E = Δm · c² ,  1 u ≈ 931.5 MeV', 'طاقة النقص الكتلي'], ['²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + ≈200 MeV', 'انشطار نموذجي'], ['²H + ³H → ⁴He + n + 17.6 MeV', 'اندماج الديوتيريوم والتريتيوم']],
    cols: [['t', 't', '']],
    colsBy: { decay: [['t', 't (بوحدة الزمن المختارة)', ''], ['N', 'N', 'نواة']], fission: [['k', 'معامل التكاثر k', ''], ['g', 'الجيل', ''], ['n', 'انشطارات الجيل', '']], fusion: [['T', 'درجة الحرارة', 'مليون K'], ['p', 'معدل الاندماج النسبي', '']] },
    fitBy: { decay: ['t|x', 'N|ln'], fission: ['g|x', 'n|ln'], fusion: ['T|x', 'p|ln'] },
    exps: [
      { t: 'محاكاة التفكك الإشعاعي وقياس عمر النصف', mode: 'decay', set: { iso: 'v' }, fit: ['t|x', 'N|ln'], how: ['400 نواة غير مستقرة تتفكك عشوائيًا: لا يمكن معرفة متى تتفكك نواة بعينها.', 'سجّل N كل بضع ثوانٍ (استعمل ⏸ للإيقاف المؤقت).', 'ارسم ln N بدلالة t: مستقيم ميله −λ، ثم احسب T½ = ln2/λ وقارنه بالقيمة الحقيقية.'] },
      { t: 'عمر النصف لنظائر مختلفة', mode: 'decay', set: { iso: 'C' }, how: ['بدّل النظير: شكل المنحني نفسه، وتختلف وحدة الزمن فقط.', 'بعد عمر نصف واحد يبقى نصف النوى، وبعد اثنين الربع، وبعد ثلاثة الثُمن.', 'يُستعمل الكربون 14 في تأريخ الآثار، واليود 131 في الطب.'] },
      { t: 'الانشطار والتفاعل المتسلسل', mode: 'fission', set: { k: 2 }, fit: ['g|x', 'n|ln'], how: ['نيوترون يشطر نواة يورانيوم 235 فتتحرر نيوترونات جديدة تشطر نوى أخرى.', 'k < 1: يخمد التفاعل. k = 1: تفاعل منضبط (المفاعل). k > 1: تفاعل متسارع (القنبلة).', 'سجّل عدد الانشطارات في كل جيل وارسم ln n بدلالة الجيل: الميل ln k.'] },
      { t: 'الاندماج النووي', mode: 'fusion', set: { T: 100 }, fit: ['T|x', 'p|ln'], how: ['نواتا ديوتيريوم وتريتيوم تتنافران كهربائيًا، فلا تندمجان إلا بسرعات هائلة أي درجات حرارة من رتبة 10⁸ K.', 'كتلة النواتج أقل من كتلة المتفاعلات، والفرق يتحول إلى طاقة 17.6 MeV.', 'هذا مصدر طاقة الشمس والنجوم.'] }
    ],
    ec: ['عدد النوى المتبقية يتناقص أسيًا، و ln N خطي مع الزمن ميله −λ؛ والتفكك الفردي عشوائي لكن سلوك العدد الكبير منتظم.', 'عمر النصف خاصية ثابتة لكل نظير، ويختلف من ثوانٍ إلى آلاف السنين.', 'عدد الانشطارات يتضاعف بعامل k في كل جيل؛ و k = 1 يعطي تفاعلًا منضبطًا.', 'معدل الاندماج يزداد بسرعة هائلة مع درجة الحرارة، والطاقة الناتجة لكل كيلوغرام تفوق الانشطار.'],
    concl: ['التفكك الإشعاعي عشوائي فرديًا، لكن عدد النوى يتناقص وفق N = N₀e^(−λt) بعمر نصف ثابت لكل نظير.', 'الانشطار والاندماج يحرّران طاقة هائلة من النقص الكتلي: E = Δm c².', 'التفاعل المتسلسل يُضبط في المفاعلات (k = 1)، والاندماج يحتاج درجات حرارة عالية جدًا.'],
    qs: [
      { q: 'عينة فيها 800 نواة من نظير عمر نصفه 10 s. كم نواة تبقى بعد 30 s؟', mode: 'decay', set: { iso: 'v' }, a: 100, u: 'نواة', ex: '30 s = 3 أعمار نصف: 800 → 400 → 200 → 100.' },
      { q: 'احسب ثابت التفكك λ لنظير عمر نصفه 10 s.', mode: 'decay', set: { iso: 'v' }, a: Math.LN2 / 10, u: 's⁻¹', ex: 'λ = ln2 / T½ ≈ 0.0693 s⁻¹.' },
      { q: 'النقص الكتلي في تفاعل اندماج 0.0189 u. احسب الطاقة المتحررة بالميغا إلكترون فولط.', mode: 'fusion', a: 0.0189 * 931.5, u: 'MeV', ex: 'E = 0.0189 × 931.5 ≈ 17.6 MeV.' }
    ],
    quiz: [
      { q: 'عمر النصف هو الزمن اللازم لـ:', o: ['تفكك جميع النوى', 'تفكك نصف النوى الموجودة', 'مضاعفة النشاطية', 'تفكك نواة واحدة'], c: 1, ex: 'ويبقى ثابتًا مهما كان العدد الابتدائي.' },
      { q: 'بعد ثلاثة أعمار نصف يبقى من العينة:', o: ['النصف', 'الربع', 'الثُمن', 'لا شيء'], c: 2, ex: '(½)³ = ⅛.' },
      { q: 'في المفاعل النووي يُضبط معامل التكاثر ليكون:', o: ['k < 1', 'k = 1', 'k > 1', 'k = 0'], c: 1, ex: 'تفاعل متسلسل منضبط.' },
      { q: 'مصدر طاقة الشمس:', o: ['الانشطار', 'الاحتراق الكيميائي', 'الاندماج النووي', 'التفكك الإشعاعي'], c: 2, ex: 'اندماج نوى الهيدروجين.' },
      { q: 'الطاقة النووية ناتجة عن:', o: ['زيادة الكتلة', 'النقص الكتلي بين المتفاعلات والنواتج', 'الشحنة الكهربائية', 'الحرارة فقط'], c: 1, ex: 'E = Δm c².' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('iso', 'النظير', Object.keys(ISO).map(k => [k, ISO[k][2] + ' (T½ = ' + ISO[k][0] + ' ' + ISO[k][1] + ')']), 'v');
      api.slider('k', 'معامل التكاثر k', 0.5, 3, 0.1, 2, '', 1);
      api.slider('T', 'درجة حرارة البلازما', 1, 300, 1, 100, 'مليون K', 0);
      const ro = ro5(api);
      const gN = api.graph('عدد النوى المتبقية N بدلالة الزمن', [['محاكاة', 'blue'], ['N₀e^(−λt)', 'mute', 'dash']], { ymin: 0 });
      const P = api.P(); let alive = [], ts = 0, hist = [], gen = 0, gt = 0, tf = 0;
      const vis = m => { api.show(['iso'], m === 'decay'); api.show(['k'], m === 'fission'); api.show(['T'], m === 'fusion'); gN.show(m === 'decay'); };
      function reset() { alive = Array.from({ length: N0 }, () => true); ts = 0; hist = [[0, N0]]; gen = 0; gt = 0; tf = 0; gN.clear(); }
      reset();
      const Th = () => ISO[P.iso][0];
      const rate = () => Math.exp(-((100 / P.T) ** (1 / 3)) * 18.8 + 18.8);
      return {
        onMode(m) { vis(m); reset(); }, reset, change() { reset(); },
        step(dt) {
          const m = api.mode();
          if (m === 'decay') { const h = dt * Th() / 5, lam = Math.LN2 / Th(), p = 1 - Math.exp(-lam * h); for (let i = 0; i < N0; i++) if (alive[i] && Math.random() < p) alive[i] = false; ts += h; if (!hist.length || ts - hist[hist.length - 1][0] > Th() / 40) hist.push([ts, alive.filter(Boolean).length]); }
          else if (m === 'fission') { gt += dt; if (gt > 0.8 && gen < 8) { gt = 0; gen++; } }
          else tf += dt;
        },
        sample() { const m = api.mode(); if (m === 'decay') return { t: ts, N: alive.filter(Boolean).length }; if (m === 'fission') return { k: P.k, g: gen, n: Math.pow(P.k, gen) }; return { T: P.T, p: rate() }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'decay') {
            const n = alive.filter(Boolean).length, lam = Math.LN2 / Th(), u = ISO[P.iso][1];
            gN.set(0, hist.slice()); const th = []; for (let i = 0; i <= 60; i++) { const t = Math.max(ts, Th()) * i / 60; th.push([t, N0 * Math.exp(-lam * t)]); } gN.set(1, th); gN.opt.xmin = 0; gN.opt.xmax = Math.max(ts, Th() * 4); gN.opt.ymax = N0 * 1.05; gN.opt.xl = 't (' + u + ')';
            relabel(ro, [['N المتبقية', n + ' من ' + N0], ['الزمن المنقضي', F(ts, 4) + ' ' + u], ['عدد أعمار النصف', F(ts / Th(), 3)], ['N₀ e^(−λt) النظري', F(N0 * Math.exp(-lam * ts), 4)], ['λ', F(lam, 4) + ' ' + u + '⁻¹']]);
            const cols = 25, cs = Math.min((W - 40) / cols, (H - 40) / 16), x0 = (W - cols * cs) / 2, y0 = 20;
            for (let i = 0; i < N0; i++) { const x = x0 + (i % cols) * cs + cs / 2, y = y0 + Math.floor(i / cols) * cs + cs / 2; D.circle(x, y, cs * 0.36, null, alive[i] ? C.cu : C.grid); }
          } else if (m === 'fission') {
            const n = Math.pow(P.k, gen), tot = P.k === 1 ? gen + 1 : (Math.pow(P.k, gen + 1) - 1) / (P.k - 1), E = tot * 200;
            relabel(ro, [['الجيل', String(gen)], ['انشطارات هذا الجيل', F(n, 4)], ['الطاقة المتحررة حتى الآن', F(E, 4) + ' MeV = ' + F(E * 1.6e-13, 3) + ' J'], ['الحالة', P.k < 1 ? 'دون حرج: يخمد' : P.k === 1 ? 'حرج: منضبط (مفاعل)' : 'فوق حرج: متسارع'], ['طاقة انشطار 1 kg من ²³⁵U', '≈ 8.2×10¹³ J']]);
            const cx = W / 2, top = 30, gh = (H - 60) / 6;
            let level = [[cx, top]]; D.circle(cx, top, 8, null, C.cu);
            for (let g = 1; g <= Math.min(gen, 5); g++) { const next = [], cnt = Math.min(64, Math.round(Math.pow(P.k, g))), y = top + g * gh; for (let j = 0; j < cnt; j++) { const x = W * 0.06 + (W * 0.88) * (j + 0.5) / cnt, par = level[Math.min(level.length - 1, Math.floor(j / Math.max(1, cnt / level.length)))]; D.line(par[0], par[1], x, y, C.mute, 1); next.push([x, y]); } next.forEach(p => D.circle(p[0], p[1], cnt > 30 ? 3 : 6, null, C.cu)); level = next.length ? next : level; if (!next.length) break; }
            D.text('كل دائرة انشطار يحرر نحو 200 MeV', W / 2, H - 12, C.mute, 12);
          } else {
            const r = rate(), dm = 2.014102 + 3.016049 - 4.002603 - 1.008665;
            relabel(ro, [['النقص الكتلي Δm', F(dm, 4) + ' u'], ['الطاقة المتحررة', F(dm * 931.5, 4) + ' MeV'], ['الطاقة لكل kg من الوقود', '≈ 3.4×10¹⁴ J'], ['معدل الاندماج النسبي', F(r, 3)], null]);
            const cy = H / 2, cyc = (tf * (0.3 + Math.min(1, r) * 0.7)) % 3, sep = Math.max(0, 1 - cyc) * W * 0.3, fused = cyc > 1 && r > 0.02;
            if (!fused) { D.circle(W / 2 - sep - 20, cy, 16, C.ink, C.blue); D.text('²H', W / 2 - sep - 20, cy, '#fff', 12, 'center', true); D.circle(W / 2 + sep + 20, cy, 19, C.ink, C.ok); D.text('³H', W / 2 + sep + 20, cy, '#fff', 12, 'center', true); if (cyc > 1) D.tag('التنافر الكهربائي يمنع الاندماج عند هذه الحرارة', W / 2, H - 24, C.red, 13); }
            else { const d = (cyc - 1) * W * 0.25; D.circle(W / 2 - d, cy, 22, C.ink, C.cu); D.text('⁴He', W / 2 - d, cy, '#fff', 12, 'center', true); D.circle(W / 2 + d * 1.8, cy, 8, C.ink, C.mute); D.text('n', W / 2 + d * 1.8, cy - 18, C.ink, 12); D.tag('+ 17.6 MeV', W / 2, cy - 60, C.cu, 14); }
          }
        }
      };
    }
  });

  /* ===== 32. أطوار القمر والكسوف والخسوف ===== */
  const PH = ['محاق', 'هلال متزايد', 'تربيع أول', 'أحدب متزايد', 'بدر', 'أحدب متناقص', 'تربيع أخير', 'هلال متناقص'];
  const SYN = 29.53;
  LAB.add({
    id: 'moon', unit: 6, n: 32, grade: GR, title: 'أطوار القمر والكسوف والخسوف', short: 'أطوار القمر والكسوف', en: 'Lunar Phases and Solar and Lunar Eclipses',
    sub: 'لماذا يتغير شكل القمر خلال الشهر؟ ولماذا لا يحدث كسوف وخسوف كل شهر؟',
    concepts: ['دوران القمر حول الأرض', 'الشهر القمري', 'أطوار القمر', 'الظل وشبه الظل', 'كسوف الشمس', 'خسوف القمر', 'ميل مدار القمر'],
    modes: [['phases', 'أطوار القمر'], ['eclipse', 'الكسوف والخسوف']],
    laws: [['الشهر القمري الاقتراني ≈ 29.53 يومًا', 'من محاق إلى محاق'], ['النسبة المضاءة = (1 − cos θ) / 2', 'θ زاوية القمر من موضع المحاق'], ['ميل مدار القمر عن مستوي مدار الأرض ≈ 5.1°', 'سبب ندرة الكسوف والخسوف'], ['الكسوف في المحاق، والخسوف في البدر', '']],
    cols: [['day', 'اليوم من الشهر', 'يوم'], ['f', 'النسبة المضاءة', '%']],
    colsBy: { phases: [['day', 'اليوم من الشهر', 'يوم'], ['f', 'النسبة المضاءة', '%']], eclipse: [['beta', 'بعد القمر عن مستوي الكسوف', '°'], ['e', 'كسوف أو خسوف (1 نعم، 0 لا)', '']] },
    fitBy: { phases: ['day|x', 'f|x'], eclipse: ['beta|x', 'e|x'] },
    exps: [
      { t: 'أطوار القمر خلال الشهر', mode: 'phases', set: { auto: true }, how: ['الشمس تضيء دائمًا نصف القمر المواجه لها.', 'ما نراه من الأرض يتغير بحسب موضع القمر في مداره: محاق، هلال، تربيع، أحدب، بدر.', 'سجّل النسبة المضاءة كل بضعة أيام، وارسمها بدلالة اليوم.'] },
      { t: 'كسوف الشمس وخسوف القمر', mode: 'eclipse', set: { pos: 'full', beta: 0 }, how: ['الخسوف: الأرض بين الشمس والقمر، فيقع القمر في ظل الأرض (في البدر).', 'الكسوف: القمر بين الشمس والأرض، فيقع ظله على جزء من الأرض (في المحاق).', 'غيّر بعد القمر عن مستوي الكسوف: إذا كان أكبر من نحو درجة لا يحدث كسوف ولا خسوف، ولهذا لا يحدثان كل شهر.'] }
    ],
    ec: ['النسبة المضاءة تتغير دوريًا من 0 في المحاق إلى 100% في البدر خلال نحو 29.5 يومًا.', 'يحدث الكسوف أو الخسوف فقط عندما يكون القمر قرب مستوي مدار الأرض (عند العقدتين) في المحاق أو البدر.'],
    concl: ['أطوار القمر ناتجة عن تغير الزاوية بين الشمس والقمر كما نراها من الأرض، لا عن ظل الأرض.', 'الكسوف يحدث في المحاق والخسوف في البدر، لكن ميل مدار القمر 5° يجعلهما نادرين.', 'لا يجوز النظر إلى الشمس مباشرة أثناء الكسوف إلا بنظارات خاصة معتمدة.'],
    qs: [
      { q: 'ما النسبة المضاءة من قرص القمر (%) في التربيع الأول، حين تكون زاويته 90° من موضع المحاق؟', mode: 'phases', set: { auto: false, day: SYN / 4 }, a: 50, u: '%', ex: '(1 − cos 90°)/2 = 0.5.' },
      { q: 'إذا كان الشهر القمري 29.5 يومًا، فبعد كم يوم تقريبًا من المحاق يكون البدر؟', a: 29.5 / 2, u: 'يوم', tol: 0.05, ex: 'نصف الشهر ≈ 14.8 يومًا.' }
    ],
    quiz: [
      { q: 'سبب أطوار القمر:', o: ['ظل الأرض على القمر', 'تغير الجزء المضاء الذي نراه من القمر', 'تغير بعد القمر', 'دوران الشمس'], c: 1, ex: 'الشمس تضيء دائمًا نصفه.' },
      { q: 'يحدث خسوف القمر عندما يكون:', o: ['محاقًا', 'بدرًا والأرض بين الشمس والقمر', 'تربيعًا', 'هلالًا'], c: 1, ex: 'القمر في ظل الأرض.' },
      { q: 'لا يحدث كسوف كل شهر لأن:', o: ['القمر بعيد', 'مدار القمر مائل نحو 5° عن مدار الأرض', 'الشمس صغيرة', 'الأرض لا تدور'], c: 1, ex: 'يمر القمر غالبًا فوق ظل الأرض أو تحته.' },
      { q: 'يحدث كسوف الشمس في طور:', o: ['البدر', 'المحاق', 'التربيع الأول', 'الأحدب'], c: 1, ex: 'القمر بين الشمس والأرض.' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.toggle('auto', 'حركة تلقائية', true);
      api.slider('day', 'اليوم من الشهر القمري', 0, 29.5, 0.1, 0, 'يوم', 1);
      api.select('pos', 'موضع القمر', [['full', 'بدر (خسوف ممكن)'], ['new', 'محاق (كسوف ممكن)']], 'full');
      api.slider('beta', 'بعد القمر عن مستوي مدار الأرض', -5.1, 5.1, 0.1, 0, '°', 1);
      const ro = ro5(api);
      const P = api.P(); let d = 0;
      const vis = m => { api.show(['auto', 'day'], m === 'phases'); api.show(['pos', 'beta'], m === 'eclipse'); };
      const ecl = () => { const b = Math.abs(P.beta); if (P.pos === 'full') return b < 0.45 ? 'خسوف كلي' : b < 1.0 ? 'خسوف جزئي' : b < 1.5 ? 'خسوف شبه ظلي' : 'لا خسوف'; return b < 0.5 ? 'كسوف كلي أو حلقي في منطقة ضيقة' : b < 1.4 ? 'كسوف جزئي' : 'لا كسوف'; };
      return {
        onMode(m) { vis(m); }, reset() { d = P.day; }, change(k) { if (k === 'day') d = P.day; },
        step(dt) { if (api.mode() === 'phases' && P.auto) d = (d + dt * 2) % SYN; else if (!P.auto) d = P.day; },
        sample() { if (api.mode() === 'phases') { const th = d / SYN * TAU; return { day: d, f: (1 - Math.cos(th)) / 2 * 100 }; } return { beta: P.beta, e: /لا /.test(ecl()) ? 0 : 1 }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), sky = C.bg === '#0f1828' ? '#070b14' : '#0d1530';
          D.rect(0, 0, W, H, null, sky);
          if (m === 'phases') {
            const th = d / SYN * TAU, f = (1 - Math.cos(th)) / 2, idx = Math.round(d / SYN * 8) % 8;
            relabel(ro, [['اليوم', F(d, 3) + ' من 29.53'], ['الطور', PH[idx]], ['النسبة المضاءة', F(f * 100, 3) + ' %'], null, null]);
            const cx = W * 0.4, cy = H / 2, R = Math.min(W * 0.28, H * 0.38);
            for (let y = 30; y < H; y += 40) D.arrow(10, y, 70, y, 'rgba(255,214,107,.6)', 1.5);
            D.text('ضوء الشمس', 40, 16, '#ffd36b', 12);
            D.circle(cx, cy, R, 'rgba(255,255,255,.2)', null, 1);
            D.circle(cx, cy, 20, null, '#3a7bd5'); D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(cx, cy, 20, Math.PI / 2, Math.PI * 1.5, true); D.ctx.fillStyle = 'rgba(0,0,0,.45)'; D.ctx.fill(); D.ctx.restore();
            const mx = cx - R * Math.cos(th), my = cy - R * Math.sin(th);
            D.circle(mx, my, 12, null, '#555b66'); D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(mx, my, 12, Math.PI / 2, Math.PI * 1.5); D.ctx.fillStyle = '#eee'; D.ctx.fill(); D.ctx.restore();
            // كما يُرى من الأرض
            const ix = W * 0.82, iy = H / 2, ir = Math.min(60, W * 0.1);
            D.circle(ix, iy, ir, null, '#2b2f38');
            const k = Math.cos(th), waxing = Math.sin(th) >= 0, lit = '#f2efe6', dark = '#2b2f38';
            D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(ix, iy, ir, -Math.PI / 2, Math.PI / 2, !waxing); D.ctx.closePath(); D.ctx.fillStyle = lit; D.ctx.fill();
            D.ctx.beginPath(); D.ctx.ellipse(ix, iy, Math.abs(k) * ir + 0.5, ir + 0.5, 0, 0, 7); D.ctx.fillStyle = k > 0 ? dark : lit; D.ctx.fill(); D.ctx.restore();
            D.text('كما يُرى من الأرض', ix, iy + ir + 18, '#cfd8e6', 12); D.text(PH[idx], ix, iy - ir - 14, '#fff', 14, 'center', true);
          } else {
            const e = ecl(); relabel(ro, [['النتيجة', e], ['موضع القمر', P.pos === 'full' ? 'بدر' : 'محاق'], ['بعده عن المستوي', F(P.beta, 3) + '°'], null, null]);
            const cy = H / 2, sx = 50, ex = W * 0.55, er = 26, mr = 9, md = W * 0.25, off = P.beta * 14;
            D.circle(sx, cy, 60, null, '#ffd36b');
            D.poly([[sx, cy - 60], [ex, cy - er], [ex, cy + er], [sx, cy + 60]], null, 1, true, 'rgba(255,214,107,.08)');
            D.circle(ex, cy, er, null, '#3a7bd5');
            if (P.pos === 'full') { D.poly([[ex, cy - er], [ex + md * 1.6, cy], [ex, cy + er]], null, 1, true, 'rgba(0,0,0,.55)'); D.poly([[ex, cy - er], [ex + md * 1.6, cy - er * 1.6], [ex + md * 1.6, cy + er * 1.6], [ex, cy + er]], null, 1, true, 'rgba(0,0,0,.25)'); const inU = !/لا /.test(e); D.circle(ex + md, cy - off, mr, null, inU ? (/كلي/.test(e) ? '#8a3b24' : '#9a8f86') : '#eee'); D.text('القمر', ex + md, cy - off - 20, '#cfd8e6', 12); }
            else { const mx = ex - md; D.circle(mx, cy - off, mr, null, '#555b66'); if (!/لا /.test(e)) { D.poly([[mx, cy - off - mr], [ex - er * 0.9, cy - off * 0.2], [mx, cy - off + mr]], null, 1, true, 'rgba(0,0,0,.6)'); D.circle(ex - er + 3, cy - off * 0.2, 5, null, 'rgba(0,0,0,.7)'); } D.text('القمر', mx, cy - off - 20, '#cfd8e6', 12); }
            D.line(sx, cy, W - 10, cy, 'rgba(255,255,255,.15)', 1, [4, 4]); D.text('مستوي مدار الأرض', W - 16, cy + 14, '#9fb0c8', 11, 'right');
            D.tag(e, W / 2, H - 22, /لا /.test(e) ? C.mute : C.cu, 14);
          }
        }
      };
    }
  });
})();
