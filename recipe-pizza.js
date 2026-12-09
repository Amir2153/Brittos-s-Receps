/* ===== RECEITA: pizza — Pizza (família): massa, molho e queijo =====
   v04 · 2026-12-07 · padrão do cartão v06: os cinco estilos viram variações; temperatura da sala e de fora pelo quadro do clima
   (água calculada, local e tempos de fermentação); batedeira ou à mão.
   v03 · 2026-12-06 · molho, sal do molho e queijo por estilo; calorias da pizza completa.
   v02 · 2026-12-04 · padrão do cartão v05 (motor v05, ovNative).
   Substitui a v01 (só napolitana). Cinco estilos: napolitana, Nova York, romana fina, de assadeira (teglia) e rápida do mesmo dia.
   Cada estilo muda hidratação, sal, fermento, azeite, açúcar, peso por pizza, fermentação, sova e forno. Só a massa, sem molho. */
(function () {
  const NA_LIMIT = 400, LOT_MAX = 1200, LOT_SPLIT = 800, SCRAP = 0.02;
  /* proporções por 1 g de farinha; ball = g de massa por pizza no tamanho médio; loss = perda de água no forno; serv = fração da pizza que é 1 porção */
  const STY = {
    napoli: { label: 'Napolitana', hyd: 0.65, salt: 0.028, yeast: 0.001, oil: 0, sugar: 0, ball: 270, loss: 0.12, serv: 1, servTxt: '1 disco',
      unit: 'discos', diam: [28, 30], knead: [8, 10], cold: '24 a 48 horas', ativo: 45, sauce: 80, cheese: 90, cheeseTxt: 'mussarela fresca (fior di latte), escorrida' },
    ny: { label: 'Nova York', hyd: 0.63, salt: 0.02, yeast: 0.004, oil: 0.03, sugar: 0.015, ball: 350, loss: 0.13, serv: 0.5, servTxt: 'meia pizza',
      unit: 'pizzas', diam: [33, 35], knead: [8, 10], cold: '24 a 72 horas', ativo: 45, sauce: 100, cheese: 130, cheeseTxt: 'mussarela de baixa umidade, ralada' },
    romana: { label: 'Romana fina', hyd: 0.58, salt: 0.02, yeast: 0.003, oil: 0.04, sugar: 0, ball: 180, loss: 0.15, serv: 1, servTxt: '1 pizza',
      unit: 'pizzas', diam: [30, 32], knead: [6, 8], cold: '24 horas', ativo: 45, sauce: 70, cheese: 80, cheeseTxt: 'mussarela comum, ralada' },
    teglia: { label: 'De assadeira', hyd: 0.75, salt: 0.022, yeast: 0.003, oil: 0.025, sugar: 0, ball: 650, loss: 0.15, serv: 0.25, servTxt: '1/4 da assadeira',
      unit: 'assadeiras', panOil: 15, knead: [10, 12], cold: '24 horas', ativo: 50, sauce: 180, cheese: 200, cheeseTxt: 'mussarela comum, em cubos ou ralada' },
    rapida: { label: 'Rápida (mesmo dia)', hyd: 0.62, salt: 0.02, yeast: 0.01, oil: 0.03, sugar: 0.01, ball: 300, loss: 0.13, serv: 0.5, servTxt: 'meia pizza',
      unit: 'pizzas', diam: [28, 30], knead: [6, 8], cold: '', ativo: 40, sauce: 90, cheese: 110, cheeseTxt: 'mussarela comum, ralada' }
  };
  const BALLS = [150, 180, 200, 220, 250, 270, 300, 350, 400, 500, 650];
  const ROOMS = [20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34];
  const WATERS = [2, 5, 8, 10, 12, 15, 18, 20, 22, 25, 28, 30];
  const TARGET = 24, REF_ROOM = 26;
  /* fricção da batedeira orbital, em °C, no método dos três fatores (cozinha + farinha + água + fricção = 3 × massa final) */
  const FRICTION = { napoli: 14, ny: 14, romana: 12, teglia: 16, rapida: 12 };
  const hm = m => { m = Math.round(m / 5) * 5; const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r : '') : r + ' minutos'; };
  const FLOUR = {
    f00: { label: 'Farinha tipo 00', sub: 'para pizza, 12 a 13% de proteína', dh: 0 },
    bread: { label: 'Farinha de pão (bread flour)', sub: '12 a 13% de proteína no rótulo', dh: 0 },
    ap: { label: 'Farinha de trigo comum', sub: 'all-purpose, cerca de 10% de proteína: absorve menos água', dh: -0.05 }
  };
  const OIL_D = 0.92;

  /* Composição por 100 g. Farinha comum: TACO. Farinhas fortes: USDA (bread flour) em energia e macros, resto TACO. Fermento: USDA. Azeite: USDA. */
  const FLOUR_AP = { kcal: 360, carb: 75.1, sugar: 0.3, prot: 9.8, fat: 1.4, sat: 0.22, mono: 0.13, poly: 0.59, trans: 0, chol: 0, fiber: 2.4,
    na: 0.7, ca: 17.9, fe: 1.0, mg: 31.0, mn: 0.5, p: 114.7, k: 151.4, cu: 0.2, zn: 0.8, b1: 0.3, b3: 0.9 };
  const FLOUR_STRONG = Object.assign({}, FLOUR_AP, { kcal: 361, carb: 72.5, prot: 12.0, fat: 1.7, sat: 0.24, mono: 0.14, poly: 0.70 });
  const YEAST_N = { kcal: 325, carb: 41.22, prot: 40.44, fat: 7.61, b1: 2.43, b3: 39.7, fol: 2340 };
  const SALT_N = { na: 39340 };
  const WHEY_N = window.SORO_IOG_N || { kcal: 24, carb: 5.1, sugar: 5.1, prot: 0.76, fat: 0.09, na: 48, ca: 103, mg: 10, p: 78, k: 143, zn: 0.43, b2: 0.14 };
  const WHEY_W = 0.93;
  const OLIVE_N = { kcal: 884, fat: 100, sat: 13.8, mono: 73, poly: 10.5, trans: 0, chol: 0 };
  const SUGAR_N = { kcal: 387, carb: 100, sugar: 100, addsugar: 100 };
  /* Tomate pelado ou triturado em lata, sem sal adicionado (USDA). Mussarela de leite integral (USDA). */
  const TOMATO_N = { kcal: 32, carb: 7.3, sugar: 4.4, prot: 1.6, fat: 0.3, sat: 0.04, mono: 0.04, poly: 0.11, fiber: 1.9, na: 20, ca: 34, fe: 1.3, mg: 20, p: 32, k: 293, zn: 0.27, cu: 0.1, mn: 0.15, b1: 0.08, b3: 1.2, fol: 13 };
  const MOZZ_N = { kcal: 300, carb: 2.2, sugar: 1, prot: 22.2, fat: 22.4, sat: 13.2, mono: 6.6, poly: 0.8, trans: 0, chol: 79, fiber: 0, na: 627, ca: 505, fe: 0.44, mg: 20, p: 354, k: 76, zn: 2.9, cu: 0.01, mn: 0.03, b1: 0.03, b3: 0.1, fol: 7 };
  const SAUCE_Y = 0.7, CHEESE_Y = 0.9;

  const KEYS = { flour: 'farinha', water: 'água', salt: 'sal', yeast: 'fermento' };
  const g0 = v => nf0.format(Math.round(v)) + ' g';
  const gs = v => (v < 10 ? nf1.format(Math.round(v * 10) / 10) : nf0.format(Math.round(v))) + ' g';

  function calc(st) {
    const o = st.opts || {}, ov = st.ov || {}, skip = st.skip || {};
    const use = id => !skip[id];
    const S = STY[o.style] || STY.napoli, F = FLOUR[o.flour] || FLOUR.f00;
    const n = st.amount;
    const ball = o.ball && o.ball !== 'auto' && Number(o.ball) > 0 ? Number(o.ball) : S.ball;
    /* diâmetro acompanha a raiz do peso: mesma espessura que o padrão do estilo */
    const diam = S.diam ? S.diam.map(d => Math.round(d * Math.sqrt(ball / S.ball))) : null;
    const hyd = S.hyd + (o.style === 'teglia' && o.flour === 'ap' ? -0.07 : F.dh);
    const saltK = S.salt * (o.salt === 'low' ? 0.7 : 1);
    const k = 1 + hyd + saltK + S.yeast + S.oil + S.sugar;
    const flOrig = n * ball * (1 + SCRAP) / k;
    const soroOn = o.liq === 'soro';
    const mk = fl => ({
      flour: use('flour') ? Math.round(fl) : 0,
      water: use('water') && !soroOn ? Math.round(fl * hyd) : 0,
      soro: use('water') && soroOn ? Math.round(fl * hyd / WHEY_W) : 0,
      salt: use('salt') ? Math.round(fl * saltK * 10) / 10 : 0,
      yeast: use('yeast') ? Math.max(0.5, Math.round(fl * S.yeast * 10) / 10) : 0,
      oil: S.oil ? Math.round(fl * S.oil) : 0,
      sugar: S.sugar ? Math.round(fl * S.sugar) : 0,
      panoil: S.panOil ? n * S.panOil : 0
    });
    const b0 = mk(flOrig);
    /* cobertura por pizza, proporcional ao peso do disco (mesma espessura, área maior) */
    const top = o.top !== 'none', tk = ball / S.ball;
    const tops = { sauce: top ? Math.round(n * S.sauce * tk) : 0, cheese: top ? Math.round(n * S.cheese * tk) : 0 };
    tops.ssalt = top ? Math.round(tops.sauce * 0.01 * (o.salt === 'low' ? 0.7 : 1) * 10) / 10 : 0;
    Object.assign(b0, tops);
    /* editar a farinha reescala a massa toda; as outras edições valem só para a própria linha */
    const fov = Number(ov.flour), flEd = b0.flour > 0 && ov.flour != null && isFinite(fov) && fov > 0;
    const x = flEd ? Object.assign(mk(fov), tops) : Object.assign({}, b0);
    if (flEd) x.flour = fov;
    Object.keys(ov).forEach(kk => { if (kk === 'flour') return; const v = Number(ov[kk]); if (b0[kk] > 0 && isFinite(v) && v >= 0) x[kk] = v; });
    let needW = 0, soroSh = 0;
    if (soroOn && use('water')) {
      needW = x.flour * hyd;
      const wv = st.soroW != null && isFinite(st.soroW) ? Number(st.soroW) : Number(ov.water);
      if (!((st.soroW != null || ov.water != null) && isFinite(wv) && wv >= 0)) { x.water = Math.round(Math.max(0, needW - x.soro * WHEY_W)); b0.water = x.water; }
      else { x.water = wv; b0.water = Math.round(Math.max(0, needW - x.soro * WHEY_W)); }
      soroSh = Math.min(1, x.soro * WHEY_W / Math.max(1, needW));
    }
    const dough = x.flour + x.water + x.soro + x.salt + x.yeast + x.oil + x.sugar;
    const lots = x.flour > LOT_MAX ? Math.ceil(x.flour / LOT_SPLIT) : 1;
    const perFlour = x.flour / lots;
    const tier = o.metodo === 'mao' ? (x.flour > 1000 ? 'hsplit' : 'hand') : perFlour < 250 ? 'small' : perFlour <= 900 ? 'ok' : perFlour <= LOT_MAX ? 'limit' : 'split';
    const pieceRaw = dough * (1 - SCRAP / (1 + SCRAP)) / n;
    const doughCooked = dough * (1 - S.loss) + x.panoil * OIL_D;
    const cooked = Math.max(1, doughCooked + x.sauce * SAUCE_Y + x.ssalt + x.cheese * CHEESE_Y);
    const perPizza = cooked / n, perServ = perPizza * S.serv;
    /* temperatura: farinha = cozinha; massa final estimada e água recomendada para 24 °C */
    const env = st.env || { room: REF_ROOM, out: REF_ROOM, place: 'auto' }, mao = o.metodo === 'mao';
    const room = env.room;
    const fr = mao ? 4 : (FRICTION[o.style] || 14);
    const waterRec = 3 * TARGET - 2 * room - fr;
    const wt = Math.round(Math.max(1, Math.min(35, waterRec)));
    const doughT = (2 * room + wt + fr) / 3;
    const auto = bestPlace(env, ['sala', 'fora', 'forno'], 23, 27);
    const place = env.place === 'auto' || !PLACES[env.place] || env.place === 'geladeira' ? auto : env.place;
    const Tf = placeTemp(env, place), where = PLACES[place].label.toLowerCase() + ', ' + nf0.format(Tf) + ' °C';
    /* tempo de fermentação: cada 8 °C dobra ou divide pela metade; referência 26 °C. Usa a média entre massa e cozinha. */
    const tf = Math.min(2.3, Math.max(0.5, Math.pow(2, (REF_ROOM - (Tf + doughT) / 2) / 8) * (1 + 0.15 * soroSh)));
    const tA = Math.min(2, Math.max(0.5, Math.pow(2, (REF_ROOM - Tf) / 8)));
    return { soroOn, soroSh, needW, env, mao, auto, place, Tf, where, fr, room, wt, doughT, waterRec, tf, tA, o, S, F, n, ball, diam, hyd, x, b0, use, dough, lots, perFlour, tier, pieceRaw, top, doughCooked, cooked, perPizza, perServ, style: o.style || 'napoli', fresh: o.yeast === 'fresh' };
  }

  function mixOf(c, enr) {
    const x = c.x, strong = c.o.flour !== 'ap';
    const fN = Object.assign({}, strong ? FLOUR_STRONG : FLOUR_AP, { fe: enr ? 4.0 : 1.0, fol: enr ? 238 : 0 });
    return { comps: [
      { g: x.flour, moist: 13, n: fN }, { g: x.water, moist: 100 }, { g: x.soro, moist: 93, n: WHEY_N }, { g: x.salt, moist: 0, n: SALT_N },
      { g: x.yeast, moist: 5, n: YEAST_N }, { g: x.oil * OIL_D, moist: 0, n: OLIVE_N }, { g: x.sugar, moist: 0, n: SUGAR_N },
      { g: x.panoil * OIL_D, moist: 0, n: OLIVE_N },
      { g: x.sauce, moist: 92, n: TOMATO_N }, { g: x.ssalt, moist: 0, n: SALT_N }, { g: x.cheese, moist: 50, n: MOZZ_N }
    ], cookedG: c.cooked };
  }

  function rows(c) {
    const x = c.x, L = c.lots, out = [];
    const pl = (v, d) => (d ? gs(v / L) : g0(v / L));
    const key = (id, name, sub, h, dec) => out.push({ id, key: true, label: KEYS[id], name, sub, off: !c.use(id), offNote: 'removido da receita',
      vs: dec ? gs(x[id]) : g0(x[id]), ps: pl(x[id], dec), h, orig: c.b0[id], num: x[id], u: 'g' });
    key('flour', c.F.label, c.F.sub, '≈ ' + spoon(x.flour / L / 120, 'xícara de chá', 'xícaras de chá'));
    key('water', 'Água (pani) a ' + c.wt + ' °C', (c.wt <= 8 ? 'com gelo; o gelo conta no peso' : 'o termômetro na água') + ' (1 g = 1 ml)' + (c.style === 'teglia' ? '. Guarde 10% para o fim da sova' : ''), '');
    if (c.soroOn && c.b0.soro > 0) out.push({ id: 'soro', name: 'Soro do iogurte a ' + c.wt + ' °C', sub: 'toque no número e digite quantos ml você tem (1 ml ≈ 1 g); a água acima completa o resto', vs: g0(x.soro), ps: pl(x.soro), orig: c.b0.soro, num: x.soro, u: 'g' });
    key('salt', 'Sal fino (namak)', c.o.salt === 'low' ? 'reduzido: 70% do tradicional' : '', x.salt / L <= 45 ? '≈ ' + spoon(x.salt / L / 14, 'colher de sopa rasa', 'colheres de sopa rasas') : '', true);
    key('yeast', 'Fermento biológico seco instantâneo (khameer)', c.fresh ? 'usando fresco: ' + gs(x.yeast * 3) + ' (3 vezes o seco)' : 'fresco: use 3 vezes este peso',
      !c.fresh && x.yeast / L <= 12 ? '≈ ' + spoon(x.yeast / L / 3, 'colher de chá rasa', 'colheres de chá rasas') : '', true);
    if (c.b0.oil > 0) out.push({ id: 'oil', name: 'Azeite de oliva (jaitoon tel)', sub: 'na massa, depois de 2 min de sova', tag: c.S.label, vs: g0(x.oil), ps: pl(x.oil), h: '≈ ' + nf0.format(Math.round(x.oil / L / OIL_D)) + ' ml', orig: c.b0.oil, num: x.oil, u: 'g' });
    if (c.b0.sugar > 0) out.push({ id: 'sugar', name: 'Açúcar (cheeni)', sub: 'ajuda a dourar no forno doméstico', tag: c.S.label, vs: g0(x.sugar), ps: pl(x.sugar), orig: c.b0.sugar, num: x.sugar, u: 'g' });
    if (c.b0.panoil > 0) out.push({ id: 'panoil', name: 'Azeite para untar a assadeira', sub: c.S.panOil + ' ml por assadeira de 30 × 40 cm; não vai na batedeira', tag: 'forma', vs: nf0.format(x.panoil) + ' ml', ps: '—', orig: c.b0.panoil, num: x.panoil, u: 'ml' });
    if (c.top) {
      const per = v => nf0.format(Math.round(v / c.n)) + ' g por ' + (c.style === 'teglia' ? 'assadeira' : 'pizza');
      out.push({ id: 'sauce', name: 'Tomate pelado triturado (tamatar)', sub: 'sem sal adicionado; ' + per(x.sauce) + (c.style === 'ny' ? '; cozido 15 min' : '; cru, só triturado'), tag: 'molho', vs: g0(x.sauce), ps: '—', orig: c.b0.sauce, num: x.sauce, u: 'g' });
      out.push({ id: 'ssalt', name: 'Sal do molho (namak)', sub: '1% do tomate' + (c.o.salt === 'low' ? ', reduzido' : ''), tag: 'molho', vs: gs(x.ssalt), ps: '—', h: x.ssalt <= 6 ? '≈ ' + spoon(x.ssalt / 6, 'colher de chá rasa', 'colheres de chá rasas') : '', orig: c.b0.ssalt, num: x.ssalt, u: 'g' });
      out.push({ id: 'cheese', name: 'Queijo mussarela (paneer não serve)', sub: c.S.cheeseTxt + '; ' + per(x.cheese), tag: 'queijo', vs: g0(x.cheese), ps: '—', orig: c.b0.cheese, num: x.cheese, u: 'g' });
    }
    return out;
  }

  function verdicts(c, n) {
    const v = [], off = Object.keys(KEYS).filter(id => !c.use(id));
    if (off.length) v.push({ cls: off.indexOf('flour') >= 0 || off.indexOf('water') >= 0 ? 'crit' : 'warn', pill: 'Muda o resultado', title: 'Sem ' + off.map(i => KEYS[i]).join(', '),
      desc: (off.indexOf('salt') >= 0 ? 'Sem sal a massa fica sem gosto, fermenta rápido demais e o glúten fica fraco. ' : '') + (off.indexOf('yeast') >= 0 ? 'Sem fermento a massa não cresce: vira uma base dura, tipo biscoito. ' : '') + 'Marque “Usar” para voltar.' });
    const lotG = nf0.format(Math.round(c.perFlour));
    v.push({
      small: { cls: 'warn', pill: 'Atenção', title: 'Pouca massa para o gancho', desc: 'Com menos de 250 g de farinha o gancho pode girar sem pegar a massa. Pare e raspe a tigela a cada 2 minutos, ou sove à mão.' },
      ok: { cls: 'good', pill: 'Tranquilo', title: 'Cabe numa leva só na batedeira', desc: 'Tigela de 4 a 5 litros. Referência geral: o manual da sua batedeira manda no limite de farinha para massa pesada.' },
      limit: { cls: 'warn', pill: 'No limite', title: 'Quase a capacidade da batedeira', desc: 'Só em tigela de 6 litros ou mais, sem passar da velocidade 2. Se o motor esquentar ou a batedeira “pular”, divida em dois lotes.' },
      split: { cls: 'crit', pill: 'Divida', title: 'Faça ' + c.lots + ' lotes de ' + lotG + ' g de farinha', desc: 'Passa do que a batedeira orbital aguenta. Use a coluna “Por lote”; depois da sova, junte tudo.' },
      hand: { cls: 'good', pill: 'À mão', title: 'Sova na bancada', desc: 'Bancada limpa e seca, sem farinha extra. A massa gruda no começo: use o raspador e insista.' },
      hsplit: { cls: 'warn', pill: 'À mão', title: 'Sove em partes de até 1 kg de farinha', desc: 'Mais que isso cansa e esquenta a massa. Sove cada parte e junte tudo para a fermentação.' }
    }[c.tier]);
    const f = c.perServ / 100, na = n.na * f, oilMl = (c.x.oil + c.x.panoil * OIL_D) / OIL_D / c.n * c.S.serv;
    v.push({ cls: na <= NA_LIMIT ? 'good' : 'warn', pill: na <= NA_LIMIT ? 'Dentro da meta' : 'Acima da meta', title: '≈ ' + nf0.format(na) + ' mg de sódio por porção' + (c.top ? ', com molho e queijo' : ', só na massa'),
      desc: 'Porção = ' + c.S.servTxt + ' (' + g0(c.perServ) + ' assada). Meta: até ' + NA_LIMIT + ' mg por porção.' + (c.top ? ' O queijo é a maior fonte depois do sal da massa: menos queijo baixa bem.' : ' Molho e queijo ainda somam.') + (c.o.salt !== 'low' ? ' Para baixar, escolha Sal “Reduzido”.' : '') });
    if (oilMl > 5) v.push({ cls: 'warn', pill: 'Óleo acima de 5 ml', title: '≈ ' + nf0.format(oilMl) + ' ml de azeite por porção', desc: c.style === 'teglia' ? 'Na assadeira, o azeite da forma é que pesa. Dá para usar 8 ml por assadeira com pincel; a base fica menos frita.' : 'Diminua o azeite na tabela (toque na quantidade).' });
    {
      const T = c.doughT, rec = c.waterRec, recTxt = rec < 1 ? 'a água precisa estar o mais fria possível, com gelo (perto de 2 °C)' : 'use água a cerca de ' + nf0.format(Math.min(30, rec)) + ' °C';
      const ok = T >= 23 && T <= 26;
      v.push({ cls: ok ? 'good' : T > 28 || T < 20 ? 'crit' : 'warn', pill: ok ? 'Temperatura certa' : T > 26 ? 'Massa quente' : 'Massa fria',
        title: 'Massa sai da sova por volta de ' + nf0.format(T) + ' °C',
        desc: 'Sala a ' + nf0.format(c.room) + ' °C e água a ' + c.wt + ' °C' + (c.mao ? ' (sova à mão)' : '') + '. Para a massa sair a 24 °C, ' + recTxt + '.' +
          (rec < 1 && T > 26 ? ' Mesmo assim fica quente: ponha a farinha 30 minutos na geladeira antes, use água com gelo e pare a sova no limite inferior.' : '') +
          ' Fermentação ajustada ao local (' + c.where + '): tempos ' + (c.tf > 1.05 ? 'mais longos' : c.tf < 0.95 ? 'mais curtos' : 'normais') + ' nos passos. Estimativa: confirme com o termômetro na massa.' });
    }
    if (c.ball !== c.S.ball) {
      const r = c.ball / c.S.ball;
      v.push({ cls: r < 0.75 || r > 1.4 ? 'warn' : 'good', pill: 'Peso escolhido', title: c.ball + ' g por ' + (c.style === 'teglia' ? 'assadeira' : 'disco') + ' (padrão do estilo: ' + c.S.ball + ' g)',
        desc: c.style === 'teglia' ? (r < 1 ? 'Massa mais baixa na assadeira de 30 × 40 cm: asse 2 a 3 minutos a menos na fase 1.' : 'Massa mais alta: asse 2 a 4 minutos a mais na fase 1 e confira a base.')
          : 'Abra até ' + c.diam[0] + ' a ' + c.diam[1] + ' cm para manter a espessura do estilo, ou mantenha o diâmetro da sua pedra ou forma e o disco fica ' + (r < 1 ? 'mais fino: comece a olhar 1 a 2 minutos antes do tempo.' : 'mais grosso: pode precisar de 1 a 3 minutos a mais.') });
    }
    return v;
  }

  function bakeStep(c) {
    const s = c.style;
    if (s === 'teglia') return { id: 'assar', title: 'Assar em duas fases', body: '<ul>' +
      '' + FORNO([{ f: 'Pré-aquecer', T: 250, r: 'cb', min: '30 min' }, { f: 'Fase 1, base (grade de baixo)', T: 250, r: 'b', min: '10 a 12 min' }, { f: 'Fase 2, cobertura (grade do meio)', T: 250, r: 'cb', min: '8 a 10 min' }]) + '<li>Forno a <b>250 °C</b> (máximo), grade na parte <b>de baixo</b>, preaquecido por <b>30 minutos</b>.</li>' +
      '<li>Fase 1: só o molho' + (c.top ? ' (' + g0(c.x.sauce / c.n) + ' por assadeira)' : '') + ', <b>10 a 12 minutos</b>, até a base dourar (levante uma ponta com a espátula).</li>' +
      '<li>Fase 2: o queijo' + (c.top ? ' (' + g0(c.x.cheese / c.n) + ')' : '') + ' e o resto da cobertura, e mais <b>8 a 10 minutos</b> na grade do meio. Queijo de búfala ou ingredientes delicados entram só nos últimos 3 minutos.</li>' +
      '<li>Assadeira: ferro ou aço azul doura melhor; alumínio funciona, com um pouco mais de tempo; antiaderente não pode passar de 260 °C.</li>' +
      '</ul>', timers: [{ id: 'f1', label: 'Fase 1, base', secs: 600 }, { id: 'f2', label: 'Fase 2, cobertura', secs: 480 }] };
    const temp = { napoli: 'no <b>máximo (250 a 300 °C)</b>', ny: 'a <b>260 a 290 °C</b> (ou no máximo)', romana: 'a <b>250 °C</b> (ou no máximo)', rapida: 'no <b>máximo (250 °C ou mais)</b>' }[s];
    const t = { napoli: [6, 8, 360], ny: [8, 12, 480], romana: [8, 10, 480], rapida: [10, 12, 600] }[s];
    const look = { napoli: 'a borda inflar e dourar com pintas escuras', ny: 'a base ficar firme, dobrável e dourada por baixo', romana: 'a massa ficar dourada e crocante até o centro', rapida: 'a borda dourar e a base soar oca ao bater' }[s];
    return { id: 'assar', title: 'Montar e assar', body: '<ul>' +
      '<li>Monte rápido sobre uma pá ou tábua com semolina' + (c.top ? ': ' + g0(c.x.sauce / c.n) + ' de molho espalhado com as costas da colher, deixando a borda livre, e ' + g0(c.x.cheese / c.n) + ' de queijo' : '') + '. Excesso de molho encharca o centro.</li>' +
      FORNO([{ f: 'Pré-aquecer com a pedra ou chapa dentro', r: 'cb', min: '45 min' }, { f: 'Assar', r: (s === 'romana' || s === 'rapida') ? 'cb' : 'b', min: (s === 'napoli' || s === 'ny' ? (t[0] - 1) + ' a ' + (t[1] - 1) : t[0] + ' a ' + t[1]) + ' min' }].concat(s === 'napoli' || s === 'ny' ? [{ f: 'Dourar o topo', r: 'c', min: 'o último minuto' }] : []), { grade: 'do meio para cima (pedra a uns 15 cm da resistência de cima)', nota: 'Na temperatura máxima do forno.' }) +
      '<li>Deslize sobre a pedra ou chapa quente. Forno ' + temp + ', por <b>' + t[0] + ' a ' + t[1] + ' minutos</b>, até ' + look + '.</li>' +
      
      '<li>Entre uma pizza e outra, deixe a pedra recuperar o calor por <b>5 minutos</b>.</li>' +
      '</ul>', timers: [{ id: 'assar', label: 'Assar', secs: t[2] }, { id: 'recup', label: 'Pedra recupera o calor', secs: 300 }] };
  }

  function steps(c) {
    const x = c.x, L = c.lots, s = c.style, S = c.S, kn = S.knead, p = v => v / L;
    const lotNote = L > 1 ? '<p class="lotnote">Etapas 1 a 3: repita para cada um dos ' + L + ' lotes, com a coluna “Por lote”.</p>' : '';
    const out = [];
    const wTeg = s === 'teglia' ? p(x.water) * 0.9 : p(x.water);
    const sTeg = s === 'teglia' && !(x.water > 0) ? p(x.soro) * 0.9 : p(x.soro);
    out.push({ id: 'mont', title: 'Montar a tigela', body: lotNote + '<ul>' +
      (c.mao ? '<li>Tigela grande, raspador e bancada limpa e seca.</li>' : '<li>Encaixe o <b>gancho de massa</b>. Não use a pá chata nem o batedor de claras.</li>') +
      '<li>Na tigela, pese ' + (x.soro > 0 ? '<b>' + g0(sTeg) + '</b> de soro do iogurte' + (wTeg > 0.5 ? ' e ' : '') : '') + (wTeg > 0.5 || !(x.soro > 0) ? '<b>' + g0(wTeg) + '</b> de água' : '') + ' a <b>' + c.wt + ' °C</b>' + (c.wt <= 8 ? ', com gelo. O gelo conta no peso; se sobrar gelo inteiro, tire e complete com água gelada até o mesmo peso' : '') + '. Confira com o termômetro.</li>' +
      (s === 'teglia' ? '<li>Separe num copo os outros <b>' + g0(x.water > 0 ? p(x.water) * 0.1 : p(x.soro) * 0.1) + '</b> de ' + (x.water > 0 ? 'água' : 'soro') + ': entram no fim da sova.</li>' : '') +
      (x.salt ? '<li>Junte <b>' + gs(p(x.salt)) + '</b> de sal' + (x.sugar ? ' e <b>' + g0(p(x.sugar)) + '</b> de açúcar' : '') + ' e mexa até dissolver.</li>' : '') +
      '</ul><p class="tip">Com a sala a ' + nf0.format(c.room) + ' °C e água a ' + c.wt + ' °C, a massa deve sair da sova por volta de <b>' + nf0.format(c.doughT) + ' °C</b> (ideal 23 a 25 °C). A sova esquenta a massa: por isso a água fria.</p>' });
    if (c.mao) {
      out.push({ id: 'inc', title: 'Incorporar à mão', body: '<ul>' +
        '<li>Junte cerca de <b>' + g0(p(x.flour) * 0.1) + '</b> da farinha à água e mexa até virar um creme ralo.</li>' +
        (x.yeast ? '<li>Junte o fermento (<b>' + gs(p(x.yeast) * (c.fresh ? 3 : 1)) + (c.fresh ? ' de fresco, esfarelado' : '') + '</b>) e depois o resto da farinha aos poucos, misturando com a mão em garra.</li>' : '<li>Junte o resto da farinha aos poucos.</li>') +
        '<li>Quando não houver farinha seca, cubra e descanse <b>15 minutos</b>: a sova fica bem mais fácil.</li></ul>', timers: [{ id: 'inc', label: 'Descanso antes da sova', secs: 900 }] });
      out.push({ id: 'sova', title: 'Sovar à mão', body: '<ul>' +
        '<li>Vire na bancada, <b>sem farinha extra</b>. Empurre com a base da mão, dobre de volta e gire, por <b>' + (kn[0] + 2) + ' a ' + (kn[1] + 4) + ' minutos</b>.</li>' +
        (x.oil ? '<li>Depois de 3 minutos, junte o azeite (<b>' + g0(p(x.oil)) + '</b>) aos poucos, até a massa absorver.</li>' : '') +
        (s === 'teglia' ? '<li>Massa muito mole: sove dentro da tigela, levantando e dobrando com a mão molhada. Junte a água reservada no fim, em 3 vezes.</li>' : '') +
        '<li><b>Teste da membrana:</b> fina e translúcida sem rasgar. Ideal 23 a 25 °C no fim.</li></ul>',
        timers: [{ id: 'sova', label: 'Sova à mão', secs: (kn[0] + 2) * 60 }] });
    } else {
    out.push({ id: 'inc', title: 'Incorporar (velocidade 1)', body: '<ul>' +
      '<li>Ligue na <b>velocidade 1</b>. Junte cerca de <b>' + g0(p(x.flour) * 0.1) + '</b> da farinha (10%) e deixe virar um creme ralo.</li>' +
      (x.yeast ? '<li>Junte o fermento (<b>' + gs(p(x.yeast) * (c.fresh ? 3 : 1)) + (c.fresh ? ' de fresco, esfarelado' : '') + '</b>) e depois o resto da farinha em 3 ou 4 vezes.</li>' : '<li>Junte o resto da farinha em 3 ou 4 vezes.</li>') +
      '<li>Bata <b>2 a 3 minutos</b>, até não sobrar farinha seca no fundo. Desligue e raspe as laterais.</li>' +
      '</ul>', timers: [{ id: 'inc', label: 'Incorporar', secs: 180 }] });
    out.push({ id: 'sova', title: 'Sovar (velocidade 2, no máximo 3)', body: '<ul>' +
      '<li><b>Velocidade 2</b> por <b>' + kn[0] + ' a ' + kn[1] + ' minutos</b>. Pode subir para a 3 se a massa estiver solta, mas <b>nunca passe da 3</b> com o gancho: da 4 à 8 é para batedor e globo.</li>' +
      (x.oil ? '<li>Depois de <b>2 minutos</b> de sova, junte o azeite (<b>' + g0(p(x.oil)) + '</b>) em fio, com a batedeira ligada. Gordura no início atrapalha o glúten.</li>' : '') +
      (s === 'teglia' ? '<li>Nos últimos 4 minutos, junte a água reservada em 3 vezes, esperando a massa absorver cada uma. Ela fica mole e brilhante, desgrudando do fundo só no fim: é assim mesmo.</li>' : '') +
      '<li>Se a massa subir pelo gancho, desligue, empurre para baixo com uma espátula e continue.</li>' +
      '<li><b>Teste da membrana:</b> estique um pedacinho; se ficar fino e translúcido sem rasgar, está pronta. Se rasgar, mais 1 a 2 minutos na velocidade 2.</li>' +
      '<li><b>Temperatura:</b> ideal 23 a 25 °C no fim. Passou de 26 °C, pare.</li>' +
      (c.tier === 'small' ? '<li>Com pouca farinha, pare e raspe a tigela a cada 2 minutos.</li>' : '') +
      '</ul><p class="tip">Não saia de perto: a batedeira pode “caminhar” na bancada. Se o motor esquentar, volte para a 2 e estenda 1 a 2 minutos.</p>',
      timers: [{ id: 'sova', label: 'Sova (limite inferior da faixa)', secs: kn[0] * 60 }] });
    }

    if (s === 'rapida') {
      out.push({ id: 'f1', title: 'Crescer em temperatura ambiente', body: '<ul>' +
        '<li>Faça uma bola' + (L > 1 ? ' com todos os lotes' : '') + ', ponha numa tigela untada com umas gotas de azeite e cubra.</li>' +
        '<li>Deixe cerca de <b>' + hm(75 * c.tf) + '</b> (' + c.where + '), até quase dobrar. Confira com o dedo a partir de ' + hm(60 * c.tf) + '.</li></ul>', timers: [{ id: 'f1', label: 'Primeira fermentação', secs: Math.round(60 * c.tf) * 60 }] });
      out.push({ id: 'bol', title: 'Dividir, bolear e descansar', body: '<ul>' +
        '<li>Divida em <b>' + c.n + ' bolas de ' + c.ball + ' g</b>, pesando. Boleie dobrando as bordas para baixo até a superfície ficar lisa.</li>' +
        '<li>Cubra e deixe <b>' + hm(30 * c.tA) + '</b>. Enquanto isso, ligue o forno no máximo com a pedra ou a assadeira dentro.</li></ul>', timers: [{ id: 'f2', label: 'Descanso das bolas', secs: Math.round(30 * c.tA) * 60 }] });
    } else if (s === 'teglia') {
      out.push({ id: 'dobra', title: 'Descanso e dobras', body: '<ul>' +
        '<li>Ponha a massa' + (L > 1 ? ' (todos os lotes juntos)' : '') + ' num pote untado com umas gotas de azeite, com tampa.</li>' +
        '<li>Faça <b>2 séries de dobras</b>, a cada <b>20 minutos</b>: com a mão molhada, puxe uma borda para cima e dobre sobre o centro; gire o pote e repita nos 4 lados.</li>' +
        '<li>Depois da segunda dobra, tampe e leve à geladeira.</li></ul><p class="tip">Massa muito hidratada ganha força com as dobras, sem precisar de mais sova.</p>', timers: [{ id: 'dobra', label: 'Intervalo entre dobras', secs: 1200 }] });
      out.push({ id: 'gel', title: 'Geladeira: ' + S.cold, body: '<ul><li>Pote bem tampado, na geladeira, por <b>' + S.cold + '</b>. A massa inteira, sem dividir.</li></ul>', timers: [{ id: 'gel', label: 'Geladeira (mínimo de 24 h)', secs: 86400 }] });
      out.push({ id: 'forma', title: 'Abrir na assadeira', body: '<ul>' +
        '<li>Divida em <b>' + c.n + (c.n === 1 ? ' pedaço' : ' pedaços') + ' de ' + c.ball + ' g</b> e boleie de leve.</li>' +
        '<li>Unte cada assadeira de <b>30 × 40 cm</b> com <b>' + nf0.format(x.panoil / c.n) + ' ml</b> de azeite. Ponha a bola e espere <b>30 minutos</b>.</li>' +
        '<li>Com as pontas dos dedos untadas, empurre a massa até os cantos. Se voltar, espere 15 minutos e termine.</li>' +
        '<li>Cubra e deixe crescer <b>' + hm(90 * c.tA) + ' a ' + hm(120 * c.tA) + '</b> (' + c.where + '), até ficar fofa e com bolhas. Ligue o forno 30 minutos antes.</li></ul>',
        timers: [{ id: 'relax', label: 'Bola relaxa na forma', secs: 1800 }, { id: 'cresce', label: 'Crescer na forma', secs: Math.round(90 * c.tA) * 60 }] });
    } else {
      out.push({ id: 'desc', title: 'Descanso curto e primeira fermentação', body: '<ul>' +
        '<li>Tire a massa' + (L > 1 ? ' e junte todos os lotes' : '') + ', faça uma bola e cubra com pano úmido ou filme.</li>' +
        '<li>Deixe <b>' + hm(60 * c.tf) + '</b> (' + c.where + ', massa por volta de ' + nf0.format(c.doughT) + ' °C). Ela cresce só um pouco: quem dá o sabor é a geladeira.</li></ul>', timers: [{ id: 'f1', label: 'Primeira fermentação', secs: Math.round(60 * c.tf) * 60 }] });
      out.push({ id: 'bol', title: 'Dividir e bolear', body: '<ul>' +
        '<li>Corte em <b>' + c.n + (c.n === 1 ? ' pedaço' : ' pedaços') + ' de ' + c.ball + ' g</b>, pesando na balança.</li>' +
        '<li>Dobre as bordas para baixo, girando, até a superfície ficar lisa e esticada. Feche bem a emenda.</li>' +
        '<li>Pote ou caixa levemente untada, com <b>3 a 4 cm</b> entre as bolas, bem tampado.</li></ul>' });
      out.push({ id: 'gel', title: 'Geladeira: ' + S.cold, body: '<ul><li>Leve à geladeira por <b>' + S.cold + '</b>. Com 24 horas já está boa; mais tempo dá mais sabor e massa mais leve.</li>' +
        '<li>Não abra o pote sem necessidade.</li></ul><p class="tip">Massa na geladeira hoje à noite: pizza amanhã à noite.</p>', timers: [{ id: 'gel', label: 'Geladeira (mínimo de 24 h)', secs: 86400 }] });
      out.push({ id: 'acl', title: 'Aclimatar e aquecer o forno', body: '<ul>' +
        '<li><b>' + hm(120 * c.tA) + ' a ' + hm(180 * c.tA) + '</b> antes de assar (' + c.where + '), tire as bolas da geladeira, ainda tampadas. Prontas quando estiverem macias e voltarem devagar ao apertar com o dedo.</li>' +
        '<li>Na última hora, ligue o forno no máximo com pedra, chapa de aço ou assadeira de ferro de cabeça para baixo, na grade do meio ou de cima. A pedra precisa de <b>45 a 60 minutos</b>.</li></ul>',
        timers: [{ id: 'acl', label: 'Aclimatar (mínimo)', secs: Math.round(120 * c.tA) * 60 }, { id: 'forno', label: 'Aquecer a pedra', secs: 2700 }] });
    }

    if (s !== 'teglia') {
      const d = c.diam, roll = s === 'romana';
      out.push({ id: 'abrir', title: 'Abrir o disco', body: '<ul>' +
        '<li>Polvilhe a bancada com <b>semolina</b> (ou farinha) e vire a bola sobre ela.</li>' +
        (roll ? '<li>Achate com a mão e abra com <b>rolo</b>, girando a massa, até <b>2 a 3 mm</b> de espessura e <b>' + d[0] + ' a ' + d[1] + ' cm</b>. Na romana, o rolo é o certo: a borda deve ser fina.</li>' +
          '<li>Fure o centro com um garfo para não formar bolhas grandes.</li>'
          : '<li>Pressione com as pontas dos dedos do centro para fora, deixando <b>' + (s === 'napoli' ? '2 cm' : '1 a 1,5 cm') + ' de borda</b> sem apertar.</li>' +
            '<li>Estique sobre o dorso das mãos até <b>' + d[0] + ' a ' + d[1] + ' cm</b>. <b>Sem rolo</b>: ele expulsa o ar da borda.</li>') +
        '<li>Se a massa encolher ou rasgar, cubra e deixe descansar mais 15 minutos.</li></ul>' });
    }
    if (c.top) {
      const pp = v => '<b>' + nf0.format(Math.round(v / c.n)) + ' g</b>';
      out.push({ id: 'molho', title: 'Molho e queijo', body: '<ul>' +
        '<li>Molho: triture <b>' + g0(x.sauce) + '</b> de tomate pelado com <b>' + gs(x.ssalt) + '</b> de sal' + (c.style === 'ny' ? ', um dente de alho e orégano, e apure <b>15 minutos</b> em fogo baixo. Esfrie antes de usar.' : '. Não cozinhe: ele cozinha no forno e fica mais fresco.') + '</li>' +
        '<li>Queijo: ' + c.S.cheeseTxt + ', <b>' + g0(x.cheese) + '</b> no total.' + (c.style === 'napoli' ? ' Corte a mussarela fresca em tiras e deixe escorrer numa peneira por <b>1 hora</b> na geladeira: água demais encharca o disco.' : '') + '</li>' +
        '<li>Por ' + (c.style === 'teglia' ? 'assadeira' : 'pizza') + ': ' + pp(x.sauce) + ' de molho e ' + pp(x.cheese) + ' de queijo.</li></ul>',
        timers: c.style === 'ny' ? [{ id: 'molho', label: 'Apurar o molho', secs: 900 }] : c.style === 'napoli' ? [{ id: 'escorrer', label: 'Escorrer a mussarela', secs: 3600 }] : [] });
    }
    out.push(bakeStep(c));
    return out;
  }

  RECIPES.push({
    id: 'pizza', ovNative: true,
    meta: { cat: 'Italiano', tipo: 'Massas', ativo: 45, pas: 1685, main: ['Farinha de trigo'], eq: 'Batedeira orbital ou à mão' },
    family: 'Pizza',
    title: 'Pizza',
    variantsTitle: 'Qual pizza hoje?',
    variantsLede: 'Todas partem de farinha, água, sal e fermento. O estilo muda água, sal, azeite, peso do disco, molho, queijo, fermentação e forno.',
    variants: [
      { id: 'napoli', label: 'Napolitana', short: 'disco de 270 g, 24 a 48 h', desc: 'Só farinha, água, sal e pouquíssimo fermento. Borda alta e macia, geladeira de 24 a 48 horas.', opts: { style: 'napoli' } },
      { id: 'ny', label: 'Nova York', short: 'grande, com azeite e açúcar', desc: 'Massa com azeite e um pouco de açúcar, disco de 350 g, fatias grandes que dobram. Geladeira de 24 a 72 horas.', opts: { style: 'ny' } },
      { id: 'romana', label: 'Romana fina', short: 'aberta com rolo', desc: 'Menos água e mais azeite, disco de 180 g aberto com rolo: crocante e fina.', opts: { style: 'romana' } },
      { id: 'teglia', label: 'De assadeira', short: 'teglia 30 × 40 cm', desc: 'Massa muito hidratada (75%), com dobras em vez de sova longa, assada em duas fases na assadeira.', opts: { style: 'teglia' } },
      { id: 'rapida', label: 'Rápida', short: 'pronta no mesmo dia', desc: 'Mais fermento e sem geladeira: pronta em cerca de 2 h 30.', opts: { style: 'rapida' } }
    ],
    menuDesc: 'Napolitana, Nova York, romana fina, de assadeira ou rápida; massa, molho e queijo, de 1 a 12 pizzas.',
    lede: 'Massa, molho e queijo para batedeira orbital e cozinha quente. Escolha o estilo e o peso de cada disco: muda a água, o sal, o azeite, o molho, o queijo, a fermentação e o forno. Em “Cobertura”, escolha “Só a massa” se quiser só a base.',
    amount: {
      label: o => 'Quantidade de ' + (STY[o.style] || STY.napoli).unit,
      min: 1, max: 12, step: 1, def: 6, unit: 'un.',
      ticks: ['1', '3', '6', '9', '12'],
      presets: [{ label: '2', amount: 2 }, { label: '4', amount: 4 }, { label: '6', amount: 6 }]
    },
    options: [
      optMetodo('bat'),
      { id: 'style', v: ['-'], label: 'Estilo de massa', choices: [{ id: 'napoli', label: 'Napolitana' }, { id: 'ny', label: 'Nova York' }, { id: 'romana', label: 'Romana fina' }, { id: 'teglia', label: 'De assadeira (teglia)' }, { id: 'rapida', label: 'Rápida, no mesmo dia' }], def: 'napoli' },
      { id: 'ball', label: 'Peso de cada disco (massa crua)', choices: [{ id: 'auto', label: 'Padrão do estilo' }].concat(BALLS.map(b => ({ id: String(b), label: b + ' g' }))), def: 'auto' },
      { id: 'flour', label: 'Farinha', choices: [{ id: 'f00', label: 'Tipo 00' }, { id: 'bread', label: 'De pão' }, { id: 'ap', label: 'Comum' }], def: 'f00' },
      { id: 'top', label: 'Cobertura', choices: [{ id: 'full', label: 'Molho e queijo' }, { id: 'none', label: 'Só a massa' }], def: 'full' },
      { id: 'liq', label: 'Líquido da massa', choices: [{ id: 'agua', label: 'Água' }, { id: 'soro', label: 'Soro do iogurte + água' }], def: 'agua' },
      { id: 'salt', label: 'Sal', choices: [{ id: 'std', label: 'Tradicional' }, { id: 'low', label: 'Reduzido' }], def: 'std' }
    ],
    climate: { title: 'Antes de começar: temperatura', lede: 'Meça a sala e o lado de fora. O cartão calcula a água para a massa sair a 24 °C, ajusta os tempos de fermentação e sugere onde deixar a massa crescer.', places: ['sala', 'fora', 'forno'] },
    minimum: { title: 'Ingredientes mínimos', lede: 'Farinha, água, sal e fermento fazem qualquer massa de pizza. Azeite e açúcar dependem do estilo.',
      items: [{ id: 'flour', name: 'Farinha', why: 'estrutura (glúten)' }, { id: 'water', name: 'Água', why: 'hidrata e define a textura' }, { id: 'salt', name: 'Sal', why: 'sabor e força do glúten' }, { id: 'yeast', name: 'Fermento', why: 'faz crescer e dá sabor' }] },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Massa crua', v: c.dough, p: c.dough / c.lots };
      c.tableNote = (c.lots > 1 ? 'Totais para tudo; na batedeira use “Por lote”. ' : '') + 'Mudar a farinha reescala a massa toda. Já inclui 2% a mais pela massa que fica na tigela. Hidratação: ' + nf0.format(c.hyd * 100) + '%.';
      const n = mixNutri(mixOf(c, false).comps, c.cooked), f = c.perServ / 100;
      c.tiles = [
        { k: 'Rende', v: c.n + ' ' + (c.n === 1 ? c.S.unit.replace(/s$/, '').replace(/oe$/, 'ão') : c.S.unit), s: 'de ' + nf0.format(Math.round(c.dough / (1 + SCRAP) / c.n)) + ' g de massa crua' + (c.diam ? ' · ' + c.diam[0] + ' a ' + c.diam[1] + ' cm' : ' · 30 × 40 cm') },
        { k: (c.style === 'teglia' ? 'Assadeira inteira' : 'Pizza inteira') + (c.top ? ', com molho e queijo' : ', só a massa'), v: nf0.format(n.kcal * c.perPizza / 100) + ' kcal', s: nf0.format(c.perPizza) + ' g assada · porção (' + c.S.servTxt + '): ' + nf0.format(n.kcal * f) + ' kcal, ' + nf0.format(n.prot * f) + ' g de proteína, ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdicts = verdicts(c, n);
      if (c.soroOn && c.x.soro > 0) {
        const mx = c.needW / WHEY_W;
        if (c.x.soro > mx * 1.02) c.verdicts.push({ cls: 'warn', pill: 'Soro demais', title: 'A massa só leva ' + g0(mx) + ' de soro', desc: 'Passou da hidratação do estilo: a massa fica mole. Use ' + g0(mx) + ' (sem água) e guarde o resto do soro na geladeira por até 5 dias.' });
        else c.verdicts.push({ cls: 'good', pill: 'Soro', title: g0(c.x.soro) + ' de soro + ' + g0(c.x.water) + ' de água', desc: 'O cartão completa com água o que falta para a hidratação (o soro tem uns 93% de água). Digite no número do soro quanto você tem.' + (c.soroSh > 0.25 ? ' Fermentação uns ' + nf0.format(15 * c.soroSh) + '% mais lenta (já está nos tempos). A lactose doura a borda mais rápido: no forno no máximo, olhe a partir do tempo mínimo.' : '') });
      }
      {
        const e = c.env, out = [], tips = [];
        if (e.room > 30) out.push({ cls: 'crit', pill: 'Sala quente', title: 'Sala a ' + nf0.format(e.room) + ' °C', desc: 'A massa esquenta na sova e corre na fermentação. Água bem gelada, farinha na geladeira antes e menos tempo fora da geladeira.' });
        else if (e.room > 27) out.push({ cls: 'warn', pill: 'Sala morna', title: 'Sala a ' + nf0.format(e.room) + ' °C', desc: 'Um pouco acima do ideal (23 a 27 °C): os tempos fora da geladeira já estão encurtados.' });
        else if (e.room < 20) out.push({ cls: 'warn', pill: 'Sala fria', title: 'Sala a ' + nf0.format(e.room) + ' °C', desc: 'A massa demora. Use o forno desligado com a luz acesa para crescer e aclimatar.' });
        else out.push({ cls: 'good', pill: 'Boa', title: 'Sala a ' + nf0.format(e.room) + ' °C', desc: 'Boa faixa para a massa.' });
        tips.push('Água a <b>' + c.wt + ' °C</b>' + (c.wt <= 3 ? ' (com gelo; a conta pedia ' + nf0.format(c.waterRec) + ' °C: ponha também a farinha 30 minutos na geladeira)' : c.wt <= 12 ? ' (gelada da geladeira)' : '') + '. Massa ao fim da sova: cerca de ' + nf0.format(c.doughT) + ' °C.');
        tips.push('Fora da geladeira, a massa cresce ' + PLACES[c.place].label.toLowerCase() + ' (' + nf0.format(c.Tf) + ' °C). Tempos ' + (c.tA > 1.05 ? 'alongados' : c.tA < 0.95 ? 'encurtados' : 'normais') + ' nos passos.');
        if (c.place === 'fora') tips.push('Do lado de fora: sombra, pote bem tampado e longe de formigas.');
        if (c.place !== c.auto && e.place !== 'auto') tips.push('Sugestão do cartão: ' + PLACES[c.auto].label.toLowerCase() + ' (' + nf0.format(placeTemp(e, c.auto)) + ' °C).');
        c.climate = out; c.climateTips = tips; c.placeAuto = c.auto;
      }
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Estilos, por 1 kg de farinha: <b>Napolitana</b> 650 g de água, 28 g de sal, 1 g de fermento, sem azeite (disco de 270 g, 24 a 48 h na geladeira). <b>Nova York</b> 630 g de água, 20 g de sal, 4 g de fermento, 30 g de azeite, 15 g de açúcar (350 g, 24 a 72 h). <b>Romana fina</b> 580 g de água, 20 g de sal, 3 g de fermento, 40 g de azeite (180 g, aberta com rolo). <b>De assadeira</b> 750 g de água, 22 g de sal, 3 g de fermento, 25 g de azeite (650 g por assadeira de 30 × 40 cm). <b>Rápida</b> 620 g de água, 20 g de sal, 10 g de fermento, 30 g de azeite, 10 g de açúcar (300 g, pronta em cerca de 2 h 30).',
      'Farinha comum absorve menos água: o cartão tira 5 pontos de hidratação (7 na de assadeira). A 00 italiana costuma estar no Jaya Grocer e no Village Grocer; farinha de pão com 12 a 13% de proteína dá resultado parecido.',
      'Batedeira orbital de 1 a 8: incorporar na 1, sovar na 2 (no máximo 3). Da 4 em diante, nunca com o gancho. Capacidade é referência geral: confira o manual. À mão, a sova leva uns minutos a mais e aquece menos a massa (cerca de 4 °C em vez de 14 °C), por isso a água pedida é menos fria.',
      'Temperaturas: o cartão estima a massa ao fim da sova pelo método dos três fatores (cozinha + farinha + água + atrito da batedeira, cerca de 14 °C) e ajusta os tempos de fermentação pela cozinha, tomando 26 °C como referência (cada 8 °C dobra ou corta pela metade). Nunca aqueça a massa acima de 30 °C.',
      'Sal reduzido usa 70% do tradicional. A massa fica um pouco menos firme e fermenta mais rápido: confira a geladeira e a aclimatação antes do tempo.',
      'Massa boleada aguenta até 72 horas na geladeira. Para congelar, congele as bolas depois de 24 h de geladeira, em potes individuais; descongele na geladeira de um dia para o outro e aclimate normalmente.',
      'Diverticulite: fora de crise, massa de farinha branca bem assada costuma ser bem tolerada; em crise, siga a orientação do médico.'
    ],
    verse: 'Ec 9.7: come com alegria o teu pão. A refeição feita com paciência e partilhada à mesa é dom de Deus, recebido com ação de graças (1Tm 4.4,5). Paciência, aqui, é literal: o tempo de geladeira é o que faz a boa massa.',
    nutri: {
      eatLabel: 'Pizza consumida', of: 'pizza assada',
      intro: 'Informe as gramas de pizza já assada. Com “Cobertura: molho e queijo”, a conta já inclui massa, molho e queijo; outros ingredientes por cima (calabresa, frango, azeitona) entram em “Ingredientes adicionados por você”.',
      defaultEat: 150,
      options: [{ id: 'enr', label: 'Farinha usada', choices: [{ id: 'off', label: 'Sem enriquecimento' }, { id: 'on', label: 'Enriquecida (ferro e ácido fólico)' }], def: 'off' }],
      hide: ['b2', 'b6'],
      chips(c) {
        const pz = Math.round(c.perPizza), sv = Math.round(c.perServ), sl = Math.round(c.perPizza / 8);
        const ch = [{ label: '1 fatia (1/8) · ' + nf0.format(sl) + ' g', g: sl }];
        if (c.S.serv < 1) ch.push({ label: '1 porção (' + c.S.servTxt + ') · ' + nf0.format(sv) + ' g', g: sv });
        ch.push({ label: '1 ' + (c.style === 'teglia' ? 'assadeira' : 'pizza') + ' inteira · ' + nf0.format(pz) + ' g', g: pz });
        return ch;
      },
      mix(c, no) { return mixOf(c, no.enr === 'on'); },
      fine: [
        'Com “Molho e queijo”: massa + tomate pelado + sal do molho + mussarela. Perdas no forno assumidas: massa 12% (napolitana), 13% (Nova York e rápida) ou 15% (romana e de assadeira); molho 30%; queijo 10%. Na de assadeira, o azeite da forma entra todo na conta.',
        'Molho e queijo por pizza no peso padrão do estilo: napolitana 80 g e 90 g; Nova York 100 g e 130 g; romana 70 g e 80 g; de assadeira 180 g e 200 g; rápida 90 g e 110 g. Mudando o peso do disco, as duas quantidades acompanham. Tomate: USDA, enlatado sem sal; mussarela: USDA, leite integral (627 mg de sódio por 100 g). Mussarela fresca de búfala costuma ter menos sódio: confira o rótulo e, se quiser, edite a quantidade.',
        'Farinha comum: TACO. Farinhas 00 e de pão: energia, carboidratos, proteína e gorduras do USDA (bread flour); minerais e vitaminas da TACO. Fermento seco, azeite e açúcar: USDA. Sem desconto de perdas de vitaminas no forno.',
        'O cálculo parte de farinha sem enriquecimento (a 00 italiana e muitas farinhas da Malásia não são enriquecidas). Farinha brasileira é enriquecida por lei: use o botão, que aplica o mínimo legal (4 mg de ferro e 140 µg de ácido fólico por 100 g).',
        'As quantidades que você editar na tabela entram na conta. %VDR: IN 75/2020 da Anvisa, dieta de 2.000 kcal. Não calculei riboflavina (B2) nem B6.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: pizza ===== */
