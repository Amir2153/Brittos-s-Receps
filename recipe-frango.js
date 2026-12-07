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
