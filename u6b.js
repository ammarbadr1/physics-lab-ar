/* الوحدة السادسة (إثراء): الكهرباء والصوت والبصريات */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, F = LAB.fmt, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const GR = 'إثرائي — من مناهج عربية أخرى، غير مقرر في المنهاج السوري';
  const relabel = (ro, arr) => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); dts.forEach((d, i) => { const a = arr[i]; d.style.display = dds[i].style.display = a ? '' : 'none'; if (a) { d.textContent = a[0]; dds[i].textContent = a[1]; } }); };
  const ro5 = api => api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', ''], ['e', '—', '']]);
  const res = (D, x1, y1, x2, y2, C, lab) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; D.line(x1, y1, mx - ux * 22, my - uy * 22, C.ink, 2); D.line(mx + ux * 22, my + uy * 22, x2, y2, C.ink, 2); D.ctx.save(); D.ctx.translate(mx, my); D.ctx.rotate(Math.atan2(uy, ux)); D.rect(-22, -8, 44, 16, C.ink, C.bg, 2, 3); D.ctx.restore(); if (lab) D.text(lab, mx - uy * 22, my + ux * 22, C.ink, 13, 'center', true); };

  /* ===== 26. جسر ويتستون ودارات RC ===== */
  const UNK = { A: 47, B: 120, C: 330 };
  LAB.add({
    id: 'dccircuits', unit: 6, n: 26, grade: GR, title: 'جسر ويتستون ودارات RC', short: 'جسر ويتستون ودارات RC', en: 'Wheatstone Bridge and RC Circuits',
    sub: 'قياس مقاومة مجهولة بموازنة جسر ويتستون، وشحن مكثفة وتفريغها عبر مقاومة.',
    concepts: ['قانونا كيرشوف', 'جسر ويتستون', 'شرط التوازن', 'المكثفة', 'ثابت الزمن', 'الشحن والتفريغ'],
    modes: [['wheat', 'جسر ويتستون'], ['rc', 'دارة RC']],
    laws: [['R₁ / R₂ = R₃ / Rx  ⟹  Rx = R₃ · R₂ / R₁', 'شرط توازن الجسر (لا تيار في الغلفانومتر)'], ['u_C = E (1 − e^(−t/τ))', 'الشحن'], ['u_C = E e^(−t/τ)', 'التفريغ'], ['τ = R C', 'ثابت الزمن: بعده يبلغ التوتر 63% من قيمته النهائية']],
    cols: [['R1', 'R₁', 'Ω']],
    colsBy: { wheat: [['R1', 'R₁', 'Ω'], ['R2', 'R₂', 'Ω'], ['R3', 'R₃', 'Ω'], ['Ig', 'I_g', 'µA'], ['Rx', 'Rx المحسوبة', 'Ω']], rc: [['R', 'R', 'kΩ'], ['C', 'C', 'µF'], ['tau', 'τ = RC', 's'], ['t63', 'زمن بلوغ 63%', 's']] },
    fitBy: { wheat: ['R3|x', 'Ig|x'], rc: ['R|x', 't63|x'] },
    exps: [
      { t: 'قياس مقاومة مجهولة بجسر ويتستون', mode: 'wheat', set: { R1: 100, R2: 100, R3: 10, unk: 'A' }, how: ['اختر مقاومة مجهولة، وثبّت R₁ و R₂.', 'غيّر R₃ حتى ينعدم انحراف الغلفانومتر (توازن الجسر).', 'احسب Rx = R₃·R₂/R₁، ثم اضغط «اكشف القيمة» للتحقق.'] },
      { t: 'شحن مكثفة عبر مقاومة', mode: 'rc', set: { R: 10, C: 100, E: 6, dis: false }, how: ['أغلق الدارة: يرتفع توتر المكثفة أسيًا نحو E، وتتناقص الشدة.', 'بعد زمن τ = RC يبلغ التوتر نحو 63% من E، وبعد 5τ يكتمل الشحن عمليًا.'] },
      { t: 'تفريغ المكثفة وثابت الزمن', mode: 'rc', set: { C: 100, E: 6, dis: true, R: 5 }, fit: ['R|x', 't63|x'], how: ['فرّغ المكثفة عبر R، وقِس الزمن الذي ينخفض فيه التوتر إلى 37% من قيمته.', 'غيّر R وسجّل: ثابت الزمن يتناسب طردًا مع R، والميل يساوي C.'] }
    ],
    ec: ['عند توازن الجسر ينعدم تيار الغلفانومتر، وتُحسب المقاومة المجهولة من نسبة المقاومات الثلاث المعروفة.', 'توتر المكثفة يرتفع أسيًا نحو قوة المولد، ويبلغ 63% منها بعد ثابت زمن واحد.', 'ثابت الزمن يتناسب طردًا مع R (والميل C)، ويتناسب كذلك مع C.'],
    concl: ['جسر ويتستون طريقة دقيقة لقياس المقاومات لأنها تعتمد على قراءة الصفر في الغلفانومتر.', 'شحن المكثفة وتفريغها عبر مقاومة تحولان أسيان ثابت زمنهما τ = RC.', 'تُستعمل دارات RC في المؤقتات ومرشحات الإشارات ومصابيح التصوير الومضي.'],
    qs: [
      { q: 'جسر متوازن فيه R₁ = 100 Ω و R₂ = 200 Ω و R₃ = 60 Ω. احسب Rx.', mode: 'wheat', set: { R1: 100, R2: 200, R3: 60 }, a: 120, u: 'Ω', ex: 'Rx = R₃·R₂/R₁ = 60 × 200/100 = 120 Ω.' },
      { q: 'دارة فيها R = 10 kΩ و C = 100 µF. احسب ثابت الزمن.', mode: 'rc', set: { R: 10, C: 100 }, a: 1, u: 's', ex: 'τ = RC = 10⁴ × 10⁻⁴ = 1 s.' }
    ],
    quiz: [
      { q: 'عند توازن جسر ويتستون يكون تيار الغلفانومتر:', o: ['أعظميًا', 'معدومًا', 'مساويًا لتيار المولد', 'متناوبًا'], c: 1, ex: 'كمونا طرفيه متساويان.' },
      { q: 'ثابت الزمن لدارة RC:', o: ['R/C', 'RC', 'C/R', '1/(RC)'], c: 1, ex: 'τ = RC بالثانية.' },
      { q: 'بعد زمن τ من بدء الشحن يكون توتر المكثفة:', o: ['E', 'نحو 63% من E', 'نحو 37% من E', 'صفرًا'], c: 1, ex: '1 − e⁻¹ ≈ 0.63.' },
      { q: 'مضاعفة سعة المكثفة في دارة RC تجعل الشحن:', o: ['أسرع مرتين', 'أبطأ مرتين', 'لا يتغير', 'لحظيًا'], c: 1, ex: 'τ يتضاعف.' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('R1', 'المقاومة R₁', 10, 1000, 10, 100, 'Ω', 0);
      api.slider('R2', 'المقاومة R₂', 10, 1000, 10, 100, 'Ω', 0);
      api.slider('R3', 'المقاومة المتغيرة R₃', 1, 1000, 1, 10, 'Ω', 0);
      api.select('unk', 'المقاومة المجهولة', [['A', 'المجهولة A'], ['B', 'المجهولة B'], ['C', 'المجهولة C']], 'A');
      api.button('اكشف القيمة', () => { reveal = true; }, true, 'rev');
      api.slider('E', 'قوة المولد E', 1, 12, 0.5, 6, 'V', 1);
      api.slider('R', 'المقاومة R', 1, 100, 1, 10, 'kΩ', 0);
      api.slider('C', 'السعة C', 10, 1000, 10, 100, 'µF', 0);
      api.toggle('dis', 'تفريغ (بدل الشحن)', false);
      const ro = ro5(api);
      const gu = api.graph('توتر المكثفة u_C (V) والشدة i (mA×1000/R)، الزمن (s)', [['u_C', 'blue'], ['i', 'cu']], { win: 10 });
      const P = api.P(); let reveal = false, t = 0;
      const vis = m => { api.show(['R1', 'R2', 'R3', 'unk', 'rev'], m === 'wheat'); api.show(['E', 'R', 'C', 'dis'], m === 'rc'); gu.show(m === 'rc'); };
      const bridge = () => { const E = 6, Rg = 50, Rx = UNK[P.unk], VB = E * P.R2 / (P.R1 + P.R2), VD = E * Rx / (P.R3 + Rx), Rth = P.R1 * P.R2 / (P.R1 + P.R2) + P.R3 * Rx / (P.R3 + Rx); return { Ig: (VB - VD) / (Rth + Rg), Rx }; };
      const tau = () => P.R * 1e3 * P.C * 1e-6;
      return {
        onMode(m) { vis(m); }, reset() { t = 0; gu.clear(); }, change(k) { if (k === 'unk') reveal = false; t = 0; gu.clear(); },
        step(dt) { t += dt; },
        sample() { if (api.mode() === 'wheat') { const b = bridge(); return { R1: P.R1, R2: P.R2, R3: P.R3, Ig: b.Ig * 1e6, Rx: P.R3 * P.R2 / P.R1 }; } const T = tau(); return { R: P.R, C: P.C, tau: T, t63: T }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'wheat') {
            const b = bridge(), bal = Math.abs(b.Ig) < 2e-6;
            relabel(ro, [['تيار الغلفانومتر I_g', F(b.Ig * 1e6, 3) + ' µA'], ['الحالة', bal ? 'متوازن' : 'غير متوازن'], ['Rx = R₃·R₂/R₁', F(P.R3 * P.R2 / P.R1, 4) + ' Ω'], ['القيمة الحقيقية', reveal ? b.Rx + ' Ω' : 'مخفية'], null]);
            const cx = W * 0.45, cy = H / 2, r = Math.min(W, H) * 0.3, A = [cx, cy - r], Bn = [cx - r, cy], Cn = [cx, cy + r], Dn = [cx + r, cy];
            res(D, ...A, ...Bn, C, 'R₁'); res(D, ...Bn, ...Cn, C, 'R₂'); res(D, ...A, ...Dn, C, 'R₃'); res(D, ...Dn, ...Cn, C, 'Rx');
            D.line(Bn[0], Bn[1], Dn[0], Dn[1], C.ink, 1.5); D.circle(cx, cy, 24, C.ink, C.bg, 2); D.text('G', cx, cy - 12, C.ink, 11, 'center', true);
            const ang = clamp(b.Ig / 2e-3, -1, 1) * 1.1; D.line(cx, cy + 10, cx + Math.sin(ang) * 18, cy + 10 - Math.cos(ang) * 18, bal ? C.ok : C.red, 2.5);
            D.line(A[0], A[1], A[0], A[1] - 30, C.ink, 2); D.line(Cn[0], Cn[1], Cn[0], Cn[1] + 30, C.ink, 2); D.line(A[0], A[1] - 30, W * 0.85, A[1] - 30, C.ink, 2); D.line(Cn[0], Cn[1] + 30, W * 0.85, Cn[1] + 30, C.ink, 2);
            D.line(W * 0.85, A[1] - 30, W * 0.85, cy - 10, C.ink, 2); D.line(W * 0.85, Cn[1] + 30, W * 0.85, cy + 10, C.ink, 2); D.line(W * 0.85 - 16, cy - 10, W * 0.85 + 16, cy - 10, C.ink, 3); D.line(W * 0.85 - 8, cy + 10, W * 0.85 + 8, cy + 10, C.ink, 3); D.text('6 V', W * 0.85 + 30, cy, C.ink, 12);
            [[A, 'A'], [Bn, 'B'], [Cn, 'C'], [Dn, 'D']].forEach(([p, n]) => { D.circle(p[0], p[1], 4, null, C.ink); });
          } else {
            const T = tau(), u = P.dis ? P.E * Math.exp(-t / T) : P.E * (1 - Math.exp(-t / T)), i = (P.dis ? -1 : 1) * P.E / (P.R * 1e3) * Math.exp(-t / T);
            if (api.t() > 0) gu.push(api.t(), [u, i * 1e3 * P.R]);
            gu.opt.win = Math.max(5 * T, 2);
            relabel(ro, [['ثابت الزمن τ = RC', F(T, 4) + ' s'], ['u_C الآن', F(u, 3) + ' V'], ['i الآن', F(i * 1e3, 3) + ' mA'], ['الزمن / τ', F(t / T, 3)], ['63% من E', F(P.E * 0.632, 3) + ' V']]);
            const x0 = W * 0.15, x1 = W * 0.75, y0 = H * 0.25, y1 = H * 0.75;
            D.line(x0, y0, x1, y0, C.ink, 2); D.line(x0, y1, x1, y1, C.ink, 2); D.line(x0, y0, x0, H / 2 - 10, C.ink, 2); D.line(x0, H / 2 + 10, x0, y1, C.ink, 2);
            if (!P.dis) { D.line(x0 - 16, H / 2 - 10, x0 + 16, H / 2 - 10, C.ink, 3); D.line(x0 - 8, H / 2 + 10, x0 + 8, H / 2 + 10, C.ink, 3); D.text('E', x0 - 28, H / 2, C.ink, 13, 'center', true); } else D.line(x0, H / 2 - 10, x0, H / 2 + 10, C.ink, 2);
            res(D, (x0 + x1) / 2 - 60, y0, (x0 + x1) / 2 + 60, y0, C, 'R');
            D.line(x1, y0, x1, H / 2 - 12, C.ink, 2); D.line(x1, H / 2 + 12, x1, y1, C.ink, 2); D.line(x1 - 28, H / 2 - 12, x1 + 28, H / 2 - 12, C.ink, 4); D.line(x1 - 28, H / 2 + 12, x1 + 28, H / 2 + 12, C.ink, 4); D.text('C', x1 + 44, H / 2, C.ink, 13, 'center', true);
            const q = u / P.E; D.ctx.save(); D.ctx.globalAlpha = 0.15 + 0.6 * q; D.rect(x1 - 26, H / 2 - 10, 52, 20, null, C.blue); D.ctx.restore();
            D.tag(P.dis ? 'تفريغ' : 'شحن', W / 2, 22, C.ink, 13);
          }
        }
      };
    }
  });

  /* ===== 27. الحث المتبادل ===== */
  LAB.add({
    id: 'mutual', unit: 6, n: 27, grade: GR, title: 'الحث المتبادل والحث الذاتي', short: 'الحث المتبادل', en: 'Mutual Inductance and Self-Inductance',
    sub: 'وشيعتان متقابلتان: تغيّر التيار في الأولى يحرّض قوة محركة في الثانية، ويحرّض في الأولى نفسها قوة محركة ذاتية.',
    concepts: ['الحث المتبادل', 'معامل الحث المتبادل M', 'الحث الذاتي', 'ذاتية الوشيعة L', 'معامل الاقتران', 'النواة الحديدية'],
    modes: [['switch', 'إغلاق القاطعة'], ['ac', 'تيار متناوب']],
    laws: [['ε₂ = − M · di₁/dt', 'القوة المحركة المتحرضة في الوشيعة الثانية'], ['ε₁ = − L₁ · di₁/dt', 'القوة المحركة الذاتية في الأولى'], ['M = k √(L₁ L₂)', 'k معامل الاقتران بين 0 و 1'], ['i₁ = (E/R)(1 − e^(−t R/L₁))', 'تنامي التيار عند الإغلاق']],
    cols: [['d', 'المسافة d', 'cm'], ['k', 'k', ''], ['M', 'M', 'mH'], ['e2', 'ε₂ العظمى', 'V']],
    fit: ['d|x', 'M|ln'],
    exps: [
      { t: 'إغلاق قاطعة الوشيعة الأولى وفتحها', mode: 'switch', set: { d: 1, core: true }, how: ['عند إغلاق القاطعة يتنامى التيار في الأولى تدريجيًا، فيظهر نبض في غلفانومتر الوشيعة الثانية.', 'بعد استقرار التيار لا يتحرض شيء.', 'اضغط ↺ لتكرار الإغلاق.'] },
      { t: 'أثر المسافة والنواة الحديدية', mode: 'switch', set: { core: true, d: 0 }, fit: ['d|x', 'M|ln'], how: ['أبعد الوشيعتين تدريجيًا وسجّل M و ε₂ العظمى.', 'أزل النواة الحديدية: يضعف الاقتران كثيرًا.'] },
      { t: 'الحث المتبادل بتيار متناوب', mode: 'ac', set: { d: 1, core: true, f: 50 }, how: ['التيار المتناوب في الأولى يحرّض باستمرار توترًا متناوبًا في الثانية (مبدأ المحولة).', 'سعة ε₂ تتناسب مع M ومع التواتر.'] }
    ],
    ec: ['تغيّر التيار في الوشيعة الأولى وحده يحرّض قوة محركة في الثانية؛ والتيار الثابت لا يحرّض شيئًا.', 'معامل الحث المتبادل يتناقص بسرعة مع ابتعاد الوشيعتين، والنواة الحديدية تزيده كثيرًا.', 'التيار المتناوب يحرّض توترًا متناوبًا مستمرًا في الثانية، وهذا مبدأ المحولة.'],
    concl: ['تغير التيار في دارة يحرّض قوة محركة في دارة مجاورة (الحث المتبادل) وفي الدارة نفسها (الحث الذاتي).', 'M = k√(L₁L₂) يزداد بتقريب الوشيعتين واستعمال نواة حديدية.', 'على الحث المتبادل تعمل المحولات والشواحن اللاسلكية.'],
    qs: [
      { q: 'يتغير التيار في وشيعة بمعدل 20 A/s، ومعامل الحث المتبادل 50 mH. احسب القوة المحركة المتحرضة في الوشيعة الثانية (بالقيمة المطلقة).', a: 1, u: 'V', ex: '|ε₂| = M·di/dt = 0.05 × 20 = 1 V.' },
      { q: 'وشيعتان ذاتيتاهما 0.1 H لكل منهما ومعامل اقترانهما 0.5. احسب M بالميلي هنري.', a: 50, u: 'mH', ex: 'M = k√(L₁L₂) = 0.5 × 0.1 = 0.05 H.' }
    ],
    quiz: [
      { q: 'يحدث الحث المتبادل عندما:', o: ['يمر تيار ثابت في الأولى', 'يتغير التيار في الأولى', 'تكون الثانية مفتوحة فقط', 'تتلامس الوشيعتان'], c: 1, ex: 'يلزم تغير التدفق.' },
      { q: 'وحدة معامل الحث المتبادل:', o: ['التسلا', 'الويبر', 'الهنري', 'الفاراد'], c: 2, ex: 'مثل الذاتية.' },
      { q: 'إدخال نواة حديدية في الوشيعتين:', o: ['ينقص M', 'يزيد M', 'لا يؤثر', 'يلغي التحريض'], c: 1, ex: 'تقود خطوط الحقل فيزداد الاقتران.' },
      { q: 'عند إغلاق دارة فيها وشيعة يتنامى التيار تدريجيًا بسبب:', o: ['المقاومة فقط', 'القوة المحركة الذاتية المعاكسة', 'المكثفة', 'الحث المتبادل'], c: 1, ex: 'قانون لنز.' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('d', 'المسافة بين الوشيعتين d', 0, 10, 0.5, 1, 'cm', 1);
      api.toggle('core', 'نواة حديدية مشتركة', true);
      api.slider('f', 'تواتر التيار', 10, 100, 5, 50, 'Hz', 0);
      const ro = ro5(api);
      const g = api.graph('i₁ (A) و ε₂ (V)، الزمن (ms)', [['i₁', 'blue'], ['ε₂', 'cu']], { win: 200, ts: 50 });
      const P = api.P(); let t = 0;
      const L1 = 0.1, L2 = 0.1, Rr = 10, E = 6;
      const kk = () => (P.core ? 0.95 : 0.3) * Math.exp(-P.d / 3);
      const Mm = () => kk() * Math.sqrt(L1 * L2);
      const vis = m => { api.show(['f'], m === 'ac'); };
      return {
        onMode(m) { vis(m); }, reset() { t = 0; g.clear(); }, change() { t = 0; g.clear(); },
        step(dt) { t += dt * 0.05; },
        sample() { const M = Mm(); return { d: P.d, k: kk(), M: M * 1000, e2: M * (E / Rr) / (L1 / Rr) }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), M = Mm(), tauL = L1 / Rr;
          let i1, e2, e1;
          if (m === 'switch') { i1 = E / Rr * (1 - Math.exp(-t / tauL)); const di = E / Rr / tauL * Math.exp(-t / tauL); e2 = -M * di; e1 = -L1 * di; }
          else { const I0 = 0.5, w = TAU * P.f; i1 = I0 * Math.sin(w * t); const di = I0 * w * Math.cos(w * t); e2 = -M * di; e1 = -L1 * di; }
          if (api.t() > 0) g.push(api.t(), [i1, e2]);
          relabel(ro, [['معامل الاقتران k', F(kk(), 3)], ['M', F(M * 1000, 3) + ' mH'], ['ε₂ الآن', F(e2, 3) + ' V'], ['ε₁ الذاتية الآن', F(e1, 3) + ' V'], m === 'switch' ? ['ثابت الزمن L/R', F(tauL * 1000, 3) + ' ms'] : ['سعة ε₂', F(M * 0.5 * TAU * P.f, 3) + ' V']]);
          const cy = H / 2, w = Math.min(130, W * 0.22), gap = 10 + P.d * 14, x1 = W / 2 - gap / 2 - w, x2 = W / 2 + gap / 2;
          if (P.core) D.rect(x1 - 10, cy - 14, 2 * w + gap + 20, 28, null, C.metal);
          [[x1, C.blue, 'الأولى'], [x2, C.cu, 'الثانية']].forEach(([x, col, lab]) => { for (let k = 0; k < 12; k++) { D.ctx.save(); D.ctx.strokeStyle = col; D.ctx.lineWidth = 2.5; D.ctx.beginPath(); D.ctx.ellipse(x + 6 + k * (w - 12) / 11, cy, 5, 38, 0, 0, 7); D.ctx.stroke(); D.ctx.restore(); } D.text(lab, x + w / 2, cy + 58, C.ink, 13); });
          const fl = Math.abs(i1) / (E / Rr); for (let k = -2; k <= 2; k++) { if (!k) continue; D.ctx.save(); D.ctx.globalAlpha = 0.2 + 0.6 * fl * kk(); D.ctx.strokeStyle = C.vio; D.ctx.lineWidth = 1.5; D.ctx.beginPath(); D.ctx.ellipse(W / 2, cy, w + gap / 2 + 20, 12 * Math.abs(k) + 6, 0, 0, 7); D.ctx.stroke(); D.ctx.restore(); }
          const gx = x2 + w / 2, gy = H - 40, gr = 34; D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(gx, gy, gr, Math.PI, 0); D.ctx.closePath(); D.ctx.fillStyle = C.bg; D.ctx.fill(); D.ctx.strokeStyle = C.ink; D.ctx.stroke(); D.ctx.restore();
          const ang = clamp(e2 / 3, -1, 1) * 1.3; D.line(gx, gy, gx + Math.sin(ang) * gr * 0.9, gy - Math.cos(ang) * gr * 0.9, C.red, 2.5);
        }
      };
    }
  });

  /* ===== 28. تأثير دوبلر والرنين الصوتي ===== */
  LAB.add({
    id: 'sound', unit: 6, n: 28, grade: GR, title: 'تأثير دوبلر والرنين الصوتي', short: 'دوبلر والرنين الصوتي', en: 'The Doppler Effect and Acoustic Resonance',
    sub: 'منبع صوتي يتحرك فتتغير النغمة التي يسمعها المراقب، ونواسات بارتون: الاهتزاز القسري والتجاوب.',
    concepts: ['تأثير دوبلر', 'جبهة الموجة', 'حاجز الصوت', 'الاهتزاز القسري', 'التواتر الطبيعي', 'الرنين (التجاوب)'],
    modes: [['doppler', 'تأثير دوبلر'], ['barton', 'الرنين: نواسات بارتون']],
    laws: [['f\' = f · (v + v_o) / (v − v_s)', 'المنبع والمراقب يقتربان (v سرعة الصوت)'], ['f\' = f · (v − v_o) / (v + v_s)', 'يبتعدان'], ['f₀ = (1/2π) √(g/L)', 'التواتر الطبيعي لنواس'], ['السعة عظمى عندما f_قسري = f₀', 'شرط الرنين']],
    cols: [['vs', 'v_s', 'm/s']],
    colsBy: { doppler: [['vs', 'v_s', 'm/s'], ['fa', 'f أمام المنبع', 'Hz'], ['fb', 'f خلف المنبع', 'Hz']], barton: [['Ld', 'طول النواس القائد', 'cm'], ['fd', 'تواتره', 'Hz'], ['Lr', 'طول النواس الأكثر اهتزازًا', 'cm']] },
    fitBy: { doppler: ['vs|x', 'fa|x'], barton: ['Ld|x', 'Lr|x'] },
    exps: [
      { t: 'تأثير دوبلر لمنبع متحرك', mode: 'doppler', set: { vs: 60, f: 500 }, fit: ['vs|x', 'fa|x'], how: ['منبع يصدر صوتًا تواتره f ويتحرك نحو اليمين.', 'جبهات الموجة تتقارب أمام المنبع فيسمع المراقب الأمامي نغمة أعلى، وتتباعد خلفه فتنخفض النغمة.', 'غيّر سرعة المنبع وسجّل التواترين.'] },
      { t: 'حاجز الصوت', mode: 'doppler', set: { vs: 400, f: 500 }, how: ['عندما تتجاوز سرعة المنبع سرعة الصوت تتراكب الجبهات في مخروط (موجة صدمة).', 'هذا سبب الدوي الذي تُحدثه الطائرات الأسرع من الصوت.'] },
      { t: 'نواسات بارتون (الرنين)', mode: 'barton', set: { Ld: 60 }, fit: ['Ld|x', 'Lr|x'], how: ['نواس قائد ثقيل وعدة نواسات خفيفة بأطوال مختلفة معلقة بخيط مشترك.', 'يهتز بأكبر سعة النواس الذي طوله يساوي طول القائد: تواتره الطبيعي يساوي التواتر القسري.', 'غيّر طول القائد وسجّل طول النواس المتجاوب.'] }
    ],
    ec: ['التواتر المسموع أمام المنبع المتحرك أعلى، وخلفه أخفض، ويزداد الفرق بزيادة سرعة المنبع.', 'عندما يتجاوز المنبع سرعة الصوت تتشكل موجة صدمة مخروطية.', 'النواس المتجاوب هو الذي يساوي طوله طول القائد: الرنين يحدث عند تساوي التواتر القسري والطبيعي.'],
    concl: ['حركة المنبع أو المراقب تغيّر التواتر المسموع (دوبلر)، ويُستعمل ذلك في رادارات السرعة وفحص تدفق الدم وقياس سرعة النجوم.', 'الجملة المهتزة قسريًا تهتز بتواتر المؤثر، وتبلغ سعتها حدها الأعظمي عندما يساوي تواترها الطبيعي (الرنين).'],
    qs: [
      { q: 'منبع تواتره 500 Hz يقترب من مراقب ساكن بسرعة 34 m/s (سرعة الصوت 340 m/s). ما التواتر المسموع؟', mode: 'doppler', set: { vs: 34, f: 500 }, a: 500 * 340 / (340 - 34), u: 'Hz', ex: 'f\' = 500 × 340/306 ≈ 556 Hz.' },
      { q: 'ما التواتر الطبيعي لنواس طوله 0.6 m؟', mode: 'barton', set: { Ld: 60 }, a: Math.sqrt(9.8 / 0.6) / TAU, u: 'Hz', ex: 'f₀ = (1/2π)√(g/L) ≈ 0.643 Hz.' }
    ],
    quiz: [
      { q: 'عندما يقترب منبع صوتي من مراقب، يسمع المراقب:', o: ['تواترًا أخفض', 'تواترًا أعلى', 'التواتر نفسه', 'لا صوت'], c: 1, ex: 'تتقارب جبهات الموجة.' },
      { q: 'يحدث الرنين عندما:', o: ['يكون التواتر القسري أكبر بكثير', 'يساوي التواتر القسري التواتر الطبيعي', 'تنعدم السعة', 'يتوقف المؤثر'], c: 1, ex: 'وتكون السعة عظمى.' },
      { q: 'من تطبيقات تأثير دوبلر:', o: ['المحولة', 'رادار قياس سرعة السيارات', 'المصباح', 'البطارية'], c: 1, ex: 'وفحص تدفق الدم بالأمواج فوق الصوتية.' },
      { q: 'في نواسات بارتون يهتز بأكبر سعة النواس:', o: ['الأقصر', 'الأطول', 'الذي يساوي طوله طول القائد', 'الأثقل'], c: 2, ex: 'تواتراهما الطبيعيان متساويان.' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('vs', 'سرعة المنبع v_s', 0, 500, 5, 60, 'm/s', 0);
      api.slider('f', 'تواتر المنبع f', 100, 1000, 10, 500, 'Hz', 0);
      api.slider('Ld', 'طول النواس القائد', 20, 100, 1, 60, 'cm', 0);
      const ro = ro5(api);
      const P = api.P(); let t = 0, fronts = [], sx = 300;
      const v = 340, LEN = [25, 40, 60, 80, 100];
      const vis = m => { api.show(['vs', 'f'], m === 'doppler'); api.show(['Ld'], m === 'barton'); };
      const ampOf = L => { const w0 = Math.sqrt(9.8 / (L / 100)), w = Math.sqrt(9.8 / (P.Ld / 100)), gam = 0.15; return 1 / Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(gam * w, 2)); };
      return {
        onMode(m) { vis(m); }, reset() { t = 0; fronts = []; sx = 300; }, change() { fronts = []; sx = 300; t = 0; },
        step(dt) { t += dt; if (api.mode() === 'doppler') { const s = 0.15; sx += P.vs * s * dt; if (sx > 1300) { sx = 100; fronts = []; } if (!fronts.length || t - fronts[fronts.length - 1].t > 0.25) fronts.push({ x: sx, t }); fronts = fronts.filter(f => (t - f.t) * v * s < 1800); } },
        sample() { if (api.mode() === 'doppler') return { vs: P.vs, fa: P.vs < v ? P.f * v / (v - P.vs) : Infinity, fb: P.f * v / (v + P.vs) }; let best = LEN[0], A = 0; LEN.forEach(L => { const a = ampOf(L); if (a > A) { A = a; best = L; } }); return { Ld: P.Ld, fd: Math.sqrt(9.8 / (P.Ld / 100)) / TAU, Lr: best }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), s = this.sample();
          if (m === 'doppler') {
            relabel(ro, [['f أمام المنبع', P.vs < v ? F(s.fa, 4) + ' Hz' : 'موجة صدمة'], ['f خلف المنبع', F(s.fb, 4) + ' Hz'], ['عدد ماخ v_s/v', F(P.vs / v, 3)], ['سرعة الصوت', '340 m/s'], null]);
            const sc = 0.15, cy = H / 2, X = x => 40 + (x % 1400) * (W - 80) / 1400 * 1;
            const k = (W - 80) / 1400;
            fronts.forEach(f => { const r = (t - f.t) * v * sc * k; D.circle(40 + f.x * k, cy, r, C.blue, null, 1.2); });
            const px = 40 + sx * k; D.circle(px, cy, 9, C.ink, C.cu); D.arrow(px + 12, cy, px + 12 + Math.min(80, P.vs / 4), cy, C.cu, 2.5, '');
            D.text('مراقب', W - 30, cy - 24, C.ink, 12); D.circle(W - 30, cy, 7, null, C.ok); D.circle(20, cy, 7, null, C.ok); D.text('مراقب', 20, cy - 24, C.ink, 12);
            void X;
          } else {
            relabel(ro, [['طول القائد', P.Ld + ' cm'], ['تواتره', F(s.fd, 3) + ' Hz'], ['النواس المتجاوب', s.Lr + ' cm'], null, null]);
            const top = 40, xs = W * 0.15, xe = W * 0.88, wd = Math.sqrt(9.8 / (P.Ld / 100));
            D.line(xs - 20, top, xe + 20, top, C.ink, 2);
            const amax = Math.max(...LEN.map(ampOf)), drive = 0.25 * Math.sin(wd * t * 2);
            const draw1 = (x, L, A, heavy) => { const sc = (H - 100) / 110, th = A * Math.sin(wd * t * 2), bx = x + Math.sin(th) * L * sc, by = top + Math.cos(th) * L * sc; D.line(x, top, bx, by, C.ink, 1.5); D.circle(bx, by, heavy ? 14 : 8, C.ink, heavy ? C.red : C.blue); D.text(L + ' cm', x, H - 16, C.mute, 11); };
            draw1(xs, P.Ld, 0.25, true);
            LEN.forEach((L, i) => draw1(xs + (xe - xs) * (i + 1) / LEN.length, L, 0.32 * ampOf(L) / amax, false));
            void drive;
          }
        }
      };
    }
  });

  /* ===== 29. المرايا والعدسات والأجهزة البصرية ===== */
  LAB.add({
    id: 'optics', unit: 6, n: 29, grade: GR, title: 'المرايا والعدسات والمجهر والتلسكوب', short: 'المرايا والعدسات', en: 'Mirrors, Lenses, the Microscope and the Telescope',
    sub: 'تكوين الأخيلة بالعدسات والمرايا الكروية بالأشعة الرئيسية، ومبدأ المجهر المركب والمقراب الكاسر.',
    concepts: ['العدسة المجمّعة والمفرّقة', 'المرآة المقعرة والمحدبة', 'البعد البؤري', 'الخيال الحقيقي والوهمي', 'التكبير', 'المجهر', 'التلسكوب (المقراب)'],
    modes: [['lens', 'العدسات'], ['mirror', 'المرايا'], ['micro', 'المجهر المركب'], ['tele', 'التلسكوب الكاسر']],
    laws: [['1/f = 1/p + 1/q', 'قانون العدسات والمرايا (q موجب للخيال الحقيقي)'], ['m = − q / p', 'التكبير'], ['M ≈ (L / f_ob) · (25 cm / f_oc)', 'تكبير المجهر'], ['M = f_ob / f_oc', 'تكبير التلسكوب']],
    cols: [['p', 'p', 'cm'], ['q', 'q', 'cm'], ['f', 'f', 'cm'], ['m', 'التكبير', '']],
    fit: ['p|inv', 'q|inv'],
    exps: [
      { t: 'خيال جسم في عدسة مجمّعة', mode: 'lens', set: { f: 10, p: 30 }, fit: ['p|inv', 'q|inv'], how: ['اسحب الجسم أو غيّر بعده p، وراقب الخيال بالأشعة الثلاثة الرئيسية.', 'سجّل p و q عند مواضع مختلفة، وارسم 1/q بدلالة 1/p: الميل −1 والتقاطع 1/f.', 'حين يكون الجسم بين البؤرة والعدسة يصبح الخيال وهميًا مكبرًا (مبدأ العدسة المكبرة).'] },
      { t: 'العدسة المفرّقة والمرآة المحدبة', mode: 'lens', set: { f: -10, p: 30 }, how: ['اجعل البعد البؤري سالبًا: الخيال دائمًا وهمي معتدل مصغر.', 'جرّب المرايا: المقعرة تشبه العدسة المجمّعة، والمحدبة تشبه المفرّقة.'] },
      { t: 'المجهر المركب', mode: 'micro', set: { fo: 1, fe: 2.5, L: 16 }, how: ['الشيئية ذات بعد بؤري صغير تعطي خيالًا حقيقيًا مكبرًا، تكبّره العينية مرة ثانية.', 'التكبير الكلي حاصل ضرب التكبيرين.'] },
      { t: 'التلسكوب الكاسر', mode: 'tele', set: { fob: 100, foc: 2 }, how: ['الشيئية ذات بعد بؤري كبير تجمع ضوء الأجسام البعيدة في بؤرتها.', 'العينية تكبّر هذا الخيال: M = f_ob/f_oc، وطول المقراب f_ob + f_oc.'] }
    ],
    ec: ['1/q يتناسب خطيًا مع 1/p بميل −1، ويعطي التقاطع 1/f؛ والخيال يكون حقيقيًا مقلوبًا إذا كان الجسم أبعد من البؤرة.', 'العدسة المفرّقة والمرآة المحدبة تعطيان دائمًا خيالًا وهميًا معتدلًا مصغرًا.', 'تكبير المجهر يساوي حاصل ضرب تكبير الشيئية والعينية، ويكبر بتصغير البعدين البؤريين.', 'تكبير التلسكوب يساوي نسبة البعدين البؤريين للشيئية والعينية.'],
    concl: ['موضع الخيال وطبيعته تحددهما علاقة 1/f = 1/p + 1/q.', 'الأجهزة البصرية تجمع عدسات لتكبير الأجسام الصغيرة القريبة (المجهر) أو البعيدة (التلسكوب).'],
    qs: [
      { q: 'جسم على بعد 30 cm من عدسة مجمّعة بعدها البؤري 10 cm. احسب بعد الخيال.', mode: 'lens', set: { f: 10, p: 30 }, a: 15, u: 'cm', ex: '1/q = 1/10 − 1/30 = 2/30 فـ q = 15 cm.' },
      { q: 'تلسكوب بعد شيئيته 100 cm وعينيته 2 cm. احسب تكبيره.', mode: 'tele', set: { fob: 100, foc: 2 }, a: 50, u: 'مرة', ex: 'M = 100/2 = 50.' }
    ],
    quiz: [
      { q: 'جسم أبعد من بؤرة عدسة مجمّعة يعطي خيالًا:', o: ['وهميًا معتدلًا', 'حقيقيًا مقلوبًا', 'لا خيال', 'وهميًا مقلوبًا'], c: 1, ex: 'q موجب.' },
      { q: 'العدسة المفرّقة تعطي دائمًا خيالًا:', o: ['حقيقيًا مكبرًا', 'وهميًا معتدلًا مصغرًا', 'حقيقيًا مقلوبًا', 'وهميًا مكبرًا'], c: 1, ex: 'مثل المرآة المحدبة.' },
      { q: 'تكبير التلسكوب الكاسر:', o: ['f_ob × f_oc', 'f_ob / f_oc', 'f_oc / f_ob', 'f_ob + f_oc'], c: 1, ex: 'لذلك تكون شيئيته طويلة البعد البؤري.' },
      { q: 'العدسة المكبرة (اليدوية) تستعمل الجسم:', o: ['أبعد من 2f', 'بين f و 2f', 'بين البؤرة والعدسة', 'في البؤرة تمامًا'], c: 2, ex: 'فتعطي خيالًا وهميًا مكبرًا.' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('f', 'البعد البؤري f (سالب للمفرّقة/المحدبة)', -20, 20, 1, 10, 'cm', 0);
      api.slider('p', 'بعد الجسم p', 2, 60, 0.5, 30, 'cm', 1);
      api.slider('h', 'طول الجسم', 2, 8, 0.5, 4, 'cm', 1);
      api.slider('fo', 'بعد الشيئية البؤري', 0.5, 2, 0.1, 1, 'cm', 1);
      api.slider('fe', 'بعد العينية البؤري', 1, 5, 0.5, 2.5, 'cm', 1);
      api.slider('L', 'طول الأنبوب', 10, 20, 1, 16, 'cm', 0);
      api.slider('fob', 'بعد شيئية التلسكوب', 50, 200, 5, 100, 'cm', 0);
      api.slider('foc', 'بعد عينيته', 1, 10, 0.5, 2, 'cm', 1);
      const ro = ro5(api);
      const P = api.P(); let view = null, drag = false;
      const vis = m => { api.show(['f', 'p', 'h'], m === 'lens' || m === 'mirror'); api.show(['fo', 'fe', 'L'], m === 'micro'); api.show(['fob', 'foc'], m === 'tele'); };
      const img = () => { const f = P.f || 0.01, q = 1 / (1 / f - 1 / P.p); return { q, m: -q / P.p }; };
      return {
        onMode(m) { vis(m); }, change() { },
        down(x) { if (view && Math.abs(x - view.X(-P.p)) < 30) drag = true; }, move(x, y, b) { if (drag && b && view) { const p = clamp(Math.round(-view.iX(x) * 2) / 2, 2, 60); document.querySelector('[data-k="p"]')._set(p); } }, up() { drag = false; },
        sample() { const r = img(); return { p: P.p, q: r.q, f: P.f, m: r.m }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode();
          if (m === 'lens' || m === 'mirror') {
            const r = img(), mir = m === 'mirror', cx = mir ? W * 0.72 : W * 0.5, cy = H / 2, sc = Math.min((mir ? W * 0.68 : W * 0.46) / 62, 9);
            view = { X: x => cx + x * sc, iX: px => (px - cx) / sc }; const X = view.X, Y = y => cy - y * sc;
            D.line(0, cy, W, cy, C.mute, 1);
            if (!mir) { const lh = 80; D.line(cx, cy - lh, cx, cy + lh, C.blue, 3); const conv = P.f > 0; [[-1, cy - lh], [1, cy + lh]].forEach(([s, yy]) => { D.line(cx, yy, cx - 8, yy + (conv ? 10 : -10) * s * -1, C.blue, 2); D.line(cx, yy, cx + 8, yy + (conv ? 10 : -10) * s * -1, C.blue, 2); }); }
            else { const rr = Math.abs(2 * P.f) * sc, s = P.f > 0 ? 1 : -1; D.ctx.save(); D.ctx.strokeStyle = C.blue; D.ctx.lineWidth = 3; D.ctx.beginPath(); D.ctx.arc(cx - s * rr, cy, rr, -0.25 * (P.f > 0 ? 1 : 1), 0.25); if (s < 0) { D.ctx.beginPath(); D.ctx.arc(cx + rr, cy, rr, Math.PI - 0.25, Math.PI + 0.25); } D.ctx.stroke(); D.ctx.restore(); }
            [P.f, -P.f].forEach(ff => { if (mir && ff < 0 && P.f > 0) return; D.circle(X(mir ? -Math.abs(P.f) * Math.sign(P.f) : ff), cy, 3, null, C.ink); }); D.text('F', X(mir ? -P.f : P.f), cy + 14, C.ink, 12, 'center', true);
            const ox = X(-P.p), oy = Y(P.h); D.arrow(ox, cy, ox, oy, C.cu, 3, ''); D.text('الجسم', ox, cy + 16, C.mute, 11);
            const qx = mir ? X(-r.q) : X(r.q), qy = Y(P.h * r.m), real = r.q > 0;
            const ray = (pts, col) => D.poly(pts, col, 1.5);
            if (!mir) {
              // شعاع موازٍ للمحور ثم عبر البؤرة
              const fx = X(P.f); ray([[ox, oy], [cx, oy]], C.ok); const sl = (cy - oy) / (fx - cx); ray([[cx, oy], [W, oy + sl * (W - cx)]], C.ok); if (!real) D.line(cx, oy, qx, qy, C.ok, 1, [4, 4]);
              // شعاع عبر المركز
              const s2 = (cy - oy) / (cx - ox); ray([[ox, oy], [W, oy + s2 * (W - ox)]], C.vio); if (!real) D.line(ox, oy, qx, qy, C.vio, 1, [4, 4]);
            } else {
              const fx = X(-P.f); ray([[ox, oy], [cx, oy]], C.ok); const sl = (oy - cy) / (cx - fx); ray([[cx, oy], [0, oy - sl * cx]], C.ok); if (!real) D.line(cx, oy, qx, qy, C.ok, 1, [4, 4]);
              const s2 = (cy - oy) / (cx - ox); ray([[ox, oy], [cx, oy + s2 * (cx - ox)]], C.vio); ray([[cx, oy + s2 * (cx - ox)], [0, oy + s2 * (cx - ox) + s2 * cx]], C.vio);
            }
            if (isFinite(r.q) && Math.abs(r.q) < 400) { if (real) D.arrow(qx, cy, qx, qy, C.red, 3, ''); else D.line(qx, cy, qx, qy, C.red, 2.5, [5, 4]); D.text('الخيال', qx, cy + (r.m > 0 ? 16 : -16) * -1 + (r.m < 0 ? -30 : 16), C.red, 11); }
            relabel(ro, [['بعد الخيال q', Math.abs(r.q) > 1e4 ? '∞ (الجسم في البؤرة)' : F(r.q, 4) + ' cm'], ['التكبير m', F(r.m, 3)], ['طبيعة الخيال', r.q > 0 ? 'حقيقي مقلوب' : 'وهمي معتدل'], ['الحجم', Math.abs(r.m) > 1 ? 'مكبر' : 'مصغر'], null]);
            D.text('اسحب الجسم', 12, H - 14, C.mute, 12, 'left');
          } else if (m === 'micro') {
            const mo = P.L / P.fo, me = 25 / P.fe; relabel(ro, [['تكبير الشيئية', F(mo, 3)], ['تكبير العينية', F(me, 3)], ['التكبير الكلي', F(mo * me, 4)], null, null]);
            const cx = W / 2, cy = H / 2, x1 = W * 0.25, x2 = W * 0.7;
            D.line(0, cy, W, cy, C.mute, 1); D.line(x1, cy - 50, x1, cy + 50, C.blue, 3); D.line(x2, cy - 70, x2, cy + 70, C.blue, 3);
            D.text('الشيئية', x1, cy + 66, C.ink, 12); D.text('العينية', x2, cy + 86, C.ink, 12);
            D.arrow(x1 - 30, cy, x1 - 30, cy - 14, C.cu, 2.5, ''); D.arrow(x1 + (x2 - x1) * 0.8, cy, x1 + (x2 - x1) * 0.8, cy + 50, C.red, 2.5, '');
            D.line(x1 - 30, cy - 14, x1, cy - 14, C.ok, 1.2); D.line(x1, cy - 14, x1 + (x2 - x1) * 0.8, cy + 50, C.ok, 1.2); D.line(x1 - 30, cy - 14, x1 + (x2 - x1) * 0.8, cy + 50, C.vio, 1.2);
            D.tag('×' + F(mo * me, 4), cx, 24, C.ink, 14); void cx;
          } else {
            const M = P.fob / P.foc; relabel(ro, [['التكبير M', F(M, 4)], ['طول التلسكوب', F(P.fob + P.foc, 4) + ' cm'], null, null, null]);
            const cy = H / 2, s = (W * 0.8) / (P.fob + P.foc), x1 = W * 0.1, x2 = x1 + P.fob * s + P.foc * s, fx = x1 + P.fob * s;
            D.line(0, cy, W, cy, C.mute, 1); D.line(x1, cy - 70, x1, cy + 70, C.blue, 3); D.line(x2, cy - 40, x2, cy + 40, C.blue, 3);
            [-40, 0, 40].forEach(yy => { D.line(0, cy + yy - 20, x1, cy + yy, C.ok, 1.2); D.line(x1, cy + yy, fx, cy + 20 * (1), C.ok, 1.2); D.line(fx, cy + 20, x2, cy + 20 + (x2 - fx) * (20 - yy) / (fx - x1) * 0, C.ok, 1.2); });
            D.circle(fx, cy, 3, null, C.ink); D.text('البؤرة المشتركة', fx, cy - 16, C.mute, 11); D.tag('×' + F(M, 4), W / 2, 24, C.ink, 14);
          }
        }
      };
    }
  });

  /* ===== 30. التداخل والحيود الضوئي ===== */
  const wl2rgb = (l, a) => { let r = 0, g = 0, b = 0; if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else r = 1; return 'rgba(' + Math.round(255 * r) + ',' + Math.round(255 * g) + ',' + Math.round(255 * b) + ',' + (a === undefined ? 1 : a) + ')'; };
  LAB.add({
    id: 'waveoptics', unit: 6, n: 30, grade: GR, title: 'التداخل والحيود الضوئي', short: 'التداخل والحيود', en: 'Interference and Diffraction of Light',
    sub: 'تجربة يونغ ذات الشقين، وحيود الضوء من شق مفرد.',
    concepts: ['الطبيعة الموجية للضوء', 'التداخل البنّاء والهدّام', 'فرق المسير', 'الهدب', 'الحيود', 'الترابط'],
    modes: [['young', 'تجربة يونغ (شقان)'], ['single', 'حيود شق مفرد']],
    laws: [['Δy = λ D / d', 'البعد بين هدبين مضيئين متتاليين (يونغ)'], ['d sin θ = m λ', 'الهدب المضيئة'], ['a sin θ = m λ  (m ≠ 0)', 'الهدب المظلمة في حيود شق مفرد'], ['عرض الهدب المركزي = 2 λ D / a', '']],
    cols: [['d', 'd', 'mm'], ['D', 'D', 'm'], ['lam', 'λ', 'nm'], ['dy', 'Δy', 'mm']],
    colsBy: { young: [['d', 'd', 'mm'], ['D', 'D', 'm'], ['lam', 'λ', 'nm'], ['dy', 'Δy', 'mm']], single: [['a', 'a', 'mm'], ['D', 'D', 'm'], ['lam', 'λ', 'nm'], ['w', 'عرض الهدب المركزي', 'mm']] },
    fitBy: { young: ['d|inv', 'dy|x'], single: ['a|inv', 'w|x'] },
    exps: [
      { t: 'تجربة يونغ ذات الشقين', mode: 'young', set: { d: 0.25, D: 1, lam: 633 }, fit: ['d|inv', 'dy|x'], how: ['ضوء أحادي اللون يمر عبر شقين متقاربين، فتظهر على الشاشة هدب مضيئة ومظلمة متناوبة.', 'غيّر البعد بين الشقين d وسجّل البعد بين الهدب Δy.', 'ارسم Δy بدلالة 1/d: الميل λD، ومنه نحسب طول الموجة.'] },
      { t: 'أثر طول الموجة', mode: 'young', set: { d: 0.25, D: 1, lam: 450 }, fit: ['lam|x', 'dy|x'], how: ['بدّل لون الضوء: الأحمر يعطي هدبًا أعرض من الأزرق لأن طول موجته أكبر.'] },
      { t: 'حيود شق مفرد', mode: 'single', set: { a: 0.1, D: 1, lam: 633 }, fit: ['a|inv', 'w|x'], how: ['ضيّق الشق: يتسع الهدب المركزي المضيء (يزداد الحيود).', 'سجّل عرض الهدب المركزي عند عروض مختلفة للشق.'] }
    ],
    ec: ['البعد بين الهدب يتناسب عكسًا مع البعد بين الشقين، والميل λD.', 'البعد بين الهدب يتناسب طردًا مع طول الموجة: هدب الأحمر أعرض.', 'كلما ضاق الشق اتسع الهدب المركزي: الحيود يظهر بوضوح حين يقارب عرض الشق طول الموجة.'],
    concl: ['التداخل والحيود دليلان على الطبيعة الموجية للضوء.', 'تتشكل الهدب المضيئة حيث فرق المسير مضاعف صحيح لطول الموجة، والمظلمة حيث يساوي عددًا فرديًا من أنصاف الطول.', 'تُستعمل هذه الظواهر لقياس أطوال الموجات الضوئية وأبعاد صغيرة جدًا.'],
    qs: [
      { q: 'في تجربة يونغ: d = 0.25 mm و D = 1 m و λ = 633 nm. احسب البعد بين هدبين متتاليين بالميليمتر.', mode: 'young', set: { d: 0.25, D: 1, lam: 633 }, a: 633e-9 * 1 / 0.25e-3 * 1000, u: 'mm', ex: 'Δy = λD/d = 633×10⁻⁹/(0.25×10⁻³) ≈ 2.53 mm.' },
      { q: 'شق عرضه 0.1 mm يضاء بضوء 633 nm والشاشة على بعد 1 m. احسب عرض الهدب المركزي بالميليمتر.', mode: 'single', set: { a: 0.1, D: 1, lam: 633 }, a: 2 * 633e-9 / 0.1e-3 * 1000, u: 'mm', ex: '2λD/a ≈ 12.7 mm.' }
    ],
    quiz: [
      { q: 'التداخل الضوئي دليل على أن الضوء:', o: ['جسيمات فقط', 'ذو طبيعة موجية', 'لا ينتشر في الخلاء', 'سرعته لا نهائية'], c: 1, ex: 'التراكب سمة الأمواج.' },
      { q: 'تقريب الشقين (تصغير d) في تجربة يونغ يجعل الهدب:', o: ['أقرب بعضها إلى بعض', 'أبعد بعضها عن بعض', 'تختفي', 'لا تتغير'], c: 1, ex: 'Δy ∝ 1/d.' },
      { q: 'هدب مضيء يتشكل حيث فرق المسير:', o: ['λ/2', 'مضاعف صحيح لـ λ', '3λ/2', 'صفر فقط'], c: 1, ex: 'تداخل بنّاء.' },
      { q: 'تضييق الشق المفرد يجعل الهدب المركزي:', o: ['أضيق', 'أعرض', 'لا يتغير', 'يختفي'], c: 1, ex: 'عرضه 2λD/a.' }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('lam', 'طول موجة الضوء', [[450, 'أزرق 450 nm'], [532, 'أخضر 532 nm'], [589, 'أصفر 589 nm'], [633, 'أحمر 633 nm']], 633);
      api.slider('d', 'البعد بين الشقين d', 0.1, 1, 0.05, 0.25, 'mm', 2);
      api.slider('a', 'عرض الشق a', 0.02, 0.3, 0.01, 0.1, 'mm', 2);
      api.slider('D', 'بعد الشاشة D', 0.5, 3, 0.1, 1, 'm', 1);
      const ro = ro5(api);
      const gi = api.graph('الشدة الضوئية على الشاشة بدلالة الموضع (mm)', [['I', 'blue']], { ymin: 0, ymax: 1.05, xl: 'y (mm)' });
      const P = api.P(); let t = 0;
      const vis = m => { api.show(['d'], m === 'young'); api.show(['a'], m === 'single'); curve(); };
      const I = y => { const lam = P.lam * 1e-9, Y = y * 1e-3, th = Y / P.D, aa = (P.a || 0.05) * 1e-3; const be = Math.PI * (api.mode() === 'young' ? 0.04e-3 : aa) * th / lam, env = be === 0 ? 1 : Math.pow(Math.sin(be) / be, 2); if (api.mode() === 'single') return env; const de = Math.PI * P.d * 1e-3 * th / lam; return env * Math.pow(Math.cos(de), 2); };
      function curve() { const pts = []; const R = api.mode() === 'young' ? 15 : 40; for (let y = -R; y <= R; y += R / 300) pts.push([y, I(y)]); gi.set(0, pts); gi.opt.xmin = -R; gi.opt.xmax = R; }
      return {
        onMode(m) { vis(m); }, reset() { t = 0; curve(); }, change() { curve(); },
        step(dt) { t += dt; },
        sample() { const lam = P.lam * 1e-9; return api.mode() === 'young' ? { d: P.d, D: P.D, lam: P.lam, dy: lam * P.D / (P.d * 1e-3) * 1000 } : { a: P.a, D: P.D, lam: P.lam, w: 2 * lam * P.D / (P.a * 1e-3) * 1000 }; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), s = this.sample(), col = wl2rgb(P.lam);
          relabel(ro, m === 'young' ? [['البعد بين الهدب Δy', F(s.dy, 4) + ' mm'], ['طول الموجة', P.lam + ' nm'], null, null, null] : [['عرض الهدب المركزي', F(s.w, 4) + ' mm'], ['أول هدب مظلم على بعد', F(s.w / 2, 4) + ' mm'], null, null, null]);
          const sx = W * 0.3, scX = W * 0.85, cy = H / 2;
          // جبهات من الشقين
          const k = 20, ph = (t * 30) % k;
          const sl = m === 'young' ? [cy - 18, cy + 18] : [cy];
          D.line(sx, 10, sx, H - 10, C.ink, 4); sl.forEach(y => D.line(sx, y - 4, sx, y + 4, C.bg, 6));
          for (let r = ph; r < W * 0.4; r += k) { D.line(sx - 120 + (r % (k * 6)), 20, sx - 120 + (r % (k * 6)), H - 20, wl2rgb(P.lam, 0.0)); sl.forEach(y => { D.ctx.save(); D.ctx.beginPath(); D.ctx.arc(sx, y, r, -1.2, 1.2); D.ctx.strokeStyle = wl2rgb(P.lam, 0.35 * (1 - r / (W * 0.4))); D.ctx.lineWidth = 1.5; D.ctx.stroke(); D.ctx.restore(); }); }
          for (let x = 20; x < sx - 10; x += k) D.line(x + ph % k, 30, x + ph % k, H - 30, wl2rgb(P.lam, 0.3), 1.5);
          // الشاشة
          const R = m === 'young' ? 15 : 40, sy = (H - 40) / (2 * R);
          for (let y = 20; y < H - 20; y++) { const v = I((y - cy) / sy); D.line(scX, y, scX + 40, y, wl2rgb(P.lam, v), 1.2); }
          D.rect(scX, 20, 40, H - 40, C.line, null, 1); D.text('الشاشة', scX + 20, H - 8, C.mute, 11);
          D.text(m === 'young' ? 'شقان' : 'شق', sx, H - 2, C.mute, 11); void col;
        }
      };
    }
  });
})();
