/* الوحدة الأولى: الحركة والتحريك */
(function () {
  'use strict';
  const TAU = 2 * Math.PI, g0 = 9.8, deg = Math.PI / 180;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ===== 1. الحركة التوافقية البسيطة: النواس المرن ===== */
  LAB.add({
    id: 'shm', unit: 1, n: 1, title: 'الحركة التوافقية البسيطة', short: 'الحركة التوافقية البسيطة',
    sub: 'نواس مرن أفقي: جسم كتلته m مربوط بنابض صلابته k على مستوٍ أفقي أملس، يُزاح ثم يُترك.',
    concepts: ['الحركة الاهتزازية', 'الحركة الدائرية المنتظمة', 'النواس المرن', 'قوة الإرجاع', 'المطال والسعة', 'الدور والتواتر', 'النبض الخاص', 'الطور والطور الابتدائي', 'الطاقة الحركية والكامنة والميكانيكية', 'توابع المطال والسرعة والتسارع'],
    modes: [['spring', 'النواس المرن'], ['circle', 'الحركة الدائرية والإسقاط']],
    laws: [['x = Xmax cos(ω₀t + φ)', 'تابع المطال'], ['v = −ω₀ Xmax sin(ω₀t + φ)', 'تابع السرعة'], ['a = −ω₀² x', 'تابع التسارع'], ['ω₀ = √(k/m) ,  T₀ = 2π √(m/k) ,  f₀ = 1/T₀', 'النبض الخاص والدور الخاص والتواتر'], ['F = −k x', 'قوة الإرجاع'], ['E = ½ k Xmax² = ½ m v² + ½ k x²', 'الطاقة الميكانيكية ثابتة']],
    cols: [['m', 'm', 'kg'], ['k', 'k', 'N/m'], ['X', 'Xmax', 'm'], ['T', 'T₀', 's'], ['x', 'x', 'm'], ['Ek', 'Ek', 'J'], ['Ep', 'Ep', 'J']],
    fit: ['m|x', 'T|x2'],
    exps: [
      { t: 'تعليق كتلة بنابض وقياس الدور', mode: 'spring', set: { m: 0.2, k: 20, X: 0.08 }, how: ['راقب الجسم يهتز حول موضع توازنه O.', 'اقرأ الدور الخاص T₀ من لوحة القراءات، وتحقق منه بعدّ عشر هزات بالزمن الظاهر على المخطط.', 'سجّل قياسًا، ثم غيّر السعة Xmax وسجّل مجددًا: هل يتغير الدور؟'] },
      { t: 'تغيير كتلة الجسم وملاحظة تغير الدور', mode: 'spring', set: { k: 20, X: 0.08, m: 0.1 }, fit: ['m|x', 'T|x2'], how: ['ثبّت k = 20 N/m.', 'غيّر m من 0.1 إلى 1 kg بخطوات، وسجّل قياسًا عند كل كتلة.', 'ارسم T₀² بدلالة m: الخط مستقيم يمر من المبدأ، وميله 4π²/k. احسب منه k وقارنه بالقيمة المضبوطة.'] },
      { t: 'تغيير صلابة النابض', mode: 'spring', set: { m: 0.5, X: 0.08, k: 10 }, fit: ['k|inv', 'T|x2'], how: ['ثبّت m = 0.5 kg.', 'غيّر k وسجّل قياسًا عند كل قيمة.', 'ارسم T₀² بدلالة 1/k: الميل يساوي 4π²m.'] },
      { t: 'تسجيل حركة النواس المرن', mode: 'spring', set: { m: 0.3, k: 30, X: 0.1, phi: 0 }, how: ['راقب مخطط المطال x(t): منحنٍ جيبي سعته Xmax.', 'لاحظ أن السرعة تنعدم عند المطال الأعظمي وتكون عظمى عند المرور بموضع التوازن.', 'لاحظ أن التسارع يعاكس المطال دائمًا: a = −ω₀²x.', 'غيّر الطور الابتدائي φ وراقب انزياح المنحني.'] },
      { t: 'قياس الطاقة عند مواضع مختلفة', mode: 'spring', set: { m: 0.4, k: 40, X: 0.1 }, fit: ['x|x2', 'Ep|x'], how: ['أوقف الحركة مؤقتًا (⏸) عند مواضع مختلفة وسجّل قياسًا كل مرة.', 'لاحظ أن Ek + Ep ثابت ويساوي ½kXmax².', 'ارسم Ep بدلالة x²: الميل يساوي k/2.'] },
      { t: 'تمثيل الحركة التوافقية بيانيًا (الإسقاط)', mode: 'circle', set: { m: 0.2, k: 20, X: 0.1 }, how: ['نقطة تدور بانتظام على دائرة نصف قطرها Xmax بسرعة زاوية ω₀.', 'مسقطها على المحور الأفقي يتحرك حركة توافقية بسيطة مطابقة لحركة الجسم.', 'الزاوية (ω₀t + φ) هي طور الحركة.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('m', 'الكتلة m', 0.05, 1, 0.05, 0.2, 'kg', 2);
      api.slider('k', 'صلابة النابض k', 5, 100, 1, 20, 'N/m', 0);
      api.slider('X', 'السعة Xmax', 0.02, 0.15, 0.01, 0.08, 'm', 2);
      api.select('phi', 'الطور الابتدائي φ', [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [3 * Math.PI / 2, '3π/2']], 0);
      api.toggle('vec', 'أظهر أشعة القوة والسرعة', true);
      const ro = api.readouts([['w', 'النبض الخاص ω₀', 'rad/s'], ['T', 'الدور الخاص T₀', 's'], ['f', 'التواتر f₀', 'Hz'], ['x', 'المطال x', 'm'], ['v', 'السرعة v', 'm/s'], ['a', 'التسارع a', 'm/s²'], ['E', 'الطاقة الميكانيكية E', 'J']]);
      const gx = api.graph('المطال', [['x (m)', 'blue']], { win: 6 });
      const gv = api.graph('السرعة والتسارع', [['v (m/s)', 'ok'], ['a (m/s²) ÷ 10', 'cu']], { win: 6 });
      const ge = api.graph('الطاقة', [['Ek', 'ok'], ['Ep', 'blue'], ['E', 'ink']], { win: 6 });
      let t = 0, s = {};
      const P = api.P();
      function state() {
        const w = Math.sqrt(P.k / P.m), ph = w * t + P.phi;
        s = { w, ph, x: P.X * Math.cos(ph), v: -w * P.X * Math.sin(ph), a: -w * w * P.X * Math.cos(ph) };
        s.Ek = 0.5 * P.m * s.v * s.v; s.Ep = 0.5 * P.k * s.x * s.x; s.E = 0.5 * P.k * P.X * P.X;
      }
      state();
      return {
        reset() { t = 0; state(); },
        change() { t = 0; state(); },
        step(dt) { t += dt; state(); },
        sample() { return { m: P.m, k: P.k, X: P.X, T: TAU / s.w, x: s.x, Ek: s.Ek, Ep: s.Ep }; },
        draw(D, W, H) {
          const C = api.C(); state();
          ro.set('w', s.w); ro.set('T', TAU / s.w); ro.set('f', s.w / TAU); ro.set('x', s.x); ro.set('v', s.v); ro.set('a', s.a); ro.set('E', s.E);
          if (api.t() > 0) { gx.push(api.t(), [s.x]); gv.push(api.t(), [s.v, s.a / 10]); ge.push(api.t(), [s.Ek, s.Ep, s.E]); }
          const circ = api.mode() === 'circle';
          const sc = Math.min(W * 0.3 / 0.15, (circ ? H * 0.2 : H * 0.45) / 0.15), ox = W * 0.55, ty = circ ? H * 0.78 : H * 0.62, wall = ox - 0.3 * sc;
          // الطاولة والجدار
          D.rect(wall - 18, ty - 90, 18, 90, null, C.panel); D.line(wall, ty - 90, wall, ty, C.ink, 2);
          D.ground(wall - 18, ty, W * 0.85 - wall + 18);
          // محور x
          D.line(ox - 0.16 * sc, ty + 26, ox + 0.17 * sc, ty + 26, C.mute, 1);
          for (let q = -0.15; q <= 0.151; q += 0.05) { D.line(ox + q * sc, ty + 22, ox + q * sc, ty + 30, C.mute, 1); D.text(LAB.fmt(q, 2), ox + q * sc, ty + 42, C.mute, 11); }
          D.text('O', ox, ty + 58, C.ink, 13, 'center', true);
          D.line(ox - P.X * sc, ty - 70, ox - P.X * sc, ty + 18, C.mute, 1, [4, 4]); D.line(ox + P.X * sc, ty - 70, ox + P.X * sc, ty + 18, C.mute, 1, [4, 4]);
          const bx = ox + s.x * sc, bw = 30 + Math.cbrt(P.m) * 34;
          D.spring(wall, ty - bw / 2, bx - bw / 2, ty - bw / 2, 10 + Math.round(P.k / 12), 9, C.metal);
          D.rect(bx - bw / 2, ty - bw, bw, bw, C.ink, C.blue, 1.5, 4);
          D.text('m', bx, ty - bw / 2, '#fff', 15, 'center', true);
          if (P.vec) {
            const F = -P.k * s.x; D.arrow(bx, ty - bw - 14, bx + F * 22, ty - bw - 14, C.cu, 2.5, Math.abs(F) > 0.4 ? 'F' : '');
            D.arrow(bx, ty - bw - 34, bx + s.v * 90, ty - bw - 34, C.ok, 2.5, Math.abs(s.v) > 0.05 ? 'v' : '');
          }
          if (circ) {
            const R = P.X * sc, cy = Math.max(R + 34, ty - bw - R - 40), px = ox + R * Math.cos(s.ph), py = cy - R * Math.sin(s.ph) * -1;
            D.circle(ox, cy, R, C.mute, null, 1.5); D.line(ox - R - 20, cy, ox + R + 20, cy, C.mute, 1);
            const qy = cy + R * Math.sin(s.ph);
            D.line(ox, cy, ox + R * Math.cos(s.ph), qy, C.ink, 1.5);
            D.circle(ox + R * Math.cos(s.ph), qy, 7, C.ink, C.cu);
            D.line(ox + R * Math.cos(s.ph), qy, bx, ty - bw, C.cu, 1, [4, 4]);
            D.circle(ox + R * Math.cos(s.ph), cy, 4, null, C.blue);
            D.tag('الطور ω₀t+φ = ' + LAB.fmt(((s.ph % TAU) + TAU) % TAU, 2) + ' rad', ox, cy - R - 24, C.ink, 13);
            void px; void py;
          }
        }
      };
    }
  });

  /* ===== 2. نواس الفتل ===== */
  const MAT = { steel: [8e10, 'فولاذ'], copper: [4.4e10, 'نحاس'], brass: [3.6e10, 'نحاس أصفر'], alu: [2.6e10, 'ألمنيوم'] };
  LAB.add({
    id: 'torsion', unit: 1, n: 2, title: 'الاهتزازات الجيبية الدورانية: نواس الفتل غير المتخامد', short: 'نواس الفتل',
    sub: 'قرص (أو ساق تحمل كتلتين) معلّق بسلك معدني شاقولي، يُفتل بزاوية θmax ثم يُترك.',
    concepts: ['الحركة الدورانية الاهتزازية', 'عزم الفتل', 'ثابت الفتل', 'عزم العطالة', 'الدور الخاص لنواس الفتل', 'الطاقة في الحركة الدورانية'],
    laws: [['θ = θmax cos(ω₀t + φ)', 'تابع المطال الزاوي'], ['Γ = −κ θ', 'عزم الفتل (المزدوجة المُرجعة)'], ['κ = π G r⁴ / (2L)', 'ثابت فتل السلك'], ['T₀ = 2π √(I/κ)', 'الدور الخاص'], ['I = ½ M R²', 'عزم عطالة القرص'], ['I = I₀ + 2 m d²', 'عزم عطالة الساق مع الكتلتين'], ['E = ½ I θ\'² + ½ κ θ² = ½ κ θmax²', 'الطاقة الميكانيكية']],
    cols: [['I', 'I', 'kg·m²'], ['kap', 'κ', 'N·m/rad'], ['L', 'L', 'm'], ['d', 'd', 'mm'], ['T', 'T₀', 's']],
    fit: ['I|x', 'T|x2'],
    exps: [
      { t: 'تعليق قرص بسلك معدني ولفّه ثم تركه', set: { body: 'disk', M: 1, R: 0.1, L: 0.5, d: 0.8, mat: 'steel', th: 30 }, how: ['القرص معلق بسلك فولاذي، فُتل بزاوية 30° ثم تُرك.', 'راقب المطال الزاوي θ(t): حركة جيبية دورانية.', 'لاحظ تحول الطاقة بين حركية دورانية وكامنة فتلية.'] },
      { t: 'قياس زمن الاهتزاز', set: { body: 'disk', M: 1, R: 0.1, L: 0.5, d: 0.8, mat: 'steel', th: 20 }, how: ['عُدّ عشر هزات كاملة على مخطط θ(t)، واقسم الزمن على 10.', 'قارن النتيجة بالدور الخاص T₀ في لوحة القراءات.', 'غيّر θmax: الدور لا يتعلق بالسعة.'] },
      { t: 'تغيير عزم العطالة', set: { body: 'rod', m: 0.2, dd: 0.04, L: 0.5, d: 0.8, mat: 'steel' }, fit: ['I|x', 'T|x2'], how: ['اختر الساق ذات الكتلتين، وحرّك الكتلتين بتغيير بعدهما d عن المحور.', 'سجّل قياسًا عند كل بعد.', 'ارسم T₀² بدلالة I: مستقيم ميله 4π²/κ.'] },
      { t: 'تغيير طول السلك', set: { body: 'disk', M: 1, R: 0.1, d: 0.8, mat: 'steel', L: 0.2 }, fit: ['L|x', 'T|x2'], how: ['ثبّت القرص والسلك، وغيّر طول السلك L.', 'سجّل قياسًا عند كل طول.', 'κ يتناسب عكسًا مع L، فيتناسب T₀² طردًا مع L.'] },
      { t: 'مقارنة الدور عند استخدام أسلاك مختلفة', set: { body: 'disk', M: 1, R: 0.1, L: 0.5, d: 0.8 }, fit: ['kap|inv', 'T|x2'], how: ['بدّل مادة السلك (فولاذ، نحاس، نحاس أصفر، ألمنيوم) وقطره.', 'سجّل قياسًا لكل سلك.', 'السلك الأقسى (κ أكبر) يعطي دورًا أقصر. ارسم T₀² بدلالة 1/κ.'] }
    ],
    setup(api) {
      api.head('السلك');
      api.select('mat', 'مادة السلك', Object.keys(MAT).map(k => [k, MAT[k][1] + ' (G = ' + MAT[k][0] / 1e9 + ' GPa)']), 'steel');
      api.slider('d', 'قطر السلك', 0.4, 1.4, 0.1, 0.8, 'mm', 1);
      api.slider('L', 'طول السلك L', 0.2, 1, 0.05, 0.5, 'm', 2);
      api.head('الجسم المعلّق');
      api.select('body', 'الجسم', [['disk', 'قرص متجانس'], ['rod', 'ساق تحمل كتلتين متماثلتين']], 'disk');
      api.slider('M', 'كتلة القرص M', 0.2, 2, 0.1, 1, 'kg', 1);
      api.slider('R', 'نصف قطر القرص R', 0.05, 0.15, 0.01, 0.1, 'm', 2);
      api.slider('m', 'كتلة كل ثقل m', 0.05, 0.5, 0.05, 0.2, 'kg', 2);
      api.slider('dd', 'بعد الثقل عن المحور d', 0.02, 0.2, 0.01, 0.1, 'm', 2);
      api.slider('th', 'زاوية الفتل θmax', 5, 90, 5, 30, '°', 0);
      const ro = api.readouts([['kap', 'ثابت الفتل κ', 'N·m/rad'], ['I', 'عزم العطالة I', 'kg·m²'], ['T', 'الدور الخاص T₀', 's'], ['th', 'المطال الزاوي θ', '°', 1], ['G', 'عزم الفتل Γ', 'N·m'], ['E', 'الطاقة E', 'J']]);
      const gth = api.graph('المطال الزاوي θ (°)', [['θ', 'blue']], { win: 20 });
      const ge = api.graph('الطاقة (J)', [['Ek', 'ok'], ['Ep', 'blue']], { win: 20 });
      const P = api.P(); let t = 0;
      const I0 = 0.002; // عزم عطالة الساق وحدها
      const kap = () => Math.PI * MAT[P.mat][0] * Math.pow(P.d * 5e-4, 4) / (2 * P.L);
      const Iner = () => P.body === 'disk' ? 0.5 * P.M * P.R * P.R : I0 + 2 * P.m * P.dd * P.dd;
      const vis = () => { api.show(['M', 'R'], P.body === 'disk'); api.show(['m', 'dd'], P.body === 'rod'); };
      vis();
      return {
        reset() { t = 0; }, change(k) { t = 0; if (k === 'body') vis(); },
        step(dt) { t += dt; },
        sample() { const K = kap(), I = Iner(); return { I, kap: K, L: P.L, d: P.d, T: TAU * Math.sqrt(I / K) }; },
        draw(D, W, H) {
          const C = api.C(), K = kap(), I = Iner(), w = Math.sqrt(K / I), th = P.th * deg * Math.cos(w * t), om = -P.th * deg * w * Math.sin(w * t);
          ro.set('kap', K); ro.set('I', I); ro.set('T', TAU / w); ro.set('th', th / deg); ro.set('G', -K * th); ro.set('E', 0.5 * K * Math.pow(P.th * deg, 2));
          if (api.t() > 0) { gth.push(api.t(), [th / deg]); ge.push(api.t(), [0.5 * I * om * om, 0.5 * K * th * th]); }
          const cx = W * 0.42, top = 30, wl = 60 + P.L * Math.min(H * 0.42, 300), cy = top + wl;
          D.rect(cx - 90, top - 14, 180, 14, null, C.panel); D.hatch(cx - 90, top, 180);
          D.line(cx, top, cx, cy, C.metal, 1 + P.d * 1.6);
          D.tag('L = ' + P.L + ' m', cx + 46, top + wl / 2, C.mute, 12);
          const sc = Math.min(W, H) / 380;
          if (P.body === 'disk') {
            const R = P.R * 900 * sc, ry = R * 0.32;
            D.ctx.save(); D.ctx.beginPath(); D.ctx.ellipse(cx, cy + 10, R, ry, 0, 0, 7); D.ctx.fillStyle = C.metal; D.ctx.fill(); D.ctx.restore();
            D.ctx.save(); D.ctx.beginPath(); D.ctx.ellipse(cx, cy, R, ry, 0, 0, 7); D.ctx.fillStyle = C.blue; D.ctx.fill(); D.ctx.strokeStyle = C.ink; D.ctx.stroke(); D.ctx.restore();
            D.line(cx, cy, cx + R * Math.sin(th), cy + ry * Math.cos(th), C.cu, 3);
            D.line(cx, cy, cx, cy + ry, '#fff', 1, [3, 3]);
          } else {
            const Lr = 0.22 * 900 * sc, dx = P.dd * 900 * sc;
            const p = s => [cx + s * Math.cos(th), cy + s * 0.32 * Math.sin(th)];
            const a = p(-Lr), b = p(Lr); D.line(a[0], a[1], b[0], b[1], C.ink, 5);
            [-dx, dx].forEach(s => { const q = p(s); D.circle(q[0], q[1], 8 + P.m * 22, C.ink, C.cu); });
          }
          // منظر علوي للزاوية
          const vx = W * 0.82, vy = H * 0.3, vr = Math.min(70, W * 0.12);
          D.circle(vx, vy, vr, C.line, C.panel); D.line(vx, vy, vx, vy - vr, C.mute, 1, [4, 4]);
          D.line(vx, vy, vx + vr * Math.sin(th), vy - vr * Math.cos(th), C.cu, 3);
          D.ctx.save(); D.ctx.strokeStyle = C.cu; D.ctx.lineWidth = 1.5; D.ctx.beginPath(); D.ctx.arc(vx, vy, vr * 0.45, -Math.PI / 2, -Math.PI / 2 + th, th < 0); D.ctx.stroke(); D.ctx.restore();
          D.text('منظر علوي', vx, vy + vr + 18, C.mute, 12);
          D.tag('θ = ' + LAB.fmt(th / deg, 1) + '°', vx, vy - vr - 18, C.cu, 13);
        }
      };
    }
  });

  /* ===== 3. النواس الثقلي غير المتخامد ===== */
  LAB.add({
    id: 'pendulum', unit: 1, n: 3, title: 'الاهتزازات غير التوافقية: النواس الثقلي غير المتخامد', short: 'النواس الثقلي',
    sub: 'نواس بسيط (ثقل نقطي بخيط) أو نواس ثقلي (ساق صلبة)، يُزاح بزاوية θmax ثم يُترك. الحركة توافقية فقط عند السعات الصغيرة.',
    concepts: ['النواس الثقلي', 'عزم الثقل', 'الحركة الاهتزازية الدورانية', 'الدور الخاص', 'الطاقة الميكانيكية', 'شروط الحركة التوافقية التقريبية'],
    laws: [['I θ\'\' = − m g d sin θ', 'معادلة الحركة (غير خطية)'], ['sin θ ≈ θ  عندما θmax < 0.24 rad (≈ 14°)', 'شرط الحركة التوافقية'], ['T₀ = 2π √(I / (m g d))', 'الدور الخاص للنواس الثقلي'], ['T₀ = 2π √(L/g)', 'النواس البسيط'], ['T ≈ T₀ (1 + θmax²/16)', 'تصحيح السعات الكبيرة'], ['E = ½ I θ\'² + m g d (1 − cos θ)', 'الطاقة الميكانيكية']],
    cols: [['L', 'L', 'm'], ['m', 'm', 'kg'], ['th', 'θmax', '°'], ['T', 'T المقيس', 's'], ['T0', 'T₀ النظري', 's']],
    fit: ['L|x', 'T|x2'],
    exps: [
      { t: 'تعليق ثقل بخيط وإحداث إزاحة زاوية', set: { body: 'simple', L: 1, m: 0.2, th: 10 }, how: ['اسحب الثقل بالفأرة أو اضبط θmax ثم راقب الحركة.', 'قارن منحني الحركة الحقيقية (الأزرق) بالمنحني التوافقي (المتقطع): يتطابقان تقريبًا عند 10°.'] },
      { t: 'قياس الدور عند زوايا مختلفة', set: { body: 'simple', L: 1, m: 0.2, th: 5 }, fit: ['th|x2', 'T|x'], how: ['انتظر حتى يظهر T المقيس، ثم سجّل قياسًا.', 'كرر عند 5° و20° و40° و60° و80°.', 'يكبر الدور مع السعة، والعلاقة بين T و θmax² قريبة من الخطية (T ≈ T₀(1 + θmax²/16)).'] },
      { t: 'تغيير طول الخيط', set: { body: 'simple', m: 0.2, th: 8, L: 0.25 }, fit: ['L|x', 'T|x2'], how: ['ثبّت θmax صغيرة (8°) وغيّر L.', 'سجّل قياسًا عند كل طول.', 'ارسم T² بدلالة L: الميل 4π²/g. احسب منه g.'] },
      { t: 'مقارنة الدور النظري والعملي', set: { body: 'rod', L: 1, m: 0.5, th: 10 }, how: ['اختر الساق الصلبة (نواس ثقلي): d = L/2 و I = mL²/3.', 'قارن T المقيس مع T₀ = 2π√(2L/3g) ومع دور نواس بسيط له الطول نفسه.', 'الطول المكافئ للساق يساوي 2L/3.'] },
      { t: 'دراسة تأثير الكتلة على الحركة', set: { body: 'simple', L: 1, th: 10, m: 0.05 }, fit: ['m|x', 'T|x'], how: ['ثبّت L و θmax، وغيّر m.', 'سجّل قياسًا عند كل كتلة.', 'الدور لا يتعلق بالكتلة: المستقيم أفقي.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('body', 'النواس', [['simple', 'نواس بسيط (خيط وثقل)'], ['rod', 'نواس ثقلي (ساق متجانسة)']], 'simple');
      api.slider('L', 'الطول L', 0.2, 2, 0.05, 1, 'm', 2);
      api.slider('m', 'الكتلة m', 0.05, 1, 0.05, 0.2, 'kg', 2);
      api.slider('th', 'السعة الزاوية θmax', 2, 90, 1, 10, '°', 0);
      api.toggle('lin', 'أظهر الحركة التوافقية التقريبية للمقارنة', true);
      const ro = api.readouts([['T', 'T المقيس', 's'], ['T0', 'T₀ (سعات صغيرة)', 's'], ['Tc', 'T₀(1+θ²/16)', 's'], ['th', 'θ الآن', '°', 1], ['E', 'الطاقة E', 'J']]);
      const gth = api.graph('المطال الزاوي θ (°)', [['حقيقي', 'blue'], ['توافقي تقريبي', 'mute', 'dash']], { win: 10 });
      const ge = api.graph('الطاقة (J)', [['Ek', 'ok'], ['Ep', 'blue'], ['E', 'ink']], { win: 10 });
      const P = api.P(); let th, om, t, Tm, lastTurn, drag = false, piv = [0, 0], scl = 1;
      const pars = () => { const d = P.body === 'simple' ? P.L : P.L / 2, I = P.body === 'simple' ? P.m * P.L * P.L : P.m * P.L * P.L / 3; return { d, I, k: P.m * g0 * d / I }; };
      function reset() { th = P.th * deg; om = 0; t = 0; Tm = NaN; lastTurn = null; }
      reset();
      const acc = (x, k) => -k * Math.sin(x);
      return {
        reset, change: reset,
        step(dt) {
          if (drag) return;
          const { k } = pars(), o0 = om;
          const k1v = acc(th, k), k1x = om, k2v = acc(th + k1x * dt / 2, k), k2x = om + k1v * dt / 2, k3v = acc(th + k2x * dt / 2, k), k3x = om + k2v * dt / 2, k4v = acc(th + k3x * dt, k), k4x = om + k3v * dt;
          th += dt / 6 * (k1x + 2 * k2x + 2 * k3x + k4x); om += dt / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); t += dt;
          if (o0 > 0 && om <= 0) { const tt = t - dt * om / (om - o0); if (lastTurn !== null) Tm = tt - lastTurn; lastTurn = tt; }
        },
        sample() { const { k } = pars(); return { L: P.L, m: P.m, th: P.th, T: isNaN(Tm) ? NaN : Tm, T0: TAU / Math.sqrt(k) }; },
        down(x, y) { const bx = piv[0] + Math.sin(th) * P.L * scl, by = piv[1] + Math.cos(th) * P.L * scl; if (Math.hypot(x - bx, y - by) < 40) drag = true; },
        move(x, y, b) { if (drag && b) { th = clamp(Math.atan2(x - piv[0], y - piv[1]), -Math.PI / 2, Math.PI / 2); om = 0; } },
        up() { if (drag) { drag = false; const a = Math.round(Math.abs(th) / deg); const el = document.querySelector('[data-k="th"]'); if (el && el._set) el._set(clamp(a, 2, 90)); t = 0; Tm = NaN; lastTurn = null; api.P().th = clamp(a, 2, 90); } },
        draw(D, W, H) {
          const C = api.C(), { d, I, k } = pars(), w0 = Math.sqrt(k), T0 = TAU / w0, A = P.th * deg;
          const Ek = 0.5 * I * om * om, Ep = P.m * g0 * d * (1 - Math.cos(th));
          ro.set('T', isNaN(Tm) ? 'ينتظر هزة كاملة' : Tm); ro.set('T0', T0); ro.set('Tc', T0 * (1 + A * A / 16)); ro.set('th', th / deg); ro.set('E', Ek + Ep);
          const thl = A * Math.cos(w0 * t);
          if (api.t() > 0 && !drag) { gth.push(api.t(), [th / deg, P.lin ? thl / deg : NaN]); ge.push(api.t(), [Ek, Ep, Ek + Ep]); }
          scl = Math.min((H - 80) / 2.05, W * 0.4 / 1.2); piv = [W * 0.45, 34];
          D.rect(piv[0] - 70, 20, 140, 14, null, C.panel); D.hatch(piv[0] - 70, 34, 140);
          D.line(piv[0], piv[1], piv[0], piv[1] + P.L * scl + 20, C.grid, 1, [4, 4]);
          if (P.lin && !drag) { const lx = piv[0] + Math.sin(thl) * P.L * scl, ly = piv[1] + Math.cos(thl) * P.L * scl; D.line(piv[0], piv[1], lx, ly, C.mute, 1, [5, 5]); D.circle(lx, ly, 10, C.mute, null, 1); }
          const bx = piv[0] + Math.sin(th) * P.L * scl, by = piv[1] + Math.cos(th) * P.L * scl;
          if (P.body === 'simple') { D.line(piv[0], piv[1], bx, by, C.ink, 1.5); D.circle(bx, by, 9 + Math.cbrt(P.m) * 12, C.ink, C.blue); }
          else { D.line(piv[0], piv[1], bx, by, C.blue, 12); D.line(piv[0], piv[1], bx, by, C.ink, 1); const cx = (piv[0] + bx) / 2, cy = (piv[1] + by) / 2; D.circle(cx, cy, 4, null, C.cu); D.text('G', cx + 14, cy, C.cu, 13, 'center', true); }
          D.circle(piv[0], piv[1], 4, null, C.ink);
          D.ctx.save(); D.ctx.strokeStyle = C.cu; D.ctx.lineWidth = 1.5; D.ctx.beginPath(); D.ctx.arc(piv[0], piv[1], 46, Math.PI / 2, Math.PI / 2 - th, th > 0); D.ctx.stroke(); D.ctx.restore();
          D.tag('θ = ' + LAB.fmt(th / deg, 1) + '°', piv[0] + (th > 0 ? -70 : 70), piv[1] + 60, C.cu, 13);
          // سهم الثقل وعزمه
          const cgx = P.body === 'simple' ? bx : (piv[0] + bx) / 2, cgy = P.body === 'simple' ? by : (piv[1] + by) / 2;
          D.arrow(cgx, cgy, cgx, cgy + 30 + P.m * 30, C.cu, 2, 'mg');
          if (A > 14 * deg) D.tag('θmax > 14°: الحركة غير توافقية', W / 2, H - 22, C.red, 13);
          else D.tag('θmax ≤ 14°: الحركة توافقية تقريبًا', W / 2, H - 22, C.ok, 13);
          D.text('اسحب الثقل لتغيير الزاوية', W - 12, H - 22, C.mute, 12, 'right');
        }
      };
    }
  });

  /* ===== 4. ميكانيك الموائع ===== */
  const LIQ = { water: [1000, 'ماء'], salt: [1030, 'ماء مالح'], oil: [920, 'زيت'], alcohol: [790, 'كحول'], glycerin: [1260, 'غليسرين'], mercury: [13600, 'زئبق'] };
  const P0 = 1.013e5;
  LAB.add({
    id: 'fluids', unit: 1, n: 4, title: 'ميكانيك الموائع', short: 'ميكانيك الموائع',
    sub: 'الضغط في السوائل الساكنة، ومبدأ باسكال، ودافعة أرخميدس، وجريان السوائل (الاستمرارية وبرنولي).',
    concepts: ['ضغط السوائل', 'الضغط الهيدروستاتيكي', 'مبدأ باسكال', 'دافعة أرخميدس', 'مبدأ الاستمرارية', 'معادلة برنولي', 'جريان السوائل'],
    modes: [['pres', 'الضغط الهيدروستاتيكي'], ['vessels', 'الأواني المستطرقة'], ['arch', 'دافعة أرخميدس'], ['press', 'المكبس المائي'], ['flow', 'برنولي وأنبوب فنتوري']],
    laws: [['P = P₀ + ρ g h', 'الضغط على عمق h'], ['ΔP = ρ g Δh', 'فرق الضغط بين مستويين'], ['F₁/S₁ = F₂/S₂', 'مبدأ باسكال (المكبس المائي)'], ['Fₐ = ρ_L · V_مغمور · g', 'دافعة أرخميدس'], ['S₁v₁ = S₂v₂ = Q', 'معادلة الاستمرارية'], ['P + ½ρv² + ρgz = ثابت', 'معادلة برنولي']],
    cols: [['h', 'h', 'm'], ['rho', 'ρ', 'kg/m³'], ['P', 'P', 'Pa'], ['dP', 'P − P₀', 'Pa']],
    colsBy: {
      pres: [['h', 'h', 'm'], ['rho', 'ρ', 'kg/m³'], ['P', 'P', 'Pa'], ['dP', 'P − P₀', 'Pa']],
      vessels: [['h', 'h', 'm'], ['rho', 'ρ', 'kg/m³'], ['P', 'P', 'Pa'], ['dP', 'P − P₀', 'Pa']],
      arch: [['Vi', 'V مغمور', 'cm³'], ['rho', 'ρ السائل', 'kg/m³'], ['W', 'الوزن في الهواء', 'N'], ['Fd', 'قراءة الربيعة', 'N'], ['Fa', 'دافعة أرخميدس', 'N']],
      press: [['S1', 'S₁', 'cm²'], ['S2', 'S₂', 'cm²'], ['F1', 'F₁', 'N'], ['F2', 'F₂', 'N']],
      flow: [['Q', 'Q', 'L/s'], ['S2', 'S₂', 'cm²'], ['v1', 'v₁', 'm/s'], ['v2', 'v₂', 'm/s'], ['dP', 'P₁ − P₂', 'Pa']]
    },
    fitBy: { pres: ['h|x', 'dP|x'], vessels: ['h|x', 'dP|x'], arch: ['Vi|x', 'Fa|x'], press: ['S2|x', 'F2|x'], flow: ['v2|x2', 'dP|x'] },
    exps: [
      { t: 'قياس ضغط الماء على أعماق مختلفة', mode: 'pres', set: { liq: 'water', h: 0.1 }, fit: ['h|x', 'dP|x'], how: ['اسحب المسبار داخل الحوض أو غيّر العمق h.', 'سجّل قياسًا عند كل عمق.', 'ارسم (P − P₀) بدلالة h: مستقيم ميله ρg. كرّر مع سائل آخر وقارن الميل.'] },
      { t: 'تجربة الأواني المستطرقة', mode: 'vessels', set: { liq: 'water' }, how: ['أوانٍ مختلفة الأشكال متصلة من الأسفل.', 'أضف سائلًا أو انقصه: يبقى السطح الحر في مستوى أفقي واحد في جميع الأواني.', 'الضغط في نقاط مستوٍ أفقي واحد متساوٍ مهما كان شكل الإناء.'] },
      { t: 'التحقق من مبدأ أرخميدس', mode: 'arch', set: { liq: 'water', V: 200, rs: 2700, dep: 0 }, fit: ['Vi|x', 'Fa|x'], how: ['اغمر الجسم تدريجيًا بزيادة نسبة الغمر.', 'سجّل قياسًا عند كل غمر: الدافعة = الوزن في الهواء − قراءة الربيعة.', 'ارسم الدافعة بدلالة الحجم المغمور: الميل ρ_L g، ويساوي وزن السائل المزاح لكل وحدة حجم.'] },
      { t: 'مقارنة وزن الجسم في الهواء والماء', mode: 'arch', set: { V: 200, dep: 100 }, how: ['اغمر الجسم كليًا، ثم بدّل السائل.', 'قارن قراءة الربيعة في الهواء وفي الماء وفي الزيت والزئبق.', 'إذا كانت كثافة الجسم أصغر من كثافة السائل يطفو الجسم (جرّب الزئبق مع جسم من الحديد).'] },
      { t: 'المكبس المائي (مبدأ باسكال)', mode: 'press', set: { S1: 10, S2: 100, F1: 50 }, fit: ['S2|x', 'F2|x'], how: ['أثّر بقوة F₁ في المكبس الصغير.', 'غيّر مساحة المكبس الكبير S₂ وسجّل F₂.', 'F₂ تتناسب طردًا مع S₂، لكن انتقال المكبس الكبير أصغر: الشغل محفوظ.'] },
      { t: 'دراسة سرعة الماء في أنابيب مختلفة القطر', mode: 'flow', set: { Q: 1, A1: 20, A2: 5 }, fit: ['S2|inv', 'v2|x'], how: ['غيّر مساحة الاختناق S₂ وسجّل v₂.', 'ارسم v₂ بدلالة 1/S₂: الميل يساوي التدفق Q (معادلة الاستمرارية).'] },
      { t: 'تجربة برنولي باستخدام أنبوب فنتوري', mode: 'flow', set: { Q: 1, A1: 20, A2: 5 }, fit: ['v2|x2', 'dP|x'], how: ['لاحظ انخفاض عمود الماء فوق الاختناق: الضغط أصغر حيث السرعة أكبر.', 'غيّر التدفق Q وسجّل قياسات.', 'P₁ − P₂ = ½ρ(v₂² − v₁²).'] },
      { t: 'قوة الرفع الناتجة عن اختلاف الضغط', mode: 'flow', set: { Q: 2, A1: 20, A2: 4 }, how: ['عندما يجري المائع بسرعة أكبر فوق سطح منه تحته، يصغر الضغط فوقه.', 'فرق الضغط مضروبًا بالمساحة يعطي قوة رفع (مبدأ عمل جناح الطائرة).', 'زِد التدفق وراقب ازدياد فرق الضغط ΔP.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.select('liq', 'السائل', Object.keys(LIQ).map(k => [k, LIQ[k][1] + ' (' + LIQ[k][0] + ' kg/m³)']), 'water');
      api.slider('h', 'عمق المسبار h', 0, 0.5, 0.01, 0.1, 'm', 2);
      api.slider('lvl', 'كمية السائل', 0.2, 1, 0.05, 0.6, '', 2);
      api.slider('V', 'حجم الجسم V', 50, 500, 10, 200, 'cm³', 0);
      api.select('rs', 'مادة الجسم', [[2700, 'ألمنيوم (2700)'], [7800, 'حديد (7800)'], [11300, 'رصاص (11300)'], [600, 'خشب (600)']], 2700);
      api.slider('dep', 'نسبة الغمر', 0, 100, 5, 0, '%', 0);
      api.slider('S1', 'مساحة المقطع الأول S₁', 2, 40, 1, 10, 'cm²', 0);
      api.slider('S2', 'مساحة المقطع الثاني S₂', 2, 200, 1, 100, 'cm²', 0);
      api.slider('F1', 'القوة F₁', 5, 200, 5, 50, 'N', 0);
      api.slider('A1', 'مقطع الأنبوب العريض S₁', 10, 40, 1, 20, 'cm²', 0);
      api.slider('A2', 'مقطع الاختناق S₂', 2, 20, 1, 5, 'cm²', 0);
      api.slider('Q', 'التدفق Q', 0.1, 3, 0.1, 1, 'L/s', 1);
      const ro = api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', '']]);
      const labels = (arr) => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); arr.forEach((a, i) => { dts[i].textContent = a[0]; dds[i].textContent = a[1]; }); };
      const P = api.P(); let tt = 0, drag = false, tank = null, parts = [], lastTT = 0;
      const vis = m => { api.show(['h'], m === 'pres'); api.show(['lvl'], m === 'vessels'); api.show(['V', 'rs', 'dep'], m === 'arch'); api.show(['S1', 'S2'], m === 'press'); api.show(['A1', 'A2'], m === 'flow'); api.show(['F1'], m === 'press'); api.show(['Q'], m === 'flow'); api.show(['liq'], m !== 'press' && m !== 'flow'); };
      const calc = () => {
        const m = api.mode(), rho = LIQ[P.liq][0];
        if (m === 'pres' || m === 'vessels') { const h = m === 'pres' ? P.h : P.lvl * 0.4; return { h, rho, P: P0 + rho * g0 * h, dP: rho * g0 * h }; }
        if (m === 'arch') { const V = P.V * 1e-6, Wt = P.rs * V * g0, Vi = Math.min(P.dep / 100, P.rs < rho ? P.rs / rho : 1) * V, Fa = rho * Vi * g0; return { Vi: Vi * 1e6, rho, W: Wt, Fd: Math.max(0, Wt - Fa), Fa, float: P.rs < rho }; }
        if (m === 'press') { const F2 = P.F1 * P.S2 / P.S1; return { S1: P.S1, S2: P.S2, F1: P.F1, F2 }; }
        const Q = P.Q * 1e-3, S2 = Math.min(P.A2, P.A1), v1 = Q / (P.A1 * 1e-4), v2 = Q / (S2 * 1e-4); return { Q: P.Q, S2, v1, v2, dP: 0.5 * 1000 * (v2 * v2 - v1 * v1) };
      };
      return {
        onMode(m) { vis(m); }, reset() { tt = 0; lastTT = 0; }, change() { },
        step(dt) { tt += dt; },
        sample() { return calc(); },
        down(x, y) { if (api.mode() === 'pres' && tank && x > tank.x && x < tank.x + tank.w) drag = true; },
        move(x, y, b) { if (drag && b) { const h = clamp((y - tank.top) / tank.s, 0, 0.5); const el = document.querySelector('[data-k="h"]'); el._set(Math.round(h * 100) / 100); } },
        up() { drag = false; },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), r = calc();
          if (m === 'pres' || m === 'vessels') labels([['الكثافة ρ', r.rho + ' kg/m³'], ['العمق h', LAB.fmt(r.h, 3) + ' m'], ['الضغط P', LAB.fmt(r.P, 5) + ' Pa'], ['P − P₀', LAB.fmt(r.dP, 4) + ' Pa']]);
          if (m === 'pres') {
            const s = Math.min((H - 90) / 0.55, W * 0.5 / 0.6), x = W * 0.2, top = 50, w = 0.6 * s; tank = { x, w, top, s };
            D.rect(x, top, w, 0.5 * s, null, C.water); D.poly([[x, top - 20], [x, top + 0.5 * s], [x + w, top + 0.5 * s], [x + w, top - 20]], C.ink, 2.5);
            for (let q = 0; q <= 0.5; q += 0.1) { D.line(x - 8, top + q * s, x, top + q * s, C.ink, 1); D.text(LAB.fmt(q, 1) + ' m', x - 12, top + q * s, C.mute, 11, 'right'); }
            const py = top + P.h * s, px = x + w * 0.5;
            D.line(px, top - 30, px, py, C.ink, 2); D.circle(px, py, 9, C.ink, C.cu);
            // مانومتر U
            const mx = x + w + 60, my = top + 40, mh = 0.3 * s, dh = Math.min(mh * 0.9, r.dP / (1000 * g0) * s * 0.5);
            D.line(px, top - 30, mx, top - 30, C.ink, 1.5); D.line(mx, top - 30, mx, my, C.ink, 1.5);
            D.rect(mx - 6, my, 12, mh, C.ink, null, 1.5); D.rect(mx + 34, my, 12, mh, C.ink, null, 1.5);
            D.rect(mx - 6, my + mh / 2 + dh, 12, mh / 2 - dh, null, C.blue); D.rect(mx + 34, my + mh / 2 - dh, 12, mh / 2 + dh, null, C.blue);
            D.text('مانومتر', mx + 20, my + mh + 18, C.mute, 12);
            D.tag('P = ' + LAB.fmt(r.P, 6) + ' Pa', px, py + 28, C.ink, 13);
            D.text('اسحب داخل الحوض لتحريك المسبار', W - 12, H - 18, C.mute, 12, 'right');
          } else if (m === 'vessels') {
            const base = H - 60, lvlY = base - 40 - P.lvl * (H - 160), x0 = W * 0.1, ww = W * 0.8;
            D.rect(x0, base - 40, ww, 40, null, C.water); D.rect(x0, base - 40, ww, 40, C.ink, null, 2);
            const shapes = [[0.08, 'rect', 50], [0.3, 'cone', 70], [0.52, 'narrow', 18], [0.74, 'slant', 50]];
            shapes.forEach(([f, sh, wv]) => {
              const cx = x0 + ww * f + 40, top = 50;
              let L, R, Lt, Rt; if (sh === 'cone') { L = cx - 15; R = cx + 15; Lt = cx - wv; Rt = cx + wv; } else if (sh === 'slant') { L = cx - 15; R = cx + 15; Lt = cx + 30; Rt = cx + 60; } else { L = cx - wv / 2; R = cx + wv / 2; Lt = L; Rt = R; }
              const at = y => { const k = (base - 40 - y) / (base - 40 - top); return [L + (Lt - L) * k, R + (Rt - R) * k]; };
              const a = at(lvlY); D.poly([[L, base - 40], [a[0], lvlY], [a[1], lvlY], [R, base - 40]], null, 1, true, C.water);
              D.poly([[Lt, top], [L, base - 40]], C.ink, 2); D.poly([[Rt, top], [R, base - 40]], C.ink, 2);
            });
            D.line(x0 - 10, lvlY, x0 + ww + 10, lvlY, C.cu, 1.5, [6, 4]);
            D.tag('السطح الحر في مستوٍ أفقي واحد', W / 2, 26, C.cu, 13);
          } else if (m === 'arch') {
            labels([['الوزن في الهواء', LAB.fmt(r.W, 3) + ' N'], ['قراءة الربيعة', LAB.fmt(r.Fd, 3) + ' N'], ['دافعة أرخميدس', LAB.fmt(r.Fa, 3) + ' N'], ['الحجم المغمور', LAB.fmt(r.Vi, 3) + ' cm³']]);
            const bw = W * 0.34, bx = W * 0.3, by = H - 40, bh = H * 0.42, liqTop = by - bh * 0.7;
            const side = Math.cbrt(P.V) * 6 * Math.min(1.2, H / 450), sub = r.Vi / P.V;
            const bodyTop = liqTop - side + sub * side;
            D.rect(bx, liqTop, bw, by - liqTop, null, C.water); D.poly([[bx, by - bh], [bx, by], [bx + bw, by], [bx + bw, by - bh]], C.ink, 2.5);
            const cx = bx + bw / 2, hookY = 40, springBot = bodyTop - 50;
            D.rect(cx - 16, hookY - 12, 32, 12, null, C.panel); D.line(cx, hookY, cx, hookY + 8, C.ink, 2);
            D.rect(cx - 13, hookY + 8, 26, springBot - hookY - 8, C.ink, C.panel, 1.5, 4);
            D.spring(cx, hookY + 14, cx, springBot - 18, 8, 7, C.metal);
            D.tag(LAB.fmt(r.Fd, 3) + ' N', cx + 60, (hookY + springBot) / 2, C.blue, 14);
            D.line(cx, springBot - 18, cx, bodyTop, C.ink, 1.5);
            D.rect(cx - side / 2, bodyTop, side, side, C.ink, C.metal, 1.5, 3);
            D.arrow(cx, bodyTop + side / 2, cx, bodyTop + side / 2 + 30 + r.W * 4, C.cu, 2.5, 'W');
            if (r.Fa > 0.01) D.arrow(cx + side / 2 + 14, bodyTop + side, cx + side / 2 + 14, bodyTop + side - 20 - r.Fa * 4, C.ok, 2.5, 'Fₐ');
            if (r.float && P.dep >= Math.round(P.rs / r.rho * 100)) D.tag('كثافة الجسم أصغر من كثافة السائل: يطفو', W / 2, H - 16, C.ok, 13);
          } else if (m === 'press') {
            labels([['الضغط المنقول', LAB.fmt(r.F1 / (r.S1 * 1e-4), 4) + ' Pa'], ['F₂', LAB.fmt(r.F2, 4) + ' N'], ['نسبة التكبير', LAB.fmt(r.S2 / r.S1, 3)], ['انتقال المكبس الكبير', LAB.fmt(r.S1 / r.S2 * 10, 3) + ' cm لكل 10 cm']]);
            const base = H - 50, w1 = 12 + Math.sqrt(r.S1) * 7, w2 = 12 + Math.sqrt(r.S2) * 7, x1 = W * 0.25, x2 = W * 0.62, dy = 10 * Math.sin(tt * 1.5), h1 = H * 0.42 + dy * 3, h2 = H * 0.42 - dy * 3 * r.S1 / r.S2;
            D.rect(x1 - w1 / 2, base - 40, x2 - x1 + w1 / 2 + w2 / 2, 40, null, C.water);
            D.rect(x1 - w1 / 2, base - h1, w1, h1, null, C.water); D.rect(x2 - w2 / 2, base - h2, w2, h2, null, C.water);
            D.rect(x1 - w1 / 2 - 2, base - h1 - 10, w1 + 4, 10, C.ink, C.metal); D.rect(x2 - w2 / 2 - 2, base - h2 - 10, w2 + 4, 10, C.ink, C.metal);
            D.arrow(x1, base - h1 - 70, x1, base - h1 - 12, C.cu, 3, 'F₁');
            D.arrow(x2, base - h2 - 12, x2, base - h2 - 12 - clamp(r.F2 / r.F1 * 20, 20, 150), C.ok, 3, 'F₂');
            D.poly([[x1 - w1 / 2, base - H * 0.6], [x1 - w1 / 2, base], [x2 + w2 / 2, base], [x2 + w2 / 2, base - H * 0.6]], C.ink, 2.5);
            D.poly([[x1 + w1 / 2, base - H * 0.6], [x1 + w1 / 2, base - 40], [x2 - w2 / 2, base - 40], [x2 - w2 / 2, base - H * 0.6]], C.ink, 2.5);
            D.tag('F₂ = ' + LAB.fmt(r.F2, 4) + ' N', x2, 26, C.ok, 14);
          } else {
            labels([['v₁ (المقطع العريض)', LAB.fmt(r.v1, 3) + ' m/s'], ['v₂ (الاختناق)', LAB.fmt(r.v2, 3) + ' m/s'], ['P₁ − P₂', LAB.fmt(r.dP, 4) + ' Pa'], ['فرق ارتفاع العمودين', LAB.fmt(r.dP / (1000 * g0) * 100, 3) + ' cm']]);
            const cy = H * 0.62, x0 = W * 0.06, x1 = W * 0.94, r1 = Math.sqrt(P.A1) * 8, r2 = Math.sqrt(r.S2) * 8;
            const rad = x => { const f = (x - x0) / (x1 - x0); if (f < 0.35 || f > 0.65) return r1; if (f < 0.45) return r1 + (r2 - r1) * (f - 0.35) / 0.1; if (f > 0.55) return r2 + (r1 - r2) * (f - 0.55) / 0.1; return r2; };
            const top = [], bot = []; for (let x = x0; x <= x1; x += 4) { top.push([x, cy - rad(x)]); bot.push([x, cy + rad(x)]); }
            D.poly(top.concat(bot.slice().reverse()), null, 1, true, C.water); D.poly(top, C.ink, 2.5); D.poly(bot, C.ink, 2.5);
            if (!parts.length) for (let i = 0; i < 90; i++) parts.push([Math.random(), Math.random() - 0.5]);
            const dtp = Math.min(0.05, tt - lastTT); lastTT = tt;
            parts.forEach(p => { const xx = x0 + p[0] * (x1 - x0), rr = rad(xx); p[0] += dtp * r.v1 * 0.25 * (r1 * r1) / (rr * rr); if (p[0] > 1) { p[0] -= 1; p[1] = Math.random() - 0.5; } D.circle(xx, cy + p[1] * 1.7 * rr, 2.3, null, C.blue); });
            // تسريع الجسيمات في الاختناق: عرض بصري للسرعة بأسهم
            D.arrow(x0 + 20, cy, x0 + 20 + clamp(r.v1 * 40, 10, 120), cy, C.ok, 2.5, 'v₁');
            D.arrow(W / 2 - 30, cy, W / 2 - 30 + clamp(r.v2 * 40, 10, 220), cy, C.ok, 2.5, 'v₂');
            const hBase = 30, h1 = 80, h2 = h1 - clamp(r.dP / (1000 * g0) * 300, 0, h1 - 5), tx1 = W * 0.2, tx2 = W / 2;
            [[tx1, h1, r1], [tx2, h2, r2]].forEach(([tx, hh, rr]) => { D.rect(tx - 7, cy - rr - 120, 14, 120, C.ink, null, 1.5); D.rect(tx - 7, cy - rr - hh, 14, hh, null, C.blue); });
            D.line(tx1 + 12, cy - r1 - h1, tx2 - 12, cy - r1 - h1, C.cu, 1, [4, 4]); void hBase;
            D.tag('P₁', tx1, cy - r1 - 134, C.ink, 13); D.tag('P₂ < P₁', tx2, cy - r2 - 134, C.ink, 13);
          }
        }
      };
    }
  });

  /* ===== 5. النسبية الخاصة ===== */
  const gam = b => 1 / Math.sqrt(1 - b * b);
  LAB.add({
    id: 'relativity', unit: 1, n: 5, title: 'النسبية الخاصة', short: 'النسبية الخاصة',
    sub: 'تجارب فكرية رقمية: ساعة ضوئية متحركة، تقلص الأطوال، جمع السرعات، وتكافؤ الكتلة والطاقة. لا تحتاج هذه الوحدة إلى تجارب مدرسية.',
    concepts: ['مبدأ النسبية', 'سرعة الضوء', 'تحويلات لورنتز', 'تمدد الزمن', 'تقلص الأطوال', 'تكافؤ الكتلة والطاقة'],
    modes: [['clock', 'الساعة الضوئية وتمدد الزمن'], ['len', 'تقلص الأطوال'], ['lorentz', 'تحويلات لورنتز'], ['add', 'جمع السرعات'], ['energy', 'الكتلة والطاقة']],
    laws: [['γ = 1 / √(1 − v²/c²)', 'معامل لورنتز'], ['Δt = γ Δt₀', 'تمدد الزمن (Δt₀ الزمن الخاص)'], ['L = L₀ / γ', 'تقلص الأطوال'], ['x\' = γ(x − vt) ,  t\' = γ(t − vx/c²)', 'تحويلات لورنتز'], ['u = (u\' + v) / (1 + u\'v/c²)', 'جمع السرعات'], ['E = m c² ,  E = γ m₀ c² ,  Ek = (γ − 1) m₀ c²', 'تكافؤ الكتلة والطاقة']],
    cols: [['b', 'v/c', ''], ['g', 'γ', ''], ['t0', 'Δt₀', 's'], ['t', 'Δt', 's'], ['L', 'L', 'm']],
    colsBy: {
      clock: [['b', 'v/c', ''], ['g', 'γ', ''], ['t0', 'Δt₀', 'ns'], ['t', 'Δt', 'ns']],
      len: [['b', 'v/c', ''], ['g', 'γ', ''], ['L0', 'L₀', 'm'], ['L', 'L', 'm']],
      lorentz: [['b', 'v/c', ''], ['x', 'x', 'm'], ['t', 't', 'ns'], ['xp', 'x\'', 'm'], ['tp', 't\'', 'ns']],
      add: [['v', 'v/c', ''], ['up', 'u\'/c', ''], ['u', 'u/c', ''], ['uc', 'u/c تقليدي', '']],
      energy: [['m', 'm₀', 'g'], ['b', 'v/c', ''], ['E0', 'E₀', 'J'], ['Ek', 'Ek', 'J'], ['Ekc', '½m₀v²', 'J']]
    },
    fitBy: { clock: ['b|x', 'g|x'], len: ['g|inv', 'L|x'], lorentz: ['x|x', 'xp|x'], add: ['up|x', 'u|x'], energy: ['m|x', 'E0|x'] },
    exps: [
      { t: 'الساعة الضوئية (Light Clock)', mode: 'clock', set: { b: 0.6 }, how: ['ساعتان ضوئيتان متماثلتان: نبضة ضوء ترتد بين مرآتين بينهما 1 m.', 'الساعة السفلى تتحرك بسرعة v: يقطع الضوء فيها مسارًا مائلًا أطول بسرعة c نفسها.', 'عُدّ الدقات: الساعة المتحركة تدق أبطأ بالنسبة إلى المراقب الساكن.'] },
      { t: 'تمدد الزمن', mode: 'clock', set: { b: 0.1 }, fit: ['b|x', 'g|x'], how: ['غيّر v/c من 0.1 إلى 0.99 وسجّل γ و Δt.', 'γ يقارب 1 عند السرعات الصغيرة، ويكبر بسرعة قرب سرعة الضوء.'] },
      { t: 'تقلص الأطوال', mode: 'len', set: { b: 0.5, L0: 10 }, fit: ['g|inv', 'L|x'], how: ['مسطرة طولها الخاص L₀ تتحرك بسرعة v.', 'سجّل الطول المقيس L عند سرعات مختلفة.', 'ارسم L بدلالة 1/γ: مستقيم ميله L₀. التقلص يحدث في منحى الحركة فقط.'] },
      { t: 'تحويلات لورنتز', mode: 'lorentz', set: { b: 0.5, x: 3, tt: 20 }, how: ['حدث إحداثياته (x, t) في المرجع الساكن S.', 'المرجع S\' يتحرك بسرعة v: احسب إحداثيات الحدث فيه.', 'لاحظ أن حدثين متزامنين في S ليسا متزامنين في S\'.'] },
      { t: 'جمع السرعات النسبي', mode: 'add', set: { v: 0.8, up: 0.8 }, fit: ['up|x', 'u|x'], how: ['مركبة تتحرك بسرعة v، وتطلق جسمًا بسرعة u\' بالنسبة إليها.', 'الجمع التقليدي قد يتجاوز c، أما الجمع النسبي فيبقى دائمًا أصغر من c.', 'جرّب u\' = c: الناتج c مهما كانت v.'] },
      { t: 'تكافؤ الكتلة والطاقة', mode: 'energy', set: { m: 1, b: 0.5 }, fit: ['m|x', 'E0|x'], how: ['احسب طاقة السكون E₀ = m₀c² لكتل مختلفة.', 'قارن الطاقة الحركية النسبية بالتقليدية: تتطابقان عند السرعات الصغيرة وتفترقان قرب c.'] }
    ],
    setup(api) {
      api.head('المتغيرات');
      api.slider('b', 'السرعة v/c', 0, 0.99, 0.01, 0.6, '', 2);
      api.slider('L0', 'الطول الخاص L₀', 1, 20, 1, 10, 'm', 0);
      api.slider('x', 'موضع الحدث x', -10, 10, 0.5, 3, 'm', 1);
      api.slider('tt', 'زمن الحدث t', 0, 60, 1, 20, 'ns', 0);
      api.slider('v', 'سرعة المركبة v/c', 0, 0.99, 0.01, 0.8, '', 2);
      api.slider('up', 'سرعة الجسم بالنسبة للمركبة u\'/c', 0, 1, 0.01, 0.8, '', 2);
      api.slider('m', 'الكتلة m₀', 0.001, 10, 0.001, 1, 'g', 3);
      const ro = api.readouts([['a', '—', ''], ['b', '—', ''], ['c', '—', ''], ['d', '—', '']]);
      const labels = arr => { const dts = ro.el.querySelectorAll('dt'), dds = ro.el.querySelectorAll('dd'); arr.forEach((a, i) => { dts[i].textContent = a[0]; dds[i].textContent = a[1]; }); };
      const gc = api.graph('', [['نسبي', 'blue'], ['تقليدي', 'mute', 'dash']], { xl: 'v/c', xmin: 0, xmax: 1 });
      const P = api.P(); let tt = 0, ticks = [0, 0];
      const vis = m => { api.show(['b'], m === 'clock' || m === 'len' || m === 'lorentz' || m === 'energy'); api.show(['L0'], m === 'len'); api.show(['x', 'tt'], m === 'lorentz'); api.show(['v', 'up'], m === 'add'); api.show(['m'], m === 'energy'); };
      const c = 3e8;
      function curve() {
        const m = api.mode(), A = [], B = [];
        const t = { clock: 'معامل لورنتز γ بدلالة v/c', len: 'الطول المقيس L بدلالة v/c (m)', lorentz: 'معامل لورنتز γ بدلالة v/c', add: 'السرعة المحصلة u/c بدلالة v/c', energy: 'الطاقة الحركية (J) بدلالة v/c' }[m];
        gc.box.querySelector('.gt').textContent = t;
        for (let i = 0; i <= 200; i++) {
          const b = i / 200 * 0.995;
          if (m === 'clock' || m === 'lorentz') { A.push([b, gam(b)]); B.push([b, 1]); }
          else if (m === 'len') { A.push([b, P.L0 / gam(b)]); B.push([b, P.L0]); }
          else if (m === 'add') { A.push([b, (P.up + b) / (1 + P.up * b)]); B.push([b, P.up + b]); }
          else { const m0 = P.m * 1e-3; A.push([b, (gam(b) - 1) * m0 * c * c]); B.push([b, 0.5 * m0 * b * b * c * c]); }
        }
        gc.set(0, A); gc.set(1, B);
        const bx = m === 'add' ? P.v : P.b; gc.opt.mark = [{ x: bx, t: 'v/c = ' + bx }];
        gc.opt.ymax = m === 'clock' || m === 'lorentz' ? 8 : m === 'add' ? 2 : undefined; gc.opt.ymin = 0;
      }
      return {
        onMode(m) { vis(m); curve(); }, reset() { tt = 0; ticks = [0, 0]; curve(); }, change() { tt = 0; ticks = [0, 0]; curve(); },
        step(dt) { tt += dt; },
        sample() {
          const m = api.mode(), g = gam(P.b);
          if (m === 'clock') return { b: P.b, g, t0: 2 / c * 1e9, t: 2 / c * 1e9 * g };
          if (m === 'len') return { b: P.b, g, L0: P.L0, L: P.L0 / g };
          if (m === 'lorentz') { const t = P.tt * 1e-9; return { b: P.b, x: P.x, t: P.tt, xp: g * (P.x - P.b * c * t), tp: g * (t - P.b * P.x / c) * 1e9 }; }
          if (m === 'add') return { v: P.v, up: P.up, u: (P.up + P.v) / (1 + P.up * P.v), uc: P.up + P.v };
          const m0 = P.m * 1e-3; return { m: P.m, b: P.b, E0: m0 * c * c, Ek: (g - 1) * m0 * c * c, Ekc: 0.5 * m0 * P.b * P.b * c * c };
        },
        draw(D, W, H) {
          const C = api.C(), m = api.mode(), g = gam(P.b), s = this.sample();
          if (m === 'clock') {
            labels([['γ', LAB.fmt(g, 4)], ['دقة الساعة الساكنة Δt₀', LAB.fmt(s.t0, 4) + ' ns'], ['دقة الساعة المتحركة Δt', LAB.fmt(s.t, 4) + ' ns'], ['الدقات (ساكنة : متحركة)', ticks[0] + ' : ' + ticks[1]]]);
            const Hc = Math.min(110, H * 0.26), cpx = Hc / 1.2; // سرعة الضوء على الشاشة px/s
            const ph0 = (tt * cpx) / Hc, ph1 = (tt * cpx / g) / Hc;
            ticks = [Math.floor(ph0 / 2), Math.floor(ph1 / 2)];
            const tri = p => { const f = p % 2; return f < 1 ? f : 2 - f; };
            const y1 = 40, y2 = H / 2 + 20, xA = W * 0.25;
            // ساكنة
            D.text('ساعة ساكنة', xA, y1 - 14, C.mute, 12);
            D.line(xA - 30, y1, xA + 30, y1, C.ink, 4); D.line(xA - 30, y1 + Hc, xA + 30, y1 + Hc, C.ink, 4);
            D.circle(xA, y1 + Hc - tri(ph0) * Hc, 6, null, C.cu);
            // متحركة
            const span = W * 0.6, x0 = W * 0.08, vx = P.b * cpx, pos = x0 + ((tt * vx) % span);
            D.text('ساعة تتحرك بسرعة v = ' + P.b + 'c', W / 2, y2 - 14, C.mute, 12);
            const cyc = (tt * cpx / g) / Hc, tStart = tt - (cyc % 2) * Hc * g / cpx;
            const pts = []; for (let k = 0; k <= 40; k++) { const t = tStart + (tt - tStart) * k / 40, X = x0 + ((t * vx) % span), ph = (t * cpx / g) / Hc; if (X < pos + 1) pts.push([X + 0 * ph, y2 + Hc - tri(ph) * Hc]); }
            D.poly(pts, C.cu, 1.5);
            D.line(pos - 30, y2, pos + 30, y2, C.ink, 4); D.line(pos - 30, y2 + Hc, pos + 30, y2 + Hc, C.ink, 4);
            D.circle(pos, y2 + Hc - tri(ph1) * Hc, 6, null, C.cu);
            D.arrow(pos + 40, y2 + Hc / 2, pos + 40 + 20 + P.b * 60, y2 + Hc / 2, C.blue, 2.5, 'v');
            D.tag('γ = ' + LAB.fmt(g, 3), W * 0.8, 40, C.blue, 15);
          } else if (m === 'len') {
            labels([['γ', LAB.fmt(g, 4)], ['الطول الخاص L₀', P.L0 + ' m'], ['الطول المقيس L', LAB.fmt(P.L0 / g, 4) + ' m'], ['نسبة التقلص', LAB.fmt((1 - 1 / g) * 100, 3) + ' %']]);
            const sc = W * 0.7 / 20, x0 = W * 0.12;
            D.text('في مرجعها (ساكنة)', x0, 50, C.mute, 12, 'left');
            D.rect(x0, 62, P.L0 * sc, 26, C.ink, C.blue, 1.5, 4);
            const Lm = P.L0 / g, pos = x0 + ((tt * 80 * Math.max(P.b, 0.05)) % (W * 0.8 - Lm * sc));
            D.text('مقيسة من مرجع ساكن وهي تتحرك', x0, 130, C.mute, 12, 'left');
            D.rect(pos, 142, Lm * sc, 26, C.ink, C.cu, 1.5, 4);
            D.arrow(pos + Lm * sc + 6, 155, pos + Lm * sc + 40, 155, C.blue, 2.5, 'v');
            for (let q = 0; q <= 20; q += 2) { D.line(x0 + q * sc, 200, x0 + q * sc, 208, C.mute, 1); D.text(q + '', x0 + q * sc, 220, C.mute, 11); }
            D.line(x0, 200, x0 + 20 * sc, 200, C.mute, 1);
          } else if (m === 'lorentz') {
            labels([['γ', LAB.fmt(g, 4)], ['(x, t) في S', P.x + ' m , ' + P.tt + ' ns'], ['x\' في S\'', LAB.fmt(s.xp, 4) + ' m'], ['t\' في S\'', LAB.fmt(s.tp, 4) + ' ns']]);
            // مخطط مينكوفسكي: المحور الأفقي x، العمودي ct (بالأمتار)
            const cx = W * 0.4, cy = H - 40, sc = Math.min((H - 70) / 20, W * 0.4 / 10);
            D.line(cx - 10 * sc, cy, cx + 10 * sc, cy, C.ink, 1.5); D.line(cx, cy, cx, cy - 20 * sc, C.ink, 1.5);
            D.text('x (m)', cx + 10 * sc + 4, cy - 10, C.mute, 12, 'left'); D.text('ct (m)', cx + 8, cy - 20 * sc + 4, C.mute, 12, 'left');
            D.line(cx, cy, cx + 10 * sc, cy - 10 * sc, C.cu, 1, [4, 4]); D.line(cx, cy, cx - 10 * sc, cy - 10 * sc, C.cu, 1, [4, 4]);
            const b = P.b; D.line(cx, cy, cx + 20 * sc * b / Math.hypot(1, b) * 1.4, cy - 20 * sc / Math.hypot(1, b) * 1.4 * 0.71, C.blue, 2);
            D.line(cx, cy, cx + 14 * sc, cy - 14 * sc * b, C.blue, 2);
            D.text('ct\'', cx + 20 * sc * b / Math.hypot(1, b) * 1.4 + 4, cy - 20 * sc / Math.hypot(1, b) * 1.4 * 0.71, C.blue, 12, 'left');
            D.text('x\'', cx + 14 * sc + 6, cy - 14 * sc * b, C.blue, 12, 'left');
            const ct = P.tt * 1e-9 * c; D.circle(cx + P.x * sc, cy - ct * sc, 6, null, C.cu);
            D.tag('الحدث', cx + P.x * sc, cy - ct * sc - 18, C.cu, 12);
            D.text('الخطان المتقطعان: مسار الضوء', W - 12, 20, C.mute, 12, 'right');
          } else if (m === 'add') {
            const u = s.u; labels([['الجمع التقليدي u\' + v', LAB.fmt(s.uc, 3) + ' c'], ['الجمع النسبي u', LAB.fmt(u, 4) + ' c'], ['u بالكيلومتر في الثانية', LAB.fmt(u * 3e5, 4) + ' km/s'], ['الفرق', LAB.fmt(s.uc - u, 3) + ' c']]);
            const y = H * 0.45, x0 = W * 0.08, sc = W * 0.8 / 2;
            D.line(x0, y + 60, x0 + 2 * sc, y + 60, C.mute, 1); [0, 0.5, 1, 1.5, 2].forEach(q => { D.line(x0 + q * sc, y + 55, x0 + q * sc, y + 65, C.mute, 1); D.text(q + 'c', x0 + q * sc, y + 78, C.mute, 11); });
            D.line(x0 + sc, y - 70, x0 + sc, y + 60, C.red, 1.5, [5, 4]); D.text('c', x0 + sc + 8, y - 70, C.red, 13, 'left', true);
            D.arrow(x0, y - 40, x0 + P.v * sc, y - 40, C.blue, 3, 'v');
            D.arrow(x0, y - 10, x0 + s.uc * sc, y - 10, C.mute, 3, 'تقليدي');
            D.arrow(x0, y + 20, x0 + u * sc, y + 20, C.cu, 3, 'نسبي');
          } else {
            labels([['طاقة السكون E₀ = m₀c²', LAB.fmt(s.E0, 4) + ' J'], ['تكافئ', LAB.fmt(s.E0 / 3.6e6, 4) + ' kWh'], ['Ek نسبية', LAB.fmt(s.Ek, 4) + ' J'], ['Ek تقليدية ½m₀v²', LAB.fmt(s.Ekc, 4) + ' J']]);
            const cx = W / 2, cy = H * 0.45;
            D.circle(cx - 120, cy, 10 + Math.cbrt(P.m) * 14, C.ink, C.blue); D.text('m₀ = ' + P.m + ' g', cx - 120, cy + 50, C.ink, 13);
            D.arrow(cx - 70, cy, cx + 40, cy, C.cu, 3, ''); D.text('E = mc²', cx - 15, cy - 18, C.cu, 16, 'center', true);
            D.text(LAB.fmt(s.E0, 3) + ' J', cx + 120, cy - 10, C.ink, 18, 'center', true);
            D.text('≈ ' + LAB.fmt(s.E0 / 4.184e12, 3) + ' كيلوطن TNT', cx + 120, cy + 18, C.mute, 13);
          }
        }
      };
    }
  });
})();
