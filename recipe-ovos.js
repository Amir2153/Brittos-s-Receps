/* RECEITA: ovos — família Ovos (mexidos, cozidos) · v02 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const OV_MEXIDOS = cap(() => {
/* ===== RECEITA: ovos — Ovos mexidos: controle de fogo e gordura =====
   v01 · 2026-11-29 · Primeiro projeto do Professor de Culinária (chat de 07/11/2026). */
(function () {
  const EGG_G = 50;          /* g de ovo grande sem casca */
  const COOK_LOSS = 0.08;    /* perda de água na panela (hipótese) */
  const OIL_DENS = 0.92;     /* g por ml */
  const LOT_MAX = 10;        /* ovos por vez numa panela de 28 cm */
  /* Gordura por ovo, em g: a camada que cobre o fundo e as bordas sem sobrar poça */
  const FAT_PER = { nonstick: 2.5, steel: 5, iron: 3.5 };
  const SALT_PER = { std: 0.5, low: 0.25 };

  /* Composição por 100 g. Ovo inteiro cru, manteiga sem sal e óleo de soja: USDA. Sal: 39,34% de sódio. */
  const EGG_N = { kcal: 143, carb: 0.72, sugar: 0.37, prot: 12.56, fat: 9.51, sat: 3.126, mono: 3.658, poly: 1.915, trans: 0.04, chol: 372, fiber: 0,
    na: 142, ca: 56, fe: 1.75, mg: 12, p: 198, k: 138, zn: 1.29, cu: 0.072, mn: 0.028, b1: 0.04, b2: 0.457, b3: 0.075, b6: 0.17, fol: 47 };
  const BUTTER_N = { kcal: 717, carb: 0.06, prot: 0.85, fat: 81.11, sat: 51.37, mono: 21.02, poly: 3.01, trans: 3.28, chol: 215, fiber: 0,
    na: 11, ca: 24, fe: 0.02, mg: 2, p: 24, k: 24, zn: 0.09, cu: 0, mn: 0, b1: 0.005, b2: 0.034, b3: 0.042, b6: 0.003, fol: 3 };
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74, trans: 0, chol: 0 };
  const SALT_N = { na: 39340 };

  const PAN_LABEL = { nonstick: 'antiaderente', steel: 'inox', iron: 'ferro' };

  function calc(st) {
    const o = st.opts, n = st.amount;
    const lots = n > LOT_MAX ? 2 : 1;
    const perN = n / lots;
    /* v4.6.2: inteiros, metade só claras ou só claras (a clara do mesmo ovo, ≈ 33 g; a gema sai) */
    const cl = o.claras || 'inteiro', wN = cl === 'claras' ? 0 : cl === 'misto' ? Math.ceil(n / 2) : n, clN = n - wN;
    const wholeG = wN * EGG_G, whiteG = clN * 33, eggG = wholeG + whiteG;
    const fatG = Math.max(o.pan === 'steel' ? 10 : 5, Math.round(FAT_PER[o.pan] * n));
    const butter = o.fat === 'butter' ? fatG : o.fat === 'mix' ? Math.round(fatG / 2) : 0;
    const oilG = fatG - butter;
    const oilMl = oilG > 0 ? Math.max(1, Math.round(oilG / OIL_DENS)) : 0;
    const salt = Math.round(SALT_PER[o.salt] * n * 10) / 10;
    const cooked = (eggG + fatG + salt) * (1 - COOK_LOSS);
    const panCm = perN <= 3 ? 20 : perN <= 6 ? 24 : 28;
    const creamy = o.style === 'creamy';
    /* Tempo de panela, por lote (minutos): clássico ~2–3 min para 2 ovos e ~5–7 para 10; cremoso ~5–6 e ~10–12 */
    const t0 = creamy ? Math.round(4 + 0.7 * perN) : Math.max(2, Math.round(1.5 + 0.4 * perN));
    const t1 = t0 + 1;
    return { n, lots, perN, eggG, wholeG, whiteG, wN, clN, fatG, butter, oilG, oilMl, salt, cooked, panCm, creamy, t0, t1,
      pan: o.pan, fat: o.fat, perEgg: cooked / n };
  }

  function rows(c) {
    const multi = c.lots > 1, L = c.lots;
    const g = v => nf0.format(v) + ' g';
    const r = [];
    if (c.wN) r.push({ name: 'Ovos (anda)', sub: 'grandes, cerca de 50 g sem casca',
      vs: c.wN + ' ovos', ps: nf0.format(c.wN / L) + ' ovos', h: '≈ ' + nf0.format(multi ? c.wholeG / L : c.wholeG) + ' g' });
    if (c.clN) r.push({ name: 'Claras', sub: 'só a clara do ovo (≈ 33 g cada); guarde as gemas para outra receita',
      vs: c.clN + ' claras', ps: nf0.format(c.clN / L) + ' claras', h: '≈ ' + nf0.format(multi ? c.whiteG / L : c.whiteG) + ' g' });
    if (c.butter > 0) r.push({ name: 'Manteiga (makhan)', sub: 'sem sal', vs: g(c.butter), ps: g(Math.round(c.butter / L)),
      h: '≈ ' + spoon((multi ? c.butter / L : c.butter) / 5, 'colher de chá', 'colheres de chá') });
    if (c.oilMl > 0) r.push({ name: 'Óleo vegetal (tel)', sub: c.butter > 0 ? 'junto com a manteiga' : '', vs: nf0.format(c.oilMl) + ' ml', ps: nf0.format(Math.round(c.oilMl / L)) + ' ml',
      h: '≈ ' + spoon((multi ? c.oilMl / L : c.oilMl) / 5, 'colher de chá', 'colheres de chá') });
    const sl = multi ? c.salt / L : c.salt;
    r.push({ name: 'Sal (namak)', sub: 'no ovo cru, antes de bater', vs: gfmt(c.salt) + ' g', ps: gfmt(Math.round(c.salt / L * 10) / 10) + ' g',
      h: sl <= 0.6 ? '≈ 1 pitada por ovo' : '≈ ' + spoon(sl / 6, 'colher de chá', 'colheres de chá') });
    return r;
  }

  function verdict(c) {
    if (c.lots > 1) {
      return { cls: 'warn', pill: 'Divida', title: 'Faça 2 lotes de ' + nf0.format(c.perN) + ' ovos',
        desc: 'Mais de 10 ovos numa panela de 28 cm viram uma camada grossa: o fundo cozinha demais antes de o topo firmar. Faça um lote, sirva, limpe a panela com papel-toalha e faça o outro. A coluna “Por lote” mostra as medidas.' };
    }
    const heat = c.creamy ? 'baixo' : c.pan === 'steel' ? 'médio (pré-aquecer) e depois médio-baixo' : 'médio-baixo';
    return { cls: 'good', pill: 'Tranquilo', title: 'Panela de ' + c.panCm + ' cm · fogo ' + heat,
      desc: 'Os ovos devem formar uma camada de 1 a 2 cm. Panela grande demais espalha o ovo fino e ele seca; pequena demais engrossa a camada e o fundo passa do ponto. Tamanho e fogo são referência geral: cada fogão é diferente.' };
  }

  function fatText(c, perLot) {
    const L = perLot ? c.lots : 1;
    const parts = [];
    if (c.butter > 0) parts.push('<b>' + nf0.format(Math.round(c.butter / L)) + ' g</b> de manteiga');
    if (c.oilMl > 0) parts.push('<b>' + nf0.format(Math.round(c.oilMl / L)) + ' ml</b> de óleo');
    return parts.join(' e ');
  }

  function steps(c) {
    const s = [], L = c.lots, perN = nf0.format(c.perN);
    const lotNote = L > 1 ? '<p class="lotnote">Etapas 3 a 6: repita para cada um dos 2 lotes, com os valores por lote. Bata os ovos de cada lote em tigelas separadas.</p>' : '';
    const fat = fatText(c, L > 1);
    const butterOnly = c.fat === 'butter', hasButter = c.butter > 0;

    s.push({ id: 'mise', title: 'Mise en place', body: '<ul>' +
      '<li>Antes de acender o fogo, deixe perto do fogão: ovos, sal, ' + (hasButter ? 'manteiga' : 'óleo') + (c.fat === 'mix' ? ' e óleo' : '') + ', <b>espátula de silicone</b> e o prato.</li>' +
      '<li>Use panela de <b>' + c.panCm + ' cm</b>. A espátula de silicone raspa o fundo e os cantos sem riscar' + (c.pan === 'nonstick' ? ' o antiaderente' : '') + '.</li>' +
      '</ul><p class="tip">Por quê: o ovo passa do ponto em segundos. Quem procura a espátula com a panela no fogo perde o momento certo.</p>' });

    s.push({ id: 'bater', title: 'Bater com o sal', body: '<ul>' +
      '<li>Quebre ' + (L > 1 ? '<b>' + perN + ' ovos</b> por tigela' : '<b>' + c.n + (c.n === 1 ? ' ovo' : ' ovos') + '</b> numa tigela') + ' (quebre num copo antes, se tiver medo de casca).</li>' +
      (c.clN ? '<li><b>Claras:</b> ' + (c.wN ? 'use ' + c.wN + ' ovos inteiros e mais ' : 'use só ') + c.clN + (c.clN === 1 ? ' clara' : ' claras') + ' (só a clara desses ovos). Separe a gema com a casca ou com a mão limpa; guarde as gemas tampadas na geladeira por até 2 dias.</li>' + (c.wN ? '' : '<li>Só claras cozinham mais rápido e secam fácil: fogo baixo e tire ainda brilhantes.</li>') : '') +
      '<li>Junte <b>' + gfmt(L > 1 ? Math.round(c.salt / L * 10) / 10 : c.salt) + ' g</b> de sal.</li>' +
      '<li>Bata com garfo ou fouet por <b>30 segundos</b>, até ficar com cor uniforme e sem fios de clara.</li>' +
      '</ul><p class="tip">Por quê: o sal no ovo cru afrouxa as proteínas, e o ovo sai mais macio e solta menos água. Salgar no fim deixa o ovo mais duro.</p>',
      timers: [{ id: 'bater', label: 'Bater', secs: 30 }] });

    let heatBody;
    if (c.pan === 'nonstick') {
      heatBody = '<li>Panela antiaderente com ' + fat + ', fogo <b>' + (c.creamy ? 'baixo' : 'médio-baixo') + '</b>, por <b>1 a 2 minutos</b>.</li>' +
        '<li>Nunca acima de fogo médio: o calor alto estraga o revestimento. Não use óleo em spray: forma uma crosta grudenta com o tempo.</li>';
    } else if (c.pan === 'steel') {
      heatBody = '<li>Panela de inox <b>seca</b>, fogo <b>médio</b>, por <b>2 minutos</b>. Teste: uma gota de água deve dançar e sumir em 2 ou 3 segundos.</li>' +
        '<li>Baixe para <b>' + (c.creamy ? 'baixo' : 'médio-baixo') + '</b> e só então junte ' + fat + '.</li>' +
        '<li>Por quê: o metal quente “fecha” os poros do inox, e a gordura forma uma película contínua. Em panela fria o ovo entra nos poros e gruda.</li>';
    } else {
      heatBody = '<li>Panela de ferro com ' + fat + ', fogo <b>' + (c.creamy ? 'baixo' : 'médio-baixo') + '</b>, por <b>3 minutos</b>.</li>' +
        '<li>O ferro demora a esquentar e guarda muito calor. Nunca fogo alto: o fundo continua quente mesmo depois de baixar a chama.</li>';
    }
    s.push({ id: 'aquecer', title: 'Aquecer a panela e a gordura', body: lotNote + '<ul>' + heatBody +
      '<li>Com a espátula, espalhe a gordura pelo fundo <b>e pelas bordas</b>, até tudo brilhar por igual.</li>' +
      '</ul>' +
      (hasButter
        ? '<p class="tip">Sinais da manteiga: <b>espuma</b> = ponto certo. <b>Espuma baixando</b> = hora de pôr o ovo. <b>Dourando ou escurecendo</b> = passou; tire a panela do fogo por alguns segundos e baixe a chama.' + (butterOnly ? ' Em fogo médio, meio a meio com óleo queima menos.' : '') + '</p>'
        : '<p class="tip">Sinal do óleo: ele fica mais fino, corre fácil quando você inclina a panela e brilha. Se começar a soltar fumaça, passou: tire do fogo e espere esfriar um pouco.</p>'),
      timers: [{ id: 'aquecer', label: 'Pré-aquecimento', secs: c.pan === 'iron' ? 180 : c.pan === 'steel' ? 120 : 90 }] });

    s.push({ id: 'despejar', title: 'Despejar e esperar', body: '<ul>' +
      '<li>Bata os ovos mais uma vez, rapidamente, e despeje tudo de uma vez.</li>' +
      '<li>Espere <b>10 a 15 segundos</b> sem mexer, até as bordas começarem a firmar.</li>' +
      '</ul>', timers: [{ id: 'espera', label: 'Espera antes de mexer', secs: 15 }] });

    s.push({ id: 'mexer', title: c.creamy ? 'Mexer sem parar (cremoso)' : 'Mexer e raspar', body: '<ul>' +
      (c.creamy
        ? '<li>Fogo <b>baixo</b>. Mexa <b>sem parar</b>, em movimentos pequenos, raspando todo o fundo, por cerca de <b>' + c.t0 + ' a ' + c.t1 + ' minutos</b>.</li>' +
          '<li>Se a panela esquentar demais (o ovo empelota de repente), tire-a do fogo por 5 a 10 segundos, continue mexendo e volte.</li>'
        : '<li>Empurre o ovo <b>da borda para o centro</b> e <b>raspe o fundo sem parar</b>, em movimentos lentos e largos. Assim se formam coalhos grandes e macios.</li>' +
          '<li>Tempo de panela: cerca de <b>' + c.t0 + ' a ' + c.t1 + ' minutos</b>.</li>') +
      '<li>Não deixe nenhuma parte parada no fundo: proteína parada no metal quente é o que gruda.</li>' +
      '</ul><p class="tip">Por quê: entre 62 e 70 °C a proteína do ovo forma coalhos macios. Acima de cerca de 80 °C ela aperta demais, expulsa água e o ovo fica borrachudo.</p>',
      timers: [{ id: 'mexer', label: 'Tempo de panela (início da faixa)', secs: c.t0 * 60 }] });

    s.push({ id: 'tirar', title: 'Tirar do fogo antes do ponto', body: '<ul>' +
      '<li>Tire a panela do fogo quando o ovo estiver <b>' + (c.pan === 'iron' ? '75 a 80%' : '80 a 90%') + ' pronto</b>: ainda brilhante e úmido, com um pouco de ovo mole entre os coalhos.</li>' +
      '<li>Mexa mais <b>10 a 20 segundos</b> fora do fogo. O calor da panela termina o cozimento.</li>' +
      (c.pan === 'iron' ? '<li>No ferro, tire mais cedo: ele continua cozinhando bem mais que as outras panelas.</li>' : '') +
      '</ul><p class="tip">Teste do ponto: coalhos macios e brilhantes, sem líquido escorrendo no prato e sem nenhuma parte seca ou dourada.</p>' });

    s.push({ id: 'servir', title: 'Servir na hora', body: '<ul>' +
      '<li>Passe para o prato logo. Na panela, o ovo continua cozinhando e seca.</li>' +
      (L > 1 ? '<li>Entre um lote e outro, passe papel-toalha na panela e repita a partir da etapa 3.</li>' : '') +
      '<li>Ovo mexido não se guarda bem: reaquecido, solta água e fica borrachudo. Faça na quantidade de comer.</li>' +
      '</ul>' });
    return s;
  }

  function mixOf(c) {
    return { comps: [
      { g: c.wholeG, moist: 76, n: EGG_N },
      { g: c.whiteG, moist: 88, n: NUT.clara },
      { g: c.butter, moist: 16, n: BUTTER_N },
      { g: c.oilG, moist: 0, n: OIL_N },
      { g: c.salt, moist: 0, n: SALT_N }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'ovos',
    meta: { cat: 'Brasileiro', tipo: 'Ovos', ativo: 5, pas: 0, main: ['Ovo'], eq: 'Frigideira antiaderente' },
    title: 'Ovos mexidos: controle de fogo e gordura',
    menuDesc: 'De 1 a 12 ovos, em antiaderente, inox ou ferro, clássico ou cremoso.',
    lede: 'Primeira lição do Professor de Culinária. O foco é o fogo e a camada certa de gordura, para o ovo sair macio e não grudar. Escolha a quantidade, a panela e a gordura, e as medidas e o fogo se ajustam.',
    amount: {
      label: 'Quantidade de ovos',
      min: 1, max: 12, step: 1, def: 2, unit: 'ovos',
      ticks: ['1', '4', '8', '12'],
      presets: [{ label: '2 ovos · 1 pessoa', amount: 2 }, { label: '10 ovos · 2 por pessoa', amount: 10 }]
    },
    options: [
      { id: 'pan', label: 'Panela', choices: [{ id: 'nonstick', label: 'Antiaderente' }, { id: 'steel', label: 'Inox' }, { id: 'iron', label: 'Ferro' }], def: 'nonstick' },
      { id: 'fat', label: 'Gordura', choices: [{ id: 'butter', label: 'Manteiga' }, { id: 'mix', label: 'Meio a meio' }, { id: 'oil', label: 'Óleo' }], def: 'butter' },
      { id: 'style', label: 'Ponto', choices: [{ id: 'classic', label: 'Clássico' }, { id: 'creamy', label: 'Cremoso' }], def: 'classic' },
      { id: 'salt', label: 'Sal por ovo', choices: [{ id: 'std', label: '0,5 g' }, { id: 'low', label: '0,25 g' }], def: 'std' },
      { id: 'claras', label: 'Ovos', choices: [{ id: 'inteiro', label: 'Inteiros' }, { id: 'misto', label: 'Metade só claras' }, { id: 'claras', label: 'Só claras' }], def: 'inteiro' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Pronto, estimado', v: c.cooked, p: c.cooked / c.lots };
      c.tableNote = (c.lots > 1 ? 'Total para tudo; use “Por lote” na panela. ' : '') +
        'Gordura para panela ' + PAN_LABEL[c.pan] + ': ' + (c.pan === 'nonstick' ? '2,5' : c.pan === 'steel' ? '5' : '3,5') + ' g por ovo.';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = c.perEgg * 2 / 100;
      c.tiles = [
        { k: 'Pronto, estimado', v: nf0.format(c.cooked) + ' g', s: '≈ ' + nf0.format(c.perEgg) + ' g por ovo' },
        { k: 'A cada 2 ovos', v: nf0.format(n.kcal * f) + ' kcal', s: nf0.format(n.prot * f) + ' g de proteína · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Por que gruda: a proteína do ovo toca o metal sem uma película de gordura no meio, ou fica parada no fundo quente. A correção é gordura cobrindo todo o fundo e as bordas, e mexer desde o início.',
      'Gordura por ovo: antiaderente 2,5 g, ferro bem curado 3,5 g, inox 5 g (com mínimo de 5 g, ou 10 g no inox, mesmo para poucos ovos). O inox pede mais porque o ovo gruda com facilidade nele.',
      'Diagnóstico rápido: grudou = pouca gordura, spray ou ovo parado. Borrachudo ou soltando água no prato = fogo alto ou passou do ponto; use médio-baixo e tire a 80 a 90%. Manteiga queimou = fogo alto; baixe ou use meio a meio com óleo.',
      'Programa de saúde do Julio: a versão com óleo e sal de 0,25 g por ovo é a que se encaixa (sem manteiga). Em antiaderente, 2 ovos levam 5 g de gordura, cerca de 5 ml de óleo, dentro do limite de 5 ml por porção.',
      'O atalho “10 ovos · 2 por pessoa” é provisório: o valor de “Família de 5” ainda precisa da sua confirmação (adultos e crianças comem quantidades diferentes).',
      'Equivalências: 1 colher de chá de manteiga ou óleo ≈ 5 g; 1 pitada de sal ≈ 0,5 g; 1 ovo grande sem casca ≈ 50 g.'
    ],
    verse: 'Cl 3.23 e Jo 21.9–13: fazer de coração, como para o Senhor; o próprio Cristo ressuscitado preparou o café da manhã dos discípulos. Cozinhar bem um ovo simples é fidelidade no ordinário.',
    nutri: {
      eatLabel: 'Ovo mexido consumido',
      of: 'ovo mexido',
      intro: 'Informe as gramas de ovo mexido já pronto. A informação nutricional se calcula na hora.',
      defaultEat: 100,
      options: [],
      chips(c) {
        const e = c.perEgg;
        const chips = [
          { label: '1 ovo · ' + nf0.format(e) + ' g', g: Math.round(e) },
          { label: '2 ovos · ' + nf0.format(e * 2) + ' g', g: Math.round(e * 2) },
          { label: '3 ovos · ' + nf0.format(e * 3) + ' g', g: Math.round(e * 3) }
        ];
        const all = Math.round(c.cooked / 5) * 5;
        if (c.n > 3 && all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: ovos, gordura e sal menos 8% de água perdida na panela. É uma hipótese; o ovo cremoso perde menos e o clássico mais seco perde mais. Se pesar o prato pronto, use as gramas reais: calorias e proteína de cada ovo não mudam.',
        'Considera que toda a gordura da panela vai para o prato. Na prática, um pouco fica na panela, então a conta tende a superestimar a gordura levemente.',
        'Ovo inteiro cru (grande, 50 g sem casca), manteiga sem sal e óleo: USDA. O óleo usa o perfil do óleo de soja; óleo de palma ou de coco, comuns na Malásia, elevam bastante as gorduras saturadas. A conta usa 0,92 g por ml.',
        'Sem desconto de perdas de vitaminas no cozimento. %VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, D e B12, que o ovo tem, não são calculadas por este cartão.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: ovos ===== */

  });
  const COZIDO = dishOf({
    id: 'cozido', per: 1,
    meta: { cat: 'Café da manhã', tipo: 'Ovos', ativo: 3, pas: 12, main: ['Ovo'], eq: 'Panela' },
    title: 'Ovos cozidos', lede: 'Ovo que entra na água já fervendo e vai para o banho de gelo: tempo exato, gema no ponto e casca que solta.',
    amount: { label: 'Ovos', min: 1, max: 12, step: 1, def: 4, unit: 'ovos', ticks: ['1', '6', '12'], presets: [{ label: '2 ovos', amount: 2 }, { label: '6 ovos', amount: 6 }] },
    options: [{ id: 'ponto', label: 'Ponto da gema', choices: [{ id: 'mole', label: 'Mole · 6 min' }, { id: 'cremosa', label: 'Cremosa · 8 min' }, { id: 'dura', label: 'Dura · 11 min' }], def: 'cremosa' },
      { id: 'tempero', label: 'Depois de pronto', choices: [{ id: 'salaz', label: 'Sal e azeite' }, { id: 'sal', label: 'Só sal' }, { id: 'sem', label: 'Sem nada' }], def: 'salaz' }],
    servings: c => Math.max(1, Math.round(c.q.ovo / 100)), naCheck: false, totalName: 'Peso dos ovos sem casca',
    ing: [{ id: 'ovo', name: 'Ovos grandes (anda)', sub: 'sem casca, cerca de 50 g cada', q: 50, n: NUT.ovo, h: g => H.un(g, 50, 'ovo', 'ovos') },
      /* v4.5: ovo cozido é receita (sal e azeite depois de pronto) */
      { id: 'sal', name: 'Sal', q: 0.4, n: NUT.sal, moist: 0, key: true, when: o => o.tempero !== 'sem', sub: 'uma pitada por ovo, depois de pronto', h: g => H.ccha(g, 6) },
      { id: 'azeite', name: 'Azeite de oliva', q: 2.5, n: NUT.azeite, oil: true, when: o => o.tempero === 'salaz', sub: '½ colher de chá por ovo, por cima', h: g => H.ml(g, OIL_DENS) }],
    tiles: c => [{ k: 'Tempo na água', v: ({ mole: 6, cremosa: 8, dura: 11 })[c.o.ponto] + ' min', s: 'a partir do momento em que o ovo entra' }, { k: 'Por ovo', v: nf0.format(c.kcalP / 2) + ' kcal', s: nf0.format(c.protP / 2) + ' g de proteína' }],
    steps: c => {
      const m = ({ mole: 6, cremosa: 8, dura: 11 })[c.o.ponto];
      return [
        { id: 'ferve', title: 'Ferver a água', body: '<ul><li>Água suficiente para cobrir os ovos com 2 dedos. Fervura forte.</li><li>Ovos direto da geladeira: o tempo já conta com isso.</li></ul>' },
        { id: 'coze', title: 'Cozinhar', body: '<ul><li>Baixe os ovos com uma escumadeira, um a um, e abaixe para fervura leve.</li><li><b>' + m + ' minutos</b>.</li></ul>', timers: [{ id: 'coze', label: 'Ovos', secs: m * 60 }] },
        { id: 'gelo', title: 'Banho de gelo', body: '<ul><li>Para água com gelo por <b>3 minutos</b>: para o cozimento e solta a casca.</li><li>Descasque começando pela parte larga.</li></ul>', timers: [{ id: 'gelo', label: 'Gelo', secs: 180 }] }
      ].concat(c.o.tempero === 'sem' ? [] : [{ id: 'temp', title: 'Temperar', body: '<ul><li>Corte ao meio e ponha ' + (c.o.tempero === 'salaz' ? 'o azeite (' + c.g('azeite') + ') e ' : '') + 'o sal (' + c.g('sal') + ') por cima, na hora de comer.</li></ul>' }]);
    },
    eatLabel: 'Ovo consumido (sem casca)', of: 'ovo cozido', defaultEat: 100, chips: c => [{ label: '1 ovo · 50 g', g: 50 }, { label: '2 ovos · 100 g', g: 100 }, { label: '3 ovos · 150 g', g: 150 }]
  });
  splitFamily({
    id: 'ovos', family: 'Ovos',
    meta: { cat: 'Café da manhã', tipo: 'Ovos', ativo: 5, pas: 5, main: ['Ovo'], eq: 'Frigideira ou panela' },
    menuDesc: 'Ovos mexidos no ponto e ovos cozidos com tempo exato.',
    lede: 'Ovos em dois jeitos. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'mexidos', label: 'Ovos mexidos', short: 'Mexidos', desc: 'Fogo controlado, clássico ou cremoso.', r: OV_MEXIDOS },
      { id: 'cozido', label: 'Ovos cozidos', short: 'Cozidos', desc: 'Mole, cremosa ou dura, com banho de gelo.', r: COZIDO }
    ]
  }, [
 {
  "id": "ovos",
  "family": "Ovos mexidos",
  "v": [
   "mexidos"
  ],
  "base": [
   "Ovos",
   "Gordura (manteiga ou óleo)",
   "Sal"
  ]
 },
 {
  "id": "ovoscozidos",
  "family": "Ovos cozidos",
  "v": [
   "cozido"
  ],
  "base": [
   "Ovos",
   "Água"
  ]
 }
]);

})();
