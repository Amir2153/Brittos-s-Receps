/* RECEITA: gajarmatar — família Gajar matar · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };

  const GAJAR = dishOf({
    id: 'gajarmatar', per: 1,
    meta: { cat: 'Indiano', tipo: 'Legumes', ativo: 15, pas: 20, main: ['Cenoura', 'Ervilha'], eq: 'Kadai' },
    title: 'Gajar matar sukhi', lede: 'O coringa do dia: cenoura e ervilha secas na kadai com jeera, gengibre e masalas, 5 ml de óleo por porção. Base por porção (≈ 330 g pronta): 200 g de cenoura e 100 g de ervilha.',
    amount: { label: 'Porções', min: 1, max: 10, step: 1, def: 2, unit: 'porções', ticks: ['1', '5', '10'], presets: [{ label: '1 porção', amount: 1 }, { label: '4 porções · lote', amount: 4 }] },
    options: [{ id: 'soya', label: 'Soya chunks', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Com 25 g por porção' }], def: 'sem' },
      { id: 'ervilha', label: 'Ervilha', choices: [{ id: 'cong', label: 'Congelada' }, { id: 'fresca', label: 'Fresca' }], def: 'cong' }],
    servings: c => c.amount,
    ing: [
      { id: 'cenoura', name: 'Cenoura (gajar)', sub: 'em cubos de 1 cm', q: 200, loss: 0.1, n: NUT.cenoura },
      { id: 'ervilha', name: 'Ervilha (matar)', q: 100, n: NUT.ervilha },
      { id: 'soya', name: 'Soya chunks', q: 25, when: o => o.soya === 'com', n: NUT.soya, moist: 8, loss: -1.5, sub: 'hidratados em água quente 10 min e espremidos' },
      { id: 'cebola', name: 'Cebola (pyaz)', q: 50, loss: 0.5, n: NUT.cebola },
      { id: 'tomate', name: 'Tomate (tamatar)', q: 60, loss: 0.3, n: NUT.tomate },
      { id: 'oleo', name: 'Óleo (tel)', q: 4.6, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'jeera', name: 'Cominho em grão (jeera)', q: 1, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'gengibre', name: 'Gengibre (adrak)', q: 5, n: NUT.gengibre },
      { id: 'alho', name: 'Alho (lahsun)', q: 5, n: NUT.alho },
      { id: 'haldi', name: 'Haldi', q: 1, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'dhania', name: 'Coentro em pó (dhania powder)', q: 2, n: NUT.dhania, h: g => H.ccha(g, 2) },
      { id: 'garam', name: 'Garam masala', q: 0.5, n: NUT.garammasala, h: () => 'uma pitada' },
      { id: 'sal', name: 'Sal (namak)', q: 0.6, n: NUT.sal, moist: 0, key: true, sub: 'ervilha congelada com sal? diminua' },
      { id: 'coentro', name: 'Coentro fresco (hara dhania)', q: 5, n: NUT.coentro }
    ],
    steps: c => {
      const g = c.g, s = [];
      if (c.q.soya) s.push({ id: 'soya', title: 'Hidratar a soya', body: '<ul><li>Soya chunks (' + g('soya') + ') em água quente por <b>10 minutos</b>. Esprema bem.</li></ul>', timers: [{ id: 'soya', label: 'Soya', secs: 600 }] });
      s.push({ id: 'tadka', title: 'Jeera e refogado', body: '<ul><li>Kadai em fogo médio com o óleo (' + g('oleo') + '). Jeera até chiar.</li><li>Cebola até ficar macia, 4 minutos; gengibre e alho, 1 minuto; tomate até desmanchar.</li></ul>', timers: [{ id: 'tadka', label: 'Refogado', secs: 360 }] });
      s.push({ id: 'masala', title: 'Masalas', body: '<ul><li>Haldi e dhania com 1 colher de água. Mexa 30 segundos.</li></ul>' });
      s.push({ id: 'legumes', title: 'Cenoura e ervilha', body: '<ul><li>Junte a cenoura (' + g('cenoura') + ')' + (c.q.soya ? ', a soya' : '') + ' e o sal. Tampe e cozinhe em fogo baixo <b>8 minutos</b>, mexendo uma vez. Sem água: o vapor da cenoura basta.</li><li>Junte a ervilha (' + g('ervilha') + ') e mais <b>5 minutos</b> tampado.</li></ul>', timers: [{ id: 'cenoura', label: 'Cenoura', secs: 480 }, { id: 'ervilha', label: 'Ervilha', secs: 300 }] });
      s.push({ id: 'fim', title: 'Finalizar', body: '<ul><li>Destampe, garam masala, 1 minuto em fogo médio para secar. Coentro por cima.</li></ul>' });
      return s;
    },
    eatLabel: 'Gajar matar consumido', of: 'gajar matar pronto', defaultEat: 330,
    fine: ['Quantidades reconstruídas da conversa de setembro (≈ 250 kcal e ≈ 395 mg de sódio por porção). Confira com o que você usa e edite na tabela.']
  });
  RECIPES.push(familyOf({
    id: 'gajarmatar', family: 'Gajar matar',
    meta: { cat: 'Indiano', tipo: 'Legumes', ativo: 15, pas: 20, main: ['Cenoura', 'Ervilha'], eq: 'Kadai' },
    menuDesc: 'O coringa do dia: cenoura e ervilha secas, com ou sem soya chunks.',
    lede: GAJAR.lede, variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [{ id: 'sukhi', label: 'Gajar matar sukhi', short: 'Sukhi', desc: 'Seco, na kadai.', r: GAJAR }]
  }));

})();
