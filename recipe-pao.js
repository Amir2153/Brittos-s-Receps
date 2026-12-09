/* ===== RECEITA: pao — Pão (família) =====
   v03 · 2026-12-07 · padrão do cartão v06 (variações, clima, batedeira ou à mão, edição nativa).
   Base de todas as variações: farinha, água, fermento e sal. Cada variação muda as porcentagens (sobre o peso da farinha), o formato e o forno.
   Junta os antigos cartões `pao` (v02) e `paointegral` (v01), que viram variações. */
(function () {
  /* ---- Composição por 100 g ----
     Farinha branca: TACO. Integral, fermento, leite, ovo, açúcar, óleo, passas, canela e sementes: USDA FoodData Central (SR Legacy). */
  const WHITE_N = { kcal: 360, carb: 75.1, sugar: 0.3, prot: 9.8, fat: 1.4, sat: 0.22, mono: 0.13, poly: 0.59, trans: 0, chol: 0, fiber: 2.4,
    na: 0.7, ca: 17.9, mg: 31.0, mn: 0.5, p: 114.7, k: 151.4, cu: 0.2, zn: 0.8, b1: 0.3, b3: 0.9 };
  const WHOLE_N = { kcal: 340, carb: 72.0, sugar: 0.4, prot: 13.2, fat: 2.5, sat: 0.43, mono: 0.28, poly: 1.17, trans: 0, chol: 0, fiber: 10.7,
    na: 2, ca: 34, mg: 137, mn: 4.1, p: 357, k: 363, cu: 0.4, zn: 2.6, b1: 0.5, b3: 4.9 };
  const YEAST_N = { kcal: 325, carb: 41.22, prot: 40.44, fat: 7.61, b1: 0.17 / 7 * 100, b3: 2.78 / 7 * 100, fol: 163.8 / 7 * 100 };
  const SALT_N = { na: 39340 };
  /* soro ácido do iogurte (acid whey, USDA 01113), por 100 g */
  const WHEY_N = window.SORO_IOG_N || { kcal: 24, carb: 5.1, sugar: 5.1, prot: 0.76, fat: 0.09, na: 48, ca: 103, mg: 10, p: 78, k: 143, zn: 0.43, b2: 0.14 };
  const WHEY_W = 0.93;
  const SUGAR_N = { kcal: 387, carb: 99.98, sugar: 99.8, addsugar: 99.8, ca: 1, k: 2 };
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74 };
  const MILK_N = { kcal: 61, carb: 4.8, sugar: 5.05, prot: 3.15, fat: 3.25, sat: 1.87, mono: 0.81, poly: 0.2, chol: 10, na: 43, ca: 113, mg: 10, p: 84, k: 132, zn: 0.37, cu: 0.01, b1: 0.05, b3: 0.09, fol: 5 };
  const EGG_N = { kcal: 143, carb: 0.72, sugar: 0.37, prot: 12.56, fat: 9.51, sat: 3.13, mono: 3.66, poly: 1.91, chol: 372, na: 142, ca: 56, fe: 1.75, mg: 12, p: 198, k: 138, zn: 1.29, cu: 0.07, mn: 0.03, b1: 0.04, b3: 0.08, fol: 47 };
  const RAISIN_N = { kcal: 299, carb: 79.2, sugar: 59.2, prot: 3.07, fat: 0.46, sat: 0.06, mono: 0.05, poly: 0.04, fiber: 3.7, na: 11, ca: 50, fe: 1.88, mg: 32, p: 101, k: 749, zn: 0.22, cu: 0.32, mn: 0.3, b1: 0.11, b3: 0.77, fol: 5 };
  const CINN_N = { kcal: 247, carb: 80.6, sugar: 2.2, prot: 4, fat: 1.24, sat: 0.35, mono: 0.25, poly: 0.07, fiber: 53.1, na: 10, ca: 1002, fe: 8.32, mg: 60, p: 64, k: 431, zn: 1.83, cu: 0.34, mn: 17.47, b1: 0.02, b3: 1.33, fol: 6 };

  /* Sementes (do antigo pão integral). soak: gramas de água por grama no molho; toast: tostar antes; tbsp: gramas por colher de sopa. */
  const SEEDS = [
    { id: 'chia', label: 'Chia', soak: 3, tbsp: 12, moist: 6, n: { kcal: 486, carb: 42.1, prot: 16.5, fat: 30.7, sat: 3.33, mono: 2.31, poly: 23.67, fiber: 34.4, na: 16, ca: 631, fe: 7.7, mg: 335, p: 860, k: 407, zn: 4.6, cu: 0.92, mn: 2.72, b1: 0.62, b3: 8.83, fol: 49 } },
    { id: 'linha', label: 'Linhaça (alsi)', soak: 2, tbsp: 10, moist: 7, n: { kcal: 534, carb: 28.9, prot: 18.3, fat: 42.2, sat: 3.7, mono: 7.5, poly: 28.7, fiber: 27.3, na: 30, ca: 255, fe: 5.7, mg: 392, p: 642, k: 813, zn: 4.3, cu: 1.22, mn: 2.48, b1: 1.64, b3: 3.08, fol: 87 } },
    { id: 'giras', label: 'Girassol', soak: 0, tbsp: 9, toast: 1, moist: 5, n: { kcal: 584, carb: 20, prot: 20.8, fat: 51.5, sat: 4.5, mono: 18.5, poly: 23.1, fiber: 8.6, na: 9, ca: 78, fe: 5.2, mg: 325, p: 660, k: 645, zn: 5.0, cu: 1.8, mn: 1.95, b1: 1.48, b3: 8.3, fol: 227 } },
    { id: 'abob', label: 'Abóbora', soak: 0, tbsp: 9, toast: 1, moist: 5, n: { kcal: 559, carb: 10.7, prot: 30.2, fat: 49, sat: 8.7, mono: 16, poly: 20.9, fiber: 6, na: 7, ca: 46, fe: 8.8, mg: 592, p: 1233, k: 809, zn: 7.8, cu: 1.34, mn: 4.54, b1: 0.27, b3: 4.99, fol: 58 } },
    { id: 'gerg', label: 'Gergelim (til)', soak: 0, tbsp: 9, toast: 1, moist: 5, n: { kcal: 573, carb: 23.5, prot: 17.7, fat: 49.7, sat: 7, mono: 18.8, poly: 21.8, fiber: 11.8, na: 11, ca: 975, fe: 14.6, mg: 351, p: 629, k: 468, zn: 7.8, cu: 4.1, mn: 2.46, b1: 0.79, b3: 4.5, fol: 97 } },
    { id: 'papo', label: 'Papoula (khus khus)', soak: 0, tbsp: 10, moist: 6, n: { kcal: 525, carb: 28.1, prot: 18, fat: 41.6, sat: 4.5, mono: 5.3, poly: 28.6, fiber: 19.5, na: 26, ca: 1438, fe: 9.8, mg: 347, p: 870, k: 719, zn: 10.2, cu: 1.63, mn: 6.7, b1: 0.85, b3: 0.96, fol: 82 } },
    { id: 'canh', label: 'Cânhamo (descascado)', soak: 0, tbsp: 10, moist: 5, n: { kcal: 553, carb: 8.7, prot: 31.6, fat: 48.8, sat: 4.6, mono: 5.4, poly: 38.1, fiber: 4, na: 5, ca: 70, fe: 7.95, mg: 700, p: 1650, k: 1200, zn: 9.9, cu: 1.6, mn: 7.6 } },
    { id: 'aveia', label: 'Aveia em flocos (jai)', soak: 1, tbsp: 6, moist: 9, n: { kcal: 379, carb: 67.7, prot: 13.2, fat: 6.5, sat: 1.1, mono: 2.2, poly: 2.5, fiber: 10.1, na: 6, ca: 52, fe: 4.3, mg: 138, p: 410, k: 362, zn: 3.6, cu: 0.6, mn: 4.9, b1: 0.76, b3: 1, fol: 32 } }
  ];
  const SESAME = SEEDS[4];

  /* ---- Variações: porcentagens sobre o peso da farinha (padaria) ----
     shape: 'loaf' = pão de forma até `piece` g de massa; 'unit' = peças de `piece` g.
     f1/f2: minutos da 1ª e 2ª fermentação a 26 °C. ddt: temperatura desejada da massa ao fim da sova. */
  const V = {
    basico: { pct: { agua: 65, ferm: 1.11, sal: 1.94 }, shape: 'loaf', piece: 700, f1: 60, f2: 30, ddt: 25, loss: 0.12, tw: ['pão', 'pães'], word: ['pão', 'pães'] },
    frances: { pct: { agua: 60, ferm: 1.5, sal: 2, acucar: 1, oleo: 2 }, shape: 'unit', piece: 70, f1: 60, f2: 40, ddt: 25, loss: 0.15, tw: ['pãozinho', 'pãezinhos'], word: ['pãozinho', 'pãezinhos'] },
    baguete: { pct: { agua: 68, ferm: 0.8, sal: 2 }, shape: 'unit', piece: 300, f1: 90, f2: 40, ddt: 24, loss: 0.18, tw: ['baguete', 'baguetes'], word: ['baguete', 'baguetes'] },
    hamburguer: { pct: { leite: 50, ovo: 12, acucar: 6, oleo: 6, ferm: 1.5, sal: 1.8, gergelim: 2, pincel: 4 }, shape: 'unit', piece: 80, f1: 75, f2: 45, ddt: 26, loss: 0.10, tw: ['pão', 'pães'], word: ['pão de hambúrguer', 'pães de hambúrguer'] },
    passas: { pct: { agua: 66, ferm: 1.25, sal: 1.9, acucar: 4, passas: 25, canela: 1 }, shape: 'loaf', piece: 750, f1: 75, f2: 45, ddt: 25, loss: 0.12, tw: ['pão', 'pães'], word: ['pão', 'pães'] },
    integral: { pct: { ferm: 1.11, sal: 1.94 }, shape: 'loaf', piece: 700, f1: 60, f2: 40, ddt: 25, loss: 0.12, tw: ['pão', 'pães'], word: ['pão', 'pães'] }
  };

  /* Catálogo dos ingredientes da família. cup: gramas por xícara; tsp: gramas por colher de chá rasa; tbsp: por colher de sopa rasa. */
  const ING = {
    branca: { name: 'Farinha de trigo branca (maida)', sub: 'sem fermento', moist: 13, cup: 120 },
    integral: { name: 'Farinha de trigo integral (atta)', sub: 'fina, de moagem em pedra ou de rolo', moist: 11, n: WHOLE_N, cup: 120 },
    agua: { name: 'Água (pani)', sub: '90% no início, 10% de reserva (1 g = 1 ml)', moist: 100 },
    soro: { name: 'Soro do iogurte', sub: 'toque no número e digite quantos ml você tem (1 ml ≈ 1 g); a água completa o resto', moist: 93, n: WHEY_N },
    leite: { name: 'Leite integral (doodh)', sub: 'na temperatura indicada no quadro do clima', moist: 88, n: MILK_N },
    ovo: { name: 'Ovo inteiro batido (anda)', sub: 'na massa; 1 ovo médio sem casca pesa cerca de 50 g', moist: 76, n: EGG_N, each: 50 },
    acucar: { name: 'Açúcar (cheeni)', moist: 0, n: SUGAR_N, tbsp: 12 },
    oleo: { name: 'Óleo vegetal (tel)', sub: 'girassol, canola ou soja', moist: 0, n: OIL_N, tbsp: 13, unit: 'g' },
    ferm: { name: 'Fermento biológico seco instantâneo', moist: 5, n: YEAST_N, tsp: 3 },
    sal: { name: 'Sal (namak)', moist: 0, n: SALT_N, tbsp: 14, tsp: 5 },
    passas: { name: 'Uva-passa (kishmish)', sub: 'escura ou clara; de molho 10 min em água e bem escorrida', moist: 15, n: RAISIN_N, tbsp: 10 },
    canela: { name: 'Canela em pó (dalchini)', moist: 10, n: CINN_N, tsp: 2.6 },
    gergelim: { name: 'Gergelim para cobrir (til)', sub: 'por cima, depois de pincelar', moist: 5, n: SESAME.n, tbsp: 9 },
    pincel: { name: 'Ovo para pincelar (anda)', sub: '1 ovo batido com 1 colher de sopa de água ou leite', moist: 76, n: EGG_N, each: 50 }
  };

  function calc(st) {
    const o = st.opts, vid = st.v || 'basico', v = V[vid];
    const integ = vid === 'integral';
    const f = integ ? Number(o.whole) / 100 : 0, sp = integ ? Number(o.seeds) / 100 : 0;
    const sel = integ ? SEEDS.filter(s => st.xs[s.id]) : [];
    const pct = Object.assign({}, v.pct);
    if (integ) pct.agua = 65 + 15 * f;
    if (vid === 'passas' && o.canela === 'sem') delete pct.canela;
    const useSoro = o.liq === 'soro' && vid !== 'hamburguer' && pct.agua > 0;
    if (useSoro) { pct.soro = pct.agua / WHEY_W; pct.agua = 0; }
    const mao = o.metodo === 'mao';

    /* clima */
    const env = st.env, places = ['sala', 'fora', 'forno', 'geladeira'];
    const auto = bestPlace(env, ['sala', 'fora', 'forno'], 24, 27);
    const place = env.place === 'auto' ? auto : env.place;
    const cold = place === 'geladeira';
    const warmPlace = cold ? auto : place;
    const T1 = placeTemp(env, place), T2 = placeTemp(env, warmPlace);
    let ym = 1, ymWhy = '';
    if (o.clima === 'on' && !cold) {
      if (T1 >= 33) { ym = 0.6; ymWhy = 'fermentação a ' + gfmt(T1) + ' °C'; }
      else if (T1 >= 30) { ym = 0.75; ymWhy = 'fermentação a ' + gfmt(T1) + ' °C'; }
      else if (T1 <= 21) { ym = 1.25; ymWhy = 'fermentação a ' + gfmt(T1) + ' °C'; }
    }
    if (cold) ym = o.clima === 'on' ? 0.75 : 1;
    if (o.prep === 'freeze') ym *= 1.5;
    const yk = o.yeast === 'dry' ? 1 : 3;

    /* quantidade: por farinha ou por massa pronta */
    const seedK = sel.length ? sp : 0;
    const soakK = sel.length ? sel.reduce((a, s) => a + s.soak, 0) / sel.length * sp : 0;
    let sumK = 0;
    Object.keys(pct).forEach(k => { if (k === 'pincel' || k === 'gergelim') return; sumK += (k === 'ferm' ? pct[k] * ym * yk : pct[k]) / 100; });
    const flour0 = o.base === 'total' ? st.amount / (1 + sumK + seedK + soakK) : st.amount;

    /* quantidades-base e edição nativa */
    const base = {};
    if (integ) { base.integral = flour0 * f; base.branca = flour0 - base.integral; } else base.branca = flour0;
    Object.keys(pct).forEach(k => { base[k] = flour0 * (k === 'ferm' ? pct[k] * ym * yk : pct[k]) / 100; });
    const seeds0 = sel.map(s => ({ s, g: flour0 * sp / sel.length }));
    const q = {};
    Object.keys(base).forEach(k => { q[k] = ovq(st, k, base[k]); });
    /* soro: o Julio digita quantos ml tem; a água completa a hidratação da receita */
    let needW = 0, soroSh = 0, soroMax = 0;
    if (useSoro) {
      needW = base.soro * WHEY_W; soroMax = base.soro;
      const comp = Math.max(0, needW - q.soro * WHEY_W);
      base.agua = comp; q.agua = st.soroW != null && isFinite(st.soroW) ? Number(st.soroW) : ovq(st, 'agua', comp);
      soroSh = Math.min(1, q.soro * WHEY_W / Math.max(1, needW));
    }
    const seeds = seeds0.map(x => { const g = ovq(st, 's_' + x.s.id, x.g); return { s: x.s, g, g0: x.g, soak: g * x.s.soak }; });
    const soakW = seeds.reduce((a, x) => a + x.soak, 0), seedTotal = seeds.reduce((a, x) => a + x.g, 0);
    const flour = (q.branca || 0) + (q.integral || 0);
    const yeastDry = (q.ferm || 0) / yk;
    let total = soakW + seedTotal;
    Object.keys(q).forEach(k => { if (k !== 'pincel' && k !== 'gergelim') total += q[k]; });

    /* equipamento e lotes */
    const eff = flour * (1 + 0.2 * f) + 0.5 * seedTotal + ((q.ovo || 0) + (q.leite || 0)) * 0.1;
    const cap = mao ? 1000 : 1200;
    const lots = eff > cap ? Math.ceil(eff / (mao ? 1000 : 800)) : 1;
    const tier = mao ? (lots > 1 ? 'split' : 'hand') : eff < 250 ? 'small' : eff <= 900 ? 'ok' : eff <= 1200 ? 'limit' : 'split';
    const perFlour = flour / lots;
    let pieces, pieceW;
    if (v.shape === 'loaf') { pieces = Math.max(1, Math.ceil(total / v.piece)); pieceW = total / pieces; }
    else { pieces = Math.max(1, Math.round(total / v.piece)); pieceW = total / pieces; }

    /* sova */
    let knead;
    if (mao) knead = vid === 'hamburguer' ? [12, 15] : vid === 'baguete' ? [6, 8] : [10, 12];
    else knead = perFlour <= 300 ? [6, 8] : perFlour <= 600 ? [8, 10] : [10, 12];
    if (!mao && vid === 'hamburguer') knead = [knead[0] + 2, knead[1] + 2];
    if (!mao && vid === 'baguete') knead = [Math.max(5, knead[0] - 2), knead[1] - 2];
    const friction = mao ? 3 : 9;

    /* tempos */
    const clampF = x => Math.max(0.35, Math.min(3, x));
    const ff1 = clampF(fermFactor(T1, 26, 8) / ym * (o.prep === 'freeze' ? 1.5 : 1)), ff2 = clampF(fermFactor(T2, 26, 8) / Math.min(ym, 1.25));
    const sk = 1 + 0.15 * soroSh; /* soro ácido deixa a fermentação um pouco mais lenta */
    const t1 = cold ? null : r5(v.f1 * ff1 * sk * (integ && f >= 0.5 ? 1.15 : 1));
    const t2 = r5(v.f2 * ff2 * sk * (o.prep === 'freeze' ? 2.5 : 1));
    const wt = waterTemp(v.ddt, env.room, env.room, friction);

    /* forno */
    let oven;
    if (vid === 'frances') oven = { T: 220, steam: [8, 10], finish: [8, 12] };
    else if (vid === 'baguete') oven = { T: 240, steam: [12, 15], finish: [10, 15] };
    else if (vid === 'hamburguer') oven = { T: 190, steam: null, finish: [14, 18] };
    else {
      const st0 = pieceW < 300 ? [10, 15] : [15, 20];
      let fin = pieceW < 300 ? [10, 15] : pieceW < 450 ? [15, 25] : [20, 30];
      if (integ && (f >= 0.5 || sp >= 0.15)) fin = [fin[0] + 5, fin[1] + 5];
      oven = { T: vid === 'passas' ? 220 : 250, steam: st0, finish: fin };
    }
    if (soroSh >= 0.5) oven = Object.assign({}, oven, { T: oven.T - 10 }); /* a lactose do soro doura a casca mais rápido */
    const auto1 = integ ? (f >= 0.8 ? 30 : f >= 0.5 ? 20 : 10) : 10;
    const soakMin = seeds.some(x => x.s.id === 'linha' || x.s.id === 'aveia') ? 30 : 20;
    const kmid = (knead[0] + knead[1]) / 2;
    const plan = 2 + auto1 + kmid + (t1 || 0) + 10 + t2 + 10 + (oven.steam ? oven.steam[1] : 0) + oven.finish[1] + 30 + (lots - 1) * (2 + kmid);
    return { vid, v, o, f, sp, sel, seeds, seedTotal, soakW, q, base, flour, yeastDry, total, eff, lots, tier, perFlour, pieces, pieceW, knead, mao, friction,
      env, places, auto, place, cold, warmPlace, T1, T2, ym, ymWhy, t1, t2, wt, oven, auto1, soakMin, plan, integ,
      useSoro, soroSh, soroMax, needW, eve: o.prep === 'eve', freeze: o.prep === 'freeze', fresh: o.yeast === 'fresh', word: v.word };
  }

  function hh(c, id, x) {
    const I = ING[id];
    if (I.cup && x >= 60) return '≈ ' + spoon(x / I.cup, 'xícara de chá', 'xícaras de chá');
    if (I.each) return '≈ ' + spoon(x / I.each, 'ovo', 'ovos');
    if (id === 'ferm') return c.fresh || x > 12 ? '' : '≈ ' + spoon(x / I.tsp, 'colher de chá rasa', 'colheres de chá rasas');
    if (I.tsp && x < 6) return '≈ ' + spoon(x / I.tsp, 'colher de chá rasa', 'colheres de chá rasas');
    if (I.tbsp && x <= 60) return '≈ ' + spoon(x / I.tbsp, 'colher de sopa rasa', 'colheres de sopa rasas');
    return '';
  }

  function rows(c) {
    const L = c.lots, out = [];
    const order = ['branca', 'integral', 'soro', 'agua', 'leite', 'ovo', 'acucar', 'oleo', 'ferm', 'sal', 'passas', 'canela'];
    order.forEach(id => {
      if (c.base[id] == null || (c.base[id] < 0.05 && !(id === 'branca' || id === 'integral') && !(id === 'agua' && c.useSoro))) return;
      if ((id === 'branca' || id === 'integral') && c.base[id] < 0.5) return;
      const I = ING[id], num = c.q[id];
      let name = I.name, sub = I.sub || '';
      if (id === 'ferm') { name = c.fresh ? 'Fermento biológico fresco' : I.name; sub = (c.fresh ? 'três vezes a quantidade do seco. ' : '') + (c.ym !== 1 ? 'Já ajustado: ' + (c.freeze ? 'massa congelada (+50%)' : '') + (c.freeze && c.ymWhy ? ' e ' : '') + (c.ymWhy || (c.cold ? 'fermentação lenta na geladeira' : '')) : ''); }
      if (id === 'agua' && c.useSoro) sub = 'completa o soro: ' + gfmt(c.needW) + ' g de água no total da receita';
      else if (id === 'agua' && c.eve) sub = '90% no pote, 10% em um copo de reserva (1 g = 1 ml)';
      out.push({ id, name, sub: sub.trim(), orig: c.base[id], num, u: 'g', vs: gfmt(num) + ' g', ps: gfmt(num / L) + ' g', v: num, p: num / L, h: hh(c, id, num / L) });
    });
    c.seeds.forEach(x => {
      const p = x.g / L;
      out.push({ id: 's_' + x.s.id, name: x.s.label, tag: 'Semente', sub: x.s.soak > 0 ? 'vai de molho com ' + gfmt(x.soak / L) + ' g de água' : x.s.toast ? 'tostar de leve antes' : 'seca, direto na massa',
        orig: x.g0, num: x.g, u: 'g', vs: gfmt(x.g) + ' g', ps: gfmt(p) + ' g', v: x.g, p, h: p <= 60 ? '≈ ' + spoon(p / x.s.tbsp, 'colher de sopa', 'colheres de sopa') : '' });
    });
    if (c.soakW > 0.5) out.push({ id: 'molho', noedit: true, name: 'Água do molho das sementes', tag: 'Semente', sub: 'entra além da água da massa', vs: gfmt(c.soakW) + ' g', ps: gfmt(c.soakW / L) + ' g', v: c.soakW, p: c.soakW / L });
    ['gergelim', 'pincel'].forEach(id => {
      if (c.base[id] == null) return;
      const I = ING[id], num = c.q[id];
      out.push({ id, name: I.name, tag: 'Acabamento', sub: I.sub, orig: c.base[id], num, u: 'g', vs: gfmt(num) + ' g', ps: gfmt(num) + ' g', v: num, p: num, h: hh(c, id, num) });
    });
    return out;
  }

  function verdicts(c) {
    const out = [], lotG = nf0.format(c.perFlour);
    const m = {
      small: ['warn', 'Atenção', 'Pouca massa para o gancho', 'Com tão pouca farinha o gancho pode girar sem alcançar a massa. Pare e raspe a tigela a cada 2 minutos, ou escolha “À mão”.'],
      ok: ['good', 'Tranquilo', 'Quantidade confortável para a batedeira', 'Cabe bem em tigela de 4 a 5 litros. Confira no manual o limite de farinha da sua batedeira.'],
      limit: ['warn', 'No limite', 'Quase a capacidade da batedeira', 'Só em tigela de 6 litros ou mais, sempre na velocidade 2. Fique ao lado e, se o motor esquentar, divida em dois lotes.'],
      split: ['crit', 'Divida', 'Faça ' + c.lots + ' lotes de ' + lotG + ' g de farinha', c.mao ? 'À mão, mais de 1 kg de farinha cansa e a massa esquenta. Sove cada lote em separado; as etapas seguintes seguem juntas.' : 'Esta quantidade passa do que a batedeira aguenta. Misture e sove cada lote em separado; as etapas seguintes seguem juntas.'],
      hand: ['good', 'À mão', 'Sova na bancada', 'Bancada limpa e seca, sem farinha extra. Massa mole gruda no começo: use o raspador e insista, ela fica lisa com a sova.']
    }[c.tier];
    out.push({ cls: m[0], pill: m[1], title: m[2], desc: m[3] });
    if (c.integ) {
      const w = Math.round(c.f * 100);
      if (w >= 70) out.push({ cls: 'warn', pill: 'Miolo denso', title: w + '% de farinha integral', desc: 'O farelo corta o glúten e o pão sobe menos: espere miolo mais compacto. Para um pão mais macio, fique entre 30% e 50%.' });
      else if (w >= 30) out.push({ cls: 'good', pill: 'Equilibrado', title: w + '% de farinha integral', desc: 'Boa faixa para sabor e fibra sem perder muito volume. A água sobe junto com a integral.' });
      if (c.sp > 0 && !c.sel.length) out.push({ cls: 'warn', pill: 'Sementes', title: 'Marque ao menos uma semente', desc: 'Você escolheu uma porcentagem de sementes, mas nenhuma está marcada no quadro “Sementes”.' });
      else if (c.sp >= 0.25) out.push({ cls: 'warn', pill: 'Muita semente', title: nf0.format(c.sp * 100) + '% do peso da farinha em sementes', desc: 'Acima de 20% a massa fica pesada e o pão esfarela. Em pão fofo, 10% a 15% é o ponto mais seguro.' });
    }
    if (c.vid === 'hamburguer') out.push({ cls: 'warn', pill: 'Programa de saúde', title: 'Massa enriquecida com óleo e açúcar', desc: 'Cada pão leva cerca de ' + gfmt((c.q.oleo || 0) / c.pieces) + ' g de óleo, dentro do limite de 5 ml por porção. O tradicional usa manteiga; aqui fica o óleo, pela regra da família.' });
    return out;
  }

  function climate(c) {
    const e = c.env, out = [], tips = [];
    const lo = 24, hi = 27;
    const room = e.room;
    if (room > 30) out.push({ cls: 'crit', pill: 'Sala quente', title: 'Sala a ' + gfmt(room) + ' °C', desc: 'Acima de 30 °C a massa passa do ponto rápido e o pão fica com gosto de álcool e miolo aberto demais. Use água gelada, menos fermento e confira a massa antes do tempo.' });
    else if (room > hi) out.push({ cls: 'warn', pill: 'Sala morna', title: 'Sala a ' + gfmt(room) + ' °C', desc: 'Um pouco acima do ideal (24 a 27 °C). A fermentação anda mais rápida: os tempos abaixo já estão encurtados.' });
    else if (room < 20) out.push({ cls: 'warn', pill: 'Sala fria', title: 'Sala a ' + gfmt(room) + ' °C', desc: 'Abaixo de 20 °C a massa demora. Use água morna e fermente no forno desligado com a luz acesa.' });
    else if (room < lo) out.push({ cls: 'good', pill: 'Fresca', title: 'Sala a ' + gfmt(room) + ' °C', desc: 'Um pouco abaixo do ideal: a massa demora mais, e ganha sabor. Os tempos abaixo já estão alongados.' });
    else out.push({ cls: 'good', pill: 'Ideal', title: 'Sala a ' + gfmt(room) + ' °C', desc: 'Faixa ideal para a massa (24 a 27 °C).' });

    const so = c.useSoro && c.q.soro > 0.5, soOnly = so && !(c.q.agua > 0.5);
    const wt = c.wt, lt = c.vid === 'hamburguer' || soOnly, liq = c.vid === 'hamburguer' ? 'Leite' : soOnly ? 'Soro' : so ? 'Soro e água' : 'Água', a = (m, f) => lt ? m : f;
    let wtxt;
    if (wt <= 3) wtxt = liq + ' <b>' + a('gelado', 'gelada') + ' com gelo (0 a 3 °C)</b>. A conta pede ' + gfmt(wt) + ' °C: mesmo assim a massa pode passar de ' + c.v.ddt + ' °C, então deixe a farinha 30 minutos na geladeira antes' + (c.mao ? '' : ' e sove na velocidade mais baixa') + '.';
    else if (wt <= 12) wtxt = liq + ' <b>' + a('gelado', 'gelada') + ' da geladeira, a cerca de ' + nf0.format(wt) + ' °C</b>.';
    else if (wt <= 22) wtxt = liq + ' <b>' + a('fresco', 'fresca') + ', a cerca de ' + nf0.format(wt) + ' °C</b> (meio a meio da torneira com gelada).';
    else if (wt <= 38) wtxt = liq + ' <b>' + a('morno', 'morna') + ', a cerca de ' + nf0.format(wt) + ' °C</b>.';
    else wtxt = liq + ' <b>' + a('morno', 'morna') + ', no máximo 38 °C</b> (a conta pede ' + nf0.format(wt) + ' °C; acima de 40 °C o fermento morre). Fermente em lugar mais quente.';
    tips.push(wtxt + ' Conta: massa a ' + c.v.ddt + ' °C ao fim da sova, sala e farinha a ' + gfmt(room) + ' °C, aquecimento ' + (c.mao ? 'da sova à mão (~3 °C)' : 'da batedeira (~9 °C)') + '.');
    if (c.ym !== 1 && !c.freeze && !c.cold) tips.push('Fermento ' + (c.ym < 1 ? 'reduzido em ' + nf0.format((1 - c.ym) * 100) + '%' : 'aumentado em ' + nf0.format((c.ym - 1) * 100) + '%') + ' pela ' + c.ymWhy + '. Já está na tabela. Para usar a receita sem ajuste, escolha “Ajustar fermento ao clima: Não”.');
    const P = PLACES[c.place];
    if (c.cold) tips.push('1ª fermentação <b>na geladeira, de 8 a 16 horas</b> (de um dia para o outro). Fermento ' + (c.ym < 1 ? 'reduzido em 25% para não passar do ponto' : 'normal') + '. Depois, a 2ª fermentação ' + PLACES[c.warmPlace].label.toLowerCase() + ' (' + gfmt(c.T2) + ' °C): <b>' + hmin(c.t2) + '</b>.');
    else tips.push('1ª fermentação ' + P.label.toLowerCase() + ' (' + gfmt(c.T1) + ' °C): <b>' + hmin(c.t1) + '</b>. 2ª fermentação: <b>' + hmin(c.t2) + '</b>. A referência é ' + hmin(c.v.f1) + ' e ' + hmin(c.v.f2) + ' a 26 °C.');
    if (c.place === 'fora') tips.push('Do lado de fora: na sombra, tigela bem coberta e longe de formigas. Sol direto mata o fermento na superfície.');
    if (c.place === 'forno') tips.push('Forno desligado com a luz acesa: ' + P.note + '. Tire a massa antes de ligar o forno para pré-aquecer.');
    if (c.T1 >= 33 && !c.cold) out.push({ cls: 'crit', pill: 'Quente demais', title: 'Fermentar a ' + gfmt(c.T1) + ' °C', desc: 'O fermento dispara e a massa azeda. Prefira o lugar mais fresco da casa (ar-condicionado) ou a fermentação lenta na geladeira.' });
    if (c.place !== c.auto && c.env.place !== 'auto' && !c.cold) tips.push('Sugestão do cartão: ' + PLACES[c.auto].label.toLowerCase() + ' (' + gfmt(placeTemp(e, c.auto)) + ' °C), que fica mais perto de 24 a 27 °C.');
    return { out, tips };
  }

  function steps(c) {
    const L = c.lots, kn = c.knead, p = x => x / L, q = c.q, vid = c.vid;
    const lotNote = L > 1 ? '<p class="lotnote">Montagem e sova: repita para cada um dos ' + L + ' lotes, com os valores por lote.</p>' : '';
    const liq = q.leite != null ? 'leite' : (c.useSoro && q.soro > 0.5 ? (q.agua > 0.5 ? 'soro e água' : 'soro') : 'água'), liqG = q.leite != null ? q.leite : (q.agua || 0) + (c.useSoro ? q.soro || 0 : 0);
    const w90 = p(liqG) * 0.9, w10 = p(liqG) * 0.1;
    const s = [];
    const tool = c.mao ? '<li>Tigela grande e raspador de massa. Bancada limpa e seca.</li>' : '<li>Encaixe o <b>gancho de massa</b> (espiral ou em C). Não use a pá chata nem o batedor de claras.</li>';
    const flours = (q.branca > 0.5 ? '<li>Farinha branca: <b>' + gfmt(p(q.branca)) + ' g</b>.</li>' : '') + (q.integral > 0.5 ? '<li>Farinha integral: <b>' + gfmt(p(q.integral)) + ' g</b>.</li>' : '');
    const dryExtra = (q.acucar ? '<li>Açúcar: <b>' + gfmt(p(q.acucar)) + ' g</b>.</li>' : '') + (q.canela ? '<li>Canela: <b>' + gfmt(p(q.canela)) + ' g</b>, misturada à farinha.</li>' : '');
    const yeastSalt = '<li>Fermento (<b>' + gfmt(p(q.ferm)) + ' g</b>) de um lado e sal (<b>' + gfmt(p(q.sal)) + ' g</b>) do lado oposto, sem se tocarem.</li>';

    const toast = c.seeds.filter(x => x.s.toast).map(x => x.s.label.toLowerCase());
    if (c.soakW > 0.5) s.push({ id: 'molho', title: c.eve ? 'Hoje à noite: molho das sementes' : 'Molho das sementes', body: '<ul>' +
      c.seeds.filter(x => x.s.soak > 0).map(x => '<li><b>' + x.s.label + '</b>: ' + gfmt(p(x.g)) + ' g com ' + gfmt(p(x.soak)) + ' g de água</li>').join('') +
      '<li>Misture, tampe' + (c.eve ? ' e leve à geladeira até de manhã' : ' e deixe <b>' + c.soakMin + ' minutos</b>') + '. Esta água não sai da água da massa.</li></ul>',
      timers: c.eve ? [] : [{ id: 'molho', label: 'Molho das sementes', secs: c.soakMin * 60 }] });
    if (toast.length) s.push({ id: 'tosta', title: 'Tostar as sementes', body: '<ul><li>Frigideira seca, fogo <b>baixo</b>, 3 a 5 minutos mexendo: ' + toast.join(', ') + '.</li><li>Esfrie num prato antes de usar.</li></ul>' });
    if (q.passas) s.push({ id: 'passas', title: 'Hidratar as passas', body: '<ul><li>Cubra <b>' + gfmt(q.passas) + ' g</b> de uva-passa com água morna por <b>10 minutos</b>. Escorra e seque bem no papel-toalha.</li><li>Passa seca rouba água da massa e queima na casca.</li></ul>', timers: [{ id: 'passas', label: 'Molho das passas', secs: 600 }] });

    if (c.eve) {
      s.push({ id: 'vespera', title: 'Hoje à noite: pesar e montar a tigela', body: (L > 1 ? '<p class="lotnote">Monte cada lote numa vasilha própria, bem coberta.</p>' : '') + '<ul>' + tool + flours + dryExtra +
        (c.fresh ? '<li>Sal (<b>' + gfmt(p(q.sal)) + ' g</b>) de um lado. O fermento fresco (<b>' + gfmt(p(q.ferm)) + ' g</b>) dorme na geladeira, não na tigela.</li>' : yeastSalt) +
        '<li>Líquidos (' + liq + (q.ovo ? ', ovo' : '') + (q.oleo ? ', óleo' : '') + ') ficam para amanhã' + (q.leite != null || q.ovo ? ', na geladeira' : '') + '.</li>' +
        '<li>Cubra a tigela bem justo. Seca, a mistura aguenta a noite fora da geladeira.</li></ul>' });
    } else {
      s.push({ id: 'mont', title: 'Montar a tigela', body: lotNote + '<ul>' + tool + flours + dryExtra + yeastSalt + '</ul>' });
    }
    s.push({ id: 'liq', title: liq === 'leite' ? 'Temperatura do leite' : 'Temperatura da água', body: '<ul><li>' + climate(c).tips[0] + '</li><li>Meça com o termômetro. Nunca passe de <b>40 °C</b>.</li></ul>' });
    const wet = '<li>' + (c.mao ? 'Faça um buraco no meio dos secos e despeje' : 'Velocidade 1 (mexer). Com a batedeira ligada, despeje em fio') + ' <b>' + gfmt(w90) + ' g</b> de ' + liq + (q.ovo ? ' e <b>' + gfmt(p(q.ovo)) + ' g</b> de ovo batido' : '') + '.</li>';
    s.push({ id: 'mist', title: 'Misturar e descansar (autólise)', body: '<ul>' + wet +
      '<li>' + (c.mao ? 'Misture com a mão em garra ou com uma colher de pau' : 'Misture 1 a 2 minutos') + ', até não sobrar farinha seca. Se faltar, junte a reserva (<b>' + gfmt(w10) + ' g</b>) aos poucos.</li>' +
      (c.soakW > 0.5 ? '<li>Junte o gel das sementes de molho.</li>' : '') +
      '<li>Cubra e descanse <b>' + c.auto1 + ' minutos</b>.' + (q.oleo ? ' O óleo entra só depois, na sova.' : '') + '</li></ul>', timers: [{ id: 'autolise', label: 'Autólise', secs: c.auto1 * 60 }] });
    const oilIn = q.oleo ? '<li>Depois de 3 minutos de sova, junte o óleo (<b>' + gfmt(p(q.oleo)) + ' g</b>) aos poucos, até a massa absorver.</li>' : '';
    const hardSeeds = c.seeds.filter(x => x.s.soak === 0);
    const seedIn = hardSeeds.length ? '<li>No último minuto, junte as sementes secas: ' + hardSeeds.map(x => x.s.label.toLowerCase() + ' (' + gfmt(p(x.g)) + ' g)').join(', ') + '.</li>' : '';
    const raisIn = q.passas ? '<li>No fim, abra a massa, espalhe as passas e dobre algumas vezes até distribuir. Na batedeira, 30 segundos na velocidade 1.</li>' : '';
    if (c.mao) s.push({ id: 'sova', title: 'Sovar à mão', body: '<ul><li>Vire a massa na bancada, <b>sem farinha extra</b>. Empurre com a base da mão, dobre de volta, gire um quarto de volta e repita, por <b>' + kn[0] + ' a ' + kn[1] + ' minutos</b>.</li>' +
      (vid === 'hamburguer' || vid === 'baguete' ? '<li>Massa mole e grudenta: levante, bata na bancada e dobre (sova francesa). Use o raspador; ela firma com o tempo.</li>' : '') + oilIn + seedIn + raisIn +
      '<li>Ponto: lisa e elástica. Teste da janela: estique um pedacinho; se formar película fina sem rasgar, está pronta.</li></ul>', timers: [{ id: 'sova', label: 'Sova à mão', secs: kn[0] * 60 }] });
    else s.push({ id: 'sova', title: 'Sovar na batedeira', body: '<ul><li>Gancho na <b>velocidade 2</b> por <b>' + kn[0] + ' a ' + kn[1] + ' minutos</b>. Velocidade alta esquenta a massa e força o motor.</li>' + oilIn + seedIn + raisIn +
      '<li>Se a massa subir pelo gancho, desligue e empurre para baixo.</li><li>Ponto: lisa, elástica, solta das laterais. Teste da janela.</li>' +
      (c.tier === 'small' ? '<li>Pouca massa: pare e raspe a tigela a cada 2 minutos.</li>' : '') + '<li>Não saia de perto: a batedeira pode “caminhar” na bancada.</li></ul>', timers: [{ id: 'sova', label: 'Sova (limite inferior)', secs: kn[0] * 60 }] });

    const P1 = PLACES[c.place];
    if (c.cold) s.push({ id: 'f1', title: '1ª fermentação lenta na geladeira', body: '<ul><li>Bola de massa num pote untado com tampa, com espaço para dobrar.</li><li>Geladeira por <b>8 a 16 horas</b>. De manhã, deixe <b>1 hora</b> fora antes de modelar.</li></ul>', timers: [{ id: 'aclim', label: 'Tirar da geladeira e aclimatar', secs: 3600 }] });
    else s.push({ id: 'f1', title: '1ª fermentação', body: '<ul><li>Bola com o lado liso para cima, na tigela coberta, ' + P1.label.toLowerCase() + ' (' + gfmt(c.T1) + ' °C).</li><li>Cerca de <b>' + hmin(c.t1) + '</b>, até dobrar de tamanho. Confira aos ' + hmin(c.t1 * 0.75) + '.</li>' +
      (vid === 'baguete' ? '<li>Faça <b>3 dobras</b> a cada ' + hmin(c.t1 / 4) + ': puxe uma borda da massa para cima e dobre sobre o centro, nos quatro lados.</li>' : '') + '</ul>', timers: [{ id: 'f1', label: '1ª fermentação', secs: c.t1 * 60 }] });

    const piecesTxt = c.pieces > 1 ? '<li>Divida em <b>' + c.pieces + ' partes de cerca de ' + nf0.format(c.pieceW) + ' g</b>, pesando na balança.</li>' : '';
    let shape;
    if (vid === 'frances') shape = '<li>Boleie cada parte, descanse 10 minutos coberta, achate num retângulo e enrole bem apertado, como um charuto de 12 a 14 cm, com pontas mais finas.</li><li>Emenda para baixo na assadeira, 5 cm entre eles.</li>';
    else if (vid === 'baguete') shape = '<li>Pré-modele cada parte num cilindro frouxo e descanse 15 minutos.</li><li>Achate, dobre o terço de cima ao centro, depois o de baixo, e sele. Role com as duas mãos do centro para as pontas até uns 35 a 40 cm (ou o comprimento da assadeira).</li><li>Deixe sobre um pano enfarinhado dobrado em sanfona (couche) ou numa assadeira para baguete.</li>';
    else if (vid === 'hamburguer') shape = '<li>Boleie cada parte bem lisa, rolando sob a palma em concha.</li><li>Na assadeira com papel, achate cada bola até uns 9 cm de diâmetro, com 6 cm entre elas.</li>';
    else shape = '<li>Unte a forma (pão de forma) ou a assadeira.</li><li>Pressione a massa num retângulo, dobre a base ao centro e as laterais, enrole a partir da ponta e sele a emenda com os polegares.</li><li>Arraste o rolo na bancada para dar tensão na superfície.</li>';
    s.push({ id: 'mod', title: c.pieces > 1 ? 'Dividir e modelar' : 'Modelar', body: '<ul>' + piecesTxt + shape + '</ul>', timers: vid === 'frances' || vid === 'baguete' ? [{ id: 'pre', label: 'Descanso antes de modelar', secs: vid === 'baguete' ? 900 : 600 }] : [] });

    if (c.freeze) s.push({ id: 'cong', title: 'Congelar a massa modelada', body: '<ul><li>Congele as peças <b>sem cobrir</b> por 1 a 2 horas, até firmar.</li><li>Passe um fio de óleo, embrulhe em filme e guarde em saco bem fechado. Até <b>3 a 4 semanas</b>.</li>' +
      '<li>Na véspera de assar, passe para a <b>geladeira</b> (8 a 12 horas).</li><li>No dia: forma untada, coberta, e siga a 2ª fermentação abaixo. Massa fria demora mais: o tempo já está alongado.</li></ul>' +
      '<p class="tip">O fermento já está com 50% a mais, porque o congelamento mata parte dele.</p>' });

    const P2 = PLACES[c.warmPlace];
    s.push({ id: 'f2', title: '2ª fermentação e forno', body: '<ul><li>Cubra e deixe ' + P2.label.toLowerCase() + ' (' + gfmt(c.T2) + ' °C) por cerca de <b>' + hmin(c.t2) + '</b>. Ponto: cresceu uns 70% e a marca do dedo volta devagar.</li>' +
      '<li>Ligue o forno ' + (c.t2 > 30 ? 'nos últimos 30 minutos' : 'agora') + ' para pré-aquecer: <b>' + c.oven.T + ' °C</b>, resistências de <b>cima e de baixo</b>' + (c.oven.steam ? ', com a assadeira do vapor já dentro, no fundo' : '') + '. Cada fase do forno está no passo “Assar”.</li>' +
      (c.place === 'forno' || c.warmPlace === 'forno' ? '<li>Tire a massa do forno antes de ligá-lo.</li>' : '') + '</ul>', timers: [{ id: 'f2', label: '2ª fermentação', secs: c.t2 * 60 }] });

    if (vid === 'hamburguer') s.push({ id: 'pinc', title: 'Pincelar e cobrir', body: '<ul><li>Pincele de leve com o ovo batido (<b>' + gfmt(q.pincel) + ' g</b>; sobra um pouco).</li><li>Espalhe o gergelim (<b>' + gfmt(q.gergelim) + ' g</b>, cerca de ' + gfmt(q.gergelim / c.pieces) + ' g por pão).</li></ul>' });
    else s.push({ id: 'vapor', title: 'Vapor e corte', body: '<ul><li>Borrifador com água à mão, ou uma assadeira com panos de prato encharcados de água fervendo no fundo do forno.</li>' +
      (vid === 'frances' ? '<li>Um corte raso no comprimento de cada pãozinho, com lâmina inclinada a 30°.</li>' : vid === 'baguete' ? '<li>3 a 5 cortes diagonais e sobrepostos, com lâmina inclinada a 30°, uns 0,5 cm de fundo.</li>' : '<li>Um corte contínuo de ponta a ponta, uns 0,5 cm de fundo.</li>') +
      '<li>Leve ao forno, borrife água dentro e feche rápido.</li></ul>' });
    const ov = c.oven;
    const gr = c.v.shape === 'loaf' ? 'de baixo' : 'do meio';
    const fz = ov.steam ? [{ f: 'Pré-aquecer', T: ov.T, r: 'cb', min: '30 min' }, { f: 'Com vapor (o pão cresce)', T: ov.T, r: 'b', min: ov.steam[0] + ' a ' + ov.steam[1] + ' min' }, { f: 'Sem vapor (dourar a casca)', T: ov.T, r: 'cb', min: ov.finish[0] + ' a ' + ov.finish[1] + ' min' }]
      : [{ f: 'Pré-aquecer', T: ov.T, r: 'cb', min: '20 min' }, { f: 'Assar', T: ov.T, r: 'b', min: Math.max(5, ov.finish[0] - 5) + ' a ' + Math.max(6, ov.finish[1] - 5) + ' min' }, { f: 'Dourar o topo', T: ov.T, r: 'cb', min: 'os últimos 5 min' }];
    s.push({ id: 'asse', title: 'Assar', body: '<ul>' + FORNO(fz, { grade: gr, nota: 'Se o topo dourar antes da hora, volte para só a de baixo ou cubra com papel-alumínio.' }) + (ov.steam ? '<li>Com vapor: <b>' + ov.steam[0] + ' a ' + ov.steam[1] + ' minutos</b>. Depois tire os panos.</li><li>Sem vapor: mais <b>' + ov.finish[0] + ' a ' + ov.finish[1] + ' minutos</b>, até dourar bem.</li>'
      : '<li><b>' + ov.T + ' °C</b> por <b>' + ov.finish[0] + ' a ' + ov.finish[1] + ' minutos</b>, até dourar. Sem vapor.</li>') +
      '<li>Pronto quando soa oco ao bater por baixo' + (c.v.shape === 'loaf' ? ' (ou 95 °C no centro)' : '') + '.</li>' +
      (vid === 'passas' ? '<li>Com açúcar e passas a casca escurece antes: se dourar cedo, cubra com papel-alumínio.</li>' : '') + '</ul>',
      timers: ov.steam ? [{ id: 'vap', label: 'Fase com vapor', secs: ov.steam[0] * 60 }, { id: 'fim', label: 'Fase de douramento', secs: ov.finish[0] * 60 }] : [{ id: 'fim', label: 'Forno', secs: ov.finish[0] * 60 }] });
    s.push({ id: 'esfria', title: 'Esfriar antes de cortar', body: '<ul><li>Sobre uma grade por no mínimo <b>' + (c.v.shape === 'loaf' ? '30' : '15') + ' minutos</b>. Cortar quente deixa o miolo grudento.</li>' +
      (vid === 'hamburguer' ? '<li>Para casca macia, cubra com um pano enquanto esfria.</li>' : '') + '</ul>', timers: [{ id: 'esfria', label: 'Esfriamento', secs: (c.v.shape === 'loaf' ? 30 : 15) * 60 }] });
    return s;
  }

  const SEED_ITEMS = SEEDS.map(s => ({ id: s.id, label: s.label }));
  const pctChoices = (a, sfx) => a.map(x => ({ id: String(x), label: x + sfx }));

  RECIPES.push({
    id: 'pao',
    meta: { cat: 'Panificação', tipo: 'Pães', ativo: 30, pas: 160, main: ['Farinha de trigo'], eq: 'Batedeira orbital ou à mão', minOpts: {} },
    family: 'Pão',
    title: 'Pão',
    ovNative: true,
    menuDesc: 'Uma massa-base (farinha, água, fermento e sal) e suas variações. De 100 g a 2 kg de farinha.',
    lede: 'Todas as variações partem da mesma base: farinha, água, fermento e sal. A variação muda as proporções, o formato e o forno.',
    variantsTitle: 'Qual pão hoje?',
    variants: [
      { id: 'basico', label: 'Pão básico', short: 'farinha, água, fermento, sal', desc: 'A base pura: 65% de água, 1,1% de fermento seco e 1,9% de sal sobre a farinha. Um pão de forma ou de assadeira, casca crocante.' },
      { id: 'frances', label: 'Pão francês', short: 'pãezinhos de 70 g', desc: 'Base com menos água (60%), um pouco de açúcar e óleo para casca fina e miolo leve. Pãezinhos com pestana, forno a 220 °C com vapor.' },
      { id: 'baguete', label: 'Baguete', short: 'mais água, menos fermento', desc: 'Base com 68% de água e menos fermento, fermentação longa com dobras. Peças de 300 g, forno a 240 °C com vapor.' },
      { id: 'hamburguer', label: 'Pão de hambúrguer', short: 'leite, ovo, gergelim', desc: 'Base enriquecida: leite no lugar da água, ovo, açúcar e óleo. Pães macios de 80 g, pincelados e com gergelim, forno a 190 °C sem vapor.' },
      { id: 'passas', label: 'Pão com uva-passa', short: 'passas e canela', desc: 'Base com 25% de uva-passa hidratada, um toque de açúcar e canela (opcional). Pão de forma, forno a 220 °C.' },
      { id: 'integral', label: 'Integral com sementes', short: '0 a 100% integral', desc: 'Mistura farinha branca e integral na proporção que você escolher e sementes à vontade. A água sobe com a integral; sementes que incham vão de molho.', xs: ['linha', 'giras', 'gerg'] }
    ],
    amount: {
      label: o => (o.base === 'total' ? 'Quantidade de massa crua' : 'Quantidade de farinha'),
      alt: { opt: 'base', on: 'total', off: 'flour', label: 'Massa crua', main: 'Farinha', fin: 'Pão assado' },
      min: 100, max: 2000, step: 50, def: 500, unit: 'g',
      ticks: ['100 g', '500 g', '1 kg', '1,5 kg', '2 kg']
    },
    options: [
      optMetodo('bat'),
      { id: 'yeast', label: 'Fermento', choices: [{ id: 'dry', label: 'Seco instantâneo' }, { id: 'fresh', label: 'Fresco' }], def: 'dry' },
      { id: 'prep', label: 'Preparo', choices: [{ id: 'same', label: 'Mesmo dia' }, { id: 'eve', label: 'Véspera' }, { id: 'freeze', label: 'Congelar' }], def: 'same' },
      { id: 'liq', v: ['basico', 'frances', 'baguete', 'passas', 'integral'], label: 'Líquido da massa', choices: [{ id: 'agua', label: 'Água' }, { id: 'soro', label: 'Soro do iogurte + água' }], def: 'agua' },
      { id: 'clima', label: 'Ajustar fermento ao clima', choices: [{ id: 'on', label: 'Sim' }, { id: 'off', label: 'Não' }], def: 'on' },
      { id: 'whole', v: ['integral'], label: 'Farinha integral', choices: pctChoices([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], '% integral'), def: '50' },
      { id: 'seeds', v: ['integral'], label: 'Sementes (sobre a farinha)', choices: pctChoices([0, 5, 10, 15, 20, 25, 30], '%'), def: '10' },
      { id: 'canela', v: ['passas'], label: 'Canela', choices: [{ id: 'com', label: 'Com canela' }, { id: 'sem', label: 'Sem' }], def: 'com' }
    ],
    extras: { title: 'Sementes', lede: 'Marque as sementes do pão integral. A porcentagem escolhida acima se divide igualmente entre as marcadas.', def: [],
      groups: [{ id: 'sem', v: ['integral'], title: 'Quais sementes', hint: 'Chia, linhaça e aveia vão de molho; girassol, abóbora e gergelim ficam melhores tostados.', noneChip: 'Nenhuma', items: SEED_ITEMS }] },
    climate: { title: 'Antes de começar: temperatura', lede: 'Meça a sala e o lado de fora. O cartão calcula a temperatura da água, ajusta o fermento e os tempos e sugere onde fermentar. Ideal para a massa: 24 a 27 °C.', places: ['sala', 'fora', 'forno', 'geladeira'] },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Massa crua', v: c.total, p: c.total / c.lots };
      c.tableNote = (c.eve ? 'Pese os secos hoje à noite. ' : '') + (c.lots > 1 ? 'Os totais valem para tudo; use a coluna “Por lote” para sovar.' : 'Medidas em gramas.');
      c.tiles = [
        { k: 'Massa crua', v: nf0.format(c.total) + ' g', s: 'com ' + nf0.format(c.flour) + ' g de farinha' },
        { k: 'Rende', v: c.pieces + ' ' + (c.pieces === 1 ? c.v.tw[0] : c.v.tw[1]), s: (c.vid === 'hamburguer' ? 'de hambúrguer, ' : '') + 'cerca de ' + nf0.format(c.pieceW) + ' g de massa cada' }
      ];
      c.verdicts = verdicts(c);
      if (c.useSoro) {
        const sg = c.q.soro || 0;
        if (sg > c.soroMax * 1.02) c.verdicts.push({ cls: 'warn', pill: 'Soro demais', title: 'A receita só leva ' + gfmt(c.soroMax) + ' ml de soro', desc: 'Com ' + gfmt(sg) + ' ml a massa fica mole demais. Use ' + gfmt(c.soroMax) + ' ml (sem água) e guarde o resto do soro na geladeira por até 5 dias.' });
        else c.verdicts.push({ cls: 'good', pill: 'Soro', title: gfmt(sg) + ' ml de soro + ' + gfmt(c.q.agua || 0) + ' ml de água', desc: 'O cartão completa com água o que falta para a hidratação da receita (o soro tem uns 93% de água). Digite no número do soro quanto você tem.' + (c.soroSh > 0.25 ? ' Com soro a fermentação fica uns ' + nf0.format(15 * c.soroSh) + '% mais lenta (já está nos tempos)' + (c.soroSh >= 0.5 ? ' e o forno desce 10 °C, porque a lactose doura a casca mais rápido' : '') + '. O pão sai mais macio e com um leve azedinho.' : '') });
      }
      const cl = climate(c);
      c.climate = cl.out; c.climateTips = cl.tips; c.placeAuto = c.auto;
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Todas as variações são porcentagens sobre o peso da farinha (o “padeiro”). Mudar a quantidade mantém o pão igual; mudar uma linha na tabela muda passos e nutrição.',
      'A temperatura da água sai da fórmula do padeiro: água = 3 × temperatura desejada da massa − sala − farinha − aquecimento da sova. O aquecimento da batedeira (9 °C) e da mão (3 °C) é estimativa: meça a massa ao fim da sova e ajuste na próxima vez.',
      'Tempo de fermentação: o cartão assume que ele dobra a cada 8 °C a menos e cai à metade a cada 8 °C a mais, em relação a 26 °C. É uma regra de bolso: confie mais no volume da massa do que no relógio.',
      'Faixas de capacidade da batedeira são referência geral. O manual da sua batedeira manda.',
      'Medidas caseiras: 1 xícara de chá de farinha ≈ 120 g; 1 colher de chá rasa de fermento seco ≈ 3 g; 1 colher de sopa rasa de sal ≈ 14 g.',
      'Pão de hambúrguer: o tradicional leva manteiga; aqui vai óleo, pela regra da família (sem manteiga, até 5 ml de óleo por porção).'
    ],
    verse: 'Jo 6.35: “Eu sou o pão da vida.” O pão de cada dia é dom (Mt 6.11), e fazê-lo bem é serviço à família (Cl 3.23; Pv 31.15).',
    nutri: {
      eatLabel: 'Pão consumido',
      of: 'pão',
      intro: 'Informe as gramas de pão já assado. A informação nutricional segue a variação e as quantidades da tabela.',
      defaultEat: 50,
      options: [
        { id: 'enr', label: 'Farinha branca usada', choices: [{ id: 'on', label: 'Enriquecida (ferro e ácido fólico)' }, { id: 'off', label: 'Sem enriquecimento' }], def: 'on' }
      ],
      hide: ['b2', 'b6'],
      chips(c) {
        const one = Math.round(c.pieceW * (1 - c.v.loss) / 5) * 5;
        if (c.v.shape === 'loaf') return [{ label: '1 fatia · 50 g', g: 50 }, { label: '2 fatias · 100 g', g: 100 }, { label: '3 fatias · 150 g', g: 150 }, { label: '1 pão inteiro · ' + nf0.format(one) + ' g', g: one }];
        if (c.vid === 'baguete') return [{ label: '1 fatia · 30 g', g: 30 }, { label: '¼ de baguete · ' + nf0.format(one / 4) + ' g', g: Math.round(one / 4) }, { label: '1 baguete · ' + nf0.format(one) + ' g', g: one }];
        return [{ label: '1 ' + c.word[0] + ' · ' + nf0.format(one) + ' g', g: one }, { label: '2 · ' + nf0.format(one * 2) + ' g', g: one * 2 }, { label: '3 · ' + nf0.format(one * 3) + ' g', g: one * 3 }];
      },
      mix(c, no) {
        const enr = no.enr === 'on';
        const whiteN = Object.assign({}, WHITE_N, { fe: enr ? 4.0 : 1.0, fol: enr ? 238 : 0 });
        const comps = [];
        let raw = 0;
        const add = (g, moist, n) => { if (g > 0) { comps.push({ g, moist, n }); raw += g; } };
        add(c.q.branca, 13, whiteN);
        add(c.q.integral, 11, WHOLE_N);
        Object.keys(c.q).forEach(k => {
          if (k === 'branca' || k === 'integral') return;
          if (k === 'ferm') add(c.yeastDry, 5, YEAST_N);
          else if (k === 'pincel') add(c.q[k] * 0.5, 76, EGG_N);
          else add(c.q[k], ING[k].moist, ING[k].n);
        });
        c.seeds.forEach(x => add(x.g, x.s.moist, x.s.n));
        add(c.soakW, 100);
        return { comps, cookedG: raw * (1 - c.v.loss) };
      },
      fine: [
        'Perda de água no forno assumida por variação: pão de forma 12%, francês 15%, baguete 18%, hambúrguer 10%. Pão mais assado fica mais seco e mais calórico por grama.',
        'Farinha branca: TACO. Farinha integral, fermento, leite, ovo, açúcar, óleo, passas, canela e sementes: USDA. Parte dos minerais da integral e das sementes é valor de referência. Fermento seco entra mesmo quando você usa o fresco (mesma quantidade de fermento ativo).',
        'Farinha brasileira é enriquecida por lei com 4 a 9 mg de ferro e 140 a 220 µg de ácido fólico por 100 g. O cálculo usa o mínimo. Na Malásia a farinha pode ser diferente: confira o rótulo.',
        'Ovo para pincelar: conta metade (o resto sobra na tigela). Riboflavina (B2) e B6 não calculadas. %VDR: IN 75/2020 da Anvisa, dieta de 2.000 kcal.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: pao ===== */
