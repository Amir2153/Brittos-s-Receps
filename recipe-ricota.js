/* ===== RECEITA: ricota — Ricota (família): firme, mole, pasta para pão e paneer =====
   v03 · 2026-12-07 · padrão do cartão v06: o ponto vira variação, com o paneer prensado como nova variação;
   quadro do clima para escorrer e prensar; processador ou à mão na pasta.
   v02 · 2026-12-07 · padrão do cartão v05 (variações em `extras`, mínimos, linhas fundamentais com caixa "Usar",
   vários veredictos e quantidades editáveis nativas: `ovNative`). Substitui a v01 (29/11/2026).
   Base: 40 ml de ácido por litro de leite; sal 0,5% sobre a ricota escorrida (opcional). */
(function () {
  const ACID_PER_L = 40;       /* ml de ácido por litro de leite (limão ou vinagre a ~5%) */
  const ACID_MIN_L = 30;       /* abaixo disto, avisa que pode não coalhar */
  const ACID_RESERVE = 10;     /* ml de reserva por litro */
  const SALT_PCT = 0.5;        /* g de sal por 100 g de ricota, na opção "Leve" */
  const YOG_PCT = 15;          /* pasta: g de iogurte por 100 g de ricota */
  const WHEY_PCT = 10;         /* pasta: ml de soro por 100 g de ricota */
  const NA_LIMIT = 400;        /* mg de sódio por porção (meta do programa) */
  const PORTION = 60;          /* g: porção de referência para o aviso de sódio */

  /* Leite: sólidos que ficam no coalho por litro e composição-base da ricota (USDA SR Legacy 01036 e 01037). */
  const MILK = {
    whole: { label: 'integral', dry: 62, baseMoist: 71.7,
      n: { kcal: 174, carb: 3.04, sugar: 0.27, prot: 11.26, fat: 12.98, sat: 8.295, mono: 3.627, poly: 0.385, trans: 0, chol: 51, fiber: 0,
        na: 40, ca: 207, fe: 0.38, mg: 11, p: 158, k: 105, zn: 1.16, cu: 0.021, mn: 0.006, b1: 0.013, b2: 0.195, b3: 0.104, b6: 0.043, fol: 12 } },
    semi: { label: 'semidesnatado', dry: 45, baseMoist: 74.4,
      n: { kcal: 138, carb: 5.14, sugar: 0.31, prot: 11.39, fat: 7.91, sat: 4.927, mono: 2.314, poly: 0.26, trans: 0, chol: 31, fiber: 0,
        na: 45, ca: 272, fe: 0.44, mg: 15, p: 183, k: 125, zn: 1.34, cu: 0.034, mn: 0.01, b1: 0.021, b2: 0.185, b3: 0.078, b6: 0.02, fol: 13 } }
  };
  const MOIST_DELTA = { soft: 3, firm: -4, paste: -4, paneer: -16 };   /* umidade final, em pontos sobre a base da tabela */

  const YOGS_N = { kcal: 42, carb: 6, sugar: 6, prot: 4, fat: 0.2, sat: 0.1, mono: 0.05, poly: 0.01, trans: 0, chol: 2, fiber: 0,
    na: 50, ca: 140, fe: 0.05, mg: 12, p: 110, k: 170, zn: 0.6, cu: 0.01, mn: 0.01, b1: 0.03, b2: 0.2, b3: 0.1, b6: 0.04, fol: 7 };
  const WHEY_N = { kcal: 24, carb: 5.12, sugar: 5.12, prot: 0.76, fat: 0.09, sat: 0.057, mono: 0.025, poly: 0.004, chol: 1, fiber: 0,
    na: 48, ca: 103, fe: 0.08, mg: 10, p: 78, k: 143, zn: 0.43, cu: 0.004, mn: 0.002, b1: 0.033, b2: 0.14, b3: 0.079, b6: 0.031, fol: 1 };
  const SALT_N = { na: 39340 };

  /* Temperos das variações: g por 100 g de ricota; composição por 100 g (USDA, cru ou seco). */
  const X = [
    { id: 'alho', per: 2, moist: 59, label: 'alho', name: 'Alho (lahsun)', sub: 'ralado bem fino', n: { kcal: 149, carb: 33.06, prot: 6.36, fat: 0.5, sat: 0.09, poly: 0.25, fiber: 2.1,
      na: 17, ca: 181, fe: 1.7, mg: 25, p: 153, k: 401, zn: 1.16, cu: 0.299, mn: 1.672, b1: 0.2, b2: 0.11, b3: 0.7, b6: 1.235, fol: 3 } },
    { id: 'ervas', per: 5, moist: 88, label: 'ervas', name: 'Salsinha e cebolinha (ajmod, hara pyaz)', sub: 'picadas, bem secas', n: { kcal: 36, carb: 6.33, sugar: 0.85, prot: 2.97, fat: 0.79, sat: 0.13, mono: 0.3, poly: 0.12, fiber: 3.3,
      na: 56, ca: 138, fe: 6.2, mg: 50, p: 58, k: 554, zn: 1.07, cu: 0.149, mn: 0.16, b1: 0.086, b2: 0.098, b3: 1.31, b6: 0.09, fol: 152 } },
    { id: 'limao', per: 1, moist: 82, label: 'raspas de limão', name: 'Raspas de limão (nimbu ka chhilka)', sub: 'só a parte verde', n: { kcal: 47, carb: 16, prot: 1.5, fat: 0.3, fiber: 10.6,
      na: 6, ca: 134, fe: 0.8, mg: 15, p: 12, k: 160, zn: 0.25, cu: 0.09, b1: 0.06, b2: 0.08, b3: 0.4, b6: 0.17, fol: 13 } },
    { id: 'zaatar', per: 2, moist: 8, label: 'zaatar', name: 'Zaatar (tomilho, gergelim e sumagre)', sub: 'de preferência sem sal', n: { kcal: 276, carb: 63.9, prot: 9.1, fat: 7.4, sat: 2.7, mono: 0.5, poly: 1.2, fiber: 37,
      na: 55, ca: 1890, fe: 20, mg: 220, p: 201, k: 814, zn: 6.2, cu: 0.86, mn: 7.87, b1: 0.51, b2: 0.4, b3: 4.9, b6: 0.55, fol: 274 } },
    { id: 'azeite', per: 3, moist: 0, label: 'azeite', name: 'Azeite de oliva (jaitun ka tel)', sub: 'extravirgem; em ml', ml: true, n: { kcal: 884, fat: 100, sat: 13.8, mono: 73, poly: 10.5 } },
    { id: 'coentro', per: 4, moist: 92, label: 'coentro', name: 'Coentro fresco (dhania)', sub: 'picado', n: { kcal: 23, carb: 3.67, prot: 2.13, fat: 0.52, mono: 0.28, poly: 0.04, fiber: 2.8,
      na: 46, ca: 67, fe: 1.77, mg: 26, p: 48, k: 521, zn: 0.5, cu: 0.225, mn: 0.426, b1: 0.067, b2: 0.162, b3: 1.114, b6: 0.149, fol: 62 } },
    { id: 'pimenta', per: 2, moist: 88, label: 'pimenta verde', name: 'Pimenta verde (hari mirch)', sub: 'sem sementes, picadinha', n: { kcal: 40, carb: 9.46, prot: 2, fat: 0.2, fiber: 1.5,
      na: 7, ca: 18, fe: 1.2, mg: 25, p: 46, k: 340, zn: 0.3, cu: 0.129, mn: 0.187, b1: 0.09, b2: 0.09, b3: 0.95, b6: 0.278, fol: 23 } },
    { id: 'cominho', per: 1, moist: 8, label: 'cominho', name: 'Cominho torrado e moído (bhuna jeera)', sub: '', n: { kcal: 375, carb: 44.2, prot: 17.8, fat: 22.3, sat: 1.5, mono: 14, poly: 3.3, fiber: 10.5,
      na: 168, ca: 931, fe: 66.4, mg: 366, p: 499, k: 1788, zn: 4.8, cu: 0.87, mn: 3.33, b1: 0.63, b2: 0.33, b3: 4.6, b6: 0.44, fol: 10 } },
    { id: 'canela', per: 1, moist: 11, label: 'canela', name: 'Canela em pó (dalchini)', sub: '', n: { kcal: 247, carb: 80.6, sugar: 2.2, prot: 4, fat: 1.2, fiber: 53.1,
      na: 10, ca: 1002, fe: 8.3, mg: 60, p: 64, k: 431, zn: 1.83, cu: 0.34, mn: 17.47, b1: 0.022, b2: 0.041, b3: 1.33, b6: 0.158, fol: 6 } },
    { id: 'baunilha', per: 1, moist: 53, label: 'baunilha', name: 'Extrato de baunilha', sub: 'sem açúcar; em ml', ml: true, n: { kcal: 288, carb: 12.65, sugar: 12.65, na: 9, k: 148, ca: 11, mg: 12 } }
  ];

  const ACID = {
    lemon: { name: 'Suco de limão coado (nimbu ka ras)', short: 'suco de limão' },
    white: { name: 'Vinagre branco (safed sirka)', short: 'vinagre branco' },
    apple: { name: 'Vinagre de maçã (seb ka sirka)', short: 'vinagre de maçã' }
  };
  const KEYS = {
    milk: { name: 'leite', hint: 'Sem leite não há ricota: o cartão zera tudo.' },
    acid: { name: 'ácido', hint: 'Sem limão ou vinagre o leite quente não coalha. Iogurte natural (cerca de 150 g por litro) coalha, mas mais devagar e com menos rendimento.' }
  };

  function calc(st) {
    const o = st.opts || {}, ml0 = st.amount;
    let xs = st.xs || {};
    if (o.minimal) xs = {};
    const skip = st.skip || {}, use = id => !skip[id], on = id => !!xs[id];
    const ov = st.ov || {};
    const oval = (id, base) => { const v = Number(ov[id]); return (id in ov) && base > 0 && isFinite(v) && v >= 0 ? v : base; };
    const m = MILK[o.milk] || MILK.whole, tex = MOIST_DELTA[o.texture] != null ? o.texture : 'firm';
    const moist = m.baseMoist + MOIST_DELTA[tex];
    const paste = tex === 'paste';

    /* 1º nível: leite e ácido (base = quantidade escolhida) */
    const b0 = {};
    b0.milk = use('milk') ? ml0 : 0;
    const x = { milk: oval('milk', b0.milk) };
    b0.acid = x.milk > 0 && use('acid') ? Math.max(1, Math.round(ACID_PER_L * x.milk / 1000)) : 0;   /* acompanha o leite atual */
    x.acid = oval('acid', b0.acid);
    const L = x.milk / 1000;
    const acidOk = x.acid > 0;
    x.ricota = acidOk ? Math.round(m.dry * L / (1 - moist / 100)) : 0;
    /* 2º nível: o que depende da ricota acompanha o leite atual */
    const q = per => x.ricota ? Math.max(1, Math.round(per * x.ricota / 100)) : 0;
    b0.salt = o.salt === 'light' ? q(SALT_PCT) : 0;
    b0.yog = paste ? q(YOG_PCT) : 0;
    b0.whey = paste ? q(WHEY_PCT) : 0;
    X.forEach(e => { b0[e.id] = on(e.id) ? q(e.per) : 0; });
    ['salt', 'yog', 'whey'].concat(X.map(e => e.id)).forEach(id => { x[id] = oval(id, b0[id]); });
    x.reserve = Math.round(ACID_RESERVE * L);

    const curdN = {}, f = (100 - moist) / (100 - m.baseMoist);
    Object.keys(m.n).forEach(k => { curdN[k] = m.n[k] * f; });
    const comps = [
      { g: x.ricota, moist, n: curdN, label: 'ricota' },
      { g: x.salt, moist: 0, n: SALT_N, label: 'sal' },
      { g: x.yog, moist: 88, n: YOGS_N, label: 'iogurte' },
      { g: x.whey, moist: 93, n: WHEY_N, label: 'soro' }
    ].concat(X.map(e => ({ g: x[e.id] * (e.ml ? (e.id === 'azeite' ? 0.92 : 1) : 1), moist: e.moist, n: e.n, label: e.label })));
    const finalG = comps.reduce((s, p) => s + p.g, 0);
    const heatMin = Math.round(6 + 6 * L);
    const env = st.env || { room: 28, out: 31, place: 'auto' }, room = env.room, hot = room > 25;
    const place = env.place === 'auto' ? (hot ? 'geladeira' : 'sala') : env.place;
    return { o, m, moist, tex, paste, b0, x, L, xs, on, use, skip, comps, finalG: finalG || 1, real: finalG, heatMin, env, room, hot, place, mao: o.metodo === 'mao' };
  }

  function mixOf(c) { return { comps: c.comps.map(p => ({ g: p.g, moist: p.moist, n: p.n })), cookedG: c.finalG }; }

  function rows(c) {
    const x = c.x, b0 = c.b0, o = c.o;
    const out = [];
    const key = (id, name, sub, v, orig, u, h) => {
      const off = !c.use(id) || (id === 'acid' && !c.use('milk'));
      out.push({ id, key: true, name, label: name, sub, off, offNote: 'removido da receita', vs: nf0.format(v) + ' ' + u, h: h || '', orig, num: v, u });
    };
    key('milk', 'Leite ' + c.m.label + ' fresco (doodh)', 'pasteurizado comum; não UHT', x.milk, b0.milk, 'ml',
      '≈ ' + String(Math.round(c.L * 10) / 10).replace('.', ',') + (c.L <= 1 ? ' litro' : ' litros'));
    key('acid', ACID[o.acid] ? ACID[o.acid].name : ACID.lemon.name, x.reserve ? '+ ' + nf0.format(x.reserve) + ' ml de reserva' : '', x.acid, b0.acid, 'ml',
      '≈ ' + (x.acid >= 120 ? spoon(x.acid / 240, 'xícara de chá', 'xícaras de chá') : spoon(x.acid / 15, 'colher de sopa', 'colheres de sopa')));
    if (b0.salt) out.push({ id: 'salt', orig: b0.salt, num: x.salt, u: 'g', name: 'Sal (namak)', sub: 'depois de escorrer', tag: 'opcional', vs: nf0.format(x.salt) + ' g',
      h: '≈ ' + spoon(x.salt / 6, 'colher de chá', 'colheres de chá') });
    if (b0.yog) out.push({ id: 'yog', orig: b0.yog, num: x.yog, u: 'g', name: 'Iogurte natural desnatado (dahi)', sub: 'sem açúcar, para a pasta', vs: nf0.format(x.yog) + ' g',
      h: '≈ ' + spoon(x.yog / 15, 'colher de sopa', 'colheres de sopa') });
    if (b0.whey) out.push({ id: 'whey', orig: b0.whey, num: x.whey, u: 'ml', name: 'Soro reservado (whey)', sub: 'aos poucos, até o ponto', vs: nf0.format(x.whey) + ' ml',
      h: '≈ ' + spoon(x.whey / 15, 'colher de sopa', 'colheres de sopa') });
    X.forEach(e => {
      if (!b0[e.id]) return;
      const u = e.ml ? 'ml' : 'g';
      out.push({ id: e.id, orig: b0[e.id], num: x[e.id], u, name: e.name, sub: e.sub, tag: 'adicional', vs: nf0.format(x[e.id]) + ' ' + u });
    });
    return out;
  }

  function verdicts(c, n) {
    const v = [];
    const off = Object.keys(KEYS).filter(id => !c.use(id));
    if (off.length) v.push({ cls: 'crit', pill: 'Não coalha', title: 'Sem ' + off.map(id => KEYS[id].name).join(' e ') + ' não há ricota', desc: off.map(id => KEYS[id].hint).join(' ') });
    if (c.x.milk > 0 && c.x.acid > 0 && c.x.acid < ACID_MIN_L * c.L)
      v.push({ cls: 'warn', pill: 'Pouco ácido', title: 'Menos de ' + ACID_MIN_L + ' ml por litro pode não coalhar bem',
        desc: 'Com ' + nf0.format(c.x.acid) + ' ml para ' + nf0.format(c.x.milk) + ' ml de leite, o soro tende a ficar leitoso e a ricota rende menos. Tenha mais ácido à mão.' });
    if (c.x.milk > 0) {
      const L = c.L;
      if (L <= 2) v.push({ cls: 'good', pill: 'Tranquilo', title: 'Panela de 3 litros basta',
        desc: 'Fundo grosso, com pelo menos uma vez e meia o volume do leite. Aquecimento: cerca de ' + c.heatMin + ' minutos. Referência geral; cada fogão varia.' });
      else v.push({ cls: 'warn', pill: 'Volume grande', title: 'Panela de ' + (L <= 3.5 ? '5 litros' : '7 a 8 litros') + ', fundo grosso',
        desc: 'Volume grande gruda no fundo: fogo médio-baixo e raspe o fundo a cada 3 ou 4 minutos. Aquecimento: cerca de ' + c.heatMin + ' minutos. Escorra em duas peneiras ou em levas, para o pano não transbordar.' });
      const naP = n.na * PORTION / 100;
      if (c.x.ricota > 0) v.push(naP <= NA_LIMIT
        ? { cls: 'good', pill: 'Dentro da meta', title: '≈ ' + nf0.format(naP) + ' mg de sódio em ' + PORTION + ' g', desc: 'Meta do programa: até ' + NA_LIMIT + ' mg por porção. Lembre de somar o pão.' }
        : { cls: 'warn', pill: 'Acima da meta', title: '≈ ' + nf0.format(naP) + ' mg de sódio em ' + PORTION + ' g', desc: 'Meta: até ' + NA_LIMIT + ' mg por porção. Reduza ou tire o sal, e prefira zaatar sem sal.' });
    }
    return v;
  }

  function steps(c) {
    const x = c.x, o = c.o, a = (ACID[o.acid] || ACID.lemon).short;
    const xs = X.filter(e => x[e.id] > 0);
    const s = [];
    if (!x.milk) return [{ id: 'nada', title: 'Sem leite', body: '<p>Marque de novo a caixa “Usar” do leite para ver o passo a passo.</p>' }];
    s.push({ id: 'aquece', title: 'Aquecer o leite', body: '<ul>' +
      '<li>Ponha <b>' + nf0.format(x.milk) + ' ml</b> de leite na panela. Mexa de vez em quando com espátula, raspando o fundo.</li>' +
      '<li><b>Antiaderente:</b> fogo <b>médio</b>.</li>' +
      '<li><b>Inox ou alumínio:</b> fogo <b>médio-baixo</b>, raspando mais vezes: o leite gruda e queima no fundo.</li>' +
      '<li><b>Ferro sem esmalte:</b> evite. O ácido reage com o ferro e deixa gosto metálico.</li>' +
      '<li>Ponto: <b>85 a 90 °C</b>. Sem termômetro: vapor forte, bolhinhas nas bordas, película se formando, <b>sem ferver</b> no meio.</li>' +
      '</ul><p class="tip">Por quê: abaixo de 85 °C rende pouco e o soro fica leitoso; fervendo, o coalho fica borrachudo.</p>',
      timers: [{ id: 'aquece', label: 'Aquecimento (aprox.)', secs: c.heatMin * 60 }] });
    if (x.acid) s.push({ id: 'coalha', title: 'Coalhar', body: '<ul>' +
      '<li><b>Desligue o fogo.</b> Despeje <b>' + nf0.format(x.acid) + ' ml</b> de ' + a + ' em fio, por toda a superfície.</li>' +
      '<li>Mexa só <b>2 ou 3 voltas</b>, bem devagar. Mexer muito quebra o coalho em grãos miúdos.</li>' +
      '<li>Espere 1 minuto. Ponto: coalhos brancos e soro <b>amarelo-esverdeado e translúcido</b>.</li>' +
      (x.reserve ? '<li>Se o soro continuar leitoso, junte a reserva aos poucos (até <b>' + nf0.format(x.reserve) + ' ml</b>) e espere mais 1 minuto. Continuou leitoso? Volte ao fogo baixo até 85 °C.</li>' : '') +
      '</ul>' });
    s.push({ id: 'descansa', title: 'Descansar', body: '<ul>' +
      '<li>Tampe e deixe <b>10 minutos</b> sem mexer, para os coalhos firmarem.</li>' +
      '<li>Enquanto isso, forre uma peneira com pano de algodão fino (musselina) úmido, sobre uma tigela.</li>' +
      '</ul>', timers: [{ id: 'descansa', label: 'Descanso', secs: 600 }] });
    const soft = c.tex === 'soft';
    s.push({ id: 'escorre', title: 'Escorrer', body: '<ul>' +
      '<li>Transfira os coalhos com escumadeira para o pano. ' + (x.whey ? '<b>Guarde ' + nf0.format(x.whey) + ' ml de soro</b> para a pasta.' : 'Guarde o soro se quiser usá-lo.') + '</li>' +
      (soft ? '<li>Escorra <b>15 minutos</b> em temperatura ambiente: ricota mole e úmida, para comer de colher ou cozinhar.</li>'
        : '<li>Escorra <b>15 minutos</b> fora e depois leve à <b>geladeira</b>, coberta, por <b>2 a 24 horas</b>. Quanto mais tempo, mais seca e firme.</li>') +
      '<li>' + (c.hot ? 'Sala a ' + nf0.format(c.room) + ' °C: não deixe fora da geladeira por mais de 1 hora.' : 'Não deixe fora da geladeira por mais de 2 horas.') + '</li>' +
      '</ul>', timers: soft ? [{ id: 'escorre', label: 'Escorrer', secs: 900 }] : [{ id: 'escorre', label: 'Escorrer fora', secs: 900 }, { id: 'gela', label: 'Geladeira (mínimo)', secs: 7200 }] });
    if (c.tex === 'paneer') s.push({ id: 'prensa', title: 'Prensar (paneer)', body: '<ul>' +
      '<li>Logo depois de escorrer, ainda morno, feche o pano em trouxinha, torça para tirar o soro e achate num bloco de 2 a 3 cm.</li>' +
      '<li>Ponha um prato por cima e um peso de <b>2 a 3 kg</b> (panela com água) por <b>1 a 2 horas</b>' + (c.hot ? ', <b>dentro da geladeira</b> (sala a ' + nf0.format(c.room) + ' °C)' : '') + '.</li>' +
      '<li>Corte em cubos. Paneer não derrete: vai em curry, grelhado na tawa ou no espeto.</li></ul>',
      timers: [{ id: 'prensa', label: 'Prensa', secs: 3600 }] });
    const tem = xs.map(e => e.label + ' (' + nf0.format(x[e.id]) + (e.ml ? ' ml' : ' g') + ')');
    if (c.paste) {
      s.push({ id: 'bate', title: 'Bater a pasta', body: '<ul>' +
        '<li>' + (c.mao ? 'Com um garfo e depois um batedor de arame (fouet), amasse e bata com força por 3 a 4 minutos' : 'No processador ou mixer, bata') + ' a ricota com <b>' + nf0.format(x.yog) + ' g</b> de iogurte' + (x.salt ? ' e <b>' + nf0.format(x.salt) + ' g</b> de sal' : '') + ' por <b>1 a 2 minutos</b>.</li>' +
        '<li>Junte o soro aos poucos, até <b>' + nf0.format(x.whey) + ' ml</b>, parando quando chegar à textura de requeijão.</li>' +
        (tem.length ? '<li>No fim, junte ' + tem.join(', ') + ' e pulse 3 ou 4 vezes, só para misturar' + (x.ervas || x.coentro ? ' (bater muito deixa as ervas verdes demais)' : '') + '.</li>' : '') +
        '<li>Na colher não fica lisa: precisa bater.</li></ul>' });
    } else if (x.salt || tem.length) {
      s.push({ id: 'tempera', title: 'Temperar', body: '<ul>' +
        '<li>Com um garfo, misture à ricota escorrida' + (x.salt ? ' <b>' + nf0.format(x.salt) + ' g</b> de sal' : '') + (x.salt && tem.length ? ' e ' : ' ') + tem.join(', ') + '.</li>' +
        '</ul>' + (x.salt ? '<p class="tip">Por quê: sal posto no leite vai quase todo embora com o soro; no fim você controla o sódio.</p>' : '') });
    }
    s.push({ id: 'guarda', title: 'Guardar', body: '<ul>' +
      '<li>Pote fechado na geladeira (abaixo de 5 °C): ricota por <b>4 a 5 dias</b>' + (c.paste || tem.length ? '; com iogurte ou ervas frescas, <b>3 a 4 dias</b>' : '') + '.</li>' +
      '<li>Soro que sobrar: use em massas, arroz, sopas ou vitaminas em até 2 dias.</li></ul>' });
    return s;
  }

  RECIPES.push({
    id: 'ricota',
    family: 'Ricota',
    variantsTitle: 'Qual ricota hoje?',
    variantsLede: 'Todas partem de leite a 85–90 °C e um ácido (limão ou vinagre). Muda só quanto se escorre, se bate ou se prensa.',
    variants: [
      { id: 'firme', label: 'Ricota firme', short: 'escorrida na geladeira', desc: 'Escorrida 2 a 24 horas na geladeira: fatia e esfarela.', opts: { texture: 'firm' } },
      { id: 'mole', label: 'Ricota mole', short: 'de colher', desc: 'Escorrida só 15 minutos: úmida, para comer de colher ou cozinhar.', opts: { texture: 'soft' } },
      { id: 'pasta', label: 'Pasta para pão', short: 'com iogurte e soro', desc: 'Ricota batida com iogurte e um pouco de soro até a textura de requeijão.', opts: { texture: 'paste' } },
      { id: 'paneer', label: 'Paneer', short: 'prensado, em cubos', desc: 'O mesmo coalho, prensado com peso por 1 a 2 horas: firme, corta em cubos e não derrete.', opts: { texture: 'paneer', salt: 'none' } }
    ],
    climate: { title: 'Antes de começar: temperatura', lede: 'A sala decide quanto tempo o coalho pode ficar fora da geladeira ao escorrer e prensar.', placeLabel: 'Onde vai escorrer', places: ['sala', 'geladeira'] },
    ovNative: true,
    meta: { cat: 'Brasileiro', tipo: 'Laticínios', ativo: 20, pas: 145, main: ['Leite'], eq: 'Panela de fundo grosso',
      minOpts: { minimal: '1', texture: 'firm', salt: 'none' } },
    title: 'Ricota caseira de leite fresco',
    menuDesc: 'De 500 ml a 5 litros de leite; mole, firme ou em pasta para o pão, com variações de ervas, zaatar, indiana e doce.',
    lede: 'Ricota de leite aquecido e coalhado com limão ou vinagre. Base: 40 ml de ácido por litro de leite. Escolha a quantidade de leite (de 500 em 500 ml), o ponto e, se quiser, uma variação de tempero.',
    amount: {
      label: 'Quantidade de leite',
      min: 500, max: 5000, step: 500, def: 1000, unit: 'ml',
      ticks: ['0,5 L', '2 L', '3,5 L', '5 L'],
      presets: [{ label: '1 litro', amount: 1000 }, { label: '2 litros', amount: 2000 }, { label: '5 litros', amount: 5000 }]
    },
    options: [
      { id: 'milk', label: 'Leite', choices: [{ id: 'whole', label: 'Integral' }, { id: 'semi', label: 'Semidesnatado' }], def: 'whole' },
      { id: 'acid', label: 'Ácido', choices: [{ id: 'lemon', label: 'Limão' }, { id: 'white', label: 'Vinagre branco' }, { id: 'apple', label: 'Vinagre de maçã' }], def: 'lemon' },
      { id: 'texture', v: ['-'], label: 'Ponto', choices: [{ id: 'soft', label: 'Mole' }, { id: 'firm', label: 'Firme' }, { id: 'paste', label: 'Pasta p/ pão' }, { id: 'paneer', label: 'Paneer' }], def: 'firm' },
      { id: 'metodo', v: ['pasta'], label: 'Como vai bater a pasta', choices: [{ id: 'bat', label: 'Processador ou mixer' }, { id: 'mao', label: 'À mão' }], def: 'bat' },
      { id: 'salt', label: 'Sal', choices: [{ id: 'light', label: 'Leve (0,5%)' }, { id: 'none', label: 'Sem sal' }], def: 'light' }
    ],
    extras: {
      title: 'Variações de tempero',
      lede: 'Opcional. Monte uma variação ou marque itens soltos. As quantidades acompanham o peso da ricota. Combinam melhor com o ponto “Pasta p/ pão”.',
      def: [],
      groups: [
        { id: 'ervas', title: 'De ervas (tipo cream cheese de ervas)', hint: 'Alho, salsinha e cebolinha, raspas de limão. Para pão e torrada.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'alho', label: 'Alho' }, { id: 'ervas', label: 'Salsinha e cebolinha' }, { id: 'limao', label: 'Raspas de limão' }] },
        { id: 'med', title: 'Mediterrânea (zaatar)', hint: 'Zaatar, um fio de azeite e raspas de limão. Confira se o seu zaatar tem sal.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'zaatar', label: 'Zaatar' }, { id: 'azeite', label: 'Azeite' }, { id: 'limao', label: 'Raspas de limão' }] },
        { id: 'ind', title: 'Indiana (chatpata)', hint: 'Coentro, pimenta verde e cominho torrado. Boa com roti ou como pasta de sanduíche.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'coentro', label: 'Coentro' }, { id: 'pimenta', label: 'Pimenta verde' }, { id: 'cominho', label: 'Cominho' }] },
        { id: 'doce', title: 'Doce sem açúcar', hint: 'Canela e baunilha. Para comer com fruta ou panqueca; use “Sem sal”.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'canela', label: 'Canela' }, { id: 'baunilha', label: 'Baunilha' }] }
      ]
    },
    minimum: {
      title: 'Ingredientes mínimos',
      lede: 'Leite e ácido já fazem a ricota. Sem algum deles ela não coalha; o cartão deixa desmarcar a caixa “Usar”, mas avisa.',
      items: [
        { id: 'milk', name: 'Leite fresco', why: 'a base; UHT quase não coalha' },
        { id: 'acid', name: 'Limão ou vinagre', why: 'faz a proteína do leite quente se separar do soro' }
      ],
      foot: 'Sal, iogurte, soro e temperos são opcionais.'
    },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: (c.paste ? 'Pasta pronta' : 'Ricota pronta') + ' (estimada)', v: c.real, p: c.real };
      c.lots = 1;
      c.tableNote = 'Gramas inteiras. Rendimento estimado: varia com o leite e o tempo de escorrer.';
      const n = mixNutri(mixOf(c).comps, c.finalG);
      c.tiles = [
        { k: 'Rende', v: '≈ ' + nf0.format(c.real) + ' g', s: (c.paste ? 'de pasta' : 'de ricota') + (c.L ? ', ' + nf0.format(c.x.ricota / c.L) + ' g de ricota por litro' : '') },
        { k: 'Por 30 g (2 colheres)', v: nf0.format(n.kcal * 0.3) + ' kcal', s: nf0.format(n.prot * 0.3) + ' g de proteína · ' + nf0.format(n.na * 0.3) + ' mg de sódio' }
      ];
      c.verdicts = verdicts(c, n);
      {
        const out = [], tips = [];
        if (c.hot) out.push({ cls: 'warn', pill: 'Sala quente', title: 'Sala a ' + nf0.format(c.room) + ' °C', desc: 'Acima de 25 °C o coalho estraga rápido: escorra só os primeiros 15 minutos fora e o resto na geladeira' + (c.tex === 'paneer' ? ', inclusive a prensa' : '') + '.' });
        else out.push({ cls: 'good', pill: 'Fresca', title: 'Sala a ' + nf0.format(c.room) + ' °C', desc: 'Dá para escorrer até 1 a 2 horas fora da geladeira antes de guardar.' });
        if (c.place === 'sala' && c.hot && c.tex !== 'soft') tips.push('Você escolheu escorrer na sala: limite a 1 hora e termine na geladeira.');
        tips.push('Leite tirado da geladeira leva uns ' + nf0.format(c.heatMin) + ' minutos até 85 °C; ' + (c.room >= 28 ? 'com a sala quente, pode começar com o leite em temperatura ambiente por 20 minutos.' : 'não precisa esperar ele esquentar fora.'));
        c.climate = out; c.climateTips = tips; c.placeAuto = c.hot ? 'geladeira' : 'sala';
      }
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Limão dá sabor mais fresco e perfumado; a acidez varia de fruta para fruta, por isso a reserva. Vinagre branco é o mais neutro e o mais constante; o de maçã deixa um leve toque frutado. Evite vinagre caseiro ou turvo.',
      'Leite UHT (longa vida) quase não coalha. Use leite fresco pasteurizado comum.',
      'Rendimento estimado a partir dos sólidos do leite que ficam no coalho (cerca de 62 g por litro no integral e 45 g no semidesnatado) e da umidade de cada ponto. Pese a sua ricota para conferir; 24 horas na geladeira deixam mais seca que o estimado para “Firme”.',
      'Se errar a temperatura: soro leitoso, volte ao fogo baixo até 85 a 90 °C e espere 10 minutos. Coalho borrachudo (ferveu), bata como pasta ou use como paneer.',
      'Sal: no “Leve”, 0,5% sobre a ricota, cerca de 200 mg de sódio por 100 g. Para comer com pão (que já tem sal), considere “Sem sal” e tempere com ervas ou limão.',
      'Azeite na variação mediterrânea: 3 ml por 100 g de ricota, dentro do limite de 5 ml por porção do programa de saúde do Julio.'
    ],
    verse: 'Jó 10.10 e Is 7.22: o leite que coalha e o alimento que dele vem estão entre as provisões comuns de Deus para a casa; prepará-los com cuidado é mordomia (Cl 3.23).',
    nutri: {
      eatLabel: 'Ricota consumida',
      of: 'ricota',
      intro: 'Informe as gramas de ricota (ou pasta) já pronta. A conta usa o ponto, o sal e os temperos que você marcou.',
      defaultEat: 30,
      options: [],
      chips(c) {
        const chips = [{ label: '1 colher de sopa · 15 g', g: 15 }, { label: '2 colheres · 30 g', g: 30 }, { label: 'Porção · 60 g', g: 60 }, { label: 'Meia xícara · 120 g', g: 120 }];
        const all = Math.round(c.real / 5) * 5;
        if (all > 0 && all <= 2000) chips.push({ label: 'Lote todo · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      hide: ['addsugar'],
      fine: [
        'Ricota: USDA SR Legacy, ricota de leite integral (01036) e de leite parcialmente desnatado (01037, usada para o semidesnatado). Ricota caseira coalhada com ácido pode diferir da industrial; é aproximação.',
        'Umidade: a tabela traz cerca de 72% (integral) e 74% (semidesnatado). O cartão supõe 3 pontos a mais para “Mole” e 4 a menos para “Firme” e “Pasta”, e ajusta os nutrientes pela matéria seca. É hipótese.',
        'Sódio próprio da ricota: 40 a 45 mg por 100 g (hipótese), porque o sódio da tabela inclui sal industrial e aqui o sal só entra no fim. O ácido não foi contado: quase todo sai com o soro.',
        'Pasta: iogurte natural desnatado com valores típicos de rótulo (cerca de 42 kcal por 100 g); soro ácido de leite pela USDA (01115). Temperos: USDA (alho, salsinha, raspas de limão, coentro, pimenta verde, cominho, canela, baunilha, azeite). Zaatar: valores aproximados de uma mistura sem sal (base de tomilho seco); misturas com sal ou gergelim mudam o sódio e a gordura.',
        'Açúcares adicionados: zero (a lactose e o açúcar da baunilha entram nos totais). Vitaminas A, C, D e B12 não foram calculadas. %VDR: IN 75/2020 da Anvisa, dieta de 2.000 kcal.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: ricota ===== */
