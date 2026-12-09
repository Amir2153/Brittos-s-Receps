/* RECEITA: nv4orientemedio — 6 pratos do Oriente Médio novos · motor v06.2 · app 3.8 · 2026-12-09 */
(function () {
  const I = NV_I, S = NV_S;

  const SHAK = dishOf({
    id: 'shakshuka', per: 1,
    meta: { cat: 'Oriente Médio', tipo: 'Ovos', ativo: 20, pas: 10, main: ['Ovos'], eq: 'Frigideira larga com tampa' },
    title: 'Shakshuka',
    lede: 'Ovos cozidos num molho grosso de tomate, pimentão, cominho e páprica, servidos na própria frigideira com pão. Base: 2 ovos por pessoa.',
    amount: { label: 'Ovos', min: 2, max: 12, step: 1, def: 6, unit: 'ovos', ticks: ['2', '6', '12'], presets: [{ label: '6 ovos · 3 pessoas', amount: 6 }] },
    options: [{ id: 'queijo', label: 'Por cima', choices: [{ id: 'sem', label: 'Só coentro' }, { id: 'feta', label: 'Um pouco de feta' }], def: 'sem' }],
    servings: c => Math.max(1, Math.round(c.amount / 2)),
    ing: [
      I('ovo', 'Ovos', 50, 'ovo', { sub: 'sem casca, 50 g cada', h: g => H.un(g, 50, 'ovo', 'ovos') }),
      I('tomate', 'Tomate', 100, 'tomate', { loss: 0.35 }), I('pimentao', 'Pimentão vermelho', 35, 'pimentao', { loss: 0.2 }), I('cebola', 'Cebola', 25, 'cebola', { loss: 0.4 }), I('alho', 'Alho', 2, 'alho'),
      I('cominho', 'Cominho em pó', 0.5, 'cominho'), I('paprica', 'Páprica', 0.7, 'paprica'), I('feta', 'Queijo feta', 8, 'feta', { when: o => o.queijo === 'feta' }),
      I('coentro', 'Coentro ou salsinha', 2, 'coentro'), NV_AZ(2), NV_SAL(0.2)
    ],
    steps: c => [
      S('molho', 'Molho', ['Azeite (' + c.g('azeite') + '), cebola e pimentão em tiras por 6 minutos.', 'Alho, cominho e páprica por 30 segundos. Tomate picado e sal (' + c.g('sal') + ').', 'Fogo médio por <b>10 minutos</b>, até engrossar.'], 960),
      S('ovos', 'Ovos', ['Faça ' + c.amount + ' covas e quebre um ovo em cada. Tampa e fogo baixo por <b>6 minutos</b>.'], 360),
      S('serve', 'Servir', [(c.q.feta ? 'Feta esfarelado e ' : '') + 'coentro por cima. Na frigideira, com pão sírio ou roti.'])
    ],
    eatLabel: 'Shakshuka consumida', of: 'ovos com molho', defaultEat: 250,
    notes: ['Clara firme e gema mole: tampe e não mexa. Crianças pequenas: gema firme (9 minutos).'],
    verse: 'Lm 3.22,23: as misericórdias do Senhor não têm fim; renovam-se cada manhã.'
  });

  const FALAFEL = dishOf({
    id: 'falafel', per: 500,
    meta: { cat: 'Oriente Médio', tipo: 'Bolinho de grão-de-bico', ativo: 30, pas: 20, main: ['Grão-de-bico'], eq: 'Processador e forno elétrico ou air fryer' },
    title: 'Falafel assado',
    lede: 'Bolinhos de grão-de-bico cru demolhado, ervas e cominho, assados ou feitos na air fryer em vez de fritos. Com molho de tahine. Base: 500 g de grão seco para cerca de 40 bolinhos.',
    amount: { label: 'Grão-de-bico seco', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · ≈ 40 bolinhos', amount: 500 }] },
    options: [{ id: 'preparo', label: 'Assar em', choices: [{ id: 'forno', label: 'Forno' }, { id: 'airfryer', label: 'Air fryer' }], def: 'airfryer' }],
    servings: c => Math.max(1, Math.round(c.amount / 62.5)),
    ing: [
      I('grao', 'Grão-de-bico seco (kabuli chana)', 500, 'grao', { moist: 11, loss: -1.1, sub: 'de molho 12 a 18 h, CRU (não cozinhe)' }),
      NV_CEB(150, { loss: 0.3 }), NV_ALHO(20), I('salsinha', 'Salsinha', 40, 'salsinha'), I('coentro', 'Coentro', 40, 'coentro'),
      I('cominho', 'Cominho em pó', 8, 'cominho'), I('dhania', 'Coentro em pó', 5, 'dhania'), I('farinha', 'Farinha de grão-de-bico (besan)', 30, 'besan'),
      I('bicarb', 'Bicarbonato', 3, 'bicarb', { h: g => H.ccha(g, 4) }), NV_AZ(30, { sub: 'pincelado ou spray' }), NV_SAL(4.5),
      I('tahine', 'Tahine (molho)', 60, 'tahine'), I('limao', 'Suco de limão (molho)', 40, 'limao')
    ],
    tiles: c => [{ k: 'Rende', v: '≈ ' + Math.round(c.cooked / 25) + ' bolinhos', s: 'de 25 g · ' + c.serv + ' porções de 5' }, { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.protP) + ' g de proteína · ' + nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => [
      S('molho', 'Demolhar', ['Grão-de-bico (' + c.g('grao') + ') de molho em bastante água por 12 a 18 horas, na geladeira. Escorra e seque. Não cozinhe: falafel com grão cozido desmancha.']),
      S('massa', 'Massa', ['No processador: grão, cebola, alho, ervas, cominho, coentro em pó e sal, pulsando até virar uma areia úmida (não pasta).', 'Junte o besan e o bicarbonato. 30 minutos na geladeira.'], 1800, 'Geladeira'),
      S('assa', 'Assar', ['Bolinhos de 25 g, achatados. Pincele com o azeite.', c.o.preparo === 'airfryer' ? 'Air fryer a 190 °C por <b>14 minutos</b>, virando na metade.' : FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '15 min' }, { f: 'Assar', T: 210, r: 'cb', min: '12 min' }, { f: 'Virar e dourar', T: 210, r: 'cb', min: '10 min' }], { grade: 'do meio' })], c.o.preparo === 'airfryer' ? 840 : 1320, 'Assar'),
      S('tahine', 'Molho de tahine', ['Tahine, limão, 1 pitada de sal e água gelada aos poucos, mexendo, até virar creme.'])
    ],
    eatLabel: 'Falafel consumido', of: 'falafel com molho', defaultEat: 150,
    notes: ['A massa crua congela em bolinhos: asse direto do congelador, 4 minutos a mais.', 'No pão sírio com salada e tahine vira refeição.'],
    verse: 'Gn 25.34: Esaú vendeu a primogenitura por um prato de lentilhas. O alimento é bom, mas não vale mais que a bênção.'
  });

  const MUJ = dishOf({
    id: 'mujadara', per: 300,
    meta: { cat: 'Oriente Médio', tipo: 'Lentilha com arroz', ativo: 25, pas: 30, main: ['Lentilha', 'Arroz'], eq: 'Panela de fundo grosso' },
    title: 'Mujadara',
    lede: 'Lentilha e arroz cozidos com cominho, cobertos de cebola bem dourada no forno. Prato de casa do Levante, barato e cheio de fibra. Base: 300 g de lentilha para 6 porções.',
    amount: { label: 'Lentilha marrom seca', min: 150, max: 1000, step: 50, def: 300, unit: 'g', ticks: ['150 g', '500 g', '1 kg'], presets: [{ label: '300 g · 6 porções', amount: 300 }] },
    options: [{ id: 'grao', label: 'Grão', choices: [{ id: 'arroz', label: 'Arroz basmati' }, { id: 'triguilho', label: 'Triguilho (bulgur)' }], def: 'arroz' }],
    servings: c => Math.max(1, Math.round(c.amount / 50)),
    ing: [
      I('lentilha', 'Lentilha marrom', 300, 'lentilha', { moist: 11, loss: -1.5 }),
      I('arroz', 'Arroz basmati', 150, 'basmati', { when: o => o.grao === 'arroz', moist: 12, loss: -1.9 }), I('triguilho', 'Triguilho', 150, 'triguilho', { when: o => o.grao === 'triguilho', moist: 10, loss: -1.5 }),
      I('cebola', 'Cebola em fatias finas', 500, 'cebola', { loss: 0.6, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') }), I('cominho', 'Cominho em pó', 4, 'cominho'),
      NV_AZ(25), NV_SAL(4), NV_AGUA(1100, 1, { sub: 'o peso entra pelos grãos cozidos' }), I('iogurte', 'Iogurte natural (para servir)', 300, 'iogurte')
    ],
    steps: c => [
      S('cebola', 'Cebola no forno', ['Cebola em fatias finas com metade do azeite, espalhada na assadeira.', FORNO([{ f: 'Assar', T: 200, r: 'cb', min: '25 a 30 min, mexendo 2 vezes' }], { grade: 'do meio', nota: 'Bem dourada, não queimada: é o sabor do prato.' })], 1650, 'Forno'),
      S('lent', 'Lentilha', ['Lentilha lavada com 3 vezes o volume de água por <b>15 minutos</b>: macia, mas inteira.'], 900),
      S('grao', 'Grão', ['Junte o ' + (c.q.arroz ? 'arroz lavado' : 'triguilho') + ', o cominho, o resto do azeite, o sal e água até 1 dedo acima.', 'Tampa, fogo mínimo, <b>15 minutos</b>. Descanse 10.'], 900),
      S('serve', 'Servir', ['Metade da cebola misturada, metade por cima. Iogurte ao lado.'])
    ],
    eatLabel: 'Mujadara consumida', of: 'mujadara com cebola', defaultEat: 280,
    notes: ['Lentilha com iogurte completa a proteína.', 'Barato: a cebola faz o prato. Asse no forno para gastar só 25 ml de azeite em vez de fritar.'],
    verse: 'Gn 25.29-34: o guisado de lentilhas de Jacó. A mesa comum também é lugar de escolhas que mostram o coração.'
  });

  const MUSAKHAN = dishOf({
    id: 'musakhan', per: 1000,
    meta: { cat: 'Oriente Médio', tipo: 'Frango no forno', ativo: 25, pas: 40, main: ['Frango'], eq: 'Forno elétrico' },
    title: 'Musakhan leve (frango com sumac)',
    lede: 'Frango palestino assado com muita cebola, sumac e pimenta-da-jamaica, servido sobre pão sírio. Versão leve: 1/4 do azeite tradicional. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }] },
    options: [{ id: 'pao', label: 'Pão sírio', choices: [{ id: 'com', label: 'Com pão (tradicional)' }, { id: 'sem', label: 'Sem pão (com arroz à parte)' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)),
    ing: [
      I('frango', 'Sobrecoxa ou peito sem pele', 1000, 'frango', { loss: 0.25 }), I('cebola', 'Cebola roxa em fatias', 600, 'cebola', { loss: 0.55, h: g => H.un(g, 150, 'cebola', 'cebolas') }),
      I('sumac', 'Sumac', 15, 'sumac', { sub: 'nas lojas árabes; ou raspas e suco de limão' }), I('jamaica', 'Pimenta-da-jamaica (allspice)', 3, 'canela'), I('cominho', 'Cominho', 3, 'cominho'),
      NV_ALHO(15), I('limao', 'Suco de limão', 30, 'limao'), NV_AZ(22), NV_SAL(1.5),
      I('pao', 'Pão sírio', 180, 'pita', { when: o => o.pao === 'com', h: g => H.un(g, 60, 'pão', 'pães') }), I('pinhao', 'Amêndoas laminadas', 20, { kcal: 579, carb: 21.6, prot: 21.2, fat: 49.9, fiber: 12.5, na: 1, ca: 269, mg: 270, k: 733 })
    ],
    steps: c => [
      S('marina', 'Marinar', ['Frango com alho, limão, metade do sumac, pimenta-da-jamaica, cominho, metade do sal e 1 colher do azeite. 1 hora na geladeira.'], 3600, 'Marinada'),
      S('cebola', 'Cebola', ['Cebola com o resto do azeite, do sumac e do sal, em fogo baixo tampada por <b>15 minutos</b>, até ficar mole e roxa-escura.'], 900),
      S('forno', 'Assar', ['Frango numa assadeira, cebola por cima e em volta.', FORNO([{ f: 'Pré-aquecer', T: 210, r: 'cb', min: '15 min' }, { f: 'Assar', T: 200, r: 'cb', min: '30 min' }, { f: 'Dourar', T: 220, r: 'c', min: '5 min' }], { grade: 'do meio' })], 2100, 'Forno'),
      S('monta', 'Montar', [c.q.pao ? 'Pão sírio aberto, cebola por cima e o frango; aqueça 3 minutos no forno. Amêndoas por cima.' : 'Frango e cebola no prato, amêndoas por cima, arroz ao lado.'])
    ],
    eatLabel: 'Musakhan consumido', of: 'frango com cebola' + '', defaultEat: 320,
    notes: ['Sumac tem gosto azedo de limão e cor vinho; sem ele, use raspas de limão.'],
    verse: 'Sl 81.16: eu te sustentaria com o trigo mais fino. O pão partilhado lembra o cuidado de Deus com o seu povo.'
  });

  const BABA = dishOf({
    id: 'babaganoush', per: 1000,
    meta: { cat: 'Oriente Médio', tipo: 'Pasta', ativo: 15, pas: 45, main: ['Berinjela'], eq: 'Forno elétrico' },
    title: 'Babaganoush',
    lede: 'Pasta de berinjela assada até defumar, com tahine, alho, limão e azeite. Para pão, legumes crus ou acompanhar carne. Base: 1 kg de berinjela para cerca de 500 g de pasta.',
    amount: { label: 'Berinjela', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 4 berinjelas', amount: 1000 }] },
    options: [{ id: 'fumaca', label: 'Assar', choices: [{ id: 'forno', label: 'Forno (grill)' }, { id: 'chama', label: 'Direto na chama do fogão' }], def: 'forno' }],
    servings: c => Math.max(1, Math.round(c.cooked / 60)),
    ing: [
      I('berinjela', 'Berinjela inteira', 1000, 'berinjela', { loss: 0.55, sub: 'perde casca e água ao assar' }),
      I('tahine', 'Tahine', 60, 'tahine'), NV_ALHO(10), I('limao', 'Suco de limão', 40, 'limao'), NV_AZ(15), NV_SAL(3), I('salsinha', 'Salsinha', 10, 'salsinha'), I('cominho', 'Cominho', 1, 'cominho')
    ],
    tiles: c => [{ k: 'Rende', v: '≈ ' + nf0.format(c.cooked) + ' g', s: c.serv + ' porções de 60 g' }, { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => [
      S('assa', 'Assar', [c.o.fumaca === 'chama' ? 'Berinjelas direto na chama do fogão, virando com pinça, até a casca carbonizar toda e murchar (15 a 20 minutos).' : FORNO([{ f: 'Assar, furadas com garfo', T: 230, r: 'c', min: '40 min, virando 2 vezes' }], { grade: 'de cima', nota: 'Pronta quando murcha e a casca escurece.' })], c.o.fumaca === 'chama' ? 1080 : 2400, 'Assar'),
      S('escorre', 'Escorrer', ['Abra, raspe a polpa com a colher e deixe numa peneira por <b>15 minutos</b>: sai a água amarga.'], 900),
      S('pasta', 'Pasta', ['Amasse com o garfo (não bata: fica elástica). Tahine, alho ralado, limão, cominho e sal.', 'No prato, azeite (' + c.g('azeite') + ') e salsinha por cima.'])
    ],
    eatLabel: 'Babaganoush consumido', of: 'pasta pronta', defaultEat: 60,
    chips: c => [{ label: '2 colheres · 60 g', g: 60 }, { label: '4 colheres · 120 g', g: 120 }],
    notes: ['Dura 4 dias na geladeira.', 'Na chama fica mais defumado; no forno, mais limpo de fazer.'],
    verse: 'Sl 104.24: quão variadas são as tuas obras, Senhor! Com sabedoria as fizeste todas.'
  });

  const PITA = dishOf({
    id: 'paosirio', per: 500,
    meta: { cat: 'Oriente Médio', tipo: 'Pão', ativo: 30, pas: 90, main: ['Farinha'], eq: 'Forno elétrico e pedra ou assadeira de ferro' },
    title: 'Pão sírio caseiro',
    lede: 'Pão achatado que estufa no forno bem quente e forma o bolso. Metade atta, pouco sal. Base: 500 g de farinha para 8 pães de 100 g.',
    amount: { label: 'Farinha (total)', min: 250, max: 1500, step: 250, def: 500, unit: 'g', ticks: ['250 g', '750 g', '1,5 kg'], presets: [{ label: '500 g · 8 pães', amount: 500 }] },
    options: [{ id: 'farinha', label: 'Farinha', choices: [{ id: 'mix', label: 'Metade atta' }, { id: 'branca', label: 'Só branca' }], def: 'mix' }],
    servings: c => Math.max(1, Math.round(c.amount / 62.5)),
    ing: [
      I('farinha', 'Farinha para pão', 250, 'farinha', { q: o => o.farinha === 'mix' ? 250 : 500 }), I('atta', 'Atta', 250, 'atta', { when: o => o.farinha === 'mix' }),
      I('agua', 'Água morna', 320, {}, { moist: 100, loss: 0.4 }), I('fermento', 'Fermento biológico seco', 5, { kcal: 325, prot: 40, carb: 41, fiber: 27, na: 51, k: 955 }),
      NV_AZ(15, { sub: 'na massa' }), NV_SAL(6, { key: false }), I('acucar', 'Açúcar', 5, 'acucar')
    ],
    tiles: c => [{ k: 'Rende', v: c.serv + ' pães', s: 'de ≈ ' + nf0.format(c.portion) + ' g' }, { k: 'Por pão', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => [
      S('massa', 'Massa', ['Tudo junto, sove 8 minutos até lisa. Cresça coberta por <b>1 hora</b> (sala acima de 28 °C: 40 minutos).'], 3600, 'Crescer'),
      S('abre', 'Abrir', ['Divida em ' + c.serv + ' bolas, descanse 10 minutos e abra discos de 0,5 cm e 16 cm, sem furar nem dobrar (o bolso precisa das duas camadas inteiras).'], 600, 'Descanso'),
      S('forno', 'Assar', [FORNO([{ f: 'Pré-aquecer com a assadeira dentro', T: 250, r: 'cb', min: '30 min' }, { f: 'Assar (2 ou 3 por vez)', T: 250, r: 'b', min: '3 a 4 min' }], { grade: 'de baixo', nota: 'Estufa em 2 minutos. Tirou, embrulhe num pano para ficar macio.' })], 210, 'Cada leva')
    ],
    eatLabel: 'Pão consumido', of: 'pão sírio', defaultEat: 60,
    chips: c => [{ label: 'Meio pão', g: Math.round(c.portion / 2) }, { label: '1 pão', g: Math.round(c.portion) }],
    notes: ['Não estufou? O forno não estava quente o bastante, ou o disco ficou grosso ou furado.', 'Congela bem; aqueça 1 minuto na tawa.'],
    verse: 'Mt 26.26: tomou Jesus um pão, abençoou-o, partiu-o e deu-o aos discípulos.'
  });

  NV({ id: 'nv4orientemedio', family: 'Oriente Médio (novas)', meta: { cat: 'Oriente Médio', tipo: 'Oriente Médio', ativo: 25, pas: 30, main: ['Grão-de-bico'], eq: '' } }, [
    { d: SHAK, desc: 'Ovos no molho de tomate e pimentão.', base: ['Ovos', 'Tomate', 'Pimentão', 'Cominho'], cats: ['Ovos', 'Legumes e verduras', 'Oriente Médio', 'Café da manhã', 'Janta', 'Prato principal'], plan: { r: 'paan', p: 'P' }, mx: { main: 'ovo', lev: { azeite: [0.3, 1], feta: [0, 1] } } },
    { d: FALAFEL, desc: 'Bolinhos de grão-de-bico assados.', base: ['Grão-de-bico cru demolhado', 'Ervas', 'Cominho'], cats: ['Leguminosas', 'Oriente Médio', 'Almoço', 'Lanche', 'Prato principal', 'Air fryer', 'Forno'], plan: { r: 'nppa', p: 'LP' }, mx: { main: 'grao', lev: { azeite: [0.3, 1], tahine: [0.3, 1.5] } } },
    { d: MUJ, desc: 'Lentilha, arroz e cebola dourada.', base: ['Lentilha', 'Arroz ou triguilho', 'Cebola dourada'], cats: ['Leguminosas', 'Grãos e farinhas', 'Oriente Médio', 'Almoço', 'Janta', 'Prato principal'], plan: { r: 'nppn', p: 'LC' }, mx: { main: 'lentilha', free: ['arroz', 'triguilho'], lev: { arroz: [0.5, 1.5], azeite: [0.3, 1], iogurte: [0.5, 2] } } },
    { d: MUSAKHAN, desc: 'Frango com cebola e sumac no pão.', base: ['Frango', 'Cebola', 'Sumac'], cats: ['Frango', 'Oriente Médio', 'Almoço', 'Janta', 'Prato principal', 'Forno'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { pao: [0, 1.5], azeite: [0.3, 1] } } },
    { d: BABA, desc: 'Pasta de berinjela defumada com tahine.', base: ['Berinjela assada', 'Tahine', 'Limão e alho'], cats: ['Legumes e verduras', 'Oriente Médio', 'Lanche', 'Acompanhamento', 'Molhos e temperos', 'Forno'], plan: { r: 'nppa', p: 'V' }, mx: { main: 'berinjela', macro: false } },
    { d: PITA, desc: 'Pão achatado com bolso, metade atta.', base: ['Farinha', 'Água', 'Fermento', 'Sal'], cats: ['Grãos e farinhas', 'Oriente Médio', 'Almoço', 'Lanche', 'Pães e massas', 'Forno', 'Fermentado'], plan: { r: 'appa', p: 'C' }, mx: { main: ['farinha', 'atta'], macro: false } }
  ]);
})();
