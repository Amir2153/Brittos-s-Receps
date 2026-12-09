/* RECEITA: nv8chinacoreia — 4 pratos chineses e coreanos novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;
  const SHOYU = (q, x) => I('shoyu', 'Shoyu light', q, 'shoyu', Object.assign({ key: true, h: g => H.ml(g, 1.2) }, x || {}));

  const KUNG = dishOf({
    id: 'kungpao', per: 1000,
    meta: { cat: 'Chinesa e coreana', tipo: 'Frango salteado', ativo: 25, pas: 15, main: ['Frango'], eq: 'Wok' },
    title: 'Frango kung pao leve',
    lede: 'Cubos de frango salteados com pimenta seca, pimentão, cebolinha e amendoim num molho agridoce de shoyu e vinagre. Base: 1 kg de peito para 5 porções.',
    amount: { label: 'Peito de frango', min: 500, max: 2500, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,5 kg', '2,5 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave (crianças)' }, { id: 'media', label: 'Média' }], def: 'suave' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('frango', 'Peito de frango em cubos de 2 cm', 1000, 'frango', { loss: 0.22 }), I('amidom', 'Amido de milho (marinada)', 15, 'amido'), SHOYU(25),
      I('vinagre', 'Vinagre (de arroz ou preto)', 25, 'vinagre', { h: g => H.ml(g, 1) }), I('acucar', 'Açúcar', 10, 'acucar'), I('amido', 'Amido de milho (molho)', 8, 'amido'),
      I('pimentaseca', 'Pimenta seca inteira', 5, 'pimentaseca', { q: o => o.picancia === 'media' ? 8 : 3 }), I('pimentao', 'Pimentão vermelho e verde', 300, 'pimentao', { loss: 0.15 }),
      I('cebolinha', 'Cebolinha em pedaços de 3 cm', 60, 'cebolinha'), NV_ALHO(20), I('gengibre', 'Gengibre', 15, 'gengibre'),
      I('amendoim', 'Amendoim torrado sem sal', 50, 'amendoim'), NV_OLEO(19), I('oleog', 'Óleo de gergelim', 3, 'oleogergelim', { oil: true }), NV_AGUA(100, 0.5)
    ],
    steps: c => [
      S('marina', 'Marinar', ['Frango com metade do shoyu e o amido da marinada. 15 minutos.'], 900, 'Marinada'),
      S('molho', 'Molho', ['Resto do shoyu, vinagre, açúcar, amido do molho e a água.']),
      S('frango', 'Frango', ['Wok bem quente, 2/3 do óleo (' + c.g('oleo') + ' no total). Frango em uma camada, sem mexer 1 minuto, depois salteie até dourar (5 minutos). Reserve.'], 360),
      S('arom', 'Aromáticos', ['Resto do óleo, pimenta seca por 20 segundos (sem queimar), alho, gengibre e a parte branca da cebolinha. Pimentão por 2 minutos.'], 150),
      S('junta', 'Juntar', ['Frango e molho: 1 minuto até brilhar. Amendoim, verde da cebolinha e óleo de gergelim.'], 60)
    ],
    eatLabel: 'Kung pao consumido', of: 'frango com legumes', defaultEat: 230,
    notes: ['Para as crianças, tire a pimenta seca antes de servir.', 'Pimenta de Sichuan em grão (opcional) dá o formigamento original.'],
    verse: 'At 2.46: partindo o pão em casa, comiam juntos com alegria e singeleza de coração.'
  });

  const MAPO = dishOf({
    id: 'mapotofu', per: 800,
    meta: { cat: 'Chinesa e coreana', tipo: 'Tofu com carne', ativo: 20, pas: 10, main: ['Tofu', 'Carne moída'], eq: 'Wok ou frigideira funda' },
    title: 'Mapo tofu',
    lede: 'Tofu macio num molho de doubanjiang com pouca carne moída, alho e gengibre, engrossado com amido. Com arroz. Base: 800 g de tofu para 5 porções.',
    amount: { label: 'Tofu (macio ou firme)', min: 400, max: 2400, step: 200, def: 800, unit: 'g', ticks: ['400 g', '1,4 kg', '2,4 kg'], presets: [{ label: '800 g · 2 blocos', amount: 800 }] },
    options: [{ id: 'carne', label: 'Carne', choices: [{ id: 'bufalo', label: 'Carne moída' }, { id: 'frango', label: 'Frango moído' }, { id: 'sem', label: 'Sem carne (cogumelo)' }], def: 'bufalo' }, { id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave' }, { id: 'media', label: 'Média' }], def: 'suave' }],
    servings: c => Math.max(1, Math.round(c.amount / 160)),
    ing: [
      I('tofu', 'Tofu em cubos de 2 cm', 800, 'tofu'),
      I('carne', 'Carne moída magra', 250, 'bufalomoido', { when: o => o.carne !== 'sem', n: o => o.carne === 'frango' ? NUT.frango : NUT.bufalomoido, loss: 0.25 }),
      I('cogumelo', 'Cogumelo picado', 250, 'cogumelo', { when: o => o.carne === 'sem', loss: 0.35 }),
      I('douban', 'Doubanjiang (pasta de fava apimentada)', 20, 'doubanjiang', { q: o => o.picancia === 'media' ? 25 : 15 }), SHOYU(10), NV_ALHO(20), I('gengibre', 'Gengibre', 15, 'gengibre'),
      I('pimentapo', 'Pimenta em pó', 2, 'pimentapo', { q: o => o.picancia === 'media' ? 4 : 0.5 }), I('amido', 'Amido de milho', 12, 'amido'), I('cebolinha', 'Cebolinha', 30, 'cebolinha'),
      NV_OLEO(20), I('oleog', 'Óleo de gergelim', 3, 'oleogergelim', { oil: true }), NV_AGUA(300, 0.3)
    ],
    steps: c => [
      S('tofu', 'Tofu', ['Cubos de tofu em água quente com uma pitada de sal por <b>3 minutos</b> (firma e não quebra). Escorra.'], 180),
      S('carne', 'Carne', ['Óleo (' + c.g('oleo') + '), ' + (c.q.carne ? 'carne em fogo alto até secar e dourar (5 minutos).' : 'cogumelo até secar (6 minutos).')], 330),
      S('molho', 'Molho', ['Doubanjiang em fogo baixo por 1 minuto, até o óleo ficar vermelho. Alho, gengibre e pimenta por 30 segundos.', 'Água e shoyu. Ferva.'], 150),
      S('junta', 'Juntar', ['Tofu, empurrando com as costas da colher (não mexa forte). <b>4 minutos</b>.', 'Amido em 3 colheres de água fria, em 2 vezes, até brilhar. Cebolinha e óleo de gergelim.'], 300)
    ],
    eatLabel: 'Mapo tofu consumido', of: 'mapo tofu', defaultEat: 240,
    notes: ['Doubanjiang nas lojas chinesas (Lee Kum Kee ou Pixian). É muito salgado: por isso o prato quase não leva shoyu.'],
    verse: 'Dt 8.10: comerás, e te fartarás, e louvarás ao Senhor teu Deus pela boa terra que te deu.'
  });

  const JAP = dishOf({
    id: 'japchae', per: 250,
    meta: { cat: 'Chinesa e coreana', tipo: 'Macarrão de batata-doce', ativo: 35, pas: 10, main: ['Dangmyeon', 'Carne'], eq: 'Frigideira grande' },
    title: 'Japchae',
    lede: 'Macarrão de batata-doce (dangmyeon) com carne em tiras, espinafre, cenoura, cogumelo e cebola, temperado com shoyu, gergelim e um toque de açúcar. Base: 250 g de dangmyeon para 5 porções.',
    amount: { label: 'Dangmyeon seco', min: 100, max: 1000, step: 50, def: 250, unit: 'g', ticks: ['100 g', '550 g', '1 kg'], presets: [{ label: '250 g · 5 porções', amount: 250 }] },
    options: [{ id: 'prot', label: 'Proteína', choices: [{ id: 'boi', label: 'Carne' }, { id: 'frango', label: 'Frango' }, { id: 'tofu', label: 'Tofu' }], def: 'boi' }],
    servings: c => Math.max(1, Math.round(c.amount / 50)),
    ing: [
      I('dang', 'Dangmyeon (macarrão de batata-doce)', 250, 'dangmyeon', { moist: 12, loss: -2 }),
      I('prot', 'Carne magra em tiras', 400, 'boi', { n: o => o.prot === 'frango' ? NUT.frango : o.prot === 'tofu' ? NUT.tofu : NUT.boi, loss: 0.25 }),
      I('palak', 'Espinafre', 250, 'palak', { loss: 0.5 }), I('cenoura', 'Cenoura em palitos', 150, 'cenoura', { loss: 0.1 }), I('cogumelo', 'Shiitake fatiado', 150, 'cogumelo', { loss: 0.3 }),
      NV_CEB(150), I('pimentao', 'Pimentão vermelho', 100, 'pimentao', { loss: 0.15 }), I('cebolinha', 'Cebolinha', 30, 'cebolinha'), NV_ALHO(15),
      SHOYU(22), I('acucar', 'Açúcar mascavo', 15, 'mascavo'), I('oleog', 'Óleo de gergelim', 10, 'oleogergelim', { oil: true }), I('gergelim', 'Gergelim torrado', 10, 'gergelim'),
      I('ovo', 'Ovo em omelete fina (jidan), opcional', 100, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), NV_OLEO(12)
    ],
    steps: c => [
      S('massa', 'Massa', ['Dangmyeon em água fervente por <b>6 minutos</b>. Escorra, corte com tesoura 2 vezes e tempere com 1/3 do shoyu, do açúcar e do óleo de gergelim.'], 360, 'Massa'),
      S('espinafre', 'Espinafre', ['Espinafre 30 segundos na mesma água. Esprema e tempere com alho e gotas de gergelim.']),
      S('leg', 'Legumes e carne', ['Frigideira, um fio do óleo (' + c.g('oleo') + ' no total). Cada legume separado, 1 a 2 minutos (cebola, cenoura, pimentão, cogumelo): ficam com cor e textura.', 'Proteína com 1/3 do shoyu e do açúcar, 4 minutos.'], 720),
      S('junta', 'Juntar', ['Tudo numa tigela grande, com o resto do shoyu, do açúcar e do óleo de gergelim. Misture com as mãos. Ovo em tiras, cebolinha e gergelim.'])
    ],
    eatLabel: 'Japchae consumido', of: 'japchae', defaultEat: 260,
    notes: ['Dangmyeon no supermercado coreano (Lotte, Aeon): “sweet potato glass noodle”.', 'Bom frio no dia seguinte, como marmita.'],
    verse: 'Sl 145.15-16: tu lhes dás o seu mantimento a seu tempo. Abres a tua mão e fartas os desejos de todos os viventes.'
  });

  const KIMCHI = dishOf({
    id: 'kimchi', per: 2000,
    meta: { cat: 'Chinesa e coreana', tipo: 'Fermentado de acelga', ativo: 45, pas: 4320, main: ['Acelga chinesa'], eq: 'Pote de vidro grande' },
    title: 'Kimchi caseiro',
    lede: 'Acelga chinesa salgada, lavada e envolvida numa pasta de gochugaru, alho, gengibre e molho de peixe, fermentada 2 a 3 dias e guardada na geladeira. Porção pequena ao lado do arroz. Base: 2 kg de acelga para cerca de 60 porções de 40 g.',
    amount: { label: 'Acelga chinesa (napa)', min: 1000, max: 6000, step: 500, def: 2000, unit: 'g', ticks: ['1 kg', '3,5 kg', '6 kg'], presets: [{ label: '2 kg · 1 acelga grande', amount: 2000 }] },
    options: [{ id: 'picancia', label: 'Picância', choices: [{ id: 'suave', label: 'Suave' }, { id: 'normal', label: 'Normal' }], def: 'suave' }, { id: 'peixe', label: 'Molho de peixe', choices: [{ id: 'com', label: 'Com' }, { id: 'vegano', label: 'Sem (shoyu)' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.amount / 32)),
    ing: [
      I('napa', 'Acelga chinesa em quartos', 2000, 'napa', { loss: 0.2 }),
      NV_SAL(120, { name: 'Sal grosso (salmoura, quase todo sai na lavagem)', n: Object.assign({}, NUT.sal, { na: NUT.sal.na * 0.18 }), sub: 'fica cerca de 18% depois de lavar' }),
      I('lobak', 'Rabanete branco em palitos', 300, { kcal: 18, carb: 4.1, prot: 0.6, fat: 0.1, fiber: 1.6, na: 21, ca: 27, k: 227 }), I('cebolinha', 'Cebolinha em 3 cm', 60, 'cebolinha'), I('cenoura', 'Cenoura em palitos', 100, 'cenoura'),
      I('gochugaru', 'Gochugaru (pimenta coreana em flocos)', 40, 'gochugaru', { q: o => o.picancia === 'normal' ? 60 : 30 }), NV_ALHO(40), I('gengibre', 'Gengibre', 15, 'gengibre'),
      I('peixe', 'Molho de peixe', 30, 'molhopeixe', { when: o => o.peixe === 'com' }), SHOYU(30, { when: o => o.peixe === 'vegano' }), I('acucar', 'Açúcar', 10, 'acucar'),
      I('arroz', 'Farinha de arroz (mingau da pasta)', 20, { kcal: 366, carb: 80, prot: 6, fat: 1.4, fiber: 2.4, na: 0, k: 76 }), NV_AGUA(200, 0.3)
    ],
    steps: c => [
      S('salga', 'Salgar', ['Acelga em quartos. Sal entre as folhas, mais no talo. <b>2 horas</b>, virando a cada 30 minutos, até os talos dobrarem sem quebrar.'], 7200, 'Salga'),
      S('lava', 'Lavar', ['Lave 3 vezes em água fria, com cuidado entre as folhas. Escorra 30 minutos com o talo para cima.'], 1800, 'Escorrer'),
      S('pasta', 'Pasta', ['Farinha de arroz na água, fogo baixo mexendo até virar mingau (3 minutos). Esfrie.', 'Mingau, gochugaru, alho e gengibre ralados, ' + (c.q.peixe ? 'molho de peixe' : 'shoyu') + ' e açúcar. Rabanete, cenoura e cebolinha.'], 180),
      S('monta', 'Montar', ['Luvas. Pasta entre cada folha, dobre o quarto e aperte no pote, sem bolhas de ar. Deixe 3 cm livres no topo.']),
      S('ferm', 'Fermentar', ['Fora da geladeira (na Malásia, 28 a 32 °C): <b>1 a 2 dias</b>, apertando 1 vez por dia. Quando borbulhar e azedar levemente, geladeira. Dura 1 mês ou mais.'], 129600, 'Fermentação')
    ],
    eatLabel: 'Kimchi consumido', of: 'kimchi', defaultEat: 40,
    notes: ['O sódio considera que só uns 18% do sal da salmoura ficam na acelga (a maior parte sai na lavagem). É uma estimativa: kimchi é salgado, a porção é de 40 g.', 'No calor da Malásia fermenta rápido: prove depois de 24 horas.'],
    verse: 'Mt 13.33: o reino dos céus é semelhante ao fermento… até ficar tudo levedado. O que é pequeno e oculto trabalha devagar.'
  });

  NV({ id: 'nv8chinacoreia', family: 'China e Coreia (novas)', meta: { cat: 'Chinesa e coreana', tipo: 'China e Coreia', ativo: 25, pas: 15, main: ['Frango'], eq: '' } }, [
    { d: KUNG, desc: 'Frango salteado com amendoim e pimenta seca.', base: ['Frango em cubos', 'Molho agridoce de shoyu', 'Amendoim e pimenta seca'], cats: ['Frango', 'Chinesa e coreana', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { pimentao: [0.5, 2], amendoim: [0, 1], oleo: [0.3, 1] } } },
    { d: MAPO, desc: 'Tofu com carne moída em molho de doubanjiang.', base: ['Tofu', 'Doubanjiang', 'Amido para engrossar'], cats: ['Tofu e soja', 'Carne', 'Chinesa e coreana', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'P' }, mx: { main: ['tofu', 'carne'], lev: { carne: [0.5, 2], oleo: [0.3, 1] } } },
    { d: JAP, desc: 'Macarrão de batata-doce com carne e legumes.', base: ['Dangmyeon', 'Legumes salteados', 'Shoyu e óleo de gergelim'], cats: ['Pães e massas', 'Carne', 'Chinesa e coreana', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'X' }, mx: { main: ['dang', 'prot'], lev: { prot: [0.6, 1.8], palak: [0.5, 2], oleo: [0.3, 1] } } },
    { d: KIMCHI, desc: 'Acelga fermentada com gochugaru.', base: ['Acelga chinesa salgada', 'Pasta de gochugaru', 'Fermentação'], cats: ['Fermentado', 'Legumes e verduras', 'Chinesa e coreana', 'Almoço', 'Janta', 'Acompanhamento'], plan: { r: 'naan', p: 'V' }, mx: { main: 'napa', macro: false } }
  ]);
})();
