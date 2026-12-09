/* RECEITA: pakora — família Pakora · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  /* Pakora: massa de besan ditada em 20/09/2026 (500 g de besan, 50 g de coentro, 1 g de garam masala, 0,5 g de pimenta, 1 g de dhania, 10 g de sal, 270 g de água). */
  const pakoraOf = orig => dishOf({
    id: orig ? 'original' : 'casa', per: 100,
    meta: { cat: 'Indiano', tipo: 'Petiscos', ativo: 30, pas: 30, main: ['Besan'], eq: 'Air fryer, forno ou kadai' },
    title: orig ? 'Pakora original' : 'Pakora da casa',
    lede: orig ? 'A massa da casa com pimenta verde, jeera e mais pimenta vermelha (3 g para 500 g de besan).' : 'Massa de besan com coentro e masalas suaves, como foi feita em casa. Escolha o recheio e como vai cozinhar.',
    amount: { label: 'Besan', min: 100, max: 1000, step: 100, def: 500, unit: 'g', ticks: ['100 g', '500 g', '1 kg'], presets: [{ label: '500 g · como fiz', amount: 500 }, { label: '200 g', amount: 200 }] },
    options: [
      { id: 'recheio', label: 'Recheio', choices: [{ id: 'cebola', label: 'Cebola' }, { id: 'palak', label: 'Palak' }, { id: 'batata', label: 'Batata' }], def: 'cebola' },
      { id: 'cozer', label: 'Como cozinhar', choices: [{ id: 'air', label: 'Air fryer' }, { id: 'forno', label: 'Forno' }, { id: 'frita', label: 'Frita a 180 °C' }], def: 'air' },
      optMetodo('mao')
    ],
    servings: c => Math.max(1, Math.round(c.q.besan / 50)),
    ing: [
      { id: 'besan', name: 'Farinha de grão-de-bico (besan)', q: 100, n: NUT.besan, moist: 10 },
      { id: 'agua', name: 'Água (pani)', q: 54, loss: 0.55, moist: 100, n: {} },
      { id: 'coentro', name: 'Coentro fresco (hara dhania)', q: 10, n: NUT.coentro, sub: 'bem picado' },
      { id: 'garam', name: 'Garam masala', q: 0.2, n: NUT.garammasala },
      { id: 'pimenta', name: 'Pimenta vermelha em pó (lal mirch)', q: orig ? 0.6 : 0.1, n: NUT.pimentapo },
      { id: 'dhania', name: 'Coentro em pó (dhania powder)', q: 0.2, n: NUT.dhania },
      orig ? { id: 'mirch', name: 'Pimenta verde (hari mirch)', q: 2, n: NUT.pimentaverde, sub: 'picada' } : null,
      orig ? { id: 'jeera', name: 'Cominho em grão (jeera)', q: 1, n: NUT.cominho } : null,
      { id: 'sal', name: 'Sal (namak)', q: 2, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'cebola', name: 'Cebola em fatias finas', q: 150, when: o => o.recheio === 'cebola', loss: 0.4, n: NUT.cebola },
      { id: 'palak', name: 'Folhas de palak', q: 60, when: o => o.recheio === 'palak', loss: 0.3, n: NUT.palak },
      { id: 'batata', name: 'Batata (aloo) em lâminas de mandolina', q: 150, when: o => o.recheio === 'batata', loss: 0.3, n: NUT.batata, sub: 'de molho para tirar o amido, escorrida' },
      { id: 'oleo', name: 'Óleo', q: o => ({ air: 4.6, forno: 4.6, frita: 25 })[o.cozer], n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) }
    ].filter(Boolean),
    verdicts: c => { const v = []; if (c.o.cozer === 'frita') v.push({ cls: 'warn', pill: 'Fora do programa', title: 'Fritura por imersão', desc: 'A massa absorve óleo. Para o programa, use air fryer ou forno.' }); if (c.o.recheio === 'batata') v.push({ cls: 'warn', pill: 'Fora do programa', title: 'Batata (aloo)', desc: 'O programa pede sem batata: cebola ou palak no lugar.' }); return v; },
    steps: c => {
      const g = c.g, s = [], bat = c.o.metodo === 'bat';
      if (c.q.batata) s.push({ id: 'batata', title: 'Batata', body: '<ul><li>Lâminas finas na mandolina, de molho em água 15 minutos para tirar o amido. Escorra e seque bem.</li></ul>', timers: [{ id: 'molho', label: 'Molho da batata', secs: 900 }] });
      s.push({ id: 'massa', title: 'Massa', body: '<ul><li>' + (bat ? 'Batedeira com o batedor de arame, velocidade média, <b>2 minutos</b>: besan, masalas, sal e a água em fio, até ficar homogênea e aerada.' : 'Numa tigela, besan, masalas e sal. Junte a água aos poucos batendo com o fouet, <b>3 a 4 minutos</b>, até ficar lisa e aerada.') + '</li><li>Misture o coentro' + (c.q.mirch ? ', a pimenta verde e o jeera' : '') + ' por último, com colher.</li></ul>' });
      s.push({ id: 'passa', title: 'Passar na massa', body: '<ul><li>Mergulhe ' + (c.q.cebola ? 'a cebola (misture as fatias na massa e pegue montinhos)' : c.q.palak ? 'cada folha de palak' : 'cada lâmina de batata') + ', escorra o excesso.</li></ul>' });
      if (c.o.cozer === 'air') s.push({ id: 'cozer', title: 'Air fryer', body: '<ul><li>Cesto untado com papel e parte do óleo (' + g('oleo') + ' ao todo); borrife o resto por cima.</li><li>180 °C por <b>8 minutos</b>, vire, mais <b>4 a 6</b>, até dourar. Em levas, sem amontoar.</li></ul>', timers: [{ id: 'lado1', label: 'Primeiro lado', secs: 480 }, { id: 'lado2', label: 'Segundo lado', secs: 300 }] });
      else if (c.o.cozer === 'forno') s.push({ id: 'cozer', title: 'Forno', body: '<ul><li>Assadeira com papel-manteiga untado com parte do óleo (' + g('oleo') + ' ao todo).</li><li>220 °C por <b>12 minutos</b>, vire, mais <b>8</b>.</li>' + FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 a 15 min' }, { f: 'Primeiro lado', T: 220, r: 'b', min: '12 min' }, { f: 'Virar e dourar', T: 220, r: 'cb', min: '8 min' }], { grade: 'do meio', nota: 'Só a de baixo no começo deixa a base crocante sem queimar o topo.' }) + '</ul>', timers: [{ id: 'lado1', label: 'Primeiro lado', secs: 720 }, { id: 'lado2', label: 'Segundo lado', secs: 480 }] });
      else s.push({ id: 'cozer', title: 'Fritar', body: '<ul><li>Óleo a 180 °C na kadai. Frite poucas por vez, virando, até dourar dos dois lados, 3 a 4 minutos.</li><li>Escorra no papel. O cartão conta ' + g('oleo') + ' de óleo absorvido.</li></ul>', timers: [{ id: 'frita', label: 'Leva', secs: 210 }] });
      return s;
    },
    eatLabel: 'Pakora consumida', of: 'pakora pronta', defaultEat: 100
  });
  RECIPES.push(familyOf({
    id: 'pakora', family: 'Pakora',
    meta: { cat: 'Indiano', tipo: 'Petiscos', ativo: 30, pas: 30, main: ['Besan'], eq: 'Air fryer, forno ou kadai' },
    menuDesc: 'Massa de besan da casa e a original com mirch e jeera; cebola, palak ou batata; air fryer, forno ou frita.',
    lede: 'Pakora em duas massas. Escolha a variação, o recheio e como vai cozinhar.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'casa', label: 'Pakora da casa', short: 'Da casa', desc: 'Coentro e masalas suaves.', r: pakoraOf(false) },
      { id: 'original', label: 'Pakora original', short: 'Original', desc: 'Com pimenta verde, jeera e mais pimenta.', r: pakoraOf(true) }
    ]
  }));

})();
