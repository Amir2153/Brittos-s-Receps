/* RECEITA: arroz — família Arroz (branco com alho, fried rice) · v03 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const AR_BRANCO = cap(() => {
/* ===== RECEITA: arroz — Arroz branco brasileiro com alho ===== */
(function () {
  const OIL = 15, GARLIC_LV = { normal: 12, bastante: 24, extremo: 40 };  /* g por 250 g de arroz cru; alho conforme a intensidade */
  const SALT = { std: 4, low: 3 };        /* g de sal por 250 g de arroz cru */
  const LOT_MAX = 1000;                   /* acima disso, divide em panelas de no máximo 1 kg de arroz cru */
  const PORTION = 175;                    /* g de arroz pronto por prato (hipótese) */
  /* water: g de água por 1 g de arroz cru. yield: g de arroz pronto por 1 g de arroz cru (hipótese, ver fine). */
  const RICE = {
    agulhinha: { label: 'Agulhinha (tipo 1)', water: 2.4, yield: 2.25, n: { kcal: 358, carb: 78.8, prot: 7.2, fat: 0.3 , sat: 0.08, mono: 0.09, poly: 0.08, fiber: 1.6 } },
    jasmim:    { label: 'Jasmim (beras wangi)', water: 1.8, yield: 2.25, n: { kcal: 365, carb: 80.0, prot: 7.1, fat: 0.66, sat: 0.18, mono: 0.21, poly: 0.18, fiber: 1.3 } },
    basmati:   { label: 'Basmati', water: 2.0, yield: 2.25, n: { kcal: 351, carb: 78.5, prot: 8.1, fat: 0.5, sat: 0.14, mono: 0.16, poly: 0.14, fiber: 1.1 } }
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
    const oil = Math.round(OIL * u), garlic = Math.round(GARLIC_LV[o.alho || 'normal'] * u), salt = Math.round(SALT[o.salt] * u);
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
        desc: 'O arroz mais que dobra de volume. Panela larga cozinha por igual; funda e estreita deixa o fundo grudado e o topo cru.' };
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
    lede: 'O arroz do dia a dia: alho refogado, grão selado no óleo até ficar branco opaco, água fervente e abafar. Base por 250 g de arroz cru: 15 g de óleo, 4 g de sal e alho a gosto: 12 g (normal), 24 g (bastante) ou 40 g (extremo).',
    amount: {
      label: 'Arroz cru',
      min: 250, max: 2000, step: 250, def: 500, unit: 'g',
      ticks: ['250 g', '750 g', '1,25 kg', '2 kg']
    },
    options: [
      { id: 'rice', label: 'Tipo de arroz', choices: [{ id: 'agulhinha', label: 'Agulhinha' }, { id: 'jasmim', label: 'Jasmim' }, { id: 'basmati', label: 'Basmati' }], def: 'agulhinha' },
      { id: 'alho', label: 'Alho', choices: [{ id: 'normal', label: 'Normal' }, { id: 'bastante', label: 'Bastante alho' }, { id: 'extremo', label: 'Extremo' }], def: 'normal' },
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
        'Peso pronto: arroz cru × 2,25, o rendimento que você mediu em casa (entre 2 e 2,5). Ainda em teste: pese a panela pronta (descontando a tara) se quiser precisão.',
        'Arroz: energia, macronutrientes e fibra do agulhinha pela TACO (arroz tipo 1, cru); jasmim pela USDA (arroz branco de grão longo, cru); basmati pela CoFID. Minerais, vitaminas e perfil de gorduras: arroz branco de grão longo cru, sem enriquecimento (USDA). Arroz enriquecido (comum em alguns rótulos da Malásia) tem mais ferro e folato.',
        'Alho e óleo: USDA. Óleo com perfil de óleo de soja; óleo de palma ou de coco sobem bastante as gorduras saturadas.',
        'Açúcares totais não são mostrados (a TACO não traz para o arroz). Açúcares adicionados: zero. Sem desconto de perdas de vitaminas no cozimento; parte da B1 se perde na lavagem.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, C, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: arroz ===== */

  });
  const AR_FRIED = cap(() => {
/* ===== RECEITA: friedrice — Fried rice com adicionais e variações =====
   v01 · 2026-11-30 · padrão do cartão v03 (motor v03: extras, ingredientes fundamentais com caixa "Usar", quadro de mínimos).
   Base por porção: 150 g de arroz cozido e frio, 5 ml de óleo, 5 g de molho de soja, 5 g de alho, 15 g de cebolinha.
   Sem fritura de imersão: é refogado em fogo alto, com 5 ml de óleo por porção (limite do programa de saúde do Julio). */
(function () {
  const COOKED_PER = 150;   /* g de arroz cozido e frio por porção */
  const OIL_ML = 5;         /* ml de óleo por porção (limite do programa) */
  const OIL_DENS = 0.92;    /* g por ml */
  const EGG_G = 50;         /* g de ovo grande sem casca */
  const SOY = { low: 4, std: 5, high: 7 };  /* g de molho de soja por porção */
  const SALT_SUB = 0.7;     /* g de sal por porção, só se o molho de soja for removido (≈ o sódio de 5 g de molho) */
  const CAP = { wok: 1000, anti: 550, inox: 550 };  /* g de comida (sólidos) por leva; referência geral */
  const NA_LIMIT = 400;     /* mg de sódio por porção (meta do programa) */
  const DEF_XS = { ovo: true };

  /* Arroz: mesmos dados do cartão "Arroz branco brasileiro" (água em g por g de arroz cru; rendimento = cozido por cru). */
  const RICE = {
    agulhinha: { label: 'Agulhinha', water: 2.4, yield: 2.25, n: { kcal: 358, carb: 78.8, prot: 7.2, fat: 0.3, sat: 0.08, mono: 0.09, poly: 0.08, fiber: 1.6 } },
    jasmim:    { label: 'Jasmim', water: 1.8, yield: 2.25, n: { kcal: 365, carb: 80.0, prot: 7.1, fat: 0.66, sat: 0.18, mono: 0.21, poly: 0.18, fiber: 1.3 } },
    basmati:   { label: 'Basmati', water: 2.0, yield: 2.25, n: { kcal: 351, carb: 78.5, prot: 8.1, fat: 0.5, sat: 0.14, mono: 0.16, poly: 0.14, fiber: 1.1 } }
  };
  const RICE_MICRO = { trans: 0, chol: 0, na: 5, ca: 28, fe: 0.8, mg: 25, p: 115, k: 115, zn: 1.09, cu: 0.11, mn: 1.09,
    b1: 0.07, b2: 0.049, b3: 1.6, b6: 0.164, fol: 8 };

  /* Composição por 100 g do ingrediente cru (USDA, salvo indicação). Fontes e lacunas em nutri.fine. */
  const OIL_N = { kcal: 884, fat: 100, sat: 15.65, mono: 22.78, poly: 57.74, trans: 0, chol: 0 };
  const SALT_N = { na: 39340 };
  const GARLIC_N = { kcal: 149, carb: 33.06, prot: 6.36, fat: 0.5, sat: 0.09, mono: 0.01, poly: 0.25, trans: 0, chol: 0, fiber: 2.1,
    na: 17, ca: 181, fe: 1.7, mg: 25, p: 153, k: 401, zn: 1.16, cu: 0.299, mn: 1.672, b1: 0.2, b2: 0.11, b3: 0.7, b6: 1.235, fol: 3 };
  const SCALLION_N = { kcal: 32, carb: 7.34, prot: 1.83, fat: 0.19, sat: 0.032, chol: 0, fiber: 2.6,
    na: 16, ca: 72, fe: 1.48, mg: 20, p: 37, k: 276, zn: 0.39, cu: 0.083, mn: 0.16, b1: 0.055, b2: 0.08, b3: 0.525, b6: 0.061, fol: 64 };
  /* Molho de soja (shoyu, soja e trigo): USDA SR Legacy. Só energia, macros, fibra e sódio; os minerais do molho somam poucos mg por porção e não entram. */
  const SOY_N = { kcal: 53, carb: 4.93, sugar: 0.4, prot: 8.14, fat: 0.57, fiber: 0.8, chol: 0, na: 5493 };
  const EGG_N = { kcal: 143, carb: 0.72, sugar: 0.37, prot: 12.56, fat: 9.51, sat: 3.126, mono: 3.658, poly: 1.915, trans: 0.04, chol: 372, fiber: 0,
    na: 142, ca: 56, fe: 1.75, mg: 12, p: 198, k: 138, zn: 1.29, cu: 0.072, mn: 0.028, b1: 0.04, b2: 0.457, b3: 0.075, b6: 0.17, fol: 47 };
  const CHICKEN_N = { kcal: 120, carb: 0, sugar: 0, addsugar: 0, prot: 22.5, fat: 2.62, sat: 0.56, mono: 0.69, poly: 0.42, chol: 73, fiber: 0,
    na: 45, ca: 5, fe: 0.37, mg: 28, p: 213, k: 334, zn: 0.68, cu: 0.037, mn: 0.011, b1: 0.094, b3: 9.6, b6: 0.81 };
  /* Camarão: USDA, "shrimp, mixed species, raw (may contain additives to retain moisture)", que é o tipo vendido congelado. */
  const SHRIMP_N = { kcal: 71, carb: 0.91, prot: 13.61, fat: 1.01, sat: 0.26, chol: 126, ca: 54, fe: 0.21, k: 113, na: 566, zn: 0.97, cu: 0.182, mn: 0.029, fol: 19 };
  const CARROT_N = { kcal: 41, carb: 9.58, sugar: 4.74, prot: 0.93, fat: 0.24, sat: 0.037, mono: 0.01, poly: 0.117, trans: 0, chol: 0, fiber: 2.8,
    na: 69, ca: 33, fe: 0.3, mg: 12, p: 35, k: 320, zn: 0.24, cu: 0.045, mn: 0.143, b1: 0.066, b2: 0.058, b3: 0.983, b6: 0.138, fol: 19 };
  const PEAS_N = { kcal: 81, carb: 14.45, sugar: 5.67, prot: 5.42, fat: 0.4, sat: 0.067, mono: 0.035, poly: 0.187, trans: 0, chol: 0, fiber: 5.1,
    na: 5, ca: 25, fe: 1.47, mg: 33, p: 108, k: 244, zn: 1.24, cu: 0.176, mn: 0.41, b1: 0.266, b2: 0.132, b3: 2.09, b6: 0.169, fol: 65 };
  const CABBAGE_N = { kcal: 25, carb: 5.8, sugar: 3.2, prot: 1.28, fat: 0.1, sat: 0.034, mono: 0.01, poly: 0.027, trans: 0, chol: 0, fiber: 2.5,
    na: 18, ca: 40, fe: 0.47, mg: 12, p: 26, k: 170, zn: 0.18, cu: 0.019, mn: 0.16, b1: 0.061, b2: 0.04, b3: 0.234, b6: 0.124, fol: 43 };
  const PEPPER_N = { kcal: 20, carb: 4.64, sugar: 2.4, prot: 0.86, fat: 0.17, sat: 0.03, trans: 0, chol: 0, fiber: 1.7,
    na: 3, ca: 10, fe: 0.34, mg: 10, p: 20, k: 175, zn: 0.13, cu: 0.066, mn: 0.122, b1: 0.057, b2: 0.028, b3: 0.48, b6: 0.224, fol: 10 };
  /* Kangkung: água-espinafre cozida, drenada (USDA). A diferença para o cru é pequena nas poucas gramas da porção. */
  const KANG_N = { kcal: 20, carb: 3.7, prot: 2.1, fat: 0.24, sat: 0.04, mono: 0.007, poly: 0.1, chol: 0, fiber: 1.9,
    na: 122, ca: 54, fe: 1.3, mg: 30, p: 42, k: 284, zn: 0.16, cu: 0.02, mn: 0.14, b1: 0.05, b2: 0.08, b3: 0.5, b6: 0.08, fol: 35 };
  const ONION_N = { kcal: 40, carb: 9.34, prot: 1.1, fat: 0.1, sat: 0.04, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 1.7,
    na: 4, ca: 23, fe: 0.21, mg: 10, p: 29, k: 146, zn: 0.17, cu: 0.039, mn: 0.129, b1: 0.046, b2: 0.027, b3: 0.116, b6: 0.12, fol: 19 };
  const TOMATO_N = { kcal: 18, carb: 3.89, prot: 0.88, fat: 0.2, sat: 0.03, mono: 0.03, poly: 0.08, trans: 0, chol: 0, fiber: 1.2,
    na: 5, ca: 10, fe: 0.27, mg: 11, p: 24, k: 237, zn: 0.17, cu: 0.059, mn: 0.114, b1: 0.037, b2: 0.019, b3: 0.594, b6: 0.08, fol: 15 };
  const GINGER_N = { kcal: 80, carb: 17.77, prot: 1.82, fat: 0.75, sat: 0.2, mono: 0.15, poly: 0.15, trans: 0, chol: 0, fiber: 2,
    na: 13, ca: 16, fe: 0.6, mg: 43, p: 34, k: 415, zn: 0.34, cu: 0.226, mn: 0.229, b1: 0.025, b2: 0.034, b3: 0.75, b6: 0.16, fol: 11 };
  const CHILI_N = { kcal: 40, carb: 9.46, prot: 2, fat: 0.2, sat: 0.04, mono: 0.03, poly: 0.09, trans: 0, chol: 0, fiber: 1.5,
    na: 7, ca: 18, fe: 1.2, mg: 25, p: 46, k: 340, zn: 0.3, cu: 0.129, mn: 0.187, b1: 0.09, b2: 0.09, b3: 0.95, b6: 0.278, fol: 23 };
  const VINEGAR_N = { kcal: 18, carb: 0.04, na: 2, ca: 6, fe: 0.03, mg: 1, p: 4, k: 2, zn: 0.01 };
  const LIME_N = { kcal: 25, carb: 8.42, prot: 0.42, fat: 0.07, sat: 0.01, mono: 0.01, poly: 0.02, trans: 0, chol: 0, fiber: 0.4,
    na: 2, ca: 14, fe: 0.09, mg: 9, p: 16, k: 117, zn: 0.11, cu: 0.065, mn: 0.014, b1: 0.03, b2: 0.02, b3: 0.2, b6: 0.046, fol: 8 };
  const CORI_N = { kcal: 23, carb: 3.67, prot: 2.13, fat: 0.52, sat: 0.01, mono: 0.28, poly: 0.04, trans: 0, chol: 0, fiber: 2.8,
    na: 46, ca: 67, fe: 1.77, mg: 26, p: 48, k: 521, zn: 0.5, cu: 0.225, mn: 0.426, b1: 0.067, b2: 0.162, b3: 1.114, b6: 0.149, fol: 62 };
  /* Ikan bilis (anchova seca): rótulo de produto vendido pronto (energia, proteína, gordura, sódio); sem cálcio, fósforo e vitaminas. */
  const BILIS_N = { kcal: 230, carb: 0, prot: 50, fat: 3, sat: 1, chol: 0, fiber: 0, na: 4060 };

  /* Adicionais: g por porção (ovo: 1 ovo), perda de peso no fogo (y) e água (moist). Ordem = ordem na tabela. */
  const X = [
    { id: 'frango',   per: 60, y: 0.75, moist: 76, n: CHICKEN_N,  label: 'frango',   name: 'Frango (murgh)', sub: 'peito sem pele, cru, em cubinhos de 1 cm' },
    { id: 'ovo',      per: EGG_G, y: 0.92, moist: 76, n: EGG_N,   label: 'ovo',      name: 'Ovo (anda)', sub: 'inteiro, batido sem sal' },
    { id: 'camarao',  per: 50, y: 0.85, moist: 80, n: SHRIMP_N,   label: 'camarão',  name: 'Camarão (jhinga)', sub: 'cru, sem casca e sem veia, bem seco' },
    { id: 'cenoura',  per: 25, y: 0.9, moist: 88, n: CARROT_N,    label: 'cenoura',  name: 'Cenoura (gajar)', sub: 'em cubinhos de 0,5 cm' },
    { id: 'ervilha',  per: 25, y: 0.9, moist: 79, n: PEAS_N,      label: 'ervilha',  name: 'Ervilha (matar)', sub: 'fresca ou congelada, sem descongelar' },
    { id: 'repolho',  per: 20, y: 0.9, moist: 92, n: CABBAGE_N,   label: 'repolho',  name: 'Repolho (patta gobhi)', sub: 'em tirinhas finas' },
    { id: 'pimentao', per: 20, y: 0.9, moist: 93, n: PEPPER_N,    label: 'pimentão', name: 'Pimentão verde (shimla mirch)', sub: 'em cubinhos de 0,5 cm' },
    { id: 'kangkung', per: 25, y: 0.9, moist: 90, n: KANG_N,      label: 'kangkung', name: 'Kangkung (kalmi saag)', sub: 'pedaços de 3 cm, talos separados das folhas' },
    { id: 'cebola',   per: 15, y: 0.9, moist: 89, n: ONION_N,     label: 'cebola',   name: 'Cebola roxa (pyaz)', sub: 'picada fina' },
    { id: 'tomate',   per: 30, y: 0.9, moist: 94, n: TOMATO_N,    label: 'tomate',   name: 'Tomate (tamatar)', sub: 'sem sementes, em cubinhos' },
    { id: 'gengibre', per: 3,  y: 1,   moist: 79, n: GINGER_N,    label: 'gengibre', name: 'Gengibre (adrak)', sub: 'ralado' },
    { id: 'pimenta',  per: 2,  y: 1,   moist: 88, n: CHILI_N,     label: 'pimenta',  name: 'Pimenta verde ou cili padi (hari mirch)', sub: 'picadinha; sem sementes, fica mais suave' },
    { id: 'bilis',    per: 4,  y: 1,   moist: 15, n: BILIS_N,     label: 'ikan bilis', name: 'Ikan bilis (anchova seca)', sub: 'sem cabeça, escaldada e seca' },
    { id: 'vinagre',  per: 3,  y: 1,   moist: 94, n: VINEGAR_N,   label: 'vinagre',  name: 'Vinagre branco (sirka)', sub: '' },
    { id: 'limao',    per: 5,  y: 1,   moist: 90, n: LIME_N,      label: 'limão',    name: 'Suco de limão (nimbu)', sub: 'só no final' },
    { id: 'coentro',  per: 5,  y: 1,   moist: 92, n: CORI_N,      label: 'coentro',  name: 'Coentro fresco (dhania)', sub: 'picado, só no final' },
    { id: 'amendoim', per: 15, y: 1,   moist: 2,  n: NUT.amendoim, label: 'amendoim', name: 'Amendoim torrado sem sal (kacang)', sub: 'picado grosso, só no final' }
  ];
  const VEG = ['cenoura', 'ervilha', 'repolho', 'pimentao', 'kangkung', 'tomate'];

  /* Itens fundamentais: sem eles o prato perde a identidade. */
  const KEYS = {
    rice:     { name: 'Arroz cozido e frio', hint: 'Sem arroz cozido não há fried rice: o prato vira um refogado de legumes.' },
    oil:      { name: 'óleo', hint: 'Sem óleo o grão gruda no fundo e não fica soltinho; só tem chance numa antiaderente em bom estado.' },
    garlic:   { name: 'alho', hint: 'Sem alho falta a base do aroma e o prato fica chapado. Cebola ou gengibre ralado quebram o galho.' },
    scallion: { name: 'cebolinha', hint: 'Sem cebolinha some a marca do prato. Cebola roxa em fatias bem finas é o substituto mais próximo.' },
    soy:      { name: 'molho de soja', hint: 'Sem molho de soja faltam sal, cor e o sabor de wok. A receita passa a usar sal no lugar, com sódio equivalente.' }
  };

  const FIRE = { wok: 'alto', anti: 'médio-alto', inox: 'alto' };

  function calc(st) {
    const o = st.opts || {}, P = st.amount;
    let xs = st.xs || DEF_XS;
    if (o.minimal) xs = {};           /* usado pelo app para contar a versão mínima */
    const skip = st.skip || {};
    const use = id => !skip[id];
    const on = id => !!xs[id];
    const q = per => Math.max(1, Math.round(per * P));
    const R = RICE[o.rice] || RICE.jasmim, pan = CAP[o.pan] ? o.pan : 'wok', soyK = SOY[o.soy] ? o.soy : 'std';
    /* base = quantidades da receita; x = base com as edições do usuário (st.ov, por id), se houver */
    const ov = st.ov || {};
    const b0 = {};
    b0.rice = use('rice') ? COOKED_PER * P : 0;
    b0.oilMl = use('oil') ? q(OIL_ML) : 0;
    b0.garlic = use('garlic') ? q(5) : 0;
    b0.scallion = use('scallion') ? q(15) : 0;
    b0.soy = use('soy') ? q(SOY[soyK]) : 0;
    b0.salt = use('soy') ? 0 : q(SALT_SUB);
    X.forEach(e => { b0[e.id] = on(e.id) ? (e.id === 'ovo' ? P * EGG_G : q(e.per)) : 0; });
    b0.eggs = on('ovo') ? P : 0;
    const x = Object.assign({}, b0);
    Object.keys(ov).forEach(k => {
      const vk = k === 'oil' ? 'oilMl' : k, v = Number(ov[k]);
      if (!(vk in b0) || !(b0[vk] > 0) || !isFinite(v) || v < 0) return;
      if (vk === 'ovo') { x.eggs = v; x.ovo = v * EGG_G; } else x[vk] = v;
    });
    x.dry = Math.round(x.rice / R.yield);
    x.rwater = x.rice - x.dry;
    x.oil = x.oilMl * OIL_DENS;
    const parts = [
      { id: 'rice', label: 'arroz', g: x.dry, y: 0.95, moist: 12, n: Object.assign({}, RICE_MICRO, R.n) },
      { id: 'rwater', label: '', g: x.rwater, y: 0.95, moist: 100 },
      { id: 'oil', label: 'óleo', g: x.oil, y: 1, moist: 0, n: OIL_N },
      { id: 'garlic', label: 'alho', g: x.garlic, y: 1, moist: 59, n: GARLIC_N },
      { id: 'scallion', label: 'cebolinha', g: x.scallion, y: 0.9, moist: 90, n: SCALLION_N },
      { id: 'soy', label: 'molho de soja', g: x.soy, y: 1, moist: 71, n: SOY_N },
      { id: 'salt', label: 'sal', g: x.salt, y: 1, moist: 0, n: SALT_N }
    ].concat(X.map(e => ({ id: e.id, label: e.label, g: x[e.id], y: e.y, moist: e.moist, n: e.n })));
    const cooked = parts.reduce((s, p) => s + p.g * p.y, 0) || 1;

    const solid = x.rice + x.scallion + x.garlic + X.reduce((s, e) => s + (['vinagre', 'limao'].indexOf(e.id) < 0 ? x[e.id] : 0), 0);
    const lots = Math.max(1, Math.ceil(solid / CAP[pan]));
    return { o, P, R, x, b0, xs, skip, use, on, pan, soyK, parts, cooked, perP: cooked / P, solid, lots, perLot: solid / lots };
  }

  function mixOf(c) {
    return { comps: c.parts.map(p => ({ g: p.g, moist: p.moist, n: p.n })), cookedG: c.cooked };
  }

  function rows(c) {
    const L = c.lots, x = c.x, multi = L > 1;
    const gs = v => nf0.format(Math.round(v)) + ' g';
    const pl = v => nf0.format(Math.max(1, Math.round(v / L))) + ' g';
    const b = v => (multi ? v / L : v);
    const out = [];
    const key = (id, name, sub, tot, fmtT, fmtP, h, orig, u) => {
      const off = !c.use(id);
      out.push({ id, key: true, name, label: name, sub, off, offNote: 'removido da receita', vs: fmtT(tot), ps: fmtP(tot), h: h || '', orig, num: tot, u });
    };
    key('rice', 'Arroz cozido e frio (chawal)', 'de véspera, da geladeira, grãos soltos', x.rice, gs, pl,
      '≈ ' + nf0.format(Math.round(b(x.dry))) + ' g de arroz cru', c.b0.rice, 'g');
    key('oil', 'Óleo vegetal (tel)', 'neutro, sem ghee nem manteiga', x.oilMl, v => nf0.format(v) + ' ml', v => nf0.format(Math.max(1, Math.round(v / L))) + ' ml',
      '≈ ' + spoon(b(x.oilMl) / 5, 'colher de chá', 'colheres de chá'), c.b0.oilMl, 'ml');
    key('garlic', 'Alho (lahsun)', 'picadinho', x.garlic, gs, pl, '≈ ' + nf0.format(Math.max(1, Math.round(b(x.garlic) / 4))) + (Math.round(b(x.garlic) / 4) > 1 ? ' dentes' : ' dente'), c.b0.garlic, 'g');
    key('scallion', 'Cebolinha (hara pyaz)', 'branco com o alho, verde no fim', x.scallion, gs, pl, '≈ ' + nf0.format(Math.max(1, Math.round(b(x.scallion) / 15))) + (Math.round(b(x.scallion) / 15) > 1 ? ' talos' : ' talo'), c.b0.scallion, 'g');
    key('soy', 'Molho de soja (soya sauce)', 'é o único sal do prato', x.soy, gs, pl, '≈ ' + spoon(b(x.soy) / 6, 'colher de chá', 'colheres de chá'), c.b0.soy, 'g');
    if (x.salt > 0) out.push({ id: 'salt', orig: c.b0.salt, num: x.salt, u: 'g', name: 'Sal (namak)', tag: 'no lugar do molho de soja', sub: '', vs: gs(x.salt), ps: pl(x.salt), h: '≈ ' + spoon(b(x.salt) / 6, 'colher de chá', 'colheres de chá') });
    X.forEach(e => {
      if (!x[e.id]) return;
      if (e.id === 'ovo') {
        out.push({ id: e.id, orig: c.b0.eggs, num: x.eggs, u: 'ovos', name: e.name, sub: e.sub, tag: 'adicional', vs: fmtQ(x.eggs) + (x.eggs === 1 ? ' ovo' : ' ovos'),
          ps: nf1.format(x.eggs / L).replace(',0', '') + ' ovos', h: '≈ ' + gs(b(x.ovo)) });
        return;
      }
      out.push({ id: e.id, orig: c.b0[e.id], num: x[e.id], u: 'g', name: e.name, sub: e.sub, tag: 'adicional', vs: gs(x[e.id]), ps: pl(x[e.id]) });
    });
    return out;
  }

  function sodiumInfo(c, n) {
    const naPort = n.na * c.perP / 100;
    const list = c.parts.filter(p => p.n && p.n.na && p.g > 0).map(p => ({ label: p.label, mg: p.g * p.n.na / 100 / c.P }))
      .sort((a, b2) => b2.mg - a.mg);
    return { naPort, top: list[0] };
  }

  function verdicts(c, n) {
    const v = [];
    const off = Object.keys(KEYS).filter(id => !c.use(id));
    if (off.length) {
      v.push({ cls: c.use('rice') ? 'warn' : 'crit', pill: 'Descaracteriza',
        title: 'Sem ' + off.map(id => KEYS[id].name.toLowerCase()).join(', ') + ': não é mais um fried rice de verdade',
        desc: off.map(id => KEYS[id].hint).join(' ') });
    }
    const L = c.lots, each = nf0.format(Math.round(c.perLot));
    const capTxt = { wok: 'Kadai ou wok de 30 a 35 cm: até cerca de 1 kg de comida por vez.', anti: 'Frigideira antiaderente de 28 a 30 cm: até cerca de 550 g de comida por vez.', inox: 'Frigideira de inox de 28 a 30 cm: até cerca de 550 g de comida por vez.' }[c.pan];
    if (L === 1) {
      v.push({ cls: 'good', pill: 'Tranquilo', title: 'Cabe numa leva só',
        desc: capTxt + ' Panela lotada esfria, e o arroz cozinha no vapor em vez de fritar. Referência geral: o que manda é ver os grãos pulando.' });
    } else {
      v.push({ cls: L <= 3 ? 'warn' : 'crit', pill: 'Em levas', title: 'Faça ' + L + ' levas de cerca de ' + each + ' g de comida',
        desc: capTxt + ' Mais que isso esfria a panela. Use a coluna “Por lote” em cada leva e mantenha o que já ficou pronto coberto e quente.' });
    }
    const s = sodiumInfo(c, n), mg = nf0.format(Math.round(s.naPort));
    const topTxt = s.top ? ' Maior fonte: ' + s.top.label + ' (≈ ' + nf0.format(Math.round(s.top.mg)) + ' mg).' : '';
    if (s.naPort <= NA_LIMIT) {
      v.push({ cls: 'good', pill: 'Dentro da meta', title: '≈ ' + mg + ' mg de sódio por porção', desc: 'Meta do programa: até ' + NA_LIMIT + ' mg por porção.' + topTxt });
    } else {
      v.push({ cls: s.naPort <= NA_LIMIT * 1.3 ? 'warn' : 'crit', pill: 'Acima da meta', title: '≈ ' + mg + ' mg de sódio por porção',
        desc: 'Meta do programa: até ' + NA_LIMIT + ' mg.' + topTxt + ' Para baixar: molho de soja “Suave” (4 g), menos ikan bilis ou camarão, e não acrescente sal.' });
    }
    return v;
  }

  function steps(c) {
    const L = c.lots, x = c.x, R = c.R, on = c.on;
    const pv = v => Math.max(1, Math.round(v / L));
    const g = v => '<b>' + nf0.format(pv(v)) + ' g</b>';
    const ml = v => '<b>' + nf0.format(pv(v)) + ' ml</b>';
    const hi = FIRE[c.pan], panId = c.pan;
    const hasProt = on('frango') || on('camarao') || on('ovo');
    const vegs = X.filter(e => VEG.indexOf(e.id) >= 0 && x[e.id] > 0);
    const oilA = (hasProt && x.oilMl > 1) ? Math.max(1, Math.round(x.oilMl * 0.4)) : 0;
    const oilB = x.oilMl - oilA;
    const lotNote = L > 1 ? '<p class="lotnote">Daqui até o fim, faça em ' + L + ' levas iguais, com os valores “Por lote” (já divididos nas etapas). Ovos: bata todos juntos e divida a mistura pelo peso.</p>' : '';
    const panTip = {
      wok: 'Kadai ou wok de ferro: aqueça 2 minutos em fogo <b>alto</b>, até uma gota de água evaporar na hora. Ferro frio gruda. Depois do óleo, mantenha o fogo alto.',
      anti: 'Antiaderente: fogo <b>médio-alto</b> por 1 minuto. Nunca aqueça vazia em fogo alto: o revestimento estraga acima de uns 260 °C. Vai dourar menos que no ferro, e tudo bem.',
      inox: 'Inox: fogo <b>médio-alto</b> por 2 minutos. Teste: uma gota de água deve virar bolinha e deslizar. Depois, suba para fogo alto.'
    }[panId];
    const s = [];

    if (c.use('rice')) {
      const water = Math.round(x.dry * R.water / 10) * 10;
      s.push({ id: 'arroz', title: 'Arroz cozido e frio, de véspera', body: '<ul>' +
        '<li>Você precisa de <b>' + nf0.format(x.rice) + ' g</b> de arroz cozido e <b>frio</b> (cerca de <b>' + nf0.format(x.dry) + ' g</b> de arroz cru).</li>' +
        '<li>Se já tem sobra de arroz na geladeira, pule para a etapa 2.</li>' +
        '<li>Para cozinhar agora, use o cartão “Arroz branco brasileiro” com <b>' + nf0.format(x.dry) + ' g</b> de arroz ' + R.label.toLowerCase() + ' e <b>' + nf0.format(water) + ' g</b> de água.</li>' +
        '<li>Espalhe o arroz pronto numa assadeira, em camada fina, e deixe esfriar por até 1 hora. Depois leve à geladeira, <b>sem tampar</b>, por no mínimo 4 horas (o ideal é a noite toda).</li>' +
        '</ul><p class="tip">Por quê: arroz quente e úmido empapa e vira papa na panela. Frio e seco, o grão solta e frita. Segurança: arroz cozido não fica mais de 2 horas fora da geladeira, e 1 hora se a cozinha passar de 32 °C.</p>',
        timers: [{ id: 'esfriar', label: 'Esfriar na assadeira', secs: 1800 }, { id: 'gela', label: 'Geladeira (mínimo)', secs: 14400 }] });
    }

    const mise = [];
    if (c.use('rice')) mise.push('<li>Solte o arroz frio com as mãos, desfazendo os blocos. Grão solto frita por igual.</li>');
    if (x.garlic || x.scallion) mise.push('<li>' + (x.garlic ? 'Pique o alho (' + nf0.format(x.garlic) + ' g). ' : '') + (x.scallion ? 'Cebolinha (' + nf0.format(x.scallion) + ' g): a parte branca, picada, vai com o alho; a verde, fatiada fina, só no final.' : '') + '</li>');
    if (on('frango')) mise.push('<li>Frango (' + nf0.format(x.frango) + ' g): seque com papel-toalha e misture com cerca de um terço do molho de soja' + (x.soy ? ' (≈ ' + nf0.format(Math.max(1, Math.round(x.soy / 3))) + ' g)' : '') + '. Deixe 10 minutos fora do fogo.</li>');
    if (on('camarao')) mise.push('<li>Camarão (' + nf0.format(x.camarao) + ' g): seque bem com papel-toalha. Camarão molhado solta água e cozinha no vapor.</li>');
    if (on('ovo')) mise.push('<li>Ovos (' + fmtQ(x.eggs) + '): bata com um garfo, <b>sem sal</b>. O molho de soja já salga.</li>');
    if (vegs.length) mise.push('<li>Legumes em cubinhos de 0,5 cm: ' + vegs.map(e => e.label + ' (' + nf0.format(x[e.id]) + ' g)').join(', ') + '. Tudo do mesmo tamanho cozinha junto.</li>');
    const aro = ['cebola', 'gengibre', 'pimenta'].filter(id => x[id] > 0);
    if (aro.length) mise.push('<li>Aromáticos: ' + aro.map(id => X.find(e => e.id === id).label + ' (' + nf0.format(x[id]) + ' g)').join(', ') + '.</li>');
    if (on('bilis')) mise.push('<li>Ikan bilis (' + nf0.format(x.bilis) + ' g): escalde 1 minuto em água fervente, escorra e seque. Tira parte do sal.</li>');
    const molho = [x.soy ? 'molho de soja (' + nf0.format(x.soy) + ' g)' : '', x.salt ? 'sal (' + nf0.format(x.salt) + ' g)' : '', x.vinagre ? 'vinagre (' + nf0.format(x.vinagre) + ' g)' : '', x.limao ? 'suco de limão (' + nf0.format(x.limao) + ' g)' : ''].filter(Boolean);
    if (molho.length) mise.push('<li>Meça numa tigelinha, ao lado do fogão: ' + molho.join(', ') + '.</li>');
    s.push({ id: 'mise', title: 'Deixar tudo pronto antes do fogo', body: '<ul><li>No fogo alto o prato leva poucos minutos. Corte, meça e deixe tudo ao lado da panela antes de acender.</li>' + mise.join('') + '</ul>',
      timers: on('frango') ? [{ id: 'marinada', label: 'Marinada do frango', secs: 600 }] : [] });

    s.push({ id: 'aquecer', title: 'Aquecer a panela', body: lotNote + '<ul><li>' + panTip + '</li>' +
      '<li>A panela e o fogo ficam no <b>' + hi + '</b> do começo ao fim. É o calor que dá o gosto de wok.</li></ul>',
      timers: [{ id: 'aquecer', label: 'Pré-aquecimento', secs: panId === 'wok' ? 120 : panId === 'inox' ? 120 : 60 }] });

    if (hasProt) {
      const t = [], tm = [];
      if (oilA) t.push('<li>Use <b>' + nf0.format(pv(oilA)) + ' ml</b> do óleo da receita aqui. O resto (<b>' + nf0.format(pv(oilB)) + ' ml</b>) fica para o arroz.</li>');
      if (on('frango')) { t.push('<li><b>Frango:</b> espalhe na panela e deixe 1 minuto sem mexer; depois mexa por 3 a 4 minutos, até dourar e chegar a <b>74 °C</b> no centro (sem termômetro: branco por dentro). Tire para um prato.</li>'); tm.push({ id: 'frango', label: 'Frango na panela', secs: 240 }); }
      if (on('camarao')) { t.push('<li><b>Camarão:</b> 1 a 2 minutos, virando uma vez, até ficar rosado e opaco. Passou disso, borracha. Tire para o prato.</li>'); tm.push({ id: 'camarao', label: 'Camarão na panela', secs: 90 }); }
      if (on('ovo')) { t.push('<li><b>Ovos:</b> despeje, espere 10 segundos e mexa por 20 a 30 segundos, até firmar por fora e ficar úmido por dentro. Tire para o prato: terminam de cozinhar no arroz.</li>'); tm.push({ id: 'ovo', label: 'Ovos na panela', secs: 30 }); }
      s.push({ id: 'prot', title: 'Proteínas, uma de cada vez', body: '<ul>' + t.join('') + '</ul><p class="tip">Por quê: tudo junto esfria a panela e solta água. Uma por vez, cada uma doura. Frango cru sempre primeiro; o ovo, por último.</p>', timers: tm });
    }

    const arom = [], atm = [];
    if (oilB > 0 || x.oilMl === 0) arom.push(x.oilMl ? '<li>Junte <b>' + nf0.format(pv(oilB)) + ' ml</b> de óleo e deixe esquentar 10 segundos.</li>' : '<li>Sem óleo (removido): fogo ' + (panId === 'anti' ? 'médio-alto' : 'alto') + ' e mexa sem parar, para o arroz não grudar.</li>');
    if (on('bilis')) arom.push('<li>Ikan bilis: tosta 1 minuto, mexendo, até perfumar e ficar crocante por fora.</li>');
    if (x.garlic || x.scallion || aro.length) arom.push('<li>Parte branca da cebolinha, alho' + (aro.length ? ', ' + aro.map(id => X.find(e => e.id === id).label).join(', ') : '') + ': 30 a 40 segundos, até perfumar. Não deixe escurecer: alho queimado amarga a panela toda.</li>');
    if (vegs.length) {
      const names = vegs.map(e => e.label).join(', ');
      arom.push('<li>Legumes (' + names + '): 1 a 2 minutos em fogo ' + hi + ', mexendo. Os duros (cenoura, repolho, pimentão) entram primeiro; ervilha, tomate e kangkung por último, para não passar do ponto' + (on('kangkung') ? '. Kangkung: talos 30 segundos antes das folhas' : '') + '.</li>');
      atm.push({ id: 'legumes', label: 'Legumes na panela', secs: 90 });
    }
    if (arom.length) s.push({ id: 'arom', title: 'Aromáticos e legumes', body: (hasProt ? '' : lotNote) + '<ul>' + arom.join('') + '</ul>', timers: atm });

    if (c.use('rice')) {
      const f = [];
      f.push('<li>Junte o arroz solto (' + g(x.rice) + '). Espalhe, pressione contra a panela e vire, de baixo para cima. Mantenha o fogo <b>' + hi + '</b>.</li>');
      f.push('<li>Por <b>3 a 4 minutos</b>, até o grão ficar quente por inteiro e começar a pular. Se o arroz formar pasta, o fogo está baixo ou o arroz estava úmido.</li>');
      if (x.soy) f.push('<li>Despeje o molho de soja (' + g(x.soy) + ') em fio <b>pela borda da panela</b>, não por cima do arroz, e mexa 30 segundos. Na borda quente o molho caramela e perfuma; por cima, só molha.</li>');
      if (x.salt) f.push('<li>Polvilhe o sal (' + g(x.salt) + ') e mexa 30 segundos.</li>');
      if (x.vinagre) f.push('<li>Junte o vinagre (' + g(x.vinagre) + ') e mexa 10 segundos.</li>');
      if (hasProt) f.push('<li>Devolva ' + [on('frango') ? 'o frango' : '', on('camarao') ? 'o camarão' : '', on('ovo') ? 'os ovos (desmanchando em pedaços)' : ''].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' e $1') + ' à panela e misture por 30 segundos.</li>');
      s.push({ id: 'arroz2', title: 'Fritar o arroz', body: (hasProt || arom.length ? '' : lotNote) + '<ul>' + f.join('') + '</ul><p class="tip">Por quê: o grão frio e seco encosta no metal quente e tosta em vez de cozinhar no vapor. Por isso o arroz é de véspera e a panela não pode estar lotada.</p>',
        timers: [{ id: 'fritar', label: 'Arroz no fogo alto', secs: 210 }] });
    }

    const fin = [];
    if (x.scallion) fin.push('<li>Fora do fogo, junte o verde da cebolinha' + (x.coentro ? ' e o coentro (' + nf0.format(x.coentro) + ' g)' : '') + '.</li>');
    else if (x.coentro) fin.push('<li>Fora do fogo, junte o coentro (' + nf0.format(x.coentro) + ' g).</li>');
    if (x.limao) fin.push('<li>Esprema o limão (' + nf0.format(x.limao) + ' g) por cima e misture.</li>');
    if (on('amendoim')) fin.push('<li>Amendoim torrado picado (' + nf0.format(x.amendoim) + ' g) por cima, na hora de servir: misturado antes, amolece.</li>');
    fin.push('<li>Prove antes de pensar em sal: o molho de soja já traz o sódio. Falta sabor? Mais limão, mais pimenta ou mais cebolinha, nunca mais sal.</li>');
    fin.push('<li>Sirva na hora. Sobras: esfrie em até 1 hora, guarde na geladeira por no máximo 1 dia e reaqueça uma vez só, até ferver de quente por dentro.</li>');
    s.push({ id: 'servir', title: 'Finalizar e servir', body: '<ul>' + fin.join('') + '</ul>' });
    return s;
  }

  RECIPES.push({
    id: 'friedrice',
    ovNative: true,
    meta: { cat: 'Chinese', tipo: 'Arroz e grãos', ativo: 20, pas: 0, main: ['Arroz'], eq: 'Kadai ou wok', minOpts: { minimal: '1' } },
    title: 'Fried rice com adicionais e variações',
    menuDesc: 'De 1 a 12 porções: arroz frito com frango, ovo ou camarão, e variações chinesa, malaia, indiana e tailandesa.',
    lede: 'Arroz frito em fogo alto, com cinco ingredientes fundamentais e adicionais à sua escolha. Marque frango, ovo ou camarão (ou nenhum) e, se quiser, monte uma variação conhecida. Base por porção: 150 g de arroz cozido e frio, 5 ml de óleo e 5 g de molho de soja.',
    amount: {
      label: 'Quantidade de porções',
      min: 1, max: 12, step: 1, def: 4, unit: 'porções',
      ticks: ['1', '4', '8', '12'],
      presets: [{ label: '1 porção', amount: 1 }, { label: '2 porções', amount: 2 }, { label: '5 porções · 1 por pessoa', amount: 5 }]
    },
    options: [
      { id: 'pan', label: 'Panela', choices: [{ id: 'wok', label: 'Kadai ou wok' }, { id: 'anti', label: 'Antiaderente' }, { id: 'inox', label: 'Inox' }], def: 'wok' },
      { id: 'soy', label: 'Molho de soja por porção', choices: [{ id: 'low', label: 'Suave · 4 g' }, { id: 'std', label: 'Padrão · 5 g' }, { id: 'high', label: 'Forte · 7 g' }], def: 'std' },
      { id: 'rice', label: 'Tipo de arroz', choices: [{ id: 'jasmim', label: 'Jasmim' }, { id: 'agulhinha', label: 'Agulhinha' }, { id: 'basmati', label: 'Basmati' }], def: 'jasmim' }
    ],
    extras: {
      title: 'Adicionais',
      lede: 'Toque para marcar ou desmarcar. Os itens são os mesmos em todos os grupos: marcar “Ovo” numa variação marca também na proteína.',
      def: ['ovo'],
      groups: [
        { id: 'prot', title: 'Proteína', hint: 'Marque quantas quiser. “Nenhum” desmarca todas as caixas.', noneChip: 'Nenhum',
          items: [{ id: 'frango', label: 'Frango' }, { id: 'ovo', label: 'Ovo' }, { id: 'camarao', label: 'Camarão' }] },
        { id: 'croc', title: 'Crocante', hint: 'Amendoim torrado picado por cima: crocância, gordura boa e um pouco mais de proteína (15 g por porção = 4 g de proteína).',
          items: [{ id: 'amendoim', label: 'Amendoim' }] },
        { id: 'trad', title: 'Tradicional chinês (tipo Yangzhou)', hint: 'Ovo, camarão, cenoura e ervilha, com cebolinha: o clássico dos restaurantes chineses.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'ovo', label: 'Ovo' }, { id: 'camarao', label: 'Camarão' }, { id: 'cenoura', label: 'Cenoura' }, { id: 'ervilha', label: 'Ervilha' }] },
        { id: 'malay', title: 'Malaio (nasi goreng kampung)', hint: 'Ovo, ikan bilis, kangkung, cebola e pimenta. É a mais salgada: combine com molho de soja Suave.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'ovo', label: 'Ovo' }, { id: 'bilis', label: 'Ikan bilis' }, { id: 'kangkung', label: 'Kangkung' }, { id: 'cebola', label: 'Cebola' }, { id: 'pimenta', label: 'Pimenta' }] },
        { id: 'india', title: 'Indiano (indo-chinês, “veg fried rice”)', hint: 'Cenoura, repolho, pimentão, gengibre, pimenta e vinagre. Vai bem com ovo ou sem proteína.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'cenoura', label: 'Cenoura' }, { id: 'repolho', label: 'Repolho' }, { id: 'pimentao', label: 'Pimentão' }, { id: 'gengibre', label: 'Gengibre' }, { id: 'pimenta', label: 'Pimenta' }, { id: 'vinagre', label: 'Vinagre' }] },
        { id: 'thai', title: 'Tailandês (khao pad)', hint: 'Ovo, camarão, tomate, cebola, limão e coentro. O molho de peixe tradicional ficou de fora por causa do sódio.', all: 'Montar esta variação', none: 'Limpar',
          items: [{ id: 'ovo', label: 'Ovo' }, { id: 'camarao', label: 'Camarão' }, { id: 'tomate', label: 'Tomate' }, { id: 'cebola', label: 'Cebola' }, { id: 'limao', label: 'Limão' }, { id: 'coentro', label: 'Coentro' }] }
      ]
    },
    minimum: {
      title: 'Ingredientes mínimos',
      lede: 'Estes cinco já fazem um fried rice simples. Sem algum deles o prato se descaracteriza; se mesmo assim quiser fazer, desmarque a caixa “Usar” na tabela abaixo.',
      items: [
        { id: 'rice', name: 'Arroz cozido e frio', why: 'a base; quente e úmido vira papa' },
        { id: 'oil', name: 'Óleo', why: 'fritar cada grão no fogo alto' },
        { id: 'garlic', name: 'Alho', why: 'a base do aroma' },
        { id: 'scallion', name: 'Cebolinha', why: 'a marca do prato: o branco perfuma, o verde finaliza' },
        { id: 'soy', name: 'Molho de soja', why: 'sal, cor e sabor de wok' }
      ],
      foot: 'Todo o resto é adicional: proteína, legumes e temperos das variações.'
    },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c);
      c.totalRow = { name: 'Pronto, estimado', v: c.cooked, p: c.cooked / c.lots };
      c.tableNote = (c.lots > 1 ? 'Total para tudo; use “Por lote” em cada leva. ' : '') + 'Gramas inteiras. Caixa “Usar” marcada = ingrediente na receita; desmarque para remover.';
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
      'Por que arroz de véspera: o arroz recém-cozido está úmido e empapa na panela. Depois de uma noite na geladeira, sem tampa, o grão seca e solta. É também o jeito de aproveitar a sobra do dia anterior.',
      'Sem fritura: o prato é refogado em fogo alto com 5 ml de óleo por porção, dentro do limite do programa de saúde do Julio (sem ghee, manteiga ou creme, sem batata).',
      'Sódio: o molho de soja é a maior fonte. Com 5 g por porção ele entrega cerca de 275 mg de sódio; o cartão avisa quando a soma passa de 400 mg por porção. A variação malaia (ikan bilis) e o camarão congelado são os que mais empurram o valor para cima.',
      'Se você remover o molho de soja, o cartão põe sal no lugar (0,7 g por porção, sódio equivalente) e avisa que o prato se descaracteriza.',
      'Pimenta-do-reino moída a gosto não entra na conta (menos de 0,5 g por porção). Belacan (pasta de camarão) e kicap manis também ficaram fora: o primeiro por falta de dado confiável e sódio muito alto, o segundo por trazer açúcar adicionado.',
      'Capacidade das levas: 1 kg de comida numa kadai ou wok de 30 a 35 cm, 550 g numa frigideira de 28 a 30 cm. É referência geral: o sinal é o grão pular na panela; se ele fica parado e solta vapor, a panela está cheia.',
      'Valor de “Família de 5” ainda não definido: “5 porções · 1 por pessoa” é um atalho provisório, porque adultos e crianças comem porções diferentes.'
    ],
    verse: 'Jo 6.12: Jesus manda recolher os pedaços que sobraram, para que nada se perca. O fried rice nasceu do arroz de ontem: aproveitar bem o que sobra é mordomia (Cl 3.23; Pv 31.27).',
    nutri: {
      eatLabel: 'Fried rice consumido',
      of: 'fried rice',
      intro: 'Informe as gramas do prato já pronto. A informação nutricional se calcula com os adicionais que você marcou.',
      defaultEat: 250,
      options: [],
      hide: ['sugar', 'trans', 'b2', 'fol'],
      chips(c) {
        const one = Math.round(c.perP / 5) * 5;
        const chips = [{ label: '1 colher de servir · 100 g', g: 100 }, { label: '1 prato · 250 g', g: 250 }, { label: '1 porção da receita · ' + nf0.format(one) + ' g', g: one }];
        const all = Math.round(c.cooked / 5) * 5;
        if (all <= 2000) chips.push({ label: 'Panela toda · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c) { return mixOf(c); },
      fine: [
        'Peso pronto: soma dos ingredientes com perda de água no fogo (frango 25%, camarão 15%, ovo 8%, legumes 10%, arroz 5%). São hipóteses: se pesar o prato pronto, use as gramas reais; calorias e proteína da porção da receita não mudam.',
        'O arroz entra pelo peso cru equivalente (rendimento de 2,25, medido em casa). Fontes: TACO (agulhinha), USDA (jasmim e minerais do arroz), CoFID (basmati), sem enriquecimento.',
        'Ovo, frango, alho, óleo, cebola, tomate, gengibre, pimenta, limão e coentro: os mesmos dados dos outros cartões do projeto (USDA). Cebolinha, cenoura, ervilha, repolho, pimentão e vinagre: USDA, cru.',
        'Molho de soja (USDA, shoyu): só energia, macronutrientes, fibra e sódio; os minerais do molho não entram. Ikan bilis: rótulo de um produto de anchova seca, só energia, proteína, gordura e sódio. Camarão: USDA, cru, do tipo que pode ter aditivos para reter umidade (sódio 566 mg por 100 g); sem magnésio, fósforo e vitaminas do complexo B. Kangkung: USDA, cozido. Camarão e ikan bilis variam muito de marca: confira o sódio no rótulo.',
        'Óleo com perfil do óleo de soja; óleo de palma ou de coco (comuns na Malásia) elevam bastante as gorduras saturadas. A conta usa 0,92 g por ml e considera que todo o óleo vai para o prato.',
        'Não mostrei açúcares totais, gordura trans, riboflavina (B2) nem folato, porque faltam dados de alguns ingredientes. Açúcares adicionados: zero. Sem desconto de perdas de vitaminas no fogo.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Vitaminas A, C, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: friedrice ===== */

  });
  splitFamily({
    id: 'arroz', family: 'Arroz',
    meta: { cat: 'Acompanhamentos', tipo: 'Arroz', ativo: 15, pas: 25, main: ['Arroz'], eq: 'Panela ou wok' },
    menuDesc: 'Arroz branco brasileiro com alho e fried rice: uma receita, dois jeitos.',
    lede: 'Arroz em dois jeitos. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'branco', label: 'Arroz branco com alho', short: 'Branco com alho', desc: 'Lavado, refogado no alho e abafado.', r: AR_BRANCO },
      { id: 'fried', label: 'Fried rice', short: 'Fried rice', desc: 'Arroz frio salteado na wok.', r: AR_FRIED }
    ]
  }, [
 {
  "id": "arroz",
  "family": "Arroz branco com alho",
  "v": [
   "branco"
  ],
  "base": [
   "Arroz",
   "Alho",
   "Óleo",
   "Sal",
   "Água"
  ]
 },
 {
  "id": "friedrice",
  "family": "Fried rice (arroz frito)",
  "v": [
   "fried"
  ],
  "base": [
   "Arroz cozido e frio",
   "Ovo",
   "Alho",
   "Cebolinha",
   "Molho de soja"
  ]
 }
]);

})();
