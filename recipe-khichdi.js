/* RECEITA: khichdi — família Dal (khichdi, moong comum, moong com palak) · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const DA_KHICHDI = cap(() => {
/* ===== RECEITA: khichdi — Khichdi proteico de chana dal e basmati ===== */
(function () {
  const WATER_PER = 400;   /* ml de água por porção (inclui a água do refogado a seco, na versão simples) */
  const COOK_LOSS = 0.07;  /* perda de peso: água do refogado e vapor da descompressão (hipótese) */
  const RICE_YIELD = 3.3;  /* arroz cozido por 1 de arroz seco, informado por quem cozinha */
  const OIL_DENS = 0.92;   /* g por ml */
  const RATIOS = { p70: { dal: 85, rice: 35 }, p83: { dal: 100, rice: 20 }, p50: { dal: 60, rice: 60 } };
  const FULL = { onion: 50, garlic: 5, tomato: 60, ginger: 5, chili: 3, oil: 5, cumin: 1, turmeric: 1, garam: 1, lime: 10, cori: 5 };
  const SIMPLE = { onion: 50, garlic: 5 };

  /* Composição por 100 g de ingrediente cru.
     Chana dal: energia, proteína, gordura, carboidrato e fibra = valores médios publicados para a dal seca (referência indiana IFCT 2017);
     minerais, vitaminas e perfil de gorduras = grão-de-bico cru, USDA (gorduras reduzidas na proporção da gordura total da dal).
     Basmati: energia, proteína, gordura e fibra = basmati cru (CoFID); minerais e vitaminas = arroz branco de grão longo cru sem enriquecimento, USDA.
     Demais itens: USDA. */
  const DAL_N = { kcal: 360, carb: 60, prot: 21.5, fat: 5.3, sat: 0.55, mono: 1.19, poly: 2.4, trans: 0, chol: 0, fiber: 11,
    na: 24, ca: 57, fe: 4.31, mg: 79, p: 252, k: 718, zn: 2.76, cu: 0.847, mn: 2.204, b1: 0.477, b2: 0.212, b3: 1.541, b6: 0.535, fol: 557 };
  const RICE_N = { kcal: 351, carb: 78.5, prot: 8.1, fat: 0.5, sat: 0.14, mono: 0.16, poly: 0.14, trans: 0, chol: 0, fiber: 1.1,
    na: 5, ca: 28, fe: 0.8, mg: 25, p: 115, k: 115, zn: 1.09, cu: 0.11, mn: 1.09, b1: 0.07, b2: 0.049, b3: 1.6, b6: 0.164, fol: 8 };
  const ONION_N = { kcal: 40, carb: 9.34, prot: 1.1, fat: 0.1, sat: 0.04, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 1.7,
    na: 4, ca: 23, fe: 0.21, mg: 10, p: 29, k: 146, zn: 0.17, cu: 0.039, mn: 0.129, b1: 0.046, b2: 0.027, b3: 0.116, b6: 0.12, fol: 19 };
  const TOMATO_N = { kcal: 18, carb: 3.89, prot: 0.88, fat: 0.2, sat: 0.03, mono: 0.03, poly: 0.08, trans: 0, chol: 0, fiber: 1.2,
    na: 5, ca: 10, fe: 0.27, mg: 11, p: 24, k: 237, zn: 0.17, cu: 0.059, mn: 0.114, b1: 0.037, b2: 0.019, b3: 0.594, b6: 0.08, fol: 15 };
  const GARLIC_N = { kcal: 149, carb: 33.06, prot: 6.36, fat: 0.5, sat: 0.09, mono: 0.01, poly: 0.25, trans: 0, chol: 0, fiber: 2.1,
    na: 17, ca: 181, fe: 1.7, mg: 25, p: 153, k: 401, zn: 1.16, cu: 0.299, mn: 1.672, b1: 0.2, b2: 0.11, b3: 0.7, b6: 1.235, fol: 3 };
  const GINGER_N = { kcal: 80, carb: 17.77, prot: 1.82, fat: 0.75, sat: 0.2, mono: 0.15, poly: 0.15, trans: 0, chol: 0, fiber: 2,
    na: 13, ca: 16, fe: 0.6, mg: 43, p: 34, k: 415, zn: 0.34, cu: 0.226, mn: 0.229, b1: 0.025, b2: 0.034, b3: 0.75, b6: 0.16, fol: 11 };
  const CHILI_N = { kcal: 40, carb: 9.46, prot: 2, fat: 0.2, sat: 0.04, mono: 0.03, poly: 0.09, trans: 0, chol: 0, fiber: 1.5,
    na: 7, ca: 18, fe: 1.2, mg: 25, p: 46, k: 340, zn: 0.3, cu: 0.129, mn: 0.187, b1: 0.09, b2: 0.09, b3: 0.95, b6: 0.278, fol: 23 };
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74, trans: 0, chol: 0 };
  const CUMIN_N = { kcal: 375, carb: 44.24, prot: 17.81, fat: 22.27, sat: 1.54, mono: 14.04, poly: 3.28, trans: 0, chol: 0, fiber: 10.5,
    na: 168, ca: 931, fe: 66.36, mg: 366, p: 499, k: 1788, zn: 4.8, cu: 0.867, mn: 3.333, b1: 0.628, b2: 0.327, b3: 4.579, b6: 0.435, fol: 10 };
  const TURM_N = { kcal: 312, carb: 67.14, prot: 9.68, fat: 3.25, sat: 1.84, mono: 0.45, poly: 0.76, trans: 0, chol: 0, fiber: 22.7,
    na: 27, ca: 168, fe: 55, mg: 208, p: 299, k: 2080, zn: 4.5, cu: 1.3, mn: 19.8, b1: 0.058, b2: 0.15, b3: 1.35, b6: 0.107, fol: 20 };
  const LIME_N = { kcal: 25, carb: 8.42, prot: 0.42, fat: 0.07, sat: 0.01, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 0.4,
    na: 2, ca: 14, fe: 0.09, mg: 9, p: 16, k: 117, zn: 0.11, cu: 0.065, mn: 0.014, b1: 0.03, b2: 0.02, b3: 0.2, b6: 0.046, fol: 8 };
  const CORI_N = { kcal: 23, carb: 3.67, prot: 2.13, fat: 0.52, sat: 0.01, mono: 0.28, poly: 0.04, trans: 0, chol: 0, fiber: 2.8,
    na: 46, ca: 67, fe: 1.77, mg: 26, p: 48, k: 521, zn: 0.5, cu: 0.225, mn: 0.426, b1: 0.067, b2: 0.162, b3: 1.114, b6: 0.149, fol: 62 };
  const SALT_N = { na: 39340 };

  function calc(st) {
    const o = st.opts, P = st.amount, full = o.version === 'full';
    const rt = RATIOS[o.ratio], f = full ? FULL : SIMPLE;
    const q = per => Math.round(per * P);
    const x = {
      dal: q(rt.dal), rice: q(rt.rice), onion: q(f.onion), garlic: q(f.garlic),
      tomato: full ? q(f.tomato) : 0, ginger: full ? q(f.ginger) : 0, chili: full ? q(f.chili) : 0,
      oil: full ? q(f.oil) : 0,
      cumin: full ? q(f.cumin) : 0, turmeric: full ? q(f.turmeric) : 0, garam: full ? q(f.garam) : 0,
      hing: full ? Math.max(1, Math.round(P / 4)) : 0,
      lime: full ? q(f.lime) : 0, cori: full ? q(f.cori) : 0,
      salt: Math.max(1, Math.round((o.salt === 'std' ? 1 : 0.75) * P)),
      water: q(WATER_PER)
    };
    const oilG = x.oil * OIL_DENS;
    const total = x.dal + x.rice + x.onion + x.garlic + x.tomato + x.ginger + x.chili + oilG + x.cumin + x.turmeric + x.garam +
      x.hing + x.salt + x.water + x.lime + x.cori;
    const cooked = total * (1 - COOK_LOSS);
    /* Volume na panela (ml): água + grãos de molho (descontados os vazios entre eles) + legumes e ervas. */
    const veg = x.onion + x.garlic + x.tomato + x.ginger + x.chili + x.cori;
    const fill = x.water + (x.dal * 1.7 + x.rice * 1.4) * 0.6 + veg * 0.8;
    const cap = Number(o.pot) * 1000;
    const maxPer = Math.max(1, Math.floor(cap * 0.5 / (fill / P)));
    const lots = Math.max(1, Math.ceil(P / maxPer));
    const per = {};
    Object.keys(x).forEach(k => { per[k] = x[k] / lots; });
    return Object.assign({}, x, { P, full, rt, oilG, total, cooked, fill, cap, maxPer, lots, per, perP: cooked / P });
  }

  function rows(c) {
    const multi = c.lots > 1;
    const T = k => c[k], L = k => Math.max(1, Math.round(c.per[k]));
    const g = v => nf0.format(v) + ' g', ml = v => nf0.format(v) + ' ml';
    const row = (name, sub, k, fmt, hf) => ({ name, sub, vs: fmt(T(k)), ps: fmt(L(k)), h: hf ? hf(multi ? L(k) : T(k)) : '' });
    const r = [];
    r.push(row('Chana dal', 'grão-de-bico partido, de molho', 'dal', g));
    r.push(row('Arroz basmati (chawal)', 'lavado, de molho 20 min', 'rice', g, v => '≈ ' + nf0.format(v * RICE_YIELD) + ' g cozido'));
    r.push(row('Cebola (pyaz)', 'picada', 'onion', g));
    r.push(row('Alho (lahsun)', 'picado', 'garlic', g));
    if (c.full) {
      r.push(row('Gengibre (adrak)', 'ralado', 'ginger', g));
      r.push(row('Pimenta verde (hari mirch)', 'picada', 'chili', g));
      r.push(row('Tomate (tamatar)', 'picado', 'tomato', g));
      r.push(row('Óleo (tel)', '', 'oil', ml, v => '≈ ' + spoon(v / 5, 'colher de chá', 'colheres de chá')));
      r.push(row('Cominho em grão (jeera)', '', 'cumin', g));
      r.push(row('Hing (asafétida)', 'em pó, uma pitada grande por 1 g', 'hing', g));
      r.push(row('Cúrcuma (haldi)', 'em pó', 'turmeric', g));
      r.push(row('Garam masala', 'em pó', 'garam', g));
    }
    r.push(row('Sal (namak)', '', 'salt', g, v => '≈ ' + spoon(v / 6, 'colher de chá', 'colheres de chá')));
    r.push(row('Água (pani)', c.full ? '' : 'uma parte vai no refogado a seco', 'water', ml));
    if (c.full) {
      r.push(row('Suco de limão (nimbu)', 'só no final', 'lime', ml));
      r.push(row('Coentro fresco (dhania)', 'picado, só no final', 'cori', g));
    }
    return r;
  }

  function verdict(c) {
    const capL = nf0.format(c.cap / 1000);
    if (c.lots === 1) {
      return { cls: 'good', pill: 'Tranquilo', title: 'Cabe em uma panela de ' + capL + ' L',
        desc: 'Ocupa cerca de ' + nf0.format(c.fill / c.cap * 100) + '% da panela. Dal e arroz espumam e incham, por isso o limite seguro é metade. Confira o manual da sua panela.' };
    }
    const each = c.P / c.lots;
    return { cls: c.lots === 2 ? 'warn' : 'crit', pill: 'Divida', title: 'Faça ' + c.lots + ' lotes iguais, de ' + (each % 1 ? nf1.format(each) : nf0.format(each)) + ' porções cada',
      desc: 'Esta quantidade passa de metade da panela de ' + capL + ' L, o limite para dal e arroz, que espumam e incham. Cozinhe cada lote em separado; a coluna “Por lote” mostra as quantidades. Confira o manual da sua panela.' };
  }

  function steps(c) {
    const L = c.lots, f = c.full;
    const lg = k => nf0.format(Math.max(1, Math.round(c.per[k])));
    const lml = k => nf0.format(Math.max(1, Math.round(c.per[k])));
    const lotNote = L > 1 ? '<p class="lotnote">Daqui até o fim, repita para cada um dos ' + L + ' lotes, com os valores por lote. O molho da etapa 1 pode ser feito de uma vez para todos.</p>' : '';
    const refW = f ? 0 : Math.max(10, Math.round(10 * c.P / L / 5) * 5);
    const pressW = Math.max(1, Math.round(c.per.water) - refW);
    const s = [];
    s.push({ id: 'molho', title: 'Deixar a dal de molho', body: '<ul>' +
      '<li>Lave <b>' + nf0.format(c.dal) + ' g</b> de chana dal e cubra com água fria. Deixe de molho por <b>no mínimo 2 horas</b>; o ideal é 4.</li>' +
      '<li>Escorra e jogue fora a água do molho: ela leva parte dos oligossacarídeos, os açúcares que causam gases.</li>' +
      '<li>Nos últimos <b>20 minutos</b>, lave <b>' + nf0.format(c.rice) + ' g</b> de basmati até a água sair quase clara e deixe de molho. Escorra os dois antes de usar.</li>' +
      '</ul><p class="tip">Por quê: o molho hidrata o grão, encurta a pressão e deixa a dal mais macia e leve de digerir.</p>',
      timers: [{ id: 'molho', label: 'Molho da dal (mínimo)', secs: 7200 }] });
    if (f) {
      s.push({ id: 'tadka', title: 'Tadka: especiarias no óleo', body: lotNote + '<ul>' +
        '<li>Panela de pressão <b>aberta</b>, fogo <b>médio</b>. Aqueça <b>' + lml('oil') + ' ml</b> de óleo por 30 segundos.</li>' +
        '<li>Junte <b>' + lg('cumin') + ' g</b> de jeera e espere chiar, cerca de 15 segundos.</li>' +
        '<li>Junte <b>' + lg('hing') + ' g</b> de hing e mexa 3 segundos. Não deixe escurecer: cominho e hing queimados amargam o prato.</li>' +
        '</ul><p class="tip">Panela de pressão de inox ou alumínio: fogo médio. Se a sua for antiaderente, use médio-baixo.</p>' });
      s.push({ id: 'refogo', title: 'Refogar a base', body: '<ul>' +
        '<li>Junte <b>' + lg('onion') + ' g</b> de cebola. Fogo <b>médio</b>, mexendo, até ficar translúcida e levemente dourada, cerca de 5 minutos.</li>' +
        '<li>Junte <b>' + lg('garlic') + ' g</b> de alho, <b>' + lg('ginger') + ' g</b> de gengibre e <b>' + lg('chili') + ' g</b> de pimenta verde. Mexa 1 minuto, até sentir o aroma.</li>' +
        '</ul>', timers: [{ id: 'refogo', label: 'Refogado da cebola', secs: 300 }] });
      s.push({ id: 'tomate', title: 'Tomate e especiarias em pó', body: '<ul>' +
        '<li>Junte <b>' + lg('tomato') + ' g</b> de tomate, <b>' + lg('turmeric') + ' g</b> de haldi e <b>' + lg('garam') + ' g</b> de garam masala.</li>' +
        '<li>Fogo <b>médio</b>, mexendo, até o tomate desmanchar e o óleo aparecer nas bordas, cerca de 4 minutos.</li>' +
        '<li>Se grudar no fundo, pingue um pouco de água. Nunca mais óleo.</li>' +
        '</ul>', timers: [{ id: 'tomate', label: 'Tomate desmanchando', secs: 240 }] });
    } else {
      s.push({ id: 'refogo', title: 'Refogar a seco', body: lotNote + '<ul>' +
        '<li>Panela de pressão <b>aberta</b>, fogo <b>médio</b>. Coloque <b>' + lg('onion') + ' g</b> de cebola e <b>' + lg('garlic') + ' g</b> de alho com <b>' + nf0.format(refW) + ' ml</b> de água, tirada da água da receita.</li>' +
        '<li>Mexa até a água evaporar e a cebola ficar transparente e levemente dourada, cerca de 4 minutos.</li>' +
        '<li>Se grudar, pingue mais um pouco de água. Nunca óleo.</li>' +
        '</ul><p class="tip">Sem óleo, o fundo gruda mais rápido. Em inox ou alumínio, mexa sempre; em antiaderente, use fogo médio-baixo.</p>',
        timers: [{ id: 'refogo', label: 'Refogado a seco', secs: 240 }] });
    }
    s.push({ id: 'pressao', title: 'Cozinhar na pressão', body: '<ul>' +
      '<li>Junte a dal e o arroz escorridos (<b>' + lg('dal') + ' g</b> e <b>' + lg('rice') + ' g</b>), <b>' + lg('salt') + ' g</b> de sal e <b>' + nf0.format(pressW) + ' ml</b> de água. Mexa uma vez.</li>' +
      '<li>Feche a panela. Fogo <b>alto</b> até a primeira pressão (primeiro apito).</li>' +
      '<li>Baixe para fogo <b>baixo</b> e conte <b>15 minutos</b> (cerca de 5 apitos). A chana dal é firme e precisa desse tempo.</li>' +
      '</ul>', timers: [{ id: 'pressao', label: 'Pressão em fogo baixo', secs: 900 }] });
    s.push({ id: 'desc', title: 'Descompressão natural e textura', body: '<ul>' +
      '<li>Desligue o fogo e deixe a pressão sair sozinha, de 10 a 15 minutos. Não force a válvula: o khichdi espuma.</li>' +
      '<li>Abra e mexa com colher de pau. Amasse levemente metade dos grãos contra a lateral para dar cremosidade sem ghee.</li>' +
      '<li>Se estiver grosso, acerte com água quente, aos poucos.</li>' +
      '</ul>', timers: [{ id: 'desc', label: 'Descompressão natural', secs: 600 }] });
    s.push({ id: 'final', title: f ? 'Finalizar' : 'Provar e servir', body: f
      ? '<ul><li>Fora do fogo, misture <b>' + lml('lime') + ' ml</b> de suco de limão e <b>' + lg('cori') + ' g</b> de coentro.</li>' +
        '<li>Prove e ajuste com mais limão antes de pensar em mais sal.</li></ul>'
      : '<ul><li>Prove. Se faltar sabor, acerte na mesa com um fio de limão em vez de mais sal.</li>' +
        '<li>Sirva quente. Ele firma ao esfriar: reaqueça com um pouco de água.</li></ul>' });
    return s;
  }

  function mixOf(c) {
    return { comps: [
      { g: c.dal, moist: 11, n: DAL_N },
      { g: c.rice, moist: 11, n: RICE_N },
      { g: c.onion, moist: 89, n: ONION_N },
      { g: c.garlic, moist: 59, n: GARLIC_N },
      { g: c.tomato, moist: 94, n: TOMATO_N },
      { g: c.ginger, moist: 79, n: GINGER_N },
      { g: c.chili, moist: 88, n: CHILI_N },
      { g: c.oilG, moist: 0, n: OIL_N },
      { g: c.cumin, moist: 8, n: CUMIN_N },
      { g: c.garam, moist: 8, n: CUMIN_N },
      { g: c.turmeric, moist: 12, n: TURM_N },
      { g: c.salt, moist: 0, n: SALT_N },
      { g: c.water, moist: 100 },
      { g: c.lime, moist: 90, n: LIME_N },
      { g: c.cori, moist: 92, n: CORI_N }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'khichdi',
    meta: { cat: 'Indiano', tipo: 'Prato principal', ativo: 20, pas: 35, main: ['Chana dal', 'Arroz basmati'], eq: 'Panela de pressão', minOpts: { version: 'simple' } },
    title: 'Khichdi proteico de chana dal e basmati',
    menuDesc: 'De 1 a 20 porções, versão completa ou simples, na panela de pressão.',
    lede: 'Khichdi com mais dal do que arroz para subir a proteína. Base por porção: 85 g de chana dal e 35 g de basmati secos (proporção 70:30), sem ghee e, na versão completa, com 5 ml de óleo.',
    amount: {
      label: 'Quantidade de porções',
      min: 1, max: 20, step: 1, def: 4, unit: 'porções',
      ticks: ['1', '5', '10', '15', '20'],
      presets: [{ label: '1 porção', amount: 1 }, { label: '5 porções · 1 por pessoa', amount: 5 }, { label: '10 porções', amount: 10 }]
    },
    options: [
      { id: 'version', label: 'Versão', choices: [{ id: 'full', label: 'Completa' }, { id: 'simple', label: 'Simples' }], def: 'full' },
      { id: 'ratio', label: 'Dal : arroz (peso seco)', choices: [{ id: 'p70', label: '70:30' }, { id: 'p83', label: '83:17' }, { id: 'p50', label: '50:50' }], def: 'p70' },
      { id: 'salt', label: 'Sal por porção', choices: [{ id: 'low', label: '0,75 g' }, { id: 'std', label: '1 g' }], def: 'low' },
      { id: 'pot', label: 'Panela de pressão', choices: [{ id: '3', label: '3 L' }, { id: '5', label: '5 L' }, { id: '7', label: '7 L' }], def: '5' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Peso pronto, estimado', v: c.cooked, p: c.cooked / c.lots };
      c.tableNote = (c.lots > 1 ? 'Total para tudo; use “Por lote” na panela (arredondado). ' : '') +
        'Por porção seca: ' + c.rt.dal + ' g de dal e ' + c.rt.rice + ' g de arroz.';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = c.perP / 100;
      c.tiles = [
        { k: 'Pronto, estimado', v: nf0.format(c.cooked) + ' g', s: '≈ ' + nf0.format(c.perP) + ' g por porção' },
        { k: 'Proteína por porção', v: nf0.format(n.prot * f) + ' g', s: nf0.format(n.kcal * f) + ' kcal · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Base: 340 g de chana dal, 140 g de basmati e 1.600 ml de água para 4 porções. A água dá um khichdi cremoso; para mais seco, tire 50 ml por porção.',
      'Versão simples: só dal, arroz, cebola, alho e sal, sem óleo. Para dar sabor, a cebola e o alho são refogados a seco, com um pouco da água da receita.',
      'Sal: 0,75 g por porção mantém o sódio perto do seu limite de 400 mg; 1 g passa um pouco. As quantidades são arredondadas em gramas inteiros, então em 1 ou 2 porções o sal reduzido arredonda para cima.',
      'Rendimento do arroz: 3,3 para 1, como você mediu. Aqui o arroz cozinha junto com a dal, então a equivalência em arroz cozido é só uma referência de porção.',
      'Capacidade da panela: referência geral. Dal e arroz espumam e incham, por isso o cálculo usa no máximo metade do volume (o limite geral das panelas de pressão é dois terços). O manual da sua panela manda.',
      '“5 porções · 1 por pessoa” é um atalho provisório: o valor de “Família de 5” ainda precisa da sua confirmação (adultos e crianças comem porções diferentes).'
    ],
    verse: '1Co 10.31: comer e beber para a glória de Deus. Preparar o alimento da casa também é serviço (Pv 31.15).',
    nutri: {
      eatLabel: 'Khichdi consumido',
      of: 'khichdi',
      intro: 'Informe as gramas do khichdi já pronto. A informação nutricional se calcula na hora.',
      defaultEat: 300,
      options: [],
      hide: ['sugar'],
      chips(c) {
        const one = Math.round(c.perP / 5) * 5;
        const chips = [{ label: '1 concha · 150 g', g: 150 }, { label: '1 prato · 300 g', g: 300 }, { label: '1 porção da receita · ' + nf0.format(one) + ' g', g: one }];
        const all = Math.round(c.cooked / 5) * 5;
        if (all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: soma dos ingredientes menos 7% (água do refogado e vapor da descompressão). É uma hipótese. Se o seu khichdi ficar mais seco ou mais líquido, pese a panela pronta e use as gramas reais; calorias e proteína da porção da receita não mudam.',
        'Chana dal: energia, macronutrientes e fibra são valores médios publicados para a dal seca (referência indiana IFCT 2017). Minerais, vitaminas e perfil de gorduras vêm do grão-de-bico cru da USDA, o mesmo grão com casca. A TACO não traz chana dal.',
        'Arroz basmati: energia, proteína, gordura e fibra do basmati cru (tabela britânica CoFID). Minerais e vitaminas do arroz branco de grão longo cru sem enriquecimento (USDA), porque o basmati importado em geral não é enriquecido. Se o seu for, ferro e folato sobem.',
        'Cebola, tomate, alho, gengibre, pimenta, cominho, cúrcuma, limão e coentro: USDA. O garam masala usa a composição do cominho como aproximação, e o hing (cerca de 1 g na panela) não entra no cálculo.',
        'Óleo: perfil do óleo de soja (USDA). Se você usa óleo de palma ou de coco, as gorduras saturadas sobem bastante. A conta usa 0,92 g por ml.',
        'Açúcares totais não são mostrados: as tabelas divergem para leguminosas. Açúcares adicionados: zero. Sem desconto de perdas de vitaminas no cozimento.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, C, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: khichdi ===== */

  });

  /* Moong dal: panela comum (250 g, 1 h de molho, 5 porções) e pressão com palak (4 porções). Reconstruída das conversas de 16/10/2026. */
  const moongOf = palak => dishOf({
    id: palak ? 'moongpalak' : 'moong', per: 250,
    meta: { cat: 'Indiano', tipo: 'Leguminosas', ativo: 15, pas: palak ? 25 : 90, main: ['Moong dal'], eq: palak ? 'Panela de pressão' : 'Panela comum' },
    title: palak ? 'Moong dal com palak na pressão' : 'Moong dal na panela comum',
    lede: palak ? 'Dhuli moong (amarela, partida) na pressão com espinafre: mais potássio e fibra. Não descarte a água do cozimento.'
      : 'Dhuli moong com 1 hora de molho, cozida só na água e refogada com alho e cebola. Base: 250 g de dal para 5 porções de cerca de 280 g.',
    amount: { label: 'Moong dal seca', min: 125, max: 1000, step: 125, def: 250, unit: 'g', ticks: ['125 g', '500 g', '1 kg'], presets: [{ label: '250 g · como fiz', amount: 250 }, { label: '500 g', amount: 500 }] },
    options: [{ id: 'tomate', label: 'Tomate', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Com' }], def: palak ? 'com' : 'sem' }],
    servings: c => Math.max(1, Math.round(c.q.dal / (palak ? 62.5 : 50))),
    ing: [
      { id: 'dal', name: 'Moong dal amarela (dhuli moong)', q: 250, n: NUT.moong, moist: 10, loss: -3.0, sub: palak ? 'lavada' : 'lavada, 1 hora de molho' },
      palak ? { id: 'palak', name: 'Espinafre (palak)', q: 200, loss: 0.1, n: NUT.palak, sub: 'picado' } : null,
      { id: 'cebola', name: 'Cebola (pyaz)', q: 100, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'alho', name: 'Alho (lahsun)', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'tomate', name: 'Tomate (tamatar)', q: 100, when: o => o.tomate === 'com', loss: 0.2, n: NUT.tomate },
      { id: 'oleo', name: 'Óleo (tel)', q: palak ? 18 : 23, n: NUT.oleo, oil: true, sub: '5 ml por porção', h: g => H.ml(g, OIL_DENS) },
      { id: 'jeera', name: 'Cominho em grão (jeera)', q: 3, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'haldi', name: 'Haldi', q: 2, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'sal', name: 'Sal (namak)', q: palak ? 3 : 4, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água (pani)', q: palak ? 900 : 1000, loss: palak ? 0.85 : 0.9, moist: 100, n: {} }
    ].filter(Boolean),
    steps: c => {
      const q = c.q, g = c.g, s = [];
      if (palak) {
        s.push({ id: 'lava', title: 'Lavar', body: '<ul><li>Lave ' + g('dal') + ' de dal até a água sair clara. Molho opcional de 20 minutos.</li></ul>' });
        s.push({ id: 'pressao', title: 'Pressão', body: '<ul><li>Dal, água (' + g('agua') + '), haldi e sal na pressão. <b>2 apitos</b> em fogo médio e deixe a pressão sair sozinha.</li></ul>', timers: [{ id: 'pressao', label: 'Pressão', secs: 600 }] });
      } else {
        s.push({ id: 'molho', title: 'Molho de 1 hora', body: '<ul><li>Lave ' + g('dal') + ' de dal e deixe de molho em água por <b>1 hora</b>. Escorra.</li></ul>', timers: [{ id: 'molho', label: 'Molho', secs: 3600 }] });
        s.push({ id: 'ferve', title: 'Cozinhar na água', body: '<ul><li>Panela comum com ' + g('agua') + ' de água, o dal e o haldi. Ferva e abaixe o fogo.</li><li>Cozinhe semitampado <b>20 a 25 minutos</b>, mexendo de vez em quando, até desmanchar. Tire a espuma do começo.</li></ul>', timers: [{ id: 'ferve', label: 'Cozimento', secs: 1380 }] });
      }
      s.push({ id: 'tadka', title: 'Refogado (tadka)', body: '<ul><li>Numa frigideira, aqueça o óleo (' + g('oleo') + '). Junte o jeera e espere chiar, 20 segundos.</li><li>Cebola (' + g('cebola') + ') até dourar, uns 6 minutos; alho (' + g('alho') + ') por 1 minuto' + (q.tomate ? '; tomate (' + g('tomate') + ') até desmanchar' : '') + '.</li></ul>', timers: [{ id: 'tadka', label: 'Refogado', secs: 420 }] });
      s.push({ id: 'junta', title: 'Juntar', body: '<ul><li>Despeje o refogado no dal' + (palak ? ' e junte o palak (' + g('palak') + '). Ferva 3 minutos' : (q.sal ? ', acerte o sal (' + g('sal') + ')' : '') + ' e ferva 2 minutos') + '.</li><li>Grosso demais? Um pouco de água quente.</li></ul>' });
      return s;
    },
    eatLabel: 'Dal consumido', of: 'dal pronto', defaultEat: 280,
    fine: ['Quantidades reconstruídas das conversas de outubro: confira com o que você costuma usar e edite na tabela. Dhuli moong é o dal mais leve para o intestino fora de crise.']
  });
  splitFamily({
    id: 'khichdi', family: 'Dal',
    meta: { cat: 'Indiano', tipo: 'Leguminosas', ativo: 15, pas: 40, main: ['Dal'], eq: 'Panela comum ou de pressão' },
    menuDesc: 'Moong dal na panela comum, moong com palak na pressão e khichdi proteico.',
    lede: 'Dal em três jeitos. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'khichdi', label: 'Khichdi proteico', short: 'Khichdi', desc: 'Chana dal e basmati, mais dal que arroz.', r: DA_KHICHDI },
      { id: 'moong', label: 'Moong dal na panela comum', short: 'Moong comum', desc: '1 hora de molho, alho e cebola.', r: moongOf(false) },
      { id: 'moongpalak', label: 'Moong dal com palak', short: 'Moong com palak', desc: 'Na pressão, com espinafre.', r: moongOf(true) }
    ]
  }, [
 {
  "id": "khichdi",
  "family": "Khichdi proteico",
  "v": [
   "khichdi"
  ],
  "base": [
   "Dal (chana dal)",
   "Arroz",
   "Cúrcuma (haldi) e cominho",
   "Água"
  ]
 },
 {
  "id": "moongdal",
  "family": "Moong dal",
  "v": [
   "moong",
   "moongpalak"
  ],
  "base": [
   "Moong dal",
   "Tadka: óleo, cominho, alho, cebola",
   "Haldi",
   "Sal"
  ],
  "vlede": "Mesmo dal: a variação com palak leva espinafre e tomate a mais."
 }
]);

})();
