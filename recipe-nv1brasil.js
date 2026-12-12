/* RECEITA: nv1brasil — 8 pratos brasileiros novos · motor v06.2 · app 3.8 · 2026-12-09. Ingredientes achados na Malásia. */
(function () {
  const I = NV_I, S = NV_S;
  const pac = (d, g) => d === 'cafe' ? g : g;

  const BAIAO = dishOf({
    id: 'baiao', per: 500,
    meta: { cat: 'Brasileira', tipo: 'Arroz e feijão', ativo: 30, pas: 40, main: ['Feijão-fradinho', 'Arroz'], eq: 'Panela de pressão' },
    title: 'Baião de dois',
    lede: 'Arroz e feijão-fradinho cozidos juntos, com coentro e queijo em cubos. Versão leve: paneer caseiro no lugar do queijo coalho e sem carne de sol. Base: 500 g de grãos secos (metade de cada) para 8 porções.',
    amount: { label: 'Arroz + feijão-fradinho secos', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 8 porções', amount: 500 }, { label: '1 kg · congelar', amount: 1000 }] },
    options: [{ id: 'prot', label: 'Proteína junto', choices: [{ id: 'sem', label: 'Sem' }, { id: 'frango', label: 'Frango desfiado' }], def: 'sem' }],
    servings: c => Math.max(1, Math.round(c.amount / 62.5)),
    ing: [
      I('fradinho', 'Feijão-fradinho seco (black-eyed peas)', 250, 'fradinho', { moist: 10, loss: -1.3, sub: '4 h de molho' }),
      I('arroz', 'Arroz branco cru', 250, 'arrozbranco', { moist: 12, loss: -1.9, sub: 'lavado' }),
      I('frango', 'Peito de frango', 300, 'frango', { when: o => o.prot === 'frango', loss: 0.25, sub: 'cozido e desfiado' }),
      I('paneer', 'Paneer caseiro (no lugar do queijo coalho)', 120, 'paneer', { sub: 'cubos de 1 cm' }),
      NV_CEB(150), NV_ALHO(15), I('pimentao', 'Pimentão', 100, 'pimentao'),
      I('coentro', 'Coentro fresco (daun ketumbar)', 25, 'coentro'), I('cebolinha', 'Cebolinha', 20, 'cebolinha'),
      NV_OLEO(25), NV_SAL(5),
      NV_AGUA(1000, 1, { name: 'Água (feijão e arroz)', sub: 'o peso entra pelo grão cozido' })
    ],
    steps: c => [
      S('molho', 'Molho do feijão', ['Feijão-fradinho (' + c.g('fradinho') + ') de molho por 4 horas, na geladeira. Escorra.']),
      S('feijao', 'Feijão quase pronto', ['Na pressão, com água 2 dedos acima, por <b>8 minutos</b> depois do apito: tem que ficar firme, não desmanchando.', 'Escorra e guarde 2 xícaras do caldo.'], 480, 'Pressão'),
      S('refoga', 'Refogado', ['Na panela larga: óleo (' + c.g('oleo') + '), cebola e pimentão por 5 minutos, alho por 1 minuto.', 'Junte o arroz lavado (' + c.g('arroz') + ') e frite 2 minutos.'], 420),
      S('junta', 'Cozinhar juntos', ['Feijão, o caldo guardado e água quente até cobrir 1 dedo acima, com o sal (' + c.g('sal') + ').', 'Fogo baixo, tampado, por <b>15 minutos</b>, até secar.'], 900),
      S('fim', 'Finalizar', ['Desligue e misture o paneer' + (c.q.frango ? ', o frango desfiado' : '') + ', o coentro e a cebolinha. Tampe por 5 minutos antes de servir.'], 300, 'Descanso')
    ],
    eatLabel: 'Baião consumido', of: 'baião pronto', defaultEat: 250,
    notes: ['Feijão-fradinho na Malásia: “black-eyed beans” (kacang tunggak), nas lojas indianas como “lobia”.', 'O fradinho cozinha rápido: passou do ponto, vira papa. Prove aos 8 minutos.'],
    verse: 'Rt 2.14: Boaz chamou Rute para comer do pão. A mesa simples do sertão também é lugar de acolhida.'
  });

  const GALINHADA = dishOf({
    id: 'galinhada', per: 1000,
    meta: { cat: 'Brasileira', tipo: 'Frango com arroz', ativo: 30, pas: 25, main: ['Frango', 'Arroz'], eq: 'Panela grande de fundo grosso' },
    title: 'Galinhada',
    lede: 'Arroz cozido junto com o frango, amarelo da cúrcuma (açafrão-da-terra), com legumes e cheiro-verde. Prato único de Goiás. Base: 1 kg de coxa e sobrecoxa sem pele para 6 porções.',
    amount: { label: 'Frango sem pele (cru)', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 6 porções', amount: 1000 }, { label: '2 kg · festa', amount: 2000 }] },
    options: [{ id: 'corte', label: 'Frango', choices: [{ id: 'coxa', label: 'Coxa e sobrecoxa' }, { id: 'peito', label: 'Peito (mais magro)' }], def: 'coxa' }],
    servings: c => Math.max(1, Math.round(c.amount / 170)),
    ing: [
      I('frango', 'Frango sem pele, em pedaços', 1000, 'frango', { n: o => o.corte === 'peito' ? NUT.frango : NUT.coxa, loss: 0.25, sub: c => c.o.corte === 'peito' ? 'cubos de 3 cm' : 'com osso: o peso é sem pele' }),
      I('arroz', 'Arroz branco cru', 450, 'arrozbranco', { moist: 12, loss: -1.9 }),
      NV_CEB(200), NV_ALHO(20), I('tomate', 'Tomate', 200, 'tomate', { loss: 0.3 }), I('pimentao', 'Pimentão', 150, 'pimentao'),
      I('milho', 'Milho verde', 120, 'milho'), I('ervilha', 'Ervilha', 100, 'ervilha'),
      I('curcuma', 'Cúrcuma em pó (kunyit)', 4, 'haldi', { h: g => H.ccha(g, 3) }), I('cheiro', 'Cheiro-verde (salsinha e cebolinha)', 30, 'salsinha'),
      NV_OLEO(25), NV_SAL(3.5), NV_AGUA(1000, 1, { name: 'Água quente', sub: 'o peso entra pelo arroz cozido' }), I('limao', 'Suco de limão', 20, 'limao')
    ],
    steps: c => [
      S('tempera', 'Temperar', ['Frango com o alho, o limão e metade do sal. 30 minutos na geladeira.'], 1800, 'Tempero'),
      S('doura', 'Dourar', ['Panela grande bem quente, óleo (' + c.g('oleo') + '), frango em uma camada, sem mexer por 4 minutos de cada lado. Doure em levas.'], 900),
      S('base', 'Base', ['Cebola, pimentão e tomate na mesma panela até murchar (5 minutos), raspando o fundo. Junte a cúrcuma (' + c.g('curcuma') + ') por 30 segundos.', 'Volte o frango e o arroz lavado (' + c.g('arroz') + '), mexa 2 minutos.'], 420),
      S('coz', 'Cozinhar', ['Água quente (' + c.g('agua') + ') e o resto do sal. Ferveu, fogo baixo e tampa por <b>18 minutos</b>.', 'Milho e ervilha nos últimos 5 minutos, por cima, sem mexer.'], 1080),
      S('fim', 'Finalizar', ['Desligue, cheiro-verde por cima, tampe 5 minutos. Arroz úmido, não seco: é o ponto.'], 300, 'Descanso')
    ],
    eatLabel: 'Galinhada consumida', of: 'galinhada pronta', defaultEat: 400,
    notes: ['Coxa dá mais sabor; peito deixa mais magro (escolha acima).', 'Na Malásia, o “açafrão” do Brasil é a cúrcuma: kunyit serbuk.'],
    verse: 'Lc 15.23: tragam o novilho e façamos festa. A panela grande que junta a família é uma pequena celebração da graça.'
  });

  const CANJA = dishOf({
    id: 'canja', per: 500,
    meta: { cat: 'Brasileira', tipo: 'Sopa', ativo: 20, pas: 30, main: ['Frango'], eq: 'Panela de pressão' },
    title: 'Canja de galinha',
    lede: 'Sopa de frango com pouco arroz e legumes, boa para dia de doença, frio de ar-condicionado ou intestino sensível. Base: 500 g de peito para 6 porções.',
    amount: { label: 'Peito de frango cru', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 6 porções', amount: 500 }] },
    options: [{ id: 'leve', label: 'Textura', choices: [{ id: 'normal', label: 'Com legumes em cubos' }, { id: 'liso', label: 'Bem macia (dia de intestino sensível)' }], def: 'normal' }],
    servings: c => Math.max(1, Math.round(c.amount / 85)),
    ing: [
      I('frango', 'Peito de frango', 500, 'frango', { loss: 0.2 }), I('arroz', 'Arroz branco cru', 100, 'arrozbranco', { moist: 12 }),
      I('cenoura', 'Cenoura', 150, 'cenoura'), I('abobrinha', 'Abobrinha', 150, 'abobrinha'), NV_CEB(100), NV_ALHO(10),
      I('salsinha', 'Salsinha', 15, 'salsinha'), NV_OLEO(10), NV_SAL(5), NV_AGUA(2000, 0.15)
    ],
    steps: c => [
      S('frango', 'Caldo', ['Frango inteiro, cebola, alho e a água (' + c.g('agua') + ') na pressão por <b>12 minutos</b>.', 'Tire o frango e desfie.'], 720, 'Pressão'),
      S('arroz', 'Arroz e legumes', ['Volte ao fogo o caldo com o arroz lavado (' + c.g('arroz') + '), a cenoura e a abobrinha ' + (c.o.leve === 'liso' ? 'raladas' : 'em cubos pequenos') + '.', 'Fogo baixo por <b>20 minutos</b>' + (c.o.leve === 'liso' ? ', até o arroz abrir bem' : '') + '.'], 1200),
      S('fim', 'Finalizar', ['Frango desfiado, sal (' + c.g('sal') + '), um fio de óleo (' + c.g('oleo') + ') e salsinha. Ferva 2 minutos.'])
    ],
    eatLabel: 'Canja consumida', of: 'canja pronta', defaultEat: 400,
    notes: ['Para o intestino sensível: escolha “Bem macia”, sem pimenta e com a salsinha bem picada.', 'Congela bem em potes de 400 g.'],
    verse: 'Mt 25.36: estive enfermo, e me visitastes. Levar uma canja quente é amor ao próximo em forma de sopa.'
  });

  const VACA = dishOf({
    id: 'vacaatolada', per: 1000,
    meta: { cat: 'Brasileira', tipo: 'Carne com mandioca', ativo: 30, pas: 45, main: ['Carne', 'Mandioca'], eq: 'Panela de pressão' },
    title: 'Vaca atolada leve',
    lede: 'Carne em cubos cozida até desmanchar com mandioca, em molho de tomate. Versão leve: carne magra no lugar da costela. Base: 1 kg de carne para 6 porções.',
    amount: { label: 'Carne magra crua', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 6 porções', amount: 1000 }] },
    options: [{ id: 'carne', label: 'Carne', choices: [{ id: 'boi', label: 'Boi (topside)' }, { id: 'bufalo', label: 'Búfalo (carabeef)' }], def: 'bufalo' }],
    servings: c => Math.max(1, Math.round(c.amount / 170)),
    ing: [
      I('carne', 'Carne magra em cubos de 3 cm', 1000, 'boi', { n: o => o.carne === 'bufalo' ? NUT.bufalo : NUT.boi, loss: 0.3 }),
      I('mandioca', 'Mandioca (ubi kayu)', 900, 'mandioca', { loss: 0.05, sub: 'descascada, em pedaços; congelada serve' }),
      NV_CEB(200), NV_ALHO(25), I('tomate', 'Tomate', 300, 'tomate', { loss: 0.3 }), I('pimentao', 'Pimentão', 100, 'pimentao'),
      I('paprica', 'Páprica doce (colorau)', 6, 'paprica', { h: g => H.ccha(g, 2.5) }), I('cheiro', 'Cheiro-verde', 30, 'salsinha'),
      NV_OLEO(27), NV_SAL(4), NV_AGUA(1200, 0.5)
    ],
    steps: c => [
      S('sela', 'Selar a carne', ['Seque a carne. Panela de pressão bem quente, óleo (' + c.g('oleo') + '), carne em 2 levas, 3 minutos de cada lado.'], 720),
      S('molho', 'Molho', ['Cebola e pimentão por 4 minutos, alho e páprica por 1 minuto, tomate até desmanchar.', 'Volte a carne, sal (' + c.g('sal') + ') e água até cobrir.']),
      S('pressao', 'Pressão', ['Pressão por <b>30 minutos</b> (búfalo: 35). Deixe sair sozinha.'], 1800),
      S('mandioca', 'Mandioca', ['Junte a mandioca (' + c.g('mandioca') + ') e mais água se precisar, só até cobrir.', 'Pressão por mais <b>12 minutos</b>: a mandioca desmancha nas bordas e engrossa o caldo.'], 720),
      S('fim', 'Finalizar', ['Amasse alguns pedaços de mandioca no caldo e ferva destampado até “atolar”. Cheiro-verde.'], 300)
    ],
    eatLabel: 'Vaca atolada consumida', of: 'prato pronto', defaultEat: 400,
    notes: ['A mandioca congelada das lojas da Malásia já vem descascada e sem o fio.', 'Fica melhor no dia seguinte.'],
    verse: 'Pv 15.17: melhor é um prato de hortaliças onde há amor. O que faz o banquete é a mesa em paz.'
  });

  const FASSADO = dishOf({
    id: 'frangoassado', per: 1000,
    meta: { cat: 'Brasileira', tipo: 'Frango no forno', ativo: 20, pas: 50, main: ['Frango', 'Legumes'], eq: 'Forno elétrico e assadeira grande' },
    title: 'Frango assado com legumes',
    lede: 'Frango temperado com alho, limão e páprica, assado na mesma assadeira com abóbora, cenoura, cebola e brócolis. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · assadeira 40×30', amount: 1000 }] },
    options: [{ id: 'corte', label: 'Frango', choices: [{ id: 'peito', label: 'Peito em bifes grossos' }, { id: 'coxa', label: 'Sobrecoxa sem pele' }], def: 'peito' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('frango', 'Frango', 1000, 'frango', { n: o => o.corte === 'coxa' ? NUT.coxa : NUT.frango, loss: 0.25 }),
      I('abobora', 'Abóbora (labu)', 400, 'abobora', { loss: 0.2, sub: 'em cubos de 3 cm' }), I('cenoura', 'Cenoura', 300, 'cenoura', { loss: 0.2 }),
      I('cebola', 'Cebola roxa', 200, 'cebola', { loss: 0.4, sub: 'em gomos' }), I('brocolis', 'Brócolis', 300, 'brocolis', { loss: 0.15, sub: 'floretes, entram no meio' }),
      NV_ALHO(20), I('paprica', 'Páprica defumada', 6, 'paprica', { h: g => H.ccha(g, 2.5) }), I('ervas', 'Alecrim e orégano secos', 3, 'oregano'),
      I('limao', 'Suco de limão', 40, 'limao'), NV_AZ(22), NV_SAL(3)
    ],
    steps: c => [
      S('marina', 'Marinar', ['Frango com alho, limão, páprica, ervas, metade do azeite e 2/3 do sal. 1 hora (ou da véspera) na geladeira.'], 3600, 'Marinada'),
      S('legumes', 'Legumes', ['Abóbora, cenoura e cebola com o resto do azeite e do sal, espalhados na assadeira, sem amontoar.']),
      S('forno', 'Assar', ['Frango por cima dos legumes.', FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '15 min' }, { f: 'Assar coberto com papel-alumínio', T: 200, r: 'cb', min: '20 min' }, { f: 'Descobrir, juntar o brócolis', T: 200, r: 'cb', min: '15 min' }, { f: 'Dourar', T: 220, r: 'c', min: '5 a 8 min' }], { grade: 'do meio' }), 'Frango pronto a 74 °C no centro (coxa: 80 °C).'], 2700, 'Forno'),
      S('fim', 'Descansar', ['5 minutos fora do forno antes de cortar: o caldo volta para dentro da carne.'], 300, 'Descanso')
    ],
    eatLabel: 'Prato consumido', of: 'frango e legumes', defaultEat: 400,
    notes: ['Legumes em uma camada só: amontoados, cozinham no vapor e não douram.'],
    verse: 'Sl 145.15,16: os olhos de todos esperam em ti, e tu lhes dás o alimento a seu tempo.'
  });

  const SALPICAO = dishOf({
    id: 'salpicao', per: 500,
    meta: { cat: 'Brasileira', tipo: 'Salada de frango', ativo: 25, pas: 15, main: ['Frango'], eq: 'Panela de pressão e tigela grande' },
    title: 'Salpicão de frango com iogurte',
    lede: 'Frango desfiado com cenoura ralada, milho, ervilha e maçã, num creme de iogurte grego com mostarda e limão no lugar da maionese. Base: 500 g de peito para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 5 porções', amount: 500 }] },
    options: [{ id: 'maca', label: 'Maçã', choices: [{ id: 'com', label: 'Com maçã' }, { id: 'sem', label: 'Sem maçã' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.amount / 100)),
    ing: [
      I('frango', 'Peito de frango', 500, 'frango', { loss: 0.25, sub: 'cozido e desfiado fino' }), I('cenoura', 'Cenoura ralada', 150, 'cenoura'),
      I('milho', 'Milho verde', 100, 'milho'), I('ervilha', 'Ervilha', 100, 'ervilha'), I('maca', 'Maçã verde em cubinhos', 150, 'maca', { when: o => o.maca === 'com' }),
      I('iogurte', 'Iogurte grego (coado)', 200, 'iogurtedrenado'), I('mostarda', 'Mostarda', 15, 'mostarda'), I('limao', 'Suco de limão', 20, 'limao'),
      I('salsinha', 'Salsinha e cebolinha', 20, 'salsinha'), NV_AZ(10), NV_SAL(3)
    ],
    steps: c => [
      S('frango', 'Cozinhar o frango', ['Frango com água pela metade e 1 pitada do sal, pressão por <b>10 minutos</b>. Desfie bem fino e deixe esfriar.'], 600, 'Pressão'),
      S('creme', 'Creme', ['Iogurte (' + c.g('iogurte') + '), mostarda, limão, azeite e o resto do sal batidos com o garfo.']),
      S('mistura', 'Misturar', ['Frango frio, cenoura, milho, ervilha' + (c.q.maca ? ', maçã' : '') + ' e o creme. Cheiro-verde por cima.', 'Geladeira por 30 minutos antes de servir.'], 1800, 'Gelar')
    ],
    eatLabel: 'Salpicão consumido', of: 'salpicão pronto', defaultEat: 250,
    notes: ['Dura 2 dias na geladeira. Não congela (o iogurte talha).', 'Bom recheio de pão integral para o lanche.'],
    verse: 'Ec 3.13: que o homem coma, beba e desfrute do bem de todo o seu trabalho: isso é dom de Deus.'
  });

  const CUSCUZ = dishOf({
    id: 'cuscuz', per: 300,
    meta: { cat: 'Brasileira', tipo: 'Cuscuz', ativo: 35, pas: 60, main: ['Flocão de milho', 'Frango'], eq: 'Forma de furo central' },
    title: 'Cuscuz paulista',
    lede: 'Flocão de milho cozido num molho de tomate com frango desfiado e legumes, moldado na forma e decorado com ovo e tomate. Base: 300 g de flocão para 8 porções.',
    amount: { label: 'Flocão de milho', min: 150, max: 900, step: 50, def: 300, unit: 'g', ticks: ['150 g', '500 g', '900 g'], presets: [{ label: '300 g · forma média', amount: 300 }] },
    options: [{ id: 'prot', label: 'Recheio', choices: [{ id: 'frango', label: 'Frango desfiado' }, { id: 'sardinha', label: 'Sardinha em lata' }], def: 'frango' }],
    servings: c => Math.max(1, Math.round(c.amount / 37.5)),
    ing: [
      I('flocao', 'Flocão de milho (cuscuz)', 300, 'flocao', { moist: 11, loss: -0.9, sub: 'nas lojas brasileiras online' }),
      I('frango', 'Peito de frango', 400, 'frango', { when: o => o.prot === 'frango', loss: 0.25, sub: 'cozido e desfiado' }),
      I('sardinha', 'Sardinha em lata, escorrida', 250, { kcal: 185, prot: 24.6, fat: 9.5, sat: 2, chol: 142, na: 400, ca: 382, fe: 2.9, k: 397 }, { when: o => o.prot === 'sardinha' }),
      I('tomate', 'Tomate', 400, 'tomate', { loss: 0.3 }), NV_CEB(150), NV_ALHO(15), I('ervilha', 'Ervilha', 100, 'ervilha'), I('milho', 'Milho verde', 100, 'milho'),
      I('ovo', 'Ovos cozidos (decoração)', 100, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), I('azeitona', 'Azeitona', 30, 'azeitona'), I('cheiro', 'Cheiro-verde', 30, 'salsinha'),
      NV_AZ(25), NV_SAL(4), NV_AGUA(600, 1, { name: 'Água ou caldo do frango', sub: 'o peso entra pelo flocão cozido' })
    ],
    steps: c => [
      S('molho', 'Molho', ['Azeite (' + c.g('azeite') + '), cebola por 4 minutos, alho, tomate picado até desmanchar.', (c.q.frango ? 'Frango desfiado' : 'Sardinha amassada') + ', ervilha, milho, azeitona e sal (' + c.g('sal') + '). Água ou caldo (' + c.g('agua') + ').'], 600),
      S('flocao', 'Engrossar', ['Fogo baixo, junte o flocão (' + c.g('flocao') + ') aos poucos mexendo sem parar, até soltar da panela (5 a 8 minutos). Cheiro-verde.'], 480),
      S('forma', 'Moldar', ['Forma de furo untada: ovo em rodelas e tomate no fundo e nas laterais. Massa por cima, apertando com a colher.', 'Descanse <b>20 minutos</b> e desenforme num prato.'], 1200, 'Descanso')
    ],
    eatLabel: 'Cuscuz consumido', of: 'cuscuz pronto', defaultEat: 200,
    notes: ['Flocão (farinha de milho flocada) não é a sêmola do cuscuz marroquino.', 'Fatiado, vai bem no lanche ou com salada.'],
    verse: 'Jo 6.12: recolhei os pedaços que sobraram, para que nada se perca. Cuscuz nasceu de aproveitar o que havia na casa.'
  });

  const PAOQUEIJO = dishOf({
    id: 'paodequeijo', per: 500,
    meta: { cat: 'Brasileira', tipo: 'Pão de queijo', ativo: 30, pas: 30, main: ['Polvilho', 'Queijo'], eq: 'Forno elétrico e batedeira (gancho)' },
    title: 'Pão de queijo',
    lede: 'O de Minas: polvilho escaldado com leite e óleo, ovos e queijo. Parmesão e muçarela no lugar do meia-cura, que não se acha na Malásia. Base: 500 g de polvilho para cerca de 40 unidades de 25 g.',
    amount: { label: 'Polvilho', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · ≈ 40 unidades', amount: 500 }, { label: '1 kg · congelar', amount: 1000 }] },
    options: [{ id: 'polv', label: 'Polvilho', choices: [{ id: 'mix', label: 'Metade doce, metade azedo' }, { id: 'doce', label: 'Só doce (tapioca starch)' }], def: 'mix' },
      { id: 'plano', label: 'Quando', choices: [{ id: 'hoje', label: 'Assar hoje' }, { id: 'congelar', label: 'Preparar e congelar cru' }, { id: 'metade', label: 'Assar metade, congelar metade' }], def: 'congelar' }],
    servings: c => Math.max(1, Math.round(c.amount / 12.5)),
    ing: [
      I('polvilho', 'Polvilho (tepung ubi kayu)', 500, 'polvilho', { moist: 12, sub: c => c.o.polv === 'mix' ? 'metade doce e metade azedo' : 'polvilho doce, o “tapioca starch” do mercado' }),
      I('leite', 'Leite', 250, 'leite', { loss: 0.4 }), NV_OLEO(80, { sub: 'escaldar o polvilho' }), I('agua', 'Água', 100, {}, { moist: 100, loss: 0.9 }),
      I('ovo', 'Ovos', 100, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), I('parmesao', 'Parmesão ralado', 100, 'parmesao'), I('mussarela', 'Muçarela ralada', 150, 'mussarela'), NV_SAL(6)
    ],
    tiles: c => [{ k: 'Rende', v: '≈ ' + Math.round(c.cooked / 25) + ' pães', s: 'de 25 g (bolinhas de 3 cm)' }, { k: 'Por unidade', v: nf0.format(c.n.kcal / 4) + ' kcal', s: nf1.format(c.n.prot / 4) + ' g de proteína · ' + nf0.format(c.n.na / 4) + ' mg de sódio' }],
    steps: c => [
      S('escalda', 'Escaldar', ['Ferva leite, água, óleo (' + c.g('oleo') + ') e sal. Despeje fervendo sobre o polvilho (' + c.g('polvilho') + ') na tigela da batedeira e misture com o gancho até virar uma farofa grudenta.', 'Espere amornar (10 minutos): ovo em massa quente cozinha.'], 600, 'Amornar'),
      S('massa', 'Massa', ['Ovos um a um, batendo; depois os queijos. Bata até a massa ficar lisa e soltar das mãos untadas.']),
      S('bolear', 'Bolear', ['Bolinhas de 25 g (3 cm) com as mãos untadas' + (c.o.plano === 'hoje' ? ', na assadeira com 3 cm entre elas.' : '.')]),
    ].concat(c.o.plano === 'hoje' ? [] : [
      S('congelar', 'Congelar cru', [(c.o.plano === 'metade' ? 'Metade das bolinhas' : 'As bolinhas') + ' numa bandeja forrada, sem encostar, 2 horas no freezer. Duras, passe para saco ou pote com a data. Até 3 meses.', 'Congeladas soltas, você tira só a quantidade do lanche.']),
      S('dia', 'No dia de comer', ['Umas horas antes do lanche, tire do freezer só os pães que vai comer e ponha na assadeira (geladeira, se for mais de 1 hora antes): assim eles já vão ao forno sem perder o formato.', 'Forno: pré-aqueça a 200 °C por 15 minutos e asse a 180 °C, grade do meio: 35 a 40 minutos se forem direto do freezer, 25 a 30 se ficaram algumas horas na geladeira. Comece 1 hora antes do lanche.'])
    ]).concat(c.o.plano === 'congelar' ? [] : [
      S('forno', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '15 min' }, { f: 'Assar', T: 180, r: 'cb', min: '25 a 30 min' }, { f: 'Dourar por cima, se precisar', T: 200, r: 'c', min: '3 min' }], { grade: 'do meio', nota: 'Congelados vão direto ao forno, sem descongelar: 35 a 40 minutos.' })], 1650, 'Forno')
    ]),
    eatLabel: 'Pão de queijo consumido', of: 'pão de queijo assado', defaultEat: 75,
    chips: c => [{ label: '1 unidade · 25 g', g: 25 }, { label: '3 unidades · 75 g', g: 75 }, { label: '5 unidades · 125 g', g: 125 }],
    naCheck: false,
    notes: ['Polvilho azedo dá o pão de queijo mais crescido e oco; só doce, mais macio e baixo.', 'Lanche de vez em quando: é quase todo amido e queijo, pouca proteína por caloria.'],
    verse: 'Sl 34.8: provai e vede que o Senhor é bom. Até o cheiro do forno lembra que a alegria da mesa vem dele.'
  });

  NV({ id: 'nv1brasil', family: 'Brasil (novas)', meta: { cat: 'Brasileira', tipo: 'Brasil', ativo: 30, pas: 30, main: ['Frango'], eq: '' } }, [
    { d: BAIAO, desc: 'Arroz com feijão-fradinho, paneer e coentro.', base: ['Arroz', 'Feijão-fradinho', 'Queijo em cubos', 'Coentro'], cats: ['Leguminosas', 'Grãos e farinhas', 'Brasileira', 'Almoço', 'Janta', 'Prato principal', 'Panela de pressão'], plan: { r: 'nppn', p: 'CL' }, mx: { main: ['fradinho', 'arroz'], free: ['arroz'], lev: { arroz: [0.5, 1.5], oleo: [0.3, 1], paneer: [0.5, 1.5] } } },
    { d: GALINHADA, desc: 'Frango e arroz cozidos juntos, com cúrcuma.', base: ['Frango', 'Arroz', 'Cúrcuma (açafrão)'], cats: ['Frango', 'Grãos e farinhas', 'Brasileira', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'PC' }, mx: { main: 'frango', lev: { arroz: [0.5, 1.6], oleo: [0.3, 1] } } },
    { d: CANJA, desc: 'Sopa de frango com arroz e legumes.', base: ['Frango', 'Arroz', 'Caldo'], cats: ['Frango', 'Brasileira', 'Almoço', 'Janta', 'Sopa', 'Panela de pressão'], plan: { r: 'nppn', p: 'PC' }, mx: { main: 'frango', lev: { arroz: [0.5, 2], oleo: [0.3, 1] } } },
    { d: VACA, desc: 'Carne magra com mandioca no molho.', base: ['Carne', 'Mandioca', 'Tomate e cebola'], cats: ['Carne', 'Brasileira', 'Almoço', 'Janta', 'Prato principal', 'Panela de pressão'], plan: { r: 'nppn', p: 'PC' }, mx: { main: 'carne', lev: { mandioca: [0.5, 1.5], oleo: [0.3, 1] } } },
    { d: FASSADO, desc: 'Frango e legumes na mesma assadeira.', base: ['Frango', 'Legumes', 'Alho e limão'], cats: ['Frango', 'Legumes e verduras', 'Brasileira', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'PV' }, mx: { main: 'frango', lev: { azeite: [0.3, 1], abobora: [0.5, 2], cenoura: [0.5, 2] } } },
    { d: SALPICAO, desc: 'Frango desfiado com legumes e creme de iogurte.', base: ['Frango desfiado', 'Cenoura', 'Creme (iogurte)'], cats: ['Frango', 'Laticínios', 'Brasileira', 'Almoço', 'Lanche', 'Acompanhamento', 'Sem fogo'], plan: { r: 'nppa', p: 'P' }, mx: { main: 'frango', lev: { iogurte: [0.5, 1.5], milho: [0.5, 2] } } },
    { d: CUSCUZ, desc: 'Flocão de milho com frango e legumes, moldado.', base: ['Flocão de milho', 'Molho de tomate', 'Recheio (frango ou sardinha)'], cats: ['Grãos e farinhas', 'Frango', 'Brasileira', 'Almoço', 'Lanche', 'Prato principal'], plan: { r: 'appa', p: 'CP' }, mx: { main: 'flocao', macro: false } },
    { d: PAOQUEIJO, desc: 'Polvilho, ovos e queijo, assado.', base: ['Polvilho', 'Queijo', 'Ovo', 'Leite e óleo'], cats: ['Grãos e farinhas', 'Laticínios', 'Brasileira', 'Café da manhã', 'Lanche', 'Pães e massas', 'Forno'], plan: { r: 'pnnp', p: 'CG' }, mx: { main: 'polvilho', macro: false } }
  ]);
})();
