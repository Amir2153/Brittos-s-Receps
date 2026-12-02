/* ===== RECEITA: frango — Peito de frango (ou sassami) grelhado na frigideira ===== */
(function () {
  const POWDER = 0.003;    /* cebola em pó e alho em pó: 0,3% do peso do frango cada (0,75 g por 250 g) */
  const OIL = 0.028;       /* azeite: 2,8% do peso do frango (7 g por 250 g) */
  const SALT = { p10: 0.010, p07: 0.007, p05: 0.005 };
  const COOK_LOSS = 0.25;  /* perda de água do frango na frigideira (hipótese) */
  const PAN_CAP = 500;     /* g de frango cru por leva numa frigideira de 28 cm */
  const OIL_DENS = 0.92;   /* g por ml */

  /* Composição por 100 g de ingrediente cru. Todos USDA FoodData Central (ver nutri.fine). */
  const CHICKEN_N = { kcal: 120, carb: 0, sugar: 0, prot: 22.5, fat: 2.62, sat: 0.563, mono: 0.689, poly: 0.424, trans: 0.01, chol: 73, fiber: 0,
    na: 45, ca: 5, fe: 0.37, mg: 28, p: 213, k: 334, zn: 0.68, cu: 0.037, mn: 0.011, b1: 0.094, b2: 0.177, b3: 9.6, b6: 0.811, fol: 4 };
  const ONIONP_N = { kcal: 341, carb: 79.1, sugar: 6.63, prot: 10.4, fat: 1.04, sat: 0.22, mono: 0.18, poly: 0.32, trans: 0, chol: 0, fiber: 15.2,
    na: 73, ca: 384, fe: 3.9, mg: 122, p: 340, k: 985, zn: 2.3, cu: 0.11, mn: 0.88, b1: 0.457, b2: 0.08, b3: 0.321, b6: 1.3, fol: 164 };
  const GARLICP_N = { kcal: 331, carb: 72.7, sugar: 2.43, prot: 16.6, fat: 0.73, sat: 0.25, mono: 0.12, poly: 0.18, trans: 0, chol: 0, fiber: 9,
    na: 60, ca: 79, fe: 5.65, mg: 77, p: 414, k: 1193, zn: 2.99, cu: 0.53, mn: 0.98, b1: 0.435, b2: 0.141, b3: 0.796, b6: 1.65, fol: 47 };
  const OLIVE_N = { kcal: 884, fat: 100, sat: 13.8, mono: 73.0, poly: 10.5, trans: 0, chol: 0 };
  const SALT_N = { na: 39340 };

  function calc(st) {
    const o = st.opts, raw = st.amount;
    const salt = raw * SALT[o.salt];
    const onion = raw * POWDER, garlic = raw * POWDER;
    const oil = raw * OIL;
    const batches = Math.ceil(raw / PAN_CAP);
    const perBatch = raw / batches;
    const cooked = raw * (1 - COOK_LOSS) + oil + salt + onion + garlic;
    const tender = o.cut === 'tender';
    const side = tender ? [2, 3] : [3, 4];
    return { raw, salt, onion, garlic, oil, batches, perBatch, cooked, tender, side, pan: o.pan, saltKey: o.salt };
  }

  function rows(c) {
    const pct = { p10: '1%', p07: '0,7%', p05: '0,5%' }[c.saltKey];
    return [
      { name: c.tender ? 'Sassami (filezinho de peito)' : 'Peito de frango sem pele', sub: 'murgh · cru, já drenado', vs: nf0.format(c.raw) + ' g' },
      { name: 'Sal (namak)', sub: pct + ' do peso do frango', vs: gfmt(c.salt) + ' g' },
      { name: 'Cebola em pó (pyaaz powder)', sub: 'onion powder', vs: gfmt(c.onion) + ' g' },
      { name: 'Alho em pó (lehsun powder)', sub: 'garlic powder', vs: gfmt(c.garlic) + ' g' },
      { name: 'Azeite (jaitoon ka tel)', sub: 'no frango, não na frigideira', vs: gfmt(c.oil) + ' g', h: '≈ ' + nf0.format(c.oil / OIL_DENS) + ' ml' }
    ];
  }

  function verdict(c) {
    const min = c.batches * (c.side[1] * 2 + 1) + 3;
    if (c.batches === 1) {
      return { cls: 'good', pill: 'Tranquilo', title: 'Cabe numa leva só',
        desc: 'Até 500 g de frango cabem com folga numa frigideira de 28 cm, com espaço entre os pedaços. Fogão: cerca de ' + min + ' minutos. Tamanho da frigideira: referência geral.' };
    }
    return { cls: c.batches >= 3 ? 'crit' : 'warn', pill: 'Em levas',
      title: 'Grelhe em ' + c.batches + ' levas de cerca de ' + nf0.format(c.perBatch) + ' g',
      desc: 'Tudo de uma vez esfria a frigideira e o frango cozinha na própria água. Entre as levas, limpe a frigideira com papel e reaqueça 1 minuto. Fogão: cerca de ' + min + ' minutos no total. ' +
        (c.batches >= 3 ? 'Com duas frigideiras ao mesmo tempo o tempo cai pela metade. ' : '') + 'Tamanho da frigideira: referência geral.' };
  }

  function steps(c) {
    const t = c.tender, s = [];
    const heat = {
      non: { pre: 'fogo <b>médio-alto</b> por <b>2 minutos</b>. Não aqueça a antiaderente vazia em fogo alto: o revestimento estraga.', preS: 120,
        sear: 'médio-alto', fin: 'médio', stick: 'Na antiaderente o frango quase não gruda; ainda assim, espere a crosta formar antes de virar.' },
      inox: { pre: 'fogo <b>médio-alto</b> por <b>3 minutos</b>. Teste: uma gota de água deve formar uma bolinha que dança e não evapora na hora.', preS: 180,
        sear: 'médio-alto', fin: 'médio', stick: 'No inox o frango gruda no começo e <b>solta sozinho</b> quando a crosta forma. Se puxar e resistir, espere mais 30 segundos.' },
      iron: { pre: 'fogo <b>médio</b> por <b>4 a 5 minutos</b>. O ferro demora a esquentar, mas guarda muito calor; fogo alto queima o alho em pó.', preS: 270,
        sear: 'médio-alto', fin: 'médio-baixo', stick: 'No ferro bem curado o frango solta sozinho quando dourar. O ferro continua quente: baixe o fogo antes de virar.' }
    }[c.pan];
    const batchNote = c.batches > 1 ? '<p class="lotnote">Etapas 6 e 7: repita para cada uma das ' + c.batches + ' levas, com cerca de ' + nf0.format(c.perBatch) + ' g cada.</p>' : '';

    s.push({ id: 'drena', title: 'Drenar', body: '<ul>' +
      '<li>Se o frango estava congelado, descongele na geladeira (não na pia).</li>' +
      '<li>Deixe os <b>' + nf0.format(c.raw) + ' g</b> escorrerem numa peneira por <b>10 minutos</b>.</li>' +
      '</ul><p class="tip">Frango de bandeja costuma vir com bastante água retida. Ela é a principal causa de o frango cozinhar em vez de grelhar.</p>',
      timers: [{ id: 'drena', label: 'Escorrer', secs: 600 }] });

    s.push({ id: 'corta', title: t ? 'Preparar o sassami' : 'Uniformizar a espessura', body: '<ul>' +
      (t ? '<li>Puxe e retire o nervinho branco de cada filezinho, segurando a ponta com papel-toalha.</li>' +
           '<li>O sassami já tem espessura boa (cerca de 1,5 cm); não precisa bater.</li>'
         : '<li>Abra cada peito em borboleta ou corte em 2 bifes na horizontal.</li>' +
           '<li>Cubra com filme e bata de leve com o fundo de uma panela até ficar com <b>1,5 a 2 cm</b> por igual.</li>') +
      '</ul><p class="tip">Por quê: espessura igual cozinha rápido e por igual, sem dar tempo de a carne soltar água.</p>' });

    s.push({ id: 'seca', title: 'Secar muito bem', body: '<ul>' +
      '<li>Seque cada pedaço com papel-toalha, pressionando dos dois lados.</li>' +
      '</ul><p class="tip">Este é o passo mais importante: superfície molhada cozinha no vapor e não doura.</p>' });

    s.push({ id: 'sal', title: 'Salgar e descansar', body: '<ul>' +
      '<li>Pese <b>' + gfmt(c.salt) + ' g</b> de sal e espalhe dos dois lados.</li>' +
      '<li>Deixe numa grade ou prato, <b>descoberto, na geladeira</b>, por no mínimo <b>30 minutos</b> (pode ser a noite toda).</li>' +
      '<li>Antes de grelhar, seque de novo com papel se estiver úmido.</li>' +
      '</ul><p class="tip">Por quê: o sal puxa água, dissolve-se nela e volta para dentro da carne; a geladeira sem tampa seca a superfície.</p>',
      timers: [{ id: 'sal', label: 'Descanso com sal', secs: 1800 }] });

    s.push({ id: 'tempera', title: 'Temperar', body: '<ul>' +
      '<li>Esfregue <b>' + gfmt(c.oil) + ' g</b> de azeite <b>no frango</b>, não na frigideira.</li>' +
      '<li>Polvilhe <b>' + gfmt(c.onion) + ' g</b> de cebola em pó e <b>' + gfmt(c.garlic) + ' g</b> de alho em pó dos dois lados.</li>' +
      '</ul><p class="tip">O óleo na carne cobre só onde ela toca a frigideira; óleo na frigideira esquenta demais e espirra.</p>' });

    s.push({ id: 'aquece', title: 'Aquecer a frigideira', body: '<ul>' +
      '<li>Frigideira vazia, ' + heat.pre + '</li>' +
      '</ul>', timers: [{ id: 'aquece', label: 'Pré-aquecimento', secs: heat.preS }] });

    s.push({ id: 'sela', title: 'Selar o primeiro lado', body: batchNote + '<ul>' +
      '<li>Coloque os pedaços com <b>2 a 3 cm de espaço</b> entre eles. Deve chiar alto na hora.</li>' +
      '<li>Fogo <b>' + heat.sear + '</b>. <b>Não mexa</b> por <b>' + c.side[0] + ' a ' + c.side[1] + ' minutos</b>, até a borda de baixo ficar dourada e a carne ficar branca até um terço da altura.</li>' +
      '<li>' + heat.stick + '</li>' +
      '<li>Se o alho em pó começar a escurecer demais, baixe para médio.</li>' +
      '</ul><p class="tip">Se o chiado sumir e aparecer líquido na frigideira, o fogo está baixo ou há pedaços demais. Aumente o fogo e tire alguns pedaços.</p>',
      timers: [{ id: 'lado1', label: 'Primeiro lado', secs: c.side[0] * 60 + 30 }] });

    s.push({ id: 'vira', title: 'Virar e terminar', body: '<ul>' +
      '<li>Vire <b>uma única vez</b> e cozinhe mais <b>' + c.side[0] + ' a ' + c.side[1] + ' minutos</b> em fogo <b>' + heat.fin + '</b>.</li>' +
      '<li>Ponto: <b>70 a 74 °C</b> no centro da parte mais grossa. Sem termômetro: corte a parte mais grossa; a carne deve estar branca e o suco, claro.</li>' +
      (c.batches > 1 ? '<li>Entre as levas, passe papel-toalha na frigideira (com pinça) para tirar o tempero queimado e reaqueça <b>1 minuto</b>.</li>' : '') +
      '</ul><p class="tip">Não aperte com a espátula: isso espreme o suco e o frango fica seco.</p>',
      timers: [{ id: 'lado2', label: 'Segundo lado', secs: c.side[0] * 60 + 30 }] });

    s.push({ id: 'descansa', title: 'Descansar', body: '<ul>' +
      '<li>Tire da frigideira e deixe numa tábua ou prato por <b>5 minutos</b> antes de cortar.</li>' +
      '<li>Sobras: esfrie em até 2 horas e guarde na geladeira por até 3 dias.</li>' +
      '</ul><p class="tip">No descanso os sucos se redistribuem e não escorrem no prato.</p>',
      timers: [{ id: 'descansa', label: 'Descanso', secs: 300 }] });
    return s;
  }

  function mixOf(c) {
    return { comps: [
      { g: c.raw, moist: 74, n: CHICKEN_N },
      { g: c.salt, moist: 0, n: SALT_N },
      { g: c.onion, moist: 5, n: ONIONP_N },
      { g: c.garlic, moist: 6, n: GARLICP_N },
      { g: c.oil, moist: 0, n: OLIVE_N }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'frango',
    meta: { cat: 'Brasileiro', tipo: 'Carnes', ativo: 20, pas: 45, main: ['Peito de frango'], eq: 'Frigideira' },
    title: 'Peito de frango grelhado na frigideira',
    menuDesc: 'De 250 g a 2 kg, peito ou sassami, dourado e sem soltar água.',
    lede: 'Frango bem seco, salgado com antecedência e temperado com cebola e alho em pó e azeite. Dourado por fora, suculento por dentro. Escolha a quantidade e as medidas se ajustam.',
    amount: {
      label: 'Quantidade de frango cru',
      min: 250, max: 2000, step: 250, def: 500, unit: 'g',
      ticks: ['250 g', '500 g', '1 kg', '1,5 kg', '2 kg'],
      presets: [{ label: '500 g', amount: 500 }, { label: '1 kg', amount: 1000 }, { label: '2 kg', amount: 2000 }]
    },
    options: [
      { id: 'cut', label: 'Corte', choices: [{ id: 'breast', label: 'Peito em bifes' }, { id: 'tender', label: 'Sassami' }], def: 'breast' },
      { id: 'pan', label: 'Frigideira', choices: [{ id: 'non', label: 'Antiaderente' }, { id: 'inox', label: 'Inox' }, { id: 'iron', label: 'Ferro' }], def: 'non' },
      { id: 'salt', label: 'Sal', choices: [{ id: 'p10', label: 'Normal · 1%' }, { id: 'p07', label: 'Leve · 0,7%' }, { id: 'p05', label: 'Reduzido · 0,5%' }], def: 'p10' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Frango pronto (estimado)', v: c.cooked, p: c.cooked };
      c.lots = 1;
      c.tableNote = 'Tudo em gramas. Para os pós e o sal, use balança de precisão (0,1 g).';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = 1.5;
      c.tiles = [
        { k: 'Rende pronto', v: nf0.format(c.cooked) + ' g', s: 'de ' + nf0.format(c.raw) + ' g cru · perda estimada de 25%' },
        { k: 'Em 150 g pronto', v: nf0.format(n.kcal * f) + ' kcal', s: nf0.format(n.prot * f) + ' g de proteína · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Proporções da receita: para cada 250 g de frango cru, 2,5 g de sal (1%), 0,75 g de cebola em pó, 0,75 g de alho em pó e 7 g de azeite.',
      'Frango que solta água: superfície úmida, frigideira fria, pedaços demais de uma vez ou mexer cedo demais. Qualquer um desses baixa a temperatura e a carne cozinha no próprio caldo.',
      'Sódio: com sal a 1%, 150 g de frango pronto trazem cerca de 830 mg. O sal reduzido (0,5%) baixa para cerca de 460 mg. Escolha pelo botão “Sal”.',
      'As levas de 500 g supõem frigideira de 28 cm. Em frigideira menor, faça levas menores.'
    ],
    verse: 'Pv 31.15 e 1Co 10.31: preparar o alimento da casa é serviço, e comer e beber pode ser feito para a glória de Deus.',
    nutri: {
      eatLabel: 'Frango consumido',
      of: 'frango pronto',
      intro: 'Informe as gramas de frango já grelhado. A informação nutricional se calcula na hora.',
      defaultEat: 150,
      options: [],
      hide: ['sugar', 'addsugar'],
      chips(c) {
        const all = Math.round(c.cooked / 5) * 5;
        const chips = [{ label: '100 g', g: 100 }, { label: '150 g', g: 150 }, { label: '200 g', g: 200 }];
        if (all <= 2000) chips.push({ label: 'Tudo · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: frango cru menos 25% de água perdida na frigideira (hipótese típica para peito grelhado até 74 °C), mais o sal, os pós e o azeite. Se puder, pese o frango pronto: o total de calorias e proteína do lote não muda, só o valor por grama.',
        'Peito de frango sem pele, cru: USDA FoodData Central (também usado para o sassami, que é parte do peito). Cebola em pó, alho em pó e azeite de oliva: USDA. Sal: 39,3 g de sódio por 100 g.',
        'Conta todo o azeite e todo o sal como absorvidos; parte fica na frigideira, então o valor real pode ser um pouco menor.',
        'Sem desconto de perdas de vitaminas no cozimento. Açúcares não exibidos (praticamente zero). %VDR: IN 75/2020 da Anvisa, dieta de 2.000 kcal. Vitaminas A, C, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: frango ===== */
