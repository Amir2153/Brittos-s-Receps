/* RECEITA: rocambole — Rocambole salgado (massa de pão com leite, enrolada com recheio) · motor v06.2 · app 4.4 · 2026-12-12.
   Fonte: caderno da família, p. 77, "Rocambole salgado", enviada por Elke Góes. Medidas caseiras convertidas para gramas.
   Um cartão (mesma massa) com 6 variações de recheio. Todas ≤ 400 mg de sódio e ≤ 5 ml de óleo por porção no padrão. */
(function () {
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  /* composição por 100 g (USDA FoodData Central SR Legacy e TACO, arredondado; rótulo manda) */
  nx('presunto', { kcal: 107, carb: 1.5, sugar: 1, prot: 17.5, fat: 3.7, sat: 1.2, chol: 53, na: 1140, ca: 7, fe: 0.8, mg: 22, p: 250, k: 290, zn: 2 });
  nx('peitoperu', { kcal: 104, carb: 4.2, sugar: 3.5, prot: 17.1, fat: 1.7, sat: 0.5, chol: 43, na: 1015, ca: 8, fe: 0.4, mg: 21, p: 230, k: 300, zn: 1 });
  nx('calabresa', { kcal: 296, carb: 2, prot: 15.6, fat: 25, sat: 9, chol: 65, na: 1300, ca: 15, fe: 1, mg: 14, p: 150, k: 250, zn: 2 });
  nx('atumagua', { kcal: 116, prot: 25.5, fat: 0.8, sat: 0.2, chol: 30, na: 300, ca: 11, fe: 1.5, mg: 27, p: 163, k: 237, zn: 0.8 });
  nx('requeijaolight', { kcal: 185, carb: 3.5, sugar: 3.5, prot: 11, fat: 14, sat: 9, chol: 45, na: 450, ca: 250, p: 200, k: 110 });
  nx('fermentoseco', { kcal: 325, carb: 41.2, prot: 40.4, fat: 7.6, fiber: 26.9, na: 51, k: 955, b1: 2.43, b3: 39.7, fol: 2340 });
  nx('fermentofresco', { kcal: 105, carb: 18, prot: 8.4, fat: 1.9, fiber: 8.1, na: 30, k: 600, b1: 0.9, b3: 12, fol: 700 });
  nx('noz', { kcal: 525, carb: 49, prot: 5.8, fat: 36, fiber: 21, na: 16, ca: 184, k: 350 });

  const I = NV_I, S = NV_S;
  const ROLL = 133.3;           /* 1 rocambole a cada ≈ 133 g de farinha (a receita: 400 g dá 3) */
  const PORC = 400 / 12;        /* 12 porções (4 fatias grossas por rocambole) a cada 400 g de farinha */
  const rolos = c => Math.max(1, Math.round(c.amount / ROLL));

  /* ---------- opções comuns da massa ---------- */
  const OPT_FERM = { id: 'ferm', label: 'Fermento', choices: [{ id: 'seco', label: 'Seco instantâneo (5 g)' }, { id: 'fresco', label: 'Fresco, 1 tablete (15 g)' }], def: 'seco' };
  const OPT_FAR = { id: 'farinha', label: 'Farinha', choices: [{ id: 'branca', label: 'Só trigo branca' }, { id: 'atta', label: 'Um terço atta (mais fibra)' }], def: 'branca' };
  const OPTS = extra => [OPT_FERM, OPT_FAR, optMetodo('bat')].concat(extra || []);

  /* ---------- massa (igual em todas as variações) ----------
     Original: 1 tablete de fermento, 1 colher (sobremesa) de açúcar, "um pouco" + 1 copo de leite, ½ copo de óleo, 1 ovo, 1 colher (café) de sal, ± 400 g de farinha.
     Adaptado: óleo de ≈ 95 ml para 50 ml (meta de 5 ml por porção); o leite sobe 30 g para a massa não ficar dura. */
  const MASSA = () => [
    I('farinha', 'Farinha de trigo (tepung gandum)', 400, 'farinha', { moist: 12, key: true, q: o => o.farinha === 'atta' ? 270 : 400, sub: '150 g vão na esponja; o resto aos poucos, até a massa soltar das mãos (380 a 430 g)', tag: 'massa' }),
    I('atta', 'Atta (farinha integral indiana)', 130, 'atta', { moist: 11, when: o => o.farinha === 'atta', sub: 'entra junto com o resto da farinha', tag: 'massa' }),
    I('fermento', 'Fermento biológico', 5, 'fermentoseco', { q: o => o.ferm === 'fresco' ? 15 : 5, n: o => o.ferm === 'fresco' ? NUT.fermentofresco : NUT.fermentoseco, key: true, sub: c => c.o.ferm === 'fresco' ? '1 tablete de 15 g a cada 400 g de farinha' : '1 tablete fresco (15 g) = 5 g de seco', tag: 'massa' }),
    I('acucar', 'Açúcar', 8, 'acucar', { sub: '1 colher (sobremesa)', tag: 'massa' }),
    I('leite', 'Leite', 270, 'leite', { loss: 0.3, sub: c => '50 g para a esponja e o resto na massa, ' + leiteT(c) + '; copo americano = 190 ml', h: g => '≈ ' + nf0.format(g / 1.03) + ' ml', tag: 'massa' }),
    NV_OLEO(45, { sub: 'na massa; a receita original leva ½ copo (≈ 95 ml)', tag: 'massa' }),
    I('ovo', 'Ovo', 50, 'ovo', { h: g => H.un(g, 50, 'ovo', 'ovos'), tag: 'massa' }),
    NV_SAL(2.5, { id: 'salmassa', key: false, name: 'Sal da massa', sub: '1 colher (café) rasa', tag: 'massa' }),
    I('gema', 'Gema para pincelar', 17, 'gema', { h: g => H.un(g, 17, 'gema', 'gemas'), sub: 'batida com 1 colher (chá) de água', tag: 'finalizar' })
  ];

  /* ---------- clima: esponja, crescimento e temperatura do leite ---------- */
  const climate = { title: 'Antes de começar: temperatura', lede: 'Meça a sala e o lado de fora. O cartão calcula a temperatura do leite e o tempo da esponja e do crescimento, e sugere onde deixar a massa. Ideal para a massa: 25 a 28 °C.', places: ['sala', 'fora', 'forno'], def: { room: 28, out: 31 } };
  function leiteT(c) {
    const env = c.env || { room: 28 };
    const lt = Math.round(waterTemp(27, env.room, env.room, c.o.metodo === 'mao' ? 4 : 10));
    return lt <= 8 ? 'gelado, direto da geladeira' : lt >= 38 ? 'morno, a 38 °C (não passe disso)' : 'a ' + lt + ' °C';
  }
  function clim(c) {
    const env = c.env || { room: 28, out: 31, place: 'auto' };
    const auto = bestPlace(env, ['sala', 'fora', 'forno'], 25, 29);
    const pl = env.place && env.place !== 'auto' ? env.place : auto;
    const T = placeTemp(env, pl);
    const fresco = c.o.ferm === 'fresco';
    const f = fermFactor(T, 26, 8) * (c.o.farinha === 'atta' ? 1.1 : 1);
    c.espMin = r5(Math.min(40, 15 * f));
    c.cresceMin = r5(Math.max(30, Math.min(180, 60 * f)));
    c.descMin = r5(Math.max(10, Math.min(40, 20 * f)));
    c.lugar = (PLACES[pl] || PLACES.sala).label.toLowerCase();
    c.leiteT = leiteT(c);
    const out = [{ cls: T < 20 || T > 33 ? 'warn' : 'good', pill: 'Crescimento', title: 'Massa dobra em ≈ ' + hmin(c.cresceMin) + ' ' + c.lugar, desc: 'Esponja ≈ ' + c.espMin + ' min. Depois de enrolar, descanso de ≈ ' + c.descMin + ' min enquanto o forno esquenta. Local a ≈ ' + fmtQ(T) + ' °C.' }];
    const tips = ['Leite ' + c.leiteT + ': com a sala a ' + fmtQ(env.room) + ' °C e ' + (c.o.metodo === 'mao' ? 'sova à mão' : 'batedeira') + ', a massa termina perto de 27 °C.'];
    if (T > 31) tips.push('Calor: confira a massa pelo volume, não pelo relógio. Dobrou, siga em frente; passar do ponto deixa o rocambole azedo e com furos grandes.');
    if (T < 22) tips.push('Frio: leve a tigela ao forno desligado com a luz acesa.');
    if (fresco) tips.push('Fermento fresco: esfarele com os dedos no açúcar e no leite; em 2 minutos ele vira um creme.');
    return { out, tips, auto };
  }

  /* ---------- passos ---------- */
  const esp = c => Math.round((c.q.farinha || 0) * 150 / 400);
  const STEPS = (rech, montar) => c => {
    const n = rolos(c), mao = c.o.metodo === 'mao';
    return [
      S('esponja', 'Esponja', ['Numa tigela, ' + gfmt(esp(c)) + ' g da farinha com um buraco no meio.',
        'No buraco: o fermento (' + c.g('fermento') + ') e o açúcar (' + c.g('acucar') + ') desmanchados em 50 g do leite. Cubra o fermento com um pouco da farinha da beira.',
        'Espere a farinha de cima rachar e borbulhar: <b>' + c.espMin + ' minutos</b>.'], c.espMin * 60, 'Esponja'),
      mao ? S('massa', 'Massa à mão', ['Junte o resto do leite, o óleo (' + c.g('oleo') + '), o ovo e o sal (' + c.g('salmassa') + '). Mexa com a colher de pau até ficar bem lisa.',
        'Acrescente o resto da farinha' + (c.q.atta ? ' e a atta (' + c.g('atta') + ')' : '') + ' aos poucos, até dar para amassar com as mãos.', 'Sove <b>10 minutos</b> na bancada, até lisa e macia. Melhor sobrar 20 g de farinha do que a massa ficar dura.'], 600, 'Sova')
        : S('massa', 'Massa na batedeira', ['Na tigela da batedeira, com o gancho: a esponja, o resto do leite, o óleo (' + c.g('oleo') + '), o ovo e o sal (' + c.g('salmassa') + ').',
        'Velocidade baixa, junte o resto da farinha' + (c.q.atta ? ' e a atta (' + c.g('atta') + ')' : '') + ' às colheradas, até a massa desgrudar da tigela.', 'Bata <b>6 minutos</b> em velocidade média, até lisa e elástica.'], 360, 'Batedeira'),
      S('cresce', 'Crescer', ['Cubra com um pano e deixe ' + c.lugar + ' até dobrar o volume: <b>' + hmin(c.cresceMin) + '</b>.'], c.cresceMin * 60, 'Crescer'),
      rech(c),
      S('abrir', 'Abrir e rechear', ['Divida a massa em <b>' + n + (n === 1 ? ' parte' : ' partes') + '</b> (≈ ' + nf0.format(c.massaG / n) + ' g cada).',
        'Com o rolo, abra cada uma num retângulo de 30 × 25 cm, com 0,5 cm de espessura.',
        'Espalhe o recheio deixando 2 cm livres nas beiras. ' + (typeof montar === 'function' ? montar(c) : (montar || '')),
        'Enrole pelo lado maior, apertando. Feche bem a emenda e as pontas, beliscando a massa, e vire a emenda para baixo na assadeira com papel-manteiga.']),
      S('desc', 'Descansar e pincelar', ['Deixe descansar <b>' + c.descMin + ' minutos</b> coberto, enquanto o forno esquenta.',
        'Pincele com a gema (' + c.g('gema') + ') e faça 3 cortes rasos em cima de cada rocambole, para o vapor do recheio sair sem rachar a massa.'], c.descMin * 60, 'Descanso'),
      S('forno', 'Assar', [FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '15 min' }, { f: 'Assar', T: 180, r: 'cb', min: '25 a 30 min' }, { f: 'Dourar por cima, se precisar', T: 200, r: 'c', min: '3 a 5 min' }], { grade: 'do meio', nota: 'Pronto quando estiver dourado por igual e o fundo soar oco ao bater. Mais de 2 rocamboles: duas assadeiras, uma por vez, ou troque de grade na metade.' })], 1650, 'Forno'),
      S('fim', 'Descansar antes de cortar', ['Espere <b>10 minutos</b> fora do forno: o recheio firma e a fatia não desmancha.', 'Corte cada rocambole em 4 fatias grossas (1 porção = 1 fatia de ≈ 6 cm).'], 600, 'Descanso')
    ];
  };

  const TILES = c => [
    { k: 'Rende', v: rolos(c) + (rolos(c) === 1 ? ' rocambole' : ' rocamboles'), s: c.serv + ' porções de ≈ ' + nf0.format(c.portion) + ' g' },
    { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.protP) + ' g de proteína · ' + nf0.format(c.naP) + ' mg de sódio' }
  ];
  const CHIPS = c => { const p = Math.round(c.portion / 5) * 5, r = Math.round(c.cooked / rolos(c) / 5) * 5; return [{ label: '1 fatia · ' + p + ' g', g: p }, { label: '2 fatias · ' + p * 2 + ' g', g: p * 2 }, { label: '1 rocambole · ' + r + ' g', g: r }]; };
  const NOTES_BASE = [
    'Medidas da receita original convertidas: copo americano = 190 ml, “um pouco de leite” = 50 ml, colher (sobremesa) de açúcar = 8 g, colher (café) de sal = 2,5 g, 1 tablete de fermento fresco = 15 g (ou 5 g de seco). Confirme se o “copo” do caderno é o americano.',
    'Óleo da massa reduzido de ½ copo (≈ 95 ml) para 50 ml, e o leite subiu 30 g para compensar. A massa fica um pouco menos amanteigada e continua macia.',
    'Como guardar: frio, embrulhado em filme ou em pote fechado, 3 dias na geladeira. Congela assado e fatiado por 2 meses; reaqueça no forno a 180 °C (cima e baixo) por 10 minutos.',
    'Recheio úmido encharca a massa: tomate sem sementes, verduras bem espremidas e recheio cozido sempre frio antes de enrolar.'
  ];

  function rocambole(sp) {
    return dishOf({
      id: sp.id, per: 400,
      meta: { cat: 'Brasileira', tipo: 'Rocambole salgado', ativo: 45, pas: 110, main: ['Farinha'].concat(sp.main || []), eq: 'Forno elétrico, rolo e batedeira (gancho) ou à mão' },
      title: sp.title, lede: sp.lede,
      amount: { label: 'Farinha da massa', min: 100, max: 1600, step: 100, def: 400, unit: 'g', ticks: ['100 g', '800 g', '1,6 kg'], presets: [{ label: '400 g · 3 rocamboles', amount: 400 }, { label: '800 g · 6 (congelar)', amount: 800 }] },
      options: OPTS(sp.options),
      servings: c => Math.max(1, Math.round(c.amount / PORC)),
      ing: MASSA().concat(sp.ing),
      climate, clim: c => { const r = clim(c); c.massaG = c.items.filter(x => x.it.tag === 'massa').reduce((a, x) => a + x.num, 0); return r; },
      tiles: TILES, chips: CHIPS,
      steps: STEPS(sp.rech, sp.montar),
      eatLabel: 'Rocambole consumido', of: 'rocambole assado', defaultEat: 150,
      notes: (sp.notes || []).concat(NOTES_BASE),
      verse: sp.verse
    });
  }
  const tg = x => Object.assign({ tag: 'recheio' }, x);

  /* 1. Presunto e muçarela (a receita do caderno, adaptada) */
  const CLASSICO = rocambole({
    id: 'classico', title: 'Presunto e muçarela', main: ['Presunto', 'Muçarela'],
    lede: 'A receita do caderno (p. 77, enviada por Elke Góes): massa de pão macia enrolada com presunto, muçarela e vinagrete de tomate e cebola. Adaptada: metade do presunto e meia muçarela a menos, mais tomate, para caber na meta de sódio. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    options: [{ id: 'frios', label: 'Frios', choices: [{ id: 'presunto', label: 'Presunto magro' }, { id: 'peru', label: 'Peito de peru' }], def: 'presunto' }],
    ing: [
      I('frios', 'Presunto magro, fatiado', 150, 'presunto', tg({ n: o => o.frios === 'peru' ? NUT.peitoperu : NUT.presunto, sub: c => (c.o.frios === 'peru' ? 'peito de peru (turkey breast)' : 'presunto (chicken ham ou ham, o de menos sódio)') + '; o original leva 300 g' })),
      I('mussarela', 'Muçarela fatiada', 150, 'mussarela', tg({ sub: 'o original leva 300 g' })),
      I('tomate', 'Tomate sem sementes, em cubinhos', 360, 'tomate', tg({ loss: 0.35, h: g => H.un(g, 120, 'tomate', 'tomates'), sub: '3 tomates médios; escorra bem' })),
      NV_CEB(150, tg({ loss: 0.3, sub: 'picada fino' })),
      I('vinagre', 'Vinagre', 15, 'vinagre', tg({ h: g => H.csopa(g) })),
      I('oregano', 'Orégano', 2, 'oregano', tg({ h: g => H.ccha(g, 1) })),
      I('pimenta', 'Pimenta-do-reino', 0.5, 'pimentareino', tg({ sub: 'a gosto' }))
    ],
    rech: c => S('recheio', 'Vinagrete do recheio', ['Enquanto a massa cresce: tomate (' + c.g('tomate') + '), cebola (' + c.g('cebola') + '), vinagre, orégano e pimenta numa peneira. Sem sal: o ' + (c.o.frios === 'peru' ? 'peito de peru' : 'presunto') + ' já salga.', 'Deixe escorrendo 15 minutos e aperte com uma colher antes de usar.'], 900, 'Escorrer'),
    montar: c => 'Em camadas: ' + (c.o.frios === 'peru' ? 'o peito de peru' : 'o presunto') + ', a muçarela e o vinagrete escorrido por cima.',
    notes: ['Original: 300 g de presunto e 300 g de muçarela dão ≈ 560 mg de sódio por porção. Com 150 g de cada, ≈ 340 mg.'],
    verse: 'Jo 6.35: Eu sou o pão da vida. A receita da família passa de mão em mão como o pão partido à mesa.'
  });

  /* 2. Frango com ricota (ou requeijão light) */
  const FRANGO = rocambole({
    id: 'frango', title: 'Frango com ricota', main: ['Frango'],
    lede: 'Frango desfiado refogado com tomate e cheiro-verde, com creme de ricota caseira (ou requeijão light). A variação com mais proteína. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    options: [{ id: 'creme', label: 'Creme', choices: [{ id: 'ricota', label: 'Ricota caseira' }, { id: 'requeijao', label: 'Requeijão light' }], def: 'ricota' }, { id: 'milho', label: 'Milho', choices: [{ id: 'sim', label: 'Com milho' }, { id: 'nao', label: 'Sem' }], def: 'sim' }],
    ing: [
      I('frango', 'Peito de frango', 600, 'frango', tg({ loss: 0.25, sub: 'cozido e desfiado' })),
      I('creme', 'Ricota caseira', 250, 'ricota', tg({ n: o => o.creme === 'requeijao' ? NUT.requeijaolight : NUT.ricota, sub: c => c.o.creme === 'requeijao' ? 'requeijão light no lugar da ricota' : 'amassada com 2 colheres de leite' })),
      NV_CEB(150, tg()), NV_ALHO(10, tg()),
      I('tomate', 'Tomate sem sementes', 200, 'tomate', tg({ loss: 0.4 })),
      I('milho', 'Milho verde escorrido', 100, 'milho', tg({ when: o => o.milho !== 'nao' })),
      I('cheiro', 'Cheiro-verde', 25, 'salsinha', tg()),
      NV_OLEO(9, tg({ id: 'oleor', name: 'Óleo do refogado', sub: '' })),
      NV_SAL(3, tg({ id: 'salr', name: 'Sal do recheio', key: false }))
    ],
    rech: c => S('recheio', 'Recheio de frango', ['Frango (' + c.g('frango') + ') cozido na pressão com água e metade do sal por <b>10 minutos</b> depois do apito; desfie.', 'Refogue no óleo (' + c.g('oleor') + ') a cebola e o alho, junte o tomate e o frango e cozinhe até secar (5 minutos). Resto do sal' + (c.q.milho ? ', o milho' : '') + ' e o cheiro-verde.', 'Espalhe numa travessa para esfriar. Recheio quente estraga a massa.'], 600, 'Pressão'),
    montar: c => 'Primeiro uma camada fina ' + (c.o.creme === 'requeijao' ? 'do requeijão' : 'da ricota') + ', depois o frango.',
    notes: ['Dá para fazer o frango no dia anterior e guardar na geladeira.'],
    verse: 'Sl 104.15: o pão que fortalece o coração do homem. Comer bem também é cuidar do corpo que Deus deu.'
  });

  /* 3. Carne moída */
  const CARNE = rocambole({
    id: 'carne', title: 'Carne moída', main: ['Carne moída'],
    lede: 'Carne moída magra refogada com tomate, pimentão e cheiro-verde, com um pouco de muçarela. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    options: [{ id: 'queijo', label: 'Queijo', choices: [{ id: 'sim', label: 'Com muçarela' }, { id: 'nao', label: 'Sem' }], def: 'sim' }],
    ing: [
      I('carne', 'Carne moída magra (patinho ou búfalo)', 500, 'carnemoida', tg({ loss: 0.3 })),
      NV_CEB(150, tg()), NV_ALHO(10, tg()),
      I('tomate', 'Tomate sem sementes', 200, 'tomate', tg({ loss: 0.4 })), I('pimentao', 'Pimentão', 100, 'pimentao', tg({ loss: 0.3 })),
      I('cheiro', 'Cheiro-verde', 25, 'salsinha', tg()),
      I('mussarela', 'Muçarela ralada', 100, 'mussarela', tg({ when: o => o.queijo !== 'nao' })),
      NV_OLEO(9, tg({ id: 'oleor', name: 'Óleo do refogado', sub: '' })),
      NV_SAL(3, tg({ id: 'salr', name: 'Sal do recheio', key: false }))
    ],
    rech: c => S('recheio', 'Recheio de carne', ['Panela bem quente com o óleo (' + c.g('oleor') + '): carne (' + c.g('carne') + ') sem mexer por 3 minutos, depois solte até perder o rosa.', 'Cebola, alho, pimentão e tomate até secar todo o caldo (8 a 10 minutos). Sal (' + c.g('salr') + ') e cheiro-verde.', 'Esfrie bem antes de rechear.'], 600, 'Refogar'),
    montar: 'A carne fria por cima e a muçarela espalhada.',
    notes: ['Recheio seco é o segredo: carne com caldo racha o rocambole no forno.'],
    verse: 'Ec 9.7: vai, come com alegria o teu pão. A comida simples da semana também é dom de Deus.'
  });

  /* 4. Atum com ricota */
  const ATUM = rocambole({
    id: 'atum', title: 'Atum com ricota', main: ['Atum'],
    lede: 'Atum em água com ricota caseira, tomate, cebola, salsinha e limão. Rápido, sem fogão para o recheio. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    ing: [
      I('atum', 'Atum em água, escorrido', 260, 'atumagua', tg({ sub: '2 latas de 185 g (≈ 130 g escorrido cada); prefira “low sodium”' })),
      I('ricota', 'Ricota caseira', 200, 'ricota', tg()),
      I('tomate', 'Tomate sem sementes', 200, 'tomate', tg({ loss: 0.4 })), NV_CEB(100, tg({ loss: 0.3 })),
      I('salsinha', 'Salsinha', 20, 'salsinha', tg()), I('limao', 'Suco de limão', 15, 'limao', tg()),
      I('azeitona', 'Azeitona picada', 30, 'azeitona', tg({ sub: 'opcional; tire se quiser menos sódio' }))
    ],
    rech: c => S('recheio', 'Recheio de atum', ['Atum (' + c.g('atum') + ') bem escorrido, amassado com a ricota (' + c.g('ricota') + '), o limão e a pimenta.', 'Junte o tomate, a cebola, a salsinha e a azeitona. Sem sal: o atum já tem.']),
    montar: 'O creme de atum em camada uniforme.',
    notes: ['Atum na Malásia: “tuna chunks in water”. Evite o em óleo e o “in brine” se tiver opção.'],
    verse: 'Jo 21.9-13: Jesus preparou peixe e pão na praia e serviu os discípulos. Servir a mesa é serviço de Cristo.'
  });

  /* 5. Espinafre com ricota */
  const ESPINAFRE = rocambole({
    id: 'espinafre', title: 'Espinafre com ricota', main: ['Espinafre', 'Ricota'],
    lede: 'Espinafre refogado no alho com ricota caseira, um pouco de muçarela e noz-moscada. Vegetariano. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    options: [{ id: 'queijo', label: 'Queijo branco', choices: [{ id: 'ricota', label: 'Ricota caseira' }, { id: 'paneer', label: 'Paneer esfarelado' }], def: 'ricota' }],
    ing: [
      I('espinafre', 'Espinafre fresco (bayam/palak)', 500, 'palak', tg({ loss: 0.6, sub: 'com talos finos; murcho e espremido fica ≈ 200 g' })),
      I('queijo', 'Ricota caseira', 300, 'ricota', tg({ n: o => o.queijo === 'paneer' ? NUT.paneer : NUT.ricota, sub: c => c.o.queijo === 'paneer' ? 'paneer esfarelado no lugar da ricota' : 'bem escorrida' })),
      I('mussarela', 'Muçarela ralada', 80, 'mussarela', tg()),
      NV_ALHO(15, tg()), I('noz', 'Noz-moscada', 0.5, 'noz', tg({ sub: 'uma pitada' })),
      NV_AZ(9, tg({ id: 'azeiter', name: 'Azeite do refogado', sub: '' })),
      NV_SAL(2, tg({ id: 'salr', name: 'Sal do recheio', key: false }))
    ],
    rech: c => S('recheio', 'Recheio de espinafre', ['Azeite (' + c.g('azeiter') + ') e alho por 1 minuto, espinafre (' + c.g('espinafre') + ') até murchar (3 minutos).', 'Esfrie e esprema com as mãos até não sair mais água. Pique.', 'Misture com o ' + (c.o.queijo === 'paneer' ? 'paneer' : 'ricota') + ', a noz-moscada e o sal. A muçarela vai por cima na montagem.'], 180, 'Murchar'),
    montar: 'O creme de espinafre e a muçarela por cima.',
    notes: ['Espinafre que não for bem espremido solta água no forno e deixa a massa crua por dentro.'],
    verse: 'Gn 1.29: eis que vos tenho dado todas as ervas que dão semente. A horta também é provisão do Criador.'
  });

  /* 6. Calabresa com frango (de vez em quando) */
  const CALABRESA = rocambole({
    id: 'calabresa', title: 'Calabresa com frango', main: ['Calabresa', 'Frango'],
    lede: 'Calabresa acebolada esticada com peito de frango moído, para render o sabor com metade do sódio e da gordura. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    ing: [
      I('calabresa', 'Linguiça calabresa defumada', 150, 'calabresa', tg({ sub: 'em meias-luas finas, sem a pele' })),
      I('frango', 'Peito de frango moído', 300, 'frango', tg({ loss: 0.25 })),
      NV_CEB(200, tg({ sub: 'em rodelas finas' })), I('pimentao', 'Pimentão', 100, 'pimentao', tg({ loss: 0.3 })),
      I('mussarela', 'Muçarela ralada', 100, 'mussarela', tg()),
      I('oregano', 'Orégano', 2, 'oregano', tg({ h: g => H.ccha(g, 1) }))
    ],
    rech: c => S('recheio', 'Recheio de calabresa', ['Calabresa (' + c.g('calabresa') + ') na frigideira sem óleo até soltar a gordura (3 minutos). Tire o excesso de gordura com papel.', 'Frango moído (' + c.g('frango') + ') até ficar branco, depois cebola e pimentão por 5 minutos. Sem sal. Orégano no fim e esfrie.'], 480, 'Refogar'),
    montar: 'O refogado frio e a muçarela por cima.',
    notes: ['De vez em quando: calabresa é embutido, com muito sódio e gordura saturada. Aqui ela é tempero, não o recheio todo.'],
    verse: '1Co 10.31: quer comais, quer bebais, fazei tudo para a glória de Deus. Até no prato da festa cabe moderação.'
  });

  const MXV = (main, lev) => ({ main: 'farinha', free: [], lev: Object.assign({ oleo: [0.7, 1] }, lev) });
  MX.nvrocambole = {
    classico: { main: 'farinha', macro: false },
    frango: MXV('frango', { frango: [0.7, 1.6], creme: [0.5, 1.5] }),
    carne: MXV('carne', { carne: [0.7, 1.6], mussarela: [0, 1] }),
    atum: MXV('atum', { atum: [0.7, 1.6], ricota: [0.5, 1.5] }),
    espinafre: MXV('espinafre', { queijo: [0.6, 1.5], mussarela: [0, 1] }),
    calabresa: { main: 'farinha', macro: false }
  };
  const LIST = [
    [CLASSICO, 'Presunto, muçarela e vinagrete (o do caderno).', { r: 'nnap', p: 'CP', freq: { n: 2, per: 'mes' } }, 'O do caderno'],
    [FRANGO, 'Frango desfiado com ricota ou requeijão light.', { r: 'nppp', p: 'CP' }, 'Mais proteína'],
    [CARNE, 'Carne moída magra refogada, com muçarela.', { r: 'nppp', p: 'CP' }, 'Bem brasileiro'],
    [ATUM, 'Atum com ricota, tomate e limão.', { r: 'napp', p: 'CP' }, 'Recheio sem fogão'],
    [ESPINAFRE, 'Espinafre com ricota e noz-moscada.', { r: 'napp', p: 'CP' }, 'Vegetariano'],
    [CALABRESA, 'Calabresa com frango moído e cebola.', { r: 'nnap', p: 'CP', freq: { n: 1, per: 'mes' } }, 'De vez em quando']
  ];
  const plan = {}; LIST.forEach(x => { plan[x[0].id] = x[2]; });
  if (window.CATS_DEF) CATS_DEF.rocambole = ['Grãos e farinhas', 'Frango', 'Carne', 'Brasileira', 'Caseira', 'Almoço', 'Janta', 'Lanche', 'Prato principal', 'Pães e massas', 'Forno', 'Fermentado'];
  splitFamily({ id: 'nvrocambole', family: 'Rocambole salgado', meta: { cat: 'Brasileira', tipo: 'Rocambole salgado', ativo: 45, pas: 110, main: ['Farinha'], eq: 'Forno elétrico' },
    lede: 'Massa de pão macia, com leite e ovo, enrolada com recheio e assada. A mesma massa para todos os recheios. Base: 400 g de farinha para 3 rocamboles, 12 porções.',
    variants: LIST.map(x => ({ id: x[0].id, label: x[0].title, short: x[3], desc: x[1], r: x[0] })) },
  [{ id: 'rocambole', family: 'Rocambole salgado', v: LIST.map(x => x[0].id), base: ['Massa de pão com leite, ovo e fermento', 'Recheio frio, enrolado', 'Gema por cima'],
    menuDesc: 'Massa de pão enrolada com recheio: presunto e muçarela, frango, carne, atum, espinafre ou calabresa.',
    vlede: 'Mesma massa, muda o recheio. O dia salvo no calendário leva o nome do recheio.',
    meta: { plan } }]);
})();
