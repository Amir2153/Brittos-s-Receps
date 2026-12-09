/* RECEITA: frango — família Frango (grelhado, curry da casa, curry leve, xadrez, estrogonofe) · v04 · 2026-12-07 · motor v06 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const FR_GRELHADO = cap(() => {
/* ===== RECEITA: frango — Frango grelhado com salga a seco =====
   v03 · 2026-12-02 · padrão do cartão v05 (motor v05).
   Mudanças sobre a v02: tudo em gramas (azeite em g, sem ml nem colheres); edição nativa das quantidades (ovNative),
   que vale para passos, avisos e nutrição; sal e azeite como ingredientes fundamentais (caixa "Usar"); quadro de mínimos;
   avisos de levas e de sódio por porção (meta de 400 mg). Mudar o peso do frango na tabela faz os temperos acompanharem. */
(function () {
  const RATIO = { oil: 0.023, onion: 0.003, garlic: 0.003 };  /* g por grama de frango cru (azeite: 23 g por kg) */
  const SALT = { low: 0.005, std: 0.008, high: 0.01 };          /* g de sal por grama de frango cru */
  const COOK_LOSS = 0.25;  /* água que o peito perde na frigideira (hipótese) */
  const LEVA = 300;        /* g de frango cru por leva numa frigideira de 28 cm */
  const PORTION = 150;     /* g de frango pronto por porção de referência */
  const NA_LIMIT = 400;    /* mg de sódio por porção (meta do programa) */

  /* Composição por 100 g de ingrediente. Fontes em nutri.fine. */
  const CHICKEN_N = { kcal: 120, carb: 0, sugar: 0, addsugar: 0, prot: 22.5, fat: 2.62, sat: 0.56, mono: 0.69, poly: 0.42, chol: 73, fiber: 0,
    na: 45, ca: 5, fe: 0.37, mg: 28, p: 213, k: 334, zn: 0.68, cu: 0.037, mn: 0.011, b1: 0.094, b3: 9.6, b6: 0.81 };
  const OLIVE_N = { kcal: 884, fat: 100, sat: 13.8, mono: 73.0, poly: 10.5, chol: 0, na: 2, ca: 1, fe: 0.56, k: 1 };
  const ONIONP_N = { kcal: 341, carb: 79.1, sugar: 6.6, prot: 10.4, fat: 1.0, sat: 0.22, mono: 0.16, poly: 0.32, chol: 0, fiber: 15.2,
    na: 73, ca: 384, fe: 3.9, mg: 122, p: 340, k: 985, zn: 2.3, cu: 0.5, mn: 0.8, b1: 0.46, b3: 0.32, b6: 0.72 };
  const GARLICP_N = { kcal: 331, carb: 72.7, sugar: 2.4, prot: 16.6, fat: 0.73, sat: 0.25, mono: 0.11, poly: 0.18, chol: 0, fiber: 9.0,
    na: 60, ca: 79, fe: 5.65, mg: 77, p: 414, k: 1193, zn: 3.0, cu: 0.53, mn: 0.98, b1: 0.44, b3: 0.8, b6: 1.65 };
  const SALT_N = { na: 39340 };

  const PANS = {
    non: { name: 'Antiaderente', heat: 'médio-alto', pre: 90, how: 'Aqueça <b>1 a 2 minutos</b> em fogo <b>médio-alto</b>. Nunca deixe a antiaderente vazia em fogo alto: o revestimento estraga acima de uns 260 °C.' },
    inox: { name: 'Inox', heat: 'médio-alto', pre: 180, how: 'Aqueça <b>3 minutos</b> em fogo <b>médio-alto</b>. Teste: uma gota de água deve virar bolinha e deslizar. Se só chiar e sumir, espere mais 30 segundos.' },
    iron: { name: 'Ferro', heat: 'médio', pre: 300, how: 'Aqueça <b>5 minutos</b> em fogo <b>médio</b>, depois suba para <b>médio-alto</b> 1 minuto antes de pôr o frango. O ferro guarda calor e esquenta por igual.' }
  };

  const KEYS = {
    salt: { name: 'sal', hint: 'Sem sal não há salga a seco: o frango só escorre e seca na geladeira, fica sem gosto por dentro e doura um pouco menos.' },
    oil: { name: 'azeite', hint: 'Sem azeite o frango tende a grudar e o pó de cebola e alho não adere. Só funciona bem numa antiaderente em bom estado.' }
  };

  const g = v => nf0.format(Math.round(v)) + ' g';
  const okNum = v => isFinite(v) && v >= 0;

  function calc(st) {
    const o = st.opts || {}, skip = st.skip || {}, ov = st.ov || {};
    const use = id => !skip[id];
    const thin = o.cut !== 'bife';
    const saltK = SALT[o.salt] ? o.salt : 'std';
    const panId = PANS[o.pan] ? o.pan : 'non';
    /* frango: o peso escolhido, ou o que o usuário digitou na tabela; os temperos acompanham esse peso */
    const ch0 = st.amount;
    const ch = ov.ch != null && Number(ov.ch) > 0 && isFinite(Number(ov.ch)) ? Number(ov.ch) : ch0;
    const q = r => Math.max(1, Math.round(ch * r));
    const b0 = {
      salt: use('salt') ? q(SALT[saltK]) : 0,
      oil: use('oil') ? q(RATIO.oil) : 0,
      onion: o.minimal ? 0 : q(RATIO.onion),
      garlic: o.minimal ? 0 : q(RATIO.garlic)
    };
    const x = Object.assign({ ch }, b0);
    Object.keys(b0).forEach(k => {
      const v = Number(ov[k]);
      if (ov[k] != null && b0[k] > 0 && okNum(v)) x[k] = v;
    });
    const lots = Math.max(1, Math.ceil(ch / LEVA));
    const cooked = ch * (1 - COOK_LOSS) + x.salt + x.oil + x.onion + x.garlic;
    return { o, use, thin, saltK, ch0, ch, b0, x, lots, perLot: ch / lots, cooked,
      brine: thin ? [30, 45] : [45, 60], side1: thin ? [2, 3] : [3, 4], side2: thin ? [2, 2] : [3, 4],
      pan: PANS[panId], panId };
  }

  function mixOf(c) {
    const x = c.x;
    return { comps: [
      { g: x.ch, moist: 75.8, n: CHICKEN_N },
      { g: x.salt, moist: 0, n: SALT_N },
      { g: x.oil, moist: 0, n: OLIVE_N },
      { g: x.onion, moist: 5, n: ONIONP_N },
      { g: x.garlic, moist: 6, n: GARLICP_N }
    ], cookedG: c.cooked };
  }

  function rows(c) {
    const x = c.x, out = [];
    out.push({ id: 'ch', label: 'frango', name: 'Peito de frango (murgh)', sub: c.thin ? 'sassami ou tiras finas, sem pele, cru e escorrido' : 'em bifes de 1,5 a 2 cm, sem pele, cru e escorrido',
      vs: g(x.ch), orig: c.ch0, num: x.ch, u: 'g' });
    const key = (id, name, sub) => {
      const off = !c.use(id);
      out.push({ id, key: true, label: KEYS[id].name, name, sub, off, offNote: 'removido da receita', vs: g(x[id]), orig: c.b0[id], num: x[id], u: 'g' });
    };
    key('salt', 'Sal (namak)', 'fino, para a salga a seco');
    key('oil', 'Azeite (jaitoon ka tel)', 'passado no frango, não na frigideira');
    if (c.b0.onion > 0) out.push({ id: 'onion', label: 'cebola em pó', name: 'Cebola em pó (pyaz powder)', vs: g(x.onion), orig: c.b0.onion, num: x.onion, u: 'g' });
    if (c.b0.garlic > 0) out.push({ id: 'garlic', label: 'alho em pó', name: 'Alho em pó (lahsun powder)', vs: g(x.garlic), orig: c.b0.garlic, num: x.garlic, u: 'g' });
    return out;
  }

  function verdicts(c, n) {
    const v = [];
    const off = Object.keys(KEYS).filter(id => !c.use(id));
    if (off.length) {
      v.push({ cls: 'warn', pill: 'Muda o resultado', title: 'Sem ' + off.map(id => KEYS[id].name).join(' e ') + ': o frango grelha, mas não é mais esta receita',
        desc: off.map(id => KEYS[id].hint).join(' ') });
    }
    if (c.lots === 1) {
      v.push({ cls: 'good', pill: 'Tranquilo', title: 'Cabe numa leva só',
        desc: 'Até cerca de 300 g de frango cru numa frigideira de 28 cm, com espaço entre os pedaços. Frigideira menor: divida em duas.' });
    } else {
      v.push({ cls: c.lots <= 3 ? 'warn' : 'crit', pill: 'Em levas', title: 'Faça ' + c.lots + ' levas de cerca de ' + g(c.perLot),
        desc: 'Frigideira lotada esfria, e o frango solta água e cozinha no vapor em vez de dourar. Frigideira de 28 cm como referência geral; com duas frigideiras, as levas caem pela metade.' });
    }
    const na = n.na * PORTION / 100, mg = nf0.format(Math.round(na));
    const saltMg = c.cooked > 0 ? c.x.salt * SALT_N.na / 100 * PORTION / c.cooked : 0;
    if (na <= NA_LIMIT) {
      v.push({ cls: 'good', pill: 'Dentro da meta', title: '≈ ' + mg + ' mg de sódio em ' + PORTION + ' g prontos', desc: 'Meta do programa: até ' + NA_LIMIT + ' mg por porção.' });
    } else {
      v.push({ cls: na <= NA_LIMIT * 1.3 ? 'warn' : 'crit', pill: 'Acima da meta', title: '≈ ' + mg + ' mg de sódio em ' + PORTION + ' g prontos',
        desc: 'Meta do programa: até ' + NA_LIMIT + ' mg por porção. Maior fonte: o sal da salga (≈ ' + nf0.format(Math.round(saltMg)) + ' mg). Para baixar: sal a 0,5%, ou porção menor.' });
    }
    return v;
  }

  function steps(c) {
    const p = c.pan, b1 = c.brine, s1 = c.side1, s2 = c.side2, x = c.x;
    const hasSalt = x.salt > 0, hasOil = x.oil > 0, pows = [x.onion > 0 ? '<b>' + g(x.onion) + '</b> de cebola em pó' : '', x.garlic > 0 ? '<b>' + g(x.garlic) + '</b> de alho em pó' : ''].filter(Boolean);
    const s = [];
    s.push({ id: 'escorre', title: 'Escorrer', body: '<ul>' +
      '<li>Ponha os <b>' + g(x.ch) + '</b> de frango no escorredor, sobre um prato, <b>dentro da geladeira</b>.</li>' +
      '<li>Se estava congelado, descongele na geladeira antes. Deixe escorrer de <b>15 minutos a 2 horas</b>.</li>' +
      (c.thin ? '' : '<li>Bifes: abra o peito em borboleta ou corte em bifes e bata de leve até ficarem com 1,5 a 2 cm por igual. Espessura igual cozinha por igual.</li>') +
      '</ul><p class="tip">No calor da Malásia, frango cru fora da geladeira passa do limite seguro em cerca de 2 horas (1 hora se a cozinha passar de 32 °C).</p>',
      timers: [{ id: 'escorre', label: 'Escorrer (mínimo)', secs: 900 }] });
    if (hasSalt) {
      s.push({ id: 'salga', title: 'Salgar e descansar', body: '<ul>' +
        '<li>Pese <b>' + g(x.salt) + '</b> de sal e espalhe por igual, dos dois lados. Salpique do alto (uns 20 cm) para cair espalhado.</li>' +
        '<li>Deixe no escorredor ou numa grade, <b>descoberto, na geladeira</b>, por <b>' + b1[0] + ' a ' + b1[1] + ' minutos</b>.</li>' +
        '<li><b>Não lave</b> depois. Primeiro o sal puxa água; depois a carne reabsorve essa salmoura e fica temperada por dentro.</li>' +
        (c.thin ? '<li>Sassami é fino: passar de 1 hora deixa a textura curada, meio de presunto.</li>' : '<li>Bife aguenta até a noite toda nessa salga, se for mais prático.</li>') +
        '</ul><p class="tip">Por quê: o ar frio da geladeira seca a superfície, e superfície seca é o que dá a tostadinha.</p>',
        timers: [{ id: 'salga', label: 'Salga na geladeira', secs: b1[0] * 60 }] });
    } else {
      s.push({ id: 'salga', title: 'Secar na geladeira', body: '<ul>' +
        '<li>Sem sal (removido): deixe o frango no escorredor, <b>descoberto, na geladeira</b>, por <b>30 minutos</b>.</li>' +
        '<li>O ar frio seca a superfície e ajuda a dourar, mas o frango fica sem tempero por dentro.</li>' +
        '</ul>', timers: [{ id: 'salga', label: 'Secar na geladeira', secs: 1800 }] });
    }
    s.push({ id: 'seca', title: 'Secar e temperar', body: '<ul>' +
      '<li>Seque cada pedaço com papel-toalha, apertando dos dois lados.</li>' +
      (hasOil ? '<li>Numa tigela, passe <b>' + g(x.oil) + '</b> de azeite no frango e misture com as mãos até cobrir tudo.</li>' : '<li>Sem azeite (removido): o tempero em pó adere menos. Polvilhe com o frango ainda levemente úmido.</li>') +
      (pows.length ? '<li>Polvilhe ' + pows.join(' e ') + ' e misture de novo.</li>' : '') +
      '<li><b>Sem mais sal</b>, e cuidado com misturas prontas de tempero: quase todas trazem sal.</li>' +
      '</ul><p class="tip">Tempere só agora, na hora de ir ao fogo: o azeite cedo demais volta a umedecer a superfície.</p>' });
    s.push({ id: 'aquece', title: 'Aquecer a frigideira (' + p.name.toLowerCase() + ')', body: '<ul>' +
      '<li>' + p.how + '</li>' +
      '<li>A frigideira vai <b>sem óleo</b>' + (hasOil ? ': o azeite já está no frango.' : '.') + '</li>' +
      (!hasOil && c.panId !== 'non' ? '<li>Sem azeite, ' + p.name.toLowerCase() + ' vai grudar. Se puder, use a antiaderente.</li>' : '') +
      '</ul>', timers: [{ id: 'aquece', label: 'Pré-aquecimento', secs: p.pre }] });
    s.push({ id: 'sela', title: 'Selar o primeiro lado', body: (c.lots > 1 ? '<p class="lotnote">Faça ' + c.lots + ' levas de cerca de ' + g(c.perLot) + '. Repita esta etapa e a próxima para cada uma.</p>' : '') + '<ul>' +
      '<li>Ponha os pedaços com <b>2 cm de espaço</b> entre eles. Fogo <b>' + p.heat + '</b>.</li>' +
      '<li><b>Não mexa</b> por <b>' + s1[0] + ' a ' + s1[1] + ' minutos</b>. Quando estiver dourado, o pedaço solta sozinho da frigideira. Se grudar, ainda não é hora de virar.</li>' +
      (pows.length ? '<li>Se o alho em pó começar a escurecer demais, baixe um nível o fogo.</li>' : '') +
      (c.panId === 'inox' ? '<li>No inox o frango gruda no começo e solta quando sela. Não force com a espátula.</li>' : '') +
      '</ul>', timers: [{ id: 'lado1', label: 'Primeiro lado', secs: s1[0] * 60 }] });
    s.push({ id: 'vira', title: 'Virar e terminar', body: '<ul>' +
      '<li>Vire <b>uma vez só</b> e cozinhe mais <b>' + (s2[0] === s2[1] ? s2[0] : s2[0] + ' a ' + s2[1]) + ' minutos</b> em fogo <b>médio</b>.</li>' +
      '<li>Ponto: <b>74 °C</b> no centro da parte mais grossa. Sem termômetro: carne branca até o meio e suco claro.</li>' +
      (c.lots > 1 ? '<li>Entre uma leva e outra, limpe os resíduos queimados com papel-toalha e reaqueça a frigideira por 1 minuto.</li>' : '') +
      '</ul>', timers: [{ id: 'lado2', label: 'Segundo lado', secs: s2[0] * 60 }] });
    s.push({ id: 'descansa', title: 'Descansar', body: '<ul>' +
      '<li>Tire da frigideira e deixe <b>5 minutos</b> num prato antes de cortar, para o suco se redistribuir e não escorrer.</li>' +
      '<li>Sobras: esfrie em até 2 horas e guarde na geladeira por até 3 dias.</li>' +
      '</ul>', timers: [{ id: 'descansa', label: 'Descanso', secs: 300 }] });
    return s;
  }

  RECIPES.push({
    id: 'frango',
    ovNative: true,
    meta: { cat: 'Brasileiro', tipo: 'Carnes e frango', ativo: 25, pas: 60, main: ['Peito de frango'], eq: 'Frigideira', minOpts: { minimal: '1' } },
    title: 'Frango grelhado com salga a seco',
    menuDesc: 'Peito ou sassami, de 250 g a 2,5 kg: salga na geladeira, azeite, cebola e alho em pó. Tudo em gramas.',
    lede: 'A técnica do sashimi aplicada ao frango: o sal na geladeira tira água e tempera por dentro, e o frango vai seco para a frigideira, onde doura em vez de cozinhar no vapor. Base por kg de frango cru: 8 g de sal, 23 g de azeite, 3 g de cebola em pó e 3 g de alho em pó.',
    amount: {
      label: 'Frango cru, já escorrido',
      min: 250, max: 2500, step: 50, def: 1000, unit: 'g',
      ticks: ['250 g', '1 kg', '1,75 kg', '2,5 kg'],
      presets: [{ label: '500 g', amount: 500 }, { label: '1 kg', amount: 1000 }, { label: '1,5 kg', amount: 1500 }, { label: '2 kg', amount: 2000 }]
    },
    options: [
      { id: 'cut', label: 'Corte', choices: [{ id: 'sassami', label: 'Sassami ou tiras' }, { id: 'bife', label: 'Bifes de peito' }], def: 'sassami' },
      { id: 'salt', label: 'Sal da salga', choices: [{ id: 'low', label: '0,5%' }, { id: 'std', label: '0,8%' }, { id: 'high', label: '1%' }], def: 'std' },
      { id: 'pan', label: 'Frigideira', choices: [{ id: 'non', label: 'Antiaderente' }, { id: 'inox', label: 'Inox' }, { id: 'iron', label: 'Ferro' }], def: 'non' }
    ],
    minimum: {
      title: 'Ingredientes mínimos',
      lede: 'Frango, sal e azeite já fazem esta receita. Se mesmo assim quiser tirar o sal ou o azeite, desmarque a caixa “Usar” na tabela abaixo.',
      items: [
        { name: 'Peito de frango', why: 'cru, escorrido e seco' },
        { id: 'salt', name: 'Sal', why: 'a salga a seco: tempera por dentro e seca a superfície' },
        { id: 'oil', name: 'Azeite', why: 'não grudar e segurar o tempero' }
      ],
      foot: 'Cebola em pó e alho em pó dão o sabor, mas não são indispensáveis: para tirar, toque na quantidade e digite 0.'
    },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Pronto, estimado', v: c.cooked, p: c.cooked };
      c.tableNote = 'Tudo em gramas inteiras. Sal: ' + { low: '5', std: '8', high: '10' }[c.saltK] + ' g por kg de frango cru. Se mudar o peso do frango, os temperos acompanham.';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = PORTION / 100;
      c.tiles = [
        { k: 'Pronto, estimado', v: g(c.cooked), s: (c.cooked < PORTION * 1.5 ? 'cerca de 1 porção' : '≈ ' + nf0.format(c.cooked / PORTION) + ' porções') + ' de ' + PORTION + ' g' },
        { k: 'Porção de ' + PORTION + ' g', v: nf0.format(n.prot * f) + ' g de proteína', s: nf0.format(n.kcal * f) + ' kcal · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdicts = verdicts(c, n);
      c.steps = steps(c);
      c.lots = 1;  /* só depois de avisos e passos: a tabela mostra só o total; as levas estão no aviso e no passo a passo */
      return c;
    },
    notes: [
      'Sal: 0,8% do peso cru (8 g por kg) dá frango bem temperado; 1% (10 g por kg) é o teto. Com 0,8%, uma porção de ' + PORTION + ' g pronta passa da meta de 400 mg de sódio; com 0,5% (5 g por kg) fica mais perto, com sabor mais suave. O aviso de sódio acima da tabela mostra o valor da sua escolha.',
      'Azeite: 23 g por kg de frango cru, cerca de 5 g por porção de 200 g crus, dentro do limite de óleo do programa.',
      'Rendimento: o peito perde cerca de 25% do peso na frigideira. Frango de bandeja que retém muita água perde mais. Se quiser precisão, pese o frango pronto.',
      'Para os pós (3 g por kg), balança de cozinha com precisão de 1 g basta. Abaixo de 350 g de frango, os pós e o sal ficam arredondados para 1 ou 2 g.',
      'Levas e frigideira de 28 cm: referência geral. O que manda é ver espaço entre os pedaços.'
    ],
    verse: 'Ec 9.10 e Cl 3.23: fazer bem o que vem às mãos. Até os minutos de salga e o cuidado com a temperatura são mordomia do alimento e da saúde da casa.',
    nutri: {
      eatLabel: 'Frango consumido',
      of: 'frango pronto',
      intro: 'Informe as gramas de frango já grelhado. A informação nutricional se calcula na hora, com as quantidades da tabela.',
      defaultEat: PORTION,
      options: [],
      hide: ['trans', 'b2', 'fol'],
      chips(c) {
        const chips = [{ label: '100 g', g: 100 }, { label: '1 porção · 150 g', g: 150 }, { label: '200 g', g: 200 }];
        const all = Math.round(c.cooked / 5) * 5;
        if (all <= 2000) chips.push({ label: 'Tudo · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: frango cru menos 25% de água perdida na frigideira, mais sal, azeite e temperos. É uma hipótese. Todo o sal e todo o azeite contam como absorvidos, o que superestima um pouco sódio e gordura.',
        'Peito de frango sem pele, cru: USDA FoodData Central (o sassami tem perfil quase igual). A TACO traz valores próximos para o peito sem pele, mas sem o perfil completo de gorduras e vitaminas.',
        'Azeite de oliva, cebola em pó e alho em pó: USDA, com valores arredondados. Os pós somam 6 g por kg e pesam pouco na conta.',
        'Não calculei gordura trans, riboflavina (B2) nem folato. Sem desconto de perdas de vitaminas no cozimento. Vitaminas A, C, D e B12 não foram calculadas.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: frango ===== */

  });
  const FR_XADREZ = cap(() => {
/* ===== RECEITA: frangoxadrez — Frango xadrez leve na kadai =====
   v01 · 2026-11-29 · padrão do cartão v02 (com bloco meta do PWA v02).
   Base por porção: 250 g de peito de frango cru, 100 g de cebola, 160 g de pimentões, 15 g de amendoim, 5 ml de óleo de amendoim.
   Sem fritura, sem ghee, manteiga ou creme, sem sal adicionado: o sódio vem do frango e do shoyu. */
(function () {
  const SEAR_MAX = 300;   /* g de frango por vez numa kadai de 28 a 30 cm sem lotar */
  const OIL_DENS = 0.92;  /* g por ml */
  const SOY_DENS = 1.08;  /* g por ml */
  const CHILI_UNIT = 0.5; /* g por pimenta vermelha seca pequena */
  /* Perdas no cozimento (hipóteses): frango 25%, cebola, pimentões e brócolis 20%, líquidos (água, vinagre, limão, shoyu) 60%. */
  const LOSS = { chicken: 0.25, veg: 0.20, liquid: 0.60 };
  /* Quantidades por porção. */
  const PER = { chicken: 250, onion: 100, green: 80, red: 80, peanut: 15, oil: 5, garlic: 8, ginger: 8, vinegar: 10, lime: 10,
    starch: 6, scallion: 20, pepper: 1, water: 60, broc: 100 };
  const SOY = { low: 5, reg: 3 };
  const CHILI = { none: 0, mild: 1, hot: 2 };

  /* Composição por 100 g de ingrediente cru. Fonte: USDA FoodData Central (valores arredondados). Detalhes em nutri.fine. */
  const CHICKEN_N = { kcal: 120, carb: 0, sugar: 0, prot: 22.5, fat: 2.6, sat: 0.56, mono: 0.77, poly: 0.61, trans: 0, chol: 73, fiber: 0,
    na: 45, ca: 5, fe: 0.37, mg: 28, p: 213, k: 334, zn: 0.68, cu: 0.04, mn: 0.01, b1: 0.094, b2: 0.177, b3: 9.6, b6: 0.81, fol: 4 };
  const ONION_N = { kcal: 40, carb: 9.34, sugar: 4.24, prot: 1.1, fat: 0.1, sat: 0.04, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 1.7,
    na: 4, ca: 23, fe: 0.21, mg: 10, p: 29, k: 146, zn: 0.17, cu: 0.039, mn: 0.129, b1: 0.046, b2: 0.027, b3: 0.116, b6: 0.12, fol: 19 };
  const GREEN_N = { kcal: 20, carb: 4.64, sugar: 2.4, prot: 0.86, fat: 0.17, sat: 0.06, mono: 0.01, poly: 0.06, trans: 0, chol: 0, fiber: 1.7,
    na: 3, ca: 10, fe: 0.34, mg: 10, p: 20, k: 175, zn: 0.13, cu: 0.066, mn: 0.122, b1: 0.057, b2: 0.028, b3: 0.48, b6: 0.224, fol: 10 };
  const RED_N = { kcal: 31, carb: 6.03, sugar: 4.2, prot: 0.99, fat: 0.3, sat: 0.03, mono: 0.01, poly: 0.07, trans: 0, chol: 0, fiber: 2.1,
    na: 4, ca: 7, fe: 0.43, mg: 12, p: 26, k: 211, zn: 0.25, cu: 0.017, mn: 0.112, b1: 0.054, b2: 0.085, b3: 0.979, b6: 0.291, fol: 46 };
  const PEANUT_N = { kcal: 567, carb: 16.13, sugar: 4.72, prot: 25.8, fat: 49.24, sat: 6.28, mono: 24.43, poly: 15.56, trans: 0, chol: 0, fiber: 8.5,
    na: 18, ca: 92, fe: 4.58, mg: 168, p: 376, k: 705, zn: 3.27, cu: 1.144, mn: 1.934, b1: 0.64, b2: 0.135, b3: 12.07, b6: 0.348, fol: 240 };
  const PEANUT_OIL_N = { kcal: 884, fat: 100, sat: 16.9, mono: 46.2, poly: 32.0, trans: 0, chol: 0 };
  const GARLIC_N = { kcal: 149, carb: 33.06, sugar: 1, prot: 6.36, fat: 0.5, sat: 0.09, mono: 0.01, poly: 0.25, trans: 0, chol: 0, fiber: 2.1,
    na: 17, ca: 181, fe: 1.7, mg: 25, p: 153, k: 401, zn: 1.16, cu: 0.299, mn: 1.672, b1: 0.2, b2: 0.11, b3: 0.7, b6: 1.235, fol: 3 };
  const GINGER_N = { kcal: 80, carb: 17.77, sugar: 1.7, prot: 1.82, fat: 0.75, sat: 0.2, mono: 0.15, poly: 0.15, trans: 0, chol: 0, fiber: 2,
    na: 13, ca: 16, fe: 0.6, mg: 43, p: 34, k: 415, zn: 0.34, cu: 0.226, mn: 0.229, b1: 0.025, b2: 0.034, b3: 0.75, b6: 0.16, fol: 11 };
  const SOY_LOW_N = { kcal: 57, carb: 5.6, sugar: 0.4, prot: 8.1, fat: 0.1, na: 3333, k: 180, p: 110, mg: 40, fe: 2.4 };
  const SOY_REG_N = { kcal: 53, carb: 4.93, sugar: 0.4, prot: 8.14, fat: 0.57, na: 5493, k: 435, p: 125, mg: 43, fe: 1.45, ca: 33, zn: 0.43 };
  const VINEGAR_N = { kcal: 18, carb: 0.04, na: 2, k: 2, ca: 6, mg: 1, p: 4 };
  const LIME_N = { kcal: 25, carb: 8.42, sugar: 1.69, prot: 0.42, fat: 0.07, sat: 0.01, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 0.4,
    na: 2, ca: 14, fe: 0.09, mg: 9, p: 16, k: 117, zn: 0.11, cu: 0.065, mn: 0.014, b1: 0.03, b2: 0.02, b3: 0.2, b6: 0.046, fol: 8 };
  const STARCH_N = { kcal: 381, carb: 91.27, prot: 0.26, fat: 0.05, fiber: 0.9, na: 9, ca: 2, fe: 0.47, mg: 3, p: 13, k: 3 };
  const SCALLION_N = { kcal: 32, carb: 7.34, sugar: 2.33, prot: 1.83, fat: 0.19, sat: 0.03, mono: 0.03, poly: 0.07, trans: 0, chol: 0, fiber: 2.6,
    na: 16, ca: 72, fe: 1.48, mg: 20, p: 37, k: 276, zn: 0.39, cu: 0.083, mn: 0.16, b1: 0.055, b2: 0.08, b3: 0.525, b6: 0.061, fol: 64 };
  const CHILI_N = { kcal: 324, carb: 69.86, sugar: 41.06, prot: 10.58, fat: 5.81, fiber: 28.7, na: 91, ca: 45, fe: 6.04, mg: 88, p: 153, k: 1870, zn: 1.13 };
  const PEPPER_N = { kcal: 251, carb: 63.95, sugar: 0.64, prot: 10.39, fat: 3.26, sat: 1.39, mono: 0.74, poly: 1.0, fiber: 25.3,
    na: 20, ca: 443, fe: 9.71, mg: 171, p: 158, k: 1329, zn: 1.19, cu: 1.33, mn: 12.75, b1: 0.108, b2: 0.18, b3: 1.14, b6: 0.291, fol: 17 };
  const BROC_N = { kcal: 34, carb: 6.64, sugar: 1.7, prot: 2.82, fat: 0.37, sat: 0.04, mono: 0.01, poly: 0.04, trans: 0, chol: 0, fiber: 2.6,
    na: 33, ca: 47, fe: 0.73, mg: 21, p: 66, k: 316, zn: 0.41, cu: 0.049, mn: 0.21, b1: 0.071, b2: 0.117, b3: 0.639, b6: 0.175, fol: 63 };

  function calc(st) {
    const o = st.opts, P = st.amount;
    const q = k => Math.max(1, Math.round(PER[k] * P));
    const x = {
      chicken: q('chicken'), onion: q('onion'), green: q('green'), red: q('red'), peanut: q('peanut'), oil: q('oil'),
      garlic: q('garlic'), ginger: q('ginger'), vinegar: q('vinegar'), lime: q('lime'), starch: q('starch'),
      scallion: q('scallion'), pepper: q('pepper'), water: q('water'),
      broc: o.broc === 'yes' ? q('broc') : 0,
      soy: Math.max(1, Math.round(SOY[o.soy] * P)),
      chiliN: CHILI[o.chili] * P
    };
    const marStarch = Math.max(1, Math.round(2 * P));
    const sauceStarch = Math.max(1, x.starch - marStarch);
    const oilG = x.oil * OIL_DENS, soyG = x.soy * SOY_DENS, chiliG = x.chiliN * CHILI_UNIT;
    const veg = x.onion + x.green + x.red + x.broc;
    const liquid = x.water + x.vinegar + x.lime + soyG;
    const total = x.chicken + veg + x.peanut + oilG + x.garlic + x.ginger + x.starch + x.scallion + x.pepper + chiliG + liquid;
    const cooked = total - x.chicken * LOSS.chicken - veg * LOSS.veg - liquid * LOSS.liquid;
    const searLots = Math.ceil(x.chicken / SEAR_MAX);
    const searG = x.chicken / searLots;
    const steamW = Math.max(30, Math.round(30 * P / 5) * 5);
    return Object.assign({}, x, { P, marStarch, sauceStarch, oilG, soyG, chiliG, veg, liquid, total, cooked, each: cooked / P,
      searLots, searG, steamW, opts: o });
  }

  function rows(c) {
    const g = v => nf0.format(v) + ' g', ml = v => nf0.format(v) + ' ml';
    const r = [
      { name: 'Peito de frango (murgh breast)', sub: 'sem pele, em cubos de 2 cm', vs: g(c.chicken) },
      { name: 'Cebola (pyaz)', sub: 'em quadrados de 2 cm', vs: g(c.onion) },
      { name: 'Pimentão verde (hari shimla mirch)', sub: 'em quadrados de 2 cm', vs: g(c.green) },
      { name: 'Pimentão vermelho (lal shimla mirch)', sub: 'em quadrados de 2 cm', vs: g(c.red) }
    ];
    if (c.broc) r.push({ name: 'Brócolis (hari gobhi)', sub: 'floretes pequenos', vs: g(c.broc) });
    r.push(
      { name: 'Amendoim cru sem sal (moongphali)', sub: 'tostado a seco', vs: g(c.peanut), h: '≈ ' + spoon(c.peanut / 9, 'colher de sopa', 'colheres de sopa') },
      { name: 'Óleo de amendoim (moongphali ka tel)', sub: 'de preferência kachi ghani', vs: ml(c.oil), h: '≈ ' + spoon(c.oil / 5, 'colher de chá', 'colheres de chá') },
      { name: 'Alho (lehsun)', sub: 'ralado, metade na marinada', vs: g(c.garlic) },
      { name: 'Gengibre (adrak)', sub: 'ralado, metade na marinada', vs: g(c.ginger) },
      { name: c.opts.soy === 'low' ? 'Shoyu com baixo sódio' : 'Shoyu comum', sub: 'vai na marinada', vs: ml(c.soy), h: '≈ ' + spoon(c.soy / 5, 'colher de chá', 'colheres de chá') },
      { name: 'Suco de limão (nimbu)', sub: 'vai na marinada', vs: ml(c.lime) },
      { name: 'Vinagre branco ou de arroz (sirka)', sub: 'vai no molho', vs: ml(c.vinegar) },
      { name: 'Amido de milho (cornflour)', sub: nf0.format(c.marStarch) + ' g na marinada, ' + nf0.format(c.sauceStarch) + ' g no molho', vs: g(c.starch), h: '≈ ' + spoon(c.starch / 3, 'colher de chá', 'colheres de chá') },
      { name: 'Pimenta-do-reino moída (kali mirch)', vs: g(c.pepper), h: '≈ ' + spoon(c.pepper / 2.3, 'colher de chá', 'colheres de chá') }
    );
    if (c.chiliN) r.push({ name: 'Pimenta vermelha seca (sookhi lal mirch)', sub: 'inteira ou partida', vs: nf0.format(c.chiliN) + (c.chiliN === 1 ? ' unidade' : ' unidades') });
    r.push(
      { name: 'Água (pani)', sub: c.steamW + ' ml no vapor, o resto no molho', vs: ml(c.water) },
      { name: 'Cebolinha (hara pyaz)', sub: 'picada, só no final', vs: g(c.scallion) }
    );
    return r;
  }

  function verdict(c) {
    const lotG = nf0.format(c.searG);
    if (c.chicken <= SEAR_MAX) {
      return { cls: 'good', pill: 'Tranquilo', title: 'Cabe numa kadai de 28 a 30 cm',
        desc: 'O frango sela numa camada só, sem lotar, e o molho se faz na mesma kadai. Tamanho da panela: referência geral.' };
    }
    if (c.chicken <= 1000) {
      return { cls: 'warn', pill: 'Atenção', title: 'Sele o frango em ' + c.searLots + ' lotes de ' + lotG + ' g',
        desc: 'Acima de ' + SEAR_MAX + ' g a kadai lota e o frango solta água em vez de dourar. Sele por lotes; os legumes e o molho vão de uma vez, numa kadai ou panela larga de pelo menos 4 L.' };
    }
    return { cls: 'crit', pill: 'Panela grande', title: 'Sele em ' + c.searLots + ' lotes e divida os legumes',
      desc: 'Com esta quantidade os legumes não cabem numa kadai comum sem cozinhar no vapor e amolecer. Faça os legumes e o molho em duas levas iguais, ou use duas kadais. Tamanho da panela: referência geral.' };
  }

  function steps(c) {
    const L = c.searLots, hg = v => nf0.format(Math.round(v)) + ' g';
    const s = [];
    s.push({ id: 'marinar', title: 'Marinar o frango', body: '<ul>' +
      '<li>Corte <b>' + hg(c.chicken) + '</b> de frango em cubos de 2 cm e seque com papel-toalha.</li>' +
      '<li>Misture com metade do alho (<b>' + hg(c.garlic / 2) + '</b>) e do gengibre (<b>' + hg(c.ginger / 2) + '</b>), <b>' + nf0.format(c.lime) + ' ml</b> de limão, <b>' + nf0.format(c.soy) + ' ml</b> de shoyu, <b>' + hg(c.pepper) + '</b> de pimenta-do-reino e <b>' + nf0.format(c.marStarch) + ' g</b> de amido.</li>' +
      '<li>Deixe <b>15 minutos</b>, ou até 2 horas na geladeira. Não use sal.</li>' +
      '</ul><p class="tip">Por quê: o amido forma uma película fina que segura o suco do frango e ajuda o molho a grudar.</p>',
      timers: [{ id: 'marinar', label: 'Marinada', secs: 900 }] });
    s.push({ id: 'amendoim', title: 'Tostar o amendoim e cortar os legumes', body: '<ul>' +
      '<li>Toste <b>' + hg(c.peanut) + '</b> de amendoim a seco na tawa, fogo <b>médio</b>, mexendo sempre, de 3 a 4 minutos. Reserve.</li>' +
      '<li>Enquanto isso, corte a cebola e os pimentões em quadrados de 2 cm (o “xadrez”)' + (c.broc ? ' e o brócolis em floretes pequenos' : '') + '.</li>' +
      '<li>Misture os <b>' + nf0.format(c.sauceStarch) + ' g</b> de amido restantes com <b>' + nf0.format(c.vinegar) + ' ml</b> de vinagre e <b>' + nf0.format(c.water - c.steamW) + ' ml</b> de água. Deixe à mão.</li>' +
      '</ul><p class="tip">Por quê: daqui em diante tudo é rápido e em fogo alto, sem tempo para cortar nada.</p>',
      timers: [{ id: 'amendoim', label: 'Amendoim na tawa', secs: 210 }] });
    s.push({ id: 'selar', title: 'Selar o frango', body: '<ul>' +
      '<li>Kadai bem quente. <b>Antiaderente:</b> fogo <b>médio-alto</b>. <b>Inox:</b> fogo <b>alto</b>. <b>Ferro:</b> fogo <b>alto</b>.</li>' +
      '<li>Aqueça <b>' + nf0.format(c.oil) + ' ml</b> de óleo de amendoim por 30 segundos' + (L > 1 ? ', dividido entre os lotes' : '') + '.</li>' +
      (L > 1
        ? '<li>Sele em <b>' + L + ' lotes de cerca de ' + hg(c.searG) + '</b>, um de cada vez, em camada única.</li>'
        : '<li>Coloque o frango em camada única, sem lotar.</li>') +
      '<li>Deixe <b>2 minutos</b> sem mexer, até dourar embaixo.</li>' +
      '</ul><p class="tip">Por quê: superfície seca, panela quente e espaço entre os cubos fazem o frango dourar (reação de Maillard). Lotado, ele cozinha no próprio vapor e fica borrachudo.</p>',
      timers: [{ id: 'selar', label: 'Selar sem mexer' + (L > 1 ? ' (por lote)' : ''), secs: 120 }] });
    s.push({ id: 'terminar', title: 'Terminar o frango e reservar', body: '<ul>' +
      '<li>Vire os cubos e cozinhe mais <b>3 a 4 minutos</b>, até dourar e ficar branco por dentro, sem rosado.</li>' +
      '<li>Ponto: 74 °C no centro do maior cubo, ou corte um para conferir.</li>' +
      '<li>Retire para um prato. <b>Não lave a kadai.</b></li>' +
      '</ul>', timers: [{ id: 'terminar', label: 'Segundo lado' + (L > 1 ? ' (por lote)' : ''), secs: 210 }] });
    s.push({ id: 'aromaticos', title: 'Cebola e aromáticos', body: '<ul>' +
      '<li>Mesma kadai, fogo <b>alto</b> (antiaderente: <b>médio-alto</b>).</li>' +
      '<li>Junte <b>' + hg(c.onion) + '</b> de cebola, o restante do alho e do gengibre' + (c.chiliN ? ' e <b>' + nf0.format(c.chiliN) + '</b> pimenta' + (c.chiliN > 1 ? 's' : '') + ' seca' + (c.chiliN > 1 ? 's' : '') : '') + '. Mexa por <b>1 minuto</b>.</li>' +
      '<li>Se grudar, raspe o fundo com uma colher de água: é sabor do frango.</li>' +
      '</ul>', timers: [{ id: 'aromaticos', label: 'Aromáticos', secs: 60 }] });
    s.push({ id: 'pimentoes', title: 'Pimentões' + (c.broc ? ' e brócolis' : ''), body: '<ul>' +
      '<li>Junte <b>' + hg(c.green) + '</b> de pimentão verde e <b>' + hg(c.red) + '</b> de vermelho' + (c.broc ? ' e <b>' + hg(c.broc) + '</b> de brócolis' : '') + '. Mexa em fogo alto por <b>2 minutos</b>.</li>' +
      (c.P >= 3 ? '<li>Para o lote da semana, tire 1 minuto: os pimentões terminam de cozinhar no reaquecimento.</li>' : '') +
      '</ul>', timers: [{ id: 'pimentoes', label: 'Pimentões no fogo alto', secs: 120 }] });
    s.push({ id: 'vapor', title: 'Vapor rápido com tampa', body: '<ul>' +
      '<li>Adicione <b>' + c.steamW + ' ml</b> de água, tampe e deixe <b>1 minuto</b>.</li>' +
      '<li>Ponto: pimentões com cor viva, ainda crocantes.</li>' +
      '</ul><p class="tip">Por quê: pouca água, pouco tempo e tampa preservam o potássio e a vitamina C. Panela de pressão amoleceria os pimentões.</p>',
      timers: [{ id: 'vapor', label: 'Vapor tampado', secs: 60 }] });
    s.push({ id: 'molho', title: 'Engrossar o molho', body: '<ul>' +
      '<li>Volte o frango à kadai, com o caldo que soltou no prato.</li>' +
      '<li>Mexa bem a mistura de amido (ele assenta no fundo) e despeje.</li>' +
      '<li>Mexa por cerca de <b>1 minuto</b>, até engrossar e ficar brilhante.</li>' +
      '</ul>', timers: [{ id: 'molho', label: 'Molho engrossando', secs: 60 }] });
    s.push({ id: 'finalizar', title: 'Finalizar', body: '<ul>' +
      '<li>Desligue o fogo. Junte <b>' + hg(c.scallion) + '</b> de cebolinha e o amendoim.</li>' +
      '<li>Sirva com todo o molho: o potássio que saiu dos legumes está nele.</li>' +
      '<li>Prove. Se faltar sabor, um fio de limão antes de pensar em sal.</li>' +
      '</ul>' });
    s.push({ id: 'guardar', title: 'Guardar e reaquecer', body: '<ul>' +
      '<li>Esfrie em até 2 horas e divida em potes de vidro com tampa.</li>' +
      '<li>Geladeira (até 4 °C): até <b>4 dias</b>. Freezer: até 2 meses (os pimentões amolecem um pouco).</li>' +
      '<li>No lote da semana, guarde o amendoim e a cebolinha à parte e junte na hora de servir.</li>' +
      '<li>Reaqueça na kadai com 2 colheres de sopa de água, tampa e fogo médio, de 3 a 4 minutos; ou no micro-ondas tampado, de 2 a 3 minutos, mexendo na metade. Finalize com limão.</li>' +
      '</ul>' });
    return s;
  }

  function mixOf(c, no) {
    return { comps: [
      { g: c.chicken, moist: 74, n: CHICKEN_N },
      { g: c.onion, moist: 89, n: ONION_N },
      { g: c.green, moist: 94, n: GREEN_N },
      { g: c.red, moist: 92, n: RED_N },
      { g: c.broc, moist: 89, n: BROC_N },
      { g: c.peanut, moist: 6, n: PEANUT_N },
      { g: c.oilG, moist: 0, n: PEANUT_OIL_N },
      { g: c.garlic, moist: 59, n: GARLIC_N },
      { g: c.ginger, moist: 79, n: GINGER_N },
      { g: c.soyG, moist: 70, n: no.soylab === 'reg' || c.opts.soy === 'reg' ? SOY_REG_N : SOY_LOW_N },
      { g: c.vinegar, moist: 95, n: VINEGAR_N },
      { g: c.lime, moist: 90, n: LIME_N },
      { g: c.starch, moist: 8, n: STARCH_N },
      { g: c.scallion, moist: 90, n: SCALLION_N },
      { g: c.chiliG, moist: 15, n: CHILI_N },
      { g: c.pepper, moist: 12, n: PEPPER_N },
      { g: c.water, moist: 100 }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'frangoxadrez',
    meta: { cat: 'Brasileiro', tipo: 'Frango', ativo: 25, pas: 15, main: ['Frango', 'Pimentão'], eq: 'Kadai', minOpts: { broc: 'no', chili: 'none' } },
    title: 'Frango xadrez leve na kadai',
    menuDesc: 'De 1 a 8 porções, sem fritura e sem sal adicionado, com opção de brócolis.',
    lede: 'Frango xadrez selado na kadai com 5 ml de óleo por porção, pimentões crocantes e molho agridoce de vinagre e limão. Base por porção: 250 g de peito de frango, 100 g de cebola, 160 g de pimentões e 15 g de amendoim. Escolha a quantidade e as medidas se ajustam.',
    amount: {
      label: 'Quantidade de porções',
      min: 1, max: 8, step: 1, def: 1, unit: 'porções',
      ticks: ['1', '2', '4', '6', '8'],
      presets: [{ label: '1 porção', amount: 1 }, { label: '4 porções · lote da semana', amount: 4 }]
    },
    options: [
      { id: 'broc', label: 'Brócolis (+ fibra)', choices: [{ id: 'no', label: 'Sem' }, { id: 'yes', label: 'Com 100 g' }], def: 'no' },
      { id: 'soy', label: 'Shoyu', choices: [{ id: 'low', label: 'Baixo sódio · 5 ml' }, { id: 'reg', label: 'Comum · 3 ml' }], def: 'low' },
      { id: 'chili', label: 'Pimenta seca por porção', choices: [{ id: 'none', label: 'Sem' }, { id: 'mild', label: '1' }, { id: 'hot', label: '2' }], def: 'mild' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Peso pronto, estimado', v: c.cooked, p: c.cooked };
      c.lots = 1;
      c.tableNote = 'Medidas em gramas inteiras, para ' + c.P + (c.P === 1 ? ' porção' : ' porções') + '. Sem sal: o sódio vem do frango e do shoyu.';
      const n = mixNutri(mixOf(c, st.nopts).comps, c.cooked), f = c.each / 100;
      c.tiles = [
        { k: 'Rende', v: c.P + (c.P === 1 ? ' porção' : ' porções'), s: 'cerca de ' + nf0.format(c.each) + ' g cada, pronto' },
        { k: 'Por porção', v: nf0.format(n.prot * f) + ' g de proteína', s: nf0.format(n.kcal * f) + ' kcal · ' + nf0.format(n.na * f) + ' mg de sódio · ' + nf0.format(n.k * f) + ' mg de potássio' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Sal: nenhum. Com shoyu de baixo sódio, cada porção fica em torno de 300 a 350 mg de sódio, abaixo do limite de 400 mg. Shoyu comum é bem mais salgado; por isso a opção “Comum” usa só 3 ml por porção. Evite shoyu escuro (dark soy), que tem ainda mais sódio.',
      'Óleo: 5 ml por porção, de amendoim, que aguenta fogo alto e combina com o prato. Óleo de palma ou de coco (comuns na Malásia) sobem muito a gordura saturada.',
      'Diverticulite (fora de crise): amendoim e pimentão com casca estão liberados; a fibra ajuda a proteger contra novas crises. Se preferir, pique o amendoim e mastigue bem. Pimenta seca: use com moderação se for sensível. Em crise ativa, este prato não serve; siga a dieta do médico.',
      'Brócolis: acrescenta cerca de 3 g de fibra, 3 g de proteína e 300 mg de potássio por porção, sem mudar o caráter do prato.',
      'Lote da semana (4 porções): sele o frango em levas, cozinhe os pimentões 1 minuto a menos e guarde amendoim e cebolinha à parte.',
      'Equivalências: 1 colher de chá de óleo ou de shoyu = 5 ml; 1 colher de sopa de amendoim ≈ 9 g; 1 colher de chá de amido ≈ 3 g; 1 colher de chá de pimenta-do-reino ≈ 2,3 g.',
      'O valor de “Família de 5” ainda precisa da sua confirmação, por isso o cartão tem só os atalhos de 1 e 4 porções.'
    ],
    verse: '1Co 10.31 e 1Tm 4.4–5: comer e beber para a glória de Deus, recebendo com ações de graças o que Ele criou. Cuidar do corpo é mordomia, não fonte de justiça própria.',
    nutri: {
      eatLabel: 'Frango xadrez consumido',
      of: 'frango xadrez',
      intro: 'Informe as gramas de frango xadrez já pronto. A informação nutricional se calcula na hora.',
      defaultEat: 500,
      options: [],
      hide: [],
      chips(c) {
        const one = Math.round(c.each / 5) * 5;
        const chips = [{ label: '½ porção · ' + nf0.format(Math.round(one / 2 / 5) * 5) + ' g', g: Math.round(one / 2 / 5) * 5 },
          { label: '1 porção · ' + nf0.format(one) + ' g', g: one }];
        const all = Math.round(c.cooked / 5) * 5;
        if (c.P >= 2 && all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c, no) { return mixOf(c, no); },
      fine: [
        'Peso pronto: soma dos ingredientes menos 25% do frango, 20% da cebola, dos pimentões e do brócolis, e 60% dos líquidos (água, vinagre, limão e shoyu). É uma hipótese, que dá cerca de 500 g por porção. Se puder, pese a panela pronta e use as gramas reais; calorias e proteína da porção não mudam.',
        'Todos os ingredientes: USDA FoodData Central, valores arredondados (peito de frango cru sem pele, cebola, pimentões verde e vermelho, amendoim cru, óleo de amendoim, alho, gengibre, limão, amido de milho, cebolinha, pimenta seca, pimenta-do-reino, brócolis). Não foram conferidos contra a TACO.',
        'Shoyu de baixo sódio: cerca de 3.300 mg de sódio por 100 g (USDA); marcas como Kikkoman Less Sodium ficam nessa faixa. Shoyu comum: cerca de 5.500 mg por 100 g. Confira o rótulo do seu e ajuste a quantidade.',
        'Açúcares: todos naturais (cebola, pimentões, pimenta seca); açúcares adicionados são zero. O vinagre entra só com energia e minerais traço.',
        'Óleo: perfil do óleo de amendoim (USDA). A conta usa 0,92 g por ml para o óleo e 1,08 g por ml para o shoyu.',
        'Sem desconto de perdas de vitaminas e minerais no cozimento. Vitaminas A, C, D e B12 não são calculadas pelo cartão; a vitamina C dos pimentões é alta (cerca de 180 mg por porção, antes do cozimento).',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. A sua meta pessoal é outra (2.900 kcal e 230 g de proteína).'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: frangoxadrez ===== */

  });
  const FR_ESTROGONOFE = cap(() => {
/* ===== RECEITA: estrogonofe — Estrogonofe de frango com creme de ricota ===== */
(function () {
  const PORTION_CHICKEN = 165;  /* g de frango cru por porção: hipótese (500 g de frango rendem 3 porções) */
  const COOK_LOSS = 0.15;       /* perda de água no frango e na redução do molho (hipótese) */
  const OIL_DENS = 0.92;        /* g por ml */
  const SEAR_MAX = 500;         /* g de frango por vez na frigideira de 28 cm sem lotar */
  /* Proporções sobre o peso do frango. Base: 500 g de frango (quantidades estimadas a partir da descrição do Julio). */
  const RATIO = { onion: 0.30, oil: 0.02, paprika: 0.01, mustard: 0.006, tomato: 0.24, worc: 0.03, ricotta: 0.30 };
  const SALT = { std: 0.012, low: 0.004 };

  /* Composição por 100 g de ingrediente cru. Fontes e hipóteses em nutri.fine. */
  const CHICKEN_N = { kcal: 120, carb: 0, prot: 22.5, fat: 2.6, sat: 0.56, mono: 0.77, poly: 0.61, trans: 0, chol: 73, fiber: 0,
    na: 45, ca: 5, fe: 0.4, mg: 28, p: 213, k: 334, zn: 0.7 };
  const ONION_N = { kcal: 40, carb: 9.34, prot: 1.1, fat: 0.1, sat: 0.04, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 1.7,
    na: 4, ca: 23, fe: 0.21, mg: 10, p: 29, k: 146, zn: 0.17 };
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74, trans: 0, chol: 0 };
  const SALT_N = { na: 39340 };
  const PAPRIKA_N = { kcal: 282, carb: 54, prot: 14.1, fat: 12.9, sat: 2.14, mono: 1.67, poly: 7.0, trans: 0, chol: 0, fiber: 34.9,
    na: 68, ca: 229, fe: 21.1, mg: 178, p: 314, k: 2280, zn: 4.33 };
  const MUSTARD_N = { kcal: 508, carb: 28.1, prot: 26.1, fat: 36.2, sat: 1.98, mono: 22.5, poly: 10.1, trans: 0, chol: 0, fiber: 12.2,
    na: 13, ca: 266, fe: 9.21, mg: 370, p: 828, k: 738, zn: 6.08 };
  const TOMATO_N = { kcal: 24, carb: 5.3, prot: 1.2, fat: 0.3, sat: 0.04, mono: 0.06, poly: 0.14, trans: 0, chol: 0, fiber: 1.5,
    na: 427, ca: 12, fe: 0.9, mg: 16, p: 29, k: 331, zn: 0.2 };
  const WORC_N = { kcal: 78, carb: 19.5, na: 1000 };
  const RICOTTA_N = { kcal: 140, carb: 4, prot: 6.5, fat: 11, sat: 7, mono: 3, poly: 0.4, trans: 0.3, chol: 40, fiber: 0,
    na: 250, ca: 120, fe: 0.2, mg: 8, p: 110, k: 100, zn: 0.7 };

  function calc(st) {
    const o = st.opts, chicken = st.amount;
    const q = r => Math.max(1, Math.round(chicken * r));
    const x = { chicken, onion: q(RATIO.onion), oil: q(RATIO.oil), salt: q(SALT[o.salt]), paprika: q(RATIO.paprika),
      mustard: q(RATIO.mustard), tomato: q(RATIO.tomato), worc: q(RATIO.worc), ricotta: q(RATIO.ricotta) };
    const oilG = x.oil * OIL_DENS;
    const total = x.chicken + x.onion + oilG + x.salt + x.paprika + x.mustard + x.tomato + x.worc + x.ricotta;
    const cooked = total * (1 - COOK_LOSS);
    const portions = Math.max(1, Math.round(chicken / PORTION_CHICKEN));
    const each = cooked / portions;
    const searLots = Math.ceil(chicken / SEAR_MAX);
    const searG = chicken / searLots;
    const simmer = chicken <= 750 ? [5, 8] : [8, 12];
    return Object.assign({}, x, { oilG, total, cooked, portions, each, searLots, searG, simmer, opts: o });
  }

  function rows(c) {
    const g = v => nf0.format(v) + ' g', ml = v => nf0.format(v) + ' ml';
    return [
      { name: 'Peito de frango', sub: 'sem pele, em cubos de 2 a 3 cm', vs: g(c.chicken) },
      { name: 'Cebola', sub: 'picada', vs: g(c.onion) },
      { name: 'Óleo', sub: 'só para o refogado', vs: ml(c.oil), h: '≈ ' + spoon(c.oil / 5, 'colher de chá', 'colheres de chá') },
      { name: 'Sal', vs: g(c.salt), h: '≈ ' + spoon(c.salt / 6, 'colher de chá', 'colheres de chá') },
      { name: 'Páprica defumada', vs: g(c.paprika), h: '≈ ' + spoon(c.paprika / 2.5, 'colher de chá', 'colheres de chá') },
      { name: 'Mostarda em pó', vs: g(c.mustard), h: '≈ ' + spoon(c.mustard / 2, 'colher de chá', 'colheres de chá') },
      { name: 'Molho de tomate', vs: g(c.tomato), h: '≈ ' + spoon(c.tomato / 240, 'xícara de chá', 'xícaras de chá') },
      { name: 'Molho inglês', vs: g(c.worc), h: '≈ ' + spoon(c.worc / 15, 'colher de sopa', 'colheres de sopa') },
      { name: 'Creme de ricota', sub: 'com 10% de soro, em temperatura ambiente', vs: g(c.ricotta) }
    ];
  }

  function verdict(c) {
    const lotG = nf0.format(c.searG);
    if (c.chicken <= SEAR_MAX) {
      return { cls: 'good', pill: 'Tranquilo', title: 'Cabe numa frigideira funda de 28 cm',
        desc: 'O frango fica numa camada só, sem lotar, e dá para fazer o molho na mesma panela. Tamanho da panela: referência geral.' };
    }
    if (c.chicken <= 1000) {
      return { cls: 'warn', pill: 'Atenção', title: 'Sele o frango em ' + c.searLots + ' lotes de ' + lotG + ' g',
        desc: 'Acima de ' + SEAR_MAX + ' g a frigideira lota e o frango solta água em vez de dourar. Sele por lotes e junte tudo para o molho, numa panela de pelo menos 3 L.' };
    }
    return { cls: 'crit', pill: 'Panela grande', title: 'Sele em ' + c.searLots + ' lotes de ' + lotG + ' g',
      desc: 'Esta quantidade pede panela de 5 L ou mais para o molho e várias fornadas de frango. Se preferir, faça duas panelas menores. Tamanho da panela: referência geral.' };
  }

  function steps(c) {
    const L = c.searLots, sm = c.simmer;
    const s = [];
    s.push({ id: 'preparo', title: 'Preparar tudo antes de acender o fogo', body: '<ul>' +
      '<li>Corte <b>' + nf0.format(c.chicken) + ' g</b> de peito de frango em cubos de 2 a 3 cm e seque com papel-toalha.</li>' +
      '<li>Pique <b>' + nf0.format(c.onion) + ' g</b> de cebola. Pese e deixe à mão os molhos, as especiarias e o creme de ricota.</li>' +
      '<li>Tire o creme de ricota da geladeira agora: em temperatura ambiente ele se mistura sem talhar.</li>' +
      '</ul><p class="tip">Por quê: frango úmido cozinha no vapor em vez de dourar, e depois que o fogo acende não sobra tempo para cortar nada.</p>' });
    s.push({ id: 'cebola', title: 'Refogar a cebola', body: '<ul>' +
      '<li>Panela larga ou frigideira funda de 28 cm. <b>Antiaderente:</b> fogo <b>médio-baixo</b>. <b>Inox:</b> fogo <b>médio</b>. <b>Ferro:</b> fogo <b>médio-baixo</b>.</li>' +
      '<li>Aqueça <b>' + nf0.format(c.oil) + ' ml</b> de óleo por 30 segundos. Junte a cebola, <b>' + nf0.format(c.salt) + ' g</b> de sal e <b>' + nf0.format(c.paprika) + ' g</b> de páprica defumada.</li>' +
      '<li>Mexa até a cebola ficar translúcida e macia, cerca de 5 minutos.</li>' +
      '</ul><p class="tip">Por quê: o sal puxa a água da cebola, que amolece sem queimar. A páprica queima fácil e amarga: se sentir cheiro de queimado, baixe o fogo e pingue 1 colher de sopa de água.</p>',
      timers: [{ id: 'cebola', label: 'Refogado da cebola', secs: 300 }] });
    s.push({ id: 'frango', title: 'Fritar o frango', body: '<ul>' +
      '<li>Suba o fogo. <b>Antiaderente:</b> <b>médio</b>. <b>Inox:</b> <b>médio-alto</b>. <b>Ferro:</b> <b>médio-alto</b>.</li>' +
      (L > 1
        ? '<li>Passa de ' + SEAR_MAX + ' g: tire a cebola para um prato, sele o frango em <b>' + L + ' lotes de cerca de ' + nf0.format(c.searG) + ' g</b> (6 a 8 minutos cada) e devolva tudo, com a cebola, à panela.</li>'
        : '<li>Junte <b>' + nf0.format(c.chicken) + ' g</b> de frango em uma camada só, sem lotar.</li>') +
      '<li>Deixe 1 minuto sem mexer para dourar e depois vire os cubos. Ao todo, de 6 a 8 minutos, até não restar rosa por fora.</li>' +
      '<li>Ponto: 74 °C no centro do maior cubo. Ele termina de cozinhar no molho.</li>' +
      '</ul><p class="tip">Por quê: panela quente, superfície seca e espaço dourar o frango (reação de Maillard). Panela lotada solta água e o frango cozinha em vez de dourar.</p>',
      timers: [{ id: 'frango', label: 'Selar o frango' + (L > 1 ? ' (por lote)' : ''), secs: 420 }] });
    s.push({ id: 'molhos', title: 'Mostarda e molhos', body: '<ul>' +
      '<li>Baixe para fogo <b>médio-baixo</b>. Junte <b>' + nf0.format(c.mustard) + ' g</b> de mostarda em pó e mexa por 30 segundos.</li>' +
      '<li>Acrescente <b>' + nf0.format(c.tomato) + ' g</b> de molho de tomate e <b>' + nf0.format(c.worc) + ' g</b> de molho inglês. Raspe o fundo da panela com a colher.</li>' +
      '</ul><p class="tip">Por quê: o que grudou no fundo ao dourar é sabor concentrado, e o molho o desprende.</p>' });
    s.push({ id: 'ferver', title: 'Ferver e reduzir', body: '<ul>' +
      '<li>Deixe ferver baixinho, em fogo <b>médio-baixo</b>, de <b>' + sm[0] + ' a ' + sm[1] + ' minutos</b>, mexendo de vez em quando.</li>' +
      '<li>Ponto: o molho cobre as costas da colher e deixa um risco limpo ao passar o dedo.</li>' +
      '<li>Se secar demais, junte <b>1 colher de sopa</b> (15 ml) de água por vez.</li>' +
      '</ul>', timers: [{ id: 'ferver', label: 'Molho em fervura baixa', secs: sm[0] * 60 }] });
    s.push({ id: 'ricota', title: 'Finalizar com o creme de ricota', body: '<ul>' +
      '<li>Desligue o fogo e espere 1 minuto.</li>' +
      '<li>Misture <b>' + nf0.format(c.ricotta) + ' g</b> de creme de ricota, aos poucos, até ficar uniforme. Depois disso não deixe mais ferver.</li>' +
      '<li>Prove e acerte o sal só agora.</li>' +
      '</ul><p class="tip">Por quê: creme de laticínio pode talhar em molho fervendo e ácido, como o de tomate. Fora do fogo e em temperatura ambiente, ele fica liso.</p>' });
    s.push({ id: 'servir', title: 'Servir e guardar', body: '<ul>' +
      '<li>Sirva logo, de preferência em até 30 minutos.</li>' +
      '<li>Sobras: esfrie em até 2 horas e guarde na geladeira (abaixo de 5 °C) por até 3 dias.</li>' +
      '<li>Reaqueça em fogo baixo, mexendo, com uma colher de água e sem ferver.</li>' +
      '</ul>' });
    return s;
  }

  function mixOf(c, no) {
    return { comps: [
      { g: c.chicken, moist: 74, n: CHICKEN_N },
      { g: c.onion, moist: 89, n: ONION_N },
      { g: c.oilG, moist: 0, n: OIL_N },
      { g: c.salt, moist: 0, n: SALT_N },
      { g: c.paprika, moist: 11, n: PAPRIKA_N },
      { g: c.mustard, moist: 5, n: MUSTARD_N },
      { g: c.tomato, moist: 90, n: no.tom === 'nosalt' ? Object.assign({}, TOMATO_N, { na: 15 }) : TOMATO_N },
      { g: c.worc, moist: 65, n: WORC_N },
      { g: c.ricotta, moist: 70, n: RICOTTA_N }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'estrogonofe',
    meta: { cat: 'Brasileiro', tipo: 'Frango', ativo: 25, pas: 10, main: ['Frango'], eq: 'Frigideira funda ou panela larga' },
    title: 'Estrogonofe de frango com creme de ricota',
    menuDesc: 'De 250 g a 2 kg de frango, com creme de ricota no lugar do creme de leite.',
    lede: 'Estrogonofe de frango com páprica defumada, mostarda em pó e molho inglês, finalizado com creme de ricota. Base: 500 g de peito de frango para 3 porções. Escolha a quantidade e as medidas se ajustam.',
    amount: {
      label: 'Quantidade de frango',
      min: 250, max: 2000, step: 250, def: 500, unit: 'g',
      ticks: ['250 g', '500 g', '1 kg', '1,5 kg', '2 kg'],
      presets: [{ label: 'Como fiz · 500 g', amount: 500 }, { label: '1 kg', amount: 1000 }]
    },
    options: [
      { id: 'salt', label: 'Sal', choices: [{ id: 'std', label: 'Normal' }, { id: 'low', label: 'Reduzido' }], def: 'std' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Peso pronto, estimado', v: c.cooked, p: c.cooked };
      c.lots = 1;
      c.tableNote = 'Medidas em gramas inteiras, para ' + c.portions + (c.portions === 1 ? ' porção' : ' porções') + ' de cerca de ' + PORTION_CHICKEN + ' g de frango cru.';
      const n = mixNutri(mixOf(c, st.nopts).comps, c.cooked), f = c.each / 100;
      c.tiles = [
        { k: 'Rende', v: c.portions + (c.portions === 1 ? ' porção' : ' porções'), s: 'cerca de ' + nf0.format(c.each) + ' g cada, pronto' },
        { k: 'Por porção', v: nf0.format(n.prot * f) + ' g de proteína', s: nf0.format(n.kcal * f) + ' kcal · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Você não pesou nada: as quantidades são estimativas a partir da descrição. Partiu-se de uma bandeja de 500 g de frango, e os demais ingredientes foram calculados em proporção (cebola 30%, molho de tomate 24%, creme de ricota 30% e molho inglês 3% do peso do frango). Troque pelas medidas reais quando puder pesar.',
      'O óleo não foi citado na descrição. Entraram 10 ml por 500 g de frango, só para o refogado da cebola; se você não usou óleo, pode zerar e usar uma colher de sopa de água. Sal: “Normal” usa 12 g por kg de frango; “Reduzido” usa 4 g.',
      'Rendimento: 165 g de frango cru por porção (500 g rendem 3 porções) é uma hipótese. Se a sua porção for maior, o número de porções cai, mas as quantidades da tabela não mudam.',
      'Sódio: com sal normal e molho de tomate comum, cada porção traz cerca de 1.200 mg, bem acima do seu limite de cerca de 400 mg. Com sal reduzido cai para cerca de 690 mg, e com sal reduzido e molho de tomate sem sal adicionado, para cerca de 520 mg. O resto vem do creme de ricota, do molho inglês e do próprio frango. Sem nenhum sal na panela e com o molho sem sal adicionado, ficaria em torno de 260 mg; nesse caso o sal vai à mesa, por porção.',
      'Creme de ricota: a composição é um valor típico, não o de uma marca. Se tiver o rótulo, troque pelos números reais, porque ele muda bastante o sódio e a gordura.',
      'Equivalências: 1 colher de chá de sal ≈ 6 g; 1 colher de chá de páprica ≈ 2,5 g; 1 colher de chá de mostarda em pó ≈ 2 g; 1 colher de sopa de molho inglês ≈ 15 g; 1 xícara de chá de molho de tomate ≈ 240 g.',
      'O valor de “Família de 5” ainda precisa da sua confirmação, por isso o cartão só tem o atalho “Como fiz · 500 g”.'
    ],
    verse: 'Pv 31.15 e 1Co 10.31: preparar o alimento da casa é serviço, e comer e beber é para a glória de Deus.',
    nutri: {
      eatLabel: 'Estrogonofe consumido',
      of: 'estrogonofe',
      intro: 'Informe as gramas de estrogonofe já pronto. A informação nutricional se calcula na hora.',
      defaultEat: 270,
      options: [
        { id: 'tom', label: 'Molho de tomate usado', choices: [{ id: 'salt', label: 'Comum (com sal)' }, { id: 'nosalt', label: 'Sem sal adicionado' }], def: 'salt' }
      ],
      hide: ['sugar', 'addsugar', 'cu', 'mn', 'b1', 'b2', 'b3', 'b6', 'fol'],
      chips(c) {
        const one = Math.round(c.each / 5) * 5;
        const chips = [{ label: '1 concha · 150 g', g: 150 }, { label: '1 porção da receita · ' + nf0.format(one) + ' g', g: one }];
        if (c.portions >= 2) chips.push({ label: '2 porções · ' + nf0.format(one * 2) + ' g', g: one * 2 });
        const all = Math.round(c.cooked / 5) * 5;
        if (all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c, no) { return mixOf(c, no); },
      fine: [
        'Peso pronto: soma dos ingredientes menos 15% (água do frango e da redução do molho). É uma hipótese. Se puder, pese a panela pronta e use as gramas reais; calorias e proteína da porção da receita não mudam.',
        'Frango (peito sem pele, cru), cebola, óleo, páprica e mostarda: valores típicos da USDA, arredondados. Não foram conferidos contra a tabela original nem contra a TACO; confira se precisar de precisão.',
        'Molho de tomate: molho enlatado com sal (USDA, cerca de 24 kcal e 427 mg de sódio por 100 g). Molhos comerciais brasileiros variam, e muitos levam açúcar e amido; confira o rótulo. A opção “sem sal adicionado” só troca o sódio para 15 mg por 100 g.',
        'Molho inglês: entra só em energia, carboidrato e sódio (cerca de 1.000 mg por 100 g; as marcas variam bastante).',
        'Creme de ricota: valor típico de produto comercial (cerca de 140 kcal e 250 mg de sódio por 100 g), não de uma marca. Troque pelo rótulo do que você usou.',
        'Óleo: perfil do óleo de soja (USDA). Se você usa óleo de palma ou de coco, as gorduras saturadas sobem bastante. A conta usa 0,92 g por ml.',
        'Não calculados por falta de dado confiável: açúcares (totais e adicionados), cobre, manganês, B1, B2, B3, B6 e folato. O frango é fonte importante de niacina e B6, então esses números ficariam subestimados se fossem mostrados como zero.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Sem desconto de perdas de vitaminas no cozimento.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: estrogonofe ===== */

  });

  /* Curry de frango: da casa (como o Julio faz, com ghee) e leve (programa de saúde). Base por 1 kg de peito cru. */
  const curryOf = leve => dishOf({
    id: leve ? 'curryleve' : 'currycasa', per: 1000,
    meta: { cat: 'Indiano', tipo: 'Frango', ativo: 25, pas: 40, main: ['Peito de frango'], eq: 'Kadai ou panela de pressão' },
    title: leve ? 'Murgh curry leve' : 'Murgh curry da casa',
    lede: leve ? 'O mesmo curry em camadas de masala, na versão do programa: 5 ml de óleo por porção, sem ghee, menos sal e mais tomate. Base por kg de peito: 250 g de cebola, 500 g de purê de tomate, as mesmas masalas.'
      : 'O curry da casa: ghee, cebola dourada, alho e gengibre, as masalas em camadas (o chicken masala junto com as especiarias soltas é de propósito) e purê de tomate. Fogo alto uns 20 minutos, depois baixo até engrossar.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'],
      presets: [{ label: '1 kg · como fiz', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'panela', label: 'Panela', choices: [{ id: 'kadai', label: 'Kadai' }, { id: 'pressao', label: 'Panela de pressão' }], def: 'kadai' },
      { id: 'pic', label: 'Picância', choices: [{ id: 'suave', label: 'Suave' }, { id: 'media', label: 'Média' }, { id: 'forte', label: 'Forte' }], def: 'media' }
    ],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    naLimit: 400, oilCheck: leve,
    ing: [
      { id: 'frango', name: 'Peito de frango (murgh)', label: 'Frango', sub: 'sem pele, em cubos de 3 cm', q: 1000, loss: 0.25, n: NUT.frango, key: false, h: () => '' },
      { id: 'cebola', name: 'Cebola (pyaz)', q: leve ? 250 : 200, loss: 0.5, n: NUT.cebola, sub: 'picada fino', h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      leve ? { id: 'oleo', name: 'Óleo (tel)', q: 23, n: NUT.oleo, oil: true, sub: '5 ml por porção', h: g => H.ml(g, OIL_DENS) }
        : { id: 'ghee', name: 'Ghee', q: 35, n: NUT.ghee, oil: true, h: g => H.csopa(g, 13) },
      { id: 'hing', name: 'Hing (assa-fétida)', q: 0.5, n: NUT.hing, h: () => 'uma pitada' },
      { id: 'alho', name: 'Alho (lahsun)', q: 70, n: NUT.alho, sub: 'amassado', h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'gengibre', name: 'Gengibre (adrak)', q: 20, n: NUT.gengibre, sub: 'ralado' },
      { id: 'chili', name: 'Pimenta verde (hari mirch)', q: (o) => ({ suave: 0, media: 5, forte: 10 })[o.pic], n: NUT.pimentaverde, h: g => H.un(g, 5, 'pimenta', 'pimentas') },
      { id: 'acafrao', name: 'Açafrão-da-terra, no refogado', q: 10, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'haldi', name: 'Haldi, com as masalas', q: 7, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'chickenmasala', name: 'Chicken masala', q: 7, n: NUT.chickenmasala, h: g => H.ccha(g, 2.5) },
      { id: 'dhania', name: 'Coentro em pó (dhania powder)', q: 7, n: NUT.dhania, h: g => H.ccha(g, 2) },
      { id: 'pimentapo', name: 'Pimenta em pó (lal mirch)', q: (o) => ({ suave: 1.5, media: 3.5, forte: 6 })[o.pic], n: NUT.pimentapo, h: g => H.ccha(g, 2.5) },
      { id: 'garam', name: 'Garam masala, no fim', q: 3, n: NUT.garammasala, h: g => H.ccha(g, 2) },
      { id: 'tomate', name: 'Purê de tomate (tamatar)', q: leve ? 500 : 400, loss: 0.3, n: NUT.tomatepure },
      { id: 'sal', name: 'Sal (namak)', q: leve ? 2 : 3.5, n: NUT.sal, moist: 0, key: true, offNote: 'sem sal: o sódio vem do frango e do chicken masala', h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água (pani)', q: 100, loss: 0.6, moist: 100, n: {}, sub: 'e mais um pouco se secar' }
    ],
    verdicts: c => {
      const v = [];
      if (c.q.ghee) v.push({ cls: 'warn', pill: 'Versão da casa', title: 'Tem ghee: fora das regras do programa', desc: 'Para os dias do programa, escolha a variação “Curry leve”.' });
      if (c.o.panela === 'kadai' && c.q.frango > 2000) v.push({ cls: 'warn', pill: 'Kadai cheia', title: 'Mais de 2 kg de frango', desc: 'Use uma panela larga ou faça em duas levas, para o frango não cozinhar empilhado.' });
      return v;
    },
    tiles: c => [
      { k: 'Rende', v: c.serv + (c.serv === 1 ? ' porção' : ' porções'), s: '≈ ' + nf0.format(c.portion) + ' g cada, ' + nf0.format(c.cooked) + ' g ao todo' },
      { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.protP) + ' g de proteína · ' + nf0.format(c.naP) + ' mg de sódio' }
    ],
    steps: c => {
      const q = c.q, g = c.g, gord = q.ghee ? 'o ghee (' + g('ghee') + ')' : 'o óleo (' + g('oleo') + ')';
      const s = [];
      s.push({ id: 'prep', title: 'Preparar', body: '<ul><li>Corte o frango em cubos de 3 cm e seque com papel-toalha.</li><li>Pique a cebola fino, amasse o alho e rale o gengibre.' + (q.chili ? ' Abra a pimenta verde ao meio.' : '') + '</li><li>Separe as masalas em dois potinhos: <b>açafrão</b> sozinho; <b>haldi, chicken masala, dhania e pimenta em pó</b> juntos. O garam masala fica para o fim.</li></ul>' });
      s.push({ id: 'cebola', title: 'Dourar a cebola', body: '<ul><li>Aqueça ' + gord + ' em fogo médio. Junte o hing e, em 10 segundos, a cebola.</li><li>Mexa até dourar bem, uns <b>10 minutos</b>.' + (q.oleo ? ' Com pouco óleo, pingue 1 colher de água quando grudar.' : '') + '</li></ul>', timers: [{ id: 'cebola', label: 'Cebola', secs: 600 }] });
      s.push({ id: 'aromat', title: 'Alho, gengibre e masalas', body: '<ul><li>Junte alho, gengibre' + (q.chili ? ' e pimenta verde' : '') + '. Mexa <b>2 minutos</b>, sem queimar.</li><li>Entre o açafrão, depois o potinho das masalas com 2 colheres de água. Mexa <b>1 minuto</b>.</li></ul>', timers: [{ id: 'aromat', label: 'Aromáticos', secs: 180 }] });
      s.push({ id: 'tomate', title: 'Tomate', body: '<ul><li>Junte o purê de tomate (' + g('tomate') + '). Cozinhe até a gordura soltar nas bordas, uns <b>5 minutos</b>.</li></ul>', timers: [{ id: 'tomate', label: 'Tomate', secs: 300 }] });
      if (c.o.panela === 'pressao') {
        s.push({ id: 'pressao', title: 'Frango na pressão', body: '<ul><li>Junte o frango, ' + (q.sal ? 'o sal (' + g('sal') + ') e ' : '') + 'a água (' + g('agua') + '). Mexa bem.</li><li>Tampe e conte <b>2 apitos</b> em fogo alto (uns 8 minutos). Desligue e deixe a pressão sair sozinha.</li><li>Abra e, se estiver ralo, ferva destampado até engrossar.</li></ul>', timers: [{ id: 'pressao', label: 'Pressão', secs: 480 }] });
      } else {
        s.push({ id: 'alto', title: 'Fogo alto', body: '<ul><li>Junte o frango, ' + (q.sal ? 'o sal (' + g('sal') + ') e ' : '') + 'a água (' + g('agua') + ').</li><li>Fogo alto por uns <b>20 minutos</b>, mexendo de vez em quando. Se secar, mais um pouco de água.</li></ul>', timers: [{ id: 'alto', label: 'Fogo alto', secs: 1200 }] });
        s.push({ id: 'baixo', title: 'Fogo baixo até engrossar', body: '<ul><li>Abaixe o fogo e deixe reduzir até o molho ficar grosso, <b>10 a 15 minutos</b>.</li></ul>', timers: [{ id: 'baixo', label: 'Fogo baixo', secs: 720 }] });
      }
      s.push({ id: 'fim', title: 'Finalizar', body: '<ul><li>Polvilhe o garam masala (' + g('garam') + '), mexa e desligue.</li><li>Prove o sal só agora. Sirva com arroz ou roti.</li></ul>' });
      return s;
    },
    eatLabel: 'Curry consumido', of: 'curry pronto', defaultEat: 330,
    fine: ['Peito de frango perde cerca de 25% de água no cozimento; o molho reduz. Chicken masala: estimativa de rótulo indiano (sal na mistura), confira o seu.']
  });
  const CURRY_CASA = curryOf(false), CURRY_LEVE = curryOf(true);

  splitFamily({
    id: 'frango', family: 'Frango',
    meta: { cat: 'Carnes e frango', tipo: 'Frango', ativo: 25, pas: 40, main: ['Peito de frango'], eq: 'Frigideira, kadai ou pressão' },
    menuDesc: 'Grelhado com salga a seco, curry da casa e leve, xadrez e estrogonofe: uma receita, cinco jeitos.',
    lede: 'Peito de frango em cinco jeitos. Escolha a variação: quantidades, passos e informação nutricional mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'grelhado', label: 'Frango grelhado', short: 'Grelhado', desc: 'Salga a seco, azeite, cebola e alho em pó.', r: FR_GRELHADO },
      { id: 'currycasa', label: 'Murgh curry da casa', short: 'Curry da casa', desc: 'Com ghee e masalas em camadas, como você faz.', r: CURRY_CASA },
      { id: 'curryleve', label: 'Murgh curry leve', short: 'Curry leve', desc: '5 ml de óleo por porção, menos sal.', r: CURRY_LEVE },
      { id: 'xadrez', label: 'Frango xadrez', short: 'Xadrez', desc: 'Na kadai, pimentões e amendoim, sem sal adicionado.', r: FR_XADREZ },
      { id: 'estrogonofe', label: 'Estrogonofe de frango', short: 'Estrogonofe', desc: 'Com creme de ricota no lugar do creme de leite.', r: FR_ESTROGONOFE }
    ]
  }, [
 {
  "id": "frango",
  "family": "Frango grelhado",
  "v": [
   "grelhado"
  ],
  "base": [
   "Peito de frango",
   "Sal",
   "Um pouco de gordura (azeite)"
  ]
 },
 {
  "id": "murghcurry",
  "family": "Murgh curry (frango ao curry)",
  "v": [
   "currycasa",
   "curryleve"
  ],
  "base": [
   "Frango",
   "Cebola",
   "Alho e gengibre",
   "Tomate",
   "Masalas (haldi, coentro, pimenta, garam masala)"
  ],
  "vlede": "Mesmo curry: a da casa leva ghee e mais gordura; a leve fica em 5 ml de óleo por porção."
 },
 {
  "id": "frangoxadrez",
  "family": "Frango xadrez",
  "v": [
   "xadrez"
  ],
  "base": [
   "Frango em cubos",
   "Pimentões",
   "Cebola",
   "Amendoim",
   "Shoyu",
   "Amido de milho"
  ]
 },
 {
  "id": "estrogonofe",
  "family": "Estrogonofe de frango",
  "v": [
   "estrogonofe"
  ],
  "base": [
   "Frango em tiras",
   "Cebola",
   "Molho de tomate",
   "Creme (aqui, creme de ricota)"
  ]
 }
]);

})();
