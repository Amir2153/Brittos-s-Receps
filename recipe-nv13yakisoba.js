/* RECEITA: nv13yakisoba — pedido do Julio (2026-12-12, app 4.7): Yakisoba.
   Base = clássico brasileiro completo (macarrão, frango e/ou carne, legumes, molho de shoyu engrossado com maisena).
   Variação "Sara Napoli" = o jeito do Julio: frango marinado no shoyu, carne frita e reservada, salteado de legumes,
   carne volta e o molho (shoyu e água meio a meio + maisena) entra por cima. Proteína: frango, carne ou os dois, em proporções.
   Opção "Quando" (PL46): hoje, véspera ou congelar. Composição: USDA/TACO pelas chaves do NUT. Motor v06.2. */
(function () {
  const I = NV_I, S = NV_S, P = window.PL46;
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('alcatra', { kcal: 142, prot: 22.2, fat: 5.3, sat: 2.0, mono: 2.2, poly: 0.2, chol: 62, na: 54, ca: 17, fe: 1.6, mg: 23, p: 210, k: 350, zn: 4.0, b3: 6.9, b6: 0.6 });
  nx('macyakisoba', { kcal: 384, carb: 71.3, sugar: 1.6, prot: 14.2, fat: 4.4, sat: 0.9, fiber: 3.3, na: 21, ca: 31, fe: 4.5, mg: 50, p: 210, k: 223, zn: 1.6, fol: 230 });
  nx('shoyulight', Object.assign({}, NUT.shoyu, { na: 3300 }));
  nx('repolho', { kcal: 25, carb: 5.8, sugar: 3.2, prot: 1.28, fat: 0.1, fiber: 2.5, na: 18, ca: 40, fe: 0.47, mg: 12, p: 26, k: 170 });
  nx('couveflor', { kcal: 25, carb: 4.97, sugar: 1.9, prot: 1.92, fat: 0.28, fiber: 2, na: 30, ca: 22, fe: 0.42, mg: 15, p: 44, k: 299 });

  const PROT = { id: 'prot', label: 'Proteína', choices: [{ id: 'frango', label: 'Frango' }, { id: 'carne', label: 'Carne (alcatra)' }, { id: 'ambos', label: 'Frango e carne' }], def: 'ambos' };
  const MIX = { id: 'mix', label: 'Proporção frango / carne', choices: [{ id: '75', label: '75% frango' }, { id: '50', label: 'Meio a meio' }, { id: '25', label: '25% frango' }], def: '50', when: o => o.prot === 'ambos' };
  const MAC = { id: 'mac', label: 'Macarrão', choices: [{ id: 'com', label: 'Com macarrão' }, { id: 'menos', label: 'Metade do macarrão' }, { id: 'sem', label: 'Sem macarrão (só legumes)' }], def: 'com' };
  const SHO = { id: 'sho', label: 'Shoyu', choices: [{ id: 'light', label: 'Light (menos sódio)' }, { id: 'trad', label: 'Tradicional' }], def: 'light' };
  const share = o => (o.prot === 'frango' ? 1 : o.prot === 'carne' ? 0 : Number(o.mix || 50) / 100);
  const PTOT = 130; /* g de carne crua por porção */
  const prot = () => [
    I('frango', 'Peito de frango em tiras', o => PTOT * share(o), 'frango', { loss: 0.25, when: o => share(o) > 0, sub: 'tiras de 1 cm' }),
    I('carne', 'Alcatra (ou contrafilé) em tiras', o => PTOT * (1 - share(o)), 'alcatra', { loss: 0.25, when: o => share(o) < 1, sub: 'tiras finas, contra a fibra' })
  ];
  const mac = o => (o.mac === 'sem' ? 0 : o.mac === 'menos' ? 40 : 80);
  const shoN = o => (o.sho === 'trad' ? NUT.shoyu : NUT.shoyulight);
  const plano = c => P.step(c, {
    congelar: ['Congelar', ['Congele o yakisoba pronto em potes de 1 porção, com bastante molho (o macarrão absorve). Até 2 meses.', 'Melhor ainda: congele só a carne com os legumes e o molho, sem o macarrão, e cozinhe o macarrão na hora.', 'Para comer: geladeira na véspera e frigideira com 2 colheres de água.']],
    vespera: ['Adiantar na véspera', ['Corte e guarde em potes: frango (já marinado no shoyu, até 24 horas), carne, e os legumes (duros num pote, folhas em outro).', 'Misture o molho (shoyu, água e maisena) num pote fechado; chacoalhe antes de usar.', 'No dia, são só 15 minutos de fogo.']]
  });
  const common = {
    per: 1, servings: c => c.amount, totalName: 'Yakisoba pronto', naLimit: 600,
    amount: { label: 'Porções', min: 1, max: 12, step: 1, def: 5, unit: 'porções', ticks: ['1', '6', '12'], presets: [{ label: '5 porções · família', amount: 5 }, { label: '8 porções · sobra para congelar', amount: 8 }] },
    eatLabel: 'Yakisoba consumido', of: 'yakisoba pronto', defaultEat: 400,
    chips: c => [{ label: '1 prato · 400 g', g: 400 }, { label: '½ prato · 200 g', g: 200 }]
  };

  /* ---------- Clássico (base) ---------- */
  const CLASSICO = dishOf(Object.assign({}, common, {
    id: 'yakiclassico',
    meta: { cat: 'Oriental', tipo: 'Macarrão', ativo: 35, pas: 15, main: ['Frango', 'Carne', 'Macarrão'], eq: 'Wok ou frigideira grande' },
    title: 'Yakisoba clássico',
    lede: 'O de restaurante: macarrão para yakisoba, frango e/ou carne em tiras, cenoura, brócolis, couve-flor, repolho, pimentões, cebola e molho de shoyu com gengibre, açúcar e óleo de gergelim, engrossado com maisena.',
    options: [PROT, MIX, MAC, SHO, P.opt(['hoje', 'vespera', 'congelar'])],
    ing: [
      I('macarrao', 'Macarrão para yakisoba (seco)', mac, 'macyakisoba', { when: o => o.mac !== 'sem', loss: -1.3, sub: 'cozido 1 minuto a menos que o pacote' }),
      ...prot(),
      NV_OLEO(5), NV_ALHO(3), I('gengibre', 'Gengibre ralado', 3, 'gengibre'), NV_CEB(40),
      I('cenoura', 'Cenoura em palitos', 40, 'cenoura'), I('brocolis', 'Brócolis em floretes', 50, 'brocolis'), I('couveflor', 'Couve-flor em floretes', 30, 'couveflor'),
      I('repolho', 'Repolho (ou acelga) em tiras', 50, 'repolho'), I('pimvm', 'Pimentão vermelho em tiras', 20, 'pimentao'), I('pimam', 'Pimentão amarelo em tiras', 20, 'pimentao'),
      I('shoyu', 'Shoyu', 14, shoN, { sub: c => c.o.sho === 'trad' ? 'tradicional' : 'light' }), NV_AGUA(40, 0), I('amido', 'Maisena', 5, 'amido'),
      I('acucar', 'Açúcar', 2, 'acucar'), I('gergelim', 'Óleo de gergelim', 1, 'oleogergelim', { oil: true })
    ],
    steps: c => [
      S('prep', 'Preparar tudo antes', ['Corte a proteína em tiras e os legumes no mesmo tamanho. Separe: duros (cenoura, brócolis, couve-flor) e macios (pimentões, cebola, repolho).', 'Molho num copo: shoyu (' + c.g('shoyu') + '), água (' + c.g('agua') + '), maisena (' + c.g('amido') + '), açúcar, gengibre e alho.']),
      c.o.mac === 'sem' ? null : S('mac', 'Macarrão', ['Cozinhe o macarrão (' + c.g('macarrao') + ') 1 minuto a menos que o pacote. Escorra e passe na água fria.'], 300, 'Macarrão'),
      S('prot', 'Proteína', ['Wok bem quente com metade do óleo. ' + (share(c.o) > 0 && share(c.o) < 1 ? 'Frango (' + c.g('frango') + ') até dourar (5 minutos) e reserve; depois a carne (' + c.g('carne') + ') em fogo alto, 2 a 3 minutos, e reserve.' : share(c.o) > 0 ? 'Frango (' + c.g('frango') + ') até dourar (5 a 6 minutos). Reserve.' : 'Carne (' + c.g('carne') + ') em fogo alto, em 2 levas, 2 a 3 minutos cada. Reserve.')], 360, 'Dourar'),
      S('leg', 'Legumes', ['Resto do óleo. Duros primeiro (3 minutos), depois cebola, pimentões e repolho (2 minutos). Devem ficar crocantes.']),
      S('molho', 'Molho e juntar', ['Volte a proteína, mexa o molho e despeje. Ferva 1 minuto até engrossar e brilhar.' + (c.o.mac === 'sem' ? '' : ' Junte o macarrão e misture com pegador até envolver.'), 'Óleo de gergelim no fim, fora do fogo.'], 120, 'Engrossar')
    ].filter(Boolean).concat(plano(c)),
    notes: ['Shoyu é a maior fonte de sódio: o light e 14 g por porção deixam o prato perto de 600 mg; o tradicional passa de 1.000 mg.', 'Para as crianças ou para quem precisa de carboidrato, mantenha o macarrão inteiro; para low carb, “sem macarrão” vira um salteado.'],
    verse: 'Ec 9.7: vai, come com alegria o teu pão. Comida feita com cuidado e repartida em família é dom de Deus.'
  }));

  /* ---------- Sara Napoli (jeito do Julio) ---------- */
  const SARA = dishOf(Object.assign({}, common, {
    id: 'yakisara',
    meta: { cat: 'Oriental', tipo: 'Macarrão', ativo: 30, pas: 30, main: ['Frango', 'Carne'], eq: 'Wok ou frigideira grande' },
    title: 'Yakisoba Sara Napoli',
    lede: 'O jeito da casa: frango em cubos marinado no shoyu, carne frita e reservada, salteado de cenoura, pimentões vermelho e amarelo, cebola, brócolis e repolho; a carne volta e entra o molho de shoyu e água meio a meio com maisena.',
    options: [PROT, MIX, MAC, SHO, P.opt(['hoje', 'vespera', 'congelar'])],
    ing: [
      I('macarrao', 'Macarrão para yakisoba (seco)', mac, 'macyakisoba', { when: o => o.mac !== 'sem', loss: -1.3 }),
      ...prot().map(x => x.id === 'frango' ? Object.assign({}, x, { name: 'Peito de frango em cubos', sub: 'cubos de 2 cm, marinados no shoyu' }) : x),
      I('shoyum', 'Shoyu da marinada', o => (share(o) > 0 ? 4 : 0), shoN), NV_OLEO(5),
      I('cenoura', 'Cenoura', 40, 'cenoura'), I('pimvm', 'Pimentão vermelho', 25, 'pimentao'), I('pimam', 'Pimentão amarelo', 25, 'pimentao'),
      NV_CEB(40), I('brocolis', 'Brócolis', 50, 'brocolis'), I('repolho', 'Repolho', 50, 'repolho'),
      I('shoyu', 'Shoyu do molho', 12, shoN), NV_AGUA(12, 0, { sub: 'a mesma medida do shoyu (50/50)' }), I('amido', 'Maisena', 4, 'amido')
    ],
    steps: c => [
      share(c.o) > 0 ? S('marina', 'Marinar o frango', ['Frango em cubos (' + c.g('frango') + ') com o shoyu da marinada (' + c.g('shoyum') + '). Reserve na geladeira enquanto corta o resto (15 minutos ou até 24 horas).']) : null,
      c.o.mac === 'sem' ? null : S('mac', 'Macarrão', ['Cozinhe o macarrão (' + c.g('macarrao') + ') 1 minuto a menos que o pacote e escorra.'], 300, 'Macarrão'),
      S('carne', 'Fritar e reservar', [(share(c.o) < 1 ? 'Carne (' + c.g('carne') + ') em fogo alto com um fio de óleo até dourar; reserve. ' : '') + (share(c.o) > 0 ? 'Frango escorrido até dourar; reserve junto.' : '')], 480, 'Fritar'),
      S('leg', 'Saltear os legumes', ['Corte cenoura, pimentões, cebola, brócolis e repolho. No mesmo wok, fogo alto, 3 a 4 minutos: crocantes.']),
      S('molho', 'Molho e juntar', ['Volte a carne. Misture shoyu e água meio a meio (' + c.g('shoyu') + ' + ' + c.g('agua') + ') com a maisena (' + c.g('amido') + ') e jogue tudo junto na panela.' + (c.o.mac === 'sem' ? '' : ' Junte o macarrão.'), 'Mexa até engrossar (1 minuto): está pronto.'], 90, 'Engrossar')
    ].filter(Boolean).concat(plano(c)),
    notes: ['Molho 50/50 de shoyu e água: menos sal que o shoyu puro, e a maisena faz o brilho.', 'Proporção frango/carne: escolha pelo que tem em casa; as quantidades da tabela mudam juntas.'],
    verse: 'Pv 31.15: ela se levanta ainda de noite e dá mantimento à sua casa. O jeito da casa também é herança.'
  }));

  if (window.CATS_DEF) CATS_DEF.yakisobacasa = ['Oriental', 'Frango', 'Carne', 'Macarrão', 'Almoço', 'Janta', 'Prato principal'];
  if (typeof MX === 'object') MX.yakisobacasa = { main: 'frango', lev: { macarrao: [0, 2], frango: [0.5, 2], carne: [0.5, 2], oleo: [0.3, 1] } };
  splitFamily({ id: 'yakisobacasa', family: 'Yakisoba da casa', meta: { cat: 'Oriental', tipo: 'Macarrão', ativo: 35, pas: 15, main: ['Frango', 'Carne', 'Macarrão'], eq: 'Wok' },
    menuDesc: 'Clássico de restaurante e o jeito Sara Napoli; frango, carne ou os dois.',
    lede: 'Yakisoba em duas variações: o clássico completo e o jeito Sara Napoli. Escolha a proteína e a proporção pelo que tem em casa.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'yakiclassico', label: 'Clássico', short: 'Clássico', desc: 'Todos os legumes e molho com gengibre e gergelim.', r: CLASSICO },
      { id: 'yakisara', label: 'Sara Napoli', short: 'Sara Napoli', desc: 'Frango marinado, legumes salteados, shoyu e água meio a meio.', r: SARA }
    ]
  }, [{ id: 'yakisobacasa', family: 'Yakisoba da casa', v: ['yakiclassico', 'yakisara'], base: ['Macarrão', 'Frango ou carne', 'Legumes', 'Shoyu'], meta: { cat: 'Oriental', tipo: 'Macarrão', ativo: 35, pas: 15, main: ['Frango', 'Carne', 'Macarrão'], eq: 'Wok', plan: { r: 'nppn', p: 'PC' } } }]);
})();
