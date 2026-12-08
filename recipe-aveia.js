/* RECEITA: aveia — família Aveia · v02 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const AV_MINGAU = cap(() => {
/* ===== RECEITA: aveia — Aveia com leite (mingau de aveia) =====
   v01 · 2026-12-07 · padrão do cartão v05 (motor v05: quantidades editáveis nativas, extras, mínimos, itens adicionados).
   Base por porção: 40 g de aveia, cerca de 200 ml de líquido e 0,3 g de sal. Sem açúcar, manteiga ou óleo.
   Programa de saúde do Julio: sódio ≤ 400 mg por porção; nomes em hindi; gramas inteiras. */
(function () {
  const PORT = { m: 40, g: 60, x: 80 };                  /* g de aveia por porção */
  const ML_PER_G = { rolled: 5, quick: 5, steel: 5.5 };   /* ml de líquido por g de aveia (hipótese; ver notas) */
  const CONS = { fluid: 1.2, mid: 1, firm: 0.8 };         /* multiplicador de líquido */
  const EVAP = { rolled: 0.07, quick: 0.05, steel: 0.15 };/* fração do líquido que evapora (hipótese) */
  const MILK_DENS = 1.03;                                 /* g por ml */
  const SALT_PER = 0.3;                                   /* g de sal por porção (uma pitada) */
  const POT_X = 3;                                        /* volume da panela = 3 x o líquido (o leite sobe) */
  const LIQ_MAX = 1600;                                   /* ml de líquido por leva (panela de 5 L) */
  const HPCT = { p3: 0.03, p5: 0.05, p7: 0.07 };           /* calda de mel: fração da porção pronta (sem a calda) */
  const HSHARE = { full: 1, three: 0.75, half: 0.5 };      /* parte da calda que é mel; o resto é água morna */
  const NA_LIMIT = 400;                                   /* mg de sódio por porção (meta do programa) */

  /* Composição por 100 g. Fontes e lacunas em nutri.fine. */
  const OAT_N = { kcal: 379, carb: 67.7, sugar: 1, prot: 13.15, fat: 6.52, sat: 1.11, mono: 2.18, poly: 2.54, trans: 0, chol: 0, fiber: 10.1,
    na: 6, ca: 52, fe: 4.25, mg: 138, p: 410, k: 362, zn: 3.64, cu: 0.626, mn: 4.916, b1: 0.763, b2: 0.139, b3: 0.961, b6: 0.119, fol: 32 };
  const MILKW_N = { kcal: 61, carb: 4.8, sugar: 5.05, prot: 3.15, fat: 3.25, sat: 1.865, mono: 0.812, poly: 0.195, trans: 0.07, chol: 10, fiber: 0,
    na: 43, ca: 113, fe: 0.03, mg: 10, p: 84, k: 132, zn: 0.37, cu: 0.001, mn: 0.003, b1: 0.046, b2: 0.169, b3: 0.09, b6: 0.036, fol: 5 };
  const MILKS_N = { kcal: 34, carb: 4.96, sugar: 5.05, prot: 3.37, fat: 0.08, sat: 0.116, mono: 0.047, poly: 0.004, trans: 0, chol: 2, fiber: 0,
    na: 42, ca: 122, fe: 0.03, mg: 11, p: 101, k: 166, zn: 0.42, cu: 0.01, mn: 0.003, b1: 0.045, b2: 0.182, b3: 0.09, b6: 0.037, fol: 5 };
  const SALT_N = { na: 39340 };
  const BANANA_N = { kcal: 89, carb: 22.84, sugar: 12.23, prot: 1.09, fat: 0.33, sat: 0.112, mono: 0.032, poly: 0.073, trans: 0, chol: 0, fiber: 2.6,
    na: 1, ca: 5, fe: 0.26, mg: 27, p: 22, k: 358, zn: 0.15, cu: 0.078, mn: 0.27, b1: 0.031, b2: 0.073, b3: 0.665, b6: 0.367, fol: 20 };
  const APPLE_N = { kcal: 52, carb: 13.81, sugar: 10.39, prot: 0.26, fat: 0.17, sat: 0.028, mono: 0.007, poly: 0.051, trans: 0, chol: 0, fiber: 2.4,
    na: 1, ca: 6, fe: 0.12, mg: 5, p: 11, k: 107, zn: 0.04, cu: 0.027, mn: 0.035, b1: 0.017, b2: 0.026, b3: 0.091, b6: 0.041, fol: 3 };
  const PAPAYA_N = { kcal: 43, carb: 10.82, sugar: 7.82, prot: 0.47, fat: 0.26, sat: 0.081, mono: 0.072, poly: 0.058, trans: 0, chol: 0, fiber: 1.7,
    na: 8, ca: 20, fe: 0.25, mg: 21, p: 10, k: 182, zn: 0.08, cu: 0.045, mn: 0.04, b1: 0.023, b2: 0.027, b3: 0.357, b6: 0.038, fol: 37 };
  const DATE_N = { kcal: 277, carb: 74.97, sugar: 66.47, prot: 1.81, fat: 0.15, sat: 0.032, mono: 0.036, poly: 0.019, trans: 0, chol: 0, fiber: 6.7,
    na: 1, ca: 64, fe: 0.9, mg: 54, p: 62, k: 696, zn: 0.44, cu: 0.362, mn: 0.296, b1: 0.05, b2: 0.06, b3: 1.61, b6: 0.249, fol: 15 };
  const HONEY_N = { kcal: 304, carb: 82.4, sugar: 82.12, addsugar: 82.12, prot: 0.3, fat: 0, sat: 0, trans: 0, chol: 0, fiber: 0.2,
    na: 4, ca: 6, fe: 0.42, mg: 2, p: 4, k: 52, zn: 0.22, cu: 0.036, mn: 0.08, b2: 0.038, b3: 0.121, b6: 0.024, fol: 2 };
  const CINN_N = { kcal: 247, carb: 80.59, sugar: 2.17, prot: 3.99, fat: 1.24, sat: 0.345, trans: 0, chol: 0, fiber: 53.1,
    na: 10, ca: 1002, fe: 8.32, mg: 60, p: 64, k: 431, zn: 1.83, cu: 0.339, mn: 17.466 };
  const NFDM_N = { kcal: 362, carb: 51.98, sugar: 51.98, prot: 36.16, fat: 0.77, sat: 0.489, mono: 0.21, poly: 0.02, trans: 0, chol: 18, fiber: 0,
    na: 535, ca: 1257, fe: 0.32, mg: 110, p: 968, k: 1794, zn: 4.08, cu: 0.046, mn: 0.017, b1: 0.472, b2: 1.55, b3: 0.951, b6: 0.386, fol: 50 };
  const CHIA_N = { kcal: 486, carb: 42.12, sugar: 0, prot: 16.54, fat: 30.74, sat: 3.33, mono: 2.31, poly: 23.67, trans: 0, chol: 0, fiber: 34.4,
    na: 16, ca: 631, fe: 7.72, mg: 335, p: 860, k: 407, zn: 4.58, cu: 0.924, mn: 2.723, b1: 0.62, b2: 0.17, b3: 8.83, fol: 49 };

  const OAT_LABEL = { rolled: 'Aveia em flocos grossos', quick: 'Aveia em flocos finos', steel: 'Aveia em corte de aço' };
  const OAT_CUP = { rolled: 80, quick: 80, steel: 160 };   /* g por xícara de chá (240 ml) */

  /* Adicionais: g por porção (per), água (moist), composição (n). h = equivalência caseira. */
  const X = [
    { id: 'banana', per: 60, moist: 75, n: BANANA_N, label: 'banana', name: 'Banana (kela)', sub: 'madura, amassada com o garfo', h: g => '≈ ' + spoon(g / 120, 'banana', 'bananas') },
    { id: 'maca',   per: 50, moist: 86, n: APPLE_N,  label: 'maçã',   name: 'Maçã (seb)', sub: 'ralada, com casca bem lavada', h: g => '≈ ' + spoon(g / 150, 'maçã', 'maçãs') },
    { id: 'mamao',  per: 60, moist: 88, n: PAPAYA_N, label: 'mamão',  name: 'Mamão (papita)', sub: 'em cubinhos de 1 cm', h: () => '' },
    { id: 'tamara', per: 15, moist: 21, n: DATE_N,   label: 'tâmara', name: 'Tâmara (khajoor)', sub: 'sem caroço, picada fina', h: () => '' },
    { id: 'canela', per: 1,  moist: 10, n: CINN_N,   label: 'canela', name: 'Canela em pó (dalchini)', sub: '', h: g => '≈ ' + spoon(g / 2.6, 'colher de chá', 'colheres de chá') },
    { id: 'lpo',    per: 10, moist: 4,  n: NFDM_N,   label: 'leite em pó', name: 'Leite em pó desnatado (doodh powder)', sub: 'dissolvido no leite frio', h: g => '≈ ' + spoon(g / 7, 'colher de sopa', 'colheres de sopa') },
    { id: 'chia',   per: 8,  moist: 6,  n: CHIA_N,   label: 'chia',   name: 'Sementes de chia (chia beej)', sub: 'cozinham junto com a aveia', h: g => '≈ ' + spoon(g / 4, 'colher de chá', 'colheres de chá') }
  ];
  const KEYS = {
    oat:  { name: 'aveia', hint: 'Sem aveia não há mingau: é só leite quente.' },
    liq:  { name: 'leite', hint: 'Sem líquido a aveia não cozinha. Aveia com água também funciona, mas deixa de ser “aveia com leite”.' },
    salt: { name: 'sal', hint: 'Sem a pitada de sal o mingau fica mais chapado: o doce natural do leite e da aveia aparece menos. Prove antes de decidir.' }
  };

  function calc(st) {
    const o = st.opts || {}, P = st.amount;
    const skip = st.skip || {}, use = id => !skip[id];
    let xs = st.xs || {};
    if (o.minimal) xs = {};
    const on = id => !!xs[id];
    const perOat = PORT[o.size] || 40, type = ML_PER_G[o.oat] ? o.oat : 'rolled', cons = CONS[o.cons] || 1;
    const liqTotal = Math.round(perOat * P * ML_PER_G[type] * cons / 5) * 5;
    const half = o.liq === 'half';
    const b0 = {};
    b0.oat = use('oat') ? perOat * P : 0;
    b0.milk = use('liq') ? (half ? Math.round(liqTotal / 2 / 5) * 5 : liqTotal) : 0;
    b0.water = use('liq') && half ? liqTotal - b0.milk : 0;
    b0.salt = use('salt') ? Math.round(SALT_PER * P * 10) / 10 : 0;
    X.forEach(e => { b0[e.id] = on(e.id) ? Math.max(1, Math.round(e.per * P)) : 0; });
    /* calda de mel: % da porção pronta, calculada sobre a receita original (sem a calda); parte mel, parte água */
    b0.mel = 0; b0.melagua = 0;
    if (on('mel')) {
      const mass0 = b0.oat + b0.milk * MILK_DENS + b0.water + b0.salt + X.reduce((s2, e) => s2 + b0[e.id], 0);
      const cooked0 = mass0 - (b0.milk * MILK_DENS + b0.water) * EVAP[type];
      const calda = Math.max(1, Math.round((HPCT[o.hpct] || 0.05) * cooked0));
      b0.mel = Math.max(1, Math.round(calda * (HSHARE[o.hmix] || 1)));
      b0.melagua = calda - b0.mel;
    }
    const x = Object.assign({}, b0), ov = st.ov || {};
    Object.keys(ov).forEach(k => {
      const vk = k === 'liq' ? 'milk' : k, v = Number(ov[k]);
      if (!(vk in b0) || !(b0[vk] > 0) || !isFinite(v) || v < 0) return;
      x[vk] = v;
    });
    const skimmed = o.liq === 'skim';
    const milkN = skimmed ? MILKS_N : MILKW_N;
    const milkG = x.milk * MILK_DENS, liqMl = x.milk + x.water, liqG = milkG + x.water;
    const parts = [
      { id: 'oat', label: 'aveia', g: x.oat, moist: 8, n: OAT_N },
      { id: 'milk', label: 'leite', g: milkG, moist: skimmed ? 91 : 88, n: milkN },
      { id: 'water', label: '', g: x.water, moist: 100 },
      { id: 'salt', label: 'sal', g: x.salt, moist: 0, n: SALT_N }
    ].concat(X.map(e => ({ id: e.id, label: e.label, g: x[e.id], moist: e.moist, n: e.n })))
      .concat([{ id: 'mel', label: 'mel', g: x.mel, moist: 17, n: HONEY_N }, { id: 'melagua', label: '', g: x.melagua, moist: 100 }]);
    const total = parts.reduce((s, p) => s + p.g, 0);
    const cooked = Math.max(1, total - liqG * EVAP[type]);
    const lots = Math.max(1, Math.ceil(liqMl / LIQ_MAX));
    const lotMl = liqMl / lots;
    const potL = Math.max(0.5, Math.ceil(lotMl * POT_X / 500) / 2);
    const tHeat = Math.min(12, Math.max(3, Math.round(2 + lotMl / 100)));
    const tCook = { rolled: 5, quick: 3, steel: 22 }[type];
    const tRest = { rolled: 2, quick: 1, steel: 5 }[type];
    return { o, P, x, b0, xs, use, on, type, skimmed, half, perOat, cons, parts, milkG, liqMl, liqG, total, cooked, perP: cooked / P, lots, lotMl, potL, tHeat, tCook, tRest, milkN };
  }

  function mixOf(c) { return { comps: c.parts.map(p => ({ g: p.g, moist: p.moist, n: p.n })), cookedG: c.cooked }; }

  function rows(c) {
    const L = c.lots, x = c.x, multi = L > 1, b = v => (multi ? v / L : v);
    const gs = v => nf0.format(Math.round(v)) + ' g';
    const pl = v => nf0.format(Math.max(1, Math.round(v / L))) + ' g';
    const out = [];
    const key = (id, name, sub, tot, vs, ps, h, orig, u) => {
      const off = !c.use(id);
      out.push({ id, key: true, name, label: name, sub, off, offNote: 'removido da receita', vs: vs(tot), ps: ps(tot), h, orig, num: tot, u });
    };
    key('oat', OAT_LABEL[c.type] + ' (jai)', c.type === 'steel' ? 'inteira, picada em pedaços; cozinha mais devagar' : 'sem sabor e sem açúcar', x.oat, gs, pl,
      '≈ ' + spoon(b(x.oat) / OAT_CUP[c.type], 'xícara de chá', 'xícaras de chá'), c.b0.oat, 'g');
    key('liq', (c.skimmed ? 'Leite desnatado' : 'Leite integral') + ' (doodh)', c.half ? 'metade do líquido; a outra metade é água' : 'frio, direto da geladeira', x.milk,
      v => nf0.format(v) + ' ml', v => nf0.format(Math.max(1, Math.round(v / L))) + ' ml', '≈ ' + spoon(b(x.milk) / 240, 'xícara de chá', 'xícaras de chá'), c.b0.milk, 'ml');
    if (x.water > 0) out.push({ id: 'water', orig: c.b0.water, num: x.water, u: 'ml', name: 'Água (pani)', sub: 'filtrada', vs: nf0.format(x.water) + ' ml', ps: nf0.format(Math.max(1, Math.round(x.water / L))) + ' ml',
      h: '≈ ' + spoon(b(x.water) / 240, 'xícara de chá', 'xícaras de chá') });
    key('salt', 'Sal (namak)', 'uma pitada por porção', x.salt, v => gfmt(v) + ' g', v => gfmt(Math.round(v / L * 10) / 10) + ' g',
      '≈ ' + spoon(b(x.salt) / 6, 'colher de chá', 'colheres de chá'), c.b0.salt, 'g');
    X.forEach(e => {
      if (!x[e.id]) return;
      out.push({ id: e.id, orig: c.b0[e.id], num: x[e.id], u: 'g', name: e.name, sub: e.sub, tag: 'adicional', vs: (x[e.id] < 10 ? gfmt(x[e.id]) : nf0.format(Math.round(x[e.id]))) + ' g',
        ps: (x[e.id] / L < 10 ? gfmt(x[e.id] / L) : nf0.format(Math.round(x[e.id] / L))) + ' g', h: e.h(b(x[e.id])) });
    });
    if (x.mel > 0) out.push({ id: 'mel', orig: c.b0.mel, num: x.mel, u: 'g', name: 'Mel (shahad)', sub: 'por cima, no fim (calda de ' + nf0.format(HPCT[c.o.hpct] * 100) + '% da porção)', tag: 'adicional',
      vs: nf0.format(Math.round(x.mel)) + ' g', ps: nf0.format(Math.max(1, Math.round(x.mel / L))) + ' g', h: '≈ ' + spoon(b(x.mel) / 7, 'colher de chá', 'colheres de chá') });
    if (x.melagua > 0) out.push({ id: 'melagua', orig: c.b0.melagua, num: x.melagua, u: 'g', name: 'Água da calda de mel (pani)', sub: 'morna, misturada ao mel', tag: 'adicional',
      vs: nf0.format(Math.round(x.melagua)) + ' g', ps: nf0.format(Math.max(1, Math.round(x.melagua / L))) + ' g', h: '' });
    return out;
  }

  function sodiumInfo(c, n) {
    const naPort = n.na * c.perP / 100;
    const list = c.parts.filter(p => p.n && p.n.na && p.g > 0).map(p => ({ label: p.label, mg: p.g * p.n.na / 100 / c.P })).sort((a, b2) => b2.mg - a.mg);
    return { naPort, top: list[0] };
  }

  function verdicts(c, n) {
    const v = [];
    const off = ['oat', 'liq', 'salt'].filter(id => !c.use(id));
    if (off.length) {
      const heavy = off.some(id => id !== 'salt');
      v.push({ cls: heavy ? 'crit' : 'warn', pill: heavy ? 'Descaracteriza' : 'Sem sal', title: 'Sem ' + off.map(id => KEYS[id].name).join(', ') + (heavy ? ': não é mais aveia com leite' : ''),
        desc: off.map(id => KEYS[id].hint).join(' ') });
    }
    const potTxt = nf1.format(c.potL).replace(',0', '');
    if (c.lots === 1) {
      v.push({ cls: 'good', pill: 'Tranquilo', title: 'Panela de pelo menos ' + potTxt + ' L, numa leva só',
        desc: 'O leite sobe quando ferve e transborda em segundos: o líquido deve ocupar no máximo um terço da panela. Aqui são ' + nf0.format(c.lotMl) + ' ml de líquido. Referência geral: confira o tamanho da sua panela.' });
    } else {
      v.push({ cls: 'warn', pill: 'Em levas', title: 'Faça ' + c.lots + ' levas de cerca de ' + nf0.format(c.lotMl) + ' ml de líquido',
        desc: 'Uma panela de 5 L comporta cerca de 1,6 L de líquido sem o leite transbordar. Use a coluna “Por lote” em cada leva (panela de pelo menos ' + potTxt + ' L) e mantenha as prontas tampadas.' });
    }
    if (c.type === 'steel' && !c.half && c.use('liq')) {
      v.push({ cls: 'warn', pill: 'Atenção', title: 'Corte de aço em leite puro pode queimar no fundo',
        desc: 'São uns ' + c.tCook + ' minutos de fogo. Com o botão “Meio leite, meio água” o leite pega menos no fundo. Se ficar só no leite, fogo baixo e mexa a cada 2 minutos.' });
    }
    if (c.x.mel > 0) {
      const calda = c.x.mel + c.x.melagua, pc = calda / (c.cooked - calda) * 100;
      v.push({ cls: 'good', pill: 'Mel', title: '≈ ' + nf0.format(calda / c.P) + ' g de calda por porção (≈ ' + nf0.format(pc) + '% da porção)',
        desc: 'Mel: ' + nf0.format(Math.round(c.x.mel)) + ' g' + (c.x.melagua > 0 ? ' e água morna: ' + nf0.format(Math.round(c.x.melagua)) + ' g (' + nf0.format(c.x.mel / calda * 100) + '% de mel na calda)' : ' (puro)') +
          '. O mel conta como açúcar adicionado: cerca de ' + nf0.format(c.x.mel / c.P * 0.82) + ' g por porção.' });
    }
    const s = sodiumInfo(c, n), mg = nf0.format(Math.round(s.naPort));
    const topTxt = s.top ? ' Maior fonte: ' + s.top.label + ' (≈ ' + nf0.format(Math.round(s.top.mg)) + ' mg).' : '';
    if (s.naPort <= NA_LIMIT) {
      v.push({ cls: 'good', pill: 'Dentro da meta', title: '≈ ' + mg + ' mg de sódio por porção', desc: 'Meta do programa: até ' + NA_LIMIT + ' mg por porção.' + topTxt });
    } else {
      v.push({ cls: s.naPort <= NA_LIMIT * 1.3 ? 'warn' : 'crit', pill: 'Acima da meta', title: '≈ ' + mg + ' mg de sódio por porção',
        desc: 'Meta do programa: até ' + NA_LIMIT + ' mg.' + topTxt + ' Para baixar: tire o sal ou reduza o leite em pó.' });
    }
    return v;
  }

  function steps(c) {
    const L = c.lots, x = c.x, on = c.on, T = c.type;
    const pvg = v => '<b>' + nf0.format(Math.max(1, Math.round(v / L))) + ' g</b>';
    const pvm = v => '<b>' + nf0.format(Math.max(1, Math.round(v / L))) + ' ml</b>';
    const potTxt = nf1.format(c.potL).replace(',0', '');
    const lotNote = L > 1 ? '<p class="lotnote">Daqui até o fim, faça em ' + L + ' levas iguais, com os valores “Por lote” (já divididos nas etapas).</p>' : '';
    const fire = { rolled: 'baixo', quick: 'baixo', steel: 'baixo' }[T];
    const s = [];

    const mise = [];
    mise.push('<li>Panela de pelo menos <b>' + potTxt + ' L</b> e <b>colher de silicone ou de pau</b>. O leite sobe ao ferver; panela pequena transborda.</li>');
    mise.push('<li>Meça tudo antes de acender o fogo: aveia (' + pvg(x.oat) + '), leite (' + pvm(x.milk) + ')' + (x.water ? ', água (' + pvm(x.water) + ')' : '') + ' e sal (<b>' + gfmt(L > 1 ? Math.round(x.salt / L * 10) / 10 : x.salt) + ' g</b>).</li>');
    const prep = [];
    if (x.banana) prep.push('amasse a banana (' + pvg(x.banana) + ') com o garfo');
    if (x.maca) prep.push('rale a maçã (' + pvg(x.maca) + ')');
    if (x.mamao) prep.push('corte o mamão (' + pvg(x.mamao) + ') em cubinhos');
    if (x.tamara) prep.push('pique a tâmara (' + pvg(x.tamara) + ') bem fina, para derreter no mingau');
    if (prep.length) mise.push('<li>Adicionais: ' + prep.join('; ') + '.</li>');
    s.push({ id: 'mise', title: 'Deixar tudo pronto', body: '<ul>' + mise.join('') + '</ul><p class="tip">Por quê: depois que o leite esquenta, as etapas correm sem pausa. Quem procura a colher com a panela no fogo vê o leite subir.</p>' });

    const heat = [];
    heat.push('<li>Ponha o leite' + (x.water ? ' e a água' : '') + ' e o sal na panela fria.' + (x.lpo ? ' Antes de acender, dissolva o leite em pó (' + pvg(x.lpo) + ') no líquido frio, mexendo com um garfo: em líquido quente ele empelota.' : '') + '</li>');
    heat.push('<li><b>Antiaderente:</b> fogo <b>médio-baixo</b>. Nunca acima do médio: o revestimento estraga e o leite queima mais.</li>');
    heat.push('<li><b>Inox:</b> enxágue o fundo com água fria e deixe uns pingos antes de pôr o leite: a película de água evita que grude. Fogo <b>médio-baixo</b>, raspando o fundo.</li>');
    heat.push('<li><b>Ferro:</b> evite. O leite escurece e pega gosto metálico no ferro. Use inox ou antiaderente.</li>');
    heat.push('<li>Pare aqui: <b>bolinhas miúdas na borda</b> e vapor subindo (cerca de 85 °C). Se o leite ferver forte e subir, tire a panela do fogo por 10 segundos e baixe a chama.</li>');
    s.push({ id: 'aquecer', title: 'Aquecer o líquido', body: lotNote + '<ul>' + heat.join('') + '</ul><p class="tip">Por quê: leite tem açúcar (lactose) e proteína que grudam e queimam no fundo quente. Fogo médio-baixo e mexer de vez em quando evitam. (Trilha do Professor: controle de fogo e escolha de panela.)</p>',
      timers: [{ id: 'aquecer', label: 'Aquecer o líquido (até as bolinhas)', secs: c.tHeat * 60 }] });

    const add = [];
    add.push('<li>Baixe para fogo <b>' + fire + '</b> e despeje a aveia (' + pvg(x.oat) + ') <b>mexendo</b>, para não formar bolotas.</li>');
    if (x.chia) add.push('<li>Junte a chia (' + pvg(x.chia) + '). Ela absorve bastante líquido e engrossa o mingau; se firmar demais, acrescente 1 a 2 colheres de sopa de água quente.</li>');
    if (x.tamara) add.push('<li>Junte a tâmara picada (' + pvg(x.tamara) + '): ela amolece e adoça o mingau todo.</li>');
    if (x.canela) add.push('<li>Junte a canela (' + pvg(x.canela) + ').</li>');
    s.push({ id: 'aveia', title: 'Juntar a aveia', body: '<ul>' + add.join('') + '</ul>' });

    const cook = [];
    if (T === 'steel') {
      cook.push('<li>Fogo <b>baixo</b>, panela <b>meio tampada</b>, por cerca de <b>' + c.tCook + ' minutos</b>. Mexa a cada 2 a 3 minutos, e a cada 1 minuto no final.</li>');
      cook.push('<li>Ponto: grãos macios, com uma mordida leve, e o mingau cremoso. Se secar antes de amaciar, junte 50 ml de água quente.</li>');
    } else if (T === 'quick') {
      cook.push('<li>Fogo <b>baixo</b>, por cerca de <b>' + c.tCook + ' minutos</b>, mexendo sem parar com a colher, raspando o fundo.</li>');
      cook.push('<li>Os flocos finos cozinham rápido e desmancham: pare quando o mingau cobrir as costas da colher.</li>');
    } else {
      cook.push('<li>Fogo <b>baixo</b>, por cerca de <b>' + c.tCook + ' minutos</b>. Mexa a cada 30 segundos, raspando o fundo e os cantos.</li>');
      cook.push('<li>Ponto: flocos macios e o mingau cobre as costas da colher. Ele engrossa mais ao descansar.</li>');
    }
    cook.push('<li>Se estiver firme demais, junte <b>30 ml</b> de leite quente por vez. Se estiver ralo, mais 1 minuto de fogo.</li>');
    s.push({ id: 'cozinhar', title: 'Cozinhar', body: '<ul>' + cook.join('') + '</ul><p class="tip">Por quê: o amido da aveia incha e solta goma no líquido quente. É a goma, não o fogo forte, que dá a cremosidade; mexer com carinho solta mais.</p>',
      timers: [{ id: 'cozinhar', label: 'Cozimento', secs: c.tCook * 60 }] });

    const fin = [];
    if (x.banana) fin.push('<li>Banana amassada (' + pvg(x.banana) + '): misture no último 1 minuto de fogo. Ela se desfaz e adoça sem açúcar.</li>');
    if (x.maca) fin.push('<li>Maçã ralada (' + pvg(x.maca) + '): misture nos últimos 2 minutos, ou ponha crua por cima, para ficar crocante.</li>');
    if (x.mamao) fin.push('<li>Mamão (' + pvg(x.mamao) + '): só por cima, frio, com o mingau já fora do fogo.</li>');
    if (x.mel) fin.push('<li>' + (x.melagua > 0
      ? 'Calda de mel: misture o mel (' + pvg(x.mel) + ') com a água morna (' + pvg(x.melagua) + ') numa xícara, até ficar uniforme, e despeje por cima do mingau já servido e amornado. Dilui o mel e rende mais calda com menos doçura.'
      : 'Mel (' + pvg(x.mel) + '): por cima, depois de servir e do mingau amornar.') + ' Conta como açúcar adicionado.</li>');
    if (fin.length) s.push({ id: 'fim', title: 'Finalizar com os adicionais', body: '<ul>' + fin.join('') + '</ul>' });

    s.push({ id: 'repouso', title: 'Descansar', body: '<ul>' +
      '<li>Tire do fogo, tampe e espere <b>' + c.tRest + (c.tRest === 1 ? ' minuto' : ' minutos') + '</b>.</li>' +
      '<li>O mingau engrossa ao esfriar. Se ficou grosso demais no prato, mexa com um fio de leite quente.</li></ul>',
      timers: [{ id: 'repouso', label: 'Descanso tampado', secs: c.tRest * 60 }] });

    s.push({ id: 'servir', title: 'Servir e guardar', body: '<ul>' +
      '<li>Sirva em tigela morna, em até 10 minutos.</li>' +
      '<li>Deixe a panela de molho em água fria <b>logo depois</b>: aveia seca vira cola e dá trabalho para sair.</li>' +
      '<li>Sobras: esfrie em até 2 horas e guarde na geladeira (abaixo de 5 °C) por até 3 dias, em pote fechado. Reaqueça com um fio de leite ou água, mexendo, até ferver de quente por dentro.</li>' +
      '</ul>' });
    return s;
  }

  RECIPES.push({
    id: 'aveia',
    ovNative: true,
    meta: { cat: 'Brasileiro', tipo: 'Café da manhã', ativo: 10, pas: 2, main: ['Aveia'], eq: 'Panela pequena', minOpts: { minimal: '1' } },
    title: 'Aveia com leite',
    menuDesc: 'De 1 a 10 porções: mingau de aveia no leite, em flocos ou corte de aço, com frutas, canela e proteína extra.',
    lede: 'Mingau de aveia cozido no leite, sem açúcar, manteiga ou óleo. Base por porção: 40 g de aveia, cerca de 200 ml de líquido e uma pitada de sal. Escolha a quantidade, o tipo de aveia e o leite, e marque os adicionais que quiser.',
    amount: {
      label: 'Quantidade de porções',
      min: 1, max: 10, step: 1, def: 1, unit: 'porções',
      ticks: ['1', '3', '5', '7', '10'],
      presets: [{ label: '1 porção', amount: 1 }, { label: '2 porções', amount: 2 }, { label: '5 porções · 1 por pessoa', amount: 5 }]
    },
    options: [
      { id: 'size', label: 'Aveia por porção', choices: [{ id: 'm', label: '40 g' }, { id: 'g', label: '60 g' }, { id: 'x', label: '80 g' }], def: 'm' },
      { id: 'oat', label: 'Tipo de aveia', choices: [{ id: 'rolled', label: 'Flocos grossos' }, { id: 'quick', label: 'Flocos finos' }, { id: 'steel', label: 'Corte de aço' }], def: 'rolled' },
      { id: 'liq', label: 'Líquido', choices: [{ id: 'whole', label: 'Leite integral' }, { id: 'skim', label: 'Leite desnatado' }, { id: 'half', label: 'Meio leite, meio água' }], def: 'whole' },
      { id: 'hpct', label: 'Mel (se marcado): % da porção', choices: [{ id: 'p3', label: '3%' }, { id: 'p5', label: '5%' }, { id: 'p7', label: '7%' }], def: 'p5' },
      { id: 'hmix', label: 'Calda de mel (se marcado)', choices: [{ id: 'full', label: 'Só mel' }, { id: 'three', label: '¾ mel, ¼ água' }, { id: 'half', label: 'Meio mel, meio água' }], def: 'full' },
      { id: 'cons', label: 'Consistência', choices: [{ id: 'fluid', label: 'Mais fluido' }, { id: 'mid', label: 'Cremoso' }, { id: 'firm', label: 'Mais firme' }], def: 'mid' }
    ],
    extras: {
      title: 'Adicionais',
      lede: 'Toque para marcar ou desmarcar. Por padrão, só aveia, leite e sal. Os itens são os mesmos em todos os grupos.',
      def: [],
      groups: [
        { id: 'fruta', title: 'Frutas e sabor', hint: 'Marque quantas quiser. “Nenhum” deixa só aveia e leite.', noneChip: 'Nenhum',
          items: [{ id: 'banana', label: 'Banana' }, { id: 'maca', label: 'Maçã' }, { id: 'mamao', label: 'Mamão' }, { id: 'tamara', label: 'Tâmara' }, { id: 'mel', label: 'Mel' }, { id: 'canela', label: 'Canela' }] },
        { id: 'prot', title: 'Proteína e fibra', hint: 'O leite em pó desnatado sobe a proteína sem aumentar a gordura; a chia dá fibra e engrossa.', noneChip: 'Nenhum',
          items: [{ id: 'lpo', label: 'Leite em pó desnatado' }, { id: 'chia', label: 'Chia' }] },
        { id: 'v1', title: 'Variação: banana e canela', hint: 'A mais clássica: a banana madura adoça no lugar do açúcar.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'banana', label: 'Banana' }, { id: 'canela', label: 'Canela' }] },
        { id: 'v2', title: 'Variação: maçã e canela', hint: 'Sabor de torta de maçã, com a tâmara no lugar do açúcar.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'maca', label: 'Maçã' }, { id: 'canela', label: 'Canela' }, { id: 'tamara', label: 'Tâmara' }] },
        { id: 'v3', title: 'Variação: mamão e chia', hint: 'Fresca e leve: mamão em cubinhos por cima e chia cozida junto.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'mamao', label: 'Mamão' }, { id: 'chia', label: 'Chia' }] },
        { id: 'v5', title: 'Variação: mel', hint: 'Mel e canela, sem fruta. A calda é uma % da porção (3, 5 ou 7%) e pode ser diluída em água morna se o mel for pouco.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'mel', label: 'Mel' }, { id: 'canela', label: 'Canela' }] },
        { id: 'v4', title: 'Variação: proteica', hint: 'Leite em pó, chia, banana e canela: mais proteína e fibra por tigela.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'lpo', label: 'Leite em pó desnatado' }, { id: 'chia', label: 'Chia' }, { id: 'banana', label: 'Banana' }, { id: 'canela', label: 'Canela' }] }
      ]
    },
    minimum: {
      title: 'Ingredientes mínimos',
      lede: 'Estes três já fazem o mingau. Sem aveia ou sem leite o prato se descaracteriza; para mesmo assim fazer, desmarque a caixa “Usar” na tabela abaixo.',
      items: [
        { id: 'oat', name: 'Aveia', why: 'a base do mingau' },
        { id: 'liq', name: 'Leite', why: 'o líquido do cozimento' },
        { id: 'salt', name: 'Sal', why: 'uma pitada realça o doce natural' }
      ],
      foot: 'Todo o resto é adicional: frutas, canela, mel, leite em pó e chia.'
    },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Pronto, estimado', v: c.cooked, p: c.cooked / c.lots };
      c.tableNote = (c.lots > 1 ? 'Total para tudo; use “Por lote” em cada leva. ' : '') + 'Gramas inteiras. Caixa “Usar” marcada = ingrediente na receita.';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = c.perP / 100;
      c.tiles = [
        { k: 'Pronto, estimado', v: nf0.format(c.cooked) + ' g', s: '≈ ' + nf0.format(c.perP) + ' g por porção' },
        { k: 'Por porção', v: nf0.format(n.kcal * f) + ' kcal', s: nf0.format(n.prot * f) + ' g de proteína · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdicts = verdicts(c, n);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Proporção de líquido: 5 ml por grama de aveia (200 ml para 40 g) nos flocos, e 5,5 ml no corte de aço, que absorve e evapora mais. “Mais fluido” multiplica por 1,2 e “Mais firme” por 0,8. São referências: marcas e panelas mudam o ponto, e o ajuste final é com um fio de leite quente.',
      'Proteína: a base (40 g de aveia, 200 ml de leite integral) rende cerca de 12 g de proteína. Para as metas do programa de saúde, o leite em pó desnatado soma cerca de 3,6 g de proteína a cada 10 g e quase não traz gordura. O leite desnatado tira cerca de 6 g de gordura da porção.',
      'Sem açúcar adicionado por padrão. A banana madura e a tâmara adoçam sem açúcar de mesa. O mel é opcional e conta como açúcar adicionado na tabela nutricional.',
      'Calda de mel: ao marcar “Mel”, escolha 3%, 5% ou 7% da porção pronta (cerca de 7, 12 ou 16 g por porção com a base de 40 g de aveia). Se faltar mel, use “¾ mel, ¼ água” ou “Meio mel, meio água”: a calda mantém o mesmo peso e o mel diminui. Para outra mistura, toque nas quantidades de mel e de água da tabela e digite as gramas que usou; a nutrição acompanha o mel realmente usado.',
      'A porção padrão é de 40 g de aveia (cerca de meia xícara de flocos). Para a fome de quem treina, as opções de 60 g e 80 g mantêm a mesma proporção de líquido.',
      'O leite sobe e transborda quando ferve. Por isso a panela precisa ter pelo menos três vezes o volume do líquido, e o fogo fica no baixo ou no médio-baixo, nunca no alto.',
      'Chia absorve cerca de dez vezes o seu peso em líquido: ao marcá-la, o mingau engrossa mais. Beba água ao longo do dia, porque a fibra da aveia e da chia pede líquido.',
      'Equivalências: 1 xícara de chá (240 ml) de flocos de aveia ≈ 80 g; 1 colher de chá de sal ≈ 6 g; 1 colher de sopa de leite em pó ≈ 7 g; 1 colher de chá de mel ≈ 7 g; 1 banana média sem casca ≈ 120 g.',
      'O valor de “Família de 5” ainda não está definido: “5 porções · 1 por pessoa” é um atalho provisório, porque adultos e crianças comem porções diferentes.'
    ],
    verse: 'Mt 6.11 e Lm 3.22–23: o pão de cada dia e as misericórdias que se renovam a cada manhã. Um mingau simples, bem feito, é gratidão pelo ordinário (Cl 3.23; 1Co 10.31).',
    nutri: {
      eatLabel: 'Mingau de aveia consumido',
      of: 'aveia com leite',
      intro: 'Informe as gramas do mingau já pronto. A informação nutricional se calcula com os adicionais que você marcou.',
      defaultEat: 250,
      options: [],
      chips(c) {
        const one = Math.round(c.perP / 5) * 5;
        const chips = [{ label: '1 tigela · 250 g', g: 250 }, { label: '1 porção da receita · ' + nf0.format(one) + ' g', g: one }];
        if (c.P > 1) chips.push({ label: '2 porções · ' + nf0.format(one * 2) + ' g', g: one * 2 });
        const all = Math.round(c.cooked / 5) * 5;
        if (c.P > 2 && all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: soma dos ingredientes menos a água que evapora (7% do líquido nos flocos grossos, 5% nos finos e 15% no corte de aço). É uma hipótese: se pesar o mingau pronto, use as gramas reais; calorias e proteína de cada porção da receita não mudam.',
        'Aveia (flocos e corte de aço, sem enriquecimento): USDA, aveia comum e instantânea, seca. Os rótulos variam: muitas marcas trazem cerca de 375 kcal e 12 a 13 g de proteína por 100 g; confira o seu. Usei a mesma composição para os três tipos de aveia.',
        'Leite integral e desnatado: USDA, com 1,03 g por ml. O leite UHT e o fresco vendidos na Malásia têm valores parecidos; confira o rótulo do seu.',
        'Banana, maçã com casca, mamão, tâmara (variedade medjool), mel, canela, leite em pó desnatado e chia: USDA. Na canela e na chia não entram todas as vitaminas do complexo B; as quantidades por porção são pequenas, mas a soma dessas linhas pode estar levemente subestimada.',
        'Sal: 39,34% de sódio. Sem desconto de perdas de vitaminas no cozimento. Açúcares adicionados: só o mel (a água da calda não tem nutrientes); os açúcares da banana, da tâmara e do leite são naturais.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, C, D e B12 (o leite as tem) não foram calculadas por este cartão.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: aveia ===== */

  });
  RECIPES.push(familyOf({
    id: 'aveia', family: 'Aveia',
    meta: AV_MINGAU.meta, menuDesc: AV_MINGAU.menuDesc,
    lede: AV_MINGAU.lede, variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [{ id: 'mingau', label: AV_MINGAU.title, short: 'Mingau', desc: 'Aveia cozida no leite, com mel opcional.', r: AV_MINGAU }]
  }));

})();
