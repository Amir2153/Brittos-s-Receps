/* RECEITA: roti — família Roti · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };

  const ROTI = dishOf({
    id: 'roti', per: 1,
    meta: { cat: 'Indiano', tipo: 'Pães', ativo: 25, pas: 20, main: ['Atta'], eq: 'Tawa' },
    title: 'Roti (chapati)', lede: 'Só atta e água: 30 g de farinha e 20 g de água por roti. Escolha quantos rotis e a farinha se ajusta.',
    amount: { label: 'Rotis', min: 1, max: 30, step: 1, def: 10, unit: 'rotis', ticks: ['1', '15', '30'], presets: [{ label: '6 rotis', amount: 6 }, { label: '10 rotis', amount: 10 }, { label: '20 rotis', amount: 20 }] },
    options: [optMetodo('mao'), { id: 'sal', label: 'Sal', choices: [{ id: 'sem', label: 'Sem' }, { id: 'pitada', label: 'Uma pitada' }], def: 'sem' }, { id: 'liq', label: 'Líquido da massa', choices: [{ id: 'agua', label: 'Água' }, { id: 'soro', label: 'Soro do iogurte + água' }], def: 'agua' }],
    servings: c => Math.max(1, Math.round(c.amount / 2)), naCheck: true,
    ing: [
      { id: 'atta', name: 'Farinha integral (atta)', q: 30, n: NUT.atta, moist: 11 },
      { id: 'soro', name: 'Soro do iogurte, morno', sub: 'toque no número e digite quantos ml você tem (1 ml ≈ 1 g); a água completa o resto', q: 20 / 0.93, when: o => o.liq === 'soro', loss: 0.6, moist: 93, n: window.SORO_IOG_N || { kcal: 24, carb: 5.1, sugar: 5.1, prot: 0.76, fat: 0.09, na: 48, ca: 103, mg: 10, p: 78, k: 143, zn: 0.43, b2: 0.14 }, h: g => H.ml(g) },
      { id: 'agua', name: 'Água morna (pani)', q: (o, st) => { if (o.liq !== 'soro') return 20; const k = st.amount || 1; if (st.soroW != null && isFinite(st.soroW)) return Math.max(0, Number(st.soroW) / k); const sv = st.ov && st.ov.soro != null ? Number(st.ov.soro) : 20 / 0.93 * k; return Math.max(0, 20 - sv * 0.93 / k); }, loss: 0.6, moist: 100, n: {}, h: g => H.ml(g) },
      { id: 'sal', name: 'Sal (namak)', q: 0.2, when: o => o.sal === 'pitada', n: NUT.sal, moist: 0 }
    ],
    tiles: c => [{ k: 'Rende', v: c.amount + (c.amount === 1 ? ' roti' : ' rotis'), s: 'de ≈ ' + nf0.format(c.cooked / c.amount) + ' g, 15 a 18 cm' }, { k: 'Por roti', v: nf0.format(c.n.kcal * c.cooked / c.amount / 100) + ' kcal', s: nf0.format(c.n.prot * c.cooked / c.amount / 100) + ' g de proteína · ' + nf0.format(c.n.fiber * c.cooked / c.amount / 100) + ' g de fibra' }],
    steps: c => {
      const bat = c.o.metodo === 'bat', g = c.g;
      const liq = c.q.soro > 0.5 ? 'soro (' + g('soro') + ')' + (c.q.agua > 0.5 ? ' e água (' + g('agua') + ')' : '') : 'água';
      return [
        { id: 'massa', title: 'Massa', body: '<ul>' + (bat ? '<li>Batedeira com o <b>gancho</b>: atta (' + g('atta') + ') e ' + liq + ' em fio, velocidade baixa, até formar bola, 2 minutos.</li><li>Velocidade média por <b>4 minutos</b>.</li>' : '<li>Atta (' + g('atta') + ') na parat ou tigela. ' + liq.charAt(0).toUpperCase() + liq.slice(1) + ' aos poucos, misturando com os dedos.</li><li>Sove por <b>6 a 8 minutos</b> até ficar macia e lisa.</li>') + '<li>A atta da Malásia pode pedir 1 ou 2 colheres a mais ou a menos de água.</li></ul>', timers: [{ id: 'sova', label: 'Sova', secs: bat ? 240 : 420 }] },
        { id: 'descansa', title: 'Descansar', body: '<ul><li>Coberta com pano úmido, <b>20 minutos</b>.</li></ul>', timers: [{ id: 'descansa', label: 'Descanso', secs: 1200 }] },
        { id: 'abre', title: 'Bolinhas e abrir', body: '<ul><li>Divida em ' + c.amount + ' bolinhas de cerca de ' + nf0.format((c.q.atta + (c.q.agua || 0) + (c.q.soro || 0)) / c.amount) + ' g.</li><li>Abra com o rolo, polvilhando atta, em discos de 15 a 18 cm.</li></ul>' },
        { id: 'tawa', title: 'Na tawa', body: '<ul><li>Tawa em fogo médio-alto. Roti 30 segundos até bolhinhas, vire, mais 1 minuto.</li><li>Vire de novo e pressione as bordas com pano para inflar, ou passe direto na chama por alguns segundos.</li></ul>', timers: [{ id: 'tawa', label: 'Um roti', secs: 90 }] }
      ];
    },
    eatLabel: 'Roti consumido', of: 'roti', defaultEat: 80, chips: c => { const r = Math.round(c.cooked / c.amount); return [{ label: '1 roti · ' + r + ' g', g: r }, { label: '2 rotis · ' + r * 2 + ' g', g: r * 2 }, { label: '3 rotis · ' + r * 3 + ' g', g: r * 3 }]; }
  });
  RECIPES.push(familyOf({
    id: 'roti', family: 'Roti',
    meta: { cat: 'Indiano', tipo: 'Pães', ativo: 25, pas: 20, main: ['Atta'], eq: 'Tawa' },
    menuDesc: 'Roti de atta e água, na batedeira ou à mão, de 1 a 30.',
    lede: ROTI.lede, variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [{ id: 'chapati', label: 'Roti (chapati)', short: 'Chapati', desc: 'Atta e água, na tawa.', r: ROTI }]
  }));


})();
