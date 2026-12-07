/* ===== RECEITA: pao — Pão caseiro na batedeira =====
   v02.1: nova opção "Preparo" (no mesmo dia ou montar na véspera). Na véspera, a tigela dorme com farinha, sal e fermento secos e a água fica à parte. */
(function () {
  const RATIO = { water: 0.65, yeast: 4 / 360, salt: 7 / 360 };
  const BAKE_LOSS = 0.12;

  /* Composição por 100 g de ingrediente. Farinha: TACO. Fermento seco: USDA. Gorduras da farinha: perfil USDA ajustado ao total da TACO. */
  const FLOUR_N = { kcal: 360, carb: 75.1, sugar: 0.3, prot: 9.8, fat: 1.4, sat: 0.22, mono: 0.13, poly: 0.59, trans: 0, chol: 0, fiber: 2.4,
    na: 0.7, ca: 17.9, mg: 31.0, mn: 0.5, p: 114.7, k: 151.4, cu: 0.2, zn: 0.8, b1: 0.3, b3: 0.9 };
  const YEAST_N = { kcal: 325, carb: 41.22, prot: 40.44, fat: 7.61, b1: 0.17 / 7 * 100, b3: 2.78 / 7 * 100, fol: 163.8 / 7 * 100 };
  const SALT_N = { na: 39340 };

  function calc(st) {
    const o = st.opts;
    const yk = o.yeast === 'dry' ? 1 : 3;
    const k = 1 + RATIO.water + RATIO.yeast * yk + RATIO.salt;
    const flour = o.base === 'flour' ? st.amount : st.amount / k;
    const water = flour * RATIO.water;
    const yeastDry = flour * RATIO.yeast;
    const yeast = o.yeast === 'dry' ? yeastDry : yeastDry * 3;
    const salt = flour * RATIO.salt;
    const total = flour + water + yeast + salt;
    const lots = flour > 1200 ? Math.ceil(flour / 800) : 1;
    const pieces = Math.max(1, Math.ceil(total / 700));
    const pieceW = total / pieces;
    const tier = flour < 250 ? 'small' : flour <= 900 ? 'ok' : flour <= 1200 ? 'limit' : 'split';
    const per = { flour: flour / lots, water: water / lots, yeast: yeast / lots, salt: salt / lots, yeastDry: yeastDry / lots };
    const knead = per.flour <= 300 ? [6, 8] : per.flour <= 600 ? [8, 10] : [10, 12];
    const steam = pieceW < 300 ? [10, 15] : [15, 20];
    const finish = pieceW < 300 ? [10, 15] : pieceW < 450 ? [15, 25] : [20, 30];
    const kmid = (knead[0] + knead[1]) / 2;
    const plan = 2 + 10 + kmid + 60 + 10 + 30 + steam[1] + finish[1] + 30 + (lots - 1) * (2 + kmid);
    return { flour, water, yeast, yeastDry, salt, total, lots, pieces, pieceW, tier, per, knead, steam, finish,
      eve: o.prep === 'eve', fresh: o.yeast === 'fresh', plan };
  }

  function rows(c, dry) {
    const multi = c.lots > 1;
    const b = multi ? c.per : c;
    const bd = multi ? c.per.yeastDry : c.yeastDry;
    const hF = '≈ ' + spoon(b.flour / 120, 'xícara de chá', 'xícaras de chá');
    const hY = dry && bd <= 12 ? '≈ ' + spoon(bd / 3, 'colher de chá rasa', 'colheres de chá rasas') : '';
    const hS = b.salt <= 28 ? '≈ ' + spoon(b.salt / 14, 'colher de sopa rasa', 'colheres de sopa rasas') : '';
    return [
      { name: 'Farinha de trigo branca', sub: 'sem fermento', v: c.flour, p: c.per.flour, h: hF },
      { name: 'Água', sub: c.eve ? '90% no pote, 10% em um copo de reserva (1 g = 1 ml)' : '90% no início, 10% de reserva (1 g = 1 ml)', v: c.water, p: c.per.water },
      { name: dry ? 'Fermento biológico seco instantâneo' : 'Fermento biológico fresco', sub: dry ? '' : 'três vezes a quantidade do seco', v: c.yeast, p: c.per.yeast, h: hY },
      { name: 'Sal', v: c.salt, p: c.per.salt, h: hS }
    ];
  }

  function verdict(c) {
    const lotG = nf0.format(c.per.flour);
    const m = {
      small: ['warn', 'Atenção', 'Pouca massa para o gancho', 'Com tão pouca farinha o gancho pode girar sem alcançar a massa. Pare e raspe a tigela a cada 2 minutos, ou sove à mão por 10 minutos como na receita original.'],
      ok: ['good', 'Tranquilo', 'Quantidade confortável', 'Cabe bem em tigela de 4 a 5 litros. Confira no manual o limite de farinha da sua batedeira.'],
      limit: ['warn', 'No limite', 'Quase a capacidade da batedeira', 'Só em tigela de 6 litros ou mais, sempre na velocidade 2. Fique ao lado e, se o motor esquentar, divida em dois lotes.'],
      split: ['crit', 'Divida', 'Faça ' + c.lots + ' lotes de ' + lotG + ' g de farinha', 'Esta quantidade passa do que a batedeira aguenta. Misture e sove cada lote em separado; as etapas seguintes seguem juntas.']
    }[c.tier];
    return { cls: m[0], pill: m[1], title: m[2], desc: m[3] };
  }

  function steps(c) {
    const p = c.per, L = c.lots, kn = c.knead;
    const lotNote = L > 1 ? '<p class="lotnote">Etapas 1 a 3: repita para cada um dos ' + L + ' lotes, com os valores por lote.</p>' : '';
    const w90 = p.water * 0.9, w10 = p.water * 0.1;
    const s = [];
    if (!c.eve) s.push({ id: 'mont', title: 'Montar a tigela', body: lotNote + '<ul>' +
      '<li>Encaixe o <b>gancho de massa</b> (espiral ou em C). Não use a pá chata nem o batedor de claras.</li>' +
      '<li>Na tigela, <b>' + gfmt(p.flour) + ' g</b> de farinha de trigo branca (sem fermento).</li>' +
      '<li>Fermento (<b>' + gfmt(p.yeast) + ' g</b>) de um lado e sal (<b>' + gfmt(p.salt) + ' g</b>) do lado oposto, sem se tocarem.</li>' +
      '</ul><p class="tip">Em clima quente (acima de 28 °C), use água bem fria: a batedeira aquece a massa e a fermentação acelera.</p>' });
    if (c.eve) {
      const hm = m => ((m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60 ? (m % 60) + ' min' : '')).trim();
      const plan = Math.round(c.plan / 5) * 5;
      const eveLot = L > 1 ? '<p class="lotnote">Monte cada um dos ' + L + ' lotes numa vasilha própria, bem coberta. De manhã, vire um lote por vez na tigela da batedeira.</p>' : '';
      s.push({ id: 'vespera', title: 'Hoje à noite: pesar e montar a tigela', body: eveLot + '<ul>' +
        '<li>Encaixe o <b>gancho de massa</b> (espiral ou em C). Não use a pá chata nem o batedor de claras.</li>' +
        '<li>Na tigela, <b>' + gfmt(p.flour) + ' g</b> de farinha de trigo branca (sem fermento).</li>' +
        (c.fresh
          ? '<li>Sal (<b>' + gfmt(p.salt) + ' g</b>) de um lado. O fermento fresco (<b>' + gfmt(p.yeast) + ' g</b>) não dorme na tigela: embrulhe e guarde na geladeira, e esfarele sobre a farinha de manhã.</li>'
          : '<li>Fermento (<b>' + gfmt(p.yeast) + ' g</b>) de um lado e sal (<b>' + gfmt(p.salt) + ' g</b>) do lado oposto, sem se tocarem. Não misture.</li>') +
        '<li>Água: pese <b>' + gfmt(p.water * 0.9) + ' g</b> num pote com tampa e <b>' + gfmt(p.water * 0.1) + ' g</b> em um copo, também tampado. Só a água fica fora da tigela.</li>' +
        '<li>Cubra a tigela com tampa ou filme bem justo e deixe longe do fogão e do sol.</li>' +
        '</ul><p class="tip">Seca, a mistura de farinha, sal e fermento aguenta a noite em temperatura ambiente. Em clima quente e úmido, vede bem: o ar úmido empedra o sal e a tigela aberta atrai formiga e barata.</p>' });
      s.push({ id: 'agua', title: 'De manhã: esquentar a água', body: '<ul>' +
        '<li>Aqueça o pote e o copo até a água ficar <b>morna</b>, mais perto de <b>30 °C</b> do que de 40 °C. No pulso, deve parecer quase neutra.</li>' +
        '<li>Nunca passe de <b>40 °C</b>: acima disso o fermento morre.</li>' +
        '<li>Cozinha acima de 28 °C: água em temperatura ambiente basta, porque a batedeira esquenta a massa. Cozinha abaixo de 24 °C: de 30 a 35 °C.</li>' +
        '</ul><p class="tip">Da água até poder fatiar o pão: cerca de <b>' + hm(plan) + '</b>. Conte para trás a partir da hora em que quer comer.</p>' });
    }
    s.push({ id: 'mist', title: 'Misturar e descansar (autólise)', body: '<ul>' +
      (c.eve ? '<li>Encaixe a tigela já montada na batedeira, sem mexer nos secos.</li>' : '') +
      '<li>Velocidade mais baixa (1, “mexer”). Com a batedeira ligada, despeje em fio <b>' + gfmt(w90) + ' g</b> de água.</li>' +
      '<li>Misture 1 a 2 minutos, até não sobrar farinha seca. Desligue e raspe o fundo e as laterais.</li>' +
      '<li>A massa deve ficar firme e homogênea. Se ainda houver farinha seca, junte da reserva (<b>' + gfmt(w10) + ' g</b>) uma ou duas tampinhas por vez, ligando 10 segundos a cada vez.</li>' +
      '<li>Desligue, cubra a tigela e deixe descansar 10 minutos. Isso ajuda a farinha a absorver a água e facilita a sova.</li>' +
      '</ul>', timers: [{ id: 'autolise', label: 'Descanso da autólise', secs: 600 }] });
    s.push({ id: 'sova', title: 'Sovar na batedeira', body: '<ul>' +
      '<li>Gancho na <b>velocidade 2</b> (baixa) por <b>' + kn[0] + ' a ' + kn[1] + ' minutos</b>. Não passe disso: velocidade alta esquenta a massa e força o motor.</li>' +
      '<li>Sem farinha extra na bancada ou na tigela.</li>' +
      '<li>Se a massa subir pelo gancho, desligue e empurre para baixo com uma espátula.</li>' +
      '<li>Ponto: massa lisa, elástica, que se solta das laterais. Teste da janela: estique um pedacinho; se abrir uma película fina sem rasgar, está pronta. Se não, sove mais 5 minutos.</li>' +
      '<li>Não saia de perto: a batedeira pode “caminhar” sobre a bancada. Se o motor esquentar muito, pare 5 minutos.</li>' +
      (c.tier === 'small' ? '<li>Com pouca farinha, pare e raspe a tigela a cada 2 minutos, ou sove à mão por 10 minutos.</li>' : '') +
      '</ul>', timers: [{ id: 'sova', label: 'Sova (limite inferior da faixa)', secs: kn[0] * 60 }] });
    s.push({ id: 'f1', title: 'Primeira fermentação', body: '<ul>' +
      '<li>Junte a massa numa bola, com o lado liso para cima, e deixe na tigela (sem o gancho).</li>' +
      '<li>Cubra com pano de prato e deixe <b>1 hora</b>, até dobrar de tamanho.</li>' +
      '</ul><p class="tip">No calor, pode dobrar antes: confira aos 45 minutos.</p>', timers: [{ id: 'f1', label: 'Primeira fermentação', secs: 3600 }] });
    s.push({ id: 'mod', title: c.pieces > 1 ? 'Dividir e modelar' : 'Modelar', body: '<ul>' +
      (c.pieces > 1 ? '<li>Divida a massa em <b>' + c.pieces + ' partes de cerca de ' + nf0.format(c.pieceW) + ' g</b>, pesando na balança. Unte uma assadeira para cada pão, ou deixe 5 cm entre eles.</li>' : '<li>Unte a assadeira com manteiga ou óleo.</li>') +
      '<li>Tire a massa da tigela com a ponta dos dedos e ponha na bancada com o lado liso para baixo. Pressione de leve até formar um retângulo.</li>' +
      '<li>Dobre a base em direção ao centro e depois as duas laterais, formando um triângulo.</li>' +
      '<li>Enrole a partir da ponta do triângulo, pressionando de leve. No fim, sele a emenda com os polegares.</li>' +
      '<li>Arraste o rolo de massa de leve na bancada, com as duas mãos, para criar tensão na superfície.</li>' +
      '</ul>' });
    s.push({ id: 'f2', title: 'Segunda fermentação e forno', body: '<ul>' +
      '<li>Coloque o pão na assadeira untada, cubra e deixe <b>30 minutos</b>.</li>' +
      '<li>Ligue o forno agora: <b>250 °C</b> (máxima), só com a resistência inferior, por 20 a 30 minutos.</li>' +
      '</ul>', timers: [{ id: 'f2', label: 'Segunda fermentação', secs: 1800 }] });
    s.push({ id: 'vapor', title: 'Vapor e corte', body: '<ul>' +
      '<li>Para uma casca crocante, tenha à mão um borrifador com água, ou ponha no fundo do forno uma assadeira com 1 ou 2 panos de prato enrolados, cobertos com água fervendo.</li>' +
      '<li>Com faca de serra, faça um corte contínuo de ponta a ponta' + (c.pieces > 1 ? ' em cada pão' : '') + ', com cerca de 0,5 cm de profundidade.</li>' +
      '<li>Leve ao forno, borrife água dentro e feche a porta rápido.</li>' +
      '</ul>' });
    s.push({ id: 'asse', title: 'Assar', body: '<ul>' +
      '<li>Primeira fase, com vapor: <b>' + c.steam[0] + ' a ' + c.steam[1] + ' minutos</b>. Depois retire a assadeira com os panos.</li>' +
      '<li>Segunda fase: mais <b>' + c.finish[0] + ' a ' + c.finish[1] + ' minutos</b>, até ficar bem dourado. Total de cerca de ' + (c.steam[1] + c.finish[1]) + ' minutos.</li>' +
      '<li>Se não dourar, ligue o grill por 5 minutos a 210 °C.</li>' +
      (c.pieces > 1 ? '<li>Com duas assadeiras ao mesmo tempo, troque-as de prateleira na metade do tempo e confira a cor.</li>' : '') +
      '</ul>' + (c.pieceW < 300 ? '<p class="tip">Peças abaixo de 300 g assam mais rápido. Olhe o pão antes do fim do tempo.</p>' : ''),
      timers: [{ id: 'vap', label: 'Fase com vapor', secs: c.steam[0] * 60 }, { id: 'fim', label: 'Fase de douramento', secs: c.finish[0] * 60 }] });
    s.push({ id: 'esfria', title: 'Esfriar antes de cortar', body: '<ul>' +
      '<li>Tire o pão do forno e ponha sobre uma grade (ou descanso de panela) por no mínimo <b>30 minutos</b>.</li>' +
      '<li>Nesse tempo o miolo termina de firmar. Cortar quente deixa o miolo pesado e grudento.</li>' +
      '</ul>', timers: [{ id: 'esfria', label: 'Esfriamento', secs: 1800 }] });
    return s;
  }

  RECIPES.push({
    id: 'pao',
    meta: { cat: 'Panificação', tipo: 'Pães', ativo: 30, pas: 160, main: ['Farinha de trigo'], eq: 'Batedeira orbital' },
  title: 'Pão caseiro na batedeira',
    menuDesc: 'De 100 g a 2 kg de farinha, para batedeira orbital.',
    lede: 'Receita para iniciantes, adaptada para batedeira orbital. A base é 360 g de farinha, 4 g de fermento seco e 7 g de sal. Escolha a quantidade e as medidas e os tempos se ajustam.',
    amount: {
      label: o => (o.base === 'flour' ? 'Quantidade de farinha' : 'Quantidade de massa pronta'),
      min: 100, max: 2000, step: 100, def: 500, unit: 'g',
      ticks: ['100 g', '500 g', '1 kg', '1,5 kg', '2 kg']
    },
    options: [
      { id: 'base', label: 'Medir por', choices: [{ id: 'flour', label: 'Farinha' }, { id: 'total', label: 'Massa pronta' }], def: 'flour' },
      { id: 'yeast', label: 'Fermento', choices: [{ id: 'dry', label: 'Seco instantâneo' }, { id: 'fresh', label: 'Fresco' }], def: 'dry' },
      { id: 'prep', label: 'Preparo', choices: [{ id: 'same', label: 'No mesmo dia' }, { id: 'eve', label: 'Montar na véspera' }], def: 'same' }
    ],
    compute(st) {
      const c = calc(st);
      c.rows = rows(c, st.opts.yeast === 'dry');
      c.totalRow = { name: 'Massa pronta', v: c.total, p: c.total / c.lots };
      c.tableNote = (c.eve ? 'Pese tudo hoje à noite. ' : '') + (c.lots > 1 ? 'Os totais valem para tudo; use a coluna “Por lote” na batedeira.' : 'Medidas para a batedeira, em gramas.');
      c.tiles = [
        { k: 'Massa pronta', v: nf0.format(c.total) + ' g', s: 'com ' + nf0.format(c.flour) + ' g de farinha' },
        { k: 'Rende', v: c.pieces + (c.pieces === 1 ? ' pão' : ' pães'), s: 'cerca de ' + nf0.format(c.pieceW) + ' g cada' }
      ];
      c.verdict = verdict(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'A receita original não fixa a água. Este cartão parte de 65% do peso da farinha e guarda 10% dela para o ajuste final. A farinha e o clima mudam o ponto, então confie na textura: massa firme, lisa e sem farinha seca.',
      'As faixas de capacidade da batedeira são referência geral. O manual da sua batedeira manda no limite de farinha para massa de pão.',
      'Uma xícara de chá de farinha vale cerca de 120 g, uma colher de chá rasa de fermento seco cerca de 3 g e uma colher de sopa rasa de sal cerca de 14 g.',
      'Montar na véspera: com farinha, sal e fermento secos na tigela e a água à parte, nada hidrata durante a noite, então a tigela pode ficar em temperatura ambiente. Não deixe a massa já misturada a noite toda fora da geladeira: ela passa do ponto. O fermento fresco também dorme na geladeira, não na tigela.'
    ],
    verse: 'Cl 3.23: fazer bem o que vem às mãos, como para o Senhor. Pão feito em casa também é serviço à família (Pv 31.15).',
    nutri: {
      eatLabel: 'Pão consumido',
      of: 'pão',
      intro: 'Informe as gramas de pão já assado. A informação nutricional se calcula na hora.',
      defaultEat: 50,
      options: [
        { id: 'enr', label: 'Farinha usada', choices: [{ id: 'on', label: 'Enriquecida (ferro e ácido fólico)' }, { id: 'off', label: 'Sem enriquecimento' }], def: 'on' }
      ],
      hide: ['b2', 'b6'],
      chips(c) {
        const loaf = Math.round(c.pieceW * (1 - BAKE_LOSS) / 5) * 5;
        return [
          { label: '1 fatia · 50 g', g: 50 }, { label: '2 fatias · 100 g', g: 100 }, { label: '3 fatias · 150 g', g: 150 },
          { label: '1 pão inteiro · ' + nf0.format(loaf) + ' g', g: loaf }
        ];
      },
      mix(c, no) {
        const enr = no.enr === 'on';
        const flourN = Object.assign({}, FLOUR_N, { fe: enr ? 4.0 : 1.0, fol: enr ? 238 : 0 });
        return {
          comps: [
            { g: c.flour, moist: 13, n: flourN },
            { g: c.water, moist: 100 },
            { g: c.yeastDry, moist: 5, n: YEAST_N },
            { g: c.salt, moist: 0, n: SALT_N }
          ],
          cookedG: (c.flour + c.water + c.yeastDry + c.salt) * (1 - BAKE_LOSS)
        };
      },
      fine: [
        'Perda de 12% de água no forno, típica de um pão de forma de 600 g. Pão assado por mais tempo fica mais seco e mais calórico por grama. Uma fatia média pesa cerca de 50 g.',
        'Farinha: tabela TACO (energia, macronutrientes, minerais, tiamina e niacina). Perfil de gorduras da farinha e composição do fermento: USDA. Sem desconto de perdas de vitaminas no forno. O fermento entra só em energia, macronutrientes, B1, B3 e folato.',
        'Farinha brasileira é enriquecida por lei com 4 a 9 mg de ferro e 140 a 220 µg de ácido fólico por 100 g. O cálculo usa o mínimo (4 mg e 140 µg, que valem 238 µg DFE). Exames em amostras de farinha já acharam menos ferro que isso, então confira o rótulo da sua.',
        '%VDR: valores da IN 75/2020 da Anvisa, para uma dieta de 2.000 kcal. Não calculei riboflavina (B2) nem B6. Vitaminas A, C, D e B12 praticamente não existem no pão.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: pao ===== */
