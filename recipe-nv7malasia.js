/* RECEITA: nv7malasia — 4 pratos malaios novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;

  const IKAN = dishOf({
    id: 'ikanbakar', per: 1000,
    meta: { cat: 'Malaia e tailandesa', tipo: 'Peixe grelhado com sambal', ativo: 25, pas: 25, main: ['Peixe'], eq: 'Forno elétrico (grill), air fryer ou tawa' },
    title: 'Ikan bakar',
    lede: 'Peixe aberto, pincelado com pasta de pimenta, serai, cúrcuma e tamarindo, assado envolto em folha de bananeira. Com pepino e arroz. Base: 1 kg de peixe para 5 porções.',
    amount: { label: 'Peixe limpo (inteiro aberto ou postas)', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'kembung', label: 'Kembung' }, { id: 'tenggiri', label: 'Tenggiri' }, { id: 'tilapia', label: 'Tilápia' }], def: 'tilapia' }, { id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave (crianças)' }, { id: 'pedas', label: 'Pedas' }], def: 'suave' }, { id: 'preparo', label: 'Assar em', choices: [{ id: 'forno', label: 'Forno (grill)' }, { id: 'airfryer', label: 'Air fryer' }, { id: 'tawa', label: 'Tawa' }], def: 'forno' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('peixe', 'Peixe', 1000, 'tilapia', { n: o => NUT[o.peixe] || NUT.tilapia, loss: 0.22 }),
      I('cabai', 'Pimenta seca hidratada (cili kering)', 15, 'pimentaseca', { q: o => o.picancia === 'pedas' ? 25 : 8 }), I('cabaif', 'Pimenta vermelha fresca sem semente', 40, 'cabai'),
      I('bawang', 'Cebola roxa pequena (bawang merah)', 80, 'cebola'), NV_ALHO(15), I('serai', 'Capim-limão (serai), parte branca', 30, 'serai', { h: g => H.un(g, 15, 'talo', 'talos') }),
      I('kunyit', 'Cúrcuma (kunyit)', 3, 'haldi'), I('lengkuas', 'Galanga (lengkuas)', 10, 'lengkuas'), I('belacan', 'Belacan tostado', 3, 'belacan'),
      I('tamarindo', 'Polpa de tamarindo (asam jawa)', 20, 'tamarindo'), I('acucar', 'Açúcar mascavo (gula melaka)', 6, 'mascavo'), NV_OLEO(20), NV_SAL(2.5),
      I('pepino', 'Pepino', 200, 'pepino'), I('limao', 'Limau kasturi (para servir)', 30, 'limao')
    ],
    steps: c => [
      S('pasta', 'Pasta (rempah)', ['Bata pimentas, cebola, alho, serai, cúrcuma, galanga e belacan com 2 colheres de água até virar pasta.', 'Frigideira, óleo (' + c.g('oleo') + '), pasta em fogo baixo por <b>8 minutos</b>, até escurecer e soltar o óleo. Tamarindo coado, açúcar e sal (' + c.g('sal') + ').'], 480, 'Rempah'),
      S('peixe', 'Temperar', ['Peixe seco, talhos na pele. Espalhe a pasta por dentro e por fora. Descanse 15 minutos.', 'Folha de bananeira (ou papel-manteiga) por baixo.'], 900, 'Descanso'),
      S('assa', 'Assar', [c.o.preparo === 'tawa' ? 'Tawa em fogo médio com a folha por baixo, tampa, <b>8 minutos</b> de cada lado.' : c.o.preparo === 'airfryer' ? 'Air fryer a 200 °C, sobre papel-manteiga, <b>15 minutos</b>.' : FORNO([{ f: 'Pré-aquecer', T: 230, r: 'c', min: '10 min' }, { f: 'Assar sobre a folha', T: 230, r: 'c', min: '15 a 20 min' }], { grade: 'de cima' })], c.o.preparo === 'tawa' ? 960 : c.o.preparo === 'airfryer' ? 900 : 1800, 'Assar'),
      S('serve', 'Servir', ['Pepino em palitos e limau kasturi espremido na hora.'])
    ],
    eatLabel: 'Peixe consumido', of: 'peixe com sambal', defaultEat: 200,
    notes: ['Rempah pronto (ikan bakar paste) existe, mas costuma ter 2 a 3 vezes mais sal: o caseiro congela em porções.', 'Folha de bananeira: nos mercados (daun pisang), dá o cheiro do ikan bakar de rua.'],
    verse: 'Jo 21.9: viram ali brasas, e um peixe posto em cima. O Ressuscitado preparou o desjejum dos seus.'
  });

  const RENDANG = dishOf({
    id: 'rendang', per: 1000,
    meta: { cat: 'Malaia e tailandesa', tipo: 'Carne cozida no coco', ativo: 30, pas: 120, main: ['Carne'], eq: 'Panela de pressão ou panela pesada' },
    title: 'Rendang de carne leve',
    lede: 'Carne cozida devagar em rempah de pimenta, serai e galanga, com pouco leite de coco e kerisik (coco tostado), até secar e escurecer. Base: 1 kg de carne para 6 porções.',
    amount: { label: 'Carne em cubos (patinho, músculo ou búfalo)', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 6 porções', amount: 1000 }] },
    options: [{ id: 'panela', label: 'Panela', choices: [{ id: 'pressao', label: 'Pressão' }, { id: 'comum', label: 'Comum' }], def: 'pressao' }, { id: 'carne', label: 'Carne', choices: [{ id: 'boi', label: 'Boi' }, { id: 'bufalo', label: 'Búfalo' }], def: 'boi' }],
    servings: c => Math.max(1, Math.round(c.amount / 165)),
    ing: [
      I('carne', 'Carne em cubos de 4 cm', 1000, 'boi', { n: o => o.carne === 'bufalo' ? NUT.bufalo : NUT.boi, loss: 0.35 }),
      I('pimentaseca', 'Pimenta seca hidratada', 12, 'pimentaseca'), I('bawang', 'Cebola roxa', 200, 'cebola', { loss: 0.5 }), NV_ALHO(20), I('gengibre', 'Gengibre', 20, 'gengibre'),
      I('lengkuas', 'Galanga (lengkuas)', 25, 'lengkuas'), I('serai', 'Capim-limão (serai)', 45, 'serai', { h: g => H.un(g, 15, 'talo', 'talos') }), I('kunyit', 'Cúrcuma', 3, 'haldi'),
      I('canela', 'Canela, cravo e anis-estrelado', 3, 'canela', { h: () => '1 pau, 3 cravos, 2 estrelas' }), I('folhas', 'Folha de limão kaffir e de cúrcuma', 3, 'erva'),
      I('santan', 'Leite de coco (santan)', 200, 'santan'), I('kerisik', 'Kerisik (coco ralado tostado e moído)', 30, 'kerisik'), I('acucar', 'Gula melaka', 8, 'mascavo'), I('tamarindo', 'Polpa de tamarindo', 15, 'tamarindo'),
      NV_OLEO(25), NV_SAL(4), NV_AGUA(500, 1)
    ],
    steps: c => [
      S('rempah', 'Rempah', ['Bata pimenta, cebola, alho, gengibre, galanga, cúrcuma e a parte macia do serai até virar pasta.', 'Óleo (' + c.g('oleo') + '), pasta, canela, cravo e anis em fogo médio-baixo por <b>10 minutos</b>, mexendo, até soltar o óleo.'], 600),
      S('carne', 'Carne', ['Carne, talos de serai amassados e folhas. Mexa 5 minutos para envolver.'], 300),
      S('coze', 'Cozinhar', [c.o.panela === 'pressao' ? 'Água, tamarindo e sal. Pressão por <b>25 minutos</b> após o apito.' : 'Água, tamarindo e sal. Tampa, fogo baixo, <b>1h30</b>, mexendo a cada 15 minutos.'], c.o.panela === 'pressao' ? 1500 : 5400, 'Cozimento'),
      S('seca', 'Secar', ['Destampe. Leite de coco, kerisik e gula melaka. Fogo médio-baixo, mexendo, <b>20 a 30 minutos</b>, até o molho secar, escurecer e agarrar na carne.'], 1500, 'Secar')
    ],
    eatLabel: 'Rendang consumido', of: 'rendang pronto', defaultEat: 150,
    notes: ['A versão de festa usa 400 ml de santan e muito óleo; aqui o kerisik dá o sabor do coco com bem menos gordura.', 'Melhor no dia seguinte. Congela bem.'],
    verse: 'Ne 8.10: ide, comei as gorduras, e bebei as doçuras, e enviai porções… porque este dia é consagrado ao Senhor. Festa com medida.'
  });

  const SUP = dishOf({
    id: 'supayam', per: 1000,
    meta: { cat: 'Malaia e tailandesa', tipo: 'Sopa de frango', ativo: 20, pas: 40, main: ['Frango'], eq: 'Panela de pressão ou comum' },
    title: 'Sup ayam',
    lede: 'Sopa clara de frango com especiarias inteiras (canela, cravo, anis), gengibre, cenoura e aipo. Leve, conforta e serve para dias de intestino sensível. Base: 1 kg de frango para 6 porções.',
    amount: { label: 'Frango (sobrecoxa sem pele ou peito)', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · 6 porções', amount: 1000 }] },
    options: [{ id: 'panela', label: 'Panela', choices: [{ id: 'pressao', label: 'Pressão' }, { id: 'comum', label: 'Comum' }], def: 'comum' }, { id: 'mais', label: 'Para engrossar', choices: [{ id: 'nada', label: 'Só a sopa' }, { id: 'batatadoce', label: 'Batata-doce' }, { id: 'macarrao', label: 'Bihun (macarrão de arroz)' }], def: 'nada' }],
    servings: c => Math.max(1, Math.round(c.amount / 165)),
    ing: [
      I('frango', 'Frango em pedaços', 1000, 'frango', { loss: 0.2 }), I('cenoura', 'Cenoura', 250, 'cenoura'), I('aipo', 'Aipo (salsão)', 100, 'aipo'), I('tomate', 'Tomate', 150, 'tomate'),
      I('batatadoce', 'Batata-doce', 300, 'batatadoce', { when: o => o.mais === 'batatadoce' }), I('bihun', 'Bihun seco', 150, { kcal: 364, carb: 80, prot: 6, fat: 0.6, fiber: 1.6, na: 182, k: 30 }, { when: o => o.mais === 'macarrao' }),
      NV_CEB(150), NV_ALHO(15), I('gengibre', 'Gengibre em fatias', 20, 'gengibre'), I('canela', 'Canela, cravo, anis e cardamomo', 3, 'canela', { h: () => '1 pau, 4 cravos, 2 estrelas, 3 cardamomos' }),
      I('pimentareino', 'Pimenta-do-reino branca', 2, 'pimentareino'), NV_OLEO(15), NV_SAL(4), NV_AGUA(2000, 0.25), I('cebolinha', 'Cebolinha e aipo folha', 20, 'cebolinha'), I('bawanggoreng', 'Cebola tostada no forno (opcional)', 10, 'cebola')
    ],
    steps: c => [
      S('arom', 'Aromáticos', ['Óleo (' + c.g('oleo') + '), especiarias inteiras por 1 minuto, cebola, alho e gengibre por 4 minutos.'], 300),
      S('frango', 'Frango', ['Frango por 3 minutos. Água fria e sal (' + c.g('sal') + ').', c.o.panela === 'pressao' ? 'Pressão por <b>12 minutos</b>.' : 'Ferva, tire a espuma, fogo baixo <b>30 minutos</b>.'], c.o.panela === 'pressao' ? 900 : 2000, 'Caldo'),
      S('leg', 'Legumes', ['Cenoura em rodelas, aipo e tomate' + (c.q.batatadoce ? ', batata-doce em cubos' : '') + ': <b>12 minutos</b>.' + (c.q.bihun ? ' Bihun hidratado em água quente vai direto na tigela.' : '')], 720),
      S('serve', 'Servir', ['Desfie o frango, se quiser. Cebolinha, folha de aipo e pimenta branca.'])
    ],
    eatLabel: 'Sopa consumida', of: 'sopa', defaultEat: 400,
    notes: ['Sem os tabletes de caldo: o sabor vem das especiarias inteiras e do frango.', 'Para a crise de intestino: coe os legumes e use só o caldo e o frango desfiado.'],
    verse: 'Sl 23.5: preparas-me uma mesa… o meu cálice transborda. Deus cuida também nos dias de fraqueza.'
  });

  const KANG = dishOf({
    id: 'kangkungbelacan', per: 500,
    meta: { cat: 'Malaia e tailandesa', tipo: 'Verdura salteada', ativo: 15, pas: 5, main: ['Kangkung'], eq: 'Wok' },
    title: 'Kangkung belacan',
    lede: 'Kangkung (espinafre-d’água) salteado na wok com belacan, alho e pimenta. Verde do dia a dia na Malásia, pronto em 5 minutos. Base: 500 g de kangkung para 4 porções.',
    amount: { label: 'Kangkung limpo', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · 2 maços', amount: 500 }] },
    options: [{ id: 'verdura', label: 'Verdura', choices: [{ id: 'kangkung', label: 'Kangkung' }, { id: 'kailan', label: 'Kailan' }, { id: 'vagem', label: 'Vagem' }], def: 'kangkung' }, { id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave' }, { id: 'pedas', label: 'Pedas' }], def: 'suave' }],
    servings: c => Math.max(1, Math.round(c.amount / 125)),
    ing: [
      I('verdura', 'Kangkung (talos em 5 cm, folhas à parte)', 500, 'kangkung', { n: o => o.verdura === 'vagem' ? NUT.vagem : o.verdura === 'kailan' ? NUT.brocolis : NUT.kangkung, loss: 0.3 }),
      I('belacan', 'Belacan tostado', 4, 'belacan'), NV_ALHO(15), I('bawang', 'Cebola roxa pequena', 40, 'cebola'), I('cabai', 'Pimenta vermelha fresca', 15, 'cabai', { q: o => o.picancia === 'pedas' ? 25 : 8 }),
      I('ebi', 'Camarão seco (ebi), opcional', 5, { kcal: 250, prot: 50, fat: 3, na: 3000, ca: 2000, k: 500 }), I('acucar', 'Açúcar', 2, 'acucar'), NV_OLEO(15), NV_AGUA(40, 1)
    ],
    steps: c => [
      S('pasta', 'Pasta', ['Pile ou bata belacan, alho, cebola, pimenta e ebi com 1 colher de água.']),
      S('wok', 'Wok', ['Wok bem quente, óleo (' + c.g('oleo') + '), pasta por <b>1 minuto</b> até perfumar.', 'Talos primeiro por 1 minuto, folhas e açúcar por mais 1 minuto, com um respingo de água. Sem sal: o belacan já salga.'], 180)
    ],
    eatLabel: 'Verdura consumida', of: 'kangkung pronto', defaultEat: 100,
    notes: ['Não deixe passar do ponto: o kangkung amarga e solta água.', 'Belacan cheira forte ao tostar: abra a janela, ou toste no forno em papel-alumínio.'],
    verse: 'Pv 15.17: melhor é a comida de hortaliça onde há amor do que o boi cevado e com ele o ódio.'
  });

  NV({ id: 'nv7malasia', family: 'Malásia (novas)', meta: { cat: 'Malaia e tailandesa', tipo: 'Malásia', ativo: 20, pas: 30, main: ['Peixe'], eq: '' } }, [
    { d: IKAN, desc: 'Peixe assado com pasta de pimenta e serai.', base: ['Peixe', 'Rempah de pimenta e serai', 'Assado na folha'], cats: ['Peixe', 'Malaia e tailandesa', 'Almoço', 'Janta', 'Prato principal', 'Forno', 'Air fryer'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'peixe', lev: { oleo: [0.3, 1] } } },
    { d: RENDANG, desc: 'Carne seca no coco tostado e especiarias.', base: ['Carne', 'Rempah', 'Kerisik e leite de coco'], cats: ['Carne', 'Malaia e tailandesa', 'Almoço', 'Janta', 'Prato principal', 'Panela de pressão'], plan: { r: 'nppn', p: 'PG' }, mx: { main: 'carne', lev: { santan: [0.3, 1], kerisik: [0.3, 1], oleo: [0.3, 1] } } },
    { d: SUP, desc: 'Sopa clara de frango com especiarias.', base: ['Frango', 'Especiarias inteiras', 'Caldo claro'], cats: ['Frango', 'Sopa', 'Malaia e tailandesa', 'Almoço', 'Janta', 'Prato principal', 'Panela de pressão'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { cenoura: [0.5, 2], oleo: [0.3, 1] } } },
    { d: KANG, desc: 'Kangkung salteado com belacan e alho.', base: ['Kangkung', 'Belacan', 'Alho e pimenta'], cats: ['Legumes e verduras', 'Malaia e tailandesa', 'Almoço', 'Janta', 'Acompanhamento'], plan: { r: 'nppn', p: 'V' }, mx: { main: 'verdura', macro: false } }
  ]);
})();
