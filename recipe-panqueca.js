/* RECEITA: panqueca — família Panquecas (da casa, proteica) · v02 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const PQ_CASA = cap(() => {
/* ===== RECEITA: panqueca — Panquecas americanas fofas ===== */
(function () {
  const LOT_FLOUR = 120;      /* g de farinha por receita (1 xícara de chá, colher e nivele) */
  const PER_LOT = 8;          /* panquecas por receita: hipótese a partir das 16 que saíram com o dobro, informado pelo Julio */
  const LIQUID = 180;         /* ml de líquido por receita (3/4 de xícara) */
  const YOGURT = 120;         /* g de iogurte por receita (hipótese: um copo de 240 g no dobro) */
  const COOK_OIL = 2.5;       /* ml de óleo na frigideira por receita (≈ 5 ml no dobro, informado pelo Julio) */
  const COOK_LOSS = 0.10;     /* perda de água na frigideira (hipótese) */
  const OIL_DENS = 0.92;      /* g por ml */
  const MILK_DENS = 1.03;     /* g por ml */
  const EGG_G = 50;           /* g de ovo grande sem casca */
  const PAN_FIT = 3;          /* panquecas por vez na frigideira de 26 a 28 cm */
  const MIN_PER_BATCH = 5;    /* minutos por fornada */

  /* Composição por 100 g de ingrediente cru. Fontes e hipóteses em nutri.fine. */
  const ATTA_N = { kcal: 342, carb: 70, sugar: 0.4, prot: 12, fat: 1.7, sat: 0.3, mono: 0.2, poly: 0.8, trans: 0, chol: 0, fiber: 11,
    na: 5, ca: 34, fe: 3.6, mg: 137, p: 357, k: 363, zn: 2.6, cu: 0.41, mn: 4.07, b1: 0.447, b2: 0.215, b3: 6.37, b6: 0.341, fol: 44 };
  const WHITE_N = { kcal: 360, carb: 75.1, sugar: 0.3, prot: 9.8, fat: 1.4, sat: 0.22, mono: 0.13, poly: 0.59, trans: 0, chol: 0, fiber: 2.4,
    na: 0.7, ca: 17.9, mg: 31.0, mn: 0.5, p: 114.7, k: 151.4, cu: 0.2, zn: 0.8, b1: 0.3, b2: 0.04, b3: 0.9, b6: 0.04, fe: 4.0, fol: 238 };
  const BP_N = { kcal: 53, carb: 27.7, na: 10600, ca: 5876 };
  const SUGAR_N = { kcal: 387, carb: 100, sugar: 100, addsugar: 100, na: 1, ca: 1, fe: 0.05, k: 2 };
  const SALT_N = { na: 39340 };
  const EGG_N = { kcal: 143, carb: 0.72, sugar: 0.37, prot: 12.56, fat: 9.51, sat: 3.126, mono: 3.658, poly: 1.915, trans: 0.04, chol: 372, fiber: 0,
    na: 142, ca: 56, fe: 1.75, mg: 12, p: 198, k: 138, zn: 1.29, cu: 0.072, mn: 0.028, b1: 0.04, b2: 0.457, b3: 0.075, b6: 0.17, fol: 47 };
  const YOGS_N = { kcal: 42, carb: 6, sugar: 6, prot: 4, fat: 0.2, sat: 0.1, mono: 0.05, poly: 0.01, trans: 0, chol: 2, fiber: 0,
    na: 50, ca: 140, fe: 0.05, mg: 12, p: 110, k: 170, zn: 0.6, cu: 0.01, mn: 0.01, b1: 0.03, b2: 0.2, b3: 0.1, b6: 0.04, fol: 7 };
  const YOGW_N = { kcal: 61, carb: 4.7, sugar: 4.7, prot: 3.5, fat: 3.3, sat: 2.1, mono: 0.9, poly: 0.1, trans: 0.1, chol: 13, fiber: 0,
    na: 46, ca: 121, fe: 0.05, mg: 12, p: 95, k: 155, zn: 0.6, cu: 0.01, mn: 0.01, b1: 0.03, b2: 0.14, b3: 0.1, b6: 0.03, fol: 7 };
  const MILK_N = { kcal: 61, carb: 4.8, sugar: 5.05, prot: 3.15, fat: 3.25, sat: 1.865, mono: 0.812, poly: 0.195, trans: 0.07, chol: 10, fiber: 0,
    na: 43, ca: 113, fe: 0.03, mg: 10, p: 84, k: 132, zn: 0.37, cu: 0.001, mn: 0.003, b1: 0.046, b2: 0.169, b3: 0.09, b6: 0.036, fol: 5 };
  const BUTTER_N = { kcal: 717, carb: 0.06, prot: 0.85, fat: 81.11, sat: 51.37, mono: 21.02, poly: 3.01, trans: 3.28, chol: 215, fiber: 0,
    na: 11, ca: 24, fe: 0.02, mg: 2, p: 24, k: 24, zn: 0.09, cu: 0, mn: 0, b1: 0.005, b2: 0.034, b3: 0.042, b6: 0.003, fol: 3 };
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74, trans: 0, chol: 0 };

  function calc(st) {
    const o = st.opts, flour = st.amount, k = flour / LOT_FLOUR;
    const wy = o.liquid === 'wy';
    const bp = Math.round(9 * k), sugar = Math.round(25 * k), salt = Math.round(3 * k);
    const eggs = Math.max(1, Math.round(k)), eggG = eggs * EGG_G;
    const yogurt = wy ? Math.round(YOGURT * k) : 0;
    const water = wy ? Math.round((LIQUID - YOGURT) * k) : 0;
    const milk = wy ? 0 : Math.round(LIQUID * k);
    const fat = Math.round(30 * k);
    const butter = o.fat === 'butter' ? fat : o.fat === 'mix' ? Math.round(fat / 2) : 0;
    const oilDough = fat - butter;
    const cookOil = Math.max(1, Math.round(COOK_OIL * k));
    const cookOilG = cookOil * OIL_DENS;
    const batter = flour + bp + sugar + salt + eggG + yogurt + water + milk * MILK_DENS + fat;
    const total = batter + cookOilG;
    const cooked = total * (1 - COOK_LOSS);
    const pancakes = Math.round(PER_LOT * k);
    const each = cooked / pancakes, batterEach = batter / pancakes;
    const batches = Math.ceil(pancakes / PAN_FIT);
    return { flour, k, wy, bp, sugar, salt, eggs, eggG, yogurt, water, milk, fat, butter, oilDough, cookOil, cookOilG,
      batter, total, cooked, pancakes, each, batterEach, batches };
  }

  function rows(c, o) {
    const atta = o.flour === 'atta';
    const r = [];
    r.push({ name: atta ? 'Atta (farinha de trigo integral)' : 'Farinha de trigo branca', sub: 'sem fermento; colher e nivele', vs: nf0.format(c.flour) + ' g',
      h: '≈ ' + spoon(c.k, 'xícara de chá', 'xícaras de chá') });
    r.push({ name: 'Fermento em pó', vs: nf0.format(c.bp) + ' g', h: '≈ ' + spoon(2 * c.k, 'colher de chá', 'colheres de chá') });
    r.push({ name: 'Açúcar (cheeni)', vs: nf0.format(c.sugar) + ' g', h: '≈ ' + spoon(2 * c.k, 'colher de sopa', 'colheres de sopa') });
    r.push({ name: 'Sal (namak)', vs: nf0.format(c.salt) + ' g', h: '≈ ' + spoon(0.5 * c.k, 'colher de chá', 'colheres de chá') });
    r.push({ name: 'Ovo (anda)', sub: 'grande', vs: c.eggs + (c.eggs === 1 ? ' ovo' : ' ovos'), h: '≈ ' + nf0.format(c.eggG) + ' g' });
    if (c.wy) {
      r.push({ name: 'Iogurte natural (dahi)', sub: 'sem açúcar', vs: nf0.format(c.yogurt) + ' g' });
      r.push({ name: 'Água (pani)', vs: nf0.format(c.water) + ' ml' });
    } else {
      r.push({ name: 'Leite (doodh)', vs: nf0.format(c.milk) + ' ml', h: '≈ ' + spoon(0.75 * c.k, 'xícara de chá', 'xícaras de chá') });
    }
    if (c.butter > 0) r.push({ name: 'Manteiga (makhan)', sub: 'derretida e amornada', vs: nf0.format(c.butter) + ' g', h: '≈ ' + spoon(c.butter / 15, 'colher de sopa', 'colheres de sopa') });
    if (c.oilDough > 0) r.push({ name: 'Óleo vegetal (tel), na massa', sub: c.butter > 0 ? 'misturado à manteiga' : '', vs: nf0.format(c.oilDough) + ' g', h: '≈ ' + spoon(c.oilDough / 15, 'colher de sopa', 'colheres de sopa') });
    r.push({ name: 'Óleo vegetal (tel), na frigideira', sub: 'só uma película, para todas', vs: nf0.format(c.cookOil) + ' ml', h: '≈ ' + spoon(c.cookOil / 5, 'colher de chá', 'colheres de chá') });
    return r;
  }

  function verdict(c) {
    const mins = c.batches * MIN_PER_BATCH + 3;
    const warn = c.batches >= 7;
    return { cls: warn ? 'warn' : 'good', pill: warn ? 'Demorado' : 'Tranquilo',
      title: c.pancakes + ' panquecas em ' + c.batches + ' fornadas de ' + PAN_FIT,
      desc: 'Numa frigideira de 26 a 28 cm cabem ' + PAN_FIT + ' por vez, cerca de ' + MIN_PER_BATCH + ' minutos cada fornada: uns ' + mins + ' minutos de fogão com o pré-aquecimento. ' +
        (warn ? 'Use duas frigideiras ou mantenha as prontas no forno a 90 °C. ' : 'As primeiras esfriam enquanto as últimas assam; o forno a 90 °C resolve. ') + 'Tamanho da frigideira: referência geral.' };
  }

  function steps(c, o) {
    const atta = o.flour === 'atta', fl = atta ? 'atta' : 'farinha branca';
    const rest = atta ? 600 : 300;
    const s = [];
    s.push({ id: 'secos', title: 'Misturar os secos', body: '<ul>' +
      '<li>Numa tigela grande, <b>' + nf0.format(c.flour) + ' g</b> de ' + fl + ', <b>' + nf0.format(c.bp) + ' g</b> de fermento em pó, <b>' + nf0.format(c.sugar) + ' g</b> de açúcar e <b>' + nf0.format(c.salt) + ' g</b> de sal.</li>' +
      '<li>Bata com um garfo ou fouet por 20 segundos, até a cor ficar uniforme.</li>' +
      (atta ? '<li>A atta tem farelo: não precisa peneirar, mas mexa bem para ele não ficar em bolsões.</li>' : '') +
      '</ul><p class="tip">Por quê: fermento mal espalhado dá buracos e gosto metálico em algumas mordidas.</p>' });
    s.push({ id: 'molhados', title: 'Misturar os molhados', body: '<ul>' +
      '<li>Derreta ' + (c.butter > 0 ? '<b>' + nf0.format(c.butter) + ' g</b> de manteiga' : 'a gordura') + ' e deixe amornar: se você aguenta o dedo nela, pode usar. Quente demais cozinha o ovo.</li>' +
      '<li>Em outra tigela ou jarra, bata <b>' + c.eggs + (c.eggs === 1 ? ' ovo' : ' ovos') + '</b> com ' +
        (c.wy ? '<b>' + nf0.format(c.yogurt) + ' g</b> de iogurte e <b>' + nf0.format(c.water) + ' ml</b> de água' : '<b>' + nf0.format(c.milk) + ' ml</b> de leite') + '.</li>' +
      '<li>Junte ' + (c.butter > 0 ? 'a manteiga amornada' : '') + (c.butter > 0 && c.oilDough > 0 ? ' e ' : '') + (c.oilDough > 0 ? '<b>' + nf0.format(c.oilDough) + ' g</b> de óleo' : '') + ' e bata até ficar uniforme, sem fios de clara.</li>' +
      '</ul>' });
    s.push({ id: 'junta', title: 'Juntar e descansar', body: '<ul>' +
      '<li>Despeje os molhados sobre os secos e mexa com espátula, <b>10 a 15 voltas</b>, só até sumir a farinha seca. Grumos pequenos são bons.</li>' +
      '<li>Mexer demais forma glúten e a panqueca sai borrachuda.</li>' +
      '<li>Descanse a massa <b>' + (rest / 60) + ' minutos</b>' + (atta ? ': o farelo da atta absorve água e a massa engrossa' : ' (opcional)') + '.</li>' +
      '<li>Ponto: cai da colher em fita grossa e lenta. Se estiver firme demais' + (c.wy ? ' (o iogurte engrossa)' : '') + ', junte <b>1 colher de sopa</b> (15 ml) de água por vez.</li>' +
      '</ul>', timers: [{ id: 'descanso', label: 'Descanso da massa', secs: rest }] });
    s.push({ id: 'aquece', title: 'Aquecer a frigideira', body: '<ul>' +
      '<li><b>Antiaderente:</b> fogo <b>médio-baixo</b>, 3 minutos.</li>' +
      '<li><b>Inox:</b> fogo <b>médio</b>, 4 minutos. Teste: uma gota de água dança e some em 2 ou 3 segundos.</li>' +
      '<li><b>Ferro:</b> fogo <b>médio-baixo</b>, 5 minutos. O ferro guarda calor; fogo alto queima por fora e deixa cru por dentro.</li>' +
      '<li>Óleo: <b>' + nf0.format(c.cookOil) + ' ml</b> no total. Pingue um pouco num papel-toalha e passe na frigideira, deixando só um brilho; repita a cada fornada. Não use óleo em spray no antiaderente.</li>' +
      '</ul><p class="tip">Só ' + nf0.format(c.cookOil) + ' ml para toda a receita funciona em antiaderente seca. Em inox ou ferro vai precisar de mais; some ao total.</p>',
      timers: [{ id: 'aquece', label: 'Pré-aquecimento (antiaderente)', secs: 180 }] });
    s.push({ id: 'cozinha', title: 'Cozinhar', body: '<ul>' +
      '<li>Para cada panqueca, cerca de <b>50 ml</b> de massa (3 colheres de sopa cheias, ≈ ' + nf0.format(c.batterEach) + ' g). Faça ' + PAN_FIT + ' por vez, com 3 cm entre elas.</li>' +
      '<li>Primeiro lado: <b>2 a 3 minutos</b>, até as bolhas da superfície estourarem e deixarem furinhos abertos e as bordas ficarem foscas.</li>' +
      '<li>Vire <b>uma vez só</b>. Segundo lado: <b>1 a 2 minutos</b>. Não aperte com a espátula: isso tira o ar e a panqueca perde a fofura.</li>' +
      '<li>Ponto: dourado médio e centro firme ao toque leve.</li>' +
      (atta ? '<li>A atta doura mais rápido que a farinha branca. Se escurecer antes das bolhas estourarem, baixe o fogo.</li>' : '') +
      '</ul><p class="tip">A primeira é de teste: se sair muito clara ou muito escura, ajuste o fogo nela.</p>',
      timers: [{ id: 'lado1', label: 'Primeiro lado', secs: 150 }, { id: 'lado2', label: 'Segundo lado', secs: 90 }] });
    s.push({ id: 'quentes', title: 'Manter aquecidas', body: '<ul>' +
      '<li>Ponha as prontas numa grade sobre uma assadeira, no forno a <b>90 °C</b>, sem cobrir. Coberta, a panqueca solta vapor e fica úmida e gomosa.</li>' +
      '</ul>' });
    s.push({ id: 'guarda', title: 'Servir e guardar', body: '<ul>' +
      '<li>Sirva logo, de preferência em até 30 minutos.</li>' +
      '<li>Sobras: esfrie em até 2 horas e guarde na geladeira (abaixo de 5 °C) por até 3 dias, ou no freezer por até 1 mês, com papel-manteiga entre elas.</li>' +
      '<li>Reaqueça na frigideira ou na torradeira, não no micro-ondas, para manter a borda firme.</li>' +
      '</ul>' });
    return s;
  }

  function mixOf(c, no, o) {
    return { comps: [
      { g: c.flour, moist: o.flour === 'atta' ? 11 : 13, n: o.flour === 'atta' ? ATTA_N : WHITE_N },
      { g: c.bp, moist: 0, n: BP_N },
      { g: c.sugar, moist: 0, n: SUGAR_N },
      { g: c.salt, moist: 0, n: SALT_N },
      { g: c.eggG, moist: 76, n: EGG_N },
      { g: c.yogurt, moist: 88, n: no.yog === 'whole' ? YOGW_N : YOGS_N },
      { g: c.water, moist: 100 },
      { g: c.milk * MILK_DENS, moist: 88, n: MILK_N },
      { g: c.butter, moist: 16, n: BUTTER_N },
      { g: c.oilDough, moist: 0, n: OIL_N },
      { g: c.cookOilG, moist: 0, n: OIL_N }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'panqueca',
    title: 'Panquecas americanas fofas',
    menuDesc: 'De 120 g a 720 g de farinha, com atta, água e iogurte ou leite.',
    lede: 'Panqueca grossa e fofa de frigideira. Base de uma receita: 120 g de farinha, 1 ovo e 180 ml de líquido, para cerca de 8 panquecas. Escolha a quantidade e as opções e as medidas se ajustam.',
    amount: {
      label: 'Quantidade de farinha',
      min: 120, max: 720, step: 120, def: 240, unit: 'g',
      ticks: ['120 g', '240 g', '360 g', '480 g', '600 g', '720 g'],
      presets: [{ label: '1 receita · 120 g', amount: 120 }, { label: 'Dobro · 240 g', amount: 240 }, { label: 'Triplo · 360 g', amount: 360 }]
    },
    options: [
      { id: 'flour', label: 'Farinha', choices: [{ id: 'atta', label: 'Atta integral' }, { id: 'white', label: 'Branca' }], def: 'atta' },
      { id: 'liquid', label: 'Líquido', choices: [{ id: 'wy', label: 'Água + iogurte' }, { id: 'milk', label: 'Leite' }], def: 'wy' },
      { id: 'fat', label: 'Gordura na massa', choices: [{ id: 'butter', label: 'Manteiga' }, { id: 'mix', label: 'Meio a meio' }, { id: 'oil', label: 'Só óleo' }], def: 'mix' }
    ],
    compute(st) {
      const c = calc(st);
      c.opts = st.opts;
      c.rows = rows(c, st.opts);
      c.totalRow = { name: 'Massa crua', v: c.batter, p: c.batter };
      c.lots = 1;
      c.tableNote = 'Medidas em gramas inteiras. Cada 120 g de farinha dão cerca de ' + PER_LOT + ' panquecas.';
      const n = mixNutri(mixOf(c, st.nopts, st.opts).comps, c.cooked), f = c.each / 100;
      c.tiles = [
        { k: 'Rende', v: c.pancakes + ' panquecas', s: 'cerca de ' + nf0.format(c.each) + ' g prontas cada' },
        { k: 'Por panqueca', v: nf0.format(n.kcal * f) + ' kcal', s: nf0.format(n.prot * f) + ' g de proteína · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c, st.opts);
      return c;
    },
    notes: [
      'As 8 panquecas por receita vêm das 16 que saíram com o dobro, com cerca de 50 ml de massa cada. Se as suas forem maiores ou menores, o número muda, mas as quantidades dos ingredientes não.',
      'A receita original leva 180 ml de leite por 120 g de farinha. Aqui, a versão com água e iogurte supõe um copo de 240 g de iogurte para o dobro (120 g por receita) e completa os 180 ml com água (60 ml). Iogurte demais engrossa a massa; se o seu copo for diferente, ajuste a água para manter 180 ml de líquido por receita.',
      'A gordura da massa são 30 g por receita. “Meio a meio” supõe 15 g de manteiga e 15 g de óleo; se você usou outra proporção, troque pelo botão mais próximo.',
      'Equivalências: 1 xícara de chá de farinha (colher e nivele) ≈ 120 g; 1 colher de chá de fermento ≈ 4,5 g; 1 colher de sopa de açúcar ≈ 12,5 g; ½ colher de chá de sal ≈ 3 g; 1 colher de sopa de manteiga ≈ 15 g; 1 ovo grande sem casca ≈ 50 g.',
      'Sódio: com as opções iniciais, cada panqueca traz cerca de 280 mg, quase tudo do fermento e do sal. Duas passam de 400 mg. Para baixar, reduza o sal pela metade (cerca de 75 mg a menos por panqueca).',
      'O tempo e o tamanho da frigideira são referência geral. Cada fogão e cada frigideira pedem um ajuste, e a primeira panqueca serve de teste.'
    ],
    verse: 'Pv 31.15 e Jo 21.9–13: preparar o alimento da casa é serviço; até o Cristo ressuscitado preparou pão e peixe para os discípulos.',
    nutri: {
      eatLabel: 'Panquecas consumidas',
      of: 'panqueca',
      intro: 'Informe as gramas de panqueca já pronta. A informação nutricional se calcula na hora.',
      defaultEat: 150,
      options: [
        { id: 'yog', label: 'Iogurte (se usado)', choices: [{ id: 'skim', label: 'Desnatado' }, { id: 'whole', label: 'Integral' }], def: 'skim' }
      ],
      chips(c) {
        const e = c.each;
        const chips = [
          { label: '1 panqueca · ' + nf0.format(e) + ' g', g: Math.round(e) },
          { label: '2 panquecas · ' + nf0.format(e * 2) + ' g', g: Math.round(e * 2) },
          { label: '3 panquecas · ' + nf0.format(e * 3) + ' g', g: Math.round(e * 3) }
        ];
        const all = Math.round(c.cooked / 5) * 5;
        if (all <= 2000) chips.push({ label: 'Lote todo · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c, no) { return mixOf(c, no, c.opts); },
      fine: [
        'Peso pronto: massa crua mais o óleo da frigideira, menos 10% de água perdida na frigideira. É uma hipótese. Se puder, pese as panquecas prontas e use as gramas reais; calorias e proteína de cada panqueca da receita não mudam.',
        'Atta: energia, macronutrientes e fibra são valores médios de embalagens de atta (cerca de 342 kcal por 100 g). Minerais, vitaminas e perfil de gorduras vêm da farinha de trigo integral da USDA. Os rótulos variam; confira o seu.',
        'Farinha branca: TACO (enriquecida, com o mínimo legal brasileiro de 4 mg de ferro e 238 µg DFE de folato por 100 g). Riboflavina e B6 da farinha sem enriquecimento (USDA).',
        'Ovo, leite integral, iogurte integral e manteiga sem sal: USDA. Iogurte natural desnatado: valores típicos de rótulo (cerca de 42 kcal por 100 g), com minerais e vitaminas aproximados pela USDA; confira o seu. Sem açúcar adicionado: a lactose entra nos açúcares totais.',
        'Fermento em pó: energia, carboidrato, sódio e cálcio do tipo com sulfato de alumínio e sódio (USDA). Outras marcas usam fosfatos e têm outro perfil. Fósforo, magnésio e ferro do fermento não foram contados.',
        'Óleo: perfil do óleo de soja (USDA). Se você usa óleo de palma ou de coco, as gorduras saturadas sobem bastante. A conta usa 0,92 g por ml.',
        'Sem desconto de perdas de vitaminas no cozimento. %VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, C, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: panqueca ===== */

  });
  const PROTEICA = dishOf({
    id: 'proteica', per: 1,
    meta: { cat: 'Café da manhã', tipo: 'Panquecas', ativo: 20, pas: 10, main: ['Atta', 'Iogurte drenado', 'Ovos'], eq: 'Frigideira antiaderente' },
    title: 'Panqueca proteica', lede: 'Panqueca de atta integral com iogurte drenado, ovo e claras: mais proteína, pouca gordura. Base por porção (3 panquecas de 12 cm): 40 g de atta, 100 g de iogurte drenado, 1 ovo e 2 claras.',
    amount: { label: 'Porções (3 panquecas cada)', min: 1, max: 8, step: 1, def: 2, unit: 'porções', ticks: ['1', '4', '8'], presets: [{ label: '1 porção', amount: 1 }, { label: '4 porções', amount: 4 }] },
    options: [optMetodo('mao'), { id: 'doce', label: 'Açúcar', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: '5 g por porção' }], def: 'sem' }],
    servings: c => c.amount,
    ing: [
      { id: 'atta', name: 'Farinha integral (atta)', q: 40, n: NUT.atta, moist: 10 },
      { id: 'iogurte', name: 'Iogurte drenado (hung curd)', q: 100, n: NUT.iogurtedrenado },
      { id: 'ovo', name: 'Ovo (anda)', q: 50, n: NUT.ovo, h: g => H.un(g, 50, 'ovo', 'ovos') },
      { id: 'clara', name: 'Claras', q: 66, n: NUT.clara, h: g => H.un(g, 33, 'clara', 'claras') },
      { id: 'fermento', name: 'Fermento químico', q: 2, n: NUT.fermentoquim, h: g => H.ccha(g, 4) },
      { id: 'acucar', name: 'Açúcar', q: 5, when: o => o.doce === 'com', n: NUT.acucar },
      { id: 'agua', name: 'Água ou leite desnatado', q: 30, loss: 0.5, moist: 100, n: {}, sub: 'só se a massa ficar grossa' },
      { id: 'oleo', name: 'Óleo para a frigideira', q: 2, n: NUT.oleo, oil: true, sub: 'espalhado com papel-toalha' }
    ],
    steps: c => {
      const bat = c.o.metodo === 'bat';
      return [
        { id: 'massa', title: 'Massa', body: '<ul>' + (bat ? '<li>Na batedeira, com o batedor de arame: ovo, claras e iogurte em velocidade média, 1 minuto.</li><li>Junte atta, fermento' + (c.q.acucar ? ' e açúcar' : '') + ' em velocidade baixa, só até sumir o pó (30 segundos). Bater demais deixa a panqueca borrachuda.</li>'
          : '<li>Numa tigela, bata com o fouet ovo, claras e iogurte até ficar liso.</li><li>Junte atta, fermento' + (c.q.acucar ? ' e açúcar' : '') + ' e misture só até sumir o pó.</li>') + '<li>Ponto: escorre grosso da concha. Se não escorrer, um pouco de água.</li></ul>' },
        { id: 'descansa', title: 'Descansar', body: '<ul><li>5 minutos: a atta hidrata e o fermento começa a agir.</li></ul>', timers: [{ id: 'descansa', label: 'Descanso', secs: 300 }] },
        { id: 'frigideira', title: 'Cozinhar', body: '<ul><li>Frigideira antiaderente em fogo médio-baixo, untada com papel-toalha e óleo.</li><li>1 concha por panqueca. Vire quando aparecerem bolhas que não fecham, uns 2 minutos; mais 1 minuto do outro lado.</li></ul>', timers: [{ id: 'lado1', label: 'Primeiro lado', secs: 120 }, { id: 'lado2', label: 'Segundo lado', secs: 60 }] }
      ];
    },
    eatLabel: 'Panqueca consumida', of: 'panqueca pronta', defaultEat: 230,
    fine: ['Sem sal: o fermento químico, os ovos e o iogurte já trazem sódio.']
  });
  RECIPES.push(familyOf({
    id: 'panqueca', family: 'Panquecas',
    meta: { cat: 'Café da manhã', tipo: 'Panquecas', ativo: 20, pas: 10, main: ['Farinha', 'Ovos'], eq: 'Frigideira' },
    menuDesc: 'Panqueca da casa e panqueca proteica com iogurte drenado.',
    lede: 'Panquecas em dois jeitos. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'casa', label: 'Panqueca da casa', short: 'Da casa', desc: 'Atta ou branca, água com iogurte ou leite.', r: PQ_CASA },
      { id: 'proteica', label: 'Panqueca proteica', short: 'Proteica', desc: 'Iogurte drenado, ovo e claras.', r: PROTEICA }
    ]
  }));

})();
