/* ===== RECEITA: paointegral — Pão integral com sementes (batedeira orbital) =====
   v01: mistura farinha branca e integral em qualquer proporção (0 a 100%) e sementes à escolha (até 30% do peso da farinha). */
(function () {
  const BAKE_LOSS = 0.12;
  const R = { yeast: 4 / 360, salt: 7 / 360 };

  /* Composição por 100 g. Farinha branca: TACO. Fermento seco e sementes: USDA (valores aproximados de memória em parte; veja "fine"). */
  const WHITE_N = { kcal: 360, carb: 75.1, prot: 9.8, fat: 1.4, sat: 0.22, mono: 0.13, poly: 0.59, trans: 0, chol: 0, fiber: 2.4,
    na: 0.7, ca: 17.9, mg: 31.0, mn: 0.5, p: 114.7, k: 151.4, cu: 0.2, zn: 0.8, b1: 0.3, b3: 0.9 };
  const WHOLE_N = { kcal: 340, carb: 72.0, prot: 13.2, fat: 2.5, sat: 0.43, mono: 0.28, poly: 1.17, trans: 0, chol: 0, fiber: 10.7,
    na: 2, ca: 34, mg: 137, mn: 4.1, p: 357, k: 363, cu: 0.4, zn: 2.6, b1: 0.5, b3: 4.9 };
  const YEAST_N = { kcal: 325, carb: 41.22, prot: 40.44, fat: 7.61, b1: 0.17 / 7 * 100, b3: 2.78 / 7 * 100, fol: 163.8 / 7 * 100 };
  const SALT_N = { na: 39340 };

  /* soak: gramas de água por grama de semente no molho. toast: tostar antes. tbsp: gramas por colher de sopa (aproximado). */
  const SEEDS = [
    { id: 'chia', label: 'Chia', soak: 3, tbsp: 12, moist: 6, n: { kcal: 486, carb: 42.1, prot: 16.5, fat: 30.7, sat: 3.33, mono: 2.31, poly: 23.67, fiber: 34.4, na: 16, ca: 631, fe: 7.7, mg: 335, p: 860, k: 407, zn: 4.6, cu: 0.92, mn: 2.72, b1: 0.62, b3: 8.83, fol: 49 } },
    { id: 'linha', label: 'Linhaça', soak: 2, tbsp: 10, moist: 7, n: { kcal: 534, carb: 28.9, prot: 18.3, fat: 42.2, sat: 3.7, mono: 7.5, poly: 28.7, fiber: 27.3, na: 30, ca: 255, fe: 5.7, mg: 392, p: 642, k: 813, zn: 4.3, cu: 1.22, mn: 2.48, b1: 1.64, b3: 3.08, fol: 87 } },
    { id: 'giras', label: 'Girassol', soak: 0, tbsp: 9, toast: 1, moist: 5, n: { kcal: 584, carb: 20, prot: 20.8, fat: 51.5, sat: 4.5, mono: 18.5, poly: 23.1, fiber: 8.6, na: 9, ca: 78, fe: 5.2, mg: 325, p: 660, k: 645, zn: 5.0, cu: 1.8, mn: 1.95, b1: 1.48, b3: 8.3, fol: 227 } },
    { id: 'abob', label: 'Abóbora', soak: 0, tbsp: 9, toast: 1, moist: 5, n: { kcal: 559, carb: 10.7, prot: 30.2, fat: 49, sat: 8.7, mono: 16, poly: 20.9, fiber: 6, na: 7, ca: 46, fe: 8.8, mg: 592, p: 1233, k: 809, zn: 7.8, cu: 1.34, mn: 4.54, b1: 0.27, b3: 4.99, fol: 58 } },
    { id: 'gerg', label: 'Gergelim', soak: 0, tbsp: 9, toast: 1, moist: 5, n: { kcal: 573, carb: 23.5, prot: 17.7, fat: 49.7, sat: 7, mono: 18.8, poly: 21.8, fiber: 11.8, na: 11, ca: 975, fe: 14.6, mg: 351, p: 629, k: 468, zn: 7.8, cu: 4.1, mn: 2.46, b1: 0.79, b3: 4.5, fol: 97 } },
    { id: 'papo', label: 'Papoula', soak: 0, tbsp: 10, moist: 6, n: { kcal: 525, carb: 28.1, prot: 18, fat: 41.6, sat: 4.5, mono: 5.3, poly: 28.6, fiber: 19.5, na: 26, ca: 1438, fe: 9.8, mg: 347, p: 870, k: 719, zn: 10.2, cu: 1.63, mn: 6.7, b1: 0.85, b3: 0.96, fol: 82 } },
    { id: 'canh', label: 'Cânhamo (descascado)', soak: 0, tbsp: 10, moist: 5, n: { kcal: 553, carb: 8.7, prot: 31.6, fat: 48.8, sat: 4.6, mono: 5.4, poly: 38.1, fiber: 4, na: 5, ca: 70, fe: 7.95, mg: 700, p: 1650, k: 1200, zn: 9.9, cu: 1.6, mn: 7.6 } },
    { id: 'aveia', label: 'Aveia em flocos', soak: 1, tbsp: 6, moist: 9, n: { kcal: 379, carb: 67.7, prot: 13.2, fat: 6.5, sat: 1.1, mono: 2.2, poly: 2.5, fiber: 10.1, na: 6, ca: 52, fe: 4.3, mg: 138, p: 410, k: 362, zn: 3.6, cu: 0.6, mn: 4.9, b1: 0.76, b3: 1, fol: 32 } }
  ];

  function calc(st) {
    const o = st.opts;
    const f = Number(o.whole) / 100, sp = Number(o.seeds) / 100;
    const flour = st.amount;
    const wholeG = flour * f, whiteG = flour - wholeG;
    const hyd = 0.65 + 0.15 * f;
    const water = flour * hyd;
    const yeastDry = flour * R.yeast;
    const yeast = o.yeast === 'dry' ? yeastDry : yeastDry * 3;
    const salt = flour * R.salt;
    const sel = SEEDS.filter(s => st.xs[s.id]);
    const seedTotal = sel.length ? flour * sp : 0;
    const each = sel.length ? seedTotal / sel.length : 0;
    const seeds = sel.map(s => ({ s, g: each, soak: each * s.soak }));
    const soakW = seeds.reduce((a, x) => a + x.soak, 0);
    const total = flour + water + yeast + salt + seedTotal + soakW;
    const eff = flour * (1 + 0.2 * f) + 0.5 * seedTotal;
    const lots = eff > 1200 ? Math.ceil(eff / 800) : 1;
    const pieces = Math.max(1, Math.ceil(total / 700));
    const pieceW = total / pieces;
    const tier = eff < 250 ? 'small' : eff <= 900 ? 'ok' : eff <= 1200 ? 'limit' : 'split';
    const per = x => x / lots;
    const perFlour = flour / lots;
    const knead = perFlour <= 300 ? [6, 8] : perFlour <= 600 ? [8, 10] : [10, 12];
    const steam = pieceW < 300 ? [10, 15] : [15, 20];
    let finish = pieceW < 300 ? [10, 15] : pieceW < 450 ? [15, 25] : [20, 30];
    const heavy = f >= 0.5 || sp >= 0.15;
    if (heavy) finish = [finish[0] + 5, finish[1] + 5];
    const auto = f >= 0.8 ? 30 : f >= 0.5 ? 20 : 10;
    const soakMin = seeds.some(x => x.s.id === 'linha' || x.s.id === 'aveia') ? 30 : 20;
    const kmid = (knead[0] + knead[1]) / 2;
    const plan = 2 + auto + kmid + 60 + 10 + 30 + steam[1] + finish[1] + 30 + (lots - 1) * (2 + kmid);
    return { f, sp, flour, wholeG, whiteG, hyd, water, yeast, yeastDry, salt, sel, seeds, seedTotal, soakW, total, eff, lots, pieces, pieceW, tier,
      perFlour, knead, steam, finish, auto, soakMin, plan, per, eve: o.prep === 'eve', fresh: o.yeast === 'fresh',
      hydTot: (water + soakW) / flour };
  }

  function rows(c, dry) {
    const L = c.lots, pr = x => x / L;
    const out = [];
    const hF = x => '≈ ' + spoon(x / 120, 'xícara de chá', 'xícaras de chá');
    if (c.whiteG > 0.5) out.push({ id: 'branca', name: 'Farinha de trigo branca', sub: 'sem fermento', v: c.whiteG, p: pr(c.whiteG), h: hF(pr(c.whiteG)) });
    if (c.wholeG > 0.5) out.push({ id: 'integral', name: 'Farinha de trigo integral', sub: 'fina, de moagem em pedra ou de rolo', v: c.wholeG, p: pr(c.wholeG), h: hF(pr(c.wholeG)) });
    out.push({ id: 'agua', name: 'Água da massa', sub: c.eve ? '90% no pote, 10% em um copo de reserva (1 g = 1 ml)' : '90% no início, 10% de reserva (1 g = 1 ml)', v: c.water, p: pr(c.water) });
    const hY = dry && pr(c.yeastDry) <= 12 ? '≈ ' + spoon(pr(c.yeastDry) / 3, 'colher de chá rasa', 'colheres de chá rasas') : '';
    out.push({ id: 'ferm', name: dry ? 'Fermento biológico seco instantâneo' : 'Fermento biológico fresco', sub: dry ? '' : 'três vezes a quantidade do seco', v: c.yeast, p: pr(c.yeast), h: hY });
    out.push({ id: 'sal', name: 'Sal', v: c.salt, p: pr(c.salt), h: pr(c.salt) <= 28 ? '≈ ' + spoon(pr(c.salt) / 14, 'colher de sopa rasa', 'colheres de sopa rasas') : '' });
    c.seeds.forEach(x => {
      const p = pr(x.g);
      out.push({ id: 's_' + x.s.id, name: x.s.label, tag: 'Semente', sub: x.s.soak > 0 ? 'vai de molho com ' + gfmt(pr(x.soak)) + ' g de água' : x.s.toast ? 'tostar de leve antes' : 'seca, direto na massa',
        v: x.g, p, h: p <= 60 ? '≈ ' + spoon(p / x.s.tbsp, 'colher de sopa', 'colheres de sopa') : '' });
    });
    if (c.soakW > 0.5) out.push({ id: 'molho', name: 'Água do molho das sementes', tag: 'Semente', sub: 'sementes que incham; entra além da água da massa', v: c.soakW, p: pr(c.soakW) });
    return out;
  }

  function verdicts(c) {
    const lotG = nf0.format(c.perFlour);
    const m = {
      small: ['warn', 'Atenção', 'Pouca massa para o gancho', 'Com tão pouca farinha o gancho pode girar sem alcançar a massa. Pare e raspe a tigela a cada 2 minutos, ou sove à mão por 10 minutos.'],
      ok: ['good', 'Tranquilo', 'Quantidade confortável', 'Cabe bem em tigela de 4 a 5 litros. Confira no manual o limite de farinha da sua batedeira.'],
      limit: ['warn', 'No limite', 'Quase a capacidade da batedeira', 'Só em tigela de 6 litros ou mais, sempre na velocidade 2. Massa integral e sementes pesam mais que a branca: fique ao lado e, se o motor esquentar, divida em dois lotes.'],
      split: ['crit', 'Divida', 'Faça ' + c.lots + ' lotes de ' + lotG + ' g de farinha', 'Com a farinha integral e as sementes, esta quantidade passa do que a batedeira aguenta. Misture e sove cada lote em separado; as etapas seguintes seguem juntas.']
    }[c.tier];
    const out = [{ cls: m[0], pill: m[1], title: m[2], desc: m[3] }];
    const w = Math.round(c.f * 100);
    if (w >= 70) out.push({ cls: 'warn', pill: 'Miolo denso', title: w + '% de farinha integral', desc: 'O farelo corta o glúten e o pão sobe menos: espere miolo mais compacto e fatias mais baixas. É normal. Para um pão mais macio, fique entre 30% e 50% de integral.' });
    else if (w >= 30) out.push({ cls: 'good', pill: 'Equilibrado', title: w + '% de farinha integral', desc: 'Boa faixa para quem quer sabor e fibra sem perder muito volume. A água sobe junto com a quantidade de integral.' });
    else if (w > 0) out.push({ cls: 'good', pill: 'Leve', title: w + '% de farinha integral', desc: 'Quase um pão branco, com um toque de sabor e fibra.' });
    if (c.sp > 0 && !c.sel.length) out.push({ cls: 'warn', pill: 'Sementes', title: 'Marque ao menos uma semente', desc: 'Você escolheu uma porcentagem de sementes, mas nenhuma está marcada. Marque as sementes na lista acima.' });
    else if (c.sp >= 0.25) out.push({ cls: 'warn', pill: 'Muita semente', title: nf0.format(c.sp * 100) + '% do peso da farinha em sementes', desc: 'Passou de 20%: a massa fica pesada, sobe menos e o pão esfarela ao fatiar. Em pão fofo, 10% a 15% é o ponto mais seguro.' });
    return out;
  }

  function steps(c) {
    const p = x => x / c.lots, L = c.lots, kn = c.knead;
    const lotNote = L > 1 ? '<p class="lotnote">Etapas de montagem e sova: repita para cada um dos ' + L + ' lotes, com os valores por lote.</p>' : '';
    const hasSoak = c.soakW > 0.5, hasSeeds = c.seeds.length > 0;
    const toast = c.seeds.filter(x => x.s.toast).map(x => x.s.label.toLowerCase());
    const hard = c.seeds.filter(x => x.s.soak === 0).map(x => x.s.label.toLowerCase() + ' (' + gfmt(p(x.g)) + ' g)');
    const soakList = c.seeds.filter(x => x.s.soak > 0).map(x => '<li><b>' + x.s.label + '</b>: ' + gfmt(p(x.g)) + ' g de semente com ' + gfmt(p(x.soak)) + ' g de água</li>').join('');
    const w90 = p(c.water) * 0.9, w10 = p(c.water) * 0.1;
    const flours = (c.whiteG > 0.5 ? '<li>Farinha branca: <b>' + gfmt(p(c.whiteG)) + ' g</b>.</li>' : '') + (c.wholeG > 0.5 ? '<li>Farinha integral: <b>' + gfmt(p(c.wholeG)) + ' g</b>.</li>' : '');
    const hm = m => ((m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60 ? (m % 60) + ' min' : '')).trim();
    const s = [];
    if (hasSoak) s.push({ id: 'molho', title: c.eve ? 'Hoje à noite: molho das sementes' : 'Molho das sementes', body: '<ul>' + soakList +
      '<li>Misture num pote, tampe' + (c.eve ? ' e leve à <b>geladeira</b> até de manhã' : ' e deixe por <b>' + c.soakMin + ' minutos</b>') + '. Chia e linhaça formam um gel espesso, e é isso que se quer.</li>' +
      '<li>Esta água <b>não</b> sai da água da massa: ela é só das sementes, que a seguram e a devolvem ao miolo durante o forno.</li>' +
      '</ul><p class="tip">Sem o molho, as sementes secas roubam água da massa e o pão sai seco e quebradiço.</p>',
      timers: c.eve ? [] : [{ id: 'molho', label: 'Molho das sementes', secs: c.soakMin * 60 }] });
    if (toast.length) s.push({ id: 'tosta', title: c.eve ? 'Hoje à noite: tostar as sementes' : 'Tostar as sementes', body: '<ul>' +
      '<li>Numa frigideira seca, fogo baixo, tostar <b>' + toast.join(', ') + '</b> por 3 a 5 minutos, mexendo sempre, até cheirar bem e dourar de leve.</li>' +
      '<li>Passe para um prato e deixe esfriar. Sementes quentes jogadas na massa esquentam o fermento.</li></ul>' +
      '<p class="tip">Se preferir pular, tudo bem: o pão fica com sabor mais suave. Tostadas, elas ficam muito mais saborosas.</p>' });
    const dryList = hard.length ? '<li>Sementes secas (' + hard.join(', ') + '): pese e separe numa tigelinha, tampada.</li>' : '';
    const mont = '<ul><li>Encaixe o <b>gancho de massa</b> (espiral ou em C). Não use a pá chata nem o batedor de claras.</li>' + flours +
      '<li>Fermento (<b>' + gfmt(p(c.yeast)) + ' g</b>) de um lado e sal (<b>' + gfmt(p(c.salt)) + ' g</b>) do lado oposto, sem se tocarem' + (c.eve && c.fresh ? '. O fermento fresco não dorme na tigela: embrulhe e guarde na geladeira' : '') + '.</li>' + dryList + '</ul>';
    if (!c.eve) s.push({ id: 'mont', title: 'Montar a tigela', body: lotNote + mont + '<p class="tip">Em clima quente (acima de 28 °C), use água bem fria: a batedeira aquece a massa e a fermentação acelera. Farinha integral fermenta mais rápido que a branca.</p>' });
    else {
      s.push({ id: 'vespera', title: 'Hoje à noite: pesar e montar a tigela', body: lotNote + mont +
        '<ul><li>Água: pese <b>' + gfmt(w90) + ' g</b> num pote com tampa e <b>' + gfmt(w10) + ' g</b> em um copo, também tampado.</li><li>Cubra a tigela e deixe longe do fogão e do sol.</li></ul>' +
        '<p class="tip">Seca, a mistura aguenta a noite em temperatura ambiente. Em clima quente e úmido, vede bem: o ar úmido empedra o sal e atrai formiga.</p>' });
      s.push({ id: 'agua', title: 'De manhã: esquentar a água', body: '<ul>' +
        '<li>Aqueça o pote e o copo até a água ficar <b>morna</b>, mais perto de <b>30 °C</b> do que de 40 °C. Nunca passe de <b>40 °C</b>.</li>' +
        '<li>Cozinha acima de 28 °C: água em temperatura ambiente basta.</li></ul>' +
        '<p class="tip">Da água até poder fatiar o pão: cerca de <b>' + hm(Math.round(c.plan / 5) * 5) + '</b>.</p>' });
    }
    s.push({ id: 'mist', title: 'Misturar e descansar (autólise)', body: '<ul>' +
      (c.eve ? '<li>Encaixe a tigela já montada na batedeira, sem mexer nos secos.</li>' : '') +
      '<li>Velocidade 1. Com a batedeira ligada, despeje em fio <b>' + gfmt(w90) + ' g</b> de água.</li>' +
      '<li>Misture 1 a 2 minutos, até não sobrar farinha seca. Raspe o fundo e as laterais.</li>' +
      '<li>A massa integral parece mais úmida e mais grudenta no começo, porque o farelo demora a absorver. Não junte farinha. Se ainda sobrar farinha seca, junte da reserva (<b>' + gfmt(w10) + ' g</b>) aos poucos.</li>' +
      '<li>Cubra e deixe descansar <b>' + c.auto + ' minutos</b>.' + (c.f >= 0.5 ? ' Quanto mais integral, mais o descanso importa: o farelo amolece e corta menos o glúten.' : '') + '</li></ul>',
      timers: [{ id: 'autolise', label: 'Descanso da autólise', secs: c.auto * 60 }] });
    s.push({ id: 'sova', title: 'Sovar e juntar as sementes', body: '<ul>' +
      '<li>Gancho na <b>velocidade 2</b> por <b>' + kn[0] + ' a ' + kn[1] + ' minutos</b>. Não passe disso: velocidade alta esquenta a massa.</li>' +
      (hasSoak ? '<li>Nos <b>primeiros 3 minutos</b>, junte o molho de sementes aos poucos, com a batedeira em velocidade 1, até a massa absorver tudo.</li>' : '') +
      (hard.length ? '<li>Nos <b>últimos 2 minutos</b>, velocidade 1, junte as sementes secas. Se entrarem antes, o gancho as quebra e a massa perde força.</li>' : '') +
      '<li>Ponto: massa lisa e elástica, que se solta das laterais. Com integral, o teste da janela abre uma película menos fina e com pontinhos de farelo: é o normal. Se rasgar rápido, sove mais 3 minutos.</li>' +
      '<li>Se a massa subir pelo gancho, desligue e empurre com uma espátula. Não saia de perto: a batedeira pode “caminhar”.</li>' +
      (c.tier === 'small' ? '<li>Com pouca farinha, pare e raspe a tigela a cada 2 minutos, ou sove à mão por 10 minutos.</li>' : '') +
      '</ul>', timers: [{ id: 'sova', label: 'Sova (limite inferior da faixa)', secs: kn[0] * 60 }] });
    s.push({ id: 'f1', title: 'Primeira fermentação', body: '<ul>' +
      '<li>Junte a massa numa bola, lado liso para cima, e deixe na tigela, coberta com pano.</li>' +
      '<li>Deixe <b>1 hora</b>, até crescer cerca de 80% a dobrar.' + (c.f >= 0.7 ? ' Com muito integral, não espere dobrar: a massa sobe menos e passa do ponto rápido.' : '') + '</li></ul>' +
      '<p class="tip">No calor, confira aos 45 minutos.</p>', timers: [{ id: 'f1', label: 'Primeira fermentação', secs: 3600 }] });
    s.push({ id: 'mod', title: c.pieces > 1 ? 'Dividir e modelar' : 'Modelar', body: '<ul>' +
      (c.pieces > 1 ? '<li>Divida em <b>' + c.pieces + ' partes de cerca de ' + nf0.format(c.pieceW) + ' g</b>, pesando. Unte uma assadeira para cada pão.</li>' : '<li>Unte a assadeira com manteiga ou óleo.</li>') +
      '<li>Ponha a massa na bancada com o lado liso para baixo e pressione até formar um retângulo.</li>' +
      '<li>Dobre a base em direção ao centro e depois as laterais, formando um triângulo. Enrole a partir da ponta e sele a emenda com os polegares.</li>' +
      (hasSeeds ? '<li>Opcional: passe a parte de cima do pão num pano úmido e polvilhe um punhado de sementes por cima (separe cerca de 10% antes de montar a massa).</li>' : '') +
      '</ul>' });
    s.push({ id: 'f2', title: 'Segunda fermentação e forno', body: '<ul>' +
      '<li>Coloque o pão na assadeira untada, cubra e deixe <b>30 minutos</b>.</li>' +
      '<li>Ligue o forno agora: <b>250 °C</b>, só com a resistência inferior, por 20 a 30 minutos.</li></ul>', timers: [{ id: 'f2', label: 'Segunda fermentação', secs: 1800 }] });
    s.push({ id: 'vapor', title: 'Vapor e corte', body: '<ul>' +
      '<li>Para casca crocante, tenha um borrifador com água, ou ponha no fundo do forno uma assadeira com panos enrolados cobertos de água fervendo.</li>' +
      '<li>Com faca de serra, corte de ponta a ponta' + (c.pieces > 1 ? ' em cada pão' : '') + ', com cerca de 0,5 cm de profundidade.</li>' +
      '<li>Leve ao forno, borrife água dentro e feche a porta rápido.</li></ul>' });
    s.push({ id: 'asse', title: 'Assar', body: '<ul>' +
      '<li>Primeira fase, com vapor: <b>' + c.steam[0] + ' a ' + c.steam[1] + ' minutos</b>. Depois retire os panos.</li>' +
      '<li>Segunda fase: mais <b>' + c.finish[0] + ' a ' + c.finish[1] + ' minutos</b>, até dourar. Total de cerca de ' + (c.steam[1] + c.finish[1]) + ' minutos.</li>' +
      '<li>Pão integral e com sementes escurece mais cedo e engana o olho. Para saber se assou, bata de leve na base: deve soar oco. O miolo, no centro, chega perto de <b>96 a 99 °C</b> no termômetro.</li>' +
      (c.finish[1] > 30 ? '' : '') + '</ul>',
      timers: [{ id: 'vap', label: 'Fase com vapor', secs: c.steam[0] * 60 }, { id: 'fim', label: 'Fase de douramento', secs: c.finish[0] * 60 }] });
    s.push({ id: 'esfria', title: 'Esfriar antes de cortar', body: '<ul>' +
      '<li>Tire o pão do forno e ponha sobre uma grade por no mínimo <b>30 minutos</b>' + (c.f >= 0.5 ? ', de preferência 1 hora' : '') + '.</li>' +
      '<li>O miolo integral e o gel das sementes terminam de firmar fora do forno. Cortar quente deixa o miolo pesado e grudento.</li></ul>', timers: [{ id: 'esfria', label: 'Esfriamento', secs: 1800 }] });
    return s;
  }

  RECIPES.push({
    id: 'paointegral',
    meta: { cat: 'Panificação', tipo: 'Pães', ativo: 30, pas: 160, main: ['Farinha de trigo integral'], eq: 'Batedeira orbital' },
  title: 'Pão integral com sementes',
    menuDesc: 'Farinha branca e integral em qualquer proporção, com sementes à escolha.',
    lede: 'Escolha quanto do pão é integral (de 0 a 100%), quais sementes entram e quanto delas. A água sobe com o integral, as sementes que incham vão de molho e os tempos se ajustam.',
    amount: { label: () => 'Quantidade total de farinha', min: 100, max: 1500, step: 50, def: 500, unit: 'g', ticks: ['100 g', '500 g', '1 kg', '1,5 kg'] },
    options: [
      { id: 'whole', label: 'Farinha integral', choices: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(n => ({ id: String(n), label: n === 0 ? '0% (só branca)' : n === 100 ? '100% (só integral)' : n + '% integral' })), def: '50' },
      { id: 'seeds', label: 'Sementes (% do peso da farinha)', choices: [0, 5, 10, 15, 20, 25, 30].map(n => ({ id: String(n), label: n === 0 ? 'Sem sementes' : n + '%' })), def: '10' },
      { id: 'yeast', label: 'Fermento', choices: [{ id: 'dry', label: 'Seco instantâneo' }, { id: 'fresh', label: 'Fresco' }], def: 'dry' },
      { id: 'prep', label: 'Preparo', choices: [{ id: 'same', label: 'No mesmo dia' }, { id: 'eve', label: 'Montar na véspera' }], def: 'same' }
    ],
    extras: {
      title: 'Sementes',
      lede: 'Marque as que quer. A porcentagem total acima se divide em partes iguais entre elas.',
      def: ['chia', 'linha'],
      groups: [{ id: 'sem', title: 'Quais sementes', items: SEEDS.map(s => ({ id: s.id, label: s.label })), all: 'Marcar todas', none: 'Desmarcar todas' }]
    },
    compute(st) {
      const c = calc(st);
      c.rows = rows(c, st.opts.yeast === 'dry');
      c.totalRow = { name: 'Massa pronta', v: c.total, p: c.total / c.lots };
      c.tableNote = (c.eve ? 'Pese tudo hoje à noite. ' : '') + (c.lots > 1 ? 'Os totais valem para tudo; use a coluna “Por lote” na batedeira.' : 'Medidas para a batedeira, em gramas.');
      c.tiles = [
        { k: 'Massa pronta', v: nf0.format(c.total) + ' g', s: 'com ' + nf0.format(c.flour) + ' g de farinha' },
        { k: 'Rende', v: c.pieces + (c.pieces === 1 ? ' pão' : ' pães'), s: 'cerca de ' + nf0.format(c.pieceW) + ' g cada' },
        { k: 'Água da massa', v: nf0.format(c.hyd * 100) + '%', s: 'da farinha' + (c.soakW > 0.5 ? ', mais ' + nf0.format(c.soakW / c.flour * 100) + '% no molho' : '') },
        { k: 'Sementes', v: nf0.format(c.seedTotal) + ' g', s: c.sel.length ? c.sel.length + (c.sel.length === 1 ? ' tipo' : ' tipos') + ', ' + nf0.format(c.seedTotal / c.flour * 100) + '% da farinha' : 'nenhuma' }
      ];
      c.verdicts = verdicts(c);
      c.steps = steps(c);
      return c;
    },
    notes: [
      'A água parte de 65% do peso da farinha branca e sobe até 80% com farinha 100% integral: o farelo absorve mais e demora a hidratar. Guarde 10% da água para o ajuste final e confie na textura.',
      'Farinha integral tem farelo e gérmen, que cortam a rede de glúten. Por isso o descanso (autólise) fica mais longo, o pão sobe menos e o miolo é mais denso. Misturar com branca devolve volume.',
      'Molho das sementes: chia segura cerca de 3 vezes o próprio peso em água, linhaça 2 vezes, aveia 1 vez. Girassol, abóbora, gergelim, papoula e cânhamo vão secos. Colheres de sopa por semente são aproximadas.',
      'Até 15% de sementes sobre o peso da farinha é o ponto seguro para pão macio. Acima de 20% o pão fica pesado e esfarela.',
      'As faixas de capacidade da batedeira são referência geral; massa integral e sementes pesam mais, e o cartão já desconta isso. O manual manda no limite.'
    ],
    verse: 'Pv 31.27: ela atende ao andamento da sua casa e não come o pão da ociosidade. Pão feito em casa também é serviço à família (Cl 3.23).',
    nutri: {
      eatLabel: 'Pão consumido',
      of: 'pão',
      intro: 'Informe as gramas de pão já assado. A informação nutricional se calcula na hora.',
      defaultEat: 50,
      options: [
        { id: 'enr', label: 'Farinha usada', choices: [{ id: 'on', label: 'Enriquecida (ferro e ácido fólico)' }, { id: 'off', label: 'Sem enriquecimento' }], def: 'on' }
      ],
      hide: ['sugar', 'b2', 'b6'],
      chips(c) {
        const loaf = Math.round(c.pieceW * (1 - BAKE_LOSS) / 5) * 5;
        return [{ label: '1 fatia · 50 g', g: 50 }, { label: '2 fatias · 100 g', g: 100 }, { label: '3 fatias · 150 g', g: 150 }, { label: '1 pão inteiro · ' + nf0.format(loaf) + ' g', g: loaf }];
      },
      mix(c, no) {
        const enr = no.enr === 'on';
        const white = Object.assign({}, WHITE_N, { fe: enr ? 4.0 : 1.0, fol: enr ? 238 : 0 });
        const whole = Object.assign({}, WHOLE_N, { fe: enr ? 4.0 : 3.6, fol: enr ? 238 : 44 });
        const comps = [
          { g: c.whiteG, moist: 13, n: white },
          { g: c.wholeG, moist: 12, n: whole },
          { g: c.water + c.soakW, moist: 100 },
          { g: c.yeastDry, moist: 5, n: YEAST_N },
          { g: c.salt, moist: 0, n: SALT_N }
        ];
        c.seeds.forEach(x => comps.push({ g: x.g, moist: x.s.moist, n: x.s.n }));
        return { comps, cookedG: (c.flour + c.water + c.soakW + c.yeastDry + c.salt + c.seedTotal) * (1 - BAKE_LOSS) };
      },
      fine: [
        'Perda de 12% de água no forno. Pão com mais integral e sementes costuma ficar um pouco mais pesado; uma fatia média pesa cerca de 50 g.',
        'Farinha branca: tabela TACO. Farinha integral, sementes e fermento: USDA. Parte desses valores (minerais da farinha integral, proteína e minerais da semente de abóbora, minerais da papoula, do cânhamo e da aveia) vem de valores de referência que não conferi item por item. Trate os minerais como ordem de grandeza.',
        'Gorduras das sementes entram como total e como saturada, mono e poli-insaturada. Sem desconto de perda de vitaminas no forno. Açúcares, riboflavina (B2) e B6 ficam de fora porque faltam dados em parte dos ingredientes.',
        'Farinha brasileira é enriquecida por lei: o cálculo usa 4 mg de ferro e 140 µg de ácido fólico (238 µg DFE) por 100 g, e a integral entra com o maior entre este valor e o natural dela.',
        '%VDR: IN 75/2020 da Anvisa, dieta de 2.000 kcal.'
      ]
    }
  });
})();
/* ===== FIM DA RECEITA: paointegral ===== */
