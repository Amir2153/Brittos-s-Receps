/* RECEITA: nv2italia — 7 pratos italianos novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;

  const POMODORO = dishOf({
    id: 'pomodoro', per: 1000,
    meta: { cat: 'Italiana', tipo: 'Molho de tomate', ativo: 15, pas: 40, main: ['Tomate'], eq: 'Panela larga' },
    title: 'Molho pomodoro caseiro',
    lede: 'Molho de tomate fresco com alho, azeite e manjericão, sem açúcar e com pouco sal. Base da massa, da parmegiana, do polpettone e da pizza. Base: 1 kg de tomate para cerca de 700 g de molho.',
    amount: { label: 'Tomate maduro', min: 500, max: 4000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '2 kg', '4 kg'], presets: [{ label: '1 kg · 1 pote', amount: 1000 }, { label: '3 kg · congelar', amount: 3000 }] },
    options: [{ id: 'tom', label: 'Tomate', choices: [{ id: 'fresco', label: 'Fresco' }, { id: 'lata', label: 'Pelado em lata' }], def: 'fresco' }],
    servings: c => Math.max(1, Math.round(c.cooked / 100)),
    ing: [
      I('tomate', 'Tomate', 1000, 'tomate', { loss: 0.3, n: o => o.tom === 'lata' ? Object.assign({}, NUT.tomate, { na: 120 }) : NUT.tomate, sub: c => c.o.tom === 'lata' ? 'pelado em lata, com o suco' : 'maduro, sem pele' }),
      NV_ALHO(20), NV_AZ(20), I('manjericao', 'Manjericão fresco (selasih)', 10, 'manjericao'), I('oregano', 'Orégano seco', 1, 'oregano'), NV_SAL(3)
    ],
    tiles: c => [{ k: 'Rende', v: '≈ ' + nf0.format(c.cooked) + ' g', s: 'de molho' }, { k: 'Por 100 g', v: nf0.format(c.n.kcal) + ' kcal', s: nf0.format(c.n.na) + ' mg de sódio' }],
    steps: c => [
      S('pele', 'Tirar a pele', c.o.tom === 'lata' ? ['Amasse o tomate pelado com a mão ou o garfo, com o suco.'] : ['Corte um X no fundo de cada tomate, 30 segundos em água fervendo, depois água gelada. A pele sai com os dedos.', 'Pique grosso, com as sementes.'], 0),
      S('alho', 'Alho', ['Azeite (' + c.g('azeite') + ') e alho em lâminas em fogo baixo, até perfumar sem dourar (2 minutos).'], 120),
      S('apurar', 'Apurar', ['Tomate e sal (' + c.g('sal') + '). Fogo baixo, semitampado, por <b>35 minutos</b>, mexendo de vez em quando.', 'Ponto: a colher deixa um caminho no fundo da panela.'], 2100),
      S('fim', 'Finalizar', ['Desligue, junte o manjericão rasgado e o orégano. Para molho liso, bata com o mixer.'])
    ],
    eatLabel: 'Molho consumido', of: 'molho pronto', defaultEat: 100,
    chips: c => [{ label: '1 concha · 100 g', g: 100 }, { label: '2 conchas · 200 g', g: 200 }],
    notes: ['Congela até 3 meses em potes de 250 g.', 'Ficou ácido? 1 pitada de bicarbonato no fim, não açúcar.'],
    verse: 'Gn 8.22: enquanto a terra durar, sementeira e sega não cessarão. Cada tomate maduro é a fidelidade de Deus às estações.'
  });

  const RAGU = dishOf({
    id: 'ragu', per: 500,
    meta: { cat: 'Italiana', tipo: 'Molho de carne', ativo: 25, pas: 90, main: ['Carne moída'], eq: 'Panela de fundo grosso' },
    title: 'Ragù à bolonhesa magro',
    lede: 'Carne moída magra cozida devagar com cebola, cenoura, salsão e tomate. Versão leve: sem bacon, com leite desnatado no lugar do leite integral. Base: 500 g de carne para 6 porções de molho.',
    amount: { label: 'Carne moída magra', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 6 porções', amount: 500 }, { label: '1,5 kg · congelar', amount: 1500 }] },
    options: [{ id: 'carne', label: 'Carne', choices: [{ id: 'bufalo', label: 'Búfalo moído' }, { id: 'boi', label: 'Boi (topside moído)' }], def: 'bufalo' }],
    servings: c => Math.max(1, Math.round(c.amount / 85)),
    ing: [
      I('carne', 'Carne moída magra', 500, 'bufalomoido', { n: o => o.carne === 'boi' ? NUT.boi : NUT.bufalomoido, loss: 0.25 }),
      NV_CEB(150), I('cenoura', 'Cenoura', 100, 'cenoura', { loss: 0.2, sub: 'em cubinhos' }), I('aipo', 'Salsão (saderi)', 80, 'aipo', { loss: 0.2, sub: 'em cubinhos' }), NV_ALHO(10),
      I('tomate', 'Tomate pelado ou passata', 600, 'tomatepure', { loss: 0.35 }), I('leite', 'Leite desnatado', 100, { kcal: 34, carb: 5, sugar: 5, prot: 3.4, fat: 0.1, na: 42, ca: 122, k: 156 }, { loss: 0.5 }),
      NV_AZ(15), NV_SAL(3), I('louro', 'Louro', 0.5, {}, { noMass: true, h: () => '1 folha' })
    ],
    steps: c => [
      S('sofrito', 'Soffritto', ['Azeite (' + c.g('azeite') + '), cebola, cenoura e salsão em fogo médio-baixo por <b>10 minutos</b>, até ficarem macios e doces.'], 600),
      S('carne', 'Carne', ['Aumente o fogo, junte a carne e o alho, desmanchando com a colher, até perder o rosado e secar a água (8 minutos).'], 480),
      S('leite', 'Leite', ['Leite (' + c.g('leite') + ') e deixe evaporar quase todo: deixa a carne macia.'], 300),
      S('apura', 'Apurar', ['Tomate, louro e sal (' + c.g('sal') + '). Fogo mínimo, tampa entreaberta, <b>1 h 15 min</b>. Mexa a cada 15 minutos; se secar, um pouco de água.'], 4500)
    ],
    eatLabel: 'Ragù consumido', of: 'molho pronto', defaultEat: 150,
    notes: ['Sirva com macarrão integral (80 g seco por pessoa) ou na lasanha de berinjela.', 'Fica melhor no dia seguinte. Congela bem.'],
    verse: 'Is 28.24-29: também isso procede do Senhor, que é maravilhoso em conselho. O fogo baixo e a paciência são sabedoria que ele dá.'
  });

  const PARMEGIANA = dishOf({
    id: 'parmegiana', per: 1000,
    meta: { cat: 'Italiana', tipo: 'Frango no forno', ativo: 35, pas: 30, main: ['Frango'], eq: 'Forno elétrico e assadeira' },
    title: 'Frango à parmegiana no forno',
    lede: 'Bifes de frango empanados em panko com parmesão, assados em vez de fritos, cobertos com molho pomodoro e muçarela gratinada. Base: 1 kg de peito para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'queijo', label: 'Cobertura', choices: [{ id: 'mussarela', label: 'Muçarela' }, { id: 'leve', label: 'Metade (mais leve)' }], def: 'leve' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('frango', 'Peito de frango em bifes de 1,5 cm', 1000, 'frango', { loss: 0.25 }),
      I('clara', 'Claras (para empanar)', 100, 'clara', { h: g => H.un(g, 33, 'clara', 'claras') }), I('panko', 'Farinha panko', 40, 'panko'), I('parmesao', 'Parmesão ralado', 10, 'parmesao'),
      I('molho', 'Molho pomodoro (cartão)', 320, { kcal: 45, carb: 5.5, sugar: 3.6, prot: 1.2, fat: 2.6, fiber: 1.5, na: 160, ca: 15, k: 300 }, { loss: 0.1 }),
      I('mussarela', 'Muçarela ralada', 150, 'mussarela', { q: o => o.queijo === 'leve' ? 60 : 120 }),
      NV_AZ(15, { sub: 'spray ou pincel, por cima do empanado' }), NV_SAL(0.3), I('oregano', 'Orégano', 1, 'oregano')
    ],
    steps: c => [
      S('bifes', 'Bifes', ['Abra os bifes entre dois plásticos com o fundo de uma panela até 1,5 cm, por igual. Sal (' + c.g('sal') + ') dos dois lados.']),
      S('empana', 'Empanar', ['Claras batidas com o garfo num prato; panko com o parmesão noutro.', 'Bife na clara, depois no panko, apertando. Na assadeira com papel-manteiga, pincelado com o azeite.']),
      S('forno1', 'Assar o empanado', [FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '15 min' }, { f: 'Assar', T: 220, r: 'cb', min: '12 min' }, { f: 'Virar e assar', T: 220, r: 'cb', min: '8 min' }], { grade: 'do meio' })], 1200, 'Forno'),
      S('gratina', 'Gratinar', ['Molho (' + c.g('molho') + ') por cima de cada bife, muçarela (' + c.g('mussarela') + ') e orégano.', FORNO([{ f: 'Gratinar', T: 220, r: 'c', min: '6 a 8 min' }], { grade: 'de cima' })], 420, 'Gratinar')
    ],
    eatLabel: 'Parmegiana consumida', of: 'frango com molho e queijo', defaultEat: 300,
    notes: ['Assar em vez de fritar corta cerca de 15 g de gordura por porção.', 'Na air fryer: 200 °C por 10 minutos, vira, mais 6; depois molho e queijo por 4 minutos.'],
    verse: 'Fp 4.11,12: aprendi a viver contente em toda e qualquer situação. Até o prato de domingo pode ser feito com moderação e alegria.'
  });

  const POLPETTONE = dishOf({
    id: 'polpettone', per: 1000,
    meta: { cat: 'Italiana', tipo: 'Rolo de carne', ativo: 25, pas: 50, main: ['Frango moído'], eq: 'Forno elétrico e forma de bolo inglês' },
    title: 'Polpettone de frango',
    lede: 'Rolo de frango moído temperado, com aveia no lugar do pão, recheado de espinafre e muçarela, assado e coberto de molho de tomate. Base: 1 kg de frango moído para 6 porções.',
    amount: { label: 'Frango moído cru', min: 500, max: 2000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,25 kg', '2 kg'], presets: [{ label: '1 kg · 1 forma', amount: 1000 }] },
    options: [{ id: 'recheio', label: 'Recheio', choices: [{ id: 'espinafre', label: 'Espinafre e muçarela' }, { id: 'sem', label: 'Sem recheio' }], def: 'espinafre' }],
    servings: c => Math.max(1, Math.round(c.amount / 170)),
    ing: [
      I('frango', 'Peito de frango moído (ayam kisar)', 1000, 'frango', { loss: 0.2, sub: 'peça para moer o peito sem pele' }),
      I('aveia', 'Aveia em flocos finos', 60, 'aveiaflocos'), I('ovo', 'Ovo', 50, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), NV_CEB(100, { loss: 0.3, sub: 'ralada' }), NV_ALHO(15),
      I('salsinha', 'Salsinha', 15, 'salsinha'), I('paprica', 'Páprica', 4, 'paprica'),
      I('espinafre', 'Espinafre', 150, 'palak', { when: o => o.recheio === 'espinafre', loss: 0.5 }), I('mussarela', 'Muçarela', 80, 'mussarela', { when: o => o.recheio === 'espinafre' }),
      I('molho', 'Molho pomodoro (cartão)', 300, { kcal: 45, carb: 5.5, sugar: 3.6, prot: 1.2, fat: 2.6, fiber: 1.5, na: 160, ca: 15, k: 300 }, { loss: 0.1 }),
      NV_AZ(10), NV_SAL(2)
    ],
    steps: c => [
      S('massa', 'Massa', ['Frango, aveia, ovo, cebola ralada, alho, salsinha, páprica e sal (' + c.g('sal') + '). Misture com as mãos só até ligar.', '15 minutos na geladeira: a aveia hidrata e a massa firma.'], 900, 'Geladeira'),
      S('enrola', 'Montar', c.q.espinafre ? ['Abra a massa num retângulo de 1,5 cm sobre plástico. Espinafre murcho e bem espremido e a muçarela por cima.', 'Enrole com a ajuda do plástico, feche as pontas e ponha na forma untada com o azeite.'] : ['Molde um rolo e ponha na forma untada com o azeite.']),
      S('forno', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '15 min' }, { f: 'Assar', T: 190, r: 'cb', min: '35 min' }, { f: 'Com o molho por cima', T: 200, r: 'cb', min: '10 min' }], { grade: 'do meio', nota: 'Pronto a 74 °C no centro.' })], 2700, 'Forno'),
      S('descansa', 'Descansar', ['10 minutos antes de fatiar: não desmancha.'], 600, 'Descanso')
    ],
    eatLabel: 'Polpettone consumido', of: 'polpettone com molho', defaultEat: 220,
    notes: ['Fatiado e frio, vira recheio de sanduíche para a marmita.'],
    verse: 'Ef 4.16: o corpo bem ajustado e ligado pelo auxílio de todas as juntas. Ingredientes diferentes, um só prato.'
  });

  const LASANHA = dishOf({
    id: 'lasanhaberinjela', per: 1000,
    meta: { cat: 'Italiana', tipo: 'Lasanha sem massa', ativo: 40, pas: 45, main: ['Berinjela', 'Carne moída'], eq: 'Forno elétrico e refratário 30×20' },
    title: 'Lasanha de berinjela',
    lede: 'Fatias de berinjela assadas no lugar da massa, intercaladas com ragù magro, ricota e muçarela. Base: 1 kg de berinjela para 6 porções.',
    amount: { label: 'Berinjela', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · refratário 30×20', amount: 1000 }] },
    options: [{ id: 'molho', label: 'Recheio', choices: [{ id: 'ragu', label: 'Ragù de carne' }, { id: 'veg', label: 'Só ricota e molho de tomate' }], def: 'ragu' }],
    servings: c => Math.max(1, Math.round(c.amount / 170)),
    ing: [
      I('berinjela', 'Berinjela em fatias de 0,5 cm no comprido', 1000, 'berinjela', { loss: 0.4 }),
      I('ragu', 'Ragù magro (cartão)', 900, { kcal: 105, carb: 4.5, sugar: 3, prot: 12.5, fat: 4.2, sat: 1.6, fiber: 1.2, na: 140, fe: 1.4, k: 380, zn: 2.2 }, { when: o => o.molho === 'ragu', loss: 0.1 }),
      I('pomodoro', 'Molho pomodoro (cartão)', 600, { kcal: 45, carb: 5.5, sugar: 3.6, prot: 1.2, fat: 2.6, fiber: 1.5, na: 160, ca: 15, k: 300 }, { when: o => o.molho === 'veg', loss: 0.1 }),
      I('ricota', 'Ricota caseira', 250, 'ricota'), I('mussarela', 'Muçarela ralada', 90, 'mussarela'), I('parmesao', 'Parmesão', 10, 'parmesao'),
      NV_AZ(20, { sub: 'pincelado nas fatias' }), NV_SAL(0.2), I('manjericao', 'Manjericão', 10, 'manjericao')
    ],
    steps: c => [
      S('assa', 'Assar a berinjela', ['Fatias na assadeira com papel-manteiga, pinceladas com o azeite e o sal.', FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '15 min' }, { f: 'Assar', T: 220, r: 'cb', min: '15 min' }], { grade: 'do meio', nota: 'Até dobrar sem quebrar. Assada não fica aguada na lasanha.' })], 900, 'Forno'),
      S('monta', 'Montar', ['Fina camada de molho, berinjela, ' + (c.q.ragu ? 'ragù' : 'molho') + ', colheradas de ricota. Repita 3 vezes.', 'Termine com molho, muçarela e parmesão.']),
      S('forno', 'Gratinar', [FORNO([{ f: 'Assar coberto com alumínio', T: 190, r: 'cb', min: '20 min' }, { f: 'Descobrir e gratinar', T: 220, r: 'c', min: '8 a 10 min' }], { grade: 'do meio' })], 1800, 'Forno'),
      S('desc', 'Descansar', ['15 minutos antes de cortar, para firmar. Manjericão por cima.'], 900, 'Descanso')
    ],
    eatLabel: 'Lasanha consumida', of: 'lasanha pronta', defaultEat: 350,
    notes: ['Monta na véspera e assa no dia.', 'A berinjela grande da Malásia (terung panjang) também serve: fatias no comprido.'],
    verse: 'Mt 13.33: o reino dos céus é semelhante ao fermento… até tudo ficar levedado. Camada por camada, as coisas boas se formam devagar.'
  });

  const ACQUA = dishOf({
    id: 'acquapazza', per: 1000,
    meta: { cat: 'Italiana', tipo: 'Peixe', ativo: 15, pas: 15, main: ['Peixe'], eq: 'Frigideira larga com tampa' },
    title: 'Peixe all’acqua pazza',
    lede: 'Peixe branco cozido em pouco caldo de tomate-cereja, alho, azeitona e salsinha. Rápido, leve e cheiroso. Base: 1 kg de filé para 5 porções.',
    amount: { label: 'Filé de peixe branco', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'tilapia', label: 'Tilápia' }, { id: 'kurau', label: 'Ikan kurau ou siakap' }], def: 'tilapia' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('peixe', 'Filé de peixe branco', 1000, 'tilapia', { n: o => o.peixe === 'kurau' ? NUT.peixebranco : NUT.tilapia, loss: 0.2 }),
      I('tomate', 'Tomate-cereja', 400, 'tomate', { loss: 0.2, sub: 'cortados ao meio' }), NV_ALHO(20), I('azeitona', 'Azeitona preta', 40, 'azeitona'),
      I('salsinha', 'Salsinha', 25, 'salsinha'), I('pimenta', 'Pimenta calabresa', 1, 'pimentaseca'), NV_AZ(22), NV_SAL(2), NV_AGUA(250, 0.4)
    ],
    steps: c => [
      S('seca', 'Secar o peixe', ['Seque bem e salgue com metade do sal 10 minutos antes.'], 600, 'Sal'),
      S('base', 'Base', ['Azeite (' + c.g('azeite') + '), alho em lâminas e pimenta em fogo médio por 1 minuto. Tomate e azeitona por 3 minutos, amassando alguns tomates.', 'Água (' + c.g('agua') + ') e o resto do sal. Ferveu, baixe o fogo.'], 240),
      S('peixe', 'Cozinhar', ['Peixe numa camada só, regando com o caldo. Tampa e <b>8 minutos</b>: lasca fácil com o garfo.'], 480),
      S('fim', 'Servir', ['Salsinha por cima e o caldo por cima do peixe no prato.'])
    ],
    eatLabel: 'Peixe consumido', of: 'peixe com o caldo', defaultEat: 280,
    notes: ['Bom com arroz ou com pão para molhar no caldo.', 'Peixe congelado: descongele na geladeira e seque bem.'],
    verse: 'Jo 21.9-13: Jesus preparou peixe sobre as brasas e chamou os discípulos para comer. O Senhor ressuscitado serviu à mesa.'
  });

  const FOCACCIA = dishOf({
    id: 'focaccia', per: 500,
    meta: { cat: 'Italiana', tipo: 'Pão', ativo: 25, pas: 180, main: ['Farinha'], eq: 'Forno elétrico e assadeira 30×40' },
    title: 'Focaccia',
    lede: 'Pão baixo e aerado, de massa bem hidratada, com azeite, alecrim e tomate-cereja. Massa pode ter parte de atta. Base: 500 g de farinha para uma assadeira de 30×40 (12 pedaços).',
    amount: { label: 'Farinha', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · assadeira 30×40', amount: 500 }] },
    options: [{ id: 'farinha', label: 'Farinha', choices: [{ id: 'branca', label: 'Só farinha para pão' }, { id: 'mix', label: '70% branca, 30% atta' }], def: 'branca' }],
    servings: c => Math.max(1, Math.round(c.amount / 42)),
    ing: [
      I('farinha', 'Farinha para pão (tepung roti)', 500, 'farinha', { q: o => o.farinha === 'mix' ? 350 : 500 }), I('atta', 'Atta', 150, 'atta', { when: o => o.farinha === 'mix' }),
      I('agua', 'Água fria', 400, {}, { moist: 100, loss: 0.38 }), I('fermento', 'Fermento biológico seco', 4, { kcal: 325, prot: 40, carb: 41, fiber: 27, na: 51, k: 955 }),
      NV_SAL(10, { h: g => H.ccha(g, 6), key: false }), NV_AZ(40, { sub: 'metade na forma, metade por cima' }),
      I('tomate', 'Tomate-cereja', 150, 'tomate', { loss: 0.3 }), I('alecrim', 'Alecrim', 3, 'oregano')
    ],
    steps: c => [
      S('mistura', 'Misturar', ['Farinha' + (c.q.atta ? ' e atta' : '') + ', fermento e água fria. Misture até não ter farinha seca. Descanse 20 minutos.', 'Junte o sal e aperte com os dedos molhados até sumir.'], 1200, 'Descanso'),
      S('dobras', 'Dobras', ['4 séries de dobras (puxe a borda e dobre por cima, girando a tigela), a cada 30 minutos.', 'No calor da Malásia (sala acima de 28 °C), faça na geladeira de um dia para o outro: fica melhor.'], 1800, 'Dobra'),
      S('forma', 'Na assadeira', ['Metade do azeite na assadeira. Despeje a massa e deixe crescer <b>1 hora</b> (ou 2 h saindo da geladeira).', 'Afunde os dedos até o fundo, tomate e alecrim nos buracos, o resto do azeite por cima.'], 3600, 'Crescer'),
      S('forno', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 230, r: 'cb', min: '20 min' }, { f: 'Assar', T: 220, r: 'b', min: '15 min' }, { f: 'Dourar', T: 220, r: 'cb', min: '8 a 10 min' }], { grade: 'de baixo' })], 1500, 'Forno')
    ],
    eatLabel: 'Focaccia consumida', of: 'focaccia assada', defaultEat: 70,
    chips: c => [{ label: '1 pedaço · 70 g', g: 70 }, { label: '2 pedaços · 140 g', g: 140 }],
    naLimit: 400,
    notes: ['Hidratação de 80%: é mole mesmo. Mãos molhadas, não farinha.', 'Pedaço de 70 g é pão para uma refeição, não acompanhamento a mais.'],
    verse: 'Mt 6.11: o pão nosso de cada dia dá-nos hoje.'
  });

  NV({ id: 'nv2italia', family: 'Itália (novas)', meta: { cat: 'Italiana', tipo: 'Itália', ativo: 30, pas: 30, main: ['Frango'], eq: '' } }, [
    { d: POMODORO, desc: 'Tomate, alho, azeite e manjericão.', base: ['Tomate', 'Alho', 'Azeite'], cats: ['Legumes e verduras', 'Italiana', 'Molhos e temperos', 'Base caseira'], plan: { r: 'nnnn', p: 'V' }, mx: { main: 'tomate', macro: false } },
    { d: RAGU, desc: 'Carne moída magra com soffritto e tomate.', base: ['Carne moída', 'Cebola, cenoura e salsão', 'Tomate'], cats: ['Carne', 'Italiana', 'Almoço', 'Janta', 'Molhos e temperos', 'Prato principal'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'carne', lev: { azeite: [0.3, 1], cenoura: [0.5, 2] } } },
    { d: PARMEGIANA, desc: 'Empanado assado com molho e muçarela.', base: ['Frango', 'Empanado', 'Molho de tomate', 'Queijo'], cats: ['Frango', 'Laticínios', 'Italiana', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'PG' }, mx: { main: 'frango', lev: { mussarela: [0.3, 1], panko: [0.5, 1] } } },
    { d: POLPETTONE, desc: 'Rolo de frango moído recheado.', base: ['Frango moído', 'Ligante (aveia e ovo)', 'Molho de tomate'], cats: ['Frango', 'Italiana', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { mussarela: [0, 1], aveia: [0.5, 1.5] } } },
    { d: LASANHA, desc: 'Berinjela no lugar da massa, com ragù.', base: ['Berinjela', 'Molho', 'Ricota e queijo'], cats: ['Legumes e verduras', 'Carne', 'Laticínios', 'Italiana', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'PV' }, mx: { main: 'berinjela', lev: { ricota: [0.5, 1.5], mussarela: [0.3, 1], azeite: [0.3, 1] } } },
    { d: ACQUA, desc: 'Peixe branco em caldo de tomate.', base: ['Peixe branco', 'Tomate', 'Alho e azeite'], cats: ['Peixe', 'Italiana', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'peixe', lev: { azeite: [0.3, 1] } } },
    { d: FOCACCIA, desc: 'Pão baixo com azeite e alecrim.', base: ['Farinha', 'Água', 'Fermento', 'Azeite e sal'], cats: ['Grãos e farinhas', 'Italiana', 'Lanche', 'Pães e massas', 'Forno', 'Fermentado'], plan: { r: 'pnap', p: 'C' }, mx: { main: 'farinha', macro: false } }
  ]);
})();
