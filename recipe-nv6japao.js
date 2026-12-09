/* RECEITA: nv6japao — 5 pratos japoneses novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;
  const SHOYU = (q, x) => I('shoyu', 'Shoyu (de preferência light / menos sal)', q, 'shoyu', Object.assign({ key: true, h: g => H.ml(g, 1.2) }, x || {}));

  const SHIO = dishOf({
    id: 'shioyaki', per: 1000,
    meta: { cat: 'Japonesa', tipo: 'Peixe assado no sal', ativo: 10, pas: 15, main: ['Peixe'], eq: 'Forno elétrico (grill) ou air fryer' },
    title: 'Peixe shioyaki',
    lede: 'Peixe temperado só com um pouco de sal, descansado e assado no grill até a pele ficar crocante. Com limão, rabanete ralado e arroz japonês. Base: 1 kg de peixe para 5 porções.',
    amount: { label: 'Peixe em filés com pele', min: 400, max: 2500, step: 100, def: 1000, unit: 'g', ticks: ['400 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'salmao', label: 'Salmão' }, { id: 'kembung', label: 'Kembung (cavala)' }], def: 'salmao' }, { id: 'preparo', label: 'Assar em', choices: [{ id: 'forno', label: 'Forno (grill)' }, { id: 'airfryer', label: 'Air fryer' }], def: 'forno' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('peixe', 'Peixe com pele', 1000, 'salmao', { n: o => o.peixe === 'kembung' ? NUT.kembung : NUT.salmao, loss: 0.22 }),
      NV_SAL(3, { sub: 'salpicado dos dois lados; parte escorre com a água' }), I('limao', 'Limão (para servir)', 40, 'limao'),
      I('lobak', 'Rabanete branco ralado (daikon oroshi)', 150, { kcal: 18, carb: 4.1, prot: 0.6, fat: 0.1, fiber: 1.6, na: 21, ca: 27, k: 227 }), SHOYU(3, { sub: 'gotas no rabanete, opcional' })
    ],
    steps: c => [
      S('sal', 'Salgar', ['Seque o peixe com papel. Salpique o sal (' + c.g('sal') + ') dos dois lados, de 30 cm de altura para espalhar.', 'Descanse <b>20 minutos</b> na geladeira. Seque de novo a água que sair: é o que deixa a pele crocante.'], 1200, 'Descanso'),
      S('assa', 'Assar', [c.o.preparo === 'airfryer' ? 'Air fryer a 200 °C, pele para cima, <b>10 a 12 minutos</b> (filés de 2 cm).' : FORNO([{ f: 'Pré-aquecer', T: 230, r: 'c', min: '10 min' }, { f: 'Pele para cima, na grelha sobre assadeira', T: 230, r: 'c', min: '10 a 12 min' }], { grade: 'de cima, a 10 cm da resistência' })], c.o.preparo === 'airfryer' ? 660 : 1320, 'Assar'),
      S('serve', 'Servir', ['Rabanete ralado e espremido ao lado, com gotas de shoyu. Limão por cima na mesa.'])
    ],
    eatLabel: 'Peixe consumido', of: 'peixe assado', defaultEat: 160,
    notes: ['O sal entra antes e sai em parte com a água: por isso o peixe fica firme e pouco salgado.', 'Kembung inteiro: talhos de 1 cm na pele, 14 a 16 minutos.'],
    verse: 'Mt 5.13: vós sois o sal da terra. Pouco sal, bem usado, realça o que Deus já fez bom.'
  });

  const KATSU = dishOf({
    id: 'katsu', per: 1000,
    meta: { cat: 'Japonesa', tipo: 'Frango empanado no forno', ativo: 25, pas: 25, main: ['Frango'], eq: 'Forno elétrico ou air fryer' },
    title: 'Chicken katsu no forno',
    lede: 'Peito de frango aberto em bifes, empanado em panko tostado antes no óleo e assado: crocante sem fritar. Com repolho fino e molho tonkatsu caseiro leve. Base: 1 kg de peito para 5 porções.',
    amount: { label: 'Peito de frango', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'preparo', label: 'Assar em', choices: [{ id: 'forno', label: 'Forno' }, { id: 'airfryer', label: 'Air fryer' }], def: 'forno' }, { id: 'molho', label: 'Molho', choices: [{ id: 'tonkatsu', label: 'Tonkatsu caseiro' }, { id: 'curry', label: 'Molho de curry japonês' }], def: 'tonkatsu' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('frango', 'Peito de frango em bifes de 1,5 cm', 1000, 'frango', { loss: 0.22 }), I('panko', 'Panko', 80, 'panko'), NV_OLEO(20, { sub: 'misturado no panko para tostar; até 5 ml por porção' }),
      I('ovo', 'Ovo batido', 100, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), I('farinha', 'Farinha de trigo', 30, 'farinha'), NV_SAL(1), I('pimentareino', 'Pimenta-do-reino', 1, 'pimentareino'),
      I('repolho', 'Repolho em tiras finas', 300, 'repolho'),
      I('ketchup', 'Ketchup sem açúcar', 30, 'ketchupsem', { when: o => o.molho === 'tonkatsu' }), I('ingles', 'Molho inglês', 10, 'molhoingles', { when: o => o.molho === 'tonkatsu' }), I('mel', 'Mel', 8, 'mel', { when: o => o.molho === 'tonkatsu' }),
      I('curry', 'Curry em pó', 10, 'garammasala', { when: o => o.molho === 'curry' }), NV_CEB(150, { when: o => o.molho === 'curry' }), I('cenoura', 'Cenoura', 100, 'cenoura', { when: o => o.molho === 'curry' }),
      I('amido', 'Amido de milho', 12, 'amido', { when: o => o.molho === 'curry' }), I('maca', 'Maçã ralada', 60, 'maca', { when: o => o.molho === 'curry' }), SHOYU(8, { when: o => o.molho === 'curry' }), NV_AGUA(400, 0.3, { when: o => o.molho === 'curry' })
    ],
    steps: c => [
      S('panko', 'Tostar o panko', ['Frigideira seca, panko com o óleo (' + c.g('oleo') + '), mexendo em fogo médio por <b>4 minutos</b>, até dourar. Esfrie no prato.'], 240),
      S('emp', 'Empanar', ['Bifes temperados com sal e pimenta. Farinha, depois ovo, depois o panko tostado, apertando com a mão.']),
      S('assa', 'Assar', [c.o.preparo === 'airfryer' ? 'Air fryer a 190 °C, <b>12 minutos</b>, virando na metade.' : FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 min' }, { f: 'Em grelha sobre assadeira', T: 220, r: 'cb', min: '15 a 18 min' }], { grade: 'do meio' })], c.o.preparo === 'airfryer' ? 720 : 1680, 'Assar'),
      S('molho', 'Molho', c.o.molho === 'curry' ? ['Cebola e cenoura picadas na água por 15 minutos. Curry, maçã e shoyu. Amido dissolvido em água fria até engrossar (2 minutos).'] : ['Misture ketchup, molho inglês e mel. Sem fogo.'], c.o.molho === 'curry' ? 1020 : 0),
      S('serve', 'Servir', ['Corte em tiras de 2 cm. Repolho fino ao lado, molho por cima na hora (para não amolecer).'])
    ],
    eatLabel: 'Katsu consumido', of: 'frango empanado', defaultEat: 200,
    notes: ['Panko tostado antes é o segredo do crocante sem fritar.', 'Molho de curry japonês caseiro: sem os tabletes prontos, que têm muito sódio e gordura.'],
    verse: '1Co 10.31: quer comais, quer bebais, fazei tudo para a glória de Deus. Cuidar do corpo também é mordomia.'
  });

  const YAKI = dishOf({
    id: 'yakisoba', per: 400,
    meta: { cat: 'Japonesa', tipo: 'Macarrão salteado', ativo: 30, pas: 10, main: ['Macarrão', 'Frango'], eq: 'Wok ou frigideira grande' },
    title: 'Yakisoba de frango',
    lede: 'Macarrão salteado com frango, repolho, cenoura, brócolis e cogumelo num molho de shoyu, molho inglês e gengibre. Mais legume que massa. Base: 400 g de macarrão seco para 5 porções.',
    amount: { label: 'Macarrão seco (yakisoba ou espaguete)', min: 200, max: 1200, step: 100, def: 400, unit: 'g', ticks: ['200 g', '700 g', '1,2 kg'], presets: [{ label: '400 g · 5 porções', amount: 400 }] },
    options: [{ id: 'prot', label: 'Proteína', choices: [{ id: 'frango', label: 'Frango' }, { id: 'boi', label: 'Carne' }, { id: 'camarao', label: 'Camarão' }], def: 'frango' }],
    servings: c => Math.max(1, Math.round(c.amount / 80)),
    ing: [
      I('macarrao', 'Macarrão seco', 400, 'macarrao', { moist: 10, loss: -1.2 }),
      I('prot', 'Peito de frango em tiras', 600, 'frango', { n: o => o.prot === 'boi' ? NUT.boi : o.prot === 'camarao' ? { kcal: 85, prot: 20, fat: 0.5, na: 119, k: 264, ca: 64 } : NUT.frango, loss: 0.22 }),
      I('repolho', 'Repolho', 300, 'repolho', { loss: 0.2 }), I('cenoura', 'Cenoura em tiras', 150, 'cenoura', { loss: 0.1 }), I('brocolis', 'Brócolis', 200, 'brocolis', { loss: 0.1 }),
      I('cogumelo', 'Cogumelo shiitake ou shimeji', 150, 'cogumelo', { loss: 0.3 }), I('cebolinha', 'Cebolinha', 20, 'cebolinha'), I('gengibre', 'Gengibre ralado', 15, 'gengibre'), NV_ALHO(15),
      SHOYU(18), I('ingles', 'Molho inglês', 10, 'molhoingles'), I('ostra', 'Molho de ostra', 10, 'oystersauce'), I('acucar', 'Açúcar mascavo', 8, 'mascavo'), I('amido', 'Amido de milho', 10, 'amido'),
      NV_OLEO(17), I('oleog', 'Óleo de gergelim', 5, 'oleogergelim', { oil: true }), NV_AGUA(200, 0.4)
    ],
    steps: c => [
      S('massa', 'Massa', ['Cozinhe o macarrão 2 minutos a menos que a embalagem, em água <b>sem sal</b>. Escorra e passe na água fria.'], 480, 'Massa'),
      S('molho', 'Molho', ['Misture shoyu, molho inglês, molho de ostra, açúcar, amido e a água.']),
      S('prot', 'Proteína', ['Wok bem quente, metade do óleo (' + c.g('oleo') + ' no total), a proteína em uma camada por 4 minutos. Reserve.'], 240),
      S('leg', 'Legumes', ['Resto do óleo, alho e gengibre por 30 segundos. Cenoura e brócolis por 3 minutos, repolho e cogumelo por 2.'], 330),
      S('junta', 'Juntar', ['Proteína, massa e molho. Mexa 2 minutos até brilhar e engrossar. Óleo de gergelim e cebolinha.'], 120)
    ],
    eatLabel: 'Yakisoba consumido', of: 'yakisoba pronto', defaultEat: 330,
    notes: ['O sal do prato vem todo do shoyu e dos molhos: não salgue a água da massa.', 'Para mais proteína, 800 g de frango para 400 g de massa.'],
    verse: 'Ec 9.7: vai, come com alegria o teu pão. A mesa da família é dom de Deus.'
  });

  const ONI = dishOf({
    id: 'onigiri', per: 400,
    meta: { cat: 'Japonesa', tipo: 'Bolinho de arroz', ativo: 30, pas: 30, main: ['Arroz', 'Salmão'], eq: 'Panela de arroz' },
    title: 'Onigiri de salmão',
    lede: 'Bolinho de arroz japonês recheado com salmão assado desfiado, envolvido em nori. Lanche e marmita das crianças. Base: 400 g de arroz cru para 10 onigiri.',
    amount: { label: 'Arroz japonês cru', min: 200, max: 1200, step: 100, def: 400, unit: 'g', ticks: ['200 g', '700 g', '1,2 kg'], presets: [{ label: '400 g · 10 onigiri', amount: 400 }] },
    options: [{ id: 'recheio', label: 'Recheio', choices: [{ id: 'salmao', label: 'Salmão' }, { id: 'atum', label: 'Atum com iogurte' }], def: 'salmao' }],
    servings: c => Math.max(1, Math.round(c.amount / 40)),
    ing: [
      I('arroz', 'Arroz japonês (grão curto)', 400, 'arrozjapones', { moist: 12, loss: -1.3 }), NV_AGUA(480, 1),
      I('salmao', 'Salmão assado desfiado', 250, 'salmao', { when: o => o.recheio === 'salmao', loss: 0.2 }),
      I('atum', 'Atum em água, escorrido', 200, { kcal: 116, prot: 25.5, fat: 0.8, na: 240, k: 237, ca: 11, fe: 1.5 }, { when: o => o.recheio === 'atum' }), I('iogurte', 'Iogurte grego', 40, 'iogurtedrenado', { when: o => o.recheio === 'atum' }),
      I('nori', 'Nori em tiras', 10, 'nori', { h: g => H.un(g, 3, 'folha', 'folhas') }), I('gergelim', 'Gergelim torrado', 8, 'gergelim'), NV_SAL(2.5, { sub: 'nas mãos molhadas, ao modelar' }), SHOYU(5, { when: o => o.recheio === 'salmao' })
    ],
    steps: c => [
      S('arroz', 'Arroz', ['Lave o arroz até a água sair quase limpa. Cozinhe com a água na panela de arroz.', 'Descanse <b>10 minutos</b> tampado e abra numa travessa para amornar.'], 2400, 'Arroz'),
      S('recheio', 'Recheio', [c.o.recheio === 'atum' ? 'Atum escorrido com iogurte e uma pitada de pimenta.' : 'Salmão assado (do cartão Salmão ou 12 minutos a 200 °C) desfiado com o shoyu.']),
      S('modela', 'Modelar', ['Mãos molhadas e com um toque de sal. 70 g de arroz, uma covinha, 1 colher de recheio, feche e aperte em triângulo.', 'Gergelim e uma tira de nori na base. Nori só na hora de comer, se for marmita (fica crocante).'])
    ],
    eatLabel: 'Onigiri consumidos', of: 'onigiri', defaultEat: 210,
    notes: ['Arroz japonês nos mercados (Jaya Grocer, Aeon): “Japanese rice” ou “sushi rice”.', 'Embrulhado em filme, dura até a noite fora da geladeira em dia fresco; na Malásia, leve na bolsa térmica.'],
    verse: 'Jo 6.9: está aqui um rapaz que tem cinco pães e dois peixinhos. A merenda de uma criança nas mãos do Senhor.'
  });

  const SUNO = dishOf({
    id: 'sunomono', per: 500,
    meta: { cat: 'Japonesa', tipo: 'Salada agridoce', ativo: 15, pas: 15, main: ['Pepino'], eq: '' },
    title: 'Sunomono',
    lede: 'Pepino em fatias finas marinado em vinagre de arroz, pouco açúcar e gergelim, com wakame. Salada fresca que acompanha peixe e arroz. Base: 500 g de pepino para 6 porções.',
    amount: { label: 'Pepino japonês', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 6 porções', amount: 500 }] },
    options: [{ id: 'extra', label: 'Extra', choices: [{ id: 'wakame', label: 'Com wakame' }, { id: 'kani', label: 'Com camarão cozido' }, { id: 'so', label: 'Só pepino' }], def: 'wakame' }],
    servings: c => Math.max(1, Math.round(c.amount / 85)),
    ing: [
      I('pepino', 'Pepino japonês em fatias finas', 500, 'pepino', { loss: 0.1 }), NV_SAL(3, { sub: 'para tirar a água; parte sai ao espremer', loss: 0.5 }),
      I('wakame', 'Wakame hidratado', 60, 'wakame', { when: o => o.extra === 'wakame' }), I('camarao', 'Camarão cozido', 150, { kcal: 99, prot: 24, fat: 0.3, na: 111, k: 259, ca: 70 }, { when: o => o.extra === 'kani' }),
      I('vinagre', 'Vinagre de arroz', 60, 'vinagre', { h: g => H.ml(g, 1) }), I('acucar', 'Açúcar', 10, 'acucar'), I('gergelim', 'Gergelim torrado', 8, 'gergelim'), SHOYU(3)
    ],
    steps: c => [
      S('pepino', 'Pepino', ['Fatias de 2 mm. Misture com o sal (' + c.g('sal') + ') e deixe <b>10 minutos</b>. Esprema bem nas mãos e descarte a água.'], 600, 'Pepino'),
      S('molho', 'Molho', ['Vinagre, açúcar e shoyu até dissolver.' + (c.q.wakame ? ' Wakame seco: 5 minutos em água fria, escorra e esprema.' : '')]),
      S('junta', 'Juntar', ['Tudo junto, 5 minutos na geladeira. Gergelim por cima.'])
    ],
    eatLabel: 'Sunomono consumido', of: 'salada', defaultEat: 90,
    notes: ['Espremer o pepino tira grande parte do sal junto com a água.', 'Bom para o calor: frio e quase sem calorias.'],
    verse: 'Sl 104.14: fazes crescer… a erva para o serviço do homem, para tirar da terra o alimento.'
  });

  NV({ id: 'nv6japao', family: 'Japão (novas)', meta: { cat: 'Japonesa', tipo: 'Japão', ativo: 20, pas: 20, main: ['Peixe'], eq: '' } }, [
    { d: SHIO, desc: 'Peixe com pouco sal assado no grill.', base: ['Peixe com pele', 'Sal', 'Grill'], cats: ['Peixe', 'Japonesa', 'Almoço', 'Janta', 'Prato principal', 'Forno', 'Air fryer'], plan: { r: 'nppn', p: 'PG' }, mx: { main: 'peixe', lev: {} } },
    { d: KATSU, desc: 'Frango empanado em panko tostado, assado.', base: ['Peito de frango', 'Panko tostado', 'Assado, sem fritar'], cats: ['Frango', 'Japonesa', 'Almoço', 'Janta', 'Prato principal', 'Forno', 'Air fryer'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { panko: [0.6, 1], oleo: [0.3, 1] } } },
    { d: YAKI, desc: 'Macarrão salteado com frango e legumes.', base: ['Macarrão', 'Legumes salteados', 'Molho de shoyu'], cats: ['Pães e massas', 'Frango', 'Japonesa', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'X' }, mx: { main: ['macarrao', 'prot'], lev: { prot: [0.6, 1.6], brocolis: [0.5, 2], oleo: [0.3, 1] } } },
    { d: ONI, desc: 'Bolinho de arroz com salmão e nori.', base: ['Arroz japonês', 'Recheio', 'Nori'], cats: ['Grãos e farinhas', 'Peixe', 'Japonesa', 'Lanche', 'Almoço'], plan: { r: 'naap', p: 'C' }, mx: { main: 'arroz', lev: { salmao: [0.6, 1.8], atum: [0.6, 1.8] } } },
    { d: SUNO, desc: 'Pepino em vinagre de arroz com wakame.', base: ['Pepino', 'Vinagre de arroz', 'Gergelim'], cats: ['Legumes e verduras', 'Japonesa', 'Almoço', 'Janta', 'Acompanhamento', 'Sem fogo'], plan: { r: 'nppn', p: 'V' }, mx: { main: 'pepino', macro: false } }
  ]);
})();
