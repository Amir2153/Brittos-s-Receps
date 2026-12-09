/* RECEITA: nv9grecia — 3 pratos gregos novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;

  const GEMISTA = dishOf({
    id: 'gemista', per: 1500,
    meta: { cat: 'Grega e portuguesa', tipo: 'Legumes recheados', ativo: 35, pas: 70, main: ['Pimentão', 'Tomate', 'Arroz'], eq: 'Forno elétrico' },
    title: 'Gemista',
    lede: 'Tomates e pimentões recheados com arroz, a polpa do tomate, cebola, hortelã, salsinha e carne moída opcional, assados no forno até caramelizar. Base: 1,5 kg de legumes (5 tomates e 5 pimentões) para 5 porções.',
    amount: { label: 'Tomates e pimentões inteiros', min: 750, max: 4500, step: 250, def: 1500, unit: 'g', ticks: ['750 g', '2,5 kg', '4,5 kg'], presets: [{ label: '1,5 kg · 10 unidades', amount: 1500 }] },
    options: [{ id: 'carne', label: 'Recheio', choices: [{ id: 'carne', label: 'Arroz com carne moída' }, { id: 'veg', label: 'Só arroz e ervas' }], def: 'carne' }],
    servings: c => Math.max(1, Math.round(c.amount / 300)),
    ing: [
      I('tomate', 'Tomates grandes (miolo raspado e guardado)', 800, 'tomate', { loss: 0.35 }), I('pimentao', 'Pimentões', 700, 'pimentao', { loss: 0.3 }),
      I('arroz', 'Arroz branco cru', 200, 'arrozbranco', { moist: 12, loss: -1.2 }), I('carne', 'Carne moída magra', 400, 'bufalomoido', { when: o => o.carne === 'carne', loss: 0.25 }),
      NV_CEB(200), NV_ALHO(15), I('hortela', 'Hortelã', 15, 'hortela'), I('salsinha', 'Salsinha', 25, 'salsinha'), I('oregano', 'Orégano', 2, 'oregano'),
      I('tomatepure', 'Passata de tomate', 200, 'tomatepure'), NV_AZ(22), NV_SAL(3.5), I('pimentareino', 'Pimenta-do-reino', 1, 'pimentareino'), NV_AGUA(150, 1)
    ],
    steps: c => [
      S('esvazia', 'Esvaziar', ['Corte a tampa dos tomates e pimentões (guarde as tampas). Raspe o miolo do tomate e bata. Tire as sementes do pimentão.', 'Salpique uma pitada de sal dentro dos tomates e vire de boca para baixo.']),
      S('recheio', 'Recheio', ['Frigideira, metade do azeite (' + c.g('azeite') + ' no total), cebola e alho por 5 minutos.' + (c.q.carne ? ' Carne até secar.' : ''), 'Arroz cru, miolo batido, ervas, resto do sal e pimenta. 5 minutos: o arroz fica meio cozido.'], 900),
      S('monta', 'Montar', ['Recheie até 3/4 (o arroz cresce). Tampas por cima. Assadeira com a passata e a água no fundo. Resto do azeite por cima.']),
      S('assa', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 190, r: 'cb', min: '10 min' }, { f: 'Cobertos com papel-alumínio', T: 190, r: 'cb', min: '40 min' }, { f: 'Descobertos, para caramelizar', T: 200, r: 'cb', min: '20 a 25 min' }], { grade: 'do meio' })], 4200, 'Forno'),
      S('descanso', 'Descanso', ['15 minutos antes de servir: o arroz termina de absorver o caldo.'], 900, 'Descanso')
    ],
    eatLabel: 'Gemista consumido', of: 'legumes recheados', defaultEat: 350,
    notes: ['A batata que vai entre os legumes na receita grega ficou de fora (regra do Julio). Abobrinha em pedaços pode ocupar o lugar.'],
    verse: 'Gn 1.29: eis que vos tenho dado toda a erva que dá semente… ser-vos-á para mantimento.'
  });

  const FASOLADA = dishOf({
    id: 'fasolada', per: 500,
    meta: { cat: 'Grega e portuguesa', tipo: 'Sopa de feijão branco', ativo: 20, pas: 60, main: ['Feijão branco'], eq: 'Panela de pressão' },
    title: 'Fasolada',
    lede: 'Sopa grega de feijão branco com cenoura, aipo, cebola e tomate, finalizada com azeite cru e limão. Prato nacional da Grécia, de jejum e de família. Base: 500 g de feijão seco para 6 porções.',
    amount: { label: 'Feijão branco seco', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · 6 porções', amount: 500 }] },
    options: [{ id: 'panela', label: 'Panela', choices: [{ id: 'pressao', label: 'Pressão' }, { id: 'comum', label: 'Comum' }], def: 'pressao' }],
    servings: c => Math.max(1, Math.round(c.amount / 83)),
    ing: [
      I('feijao', 'Feijão branco seco, de molho na véspera', 500, 'feijaobranco', { moist: 10, loss: -1.3 }),
      I('cenoura', 'Cenoura em rodelas', 250, 'cenoura'), I('aipo', 'Aipo (salsão)', 150, 'aipo'), NV_CEB(200), NV_ALHO(15),
      I('tomatepure', 'Passata de tomate', 300, 'tomatepure'), I('louro', 'Louro e orégano', 2, 'oregano', { h: () => '2 folhas e 1 colher de chá' }), I('paprica', 'Páprica', 3, 'paprica'),
      NV_AZ(26, { sub: 'metade no refogado, metade cru no prato' }), NV_SAL(5), NV_AGUA(1800, 0.35), I('limao', 'Suco de limão', 30, 'limao'), I('salsinha', 'Salsinha', 20, 'salsinha')
    ],
    steps: c => [
      S('molho', 'Demolho', ['Feijão de molho de 8 a 12 horas. Descarte a água: ajuda a digestão.'], 0),
      S('refoga', 'Refogar', ['Metade do azeite (' + c.g('azeite') + ' no total), cebola, cenoura e aipo por 6 minutos. Alho, páprica, louro e passata por 2.'], 480),
      S('coze', 'Cozinhar', [c.o.panela === 'pressao' ? 'Feijão escorrido e água. Pressão por <b>20 minutos</b>. Sal só depois de abrir.' : 'Feijão escorrido e água. Fogo baixo, tampa entreaberta, <b>1h15</b>. Sal nos últimos 15 minutos.'], c.o.panela === 'pressao' ? 1500 : 4500, 'Cozimento'),
      S('fim', 'Finalizar', ['Sal (' + c.g('sal') + '), 10 minutos sem tampa para engrossar (amasse uma concha de feijão).', 'No prato: resto do azeite cru, limão e salsinha.'], 600)
    ],
    eatLabel: 'Fasolada consumida', of: 'sopa', defaultEat: 400,
    notes: ['Em crise de intestino, evite o feijão inteiro: bata metade da sopa e coe as cascas.'],
    verse: 'Gn 25.34: Jacó deu a Esaú pão e o guisado de lentilhas. Não troque a herança por um prato; e agradeça pelo prato.'
  });

  const SALADA = dishOf({
    id: 'saladagrega', per: 1000,
    meta: { cat: 'Grega e portuguesa', tipo: 'Salada', ativo: 15, pas: 0, main: ['Tomate', 'Pepino', 'Feta'], eq: '' },
    title: 'Salada grega (horiatiki)',
    lede: 'Tomate, pepino, cebola roxa, pimentão e azeitonas, com uma fatia de feta, orégano e azeite. Versão leve: menos feta e menos azeitona. Base: 1 kg de legumes para 5 porções.',
    amount: { label: 'Tomate, pepino, cebola e pimentão', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'queijo', label: 'Queijo', choices: [{ id: 'feta', label: 'Feta' }, { id: 'paneer', label: 'Paneer caseiro (menos sal)' }], def: 'feta' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('tomate', 'Tomate maduro em gomos', 450, 'tomate'), I('pepino', 'Pepino em meia-lua', 300, 'pepino'), I('cebola', 'Cebola roxa em fatias finas', 100, 'cebola', { h: g => H.un(g, 150, 'cebola', 'cebolas') }), I('pimentao', 'Pimentão verde em anéis', 150, 'pimentao'),
      I('azeitona', 'Azeitona kalamata', 40, 'azeitona', { h: g => H.un(g, 4, 'azeitona', 'azeitonas') }),
      I('queijo', 'Feta em fatia', 100, 'feta', { n: o => o.queijo === 'paneer' ? NUT.paneer : NUT.feta }),
      I('oregano', 'Orégano seco', 2, 'oregano'), I('vinagre', 'Vinagre de vinho tinto', 15, 'vinagre', { h: g => H.ml(g, 1) }), NV_AZ(22), NV_SAL(0.5, { sub: 'só uma pitada no tomate: feta e azeitona já salgam' })
    ],
    steps: c => [
      S('corta', 'Cortar', ['Tomate em gomos, pepino em meia-lua de 1 cm, cebola fina, pimentão em anéis. Pitada de sal só no tomate.']),
      S('monta', 'Montar', ['Legumes e azeitonas na travessa. ' + (c.q.queijo ? 'O queijo em fatia por cima, inteira (cada um parte a sua).' : ''), 'Orégano, vinagre e azeite (' + c.g('azeite') + ') na hora de servir.'])
    ],
    eatLabel: 'Salada consumida', of: 'salada', defaultEat: 220,
    notes: ['Feta e azeitona são os itens de sódio: 20 g de feta por pessoa já dão o sabor.', 'Com o pão sírio e o frango do souvlaki vira refeição completa.'],
    verse: 'Dt 8.7-8: terra de trigo e cevada, de vides, figueiras e romeiras; terra de oliveiras, de azeite. A boa terra é presente do Senhor.'
  });

  NV({ id: 'nv9grecia', family: 'Grécia (novas)', meta: { cat: 'Grega e portuguesa', tipo: 'Grécia', ativo: 25, pas: 40, main: ['Legumes'], eq: '' } }, [
    { d: GEMISTA, desc: 'Tomate e pimentão recheados com arroz e ervas.', base: ['Tomate e pimentão', 'Arroz com ervas', 'Forno'], cats: ['Legumes e verduras', 'Grãos e farinhas', 'Carne', 'Grega e portuguesa', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'X' }, mx: { main: ['arroz', 'carne'], lev: { carne: [0.5, 2], azeite: [0.3, 1] } } },
    { d: FASOLADA, desc: 'Sopa de feijão branco com legumes e azeite.', base: ['Feijão branco', 'Cenoura e aipo', 'Tomate e azeite'], cats: ['Leguminosas', 'Sopa', 'Grega e portuguesa', 'Almoço', 'Janta', 'Prato principal', 'Panela de pressão'], plan: { r: 'nppn', p: 'L' }, mx: { main: 'feijao', lev: { azeite: [0.3, 1] } } },
    { d: SALADA, desc: 'Tomate, pepino, azeitona e feta.', base: ['Tomate e pepino', 'Feta', 'Azeite e orégano'], cats: ['Legumes e verduras', 'Grega e portuguesa', 'Almoço', 'Janta', 'Acompanhamento', 'Sem fogo'], plan: { r: 'nppn', p: 'V' }, mx: { main: ['tomate', 'pepino'], macro: false } }
  ]);
})();
