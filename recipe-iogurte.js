/* ===== RECEITA: iogurte — Iogurte (família): natural, grego e drenado firme =====
   v02 · 2026-12-07 · padrão do cartão v06: textura vira variação (natural, grego, drenado 48 a 72 h); a incubação sai do quadro do clima
   (sala, lado de fora, caixa térmica, garrafa térmica ou forno com lâmpada), com tempo estimado e alertas pela temperatura.
   v01 (29/11/2026). Feito no padrão v02, com o bloco meta do app.
   Lições da primeira tentativa (5 e 6/11/2026, Malásia, 27 a 28 °C): o banho de 43 °C caiu para 36 °C em 3 horas,
   o leite ficou 8 horas sem engrossar e, reaquecido no dia seguinte, coalhou e virou paneer. O cartão foi desenhado em torno disso. */
(function () {
  const MILK_DENS = 1.03;     /* g por ml */
  const STARTER_L = 30;       /* g de fermento por litro de leite */
  const POWDER_L = 25;        /* g de leite em pó desnatado por litro, quando usado */
  const POT_G = 130;          /* pote de Lactel Smooth Natural */
  const HEAT_LOSS = 0.03;     /* água evaporada nos 10 min a 85-90 °C (hipótese) */
  const LACTOSE_USED = 0.25;  /* parte da lactose que as bactérias consomem (hipótese) */
  const WHEY_PLAIN = 0.50;    /* soro retirado no grego, sem leite em pó (hipótese) */
  const WHEY_POWDER = 0.45;   /* soro retirado no grego, com leite em pó (hipótese) */
  const WHEY_LAB = 0.62, WHEY_LAB_PW = 0.58;   /* soro retirado no drenado firme de 48 a 72 h (hipótese) */
  /* temperatura de incubação de cada local (°C). Caixa e garrafa: com água quente reposta; forno: lâmpada acesa (meça). */
  const INC_T = { termica: () => 43, garrafa: () => 42, forno: e => Math.min(e.room + 12, 46), sala: e => e.room, fora: e => e.out };
  const INC_LABEL = { termica: 'Banho quente (caixa térmica)', garrafa: 'Garrafa ou panela térmica', forno: 'Forno com a lâmpada', sala: 'Na sala, enrolado em toalhas', fora: 'Do lado de fora, enrolado' };

  /* Composição por 100 g de ingrediente.
     Leite: rótulo do Farm Fresh integral (por 100 ml, dividido por 1,03); o que o rótulo não traz vem do leite integral da USDA.
     Lactel: rótulo do pote (açúcar adicionado = açúcares totais menos lactose); o que o rótulo não traz, iogurte natural da USDA.
     Leite em pó desnatado e soro ácido: USDA. */
  const per100ml = (o) => { const r = {}; Object.keys(o).forEach(k => { r[k] = o[k] / MILK_DENS; }); return r; };
  const MILK_N = Object.assign(per100ml({ kcal: 65, prot: 3.4, fat: 3.8, sat: 2.8, mono: 0.9, poly: 0.1, carb: 4.3, sugar: 4.3, ca: 122, na: 34.5 }),
    { trans: 0.07, chol: 10, fiber: 0, fe: 0.03, mg: 10, p: 84, k: 132, zn: 0.37, b1: 0.046, b2: 0.169, b3: 0.09, b6: 0.036, fol: 5 });
  const LACTEL_N = { kcal: 71, fat: 1.5, sat: 1.0, mono: 0.4, poly: 0.05, chol: 6, prot: 2.8, carb: 11.2, sugar: 9.3, addsugar: 5.9, na: 34, ca: 98,
    fiber: 0, fe: 0.05, mg: 11, p: 95, k: 141, zn: 0.52, b1: 0.03, b2: 0.14, b3: 0.08, b6: 0.03, fol: 7 };
  const POWDER_N = { kcal: 362, prot: 36.2, carb: 52, sugar: 52, fat: 0.77, sat: 0.5, mono: 0.2, poly: 0.03, trans: 0, chol: 20, fiber: 0,
    na: 535, ca: 1257, fe: 0.32, mg: 110, p: 968, k: 1794, zn: 4.08, b1: 0.415, b2: 1.55, b3: 0.95, b6: 0.36, fol: 50 };
  const WHEY_N = { kcal: 18, prot: 0.76, carb: 3.4, sugar: 3.4, fat: 0.09, sat: 0.06, mono: 0.02, poly: 0, chol: 1, fiber: 0,
    na: 36, ca: 103, fe: 0.02, mg: 9, p: 78, k: 140, zn: 0.43, b1: 0.04, b2: 0.14, b3: 0.08, b6: 0.04, fol: 1 };

  /* Tira parte da lactose (fermentação). A energia cai junto com o carboidrato consumido. */
  function fermented(n) {
    const lost = (n.sugar || 0) * LACTOSE_USED;
    return Object.assign({}, n, { carb: (n.carb || 0) - lost, sugar: (n.sugar || 0) - lost, kcal: (n.kcal || 0) - lost * 4 });
  }

  function calc(st) {
    const o = st.opts, ml = st.amount, L = ml / 1000;
    const milkG = ml * MILK_DENS;
    const powder = o.pw === 'yes' ? Math.round(POWDER_L * L) : 0;
    const starter = Math.round(STARTER_L * L);
    const pots = o.starter === 'lactel' ? Math.ceil(starter / POT_G) : 0;
    const spare = pots ? pots * POT_G - starter : 0;
    const raw = milkG + powder + starter;
    const plain = (milkG + powder) * (1 - HEAT_LOSS) + starter;
    const lab = o.style === 'labneh';
    const wheyFrac = lab ? (o.pw === 'yes' ? WHEY_LAB_PW : WHEY_LAB) : o.pw === 'yes' ? WHEY_POWDER : WHEY_PLAIN;
    const whey = o.style === 'greek' || lab ? plain * wheyFrac : 0;
    const final = plain - whey;
    /* incubação pelo quadro do clima */
    const env = st.env || { room: 28, out: 31, place: 'auto' };
    const ids = ['termica', 'garrafa', 'forno', 'sala', 'fora'];
    const auto = env.room >= 40 && env.room <= 45 ? 'sala' : env.out >= 40 && env.out <= 45 ? 'fora' : 'termica';
    const place = env.place === 'auto' || !INC_T[env.place] ? auto : env.place;
    const T = INC_T[place](env);
    const k = Math.min(6, Math.max(0.8, fermFactor(Math.min(T, 43), 43, 7)));
    const hrs = [Math.round(6 * k), Math.round(10 * k)];
    const refill = env.room >= 28 ? 3 : env.room >= 24 ? 2.5 : 2;
    return { ml, L, milkG, powder, starter, pots, spare, raw, plain, whey, final, greek: o.style === 'greek' || lab, lab,
      pw: o.pw === 'yes', lactel: o.starter === 'lactel', oven: place === 'forno', env, ids, auto, place, T, hrs, refill };
  }

  function rows(c) {
    const r = [];
    r.push({ name: 'Leite integral (doodh)', sub: 'Farm Fresh, de caixinha nova', vs: nf0.format(c.ml) + ' ml', h: '≈ ' + nf0.format(c.milkG) + ' g' });
    if (c.pw) r.push({ name: 'Leite em pó desnatado', sub: 'deixa o iogurte mais firme', vs: nf0.format(c.powder) + ' g', h: '≈ ' + spoon(c.powder / 8, 'colher de sopa', 'colheres de sopa') });
    r.push({ name: c.lactel ? 'Iogurte natural Lactel Smooth (dahi)' : 'Seu iogurte caseiro (dahi)', sub: c.lactel ? 'culturas vivas; dentro da validade' : 'da leva anterior, com até 7 dias',
      vs: nf0.format(c.starter) + ' g', h: '≈ ' + spoon(c.starter / 15, 'colher de sopa', 'colheres de sopa') });
    return r;
  }

  function verdict(c) {
    if (!c.lactel) return { cls: 'good', pill: 'Fermento da casa', title: 'Use ' + nf0.format(c.starter) + ' g do seu iogurte',
      desc: 'Funciona bem por 4 a 6 levas. Quando começar a sair mais mole ou mais azedo, volte para um pote novo de Lactel.' };
    if (c.pots === 1) return { cls: 'good', pill: 'Tranquilo', title: '1 pote de ' + POT_G + ' g basta',
      desc: 'Use ' + nf0.format(c.starter) + ' g e coma o resto (' + nf0.format(c.spare) + ' g). Não coloque o pote inteiro em pouco leite: fermento demais deixa o iogurte mole, granuloso e soltando soro.' };
    return { cls: 'warn', pill: 'Atenção', title: 'Precisa de ' + c.pots + ' potes de ' + POT_G + ' g',
      desc: 'São ' + nf0.format(c.starter) + ' g de fermento. Sobram ' + nf0.format(c.spare) + ' g para comer.' };
  }

  function steps(c) {
    const s = [];
    s.push({ id: 'prep', title: 'Separar o fermento e o termômetro', body: '<ul>' +
      (c.lactel
        ? '<li>Use um pote de Lactel <b>comprado há poucos dias</b> e longe da validade. Pote velho ou que ficou fora da geladeira tem poucas bactérias vivas.</li>'
        : '<li>Use iogurte da leva anterior com <b>até 7 dias</b>, guardado na geladeira desde que firmou.</li>') +
      '<li>Separe <b>' + nf0.format(c.starter) + ' g</b> numa tigelinha e deixe fora da geladeira enquanto o leite aquece.</li>' +
      '<li>Tenha o <b>termômetro</b> à mão. Nesta receita ele não é opcional: foi a temperatura que derrubou a primeira tentativa.</li>' +
      '</ul>' });
    s.push({ id: 'aquece', title: 'Aquecer o leite a 85–90 °C', body: '<ul>' +
      (c.pw ? '<li>Ainda frio, bata <b>' + nf0.format(c.powder) + ' g</b> de leite em pó no leite até dissolver, sem grumos.</li>' : '') +
      '<li>Aqueça <b>' + nf0.format(c.ml) + ' ml</b> de leite. <b>Antiaderente:</b> fogo médio. <b>Inox ou alumínio:</b> fogo médio-baixo, porque o fundo queima o leite. Mexa sempre, raspando o fundo.</li>' +
      '<li>Quando o termômetro marcar <b>85 °C</b> (fumegando, com bolhinhas na borda), baixe para fogo <b>baixo</b> e mantenha entre 85 e 90 °C por <b>10 minutos</b>, mexendo. Não deixe ferver.</li>' +
      '</ul><p class="tip">Por quê: o calor desdobra as proteínas do soro, que depois prendem água. É isso que dá corpo ao iogurte.</p>',
      timers: [{ id: 'aquece', label: 'Manter entre 85 e 90 °C', secs: 600 }] });
    s.push({ id: 'esfria', title: 'Esfriar até 43–45 °C', body: '<ul>' +
      '<li>Ponha a panela dentro da pia com água fria (sem deixar entrar no leite) e mexa de vez em quando.</li>' +
      '<li>Meça <b>dentro do leite</b>, no meio da panela, não na água de fora.</li>' +
      '<li>Pare entre <b>43 e 45 °C</b>. Acima de <b>50 °C</b> as bactérias morrem; abaixo de 40 °C demoram a pegar.</li>' +
      '</ul><p class="tip">Sem pia: com a panela na bancada leva de 40 a 60 minutos. Confira aos 15 minutos de banho.</p>',
      timers: [{ id: 'esfria', label: 'Banho frio (conferir)', secs: 900 }] });
    s.push({ id: 'inocula', title: 'Juntar o fermento', body: '<ul>' +
      '<li>Na tigelinha, misture os <b>' + nf0.format(c.starter) + ' g</b> de iogurte com uma concha do leite morno até ficar liso.</li>' +
      '<li>Despeje na panela e mexa devagar, 10 a 15 voltas. Tampe.</li>' +
      '<li>Não aumente o fermento: mais iogurte não acelera e deixa o resultado mole e ácido.</li>' +
      '</ul>' });
    const placeBody = {
      garrafa: '<ul><li>Escalde a garrafa ou panela térmica com água fervendo por 5 minutos e esvazie.</li><li>Despeje o leite já com o fermento, feche e não abra antes de 6 horas.</li><li>Abriu e está a menos de 38 °C? Passe para o banho quente.</li></ul>',
      sala: '<ul><li>Panela tampada, enrolada em 2 ou 3 toalhas grossas, num canto sem vento e sem ar-condicionado.</li><li>Só funciona com a sala a <b>38 °C ou mais</b>. Abaixo disso o leite esfria e o fermento quase para.</li></ul>',
      fora: '<ul><li>Panela tampada, enrolada em toalhas, na sombra e longe de formigas. Sol direto passa de 50 °C e mata o fermento.</li><li>Só funciona com o lado de fora a <b>38 °C ou mais</b>, dia e noite.</li></ul>'
    };
    s.push({ id: 'incuba', title: 'Incubar: ' + INC_LABEL[c.place].toLowerCase() + ' (' + nf0.format(c.T) + ' °C)', body: placeBody[c.place] ? placeBody[c.place] + '<p class="tip">Tempo estimado a ' + nf0.format(c.T) + ' °C: <b>' + c.hrs[0] + ' a ' + c.hrs[1] + ' horas</b>.</p>' : ((c.oven
      ? '<ul><li>Antes de pôr a panela, ligue <b>só a lâmpada</b> do forno por 30 minutos e meça o ar lá dentro: precisa ficar entre <b>38 e 43 °C</b>.</li>' +
        '<li>Se passar de 45 °C, deixe a porta entreaberta com uma colher de pau. Se não chegar a 38 °C, troque para o banho quente.</li>' +
        '<li>Panela tampada, enrolada numa toalha, sobre a grade. Meça a cada 3 horas.</li></ul>'
      : '<ul><li>Panela tampada dentro de uma bacia ou caixa térmica com água a <b>45 °C</b> até a altura do leite.</li>' +
        '<li>Cubra tudo com toalha grossa e, se der, ponha dentro do forno desligado e fechado, longe do ventilador.</li>' +
        '<li>A cada <b>' + nf1.format(c.refill).replace(',0', '') + ' horas</b> (sala a ' + nf0.format(c.env.room) + ' °C): tire cerca de um terço da água e complete com água quente pela borda da bacia, nunca sobre a panela, até voltar a <b>43–45 °C</b>. Nunca acima de 48 °C.</li></ul>') +
      '<p class="tip">Com a cozinha a 27–28 °C, o banho de 43 °C caiu para 36 °C em 3 horas na primeira tentativa. Por isso a reposição de água é obrigatória, não opcional. Não mexa nem sacuda a panela.</p>'),
      timers: c.place === 'termica' || c.oven ? [{ id: 'repoe', label: c.oven ? 'Conferir a temperatura' : 'Repor água quente', secs: Math.round(c.refill * 3600) }] : [] });
    s.push({ id: 'teste', title: 'Conferir às ' + c.hrs[0] + ' horas', body: '<ul>' +
      '<li>Incline a panela de leve. <b>Pronto:</b> sai em bloco e desgruda da borda, com um pouco de soro claro em cima.</li>' +
      '<li><b>Ainda mole, mas engrossando:</b> mantenha o calor e dê mais 2 horas. Total estimado aqui: ' + c.hrs[0] + ' a ' + c.hrs[1] + ' horas.</li>' +
      '<li><b>Igual a leite depois de 8 horas</b> (gosto e textura): o fermento não pegou. Não insista e não reaqueça para recomeçar. Veja as observações.</li>' +
      '</ul>', timers: [{ id: 'teste', label: 'Até a primeira conferência', secs: c.hrs[0] * 3600 }] });
    s.push({ id: 'gela', title: c.greek ? 'Gelar e coar' : 'Gelar antes de mexer', body: '<ul>' +
      '<li>Leve à geladeira <b>sem mexer</b> por no mínimo <b>4 horas</b>. Gelado, ele firma mais.</li>' +
      (c.greek
        ? '<li>Depois, despeje num pano limpo ou filtro de café de papel sobre uma peneira, com uma tigela embaixo, e deixe <b>na geladeira</b> por ' + (c.lab ? '<b>48 a 72 horas</b>, trocando a tigela do soro a cada 24 horas. Fica firme como cream cheese' : '4 a 8 horas') + '. Nunca coe fora da geladeira' + (c.env.room > 25 ? ' com a sala a ' + nf0.format(c.env.room) + ' °C' : '') + '.</li>' +
          '<li>Sai cerca de <b>' + nf0.format(c.whey) + ' g</b> de soro. Guarde: serve no lugar da água em massas, chapati e curries.</li>'
        : '<li>Só então mexa, se quiser mais cremoso.</li>') +
      '<li>Dura <b>até 7 dias</b> na geladeira (abaixo de 5 °C).</li>' +
      '</ul>', timers: c.lab ? [{ id: 'gela', label: 'Geladeira antes de coar', secs: 14400 }, { id: 'coar', label: 'Coar na geladeira (mínimo)', secs: 172800 }] : [{ id: 'gela', label: 'Geladeira antes de mexer', secs: 14400 }] });
    s.push({ id: 'guarda', title: 'Guardar o fermento da próxima leva', body: '<ul>' +
      '<li>Antes de comer, separe <b>' + nf0.format(c.starter) + ' g</b> num potinho limpo e tampado.</li>' +
      '<li>Use em até 7 dias. Com fermento caseiro dá para fazer de 4 a 6 levas antes de voltar ao Lactel.</li>' +
      '</ul>' });
    return s;
  }

  function mixOf(c, no, o) {
    const comps = [
      { g: c.milkG, moist: 88, n: fermented(MILK_N) },
      { g: c.powder, moist: 3, n: fermented(POWDER_N) },
      { g: c.starter, moist: 85, n: o.starter === 'lactel' ? LACTEL_N : fermented(MILK_N) },
      { g: -(c.milkG + c.powder) * HEAT_LOSS, moist: 100 }
    ];
    if (c.whey) comps.push({ g: -c.whey, moist: 93, n: WHEY_N });
    return { comps, cookedG: c.final };
  }

  RECIPES.push({
    id: 'iogurte',
    meta: { cat: 'Indiano', tipo: 'Laticínios', ativo: 35, pas: 600, main: ['Leite integral'], eq: 'Panela e termômetro', minOpts: { pw: 'no' } },
    family: 'Iogurte',
    title: 'Iogurte',
    variantsTitle: 'Qual iogurte hoje?',
    variantsLede: 'Todos partem de leite aquecido a 85–90 °C e fermento a 43–45 °C. A variação muda só o quanto se coa depois.',
    variants: [
      { id: 'natural', label: 'Natural', short: 'firme, de colher', desc: 'O iogurte como sai da panela, sem coar.', opts: { style: 'natural' } },
      { id: 'grego', label: 'Grego', short: 'coado 4 a 8 h', desc: 'Coado na geladeira até perder cerca de metade do peso em soro: cremoso e com o dobro de proteína.', opts: { style: 'greek' } },
      { id: 'drenado', label: 'Drenado firme', short: 'coado 48 a 72 h', desc: 'Coado por 2 a 3 dias, firme como cream cheese (labneh). Usado no lugar do cream cheese no salmon bake.', opts: { style: 'labneh' } }
    ],
    menuDesc: 'De 500 ml a 4 L de leite, natural ou grego, para cozinha quente e úmida.',
    lede: 'Iogurte firme feito em casa com leite integral e um pouco de iogurte natural como fermento. Base: 30 g de fermento por litro, leite a 85–90 °C por 10 minutos e incubação a 43–45 °C, com reposição de calor para o clima da Malásia.',
    amount: {
      label: 'Quantidade de leite',
      min: 500, max: 4000, step: 250, def: 1000, unit: 'ml',
      ticks: ['500 ml', '1 L', '2 L', '3 L', '4 L'],
      presets: [{ label: '1 L · 1 caixinha', amount: 1000 }, { label: '2 L', amount: 2000 }, { label: '4 L · 1 pote de Lactel', amount: 4000 }]
    },
    options: [
      { id: 'pw', label: 'Leite em pó', choices: [{ id: 'no', label: 'Sem' }, { id: 'yes', label: 'Com (mais firme)' }], def: 'no' },
      { id: 'style', v: ['-'], label: 'Textura', choices: [{ id: 'natural', label: 'Natural' }, { id: 'greek', label: 'Grego (coado)' }, { id: 'labneh', label: 'Drenado firme' }], def: 'natural' },
      { id: 'starter', label: 'Fermento', choices: [{ id: 'lactel', label: 'Pote Lactel' }, { id: 'home', label: 'Seu iogurte' }], def: 'lactel' }
    ],
    climate: { title: 'Antes de começar: temperatura', lede: 'Meça a sala e o lado de fora. O iogurte precisa de 40 a 45 °C por 6 a 10 horas; o cartão escolhe onde incubar, estima o tempo e avisa quando o lugar não serve.',
      placeLabel: 'Onde vai incubar', places: ['termica', 'garrafa', 'forno', 'sala', 'fora'], labels: INC_LABEL, temp: (e, id) => INC_T[id](e) },
    compute(st) {
      const c = calc(st);
      c.opts = st.opts;
      c.rows = rows(c);
      c.totalRow = { name: c.greek ? 'Iogurte grego pronto, estimado' : 'Iogurte pronto, estimado', v: c.final, p: c.final };
      c.lots = 1;
      c.tableNote = 'Fermento: ' + STARTER_L + ' g por litro de leite' + (c.pw ? '; leite em pó: ' + POWDER_L + ' g por litro.' : '.');
      const n = mixNutri(mixOf(c, st.nopts, st.opts).comps, c.final), f = 2;
      c.tiles = [
        { k: 'Rende, estimado', v: nf0.format(c.final) + ' g', s: c.greek ? 'depois de tirar ≈ ' + nf0.format(c.whey) + ' g de soro' : 'cerca de ' + Math.max(1, Math.floor(c.final / 200)) + ' porções de 200 g' },
        { k: 'Porção de 200 g', v: nf0.format(n.prot * f) + ' g de proteína', s: nf0.format(n.kcal * f) + ' kcal · ' + nf0.format(n.na * f) + ' mg de sódio' }
      ];
      c.verdict = verdict(c);
      {
        const out = [], tips = [], T = c.T;
        if (T > 46) out.push({ cls: 'crit', pill: 'Quente demais', title: nf0.format(T) + ' °C mata o fermento', desc: 'Acima de 46 °C as bactérias do iogurte morrem. Deixe a porta do forno entreaberta ou escolha o banho quente.' });
        else if (T >= 40) out.push({ cls: 'good', pill: 'Ideal', title: 'Incubar a ' + nf0.format(T) + ' °C', desc: 'Faixa certa (40 a 45 °C). Tempo estimado: ' + c.hrs[0] + ' a ' + c.hrs[1] + ' horas.' });
        else if (T >= 37) out.push({ cls: 'warn', pill: 'Morno', title: 'Incubar a ' + nf0.format(T) + ' °C', desc: 'Funciona, mas demora: ' + c.hrs[0] + ' a ' + c.hrs[1] + ' horas, e sai mais azedo. Prefira o banho quente.' });
        else out.push({ cls: 'crit', pill: 'Frio demais', title: nf0.format(T) + ' °C não faz iogurte', desc: 'Abaixo de 37 °C o fermento quase para, e o leite fica horas em temperatura de risco. Foi isso que derrubou a primeira tentativa. Escolha o banho quente ou a garrafa térmica.' });
        const e = c.env;
        tips.push('Sala a ' + nf0.format(e.room) + ' °C e lado de fora a ' + nf0.format(e.out) + ' °C: ' + (Math.max(e.room, e.out) >= 40 ? 'dá para incubar sem fonte de calor, bem enrolado.' : 'nenhum dos dois chega aos 40 °C, então o iogurte precisa de uma fonte de calor (banho quente, garrafa térmica ou forno com a lâmpada).'));
        if (c.place === 'termica') tips.push('Banho quente: reponha a água a cada <b>' + nf1.format(c.refill).replace(',0', '') + ' horas</b>. Quanto mais fria a sala, mais rápido o banho perde calor.');
        if (c.place === 'forno') tips.push('Forno com a lâmpada: estimativa de ' + nf0.format(T) + ' °C (sala + 12 °C). Meça o ar lá dentro antes de pôr a panela: o certo é 38 a 43 °C.');
        tips.push('Para esfriar o leite de 90 °C a 43–45 °C: banho de água ' + (e.room >= 27 ? 'com gelo (a água da torneira está morna)' : 'fria da torneira') + ', mexendo. Meça dentro do leite.');
        if (c.greek && e.room > 25) tips.push('Coar sempre na geladeira: com a sala a ' + nf0.format(e.room) + ' °C, o iogurte azeda e estraga fora dela.');
        c.climate = out; c.climateTips = tips; c.placeAuto = c.auto;
      }
      c.steps = steps(c);
      return c;
    },
    notes: [
      'Primeira tentativa (novembro de 2026): o banho caiu para 36 °C em 3 horas e o leite ficou igual depois de 8 horas, sinal de que o fermento não pegou (provavelmente foi colocado acima de 50 °C). No dia seguinte, ao reaquecer, coalhou a 60 °C e virou paneer. Lição: termômetro dentro do leite antes do fermento e banho reposto a cada 2 a 3 horas.',
      'Se depois de 8 horas estiver igual a leite: com gosto normal, guarde na geladeira e, no dia seguinte, faça paneer (aqueça a 85–90 °C e junte 1 colher de sopa de vinagre ou limão diluída por litro, aos poucos, até o soro ficar transparente e amarelado). Não tente recomeçar o iogurte com esse leite: ele já acidificou e coalha no fogo. Com cheiro ou gosto estranho, descarte.',
      'Lactel Smooth Natural: tem as duas bactérias do iogurte (Streptococcus thermophilus e Lactobacillus bulgaricus), além de açúcar e amido. Em 30 g por litro, isso não atrapalha a fermentação. O pote de 130 g dá para até 4 L.',
      'Leite em pó: 25 g por litro (cerca de 3 colheres de sopa) deixa o iogurte mais firme e sobe a proteína. Use desnatado; o integral traz mais gordura.',
      'Rendimento: estimativa com 3% de água evaporada no aquecimento e, no grego, retirada de 50% do peso em soro (45% com leite em pó). Coando por mais tempo, sai mais soro e o iogurte fica mais denso.',
      'Temperaturas e tempos são referência geral. Cada cozinha, panela e fermento pedem ajuste; o termômetro manda.'
    ],
    verse: 'Jr 33.25 e Is 28.26: Deus fixou as ordens da criação e ensina o lavrador a trabalhar. A fermentação prospera quando respeitamos o tempo e a temperatura que Ele estabeleceu.',
    nutri: {
      eatLabel: 'Iogurte consumido',
      of: 'iogurte',
      intro: 'Informe as gramas de iogurte pronto. A informação nutricional se calcula na hora.',
      defaultEat: 200,
      options: [],
      hide: ['cu', 'mn'],
      chips(c) {
        const chips = [{ label: '1 colher de sopa · 15 g', g: 15 }, { label: '1 tigelinha · 150 g', g: 150 }, { label: '1 porção · 200 g', g: 200 }];
        const all = Math.round(c.final / 5) * 5;
        if (all <= 2000) chips.push({ label: 'Lote todo · ' + nf0.format(all) + ' g', g: all });
        return chips;
      },
      mix(c, no) { return mixOf(c, no, c.opts); },
      fine: [
        'Leite: rótulo do Farm Fresh integral (energia, proteína, gorduras, carboidrato, cálcio e sódio por 100 ml, convertidos com 1,03 g por ml). Colesterol, magnésio, fósforo, potássio, zinco e vitaminas do leite integral da USDA.',
        'Fermento Lactel: rótulo do pote (71 kcal, 2,8 g de proteína e 9,3 g de açúcares por 100 g, dos quais 3,4 g de lactose; o resto conta como açúcar adicionado). Perfil de gorduras e micronutrientes que o rótulo não traz: iogurte natural da USDA. Com o fermento caseiro, o cálculo usa o próprio leite fermentado.',
        'Fermentação: o cálculo supõe que as bactérias consomem 25% da lactose, e as calorias desse açúcar saem da conta. É uma hipótese; a fermentação mais longa consome mais.',
        'Leite em pó desnatado e soro do iogurte grego: USDA (soro ácido; lactose do soro igual à do leite já fermentado; sódio, ferro, magnésio e potássio do soro ajustados ao do próprio leite, para não descontar mais do que o leite tem). No grego, o soro leva parte da lactose, do cálcio, do potássio e do sódio, e quase nada da proteína e da gordura.',
        'Cobre e manganês não são mostrados: o leite tem muito pouco e o rótulo não informa. Sem desconto de perdas de vitaminas no aquecimento. %VDR: IN 75/2020 da Anvisa, dieta de 2.000 kcal. Vitaminas A, D e B12 não foram calculadas.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: iogurte ===== */
