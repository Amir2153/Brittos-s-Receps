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
