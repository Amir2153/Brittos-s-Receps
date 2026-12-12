/* RECEITA: nv12lanches — 10 lanches pedidos pelo Julio (2026-12-12, app 4.6), pensados para congelar ou adiantar.
   Cada um tem "Quando": fazer hoje, congelar ou adiantar na véspera (PL46, do recipe-nv11novas.js). Motor v06.2. */
(function () {
  const I = NV_I, S = NV_S, P = window.PL46;
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('banana', { kcal: 89, carb: 22.8, sugar: 12.2, prot: 1.09, fat: 0.33, fiber: 2.6, na: 1, ca: 5, fe: 0.26, mg: 27, p: 22, k: 358, b6: 0.37 });
  nx('tamara', { kcal: 282, carb: 75, sugar: 63.4, prot: 2.45, fat: 0.39, fiber: 8, na: 2, ca: 39, fe: 1, mg: 43, p: 62, k: 656 });
  nx('frutamix', { kcal: 55, carb: 13.5, sugar: 10, prot: 0.8, fat: 0.3, fiber: 2, na: 1, ca: 15, k: 180 });
  nx('frangocozido', { kcal: 165, prot: 31, fat: 3.6, sat: 1, chol: 85, na: 74, ca: 15, fe: 1, mg: 29, p: 228, k: 256, zn: 1 });
  nx('curry', { kcal: 325, carb: 55.8, prot: 14.3, fat: 14, fiber: 53, na: 52, ca: 525, fe: 19, k: 1170 });
  const Q = o => 1;

  const MUFFIN = dishOf({
    id: 'muffinovo', per: 1,
    meta: { cat: 'Lanche', tipo: 'Ovos', ativo: 15, pas: 22, main: ['Ovo', 'Legumes'], eq: 'Forma de muffin (12) e forno elétrico' },
    title: 'Muffin salgado de ovo com legumes',
    lede: 'Ovos batidos com legumes picados e um pouco de queijo, assados em forminhas. Congela bem e esquenta em 40 segundos.',
    amount: { label: 'Muffins', min: 6, max: 24, step: 6, def: 12, unit: 'muffins', ticks: ['6', '12', '24'], presets: [{ label: '12 · 1 forma', amount: 12 }, { label: '24 · congelar', amount: 24 }] },
    options: [
      { id: 'leg', label: 'Legumes', choices: [{ id: 'espinafre', label: 'Espinafre e tomate' }, { id: 'brocolis', label: 'Brócolis e cenoura' }, { id: 'abobrinha', label: 'Abobrinha e pimentão' }], def: 'espinafre' },
      { id: 'peru', label: 'Proteína a mais', choices: [{ id: 'sem', label: 'Só ovo e queijo' }, { id: 'peru', label: 'Com peito de peru' }, { id: 'frango', label: 'Com frango desfiado' }], def: 'sem' },
      P.opt(['hoje', 'congelar', 'vespera'], 'congelar')
    ],
    servings: c => Math.max(1, Math.round(c.amount / 2)),
    ing: [
      I('ovo', 'Ovos', 50, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos'), sub: '1 ovo por muffin' }), I('leite', 'Leite', 10, 'leite'),
      I('palak', 'Espinafre picado', 15, 'palak', { when: o => o.leg === 'espinafre' }), I('tomate', 'Tomate picado', 15, 'tomate', { when: o => o.leg === 'espinafre' }),
      I('brocolis', 'Brócolis picado', 15, 'brocolis', { when: o => o.leg === 'brocolis' }), I('cenoura', 'Cenoura ralada', 12, 'cenoura', { when: o => o.leg === 'brocolis' }),
      I('abobrinha', 'Abobrinha ralada', 15, 'abobrinha', { when: o => o.leg === 'abobrinha' }), I('pimentao', 'Pimentão picado', 12, 'pimentao', { when: o => o.leg === 'abobrinha' }),
      I('mussarela', 'Muçarela ralada', 8, 'mussarela'), I('peru', 'Peito de peru picado', 10, 'peitoperu', { when: o => o.peru === 'peru' }), I('frango', 'Frango cozido desfiado', 15, 'frangocozido', { when: o => o.peru === 'frango' }),
      NV_SAL(0.35), I('oleom', 'Óleo para untar', 0.5, 'oleo', { oil: true })
    ],
    tiles: c => [{ k: 'Por muffin', v: nf0.format(c.n.kcal * c.cooked / 100 / c.amount) + ' kcal', s: nf1.format(c.n.prot * c.cooked / 100 / c.amount) + ' g de proteína' }],
    steps: c => [
      S('forma', 'Forma', [FORNO([{ f: 'Pré-aquecer', T: 180, r: 'cb', min: '10 min' }], {}), 'Unte as forminhas com pincel (' + c.g('oleom') + ') ou use forminhas de silicone.']),
      S('bater', 'Bater e montar', ['Bata ovos (' + c.g('ovo') + '), leite e sal. Divida legumes' + (c.o.peru !== 'sem' ? ', ' + (c.o.peru === 'peru' ? 'peito de peru' : 'frango') : '') + ' e queijo nas forminhas e complete com o ovo até ¾.']),
      S('assar', 'Assar', [FORNO([{ f: 'Assar', T: 180, r: 'cb', min: '20 a 22 min' }], { grade: 'do meio', nota: 'Prontos quando o centro não balança.' }), 'Desenforme depois de 5 minutos.'], 1260, 'Forno')
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Frios, numa bandeja no freezer por 1 hora; depois em saco fechado. Até 2 meses.', 'Para comer: micro-ondas 40 a 60 segundos, ou forno 180 °C por 10 minutos; ou tire na noite anterior para a geladeira e leve frio na lancheira.']],
      vespera: ['Adiantar', ['Na véspera: pique os legumes e guarde em pote fechado. Assados duram 4 dias na geladeira.']]
    })),
    eatLabel: 'Muffins consumidos', of: 'muffin assado', defaultEat: 110, chips: c => [{ label: '1 muffin · 55 g', g: 55 }, { label: '2 muffins · 110 g', g: 110 }],
    notes: ['Lanche de proteína: 2 muffins ≈ 14 g de proteína.'], verse: 'Pv 6.8: a formiga prepara no verão o seu pão. Fazer hoje o lanche da semana é sabedoria.'
  });

  const COXINHA = dishOf({
    id: 'coxinhafit', per: 1,
    meta: { cat: 'Lanche', tipo: 'Salgado', ativo: 50, pas: 25, main: ['Frango', 'Batata-doce'], eq: 'Forno elétrico ou air fryer' },
    title: 'Coxinha fit de batata-doce, assada',
    lede: 'Massa de batata-doce cozida e amassada, recheio de frango desfiado, empanada na aveia e assada. Congela crua ou assada.',
    amount: { label: 'Coxinhas', min: 6, max: 36, step: 6, def: 18, unit: 'coxinhas', ticks: ['6', '18', '36'], presets: [{ label: '18 coxinhas', amount: 18 }, { label: '36 · congelar', amount: 36 }] },
    options: [
      { id: 'rech', label: 'Recheio', choices: [{ id: 'requeijao', label: 'Frango com requeijão light' }, { id: 'milho', label: 'Frango com milho' }, { id: 'simples', label: 'Só frango temperado' }], def: 'requeijao' },
      P.opt(['hoje', 'congelar', 'vespera'], 'congelar')
    ],
    servings: c => Math.max(1, Math.round(c.amount / 3)),
    ing: [
      I('batatadoce', 'Batata-doce', 55, 'batatadoce', { loss: 0.1, sub: 'cozida e amassada, ainda morna' }), I('polvilho', 'Polvilho ou amido de milho (dar liga)', 4, 'polvilho'),
      I('frango', 'Frango cozido desfiado', 30, 'frangocozido'), NV_CEB(6), NV_ALHO(1), I('requeijao', 'Requeijão light', 8, 'requeijaolight', { when: o => o.rech === 'requeijao' }), I('milho', 'Milho', 8, 'milho', { when: o => o.rech === 'milho' }),
      I('salsinha', 'Salsinha', 1, 'salsinha'), NV_SAL(0.45), I('ovo', 'Ovo (empanar)', 5, 'ovo'), I('aveia', 'Aveia em flocos finos (empanar)', 5, 'aveiaflocos'), NV_AZ(1)
    ],
    tiles: c => [{ k: 'Por coxinha', v: nf0.format(c.n.kcal * c.cooked / 100 / c.amount) + ' kcal', s: nf1.format(c.n.prot * c.cooked / 100 / c.amount) + ' g de proteína' }],
    steps: c => [
      S('massa', 'Massa', ['Cozinhe a batata-doce com casca até a faca entrar fácil (20 minutos; pressão 8). Descasque e amasse ainda morna com o polvilho e uma pitada de sal até virar massa que não gruda.'], 1200, 'Cozinhar'),
      S('recheio', 'Recheio', ['Refogue cebola e alho no azeite, junte o frango desfiado, sal e salsinha' + (c.o.rech === 'requeijao' ? '; desligue e misture o requeijão' : c.o.rech === 'milho' ? ' e o milho' : '') + '. Espere esfriar.']),
      S('modelar', 'Modelar e empanar', ['Bolinha de 45 g de massa, achate na mão, 1 colher de recheio, feche em formato de coxinha.', 'Passe no ovo batido e na aveia.']),
      S('assar', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '10 min' }, { f: 'Assar em papel-manteiga, virando na metade', T: 200, r: 'cb', min: '25 a 30 min' }], { nota: 'Air fryer: 180 °C por 15 a 18 minutos.' })], 1650, 'Forno')
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Cruas e empanadas: bandeja no freezer 2 horas, depois em saco. Até 3 meses. Vão ao forno direto congeladas (+10 minutos).', 'Assadas: frias, em saco; esquentar 10 minutos a 200 °C ou na air fryer.']],
      vespera: ['Adiantar', ['Na véspera: cozinhe a batata-doce e o frango e faça o recheio; guarde na geladeira. A massa fria fica até mais fácil de modelar.']]
    })),
    eatLabel: 'Coxinhas consumidas', of: 'coxinha assada', defaultEat: 150, chips: c => [{ label: '1 coxinha · 50 g', g: 50 }, { label: '3 coxinhas · 150 g', g: 150 }],
    notes: ['Assada e sem massa de farinha: ≈ metade das calorias da coxinha frita.'], verse: 'Ec 3.1: tudo tem o seu tempo. Até o lanche da festa pode ser feito com cuidado.'
  });

  const PQTAP = dishOf({
    id: 'paoqueijotapioca', per: 1,
    meta: { cat: 'Lanche', tipo: 'Pão de queijo', ativo: 15, pas: 25, main: ['Tapioca', 'Iogurte', 'Queijo'], eq: 'Forno elétrico ou air fryer' },
    title: 'Pão de queijo de tapioca com iogurte',
    lede: 'Sem escaldar: goma (polvilho doce), iogurte natural, ovo e queijo. Mistura na tigela, boleia e assa. Congela cru.',
    amount: { label: 'Pãezinhos', min: 10, max: 60, step: 10, def: 20, unit: 'pãezinhos', ticks: ['10', '30', '60'], presets: [{ label: '20 pãezinhos', amount: 20 }, { label: '40 · congelar', amount: 40 }] },
    options: [
      { id: 'queijo', label: 'Queijo', choices: [{ id: 'parm', label: 'Parmesão' }, { id: 'mus', label: 'Muçarela' }, { id: 'meio', label: 'Meio a meio' }], def: 'meio' },
      P.opt(['hoje', 'congelar', 'vespera'], 'congelar')
    ],
    servings: c => Math.max(1, Math.round(c.amount / 3)),
    ing: [
      I('polvilho', 'Polvilho doce (tapioca starch)', 8, 'polvilho'), I('iogurte', 'Iogurte natural', 8.5, 'iogurte'), I('ovo', 'Ovo', 2.5, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }),
      I('parmesao', 'Parmesão ralado', o => (o.queijo === 'parm' ? 3 : o.queijo === 'meio' ? 1.5 : 0), 'parmesao'), I('mussarela', 'Muçarela ralada', o => (o.queijo === 'mus' ? 3 : o.queijo === 'meio' ? 1.5 : 0), 'mussarela'), NV_SAL(0.1)
    ],
    steps: c => [
      S('massa', 'Massa', ['Na tigela: polvilho (' + c.g('polvilho') + '), iogurte (' + c.g('iogurte') + '), ovo, queijo e sal. Misture com a mão até soltar; se grudar muito, mais 1 colher de polvilho.']),
      S('bolear', 'Bolear', ['Bolinhas de 20 g com as mãos untadas.']),
      S('assar', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '10 min' }, { f: 'Assar', T: 200, r: 'cb', min: '18 a 22 min' }], { nota: 'Air fryer: 180 °C por 12 minutos.' })], 1200, 'Forno')
    ].concat(P.step(c, {
      congelar: ['Congelar cru', ['Bolinhas numa bandeja no freezer por 2 horas; depois em saco. Até 3 meses.', 'No dia: direto do freezer para o forno (200 °C, 25 minutos) ou air fryer (180 °C, 15 minutos). Tire só os que vai comer.']],
      vespera: ['Adiantar', ['A massa fica até 1 dia na geladeira, em pote fechado. Boleie e asse no dia.']]
    })),
    eatLabel: 'Pãezinhos consumidos', of: 'pão de queijo assado', defaultEat: 60, chips: c => [{ label: '3 pãezinhos · 54 g', g: 54 }, { label: '5 pãezinhos · 90 g', g: 90 }],
    notes: ['Sem óleo na massa: ≈ 45 kcal por pãozinho, contra ≈ 75 do tradicional.'], verse: 'Sl 104.15: o pão que fortalece o coração do homem.'
  });

  const FALAFEL = dishOf({
    id: 'falafelassado', per: 1,
    meta: { cat: 'Lanche', tipo: 'Bolinho', ativo: 25, pas: 25, main: ['Grão-de-bico'], eq: 'Processador e forno elétrico' },
    title: 'Bolinho de grão-de-bico assado (tipo falafel)',
    lede: 'Grão-de-bico deixado de molho (cru, não cozido), batido com cebola, alho, ervas e cominho, assado com um pincel de azeite.',
    amount: { label: 'Grão-de-bico seco', min: 125, max: 1000, step: 125, def: 250, unit: 'g', ticks: ['125 g', '500 g', '1 kg'], presets: [{ label: '250 g · ≈ 20 bolinhos', amount: 250 }, { label: '500 g · congelar', amount: 500 }] },
    options: [
      { id: 'var', label: 'Variação', choices: [{ id: 'classico', label: 'Clássico (salsinha e coentro)' }, { id: 'espinafre', label: 'Com espinafre' }, { id: 'cenoura', label: 'Com cenoura' }], def: 'classico' },
      P.opt(['hoje', 'congelar', 'vespera'], 'congelar')
    ],
    servings: c => Math.max(1, Math.round(c.amount / 50)),
    ing: [
      I('grao', 'Grão-de-bico seco', 250, 'grao', { sub: 'de molho 12 a 24 horas; não cozinhe' }), NV_CEB(60), NV_ALHO(10), I('salsinha', 'Salsinha', 15, 'salsinha'), I('coentro', 'Coentro', 10, 'coentro'),
      I('palak', 'Espinafre', 60, 'palak', { when: o => o.var === 'espinafre' }), I('cenoura', 'Cenoura ralada', 60, 'cenoura', { when: o => o.var === 'cenoura' }),
      I('cominho', 'Cominho', 3, 'cominho'), NV_SAL(4), I('fermento', 'Fermento químico', 3, 'fermentoquim'), NV_AZ(12, { sub: 'pincelar' }), NV_AGUA(0, 0)
    ],
    steps: c => [
      S('molho', 'Molho', ['Grão-de-bico (' + c.g('grao') + ') de molho em bastante água por 12 a 24 horas, na geladeira. Escorra e seque no pano.']),
      S('bater', 'Bater', ['No processador, pulsando: grão-de-bico, cebola, alho, ervas' + (c.o.var !== 'classico' ? ', ' + (c.o.var === 'espinafre' ? 'espinafre' : 'cenoura') : '') + ', cominho e sal. Textura de areia grossa que gruda ao apertar. Fermento no fim.', '30 minutos na geladeira.'], 1800, 'Geladeira'),
      S('assar', 'Assar', ['Bolinhos de 25 g, achatados, em papel-manteiga. Pincele azeite (' + c.g('azeite') + ').', FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '10 min' }, { f: 'Assar, virando na metade', T: 200, r: 'cb', min: '25 min' }], {})], 1500, 'Forno')
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Crus: bandeja no freezer, depois saco; assam direto congelados (+8 minutos). Assados: congelam 3 meses e voltam na air fryer (180 °C, 8 minutos).']],
      vespera: ['Adiantar', ['Deixe o grão de molho 2 dias antes e bata na véspera: a massa fica 2 dias na geladeira.']]
    })),
    eatLabel: 'Bolinhos consumidos', of: 'bolinho assado', defaultEat: 100, chips: c => [{ label: '4 bolinhos · 100 g', g: 100 }, { label: '2 bolinhos · 50 g', g: 50 }],
    notes: ['Vai bem com iogurte com hortelã ou homus.'], verse: 'Dn 1.12: dá-nos legumes a comer. Grão simples, sustento honesto.'
  });

  const BARRA = dishOf({
    id: 'barrinhaaveia', per: 1,
    meta: { cat: 'Lanche', tipo: 'Barrinha', ativo: 15, pas: 60, main: ['Aveia', 'Amendoim', 'Tâmara'], eq: 'Processador e forma 20 × 20 cm' },
    title: 'Barrinha caseira de aveia, amendoim e tâmara',
    lede: 'Sem forno e sem açúcar: a tâmara dá a liga e o doce, a pasta de amendoim junta tudo. Corta em 12 barras e congela.',
    amount: { label: 'Barrinhas', min: 6, max: 24, step: 6, def: 12, unit: 'barrinhas', ticks: ['6', '12', '24'], presets: [{ label: '12 barrinhas', amount: 12 }] },
    options: [{ id: 'extra', label: 'Extra', choices: [{ id: 'nada', label: 'Só isso' }, { id: 'cacau', label: 'Com cacau' }, { id: 'coco', label: 'Com coco ralado' }], def: 'nada' }, P.opt(['hoje', 'congelar', 'vespera'], 'congelar')],
    servings: c => c.amount,
    ing: [I('tamara', 'Tâmara sem caroço', 12.5, 'tamara'), I('aveia', 'Aveia em flocos', 12.5, 'aveiaflocos'), I('pasta', 'Pasta de amendoim integral', 8.5, 'pastaamendoim'), I('amendoim', 'Amendoim torrado sem sal', 4, 'amendoim', { sub: 'picado grosso' }),
      I('cacau', 'Cacau em pó', 1.5, { kcal: 228, carb: 58, prot: 19.6, fat: 13.7, fiber: 37 }, { when: o => o.extra === 'cacau' }), I('coco', 'Coco ralado sem açúcar', 2, 'cocoralado', { when: o => o.extra === 'coco' })],
    steps: c => [
      S('tamara', 'Tâmara', ['Tâmaras (' + c.g('tamara') + ') de molho em água quente por 10 minutos; escorra e bata no processador até virar pasta.'], 600, 'Molho'),
      S('misturar', 'Misturar', ['Junte pasta de amendoim (' + c.g('pasta') + '), aveia (' + c.g('aveia') + '), amendoim' + (c.o.extra === 'cacau' ? ', cacau' : c.o.extra === 'coco' ? ', coco' : '') + '. Pulse até grudar.']),
      S('prensar', 'Prensar e gelar', ['Forma forrada com papel-manteiga, aperte bem com o fundo de um copo. 1 hora no freezer e corte em ' + c.amount + ' barras.'], 3600, 'Freezer')
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Barras separadas por papel-manteiga em pote. Até 3 meses. Saem do freezer prontas para comer em 10 minutos (boas para a lancheira).']],
      vespera: ['Guardar', ['Na geladeira, pote fechado, até 1 semana.']]
    })),
    eatLabel: 'Barrinhas consumidas', of: 'barrinha', defaultEat: 38, chips: c => [{ label: '1 barrinha · 38 g', g: 38 }],
    notes: ['≈ 160 kcal e 5 g de proteína por barra: lanche de energia, não de proteína.'], verse: 'Pv 24.13: come mel, filho meu, porque é bom. Doce de fruta também é presente.'
  });

  const PANQ = dishOf({
    id: 'panquecaproteica', per: 1,
    meta: { cat: 'Café da manhã', tipo: 'Panqueca', ativo: 20, pas: 0, main: ['Aveia', 'Banana', 'Ovo'], eq: 'Liquidificador e frigideira antiaderente' },
    title: 'Panqueca proteica de aveia e banana',
    lede: 'Banana madura, ovos e aveia no liquidificador; frigideira antiaderente. Congela separada por papel-manteiga e volta na torradeira.',
    amount: { label: 'Porções (3 panquecas)', min: 1, max: 10, step: 1, def: 4, unit: 'porções', ticks: ['1', '5', '10'], presets: [{ label: '4 porções', amount: 4 }, { label: '8 · congelar', amount: 8 }] },
    options: [{ id: 'prot', label: 'Proteína', choices: [{ id: 'ovo', label: 'Só ovos' }, { id: 'iog', label: 'Ovos + iogurte drenado' }, { id: 'ricota', label: 'Ovos + ricota' }], def: 'iog' }, P.opt(['hoje', 'congelar', 'vespera'])],
    servings: c => c.amount,
    ing: [I('banana', 'Banana madura', 60, 'banana'), I('ovo', 'Ovos', 75, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), I('aveia', 'Aveia em flocos', 30, 'aveiaflocos'),
      I('iogd', 'Iogurte drenado', 40, 'iogurtedrenado', { when: o => o.prot === 'iog' }), I('ricota', 'Ricota', 30, 'ricota', { when: o => o.prot === 'ricota' }),
      I('canela', 'Canela', 0.5, 'canela'), I('fermento', 'Fermento químico', 1.5, 'fermentoquim'), I('oleo', 'Óleo (pincelar)', 1, 'oleo', { oil: true })],
    steps: c => [
      S('bater', 'Bater', ['Liquidificador: banana, ovos, aveia' + (c.o.prot === 'iog' ? ', iogurte drenado' : c.o.prot === 'ricota' ? ', ricota' : '') + ' e canela. Fermento por último, só misturando. Descanse 5 minutos.'], 300, 'Descanso'),
      S('fritar', 'Frigideira', ['Antiaderente em fogo médio-baixo, pincel de óleo. ¼ de xícara por panqueca; vire quando aparecerem bolhas (2 minutos) e mais 1 minuto.'], 180, 'Panqueca')
    ].concat(P.step(c, {
      congelar: ['Congelar', ['Frias, empilhadas com papel-manteiga entre elas, em saco. Até 2 meses.', 'Para comer: torradeira ou frigideira 2 minutos, ou micro-ondas 40 segundos.']],
      vespera: ['Adiantar', ['A massa batida fica até 1 dia na geladeira (sem o fermento: junte na hora).']]
    })),
    eatLabel: 'Panquecas consumidas', of: 'panqueca pronta', defaultEat: 150, chips: c => [{ label: '3 panquecas · 150 g', g: 150 }, { label: '2 panquecas · 100 g', g: 100 }],
    notes: ['Com iogurte drenado: ≈ 15 g de proteína por porção.'], verse: 'Sl 145.15: tu lhes dás o seu mantimento a seu tempo.'
  });

  const POTE = dishOf({
    id: 'iogurtepote', per: 1,
    meta: { cat: 'Lanche', tipo: 'Pote', ativo: 5, pas: 0, main: ['Iogurte drenado', 'Fruta'], eq: 'Potes com tampa' },
    title: 'Iogurte drenado com fruta em pote',
    lede: 'Iogurte drenado no fundo, fruta por cima e a crocância à parte. Monte os potes da semana de uma vez: é só abrir e comer.',
    amount: { label: 'Potes', min: 1, max: 10, step: 1, def: 5, unit: 'potes', ticks: ['1', '5', '10'], presets: [{ label: '5 potes · semana', amount: 5 }] },
    options: [{ id: 'fruta', label: 'Fruta', choices: [{ id: 'mix', label: 'Frutas da semana' }, { id: 'banana', label: 'Banana com canela' }, { id: 'maca', label: 'Maçã picada' }], def: 'mix' },
      { id: 'top', label: 'Por cima (à parte)', choices: [{ id: 'nada', label: 'Nada' }, { id: 'aveia', label: 'Aveia' }, { id: 'amendoim', label: 'Amendoim picado' }], def: 'aveia' }, P.opt(['hoje', 'vespera'], 'vespera')],
    servings: c => c.amount,
    ing: [I('iogd', 'Iogurte drenado', 150, 'iogurtedrenado'), I('fruta', 'Fruta picada', 100, o => (o.fruta === 'banana' ? NUT.banana : o.fruta === 'maca' ? NUT.maca : NUT.frutamix)),
      I('aveia', 'Aveia em flocos', 15, 'aveiaflocos', { when: o => o.top === 'aveia' }), I('amendoim', 'Amendoim picado', 10, 'amendoim', { when: o => o.top === 'amendoim' })],
    steps: c => [S('montar', 'Montar', ['Iogurte (' + c.g('iogd') + ') no fundo dos potes, fruta por cima' + (c.o.fruta === 'maca' ? ' (maçã com gotas de limão não escurece)' : '') + '. Tampe.', c.o.top !== 'nada' ? 'A ' + (c.o.top === 'aveia' ? 'aveia' : 'amendoim') + ' em saquinho ou potinho separado: põe na hora para ficar crocante.' : 'Pronto.'])].concat(P.step(c, {
      vespera: ['Adiantar', ['Geladeira até 3 dias (banana: 1 dia). Iogurte drenado não congela bem: fica granulado.']]
    })),
    eatLabel: 'Pote consumido', of: 'pote', defaultEat: 265, chips: c => [{ label: '1 pote · 265 g', g: 265 }],
    notes: ['≈ 13 g de proteína por pote.'], verse: 'Is 7.15: comerá manteiga e mel. Comida simples, pronta para abrir.'
  });

  const CROC = dishOf({
    id: 'graocrocante', per: 1,
    meta: { cat: 'Lanche', tipo: 'Petisco', ativo: 10, pas: 35, main: ['Grão-de-bico'], eq: 'Forno elétrico ou air fryer' },
    title: 'Grão-de-bico crocante assado',
    lede: 'Grão-de-bico cozido, bem seco, com azeite e páprica, assado até estalar. Dura dias em pote fechado.',
    amount: { label: 'Grão-de-bico cozido', min: 240, max: 960, step: 240, def: 480, unit: 'g', ticks: ['240 g', '480 g', '960 g'], presets: [{ label: '480 g · 2 latas', amount: 480 }] },
    options: [{ id: 'temp', label: 'Tempero', choices: [{ id: 'paprica', label: 'Páprica defumada' }, { id: 'curry', label: 'Curry' }, { id: 'ervas', label: 'Alho e ervas' }], def: 'paprica' }, P.opt(['hoje', 'vespera'], 'vespera')],
    servings: c => Math.max(1, Math.round(c.amount / 60)),
    ing: [I('grao', 'Grão-de-bico cozido', 240, 'graocozido', { loss: 0.35, sub: 'escorrido e muito bem seco' }), NV_AZ(8), I('paprica', 'Páprica defumada', 3, 'paprica', { when: o => o.temp === 'paprica' }), I('curry', 'Curry', 3, 'curry', { when: o => o.temp === 'curry' }),
      I('oregano', 'Alho em pó e orégano', 3, 'oregano', { when: o => o.temp === 'ervas' }), NV_SAL(2)],
    steps: c => [S('secar', 'Secar', ['Escorra, enxágue e seque no pano, tirando as peles que soltarem. Úmido não fica crocante.']),
      S('assar', 'Assar', ['Misture azeite (' + c.g('azeite') + '), tempero e sal.', FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '10 min' }, { f: 'Assar em uma camada, chacoalhando a cada 10 min', T: 200, r: 'cb', min: '30 a 35 min' }], { nota: 'Air fryer: 190 °C por 15 a 18 minutos.' }), 'Desligue e deixe no forno com a porta entreaberta 15 minutos: termina de secar.'], 2100, 'Forno')].concat(P.step(c, {
      vespera: ['Guardar', ['Frio, em pote bem fechado: até 5 dias. Não congele (amolece). Se murchar, 5 minutos na air fryer.']]
    })),
    eatLabel: 'Grão crocante consumido', of: 'grão-de-bico crocante', defaultEat: 40, chips: c => [{ label: '1 punhado · 30 g', g: 30 }, { label: '½ xícara · 45 g', g: 45 }],
    notes: ['Troca boa pelo salgadinho: fibra e proteína.'], verse: 'Gn 1.29: eis que vos tenho dado toda erva que dá semente.'
  });

  const MARM = dishOf({
    id: 'ovohomus', per: 1,
    meta: { cat: 'Lanche', tipo: 'Marmita', ativo: 20, pas: 0, main: ['Ovo', 'Grão-de-bico'], eq: 'Processador e potes com divisória' },
    title: 'Ovos cozidos com homus em marmitinha',
    lede: 'Dois ovos cozidos, homus caseiro e palitos de legumes em pote com divisória: lanche de proteína pronto para abrir.',
    amount: { label: 'Marmitinhas', min: 1, max: 10, step: 1, def: 5, unit: 'marmitinhas', ticks: ['1', '5', '10'], presets: [{ label: '5 · semana', amount: 5 }] },
    options: [{ id: 'leg', label: 'Palitos', choices: [{ id: 'cenpep', label: 'Cenoura e pepino' }, { id: 'pimentao', label: 'Pimentão e cenoura' }], def: 'cenpep' }, P.opt(['hoje', 'vespera'], 'vespera')],
    servings: c => c.amount,
    ing: [I('ovo', 'Ovos', 100, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos') }), I('grao', 'Grão-de-bico cozido (homus)', 60, 'graocozido'), I('tahine', 'Tahine', 10, 'tahine'), I('limao', 'Limão', 6, 'limao'), NV_ALHO(1), NV_AZ(3), NV_SAL(0.6),
      I('cenoura', 'Cenoura em palitos', 50, 'cenoura'), I('pepino', 'Pepino em palitos', 50, 'pepino', { when: o => o.leg === 'cenpep' }), I('pimentao', 'Pimentão em tiras', 50, 'pimentao', { when: o => o.leg === 'pimentao' })],
    steps: c => [S('ovos', 'Ovos', ['Ovos em água fervendo 10 minutos; gelo 5 minutos.'], 600, 'Ovos'),
      S('homus', 'Homus', ['Processador: grão-de-bico (' + c.g('grao') + '), tahine, limão, alho, sal e 2 a 3 colheres de água gelada até ficar liso. Fio de azeite por cima.']),
      S('montar', 'Montar', ['Em cada pote: 2 ovos, homus num canto, palitos no outro.'])].concat(P.step(c, {
      vespera: ['Adiantar', ['Ovos com casca: até 7 dias na geladeira (descascados: 2 dias). Homus: 4 dias. Monte as marmitinhas para 3 dias de cada vez.']]
    })),
    eatLabel: 'Marmitinha consumida', of: 'marmitinha', defaultEat: 270, chips: c => [{ label: '1 marmitinha · 270 g', g: 270 }],
    notes: ['≈ 17 g de proteína por marmitinha.'], verse: 'Lc 11.12: se um filho lhe pedir um ovo, lhe dará um escorpião? O Pai dá boas coisas.'
  });

  const WRAP = dishOf({
    id: 'wraproti', per: 1,
    meta: { cat: 'Lanche', tipo: 'Wrap', ativo: 15, pas: 0, main: ['Roti', 'Frango', 'Iogurte'], eq: 'Frigideira' },
    title: 'Wrap de roti com frango desfiado e iogurte',
    lede: 'Roti (ou tortilha) com frango desfiado temperado e molho de iogurte. Congela embrulhado, sem as folhas.',
    amount: { label: 'Wraps', min: 1, max: 12, step: 1, def: 5, unit: 'wraps', ticks: ['1', '6', '12'], presets: [{ label: '5 wraps', amount: 5 }, { label: '10 · congelar', amount: 10 }] },
    options: [{ id: 'rech', label: 'Recheio', choices: [{ id: 'frango', label: 'Frango desfiado' }, { id: 'milho', label: 'Frango com milho' }, { id: 'atum', label: 'Atum' }], def: 'frango' },
      { id: 'pao', label: 'Massa', choices: [{ id: 'roti', label: 'Roti caseiro' }, { id: 'wrap', label: 'Tortilha comprada' }], def: 'roti' }, P.opt(['hoje', 'congelar', 'vespera'])],
    servings: c => c.amount,
    ing: [I('roti', 'Roti', 60, 'roticasa', { when: o => o.pao === 'roti', sub: '1 roti' }), I('wrap', 'Tortilha de trigo', 60, 'wrap', { when: o => o.pao === 'wrap', sub: '1 tortilha grande' }),
      I('frango', 'Frango cozido desfiado', 70, 'frangocozido', { when: o => o.rech !== 'atum' }), I('atum', 'Atum em água, escorrido', 70, 'atumagua', { when: o => o.rech === 'atum' }), I('milho', 'Milho', 20, 'milho', { when: o => o.rech === 'milho' }),
      I('iogd', 'Iogurte drenado (molho)', 30, 'iogurtedrenado', { sub: 'com limão, alho e hortelã' }), I('alface', 'Alface', 15, 'alface'), I('tomate', 'Tomate', 30, 'tomate'), I('cenoura', 'Cenoura ralada', 20, 'cenoura'), I('paprica', 'Páprica e cominho', 0.8, 'paprica'), NV_SAL(0.6)],
    steps: c => [S('recheio', 'Recheio', [(c.o.rech === 'atum' ? 'Atum' : 'Frango') + ' com páprica, cominho e sal' + (c.o.rech === 'milho' ? ', e o milho' : '') + '. Molho: iogurte com limão, alho ralado e hortelã.']),
      S('montar', 'Montar', ['Aqueça o ' + (c.o.pao === 'roti' ? 'roti' : 'tortilha') + ' 20 segundos de cada lado. Molho, recheio, alface, tomate e cenoura; dobre o fundo e enrole firme.'])].concat(P.step(c, {
      congelar: ['Congelar', ['Monte só com o recheio (sem molho, alface e tomate), embrulhe em papel-manteiga e papel-alumínio. Até 2 meses.', 'Para comer: frigideira tampada 4 minutos de cada lado, ou micro-ondas 1 minuto; abra e ponha o molho e as folhas.']],
      vespera: ['Adiantar', ['Na véspera: frango desfiado e molho prontos em potes. Montado com folhas dura só até o almoço do dia seguinte.']]
    })),
    eatLabel: 'Wrap consumido', of: 'wrap montado', defaultEat: 245, chips: c => [{ label: '1 wrap · 245 g', g: 245 }],
    notes: ['≈ 27 g de proteína por wrap de frango.'], verse: 'Mt 6.11: o pão nosso de cada dia dá-nos hoje.'
  });

  const L = { r: 'appp', p: 'P' };
  NV({ id: 'nv12lanches', family: 'Lanches para congelar', meta: { cat: 'Lanche', tipo: 'Lanche', ativo: 20, pas: 20, main: ['Ovo'], eq: '' } }, [
    { d: MUFFIN, desc: 'Ovos e legumes em forminhas; congela.', base: ['Ovo', 'Legumes', 'Queijo'], cats: ['Ovos', 'Lanche', 'Café da manhã', 'Forno'], plan: { r: 'pnap', p: 'P' }, mx: { main: 'ovo', macro: false } },
    { d: COXINHA, desc: 'Massa de batata-doce, frango, assada; congela.', base: ['Batata-doce', 'Frango', 'Aveia'], cats: ['Frango', 'Lanche', 'Forno', 'Brasileira'], plan: { r: 'nanp', p: 'PC' }, mx: { main: 'frango', macro: false } },
    { d: PQTAP, desc: 'Goma, iogurte e queijo; congela cru.', base: ['Polvilho', 'Iogurte', 'Queijo'], cats: ['Lanche', 'Café da manhã', 'Forno', 'Pães e massas'], plan: { r: 'pnnp', p: 'C' }, mx: { main: 'polvilho', macro: false } },
    { d: FALAFEL, desc: 'Grão-de-bico, ervas e cominho, assado; congela.', base: ['Grão-de-bico', 'Ervas', 'Cebola'], cats: ['Leguminosas', 'Lanche', 'Oriente Médio', 'Forno'], plan: { r: 'nanp', p: 'PC' }, mx: { main: 'grao', macro: false } },
    { d: BARRA, desc: 'Aveia, amendoim e tâmara, sem forno; congela.', base: ['Aveia', 'Pasta de amendoim', 'Tâmara'], cats: ['Lanche', 'Sem fogo', 'Doce'], plan: { r: 'annp', p: 'CG' }, mx: { main: 'aveia', macro: false } },
    { d: PANQ, desc: 'Banana, ovos e aveia; congela.', base: ['Banana', 'Ovo', 'Aveia'], cats: ['Café da manhã', 'Lanche', 'Ovos'], plan: { r: 'pnnp', p: 'PC' }, mx: { main: 'ovo', macro: false } },
    { d: POTE, desc: 'Iogurte drenado e fruta, pronto para abrir.', base: ['Iogurte drenado', 'Fruta'], cats: ['Laticínios', 'Lanche', 'Café da manhã', 'Sem fogo'], plan: { r: 'pnnp', p: 'P' }, mx: { main: 'iogd', macro: false } },
    { d: CROC, desc: 'Grão-de-bico assado com páprica; dura em pote.', base: ['Grão-de-bico', 'Páprica'], cats: ['Leguminosas', 'Lanche', 'Forno'], plan: { r: 'nnnp', p: 'C' }, mx: { main: 'grao', macro: false } },
    { d: MARM, desc: 'Ovos cozidos, homus e palitos de legumes.', base: ['Ovo', 'Homus', 'Legumes'], cats: ['Ovos', 'Leguminosas', 'Lanche'], plan: { r: 'nnnp', p: 'P' }, mx: { main: 'ovo', macro: false } },
    { d: WRAP, desc: 'Roti com frango desfiado e iogurte; congela.', base: ['Roti', 'Frango', 'Iogurte'], cats: ['Frango', 'Lanche', 'Almoço', 'Indiana'], plan: { r: 'nanp', p: 'PC' }, mx: { main: 'frango', macro: false } }
  ]);
})();
