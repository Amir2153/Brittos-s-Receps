/* RECEITA: nv5indiana — 7 pratos indianos novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;
  const GM = () => I('garam', 'Garam masala', 6, 'garammasala', { h: g => H.ccha(g, 2.5) });

  const TIKKA = dishOf({
    id: 'tikkamasala', per: 1000,
    meta: { cat: 'Indiana', tipo: 'Curry de frango', ativo: 35, pas: 60, main: ['Frango'], eq: 'Forno elétrico ou air fryer e kadai' },
    title: 'Chicken tikka masala leve',
    lede: 'Frango marinado no iogurte e masalas, tostado no forno, num molho de tomate e cebola com especiarias. Versão leve: iogurte grego e castanha de caju no lugar do creme e da manteiga. Base: 1 kg de peito para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave (crianças)' }, { id: 'media', label: 'Média' }], def: 'suave' }, { id: 'preparo', label: 'Tostar o frango em', choices: [{ id: 'forno', label: 'Forno' }, { id: 'airfryer', label: 'Air fryer' }], def: 'forno' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('frango', 'Peito de frango em cubos de 4 cm (murgh)', 1000, 'frango', { loss: 0.25 }),
      I('iogurte', 'Iogurte grego (dahi), marinada', 200, 'iogurtedrenado'), I('gengibre', 'Gengibre (adrak)', 20, 'gengibre'), NV_ALHO(25, { name: 'Alho (lahsun)' }),
      I('limao', 'Suco de limão', 20, 'limao'), I('pimenta', 'Pimenta em pó (lal mirch)', 4, 'pimentapo', { q: o => o.picancia === 'media' ? 6 : 2 }),
      I('kashmiri', 'Pimenta kashmiri ou páprica (cor)', 8, 'paprica'), GM(), I('haldi', 'Cúrcuma (haldi)', 3, 'haldi'), I('jeera', 'Cominho em pó (jeera)', 4, 'cominho'),
      NV_CEB(300, { name: 'Cebola (pyaz)' }), I('tomate', 'Tomate (passata ou batido)', 500, 'tomatepure', { loss: 0.35 }),
      I('caju', 'Castanha de caju (kaju), demolhada', 40, { kcal: 553, carb: 30.2, prot: 18.2, fat: 43.8, sat: 7.8, fiber: 3.3, na: 12, ca: 37, fe: 6.7, mg: 292, k: 660 }),
      I('kasuri', 'Kasuri methi (folha de feno-grego seca)', 3, 'erva'), NV_OLEO(22), NV_SAL(3), NV_AGUA(250, 0.5), I('coentro', 'Coentro (hara dhania)', 15, 'coentro')
    ],
    steps: c => [
      S('marina', 'Marinar', ['Frango com iogurte, metade do gengibre e do alho, limão, metade das pimentas, metade do garam masala, cúrcuma e metade do sal.', 'Mínimo 2 horas, melhor da véspera, na geladeira.'], 7200, 'Marinada'),
      S('tosta', 'Tostar o frango', [c.o.preparo === 'airfryer' ? 'Air fryer a 200 °C por <b>12 minutos</b>, sacudindo na metade, até tostar as pontas.' : FORNO([{ f: 'Pré-aquecer', T: 230, r: 'cb', min: '15 min' }, { f: 'Assar em grelha sobre assadeira', T: 230, r: 'cb', min: '12 min' }, { f: 'Tostar as pontas', T: 230, r: 'c', min: '4 a 5 min' }], { grade: 'de cima' })], c.o.preparo === 'airfryer' ? 720 : 1020, 'Tostar'),
      S('masala', 'Masala', ['Kadai, óleo (' + c.g('oleo') + '), cebola picada em fogo médio por <b>12 minutos</b>, até dourar.', 'Resto do gengibre e do alho por 1 minuto; jeera, pimentas e o resto do garam masala por 30 segundos.', 'Tomate e o resto do sal. Cozinhe até o óleo separar nas bordas (10 minutos).'], 1380),
      S('molho', 'Molho', ['Bata o masala com o caju escorrido e a água até ficar liso. Volte à kadai.', 'Frango tostado e kasuri methi esfregado nas mãos. Fogo baixo por <b>8 minutos</b>.'], 480),
      S('fim', 'Servir', ['Coentro por cima. Com basmati ou roti.'])
    ],
    eatLabel: 'Tikka masala consumido', of: 'frango com molho', defaultEat: 320,
    notes: ['Caju demolhado 20 minutos em água quente faz o molho cremoso sem creme de leite.', 'Kasuri methi é o sabor de restaurante: nas lojas indianas de Brickfields.'],
    verse: 'Ct 4.16: levanta-te, vento norte… para que se espalhem os seus aromas. As especiarias são parte da riqueza da criação.'
  });

  const KEEMA = dishOf({
    id: 'keema', per: 500,
    meta: { cat: 'Indiana', tipo: 'Carne moída com ervilha', ativo: 25, pas: 20, main: ['Carne moída'], eq: 'Kadai' },
    title: 'Keema matar',
    lede: 'Carne moída magra cozida com cebola, tomate, gengibre, garam masala e ervilha. Rápido, rende, vai com roti ou arroz. Base: 500 g de carne para 5 porções.',
    amount: { label: 'Carne moída magra', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 5 porções', amount: 500 }, { label: '1 kg', amount: 1000 }] },
    options: [{ id: 'carne', label: 'Carne', choices: [{ id: 'bufalo', label: 'Búfalo' }, { id: 'frango', label: 'Frango moído' }], def: 'bufalo' }],
    servings: c => Math.max(1, Math.round(c.amount / 100)),
    ing: [
      I('carne', 'Carne moída magra (keema)', 500, 'bufalomoido', { n: o => o.carne === 'frango' ? NUT.frango : NUT.bufalomoido, loss: 0.25 }),
      I('ervilha', 'Ervilha (matar)', 250, 'ervilha'), NV_CEB(200, { name: 'Cebola (pyaz)' }), I('tomate', 'Tomate', 250, 'tomate', { loss: 0.35 }),
      I('gengibre', 'Gengibre', 15, 'gengibre'), NV_ALHO(15), I('pimentaverde', 'Pimenta verde (hari mirch)', 5, 'pimentaverde'),
      I('haldi', 'Cúrcuma', 2, 'haldi'), I('dhania', 'Coentro em pó', 5, 'dhania'), I('jeera', 'Cominho em grão', 3, 'cominho'), GM(),
      NV_OLEO(20), NV_SAL(4), NV_AGUA(200, 0.6), I('coentro', 'Coentro fresco', 15, 'coentro')
    ],
    steps: c => [
      S('tadka', 'Tadka', ['Kadai, óleo (' + c.g('oleo') + '), jeera até estalar. Cebola picada por <b>8 minutos</b>, até dourar.'], 540),
      S('base', 'Base', ['Gengibre, alho e pimenta verde por 1 minuto. Cúrcuma e coentro em pó por 30 segundos.', 'Tomate e sal (' + c.g('sal') + ') até desmanchar e soltar o óleo (6 minutos).'], 450),
      S('carne', 'Carne', ['Carne, desmanchando bem, fogo alto por 6 minutos.', 'Ervilha e água. Tampa, fogo baixo, <b>12 minutos</b>.'], 1080),
      S('fim', 'Finalizar', ['Destampe para secar o excesso. Garam masala e coentro.'])
    ],
    eatLabel: 'Keema consumido', of: 'keema pronto', defaultEat: 200,
    notes: ['Congela bem. Recheio bom para paratha ou para o pão sírio.'],
    verse: '1Rs 17.14: a farinha da panela não se acabará. Deus sustenta a casa com o simples de cada dia.'
  });

  const FISHC = dishOf({
    id: 'fishcurry', per: 1000,
    meta: { cat: 'Indiana', tipo: 'Curry de peixe', ativo: 25, pas: 20, main: ['Peixe'], eq: 'Panela de barro ou kadai' },
    title: 'Fish curry de Kerala',
    lede: 'Peixe em curry de tamarindo, coco e folha de curry, do sul da Índia. Leve: metade de leite de coco e metade de água. Base: 1 kg de peixe para 5 porções.',
    amount: { label: 'Peixe em postas', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'tenggiri', label: 'Tenggiri (cavala-rei)' }, { id: 'kembung', label: 'Kembung' }], def: 'tenggiri' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('peixe', 'Peixe em postas', 1000, 'tenggiri', { n: o => o.peixe === 'kembung' ? NUT.kembung : NUT.tenggiri, loss: 0.2 }),
      I('santan', 'Leite de coco (santan)', 200, 'santan'), I('tamarindo', 'Polpa de tamarindo (asam jawa)', 30, 'tamarindo'),
      NV_CEB(150), I('gengibre', 'Gengibre', 15, 'gengibre'), NV_ALHO(15), I('tomate', 'Tomate', 200, 'tomate', { loss: 0.3 }),
      I('kashmiri', 'Pimenta kashmiri', 8, 'paprica'), I('haldi', 'Cúrcuma', 3, 'haldi'), I('dhania', 'Coentro em pó', 6, 'dhania'), I('feno', 'Feno-grego em grão (methi)', 1, 'cominho'),
      I('curry', 'Folha de curry (daun kari)', 3, 'erva', { h: () => '2 raminhos' }), I('mostarda', 'Semente de mostarda', 3, 'cominho'),
      NV_OLEO(20, { name: 'Óleo de coco ou comum' }), NV_SAL(3), NV_AGUA(300, 0.4)
    ],
    steps: c => [
      S('tamar', 'Tamarindo', ['Tamarindo de molho em 1/2 xícara de água morna por 10 minutos. Esprema e coe.'], 600, 'Molho'),
      S('tadka', 'Tadka', ['Óleo (' + c.g('oleo') + '), mostarda até pular, feno-grego por 10 segundos, folha de curry.', 'Cebola, gengibre e alho por 6 minutos. Pimenta, cúrcuma e coentro em pó em fogo baixo por 30 segundos.'], 420),
      S('molho', 'Molho', ['Tomate até desmanchar. Água de tamarindo, água e sal (' + c.g('sal') + '). Ferva 5 minutos.'], 300),
      S('peixe', 'Peixe', ['Peixe em uma camada. Fogo baixo, sacudindo a panela (não mexa com colher: o peixe quebra), <b>8 minutos</b>.', 'Leite de coco (' + c.g('santan') + ') e mais 3 minutos sem ferver forte.'], 660)
    ],
    eatLabel: 'Curry consumido', of: 'peixe com molho', defaultEat: 300,
    notes: ['Fica melhor no dia seguinte: o tamarindo e o peixe se acertam.', 'Folha de curry fresca na Malásia: daun kari, em qualquer mercado indiano.'],
    verse: 'Mt 14.19: tomando os cinco pães e os dois peixes, abençoou. Pouco nas mãos de Cristo sustenta muitos.'
  });

  const SAMBAR = dishOf({
    id: 'sambar', per: 200,
    meta: { cat: 'Indiana', tipo: 'Dal com legumes', ativo: 25, pas: 30, main: ['Toor dal', 'Legumes'], eq: 'Panela de pressão' },
    title: 'Sambar',
    lede: 'Dal de toor com tamarindo, legumes e sambar masala, do sul da Índia. Acompanha arroz, idli e dosa. Base: 200 g de toor dal para 6 porções.',
    amount: { label: 'Toor dal seco', min: 100, max: 800, step: 50, def: 200, unit: 'g', ticks: ['100 g', '400 g', '800 g'], presets: [{ label: '200 g · 6 porções', amount: 200 }] },
    options: [{ id: 'legumes', label: 'Legumes', choices: [{ id: 'mix', label: 'Abóbora, quiabo e cenoura' }, { id: 'lobak', label: 'Rabanete branco e berinjela' }], def: 'mix' }],
    servings: c => Math.max(1, Math.round(c.amount / 33)),
    ing: [
      I('dal', 'Toor dal (arhar)', 200, 'toordal', { moist: 10, loss: -2 }),
      I('abobora', 'Abóbora', 150, 'abobora', { when: o => o.legumes === 'mix' }), I('quiabo', 'Quiabo', 100, 'quiabo', { when: o => o.legumes === 'mix' }), I('cenoura', 'Cenoura', 100, 'cenoura', { when: o => o.legumes === 'mix' }),
      I('lobak', 'Rabanete branco (mooli)', 200, { kcal: 18, carb: 4.1, prot: 0.6, fat: 0.1, fiber: 1.6, na: 21, ca: 27, k: 227 }, { when: o => o.legumes === 'lobak' }), I('berinjela', 'Berinjela', 150, 'berinjela', { when: o => o.legumes === 'lobak' }),
      I('tamarindo', 'Polpa de tamarindo', 25, 'tamarindo'), I('tomate', 'Tomate', 150, 'tomate'), NV_CEB(100), I('sambarm', 'Sambar masala', 12, 'garammasala'),
      I('haldi', 'Cúrcuma', 2, 'haldi'), I('mostarda', 'Semente de mostarda', 3, 'cominho'), I('curry', 'Folha de curry', 2, 'erva', { h: () => '1 raminho' }), I('hing', 'Hing', 0.5, 'hing'),
      NV_OLEO(15), NV_SAL(5), NV_AGUA(1200, 0.35), I('coentro', 'Coentro', 10, 'coentro')
    ],
    steps: c => [
      S('dal', 'Dal', ['Dal lavado com cúrcuma e o triplo de água na pressão: <b>4 apitos</b> (12 minutos). Amasse bem.'], 720, 'Pressão'),
      S('legumes', 'Legumes', ['Legumes em pedaços de 3 cm, cebola e tomate com água e sal por 10 minutos, até macios.', 'Água do tamarindo (de molho 10 minutos e coada) e o sambar masala. Ferva 5 minutos.'], 900),
      S('junta', 'Juntar', ['Dal amassado e água até ficar como sopa grossa. Ferva 5 minutos.'], 300),
      S('tadka', 'Tadka', ['Óleo (' + c.g('oleo') + '), mostarda até pular, hing e folha de curry. Despeje sobre o sambar e tampe. Coentro.'])
    ],
    eatLabel: 'Sambar consumido', of: 'sambar pronto', defaultEat: 250,
    notes: ['Toor dal é o feijão-guandu partido: nas lojas indianas, “toor” ou “arhar”.', 'Bom para intestino sensível se coado de legumes duros (tire o quiabo).'],
    verse: 'Dn 1.12,15: dêem-nos legumes a comer… e pareceram mais robustos. Deus sustenta com o simples.'
  });

  const BHARTA = dishOf({
    id: 'bharta', per: 1000,
    meta: { cat: 'Indiana', tipo: 'Berinjela assada', ativo: 20, pas: 40, main: ['Berinjela'], eq: 'Forno elétrico ou chama, e kadai' },
    title: 'Baingan bharta',
    lede: 'Berinjela assada até defumar, amassada e refogada com cebola, tomate, gengibre e pimenta verde. Acompanhamento de roti. Base: 1 kg de berinjela para 5 porções.',
    amount: { label: 'Berinjela grande', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 2 berinjelas grandes', amount: 1000 }] },
    options: [{ id: 'fumaca', label: 'Assar', choices: [{ id: 'forno', label: 'Forno (grill)' }, { id: 'chama', label: 'Direto na chama' }], def: 'forno' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('berinjela', 'Berinjela (baingan)', 1000, 'berinjela', { loss: 0.5 }), NV_CEB(200), I('tomate', 'Tomate', 250, 'tomate', { loss: 0.3 }),
      I('gengibre', 'Gengibre', 15, 'gengibre'), NV_ALHO(15), I('pimentaverde', 'Pimenta verde', 6, 'pimentaverde'), I('jeera', 'Cominho em grão', 3, 'cominho'),
      I('haldi', 'Cúrcuma', 1, 'haldi'), I('pimenta', 'Pimenta em pó', 2, 'pimentapo'), GM(), NV_OLEO(20), NV_SAL(3.5), I('coentro', 'Coentro', 15, 'coentro')
    ],
    steps: c => [
      S('assa', 'Assar', [c.o.fumaca === 'chama' ? 'Berinjela furada direto na chama, virando, até a casca carbonizar e ela murchar toda (15 a 20 minutos).' : FORNO([{ f: 'Assar, furada', T: 230, r: 'c', min: '40 min, virando 2 vezes' }], { grade: 'de cima' }), 'Tampe numa tigela 10 minutos, descasque e amasse com o garfo.'], c.o.fumaca === 'chama' ? 1080 : 2400, 'Assar'),
      S('refoga', 'Refogar', ['Óleo (' + c.g('oleo') + '), jeera até estalar, cebola picada por 8 minutos.', 'Gengibre, alho e pimenta verde por 1 minuto. Cúrcuma e pimenta em pó, tomate e sal até desmanchar.'], 720),
      S('junta', 'Juntar', ['Berinjela amassada, fogo médio por <b>8 minutos</b>, mexendo, até secar a água. Garam masala e coentro.'], 480)
    ],
    eatLabel: 'Bharta consumido', of: 'bharta pronto', defaultEat: 150,
    notes: ['Assada na chama fica mais defumada; o forno funciona e suja menos.'],
    verse: 'Is 55.10: a chuva rega a terra e a faz brotar, para dar semente ao que semeia e pão ao que come.'
  });

  const MIXVEG = dishOf({
    id: 'mixveg', per: 1000,
    meta: { cat: 'Indiana', tipo: 'Legumes', ativo: 25, pas: 15, main: ['Legumes'], eq: 'Kadai' },
    title: 'Mix veg sabzi',
    lede: 'Legumes refogados a seco com cominho, cúrcuma e masalas: cenoura, couve-flor, vagem, ervilha e pimentão. O “coringa” de legumes ao lado do gajar matar. Base: 1 kg de legumes para 6 porções.',
    amount: { label: 'Legumes picados', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 6 porções', amount: 1000 }] },
    options: [{ id: 'paneer', label: 'Proteína', choices: [{ id: 'sem', label: 'Só legumes' }, { id: 'paneer', label: 'Com paneer' }, { id: 'tofu', label: 'Com tofu' }], def: 'sem' }],
    servings: c => Math.max(1, Math.round(c.amount / 165)),
    ing: [
      I('couveflor', 'Couve-flor (gobhi)', 300, 'couveflor', { loss: 0.15 }), I('cenoura', 'Cenoura (gajar)', 200, 'cenoura', { loss: 0.1 }), I('vagem', 'Vagem (beans)', 200, 'vagem', { loss: 0.1 }),
      I('ervilha', 'Ervilha (matar)', 150, 'ervilha'), I('pimentao', 'Pimentão', 150, 'pimentao', { loss: 0.15 }),
      I('paneer', 'Paneer caseiro', 200, 'paneer', { when: o => o.paneer === 'paneer' }), I('tofu', 'Tofu firme', 250, 'tofu', { when: o => o.paneer === 'tofu' }),
      NV_CEB(120), I('tomate', 'Tomate', 150, 'tomate', { loss: 0.3 }), I('gengibre', 'Gengibre', 12, 'gengibre'), I('jeera', 'Cominho em grão', 4, 'cominho'),
      I('haldi', 'Cúrcuma', 2, 'haldi'), I('dhania', 'Coentro em pó', 5, 'dhania'), I('pimenta', 'Pimenta em pó', 2, 'pimentapo'), GM(), NV_OLEO(25), NV_SAL(4.5), I('coentro', 'Coentro', 10, 'coentro')
    ],
    steps: c => [
      S('corte', 'Cortar', ['Tudo do mesmo tamanho (cubos de 2 cm; vagem em pedaços de 3 cm): cozinha por igual.']),
      S('tadka', 'Tadka', ['Kadai, óleo (' + c.g('oleo') + '), jeera até estalar, cebola por 5 minutos, gengibre por 1.', 'Cúrcuma, coentro em pó e pimenta por 30 segundos. Tomate e sal até amolecer.'], 420),
      S('legumes', 'Legumes', ['Cenoura e couve-flor primeiro, tampa, fogo médio por 6 minutos.', 'Vagem, pimentão e ervilha. Tampa por mais <b>6 minutos</b>: macios, ainda firmes.' + (c.q.paneer || c.q.tofu ? ' Junte o ' + (c.q.paneer ? 'paneer' : 'tofu') + ' em cubos nos últimos 3.' : '')], 720),
      S('fim', 'Finalizar', ['Destampe 2 minutos para secar. Garam masala e coentro.'])
    ],
    eatLabel: 'Sabzi consumido', of: 'sabzi pronto', defaultEat: 150,
    notes: ['Legumes congelados (mixed vegetables) também servem: entram todos de uma vez, 8 minutos.'],
    verse: 'Gn 1.12: a terra produziu erva verde… e viu Deus que isso era bom.'
  });

  const RAITA = dishOf({
    id: 'raita', per: 500,
    meta: { cat: 'Indiana', tipo: 'Iogurte temperado', ativo: 10, pas: 0, main: ['Iogurte'], eq: '' },
    title: 'Raita de pepino',
    lede: 'Iogurte batido com pepino ralado, cominho torrado e hortelã. Refresca curry apimentado e soma proteína. Base: 500 g de iogurte para 6 porções.',
    amount: { label: 'Iogurte natural', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 6 porções', amount: 500 }] },
    options: [{ id: 'base', label: 'Iogurte', choices: [{ id: 'natural', label: 'Natural' }, { id: 'grego', label: 'Grego (mais proteína)' }], def: 'natural' }],
    servings: c => Math.max(1, Math.round(c.amount / 85)),
    ing: [
      I('iogurte', 'Iogurte (dahi)', 500, 'iogurte', { n: o => o.base === 'grego' ? NUT.iogurtedrenado : NUT.iogurte }), I('pepino', 'Pepino ralado e espremido', 200, 'pepino'),
      I('jeera', 'Cominho torrado e moído (bhuna jeera)', 3, 'cominho'), I('hortela', 'Hortelã (pudina)', 8, 'hortela'), I('coentro', 'Coentro', 5, 'coentro'),
      I('pimenta', 'Pimenta em pó', 0.5, 'pimentapo'), NV_SAL(2)
    ],
    steps: c => [
      S('jeera', 'Cominho torrado', ['Cominho em grão na frigideira seca, 1 minuto, até perfumar. Moa no pilão.'], 60),
      S('pepino', 'Pepino', ['Rale o pepino (com casca) e esprema na mão: tira a água que deixaria a raita rala.']),
      S('mistura', 'Misturar', ['Bata o iogurte com o garfo até liso. Pepino, cominho, hortelã, coentro e sal (' + c.g('sal') + '). Pimenta por cima.', 'Gelado, na hora de servir.'])
    ],
    eatLabel: 'Raita consumida', of: 'raita pronta', defaultEat: 100,
    notes: ['Dura 1 dia na geladeira (o pepino solta água).', 'Com o iogurte grego do cartão Iogurte, vira fonte de proteína.'],
    verse: 'Pv 27.27: haverá leite de cabras… para o sustento da tua casa.'
  });

  NV({ id: 'nv5indiana', family: 'Índia (novas)', meta: { cat: 'Indiana', tipo: 'Índia', ativo: 25, pas: 30, main: ['Frango'], eq: '' } }, [
    { d: TIKKA, desc: 'Frango tostado em molho de tomate e caju.', base: ['Frango marinado no iogurte', 'Molho de tomate e cebola', 'Garam masala'], cats: ['Frango', 'Indiana', 'Almoço', 'Janta', 'Prato principal', 'Forno', 'Air fryer'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { oleo: [0.3, 1], caju: [0, 1.5], iogurte: [0.5, 1.5] } } },
    { d: KEEMA, desc: 'Carne moída com ervilha e masalas.', base: ['Carne moída', 'Ervilha', 'Cebola, tomate e masalas'], cats: ['Carne', 'Indiana', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'carne', lev: { ervilha: [0.5, 2], oleo: [0.3, 1] } } },
    { d: FISHC, desc: 'Peixe em curry de tamarindo e coco.', base: ['Peixe', 'Tamarindo', 'Leite de coco', 'Folha de curry'], cats: ['Peixe', 'Indiana', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'PG' }, mx: { main: 'peixe', lev: { santan: [0.3, 1], oleo: [0.3, 1] } } },
    { d: SAMBAR, desc: 'Dal de toor com legumes e tamarindo.', base: ['Toor dal', 'Tamarindo', 'Legumes', 'Sambar masala'], cats: ['Leguminosas', 'Legumes e verduras', 'Indiana', 'Almoço', 'Janta', 'Acompanhamento', 'Sopa', 'Panela de pressão'], plan: { r: 'nppn', p: 'L' }, mx: { main: 'dal', lev: { oleo: [0.3, 1] } } },
    { d: BHARTA, desc: 'Berinjela defumada amassada e refogada.', base: ['Berinjela assada', 'Cebola e tomate', 'Gengibre e pimenta verde'], cats: ['Legumes e verduras', 'Indiana', 'Almoço', 'Janta', 'Acompanhamento'], plan: { r: 'nppn', p: 'V' }, mx: { main: 'berinjela', lev: { oleo: [0.3, 1] } } },
    { d: MIXVEG, desc: 'Legumes a seco com cominho e masalas.', base: ['Legumes variados', 'Cominho e cúrcuma', 'Masalas'], cats: ['Legumes e verduras', 'Indiana', 'Almoço', 'Janta', 'Acompanhamento'], plan: { r: 'nppn', p: 'V' }, mx: { main: ['couveflor', 'cenoura', 'vagem'], lev: { oleo: [0.3, 1], ervilha: [0.5, 2] } } },
    { d: RAITA, desc: 'Iogurte com pepino, cominho e hortelã.', base: ['Iogurte', 'Pepino', 'Cominho torrado'], cats: ['Laticínios', 'Indiana', 'Almoço', 'Janta', 'Acompanhamento', 'Sem fogo'], plan: { r: 'appa', p: 'P' }, mx: { main: 'iogurte', macro: false } }
  ]);
})();
