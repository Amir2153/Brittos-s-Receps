/* RECEITA: nv3mexico — 6 pratos mexicanos novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;
  const TINGA_N = { kcal: 130, carb: 4, sugar: 2.4, prot: 19, fat: 4, sat: 0.8, fiber: 1, na: 175, ca: 20, fe: 0.8, k: 400 };
  const TORT_N = { kcal: 300, carb: 52, sugar: 1.5, prot: 9.5, fat: 5.5, sat: 0.8, fiber: 4.5, na: 280, ca: 30, fe: 2.4, mg: 60, k: 200 };

  const TORTILHA = dishOf({
    id: 'tortilha', per: 500,
    meta: { cat: 'Mexicana', tipo: 'Tortilha', ativo: 35, pas: 30, main: ['Farinha'], eq: 'Tawa ou frigideira de ferro' },
    title: 'Tortilha de trigo caseira',
    lede: 'Tortilha macia de farinha com atta, pouco óleo e pouco sal, para fajitas, quesadilla e enchiladas. A de mercado tem o dobro de sódio. Base: 500 g de farinha para 12 tortilhas de 20 cm.',
    amount: { label: 'Farinha (total)', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · 12 tortilhas', amount: 500 }] },
    options: [{ id: 'farinha', label: 'Farinha', choices: [{ id: 'mix', label: 'Metade atta' }, { id: 'branca', label: 'Só branca (mais macia)' }], def: 'mix' }],
    servings: c => Math.max(1, Math.round(c.amount / 42)),
    ing: [
      I('farinha', 'Farinha de trigo', 250, 'farinha', { q: o => o.farinha === 'mix' ? 250 : 500 }), I('atta', 'Atta', 250, 'atta', { when: o => o.farinha === 'mix' }),
      I('agua', 'Água morna', 300, {}, { moist: 100, loss: 0.45 }), NV_OLEO(35, { sub: 'na massa' }), I('fermento', 'Fermento químico', 5, 'fermentoquim'), NV_SAL(4)
    ],
    tiles: c => [{ k: 'Rende', v: c.serv + ' tortilhas', s: 'de 20 cm, ≈ ' + nf0.format(c.portion) + ' g cada' }, { k: 'Por tortilha', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => [
      S('massa', 'Massa', ['Farinha' + (c.q.atta ? ' e atta' : '') + ', fermento e sal. Junte o óleo (' + c.g('oleo') + ') e a água morna aos poucos, até a massa ficar macia e não grudar.', 'Sove 3 minutos. Descanse coberta <b>30 minutos</b>: sem descanso, ela encolhe ao abrir.'], 1800, 'Descanso'),
      S('abrir', 'Abrir', ['Bolinhas de ' + nf0.format(c.portion * 1.05) + ' g. Abra com o rolo em discos bem finos de 20 cm, girando um quarto a cada passada.']),
      S('tawa', 'Na tawa', ['Tawa seca em fogo médio-alto. 30 a 40 segundos de cada lado: bolhas e pintas douradas, sem endurecer.', 'Empilhe dentro de um pano: o vapor deixa todas macias.'], 60, 'Cada tortilha')
    ],
    eatLabel: 'Tortilhas consumidas', of: 'tortilha pronta', defaultEat: 45,
    chips: c => [{ label: '1 tortilha', g: Math.round(c.portion) }, { label: '2 tortilhas', g: Math.round(c.portion * 2) }],
    notes: ['Congela separada por papel-manteiga. Aqueça 20 segundos por lado na tawa.', 'É a mesma família do roti: com atta e sem fermento, vira roti.'],
    verse: 'Lc 24.30,31: tomando o pão, abençoou-o e, partindo-o, lhes deu; então se lhes abriram os olhos.'
  });

  const TINGA = dishOf({
    id: 'tinga', per: 1000,
    meta: { cat: 'Mexicana', tipo: 'Frango desfiado', ativo: 25, pas: 20, main: ['Frango'], eq: 'Panela de pressão' },
    title: 'Frango tinga',
    lede: 'Frango desfiado num molho de tomate com cebola e pimenta defumada (chipotle ou páprica defumada). Recheio de tacos, tortilhas e burrito bowl. Base: 1 kg de peito para 6 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 6 porções', amount: 1000 }] },
    options: [{ id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave (crianças)' }, { id: 'media', label: 'Média' }], def: 'suave' }],
    servings: c => Math.max(1, Math.round(c.amount / 170)),
    ing: [
      I('frango', 'Peito de frango', 1000, 'frango', { loss: 0.25 }), I('tomate', 'Tomate', 500, 'tomate', { loss: 0.35 }), NV_CEB(300, { sub: 'metade batida no molho, metade em fatias' }), NV_ALHO(15),
      I('paprica', 'Páprica defumada', 8, 'paprica'), I('chipotle', 'Pimenta chipotle ou calabresa', 3, 'pimentaseca', { when: o => o.picancia === 'media' }),
      I('oregano', 'Orégano', 2, 'oregano'), I('cominho', 'Cominho em pó', 2, 'cominho'), NV_OLEO(25), NV_SAL(4.5), NV_AGUA(300, 0.6)
    ],
    steps: c => [
      S('frango', 'Cozinhar o frango', ['Frango com a água e 1 pitada do sal, pressão por <b>10 minutos</b>. Desfie. Guarde o caldo.'], 600, 'Pressão'),
      S('molho', 'Molho', ['Bata o tomate, metade da cebola, o alho, a páprica' + (c.q.chipotle ? ', a pimenta' : '') + ', o orégano, o cominho e 1 concha do caldo.']),
      S('refoga', 'Refogar', ['Óleo (' + c.g('oleo') + '), a outra metade da cebola em fatias por 6 minutos, até dourar.', 'Molho batido e sal (' + c.g('sal') + '). Ferva 8 minutos.'], 840),
      S('junta', 'Juntar', ['Frango desfiado e um pouco do caldo. Fogo baixo até ficar úmido, não aguado (5 minutos).'], 300)
    ],
    eatLabel: 'Tinga consumida', of: 'frango tinga pronto', defaultEat: 200,
    notes: ['Congela bem em porções.', 'Vai com a tortilha caseira, o feijão refrito e o pico de gallo do Burrito bowl.'],
    verse: 'Rm 12.13: comunicai com os santos nas suas necessidades; segui a hospitalidade. Panela que rende é panela que recebe visita.'
  });

  const ENCH = dishOf({
    id: 'enchiladas', per: 1000,
    meta: { cat: 'Mexicana', tipo: 'Tortilha recheada no forno', ativo: 30, pas: 25, main: ['Frango', 'Tortilha'], eq: 'Forno elétrico e refratário 30×20' },
    title: 'Enchiladas de frango no forno',
    lede: 'Tortilhas recheadas com frango tinga e feijão, enroladas, cobertas de molho de tomate apimentado e um pouco de queijo, gratinadas. Base: 1 kg de frango tinga para 8 enchiladas bem recheadas, 1 por porção.',
    amount: { label: 'Frango tinga pronto', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · refratário 30×20', amount: 1000 }] },
    options: [{ id: 'tortilha', label: 'Tortilha', choices: [{ id: 'casa', label: 'Caseira (cartão)' }, { id: 'milho', label: 'De milho, de mercado' }], def: 'casa' }],
    servings: c => Math.max(1, Math.round(c.amount / 125)),
    ing: [
      I('tinga', 'Frango tinga (cartão)', 1000, TINGA_N),
      I('tortilha', 'Tortilhas', 360, TORT_N, { n: o => o.tortilha === 'milho' ? NUT.tortilhamilho : TORT_N, h: g => H.un(g, 45, 'tortilha', 'tortilhas') }),
      I('feijao', 'Feijão cozido sem sal, amassado', 300, { kcal: 120, carb: 19, prot: 7.5, fat: 1.5, fiber: 6, na: 5, fe: 1.8, k: 400 }),
      I('molho', 'Molho de tomate sem sal, com cominho e páprica', 400, { kcal: 45, carb: 5.5, sugar: 3.6, prot: 1.2, fat: 2.6, fiber: 1.5, na: 30, ca: 15, k: 300 }, { loss: 0.1 }),
      I('queijo', 'Muçarela ralada', 40, 'mussarela'), I('coentro', 'Coentro', 20, 'coentro'), I('iogurte', 'Iogurte grego (no lugar do creme azedo)', 120, 'iogurtedrenado')
    ],
    steps: c => [
      S('monta', 'Rechear', ['Concha de molho no fundo do refratário.', 'Em cada tortilha: frango e feijão numa faixa, enrole bem apertado e ponha com a emenda para baixo, uma ao lado da outra.']),
      S('cobre', 'Cobrir', ['Resto do molho por cima, cobrindo as pontas (senão endurecem), e o queijo (' + c.g('queijo') + ').']),
      S('forno', 'Gratinar', [FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '15 min' }, { f: 'Assar', T: 190, r: 'cb', min: '15 min' }, { f: 'Gratinar', T: 220, r: 'c', min: '5 min' }], { grade: 'do meio' })], 1200, 'Forno'),
      S('serve', 'Servir', ['Coentro e uma colherada de iogurte grego por cima de cada uma.'])
    ],
    eatLabel: 'Enchiladas consumidas', of: 'enchiladas prontas', defaultEat: 270,
    notes: ['Uma enchilada bem recheada por pessoa (cerca de 270 g). Monta na véspera, coberta, e assa no dia.', 'O sódio fica perto de 400 mg porque o feijão vai sem sal: a tinga e a tortilha já trazem o sal do prato.'],
    verse: 'At 2.46: partindo o pão em casa, tomavam as refeições com alegria e singeleza de coração.'
  });

  const QUES = dishOf({
    id: 'quesadilla', per: 400,
    meta: { cat: 'Mexicana', tipo: 'Tortilha na chapa', ativo: 15, pas: 0, main: ['Frango', 'Tortilha'], eq: 'Tawa ou frigideira' },
    title: 'Quesadilla de frango',
    lede: 'Tortilha dobrada com frango desfiado, pimentão, pouco queijo e feijão, tostada na tawa até derreter. Lanche de 10 minutos com sobra de frango. Base: 400 g de frango desfiado para 4 quesadillas.',
    amount: { label: 'Frango desfiado pronto', min: 100, max: 1200, step: 100, def: 400, unit: 'g', ticks: ['100 g', '600 g', '1,2 kg'], presets: [{ label: '400 g · 4 quesadillas', amount: 400 }] },
    options: [{ id: 'feijao', label: 'Feijão dentro', choices: [{ id: 'com', label: 'Com' }, { id: 'sem', label: 'Sem' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.amount / 100)),
    ing: [
      I('frango', 'Frango desfiado (tinga ou cozido)', 400, TINGA_N), I('tortilha', 'Tortilhas caseiras', 180, TORT_N, { h: g => H.un(g, 45, 'tortilha', 'tortilhas') }),
      I('queijo', 'Muçarela ralada', 45, 'mussarela'), I('pimentao', 'Pimentão em tiras', 100, 'pimentao', { loss: 0.2 }),
      I('feijao', 'Feijão amassado', 120, { kcal: 120, carb: 19, prot: 7.5, fat: 1.5, fiber: 6, na: 100, fe: 1.8, k: 400 }, { when: o => o.feijao === 'com' }),
      I('coentro', 'Coentro', 10, 'coentro'), NV_OLEO(4, { sub: 'só para untar a tawa' })
    ],
    steps: c => [
      S('recheio', 'Rechear', ['Pimentão na tawa por 3 minutos, até murchar. Reserve.', 'Em metade de cada tortilha: ' + (c.q.feijao ? 'feijão espalhado fino, ' : '') + 'frango, pimentão, queijo e coentro. Dobre ao meio.'], 180),
      S('tosta', 'Tostar', ['Tawa em fogo médio, untada com papel e o óleo. <b>2 a 3 minutos</b> de cada lado, apertando com a espátula, até o queijo derreter.'], 300, 'Cada lado'),
      S('corta', 'Cortar', ['Espere 1 minuto e corte em 3 triângulos.'])
    ],
    eatLabel: 'Quesadilla consumida', of: 'quesadilla pronta', defaultEat: 200,
    notes: ['Sirva com pico de gallo ou guacamole do Burrito bowl.'],
    verse: 'Ec 9.7: vai, come com alegria o teu pão. A refeição rápida também é recebida com gratidão.'
  });

  const RANCH = dishOf({
    id: 'rancheros', per: 1,
    meta: { cat: 'Mexicana', tipo: 'Ovos', ativo: 20, pas: 0, main: ['Ovos'], eq: 'Frigideira larga com tampa' },
    title: 'Huevos rancheros',
    lede: 'Ovos cozidos dentro de um molho de tomate com pimentão e feijão, servidos sobre tortilha. Café da manhã mexicano de fazenda. Base: 6 ovos para 3 porções.',
    amount: { label: 'Ovos', min: 2, max: 12, step: 1, def: 6, unit: 'ovos', ticks: ['2', '6', '12'], presets: [{ label: '6 ovos · 3 pessoas', amount: 6 }] },
    options: [{ id: 'tortilha', label: 'Tortilha', choices: [{ id: 'com', label: 'Com tortilha' }, { id: 'sem', label: 'Sem (só o prato)' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.amount / 2)),
    ing: [
      I('ovo', 'Ovos', 50, 'ovo', { sub: 'sem casca, 50 g cada', h: g => H.un(g, 50, 'ovo', 'ovos') }),
      I('tomate', 'Tomate', 50, 'tomate', { loss: 0.35 }), I('cebola', 'Cebola', 12.5, 'cebola', { loss: 0.4 }), I('pimentao', 'Pimentão', 12.5, 'pimentao'), I('alho', 'Alho', 1, 'alho'),
      I('feijao', 'Feijão cozido', 25, { kcal: 127, carb: 22.8, prot: 8.7, fat: 0.5, fiber: 6.4, na: 2, fe: 2.1, k: 405 }), I('cominho', 'Cominho', 0.2, 'cominho'),
      I('tortilha', 'Tortilha caseira', 22.5, TORT_N, { when: o => o.tortilha === 'com', h: g => H.un(g, 45, 'tortilha', 'tortilhas') }),
      I('coentro', 'Coentro', 2, 'coentro'), NV_OLEO(1.5), NV_SAL(0.1)
    ],
    steps: c => [
      S('molho', 'Molho', ['Óleo (' + c.g('oleo') + '), cebola e pimentão por 4 minutos. Alho, cominho, tomate picado e sal (' + c.g('sal') + ') por 6 minutos, amassando.', 'Junte o feijão.'], 600),
      S('ovos', 'Ovos no molho', ['Abra ' + c.amount + ' covinhas no molho e quebre um ovo em cada.', 'Tampa e fogo baixo por <b>5 a 6 minutos</b>: clara firme, gema mole. Para as crianças, 8 minutos.'], 360),
      S('serve', 'Servir', [c.q.tortilha ? 'Tortilha aquecida na tawa no prato, ovos e molho por cima, coentro.' : 'Direto da frigideira, com coentro.'])
    ],
    eatLabel: 'Prato consumido', of: 'ovos com molho', defaultEat: 250,
    notes: ['Gema mole: use ovos frescos. Para crianças pequenas, gema firme.'],
    verse: 'Lm 3.22,23: as misericórdias do Senhor se renovam cada manhã.'
  });

  const SOPA = dishOf({
    id: 'sopatortilla', per: 500,
    meta: { cat: 'Mexicana', tipo: 'Sopa', ativo: 25, pas: 25, main: ['Frango'], eq: 'Panela e forno elétrico' },
    title: 'Sopa de tortilla',
    lede: 'Caldo de tomate com frango desfiado, servido com tiras de tortilha assada, abacate, coentro e limão. Base: 500 g de frango para 6 pratos.',
    amount: { label: 'Peito de frango cru', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · 6 pratos', amount: 500 }] },
    options: [{ id: 'abacate', label: 'Abacate', choices: [{ id: 'com', label: 'Com abacate' }, { id: 'sem', label: 'Sem' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.amount / 85)),
    ing: [
      I('frango', 'Peito de frango', 500, 'frango', { loss: 0.2 }), I('tomate', 'Tomate', 500, 'tomate', { loss: 0.2 }), NV_CEB(150), NV_ALHO(15),
      I('paprica', 'Páprica defumada', 5, 'paprica'), I('cominho', 'Cominho', 2, 'cominho'), I('milho', 'Milho verde', 100, 'milho'),
      I('tortilha', 'Tortilhas em tiras', 135, TORT_N, { h: g => H.un(g, 45, 'tortilha', 'tortilhas') }), I('abacate', 'Abacate', 150, 'abacate', { when: o => o.abacate === 'com' }),
      I('coentro', 'Coentro', 20, 'coentro'), I('limao', 'Limão', 30, 'limao'), NV_OLEO(15), NV_SAL(4), NV_AGUA(1500, 0.2)
    ],
    steps: c => [
      S('tiras', 'Tiras crocantes', ['Tortilhas em tiras finas, pinceladas com um pouco do óleo.', FORNO([{ f: 'Assar', T: 200, r: 'cb', min: '8 a 10 min' }], { grade: 'do meio', nota: 'Ou na air fryer, 180 °C por 5 minutos.' })], 540, 'Forno'),
      S('base', 'Base', ['Bata tomate, cebola, alho, páprica e cominho.', 'Panela com o resto do óleo, o creme batido por 5 minutos até escurecer um pouco.'], 300),
      S('caldo', 'Caldo', ['Água (' + c.g('agua') + '), frango inteiro e sal (' + c.g('sal') + '). Fogo baixo por <b>20 minutos</b>. Tire, desfie e volte com o milho.'], 1200),
      S('serve', 'Servir', ['No prato: caldo e frango, tiras de tortilha, ' + (c.q.abacate ? 'cubos de abacate, ' : '') + 'coentro e limão.'])
    ],
    eatLabel: 'Sopa consumida', of: 'sopa com acompanhamentos', defaultEat: 400,
    notes: ['As tiras vão na hora de servir, para não amolecer.'],
    verse: 'Sl 23.5: preparas uma mesa perante mim. Uma tigela de sopa é mesa posta pela providência.'
  });

  NV({ id: 'nv3mexico', family: 'México (novas)', meta: { cat: 'Mexicana', tipo: 'México', ativo: 25, pas: 20, main: ['Frango'], eq: '' } }, [
    { d: TORTILHA, desc: 'Tortilha de farinha e atta na tawa.', base: ['Farinha', 'Água', 'Óleo', 'Sal'], cats: ['Grãos e farinhas', 'Mexicana', 'Almoço', 'Janta', 'Pães e massas', 'Base caseira'], plan: { r: 'appa', p: 'C' }, mx: { main: ['farinha', 'atta'], macro: false } },
    { d: TINGA, desc: 'Frango desfiado no molho de tomate defumado.', base: ['Frango desfiado', 'Tomate e cebola', 'Páprica defumada'], cats: ['Frango', 'Mexicana', 'Almoço', 'Janta', 'Prato principal', 'Panela de pressão'], plan: { r: 'nppa', p: 'P' }, mx: { main: 'frango', lev: { oleo: [0.3, 1], tomate: [0.5, 2] } } },
    { d: ENCH, desc: 'Tortilhas recheadas e gratinadas.', base: ['Tortilha', 'Recheio de frango', 'Molho de tomate'], cats: ['Frango', 'Grãos e farinhas', 'Mexicana', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'PC' }, mx: { main: 'tinga', free: ['tortilha'], lev: { tortilha: [0.5, 1.5], queijo: [0.3, 1], feijao: [0.5, 2] } } },
    { d: QUES, desc: 'Tortilha com frango e queijo na tawa.', base: ['Tortilha', 'Queijo', 'Recheio'], cats: ['Frango', 'Laticínios', 'Mexicana', 'Lanche', 'Janta', 'Prato principal'], plan: { r: 'nnpp', p: 'PC' }, mx: { main: 'frango', free: ['tortilha'], lev: { queijo: [0.3, 1], tortilha: [0.5, 1.5] } } },
    { d: RANCH, desc: 'Ovos no molho de tomate e feijão.', base: ['Ovos', 'Molho de tomate', 'Feijão'], cats: ['Ovos', 'Leguminosas', 'Mexicana', 'Café da manhã', 'Almoço', 'Prato principal'], plan: { r: 'ppan', p: 'P' }, mx: { main: 'ovo', lev: { tortilha: [0, 2], feijao: [0.5, 2], oleo: [0.3, 1] } } },
    { d: SOPA, desc: 'Caldo de tomate, frango e tortilha crocante.', base: ['Caldo de tomate', 'Frango', 'Tortilha'], cats: ['Frango', 'Mexicana', 'Almoço', 'Janta', 'Sopa'], plan: { r: 'nppn', p: 'PC' }, mx: { main: 'frango', lev: { tortilha: [0.3, 1.5], abacate: [0, 1.5], oleo: [0.3, 1] } } }
  ]);
})();
