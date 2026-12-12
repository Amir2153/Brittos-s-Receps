/* RECEITA: nv11novas — pedidos do Julio (2026-12-12, app 4.6): Sopa low carb, Puchero e Quiche (4 recheios do The Cooking Foodie,
   com massa dobrada para congelar e troca do creme de leite). Toda receita tem a opção "Quando": fazer hoje, congelar ou adiantar.
   Composição: USDA/TACO pelas chaves do NUT. Motor v06.2. */
(function () {
  const I = NV_I, S = NV_S;
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('graocozido', { kcal: 164, carb: 27.4, sugar: 4.8, prot: 8.86, fat: 2.59, sat: 0.27, fiber: 7.6, na: 7, ca: 49, fe: 2.89, mg: 48, p: 168, k: 291, zn: 1.53, fol: 172 });
  nx('salsichafrango', { kcal: 150, carb: 3, prot: 12.5, fat: 10, sat: 3, na: 820, ca: 60, fe: 1, k: 200 });
  nx('paprdef', NUT.paprica);
  nx('manjericao', { kcal: 23, carb: 2.65, prot: 3.15, fat: 0.64, na: 4, ca: 177, k: 295 });

  /* "Quando": hoje, congelar ou adiantar (o passo final muda conforme a escolha) */
  window.PL46 = {
    opt: (list, def) => ({ id: 'plano', label: 'Quando', choices: list.map(x => ({ hoje: { id: 'hoje', label: 'Fazer e comer hoje' }, congelar: { id: 'congelar', label: 'Fazer e congelar' }, vespera: { id: 'vespera', label: 'Adiantar na véspera' }, dobra: { id: 'dobra', label: 'Massa dobrada (uma vai para o freezer)' } })[x]), def: def || 'hoje' }),
    step: (c, t) => { const x = t[c.o.plano]; return x ? [NV_S('plano', x[0], x[1])] : []; }
  };
  const P = PL46;

  /* ---------- Sopa low carb ---------- */
  const SOPA = dishOf({
    id: 'sopalowcarb', per: 1,
    meta: { cat: 'Sopa', tipo: 'Sopa', ativo: 20, pas: 20, main: ['Frango', 'Cenoura', 'Ervilha'], eq: 'Panela funda' },
    title: 'Sopa low carb',
    lede: 'Alho refogado no azeite, frango em cubos dourado, cenoura e ervilha no caldo. Troque o frango por frango desfiado ou carne moída; para as crianças ou para quem precisa de carboidrato, entra batata ou macarrão.',
    amount: { label: 'Porções', min: 1, max: 12, step: 1, def: 5, unit: 'porções', ticks: ['1', '6', '12'], presets: [{ label: '5 porções · família', amount: 5 }, { label: '10 porções · congelar metade', amount: 10 }] },
    options: [
      { id: 'prot', label: 'Proteína', choices: [{ id: 'cubos', label: 'Frango em cubos' }, { id: 'desf', label: 'Frango desfiado' }, { id: 'carne', label: 'Carne moída' }], def: 'cubos' },
      { id: 'extra', label: 'Junto', choices: [{ id: 'nada', label: 'Só cenoura e ervilha' }, { id: 'legumes', label: 'Mais legumes (abobrinha e brócolis)' }, { id: 'batata', label: 'Com batata' }, { id: 'macarrao', label: 'Com macarrão' }], def: 'nada' },
      P.opt(['hoje', 'congelar', 'vespera'])
    ],
    servings: c => c.amount, totalName: 'Sopa pronta',
    ing: [
      NV_ALHO(3), NV_AZ(4),
      I('frango', 'Peito de frango', 130, 'frango', { when: o => o.prot !== 'carne', loss: 0.25, sub: c => c.o.prot === 'desf' ? 'inteiro, para cozinhar e desfiar' : 'em cubos de 2 cm' }),
      I('carne', 'Carne moída magra', 120, 'carnemoida', { when: o => o.prot === 'carne', loss: 0.25 }),
      I('cenoura', 'Cenoura', 60, 'cenoura', { sub: 'em rodelas ou cubinhos' }), I('ervilha', 'Ervilha (congelada)', 40, 'ervilha'),
      I('abobrinha', 'Abobrinha', 60, 'abobrinha', { when: o => o.extra === 'legumes' }), I('brocolis', 'Brócolis', 50, 'brocolis', { when: o => o.extra === 'legumes' }),
      I('batata', 'Batata', 100, 'batata', { when: o => o.extra === 'batata', sub: 'em cubos de 2 cm' }),
      I('macarrao', 'Macarrão curto (seco)', 25, 'macarrao', { when: o => o.extra === 'macarrao', sub: 'conchinha, parafuso ou letrinha' }),
      NV_AGUA(320, 0.25), NV_SAL(1.2), I('salsinha', 'Salsinha e cebolinha', 3, 'salsinha', { sub: 'no fim' })
    ],
    steps: c => [
      S('alho', 'Alho', ['Panela funda em fogo médio, azeite (' + c.g('azeite') + ') e alho picado (' + c.g('alho') + ') por 1 minuto, até cheirar, sem queimar.']),
      c.o.prot === 'carne' ? S('carne', 'Carne', ['Carne moída (' + c.g('carne') + ') em fogo alto, soltando com a colher, até secar a água e dourar (8 minutos).'], 480, 'Dourar') :
        c.o.prot === 'desf' ? S('frango', 'Frango', ['Frango inteiro (' + c.g('frango') + ') na panela com metade da água e o sal. Cozinhe tampado 20 minutos (pressão: 10).', 'Tire, desfie com dois garfos e volte para a panela.'], 1200, 'Cozinhar') :
          S('frango', 'Frango', ['Frango em cubos (' + c.g('frango') + ') em fogo alto, sem mexer nos primeiros 2 minutos, até dourar dos lados (6 a 8 minutos).'], 420, 'Dourar'),
      S('caldo', 'Caldo', ['Cenoura (' + c.g('cenoura') + ')' + (c.o.extra === 'batata' ? ', batata (' + c.g('batata') + ')' : '') + ', água quente e sal (' + c.g('sal') + '). Ferva e cozinhe 12 minutos.' , (c.o.extra === 'legumes' ? 'Abobrinha e brócolis nos últimos 5 minutos. ' : '') + (c.o.extra === 'macarrao' ? 'Macarrão (' + c.g('macarrao') + ') nos últimos 8 minutos, mexendo. ' : '') + 'Ervilha (' + c.g('ervilha') + ') nos últimos 3 minutos.'], 720, 'Cozinhar'),
      S('servir', 'Servir', ['Prove o sal, desligue e ponha salsinha e cebolinha.'])
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Esfrie rápido (panela dentro da pia com água fria, 20 minutos) e divida em potes de 1 porção, deixando 2 cm livres em cima.', 'Freezer até 3 meses.' + (c.o.extra === 'macarrao' || c.o.extra === 'batata' ? ' Batata e macarrão ficam moles no freezer: se der, congele sem eles e cozinhe na hora de servir.' : ''), 'Para comer: na véspera, passe para a geladeira; esquente até ferver.']],
      vespera: ['Adiantar', ['Na véspera: pique alho, cenoura e frango e guarde em potes fechados na geladeira; ou faça a sopa inteira (até 3 dias na geladeira).', 'No dia: só refogar e cozinhar, ou esquentar até ferver.']]
    })),
    eatLabel: 'Sopa consumida', of: 'sopa pronta', defaultEat: 400,
    chips: c => [{ label: '1 prato fundo · 350 g', g: 350 }, { label: '1 concha · 150 g', g: 150 }],
    notes: ['“Low carb” na versão só com cenoura e ervilha: ≈ 15 g de carboidrato por prato.', 'Para as crianças, a opção com batata ou macarrão completa o carboidrato da refeição.'],
    verse: 'Rt 2.14: come do pão e molha o teu bocado no vinagre. Mesa simples, servida com bondade.'
  });

  /* ---------- Puchero ---------- */
  const PUCH = dishOf({
    id: 'puchero', per: 1,
    meta: { cat: 'Prato principal', tipo: 'Ensopado', ativo: 25, pas: 30, main: ['Frango', 'Grão-de-bico', 'Batata'], eq: 'Panela funda' },
    title: 'Puchero de frango',
    lede: 'Cebola, alho e tomate refogados, peito de frango em cubos, páprica defumada, cenoura, batata e grão-de-bico cozido. Variações com salsicha de frango defumada ou com abóbora.',
    amount: { label: 'Porções', min: 1, max: 12, step: 1, def: 5, unit: 'porções', ticks: ['1', '6', '12'], presets: [{ label: '5 porções · família', amount: 5 }, { label: '10 porções · congelar metade', amount: 10 }] },
    options: [
      { id: 'var', label: 'Variação', choices: [{ id: 'classico', label: 'Clássico' }, { id: 'salsicha', label: 'Com salsicha de frango defumada' }, { id: 'abobora', label: 'Com abóbora' }], def: 'classico' },
      P.opt(['hoje', 'congelar', 'vespera'])
    ],
    servings: c => c.amount, totalName: 'Puchero pronto',
    ing: [
      NV_AZ(4), NV_CEB(40), NV_ALHO(3), I('tomate', 'Tomate', 80, 'tomate', { sub: 'picado, sem semente' }),
      I('frango', 'Peito de frango', 120, 'frango', { loss: 0.25, sub: 'em cubos de 3 cm' }),
      I('salsicha', 'Salsicha de frango defumada', 40, 'salsichafrango', { when: o => o.var === 'salsicha', sub: 'em rodelas' }),
      I('paprica', 'Páprica defumada', 1, 'paprdef', { sub: '½ colher de chá por porção' }), I('pimenta', 'Pimenta-do-reino', 0.2, 'pimentareino'), NV_SAL(1.2),
      I('cenoura', 'Cenoura', 60, 'cenoura', { sub: 'em cubos de 2 cm' }), I('batata', 'Batata', o => (o.var === 'abobora' ? 60 : 100), 'batata', { sub: 'em cubos de 3 cm' }),
      I('abobora', 'Abóbora', 100, 'abobora', { when: o => o.var === 'abobora', sub: 'em cubos de 3 cm' }),
      I('grao', 'Grão-de-bico cozido', 60, 'graocozido', { sub: 'escorrido (lata ou cozido em casa)' }), NV_AGUA(200, 0.3)
    ],
    steps: c => [
      S('refoga', 'Refogar', ['Azeite (' + c.g('azeite') + '), cebola (' + c.g('cebola') + ') por 4 minutos, alho 1 minuto, tomate (' + c.g('tomate') + ') até desmanchar (5 minutos).'], 540, 'Refogar'),
      S('frango', 'Frango e temperos', ['Frango (' + c.g('frango') + ')' + (c.o.var === 'salsicha' ? ' e salsicha (' + c.g('salsicha') + ')' : '') + ', páprica defumada (' + c.g('paprica') + '), pimenta e sal. Mexa até o frango ficar branco por fora (5 minutos).'], 300, 'Selar'),
      S('cozinha', 'Cozinhar', ['Cenoura, batata' + (c.o.var === 'abobora' ? ', abóbora' : '') + ' e água quente até quase cobrir. Tampe e cozinhe 20 minutos em fogo médio-baixo, até a batata ficar macia.', 'Grão-de-bico (' + c.g('grao') + ') nos últimos 5 minutos. O caldo deve ficar grosso; se secar, um pouco de água.'], 1200, 'Cozinhar')
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Esfrie e divida em potes. Freezer até 3 meses (a batata fica um pouco mais mole; a abóbora desmancha e engrossa o caldo).', 'Para comer: passe para a geladeira na véspera e esquente com um pouco de água.']],
      vespera: ['Adiantar', ['Na véspera: corte frango, cenoura, batata e abóbora (batata dentro d’água na geladeira) e cozinhe o grão-de-bico.', 'Ou faça inteiro: ensopado fica mais gostoso no dia seguinte (até 3 dias na geladeira).']]
    })),
    eatLabel: 'Puchero consumido', of: 'puchero pronto', defaultEat: 400,
    chips: c => [{ label: '1 prato · 400 g', g: 400 }, { label: '1 concha · 180 g', g: 180 }],
    notes: ['Prato completo: proteína do frango e do grão-de-bico, carboidrato da batata.', 'Salsicha defumada traz sódio: a variação passa de ≈ 400 para ≈ 700 mg por prato.'],
    verse: 'Pv 15.17: melhor é um prato de hortaliças onde há amor do que o boi cevado e, com ele, o ódio.'
  });

  /* ---------- Quiche (base do The Cooking Foodie, 4 recheios) ---------- */
  const QUICHE = dishOf({
    id: 'quiche', per: 1,
    meta: { cat: 'Forno', tipo: 'Torta', ativo: 40, pas: 90, main: ['Ovo', 'Farinha', 'Queijo'], eq: 'Forma de torta 24–25 cm e forno elétrico' },
    title: 'Quiche',
    lede: 'Massa podre amanteigada pré-assada e creme de ovos (3 ovos para 1 xícara de líquido), com 4 recheios: pizza, espinafre e queijos, salmão com brócolis e cogumelos. Receita base do The Cooking Foodie. Faça a massa dobrada e congele uma para a próxima vez.',
    amount: { label: 'Quiches', min: 1, max: 3, step: 1, def: 1, unit: 'quiches', ticks: ['1', '2', '3'], presets: [{ label: '1 quiche · 8 fatias', amount: 1 }, { label: '2 quiches', amount: 2 }] },
    options: [
      { id: 'rech', label: 'Recheio', choices: [{ id: 'pizza', label: 'Pizza (muçarela, tomate-cereja, manjericão)' }, { id: 'espinafre', label: 'Espinafre e queijos' }, { id: 'salmao', label: 'Salmão e brócolis' }, { id: 'cogumelo', label: 'Cogumelos' }], def: 'espinafre' },
      { id: 'creme', label: 'Creme', choices: [{ id: 'creme', label: 'Creme de leite (original)' }, { id: 'iogurte', label: 'Leite + iogurte drenado (mais leve)' }, { id: 'ricota', label: 'Ricota batida com leite (mais proteína)' }], def: 'iogurte' },
      { id: 'massa', label: 'Massa', choices: [{ id: 'trad', label: 'Tradicional (170 g de manteiga)' }, { id: 'leve', label: 'Leve: metade integral, 110 g de manteiga + iogurte' }], def: 'trad' },
      P.opt(['hoje', 'dobra', 'congelar', 'vespera'])
    ],
    servings: c => c.amount * 8,
    ing: [
      I('farinha', 'Farinha de trigo', o => (o.massa === 'leve' ? 140 : 280), 'farinha'),
      I('atta', 'Farinha integral (atta)', o => (o.massa === 'leve' ? 140 : 0), 'atta'),
      I('manteiga', 'Manteiga gelada em cubos', o => (o.massa === 'leve' ? 110 : 170), 'manteiga'),
      I('iogm', 'Iogurte natural (na massa)', o => (o.massa === 'leve' ? 40 : 0), 'iogurte'),
      I('agua', 'Água gelada', o => 70, {}, { moist: 100, loss: 0.9, sub: '4 a 6 colheres de sopa' }),
      I('salm', 'Sal (massa)', 3, 'sal', { sub: '½ colher de chá (o site usa 1; reduzido pelo sódio)' }),
      I('massa2', 'Massa extra para o freezer', o => o.plano === 'dobra' ? (o.massa === 'leve' ? 140 + 140 + 110 + 40 : 280 + 170) + 73 : 0, {}, { noNutri: true, noMass: true, sub: 'a mesma massa outra vez: não entra na conta desta quiche' }),
      I('ovo', 'Ovos', 150, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos'), sub: '3 ovos no creme' }),
      I('creme', 'Creme de leite fresco', 240, 'cremeleite', { when: o => o.creme === 'creme' }),
      I('leite', 'Leite', 120, 'leite', { when: o => o.creme !== 'creme' }),
      I('iogd', 'Iogurte drenado', 120, 'iogurtedrenado', { when: o => o.creme === 'iogurte' }),
      I('ricota', 'Ricota', 120, 'ricota', { when: o => o.creme === 'ricota', sub: 'batida com o leite até ficar lisa' }),
      NV_SAL(2), I('pimenta', 'Pimenta-do-reino', 0.5, 'pimentareino'),
      I('mussarela', 'Muçarela ralada', o => ({ pizza: 120, espinafre: 90, salmao: 60, cogumelo: 60 })[o.rech], 'mussarela', { sub: c => c.o.rech === 'espinafre' ? 'no lugar do gruyère' : c.o.rech === 'cogumelo' ? 'ou cheddar' : '' }),
      I('parmesao', 'Parmesão ralado', 10, 'parmesao', { when: o => o.rech === 'pizza' }),
      I('tomate', 'Tomate-cereja', 100, 'tomate', { when: o => o.rech === 'pizza', sub: '9 a 10, cortados ao meio' }),
      I('manjericao', 'Manjericão', 3, 'manjericao', { when: o => o.rech === 'pizza' }),
      I('oregano', 'Orégano', 1, 'oregano', { when: o => o.rech === 'pizza' || o.rech === 'cogumelo' }),
      I('espinafre', 'Espinafre fresco', 400, 'palak', { when: o => o.rech === 'espinafre', loss: 0.7, sub: 'murcha para ≈ 120 g' }),
      I('feta', 'Feta', 60, 'feta', { when: o => o.rech === 'espinafre', sub: 'no lugar do queijo azul' }),
      NV_CEB(o => (o.rech === 'espinafre' ? 200 : o.rech === 'cogumelo' ? 100 : 0)),
      NV_ALHO(o => (o.rech === 'espinafre' || o.rech === 'cogumelo' ? 6 : 0)),
      NV_AZ(o => (o.rech === 'pizza' ? 0 : 10)),
      I('salmao', 'Salmão sem pele', 140, 'salmao', { when: o => o.rech === 'salmao', loss: 0.2, sub: 'ou sobra de salmão assado' }),
      I('brocolis', 'Brócolis em floretes pequenos', 60, 'brocolis', { when: o => o.rech === 'salmao' }),
      I('cogumelo', 'Cogumelos fatiados', 250, 'cogumelo', { when: o => o.rech === 'cogumelo', loss: 0.45 })
    ],
    tiles: c => [{ k: 'Rende', v: (c.amount * 8) + ' fatias', s: 'forma de 24–25 cm' }, { k: 'Por fatia', v: nf0.format(c.n.kcal * c.cooked / 100 / (c.amount * 8)) + ' kcal', s: nf0.format(c.n.prot * c.cooked / 100 / (c.amount * 8)) + ' g de proteína' + (c.o.plano === 'dobra' ? ' · sem a massa do freezer' : '') }],
    steps: c => [
      S('massa', 'Massa', (c.o.plano === 'dobra' ? ['<b>Massa em dobro:</b> use o dobro da tabela (farinha ' + gfmt(2 * (c.q.farinha || 0)) + ' g' + (c.q.atta ? ', atta ' + gfmt(2 * c.q.atta) + ' g' : '') + ', manteiga ' + gfmt(2 * (c.q.manteiga || 0)) + ' g, água ' + gfmt(2 * (c.q.agua || 0)) + ' g, sal ' + gfmt(2 * (c.q.salm || 0)) + ' g) e divida em 2 discos.'] : []).concat(['No processador (ou com as pontas dos dedos): farinha' + (c.o.massa === 'leve' ? 's' : '') + ', sal (' + c.g('salm') + ') e manteiga gelada (' + c.g('manteiga') + ') até virar farofa.' + (c.o.massa === 'leve' ? ' Junte o iogurte (' + c.g('iogm') + ').' : ''), 'Água gelada aos poucos, só até juntar. Não sove: massa sovada fica dura.' + (c.o.plano === 'dobra' ? ' Divida em 2 discos.' : ''), 'Disco embrulhado em filme, 30 minutos na geladeira.']), 1800, 'Geladeira'),
      S('forma', 'Forrar a forma', ['Abra com 3 mm de espessura, forre a forma de 24–25 cm, apare a borda e fure o fundo com garfo.', '30 minutos no freezer (não encolhe no forno).'].concat(c.o.plano === 'dobra' ? ['O segundo disco: abra, forre outra forma (ou papel-manteiga em forma de alumínio), embrulhe bem e congele crua. Até 3 meses. No dia, vai direto do freezer para o pré-assado (+5 minutos).'] : []), 1800, 'Freezer'),
      S('pre', 'Pré-assar', [FORNO([{ f: 'Pré-aquecer', T: 175, r: 'cb', min: '15 min' }, { f: 'Com papel-manteiga e feijão por cima', T: 175, r: 'cb', min: '15 min' }, { f: 'Sem o peso, até dourar de leve', T: 175, r: 'cb', min: '10 min' }], { grade: 'do meio' })], 1500, 'Pré-assar'),
      S('recheio', 'Recheio', [({ pizza: 'Muçarela (' + c.g('mussarela') + '), parmesão e manjericão no fundo da massa.',
        espinafre: 'Cebola (' + c.g('cebola') + ') no azeite por 5 minutos, alho, depois o espinafre até murchar. Escorra bem (aperte na peneira: água deixa a quiche mole). Espalhe na massa com a muçarela e o feta.',
        salmao: 'Salmão em cubos, sal e pimenta, no azeite até cozinhar; escorra. Brócolis 4 minutos em água fervendo; escorra. Salmão, brócolis e muçarela na massa.',
        cogumelo: 'Cebola no azeite 4 minutos, alho 1 minuto, cogumelos até dourar e secar (10 minutos). Na massa, com a muçarela por cima.' })[c.o.rech]]),
      S('creme', 'Creme', ['Bata os ovos (' + c.g('ovo') + ') com ' + ({ creme: 'o creme de leite (' + c.g('creme') + ')', iogurte: 'o leite (' + c.g('leite') + ') e o iogurte drenado (' + c.g('iogd') + ')', ricota: 'a ricota batida com o leite (' + c.g('ricota') + ' + ' + c.g('leite') + ')' })[c.o.creme] + ', sal e pimenta' + (c.o.rech === 'pizza' || c.o.rech === 'cogumelo' ? ' e orégano' : '') + '. Despeje sobre o recheio.' + (c.o.rech === 'pizza' ? ' Tomates com o corte para cima.' : '')]),
      S('assar', 'Assar', [FORNO([{ f: 'Assar', T: 175, r: 'cb', min: '30 a 35 min' }], { grade: 'do meio', nota: 'Pronta quando o centro treme pouco e a faca sai limpa.' }), 'Espere 15 minutos antes de cortar.'], 2100, 'Forno')
    ].concat(P.step(c, {
      congelar: ['Congelar a quiche pronta', ['Fria, inteira ou em fatias embrulhadas em papel-manteiga e saco. Freezer até 2 meses.', 'Para comer: direto do freezer ao forno a 175 °C por 20 a 25 minutos (fatia: 12 minutos). Micro-ondas deixa a massa mole.']],
      vespera: ['Adiantar', ['Na véspera: faça a massa e pré-asse; prepare o recheio refogado; guarde tudo tampado na geladeira.', 'No dia: só bater o creme, montar e assar 30 a 35 minutos.']]
    })),
    eatLabel: 'Quiche consumida', of: 'quiche pronta', defaultEat: 130,
    chips: c => [{ label: '1 fatia · ≈ 120 g', g: 120 }, { label: '2 fatias', g: 240 }],
    notes: ['Creme mais saudável: leite com iogurte drenado corta ≈ 60% da gordura do creme e aumenta a proteína; ricota com leite dá ainda mais proteína.', 'A massa é a parte mais gordurosa: a opção leve usa metade de farinha integral e menos manteiga.', 'Receita base: The Cooking Foodie, “4 easy quiche recipes”.'],
    verse: 'Pv 31.27: atende ao bom andamento da sua casa e não come o pão da preguiça. Fazer em dobro e guardar é cuidado com os dias que virão.'
  });

  NV({ id: 'nv11novas', family: 'Pedidos do Julio (4.6)', meta: { cat: 'Prato principal', tipo: 'Novas', ativo: 30, pas: 30, main: ['Frango'], eq: '' } }, [
    { d: SOPA, desc: 'Frango, cenoura e ervilha no caldo, com alho.', base: ['Frango', 'Cenoura', 'Ervilha', 'Alho'], cats: ['Frango', 'Sopa', 'Almoço', 'Janta', 'Prato principal', 'Legumes e verduras'], plan: { r: 'nppn', p: 'P' }, mx: { main: 'frango', lev: { cenoura: [0.5, 2], ervilha: [0.5, 2], batata: [0.5, 2], macarrao: [0.5, 2], azeite: [0.3, 1] } } },
    { d: PUCH, desc: 'Frango com grão-de-bico, batata e páprica defumada.', base: ['Frango', 'Grão-de-bico', 'Batata', 'Cenoura'], cats: ['Frango', 'Leguminosas', 'Almoço', 'Janta', 'Prato principal', 'Caseira'], plan: { r: 'nppn', p: 'PC' }, mx: { main: 'frango', lev: { batata: [0.5, 1.8], grao: [0.5, 2], azeite: [0.3, 1] } } },
    { d: QUICHE, desc: 'Massa podre e creme de ovos, 4 recheios; congela.', base: ['Massa', 'Ovos', 'Queijo', 'Recheio'], cats: ['Ovos', 'Laticínios', 'Forno', 'Almoço', 'Janta', 'Lanche', 'Prato principal'], plan: { r: 'anpa', p: 'PG' }, mx: { main: 'ovo', macro: false } }
  ]);
})();
