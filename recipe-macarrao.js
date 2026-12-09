/* RECEITA: macarrao — família Macarrão (alho e óleo, massa fresca) · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };

  const ALHO_OLEO = dishOf({
    id: 'alhooleo', per: 100,
    meta: { cat: 'Italiano', tipo: 'Massas', ativo: 15, pas: 0, main: ['Macarrão', 'Alho'], eq: 'Panela e frigideira' },
    title: 'Macarrão alho e óleo', lede: 'Macarrão seco, alho fatiado dourado devagar no azeite e um pouco da água do cozimento para ligar. A força do alho vai de suave a bem forte.',
    amount: { label: 'Macarrão seco', min: 100, max: 1000, step: 100, def: 200, unit: 'g', ticks: ['100 g', '500 g', '1 kg'], presets: [{ label: '1 porção · 100 g', amount: 100 }, { label: '4 porções', amount: 400 }] },
    options: [
      { id: 'alho', label: 'Alho', choices: [{ id: 'a1', label: 'Suave' }, { id: 'a2', label: 'Médio' }, { id: 'a3', label: 'Forte' }, { id: 'a4', label: 'Bem forte' }], def: 'a2' },
      { id: 'azeite', label: 'Azeite', choices: [{ id: 'leve', label: '5 ml por porção' }, { id: 'casa', label: '12 g por porção' }], def: 'leve' },
      { id: 'pic', label: 'Pimenta calabresa', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Com' }], def: 'com' }
    ],
    servings: c => Math.max(1, Math.round(c.q.massa / 100)),
    ing: [
      { id: 'massa', name: 'Macarrão seco (espaguete)', q: 100, n: NUT.macarrao, moist: 10, loss: -1.3 },
      { id: 'alho', name: 'Alho (lahsun)', sub: 'em lâminas finas', q: o => ({ a1: 4, a2: 8, a3: 12, a4: 16 })[o.alho], n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'azeite', name: 'Azeite', q: o => o.azeite === 'casa' ? 12 : 4.6, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'calabresa', name: 'Pimenta calabresa', q: 0.5, when: o => o.pic === 'com', n: NUT.pimentapo, h: () => 'uma pitada' },
      { id: 'salsinha', name: 'Salsinha picada', q: 5, n: NUT.salsinha },
      { id: 'sal', name: 'Sal da água do cozimento', q: 7, eaten: 0.12, noMass: true, n: NUT.sal, moist: 0, key: true, sub: '7 g por litro; a massa absorve só uma parte', h: g => H.ccha(g, 6) }
    ],
    steps: c => {
      const g = c.g, L = Math.max(1, Math.round(c.q.massa / 100));
      return [
        { id: 'agua', title: 'Água da massa', body: '<ul><li>' + L + (L === 1 ? ' litro' : ' litros') + ' de água com ' + g('sal') + ' de sal, em fervura forte.</li></ul>' },
        { id: 'coze', title: 'Cozinhar a massa', body: '<ul><li>Cozinhe 1 minuto a menos que o pacote. Antes de escorrer, guarde 1 xícara da água.</li></ul>', timers: [{ id: 'massa', label: 'Massa (confira o pacote)', secs: 540 }] },
        { id: 'alho', title: 'Dourar o alho', body: '<ul><li>Enquanto a massa cozinha: azeite (' + g('azeite') + ') e alho (' + g('alho') + ') na frigideira <b>fria</b>, fogo baixo.</li><li>Quando as lâminas ficarem douradas claras, uns 4 minutos, desligue' + (c.q.calabresa ? ' e junte a calabresa' : '') + '. Alho escuro amarga.</li></ul>', timers: [{ id: 'alho', label: 'Alho', secs: 240 }] },
        { id: 'liga', title: 'Ligar', body: '<ul><li>Massa escorrida na frigideira, com 3 colheres da água guardada. Mexa 1 minuto em fogo médio até o molho ficar brilhante.</li><li>Salsinha por cima e sirva.</li></ul>' }
      ];
    },
    eatLabel: 'Macarrão consumido', of: 'macarrão pronto', defaultEat: 250,
    fine: ['O macarrão seco ganha cerca de 2,3 vezes o peso cozido. Do sal da água, o cartão conta 12% como absorvido.']
  });
  const FRESCA = dishOf({
    id: 'fresca', per: 100,
    meta: { cat: 'Italiano', tipo: 'Massas', ativo: 40, pas: 30, main: ['Farinha', 'Ovos'], eq: 'Batedeira ou à mão, rolo ou cilindro' },
    title: 'Massa fresca de ovos', lede: 'A massa básica italiana: 100 g de farinha para cada ovo de 55 g. Sova até ficar lisa, descansa e abre fina.',
    amount: { label: 'Farinha', min: 100, max: 1000, step: 100, def: 300, unit: 'g', ticks: ['100 g', '500 g', '1 kg'], presets: [{ label: '2 porções · 200 g', amount: 200 }, { label: '4 porções · 400 g', amount: 400 }] },
    options: [optMetodo('mao'), { id: 'far', label: 'Farinha', choices: [{ id: 'trigo', label: 'Trigo comum' }, { id: 'semola', label: 'Metade sêmola' }], def: 'trigo' }],
    servings: c => Math.max(1, Math.round(((c.q.farinha || 0) + (c.q.semola || 0)) / 100)),
    ing: [
      { id: 'farinha', name: 'Farinha de trigo (maida)', q: o => o.far === 'semola' ? 50 : 100, n: NUT.farinha, moist: 12, loss: -0.4 },
      { id: 'semola', name: 'Sêmola (suji)', q: 50, when: o => o.far === 'semola', n: NUT.semola, moist: 12, loss: -0.4 },
      { id: 'ovo', name: 'Ovo (anda)', q: 55, n: NUT.ovo, h: g => H.un(g, 55, 'ovo', 'ovos') },
      { id: 'sal', name: 'Sal da água do cozimento', q: 7, eaten: 0.08, noMass: true, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) }
    ],
    steps: c => {
      const bat = c.o.metodo === 'bat', g = c.g;
      return [
        { id: 'mistura', title: 'Misturar', body: '<ul>' + (bat ? '<li>Na tigela da batedeira com o <b>gancho</b>: farinha e ovos, velocidade baixa até formar grumos, 1 minuto.</li>' : '<li>Farinha em vulcão na bancada, ovos no centro. Bata os ovos com o garfo e vá puxando a farinha das bordas.</li>') + '<li>Seca demais? 1 colher de água. Grudando? Uma pitada de farinha.</li></ul>' },
        { id: 'sova', title: 'Sovar', body: '<ul><li>' + (bat ? 'Velocidade média-baixa por <b>5 a 6 minutos</b>.' : 'Empurre com a base da mão, dobre e gire, por <b>8 a 10 minutos</b>.') + '</li><li>Pronta quando lisa e, ao apertar, volta devagar.</li></ul>', timers: [{ id: 'sova', label: 'Sova', secs: bat ? 330 : 540 }] },
        { id: 'descansa', title: 'Descansar', body: '<ul><li>Embrulhe em filme e deixe <b>30 minutos</b> fora da geladeira (em cozinha acima de 28 °C, na geladeira, e tire 10 minutos antes de abrir).</li></ul>', timers: [{ id: 'descansa', label: 'Descanso', secs: 1800 }] },
        { id: 'abre', title: 'Abrir e cortar', body: '<ul><li>Abra com rolo ou cilindro até quase ver a mão através. Polvilhe sêmola ou farinha e corte no formato.</li></ul>' },
        { id: 'coze', title: 'Cozinhar', body: '<ul><li>Água fervente com ' + g('sal') + ' de sal por litro. <b>2 a 3 minutos</b>: subiu e ficou al dente, está pronta.</li></ul>', timers: [{ id: 'coze', label: 'Cozimento', secs: 150 }] }
      ];
    },
    eatLabel: 'Massa cozida consumida', of: 'massa cozida, sem molho', defaultEat: 200
  });
  splitFamily({
    id: 'macarrao', family: 'Macarrão',
    meta: { cat: 'Italiano', tipo: 'Massas', ativo: 15, pas: 0, main: ['Macarrão'], eq: 'Panela e frigideira' },
    menuDesc: 'Alho e óleo com 4 forças de alho e massa fresca de ovos, na batedeira ou à mão.',
    lede: 'Macarrão em dois jeitos. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'alhooleo', label: 'Macarrão alho e óleo', short: 'Alho e óleo', desc: 'Suave, médio, forte ou bem forte.', r: ALHO_OLEO },
      { id: 'fresca', label: 'Massa fresca de ovos', short: 'Massa fresca', desc: 'Batedeira ou à mão, descanso e corte.', r: FRESCA }
    ]
  }, [
 {
  "id": "macarrao",
  "family": "Macarrão alho e óleo",
  "v": [
   "alhooleo"
  ],
  "base": [
   "Macarrão",
   "Alho",
   "Azeite"
  ]
 },
 {
  "id": "massafresca",
  "family": "Massa fresca de ovos",
  "v": [
   "fresca"
  ],
  "base": [
   "Farinha (trigo ou sêmola)",
   "Ovos"
  ]
 }
]);

})();
