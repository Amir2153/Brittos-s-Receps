/* ===== RECEITA: arroz — Arroz branco brasileiro com alho ===== */
(function () {
  const OIL = 15, GARLIC = 12;            /* g por 250 g de arroz cru */
  const SALT = { std: 4, low: 3 };        /* g de sal por 250 g de arroz cru */
  const LOT_MAX = 1000;                   /* acima disso, divide em panelas de no máximo 1 kg de arroz cru */
  const PORTION = 175;                    /* g de arroz pronto por prato (hipótese) */
  /* water: g de água por 1 g de arroz cru. yield: g de arroz pronto por 1 g de arroz cru (hipótese, ver fine). */
  const RICE = {
    agulhinha: { label: 'Agulhinha (tipo 1)', water: 2.4, yield: 2.85, n: { kcal: 358, carb: 78.8, prot: 7.2, fat: 0.3 , sat: 0.08, mono: 0.09, poly: 0.08, fiber: 1.6 } },
    jasmim:    { label: 'Jasmim (beras wangi)', water: 1.8, yield: 2.6, n: { kcal: 365, carb: 80.0, prot: 7.1, fat: 0.66, sat: 0.18, mono: 0.21, poly: 0.18, fiber: 1.3 } },
    basmati:   { label: 'Basmati', water: 2.0, yield: 2.7, n: { kcal: 351, carb: 78.5, prot: 8.1, fat: 0.5, sat: 0.14, mono: 0.16, poly: 0.14, fiber: 1.1 } }
  };
  /* Minerais e vitaminas do arroz: arroz branco de grão longo cru, sem enriquecimento (USDA). */
  const RICE_MICRO = { trans: 0, chol: 0, na: 5, ca: 28, fe: 0.8, mg: 25, p: 115, k: 115, zn: 1.09, cu: 0.11, mn: 1.09,
    b1: 0.07, b2: 0.049, b3: 1.6, b6: 0.164, fol: 8 };
  const GARLIC_N = { kcal: 149, carb: 33.06, prot: 6.36, fat: 0.5, sat: 0.09, mono: 0.01, poly: 0.25, trans: 0, chol: 0, fiber: 2.1,
    na: 17, ca: 181, fe: 1.7, mg: 25, p: 153, k: 401, zn: 1.16, cu: 0.299, mn: 1.672, b1: 0.2, b2: 0.11, b3: 0.7, b6: 1.235, fol: 3 };
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74, trans: 0, chol: 0 };
  const SALT_N = { na: 39340 };

  const g0 = v => nf0.format(Math.round(v)) + ' g';

  function calc(st) {
    const o = st.opts, R = RICE[o.rice], u = st.amount / 250;
    const rice = st.amount;
    const oil = Math.round(OIL * u), garlic = Math.round(GARLIC * u), salt = Math.round(SALT[o.salt] * u);
    const water = Math.round(rice * R.water / 10) * 10;
    const cooked = rice * R.yield;
    const lots = rice > LOT_MAX ? Math.ceil(rice / LOT_MAX) : 1;
    const per = { rice: rice / lots, oil: oil / lots, garlic: garlic / lots, salt: salt / lots, water: water / lots };
    const plates = Math.max(1, Math.round(cooked / PORTION));
    const potL = Math.ceil(per.rice * 3.6 * 1.5 / 1000);
    const lotU = per.rice / 250;
    const seal = Math.round(3 + (lotU - 1) * 0.67);          /* min de selagem: 3 min em 250 g, até 5 em 1 kg */
    const boil = Math.round(8 + (lotU - 1) * 2);              /* min até a água baixar ao nível do arroz */
    return { o, R, rice, oil, garlic, salt, water, cooked, lots, per, plates, potL, seal, boil };
  }

  function rows(c) {
    const multi = c.lots > 1;
    const b = multi ? c.per : c;
    const row = (name, sub, k, h) => ({ name, sub, vs: g0(c[k]), ps: g0(c.per[k]), h: h || '' });
    return [
      row('Arroz (chawal) · ' + c.R.label, 'cru, lavado e bem escorrido', 'rice', '≈ ' + spoon(b.rice / 185, 'xícara', 'xícaras')),
      row('Óleo vegetal (tel)', '', 'oil', '≈ ' + spoon(b.oil / 13.5, 'colher de sopa', 'colheres de sopa')),
      row('Alho (lahsun)', 'picado ou amassado', 'garlic', '≈ ' + nf0.format(Math.max(1, Math.round(b.garlic / 4))) + (Math.round(b.garlic / 4) > 1 ? ' dentes' : ' dente')),
      row('Sal (namak)', '', 'salt', '≈ ' + spoon(b.salt / 6, 'colher de chá', 'colheres de chá')),
      row('Água fervente (pani)', '1 g = 1 ml', 'water', '')
    ];
  }

  function verdict(c) {
    if (c.lots === 1) {
      return { cls: 'good', pill: 'Tranquilo', title: 'Panela de pelo menos ' + c.potL + ' L, com tampa',
        desc: 'O arroz quase triplica de volume. Panela larga cozinha por igual; funda e estreita deixa o fundo grudado e o topo cru.' };
    }
    return { cls: 'warn', pill: 'Divida', title: 'Faça ' + c.lots + ' panelas de ' + g0(c.per.rice) + ' de arroz',
      desc: 'Mais de 1 kg de arroz numa panela só cozinha desigual: o fundo queima antes de o topo secar. Use a coluna “Por lote” em cada panela (de pelo menos ' + c.potL + ' L).' };
  }

  function fire(o) {
    return { anti: 'médio-baixo', inox: 'médio', ferro: 'médio' }[o.pan];
  }

  function steps(c) {
    const p = c.per, o = c.o, L = c.lots;
    const lotNote = L > 1 ? '<p class="lotnote">Das etapas 3 a 6, faça em ' + L + ' panelas ao mesmo tempo, com os valores “Por lote”.</p>' : '';
    const panTip = {
      anti: 'Antiaderente: fogo médio-baixo para o alho e o arroz; ela esquenta rápido e o alho queima sem aviso.',
      inox: 'Inox: deixe a panela aquecer 1 minuto antes do óleo, para o arroz não grudar ao selar. Mexa sempre.',
      ferro: 'Ferro: segura muito calor. Aqueça em fogo médio 2 minutos antes do óleo e, se o alho dourar rápido, baixe para médio-baixo.'
    }[o.pan];
    const s = [];
    s.push({ id: 'lavar', title: 'Lavar e escorrer', body: '<ul>' +
      '<li>Lave <b>' + g0(c.rice) + '</b> de arroz em água corrente, esfregando com a mão, até a água sair quase clara (3 a 4 trocas).</li>' +
      '<li>Escorra numa peneira por <b>5 minutos</b>. Arroz pingando não frita: cozinha no vapor e gruda.</li>' +
      '</ul><p class="tip">Por quê: lavar tira o amido solto da superfície, que é o que deixa o arroz empapado.</p>',
      timers: [{ id: 'escorrer', label: 'Escorrer o arroz', secs: 300 }] });
    s.push({ id: 'agua', title: 'Ferver a água', body: '<ul>' +
      '<li>Ponha <b>' + g0(c.water) + '</b> de água para ferver na chaleira ou numa panela à parte.</li>' +
      '<li>A água precisa estar fervendo quando o arroz terminar de selar.</li>' +
      '</ul><p class="tip">Por quê: água fria derruba a temperatura e o grão de fora cozinha antes do de dentro.</p>' });
    s.push({ id: 'alho', title: 'Refogar o alho e o sal', body: lotNote + '<ul>' +
      '<li>Panela com tampa, fogo <b>' + fire(o) + '</b>. Aqueça <b>' + g0(p.oil) + '</b> de óleo por 30 segundos.</li>' +
      '<li>Junte <b>' + g0(p.garlic) + '</b> de alho e <b>' + g0(p.salt) + '</b> de sal. Mexa até o alho perfumar e começar a dourar nas bordas, cerca de <b>1 minuto</b>.</li>' +
      '<li>Não deixe ficar marrom: alho queimado amarga a panela toda.</li>' +
      '</ul><p class="tip">' + panTip + '</p>',
      timers: [{ id: 'alho', label: 'Alho no óleo', secs: 60 }] });
    s.push({ id: 'selar', title: 'Fritar o arroz até selar', body: '<ul>' +
      '<li>Junte <b>' + g0(p.rice) + '</b> de arroz escorrido. Mantenha o fogo <b>' + fire(o) + '</b>.</li>' +
      '<li>Mexa sem parar, raspando o fundo, por cerca de <b>' + c.seal + ' minutos</b>.</li>' +
      '<li>Ponto: o grão perde a transparência, fica <b>branco opaco</b> por inteiro, solto e levemente fritinho, e faz um chiado seco. Não deve dourar.</li>' +
      '</ul><p class="tip">Por quê: o óleo quente sela a casca do grão; ele absorve a água por igual e não se desmancha, o que dá o arroz soltinho.</p>',
      timers: [{ id: 'selar', label: 'Selar o arroz', secs: c.seal * 60 }] });
    s.push({ id: 'cozinhar', title: 'Água fervente e cozimento', body: '<ul>' +
      '<li>Despeje <b>' + g0(p.water) + '</b> de água fervente (cuidado com o vapor). Mexa uma vez e prove a água: deve estar levemente salgada.</li>' +
      '<li>Fogo <b>alto</b> até voltar a ferver. Baixe para <b>médio</b> e deixe a panela <b>semitampada</b>, sem mexer.</li>' +
      '<li>Cozinhe cerca de <b>' + c.boil + ' minutos</b>, até a água baixar ao nível do arroz e aparecerem furinhos na superfície.</li>' +
      '</ul>',
      timers: [{ id: 'cozinhar', label: 'Até a água baixar', secs: c.boil * 60 }] });
    s.push({ id: 'abafar', title: 'Abafar', body: '<ul>' +
      '<li>Fogo <b>baixo</b> (o menor da boca), panela <b>tampada</b>, por <b>10 minutos</b>, até secar por completo. Não abra a tampa.</li>' +
      '<li>Desligue e deixe tampado mais <b>5 minutos</b>.</li>' +
      '<li>Solte com um garfo, de baixo para cima, e sirva.</li>' +
      '</ul><p class="tip">' + (o.pan === 'ferro' ? 'Na panela de ferro, desligue 2 a 3 minutos antes: o calor guardado termina o serviço.' : 'Se o fundo ainda estiver úmido, dê mais 2 minutos tampado.') + '</p>',
      timers: [{ id: 'abafar', label: 'Abafar em fogo baixo', secs: 600 }, { id: 'descanso', label: 'Descanso fora do fogo', secs: 300 }] });
    return s;
  }

  function mixOf(c, no) {
    const rn = Object.assign({}, RICE_MICRO, c.R.n);
    return { comps: [
      { g: c.rice, moist: 12, n: rn },
      { g: c.oil, moist: 0, n: OIL_N },
      { g: c.garlic, moist: 59, n: GARLIC_N },
      { g: c.salt, moist: 0, n: SALT_N },
      { g: c.water, moist: 100 }
    ], cookedG: c.cooked };
  }

  RECIPES.push({
    id: 'arroz',
    meta: { cat: 'Brasileiro', tipo: 'Arroz e grãos', ativo: 12, pas: 30, main: ['Arroz'], eq: 'Panela com tampa' },
    title: 'Arroz branco brasileiro com alho',
    menuDesc: 'De 250 g a 2 kg de arroz cru, de 250 em 250 g.',
    lede: 'O arroz do dia a dia: alho refogado, grão selado no óleo até ficar branco opaco, água fervente e abafar. Base por 250 g de arroz cru: 15 g de óleo, 12 g de alho e 4 g de sal.',
    amount: {
      label: 'Arroz cru',
      min: 250, max: 2000, step: 250, def: 500, unit: 'g',
      ticks: ['250 g', '750 g', '1,25 kg', '2 kg']
    },
    options: [
      { id: 'rice', label: 'Tipo de arroz', choices: [{ id: 'agulhinha', label: 'Agulhinha' }, { id: 'jasmim', label: 'Jasmim' }, { id: 'basmati', label: 'Basmati' }], def: 'agulhinha' },
      { id: 'salt', label: 'Sal por 250 g de arroz', choices: [{ id: 'std', label: '4 g' }, { id: 'low', label: '3 g' }], def: 'std' },
      { id: 'pan', label: 'Panela', choices: [{ id: 'anti', label: 'Antiaderente' }, { id: 'inox', label: 'Inox ou alumínio' }, { id: 'ferro', label: 'Ferro' }], def: 'inox' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Arroz pronto, estimado', v: c.cooked, p: c.cooked / c.lots };
      c.tableNote = (c.lots > 1 ? 'Total para tudo; use “Por lote” em cada panela. ' : '') +
        'Água: ' + nf1.format(c.R.water) + ' g por 1 g de arroz ' + c.R.label.split(' ')[0].toLowerCase() + '.';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = PORTION / 100;
      c.tiles = [
        { k: 'Pronto, estimado', v: g0(c.cooked), s: '≈ ' + c.plates + (c.plates === 1 ? ' prato' : ' pratos') + ' de ' + PORTION + ' g' },
        { k: 'Por prato de ' + PORTION + ' g', v: nf0.format(n.kcal * f) + ' kcal', s: nf0.format(n.na * f) + ' mg de sódio · ' + nf1.format(c.oil / c.plates) + ' g de óleo' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Proporção de água por peso: agulhinha 2,4; jasmim 1,8 (grão mais macio, pede menos); basmati 2,0. Arroz de saco novo pode pedir um pouco menos; arroz velho e seco, um pouco mais. Se ficar duro, pingue 50 g de água fervente e abafe mais 5 minutos.',
      'Selar o arroz em 15 g de óleo por 250 g não é fritura de imersão: dá cerca de 4 g de óleo por prato, dentro do limite de 5 ml por porção.',
      'Sal: com 4 g por 250 g de arroz, um prato de 175 g fica perto de 400 mg de sódio; com 3 g, perto de 300 mg. Se o arroz for acompanhar feijão ou carne já salgados, prefira 3 g.',
      'Panelas acima de 1 kg de arroz cru são divididas em lotes: em fogão doméstico o fundo queima antes de o topo secar.',
      'Valor de “Família de 5” ainda não definido: quantos gramas de arroz cru a família usa numa refeição?'
    ],
    verse: 'Pv 31.15: preparar o alimento da casa é serviço. 1Co 10.31: comer e beber para a glória de Deus, também no arroz de todo dia.',
    nutri: {
      eatLabel: 'Arroz consumido',
      of: 'arroz',
      intro: 'Informe as gramas de arroz já pronto. A informação nutricional se calcula na hora.',
      defaultEat: 175,
      options: [],
      hide: ['sugar'],
      chips(c) {
        const all = Math.round(c.cooked / 5) * 5;
        const chips = [
          { label: '1 colher de servir · 50 g', g: 50 }, { label: '½ prato · 100 g', g: 100 },
          { label: '1 prato · 175 g', g: 175 }, { label: 'Prato cheio · 250 g', g: 250 }
        ];
        if (all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: arroz cru × rendimento assumido (agulhinha 2,85; jasmim 2,6; basmati 2,7), o que dá arroz cozido com cerca de 68% de água, como na TACO. É hipótese: pese a panela pronta (descontando a tara) se quiser precisão.',
        'Arroz: energia, macronutrientes e fibra do agulhinha pela TACO (arroz tipo 1, cru); jasmim pela USDA (arroz branco de grão longo, cru); basmati pela CoFID. Minerais, vitaminas e perfil de gorduras: arroz branco de grão longo cru, sem enriquecimento (USDA). Arroz enriquecido (comum em alguns rótulos da Malásia) tem mais ferro e folato.',
        'Alho e óleo: USDA. Óleo com perfil de óleo de soja; óleo de palma ou de coco sobem bastante as gorduras saturadas.',
        'Açúcares totais não são mostrados (a TACO não traz para o arroz). Açúcares adicionados: zero. Sem desconto de perdas de vitaminas no cozimento; parte da B1 se perde na lavagem.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, C, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: arroz ===== */
