/* RECEITA: salmao — família Salmão (salmon bake, tarê) · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const SA_TARE = cap(() => {
/* ===== RECEITA: tare — Molho tarê sem mirin ===== */
(function () {
  /* Base para 250 g de molho pronto. Tudo escala pela quantidade escolhida. */
  const BASE = { shoyu: 165, water: 135, sugar: 135, vinegar: 15, starch: 5, starchWater: 25 };

  /* Composição por 100 g de ingrediente. Shoyu, açúcar, vinagre de arroz e amido de milho: USDA (soy sauce, sacarose, rice vinegar, corn starch).
     Açúcar mascavo: estimativa aproximada a partir de "sugars, brown" da USDA. */
  const SHOYU_N = { kcal: 53, carb: 4.93, sugar: 0.4, prot: 8.14, fat: 0.56, sat: 0.1, na: 5637, fiber: 0.8 };
  const SUGAR_N = { kcal: 387, carb: 99.98, sugar: 99.8, addsugar: 99.8 };
  const MASCAVO_N = { kcal: 369, carb: 95, sugar: 88, addsugar: 88 };
  const VINEGAR_N = { kcal: 18, carb: 0.04, na: 5 };
  const STARCH_N = { kcal: 381, carb: 91.27, prot: 0.26, fat: 0.05, fiber: 0.9, na: 9 };

  function compute(st) {
    const o = st.opts, W = st.amount, k = W / 250;
    const on = o.starch === 'on', mascavo = o.sugar === 'mascavo';
    const g = {
      shoyu: Math.round(BASE.shoyu * k), water: Math.round(BASE.water * k),
      sugar: Math.round(BASE.sugar * k), vinegar: Math.round(BASE.vinegar * k),
      starch: on ? Math.round(BASE.starch * k) : 0, starchWater: on ? Math.round(BASE.starchWater * k) : 0
    };
    const pre = g.shoyu + g.water + g.sugar + g.vinegar;
    const evap = pre - (W - g.starch - g.starchWater);
    const sugarName = mascavo ? 'Açúcar mascavo' : 'Açúcar cristal';

    const rows = [
      { name: 'Shoyu', sub: 'entra no início', v: g.shoyu, p: g.shoyu },
      { name: 'Água', sub: 'entra no início', v: g.water, p: g.water },
      { name: sugarName, sub: 'dissolver antes de ferver', v: g.sugar, p: g.sugar },
      { name: 'Vinagre de arroz', sub: 'entra no início', v: g.vinegar, p: g.vinegar, h: spoon(g.vinegar / 15, 'colher de sopa', 'colheres de sopa') }
    ];
    if (on) {
      rows.push({ name: 'Amido de milho', sub: 'dissolvido na água fria, no fim', v: g.starch, p: g.starch });
      rows.push({ name: 'Água fria (para o amido)', sub: 'no fim, junto com o amido', v: g.starchWater, p: g.starchWater });
    }
    const raw = pre + g.starch + g.starchWater;

    return {
      W, g, sugarKind: mascavo ? 'mascavo' : 'white', rows, lots: 1,
      totalRow: { name: 'Total de ingredientes', v: raw, p: raw },
      tableNote: 'Pesos crus. Depois da redução, o molho pronto pesa ' + nf0.format(W) + ' g.',
      tiles: [
        { k: 'Peso final da panela', v: nf0.format(W) + ' g', s: 'panela vazia + ' + nf0.format(W) + ' g' },
        { k: 'Água que evapora', v: nf0.format(evap) + ' g', s: 'na redução, em fogo baixo' }
      ],
      verdict: { cls: 'good', pill: 'Tranquilo', title: 'Cabe em panela pequena',
        desc: 'Até 500 g, uma panela de 2 L de fundo largo basta. Panela larga evapora mais rápido.' },
      steps: [
        { id: 'pesar', title: 'Pesar a panela vazia', body:
          '<ul><li>Coloque a panela vazia na balança e anote o peso. Esse é o ponto de partida.</li>' +
          '<li>Ponto final: o peso da panela vazia mais <b>' + nf0.format(W) + ' g</b>.</li></ul>' },
        { id: 'misturar', title: 'Misturar frio', body:
          '<ul><li>Na panela, coloque <b>' + nf0.format(g.shoyu) + ' g</b> de shoyu, <b>' + nf0.format(g.water) + ' g</b> de água, <b>' + nf0.format(g.sugar) + ' g</b> de ' + sugarName.toLowerCase() + ' e <b>' + nf0.format(g.vinegar) + ' g</b> de vinagre de arroz.</li>' +
          '<li>Mexa com colher, sem ferver, até o açúcar dissolver.</li></ul>' },
        { id: 'ferver', title: 'Ferver e baixar o fogo', body:
          '<ul><li>Fogo médio até fervura plena: bolhas na superfície inteira, não só nas laterais.</li>' +
          '<li>Depois baixe para fogo baixo, com bolhinhas pequenas e constantes. Fervura forte queima o açúcar.</li></ul>' },
        { id: 'reduzir', title: 'Reduzir', body:
          '<ul><li>Mexa a cada 2 ou 3 minutos, raspando o fundo e as laterais.</li>' +
          '<li>Se espumar, mexa e abaixe mais o fogo.</li>' +
          '<li>Pese aos 10 minutos e depois a cada 3 minutos.</li></ul>',
          timers: [{ id: 'reduzir', label: 'Redução (referência, confira pelo peso)', secs: 900 }] },
        { id: 'amido', title: on ? 'Amido para dar brilho' : 'Amido (não usado nesta versão)', body: on
          ? '<ul><li>Misture <b>' + nf0.format(g.starch) + ' g</b> de amido com <b>' + nf0.format(g.starchWater) + ' g</b> de água fria até não sobrar pó.</li>' +
            '<li>Junte ao molho em fio, mexendo, ferva 1 minuto e retire do fogo.</li></ul>'
          : '<ul><li>Esta versão não leva amido. Para mais brilho e textura, marque “Com” em Amido de milho, acima.</li></ul>' },
        { id: 'ponto', title: 'Conferir o ponto', body:
          '<ul><li>Pronto quando a balança marcar panela vazia mais <b>' + nf0.format(W) + ' g</b>.</li>' +
          '<li>Ou pingue uma gota numa colher fria: se engrossar e brilhar, está pronto.</li>' +
          '<li>Passou do ponto? Junte água aos poucos e ferva por 1 minuto.</li></ul>' },
        { id: 'guardar', title: 'Esfriar e guardar', body:
          '<ul><li>Deixe esfriar fora do fogo. Ele engrossa ao esfriar.</li>' +
          '<li>Guarde em pote fechado na geladeira por até 1 mês.</li></ul>' +
          '<p class="tip">Para o seu plano alimentar, sirva em fio por cima, sem mergulhar a barrinha.</p>' }
      ]
    };
  }

  RECIPES.push({
    id: 'tare',
    title: 'Molho tarê sem mirin',
    menuDesc: 'De 100 g a 500 g, para servir à mesa com o salmon bake.',
    lede: 'Molho adocicado feito com shoyu, açúcar, água e vinagre de arroz, reduzido até o ponto. Escolha a quantidade e o peso final da panela mostra quando parar.',
    amount: {
      label: 'Quantidade de molho pronto',
      min: 100, max: 500, step: 50, def: 250, unit: 'g',
      ticks: ['100 g', '250 g', '500 g'],
      presets: [{ label: '150 g', amount: 150 }, { label: '250 g', amount: 250 }, { label: '500 g', amount: 500 }]
    },
    options: [
      { id: 'sugar', label: 'Açúcar', choices: [{ id: 'white', label: 'Cristal' }, { id: 'mascavo', label: 'Mascavo' }], def: 'white' },
      { id: 'starch', label: 'Amido de milho (brilho)', choices: [{ id: 'off', label: 'Sem' }, { id: 'on', label: 'Com' }], def: 'off' }
    ],
    compute,
    notes: [
      'Sem mirin: o açúcar e a água dão o doce; o vinagre de arroz tira o excesso de doçura e equilibra.',
      'A conta é pelo peso: a panela vazia mais o peso final. Ele engrossa ao esfriar, então não passe do ponto.',
      'O sódio é o ponto de atenção: o shoyu concentra o sal na redução. Use em fio, em pouca quantidade.'
    ],
    nutri: {
      eatLabel: 'Tarê consumido',
      of: 'tarê',
      intro: 'Informe as gramas de tarê que você vai usar. A informação nutricional se calcula na hora.',
      defaultEat: 15,
      options: [],
      hide: ['trans', 'mono', 'poly', 'chol', 'ca', 'fe', 'mg', 'p', 'k', 'zn', 'cu', 'mn', 'b1', 'b2', 'b3', 'b6', 'fol'],
      chips(c) {
        return [
          { label: '1 colher de chá · 5 g', g: 5 },
          { label: '1 colher de sopa · 15 g', g: 15 },
          { label: '1 porção no salmão · 30 g', g: 30 }
        ];
      },
      mix(c) {
        const mas = c.sugarKind === 'mascavo';
        return {
          comps: [
            { g: c.g.shoyu, moist: 60, n: SHOYU_N },
            { g: c.g.water, moist: 100 },
            { g: c.g.sugar, moist: mas ? 6 : 0, n: mas ? MASCAVO_N : SUGAR_N },
            { g: c.g.vinegar, moist: 95, n: VINEGAR_N },
            { g: c.g.starch, moist: 12, n: STARCH_N },
            { g: c.g.starchWater, moist: 100 }
          ],
          cookedG: c.W
        };
      },
      fine: [
        'Peso final: o molho pronto pesa o que você escolheu. A conta assume que toda a água que sai é a que evapora na redução. Sem desconto de perdas de nutrientes.',
        'Shoyu, açúcar cristal, vinagre de arroz e amido de milho: USDA. Açúcar mascavo: estimativa aproximada, pois a composição varia bastante por marca.',
        'Shoyu light tem menos sódio que o comum; a faixa varia por marca. Se o seu rótulo trouxer o valor, use-o como referência.',
        'Minerais e vitaminas não foram calculados e estão ocultos na tabela.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: tare ===== */

  });

  const SALMON = dishOf({
    id: 'bake', per: 700,
    meta: { cat: 'Japonês', tipo: 'Peixes', ativo: 60, pas: 75, main: ['Salmão', 'Arroz japonês'], eq: 'Frigideira antiaderente e assadeira 25×35 cm' },
    title: 'Salmon bake com nori', lede: 'Arroz de sushi prensado, creme de iogurte drenado, cubos de salmão dourados na frigideira, pele crocante e nori. Como você fez com 700 g de salmão com pele: cerca de 70 barrinhas de 5×2 cm.',
    amount: { label: 'Salmão com pele', min: 300, max: 2000, step: 100, def: 700, unit: 'g', ticks: ['300 g', '1,1 kg', '2 kg'], presets: [{ label: '700 g · como fiz', amount: 700 }, { label: '1,4 kg', amount: 1400 }] },
    options: [{ id: 'sal', label: 'Sal e shoyu', choices: [{ id: 'casa', label: 'Como fiz' }, { id: 'menos', label: 'Metade (meta de sódio)' }], def: 'menos' }],
    servings: c => Math.max(1, Math.round(c.q.salmao / 100)),
    ing: [
      { id: 'arroz', name: 'A · Arroz japonês cru', q: 560, n: NUT.arrozjapones, moist: 12, loss: -1.1 },
      { id: 'aguaarroz', name: 'A · Água do arroz', q: 665, loss: 0.9, moist: 100, n: {} },
      { id: 'vinagre', name: 'B · Vinagre de arroz', q: 91, n: NUT.vinagre, moist: 94 },
      { id: 'acucar', name: 'B · Açúcar', q: 42, n: NUT.acucar, moist: 0 },
      { id: 'salarroz', name: 'B · Sal', q: o => o.sal === 'casa' ? 7 : 3.5, n: NUT.sal, moist: 0 },
      { id: 'salpele', name: 'C · Sal da pele', q: 1, n: NUT.sal, moist: 0, sub: 'a pele vem do próprio salmão' },
      { id: 'salmao', name: 'D · Filé de salmão com pele', q: 700, loss: 0.2, n: NUT.salmao, sub: 'a pele sai para o grupo C' },
      { id: 'shoyu', name: 'D · Shoyu light', q: o => o.sal === 'casa' ? 35 : 18, n: NUT.shoyu, eaten: 0.7, sub: 'no salmão cru; o que sobra na tigela é descartado' },
      { id: 'oleogergelim', name: 'D · Óleo de gergelim puro', q: 7, n: NUT.oleogergelim, oil: true, sub: 'só no fim, no salmão pronto' },
      { id: 'iogurte', name: 'E · Iogurte drenado 48 a 72 h', q: 210, n: NUT.iogurtedrenado },
      { id: 'saliog', name: 'E · Sal do creme', q: o => o.sal === 'casa' ? 2 : 1, n: NUT.sal, moist: 0 },
      { id: 'acuiog', name: 'E · Açúcar do creme', q: 2, n: NUT.acucar, moist: 0 },
      { id: 'cebolinha', name: 'F · Cebolinha picada', q: 35, n: NUT.cebolinha },
      { id: 'gergelimb', name: 'F · Gergelim branco', q: 14, n: NUT.gergelim },
      { id: 'gergelimp', name: 'F · Gergelim preto torrado', q: 14, n: NUT.gergelim },
      { id: 'nori', name: 'G · Nori torrado', q: 49, n: NUT.nori, moist: 5, h: g => H.un(g, 2.7, 'folha', 'folhas') }
    ],
    verdicts: c => { const tr = Math.ceil(c.q.salmao / 700 - 0.05); return tr > 1 ? [{ cls: 'warn', pill: 'Mais de uma assadeira', title: tr + ' assadeiras de 25×35 cm', desc: 'Camada de arroz de 2 a 2,5 cm em cada.' }] : []; },
    tiles: c => [{ k: 'Rende', v: '≈ ' + nf0.format(c.q.salmao / 10) + ' barrinhas', s: '5×2 cm · ' + c.serv + ' porções de 10' }, { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.protP) + ' g de proteína · ' + nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => {
      const g = c.g, lev = Math.max(1, Math.ceil(c.q.salmao * 0.88 / 250));
      return [
        { id: 'arroz', title: '1. Arroz (A)', body: '<ul><li>Lave ' + g('arroz') + ' de arroz até a água sair quase clara. Escorra.</li><li>Cozinhe com ' + g('aguaarroz') + ' de água, tampado: ferveu, fogo mínimo por <b>15 minutos</b> sem abrir. Desligue e descanse tampado <b>10 minutos</b>.</li></ul>', timers: [{ id: 'arroz', label: 'Arroz', secs: 900 }, { id: 'arrozdesc', label: 'Descanso', secs: 600 }] },
        { id: 'tempero', title: '2. Tempero do arroz (B)', body: '<ul><li>Aqueça o vinagre (' + g('vinagre') + ') com açúcar (' + g('acucar') + ') e sal (' + g('salarroz') + ') só até dissolver.</li><li>Regue o arroz numa tigela larga e misture em cortes, sem amassar. Pano úmido por cima, <b>30 minutos</b> em temperatura ambiente. Não leve à geladeira. Faça os passos 3 a 6 enquanto isso.</li></ul>', timers: [{ id: 'esfria', label: 'Arroz esfriando', secs: 1800 }] },
        { id: 'creme', title: '3. Creme de iogurte (E)', body: '<ul><li>Iogurte drenado (' + g('iogurte') + ') com sal (' + g('saliog') + ') e açúcar (' + g('acuiog') + '). Fora da geladeira, para espalhar fácil.</li></ul>' },
        { id: 'corta', title: '4. Pele fora e cubos (D)', body: '<ul><li>Filé com a pele para baixo: passe a faca rente e puxe a pele. Guarde para o passo 5.</li><li>Cubos de 1,5 a 2 cm misturados com o shoyu (' + g('shoyu') + '). <b>Ainda sem o óleo de gergelim.</b></li></ul>' },
        { id: 'pele', title: '5. Pele crocante (C)', body: '<ul><li>Raspe a carne que sobrou, seque e corte em tiras de 3 cm.</li><li>Frigideira antiaderente <b>fria</b>, sem óleo, lado de fora para baixo, sal (' + g('salpele') + '). Fogo médio, pressionando no começo: <b>6 a 10 minutos</b>, vire, mais 1 a 2.</li><li>Escorra no papel. Descarte a gordura e limpe a frigideira.</li></ul>', timers: [{ id: 'pele', label: 'Pele', secs: 480 }] },
        { id: 'salmao', title: '6. Salmão na frigideira (D)', body: '<ul><li>Escorra o shoyu da tigela. Frigideira seca, fogo médio-alto.</li><li>Doure em <b>' + lev + (lev === 1 ? ' leva' : ' levas') + '</b>, cubos espaçados, 1 minuto de cada lado. Limpe a frigideira entre as levas.</li><li>Tudo numa tigela: regue com o óleo de gergelim (' + g('oleogergelim') + ') e misture com cuidado.</li></ul>' },
        { id: 'monta', title: '7. Montar (E e F)', body: '<ul><li>Assadeira forrada com filme. Arroz frio prensado com as mãos molhadas, 2 a 2,5 cm.</li><li>Creme em camada fina, salmão pressionado de leve, cebolinha (' + g('cebolinha') + ') e os gergelins.</li></ul>' },
        { id: 'gela', title: '8. Gelar', body: '<ul><li>Coberto, <b>30 a 40 minutos</b> na geladeira. Não passe de 1 hora: o arroz endurece.</li></ul>', timers: [{ id: 'gela', label: 'Geladeira', secs: 2100 }] },
        { id: 'serve', title: '9. Cortar e servir (G)', body: '<ul><li>Desenforme pelo filme. Faca molhada, barrinhas de 5×2 cm.</li><li>Nori em quartos: nori na mão, barrinha, pele crocante e um fio de tarê.</li></ul>' }
      ];
    },
    eatLabel: 'Salmon bake consumido', of: 'salmon bake (sem tarê)', defaultEat: 250,
    fine: ['Do shoyu do salmão, o cartão conta 70% (o resto fica na tigela). O tarê não está incluído: some à parte.']
  });
  splitFamily({
    id: 'salmao', family: 'Salmão',
    meta: { cat: 'Japonês', tipo: 'Peixes', ativo: 60, pas: 75, main: ['Salmão'], eq: 'Frigideira' },
    menuDesc: 'Salmon bake com nori na frigideira e o molho tarê sem mirin.',
    lede: 'Salmão e o seu molho. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'bake', label: 'Salmon bake com nori', short: 'Salmon bake', desc: 'Arroz prensado, iogurte drenado, salmão e pele crocante.', r: SALMON },
      { id: 'tare', label: 'Molho tarê sem mirin', short: 'Tarê', desc: 'Reduzido até o peso certo da panela.', r: SA_TARE }
    ]
  }, [
 {
  "id": "salmao",
  "family": "Salmon bake com nori",
  "v": [
   "bake"
  ],
  "base": [
   "Arroz japonês temperado",
   "Salmão",
   "Creme (iogurte drenado)",
   "Nori"
  ]
 },
 {
  "id": "tare",
  "family": "Molho tarê",
  "v": [
   "tare"
  ],
  "base": [
   "Shoyu",
   "Açúcar",
   "Água"
  ]
 }
]);

})();
