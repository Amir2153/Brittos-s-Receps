/* RECEITA: mediterraneo — família Cozinha grega e portuguesa · v01 · motor v06.2 · 2026-12-08 */
(function () {
  /* Composição extra (por 100 g cru, USDA FoodData Central SR Legacy e TACO, arredondado). Só entra se o motor ainda não tiver. */
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('feijao', { kcal: 347, carb: 62.6, sugar: 2.1, prot: 21.4, fat: 1.2, sat: 0.24, poly: 0.4, fiber: 15.5, na: 12, ca: 113, fe: 5.1, mg: 176, p: 411, k: 1393, zn: 2.3, cu: 0.89, mn: 1.15, b1: 0.71, b3: 1.17, b6: 0.47, fol: 525 });
  nx('feijaobranco', { kcal: 337, carb: 60.8, sugar: 3.9, prot: 22.3, fat: 1.5, sat: 0.18, poly: 0.6, fiber: 15.3, na: 5, ca: 147, fe: 5.5, mg: 175, p: 407, k: 1185, zn: 3.65, cu: 0.98, mn: 1.42, b1: 0.78, b3: 2.19, b6: 0.43, fol: 364 });
  nx('grao', { kcal: 378, carb: 63, sugar: 10.7, prot: 20.5, fat: 6, sat: 0.6, mono: 1.4, poly: 2.7, fiber: 12.2, na: 24, ca: 57, fe: 4.3, mg: 79, p: 252, k: 718, zn: 2.76, cu: 0.66, mn: 2.2, b1: 0.48, b3: 1.54, b6: 0.54, fol: 557 });
  nx('mandioca', { kcal: 160, carb: 38.1, sugar: 1.7, prot: 1.36, fat: 0.28, fiber: 1.8, na: 14, ca: 16, fe: 0.27, mg: 21, p: 27, k: 271, zn: 0.34, mn: 0.38, b1: 0.09, b3: 0.85, b6: 0.09, fol: 27 });
  nx('peixebranco', { kcal: 100, prot: 20.5, fat: 1.34, sat: 0.28, mono: 0.25, poly: 0.46, chol: 37, na: 64, ca: 32, fe: 0.18, mg: 32, p: 198, k: 417, zn: 0.36, b1: 0.05, b3: 0.35, b6: 0.4, fol: 5 });
  nx('tenggiri', { kcal: 139, prot: 19.3, fat: 6.3, sat: 1.8, mono: 2.2, poly: 1.5, chol: 53, na: 59, ca: 12, fe: 0.44, mg: 33, p: 200, k: 446, zn: 0.5, b1: 0.13, b3: 2.2, b6: 0.4, fol: 2 });
  nx('bacalhau', { kcal: 82, prot: 18, fat: 0.7, sat: 0.13, poly: 0.23, chol: 43, na: 350, ca: 16, fe: 0.38, mg: 32, p: 203, k: 300, zn: 0.45, b3: 2.1, b6: 0.25, fol: 7 });
  nx('boi', { kcal: 134, prot: 22.3, fat: 4.4, sat: 1.6, mono: 1.8, poly: 0.2, chol: 60, na: 55, ca: 5, fe: 2.2, mg: 24, p: 210, k: 350, zn: 4, cu: 0.08, b1: 0.07, b2: 0.18, b3: 6, b6: 0.6, fol: 7 });
  nx('coxa', { kcal: 121, prot: 19.7, fat: 4.1, sat: 1.04, mono: 1.24, poly: 0.93, chol: 94, na: 95, ca: 8, fe: 0.81, mg: 23, p: 186, k: 242, zn: 1.8, b1: 0.08, b2: 0.2, b3: 5.6, b6: 0.4, fol: 8 });
  nx('santan', { kcal: 197, carb: 2.81, sugar: 3.3, prot: 2.02, fat: 21.33, sat: 18.9, mono: 0.9, poly: 0.23, na: 13, ca: 18, fe: 3.3, mg: 46, p: 96, k: 220, zn: 0.56, mn: 0.8 });
  nx('dende', { kcal: 884, fat: 100, sat: 49.3, mono: 37, poly: 9.3 });
  nx('cogumelo', { kcal: 22, carb: 3.26, sugar: 1.98, prot: 3.09, fat: 0.34, fiber: 1, na: 5, ca: 3, fe: 0.5, mg: 9, p: 86, k: 318, zn: 0.52, cu: 0.32, b2: 0.4, b3: 3.6, b6: 0.1, fol: 17 });
  nx('abobrinha', { kcal: 17, carb: 3.11, sugar: 2.5, prot: 1.21, fat: 0.32, fiber: 1, na: 8, ca: 16, fe: 0.37, mg: 18, p: 38, k: 261, zn: 0.32, b6: 0.16, fol: 24 });
  nx('aipo', { kcal: 14, carb: 2.97, sugar: 1.34, prot: 0.69, fat: 0.17, fiber: 1.6, na: 80, ca: 40, fe: 0.2, mg: 11, p: 24, k: 260, fol: 36 });
  nx('vagem', { kcal: 31, carb: 6.97, sugar: 3.26, prot: 1.83, fat: 0.22, fiber: 2.7, na: 6, ca: 37, fe: 1.03, mg: 25, p: 38, k: 211, zn: 0.24, b6: 0.14, fol: 33 });
  nx('berinjela', { kcal: 25, carb: 5.88, sugar: 3.53, prot: 0.98, fat: 0.18, fiber: 3, na: 2, ca: 9, fe: 0.23, mg: 14, p: 24, k: 229, fol: 22 });
  nx('brocolis', { kcal: 34, carb: 6.64, sugar: 1.7, prot: 2.82, fat: 0.37, fiber: 2.6, na: 33, ca: 47, fe: 0.73, mg: 21, p: 66, k: 316, zn: 0.41, b6: 0.18, fol: 63 });
  nx('repolho', { kcal: 31, carb: 7.37, sugar: 3.83, prot: 1.43, fat: 0.16, fiber: 2.1, na: 27, ca: 45, fe: 0.8, mg: 16, p: 30, k: 243, b6: 0.21, fol: 18 });
  nx('alface', { kcal: 15, carb: 2.87, sugar: 0.78, prot: 1.36, fat: 0.15, fiber: 1.3, na: 28, ca: 36, fe: 0.86, mg: 13, p: 29, k: 194, fol: 38 });
  nx('pepino', { kcal: 15, carb: 3.63, sugar: 1.67, prot: 0.65, fat: 0.11, fiber: 0.5, na: 2, ca: 16, fe: 0.28, mg: 13, p: 24, k: 147, fol: 7 });
  nx('taugeh', { kcal: 30, carb: 5.94, sugar: 4.13, prot: 3.04, fat: 0.18, fiber: 1.8, na: 6, ca: 13, fe: 0.91, mg: 21, p: 54, k: 149, fol: 61 });
  nx('milho', { kcal: 86, carb: 18.7, sugar: 6.26, prot: 3.27, fat: 1.35, fiber: 2, na: 15, ca: 2, fe: 0.52, mg: 37, p: 89, k: 270, zn: 0.46, fol: 42 });
  nx('abacate', { kcal: 160, carb: 8.53, sugar: 0.66, prot: 2, fat: 14.66, sat: 2.13, mono: 9.8, poly: 1.82, fiber: 6.7, na: 7, ca: 12, fe: 0.55, mg: 29, p: 52, k: 485, zn: 0.64, b6: 0.26, fol: 81 });
  nx('hortela', { kcal: 70, carb: 14.9, prot: 3.75, fat: 0.94, fiber: 8, na: 31, ca: 243, fe: 5.1, mg: 80, p: 73, k: 569, fol: 114 });
  nx('manjericao', { kcal: 23, carb: 2.65, prot: 3.15, fat: 0.64, fiber: 1.6, na: 4, ca: 177, fe: 3.17, mg: 64, k: 295, fol: 68 });
  nx('erva', { kcal: 30, carb: 5, prot: 2.5, fat: 0.5, fiber: 2.5, na: 20, ca: 100, fe: 2, k: 400 });
  nx('serai', { kcal: 99, carb: 25.3, prot: 1.82, fat: 0.49, na: 6, ca: 65, fe: 8.17, mg: 60, k: 723 });
  nx('tamarindo', { kcal: 239, carb: 62.5, sugar: 57.4, prot: 2.8, fat: 0.6, fiber: 5.1, na: 28, ca: 74, fe: 2.8, mg: 92, p: 113, k: 628 });
  nx('cocoralado', { kcal: 660, carb: 23.7, sugar: 7.35, prot: 6.88, fat: 64.5, sat: 57.2, fiber: 16.3, na: 37, ca: 26, fe: 3.32, mg: 90, p: 206, k: 543, zn: 2 });
  nx('triguilho', { kcal: 342, carb: 75.9, sugar: 0.41, prot: 12.3, fat: 1.33, fiber: 12.5, na: 17, ca: 35, fe: 2.46, mg: 164, p: 300, k: 410, zn: 1.93, mn: 3.05, b3: 5.11, fol: 27 });
  nx('tahine', { kcal: 595, carb: 21.2, sugar: 0.5, prot: 17, fat: 53.8, sat: 7.5, mono: 20.3, poly: 23.6, fiber: 9.3, na: 35, ca: 426, fe: 8.95, mg: 95, p: 732, k: 414, zn: 4.6 });
  nx('paneer', { kcal: 298, carb: 3.6, prot: 18.9, fat: 23, sat: 14.6, chol: 70, na: 30, ca: 480, p: 300, k: 100, zn: 2 });
  nx('tofu', { kcal: 144, carb: 2.78, prot: 17.27, fat: 8.72, sat: 1.26, mono: 1.93, poly: 4.92, fiber: 2.3, na: 14, ca: 683, fe: 2.66, mg: 58, p: 190, k: 237, zn: 1.57 });
  nx('misso', { kcal: 198, carb: 25.4, sugar: 6.2, prot: 12.8, fat: 6, fiber: 5.4, na: 3728, ca: 57, fe: 2.49, mg: 48, p: 159, k: 210, zn: 2.56 });
  nx('pastacurry', { kcal: 100, carb: 12, sugar: 4, prot: 2, fat: 4, fiber: 4, na: 2600, ca: 60, fe: 3, k: 400 });
  nx('molhopeixe', { kcal: 35, carb: 3.64, prot: 5.06, na: 7851, k: 288 });
  nx('gochujang', { kcal: 220, carb: 47, sugar: 20, addsugar: 15, prot: 5, fat: 1.5, fiber: 3, na: 2900 });
  nx('azeitona', { kcal: 145, carb: 3.84, prot: 1.03, fat: 15.32, sat: 2.03, mono: 11.3, fiber: 3.3, na: 1556, ca: 52, fe: 0.49 });
  nx('parmesao', { kcal: 392, carb: 3.22, prot: 35.75, fat: 25.83, sat: 16.4, chol: 68, na: 1602, ca: 1184, p: 694, k: 92, zn: 2.75 });
  nx('mussarela', { kcal: 300, carb: 2.19, prot: 22.17, fat: 22.35, sat: 13.15, chol: 79, na: 627, ca: 505, p: 354, k: 76, zn: 2.92 });
  nx('aveiaflocos', { kcal: 379, carb: 67.7, sugar: 0.99, prot: 13.15, fat: 6.52, sat: 1.11, fiber: 10.1, na: 6, ca: 52, fe: 4.25, mg: 138, p: 410, k: 362, zn: 3.64, mn: 3.6, b1: 0.46 });
  nx('wrap', { kcal: 306, carb: 50, sugar: 2.5, prot: 8.2, fat: 8, sat: 2, fiber: 3.5, na: 600, ca: 120, fe: 3.3, k: 130 });
  nx('hondashi', { kcal: 224, carb: 30, prot: 24, na: 16000 });
  nx('bicarb', { na: 27360 });
  nx('canela', { kcal: 247, carb: 80.6, prot: 4, fat: 1.24, fiber: 53.1, na: 10, ca: 1002, fe: 8.32, mg: 60, k: 431, mn: 17.5 });
  /* pão ou tortilha à parte: a nutrição só conta quando você escolhe "Com" */
  if (!NUT.roticasa) { NUT.roticasa = {}; Object.keys(NUT.atta).forEach(k => { NUT.roticasa[k] = NUT.atta[k] * 0.62; }); }
  const optPao = (nome, def) => ({ id: 'pao', label: nome, choices: [{ id: 'fora', label: 'À parte (não conta)' }, { id: 'roti', label: 'Roti caseiro sem sal' }, { id: 'com', label: 'Pronto (mercado)' }], def: def || 'fora' });
  /* linha do pão: 2 unidades de 40 g por porção; roti caseiro ou pronto */
  const paoIng = (id, nome, per) => ({ id: id, name: nome, q: per, when: o => o.pao === 'com' || o.pao === 'roti', n: o => o.pao === 'roti' ? NUT.roticasa : NUT.wrap, sub: c => (c.o.pao === 'roti' ? 'roti de atta sem sal (cartão Roti)' : 'pronto, de mercado') + ' · 2 de 40 g por porção', h: g => H.un(g, 40, 'unidade', 'unidades') });

  /* Grécia e Portugal: souvlaki de frango com tzatziki e bacalhau à Gomes de Sá leve. */
  const SOUVLAKI = dishOf({
    id: 'souvlaki', per: 1000,
    meta: { cat: 'Mediterrâneo', tipo: 'Frango', ativo: 30, pas: 120, main: ['Peito de frango'], eq: 'Grelha, forno ou air fryer' },
    title: 'Souvlaki de frango com tzatziki',
    lede: 'Espetinhos de frango marinados em limão, azeite, alho e orégano, grelhados, com tzatziki de iogurte drenado e pepino. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [optPao('Pão pita ou roti'), { id: 'preparo', label: 'Onde grelhar', choices: [{ id: 'airfryer', label: 'Air fryer' }, { id: 'forno', label: 'Forno' }, { id: 'grelha', label: 'Grelha' }], def: 'airfryer' }],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Peito de frango', q: 1000, loss: 0.25, n: NUT.frango, sub: 'cubos de 3 cm' },
      { id: 'limao', name: 'Suco de limão', q: 50, n: NUT.limao },
      { id: 'azeite', name: 'Azeite', q: 18, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'oregano', name: 'Orégano seco', q: 4, n: NUT.oregano, h: g => H.csopa(g, 1.5) },
      { id: 'paprica', name: 'Páprica', q: 3, n: NUT.paprica },
      { id: 'sal', name: 'Sal do frango', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'iogurte', name: 'Iogurte drenado (tzatziki)', q: 300, n: NUT.iogurtedrenado },
      { id: 'pepino', name: 'Pepino (tzatziki)', q: 200, loss: 0.3, n: NUT.pepino, sub: 'ralado e espremido' },
      { id: 'alhotz', name: 'Alho (tzatziki)', q: 4, n: NUT.alho },
      { id: 'hortela', name: 'Endro ou hortelã (tzatziki)', q: 6, n: NUT.hortela },
      { id: 'saltz', name: 'Sal do tzatziki', q: 0.5, n: NUT.sal, moist: 0 },
      { id: 'tomate', name: 'Tomate e cebola roxa para servir', q: 250, n: NUT.tomate },
      paoIng('pao', 'Pão pita ou roti', 400)
    ],
    steps: c => {
      const g = c.g, p = c.o.preparo;
      return [
        { id: 'marina', title: 'Marinar', body: '<ul><li>Frango (' + g('frango') + ') com limão, azeite, alho amassado, orégano, páprica e sal (' + g('sal') + '). <b>2 horas</b> na geladeira.</li></ul>', timers: [{ id: 'marina', label: 'Marinada', secs: 7200 }] },
        { id: 'tzatziki', title: 'Tzatziki', body: '<ul><li>Pepino (' + g('pepino') + ') ralado com uma pitada do sal, 10 minutos, e esprema forte no pano.</li><li>Iogurte drenado (' + g('iogurte') + '), alho ralado, endro ou hortelã, o pepino e o sal. Geladeira.</li></ul>' },
        { id: 'espeta', title: 'Espetar', body: '<ul><li>4 ou 5 cubos por espeto (lidi satay de bambu, molhados 20 minutos antes).</li></ul>' },
        p === 'airfryer' ? { id: 'grelha', title: 'Air fryer', body: '<ul><li>200 °C por <b>12 minutos</b>, virando na metade.</li></ul>', timers: [{ id: 'g', label: 'Air fryer', secs: 720 }] }
          : p === 'forno' ? { id: 'grelha', title: 'Forno', body: '<ul><li>Grade sobre assadeira, 230 °C por <b>15 minutos</b> e 2 de grill.</li>' + FORNO([{ f: 'Pré-aquecer', T: 230, r: 'cb', min: '15 min' }, { f: 'Assar', T: 230, r: 'cb', min: '15 min' }, { f: 'Grill', T: 230, r: 'c', min: '2 min' }], { grade: 'do meio para cima' }) + '</ul>', timers: [{ id: 'g', label: 'Forno', secs: 900 }] }
          : { id: 'grelha', title: 'Grelha', body: '<ul><li>Bem quente, <b>3 minutos</b> por lado, 4 lados.</li></ul>', timers: [{ id: 'g', label: 'Grelha', secs: 720 }] },
        { id: 'serve', title: 'Servir', body: '<ul><li>Com tzatziki, tomate e cebola roxa' + (c.q.pao ? ', no pão aquecido' : '') + '.</li></ul>' }
      ];
    },
    eatLabel: 'Souvlaki consumido', of: 'espetinhos com tzatziki e salada', defaultEat: 400,
    notes: ['O iogurte drenado do cartão Iogurte faz um tzatziki grosso e com mais proteína.'],
    verse: 'At 2.46: partiam o pão de casa em casa e tomavam as refeições com alegria e singeleza de coração.'
  });

  const BACALHAU = dishOf({
    id: 'gomesdesa', per: 600,
    meta: { cat: 'Mediterrâneo', tipo: 'Peixes', ativo: 30, pas: 30, main: ['Bacalhau', 'Batata'], eq: 'Refratário e forno' },
    title: 'Bacalhau à Gomes de Sá leve',
    lede: 'Bacalhau em lascas escaldado no leite, batata em rodelas, cebola macia no azeite, ovo cozido, azeitona e salsinha, ao forno. Na versão leve, metade do bacalhau vira peixe fresco: o sódio fica na meta. Base: 600 g de peixe para 5 porções.',
    amount: { label: 'Peixe (bacalhau e fresco)', min: 300, max: 2400, step: 100, def: 600, unit: 'g', ticks: ['300 g', '1,2 kg', '2,4 kg'], presets: [{ label: '600 g · 5 porções', amount: 600 }, { label: '1,2 kg', amount: 1200 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'meio', label: 'Metade bacalhau, metade fresco' }, { id: 'bacalhau', label: 'Só bacalhau' }, { id: 'fresco', label: 'Só peixe fresco' }], def: 'meio' }],
    servings: c => Math.max(1, Math.round(((c.q.bacalhau || 0) + (c.q.fresco || 0)) / 120)),
    ing: [
      { id: 'bacalhau', name: 'Bacalhau dessalgado', q: o => o.peixe === 'meio' ? 300 : 600, when: o => o.peixe !== 'fresco', loss: 0.15, n: NUT.bacalhau, sub: '48 h de molho, 6 trocas de água, na geladeira' },
      { id: 'fresco', name: 'Peixe branco fresco (ikan kurau)', q: o => o.peixe === 'meio' ? 300 : 600, when: o => o.peixe !== 'bacalhau', loss: 0.2, n: NUT.peixebranco },
      { id: 'leite', name: 'Leite para escaldar', q: 300, n: NUT.leite, eaten: 0.1, noMass: true, sub: 'quase todo descartado' },
      { id: 'batata', name: 'Batata', q: 900, loss: 0.05, n: NUT.batata, sub: 'cozida com casca, em rodelas' },
      { id: 'cebola', name: 'Cebola', q: 300, loss: 0.5, n: NUT.cebola, sub: 'em rodelas finas' },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'azeite', name: 'Azeite', q: 22, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'ovos', name: 'Ovos cozidos', q: 100, n: NUT.ovo, h: g => H.un(g, 50, 'ovo', 'ovos') },
      { id: 'azeitona', name: 'Azeitona preta', q: 20, n: NUT.azeitona, h: g => H.un(g, 4, 'azeitona', 'azeitonas') },
      { id: 'sal', name: 'Sal (só do peixe fresco)', q: o => o.peixe === 'fresco' ? 3 : 0, n: NUT.sal, moist: 0, key: true },
      { id: 'salsinha', name: 'Salsinha', q: 20, n: NUT.salsinha },
      { id: 'pimenta', name: 'Pimenta-do-reino', q: 1, n: NUT.pimentareino }
    ],
    steps: c => {
      const q = c.q, g = c.g, s = [];
      if (q.bacalhau) s.push({ id: 'dessalga', title: 'Dessalgar (2 dias antes)', body: '<ul><li>Bacalhau em água fria na geladeira por <b>48 horas</b>, trocando a água 6 vezes. Prove uma lasca: tem que estar quase sem sal.</li></ul>' });
      s.push({ id: 'batata', title: 'Batata e ovos', body: '<ul><li>Batata (' + g('batata') + ') com casca, água fervente, <b>20 minutos</b>. Descasque e corte em rodelas de 1 cm.</li><li>Ovos (' + g('ovos') + ') por 10 minutos.</li></ul>', timers: [{ id: 'batata', label: 'Batata', secs: 1200 }] });
      s.push({ id: 'escalda', title: 'Escaldar o peixe', body: '<ul><li>Leite (' + g('leite') + ') fervendo, desligue e ponha ' + (q.bacalhau && q.fresco ? 'o bacalhau e o peixe fresco' : q.bacalhau ? 'o bacalhau' : 'o peixe') + ' por <b>10 minutos</b>, tampado.' + (q.sal ? ' Sal (' + g('sal') + ') no peixe fresco.' : '') + '</li><li>Lasque sem pele e sem espinhas.</li></ul>', timers: [{ id: 'escalda', label: 'Escaldar', secs: 600 }] });
      s.push({ id: 'cebola', title: 'Cebola', body: '<ul><li>Azeite (' + g('azeite') + '), cebola e alho em fogo baixo até ficar macia e dourada, <b>10 minutos</b>.</li></ul>', timers: [{ id: 'cebola', label: 'Cebola', secs: 600 }] });
      s.push({ id: 'forno', title: 'Forno', body: '<ul><li>No refratário: batata, peixe, cebola com o azeite, pimenta. Misture de leve.</li>' + FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '10 min' }, { f: 'Assar', T: 200, r: 'cb', min: '15 min' }], { grade: 'do meio' }) + '<li>200 °C por <b>15 minutos</b>. Ovo em rodelas, azeitonas e salsinha por cima.</li></ul>', timers: [{ id: 'forno', label: 'Forno', secs: 900 }] });
      return s;
    },
    eatLabel: 'Bacalhau consumido', of: 'prato pronto', defaultEat: 330,
    fine: ['Sódio do bacalhau dessalgado: 350 mg por 100 g, valor de referência para 48 h de molho com 6 trocas. Varia muito: prove.', 'Do leite de escaldar, o cartão conta 10%.'],
    notes: ['Bacalhau na Malásia: nas lojas de importados e nas comunidades portuguesas de Melaka; ikan kurau (threadfin) é o melhor substituto fresco.'],
    verse: 'Lc 5.5,6: “Sobre a tua palavra lançarei as redes”, e apanharam grande quantidade de peixes. O sustento vem da mão do Senhor.'
  });

  MX.mediterraneo = {
    souvlaki: { main: 'frango', free: ['pao', 'iogurte', 'pepino', 'tomate'], own: { alhotz: ['iogurte'], hortela: ['iogurte'], saltz: ['iogurte'] }, lev: { iogurte: [0.5, 2], azeite: [0.3, 1], pao: [0, 1.5] } },
    gomesdesa: { main: ['bacalhau', 'fresco'], free: ['batata'], lev: { batata: [0.5, 1.6], azeite: [0.3, 1], ovos: [0.5, 2] } }
  };
  splitFamily({
    id: 'mediterraneo', family: 'Cozinha grega e portuguesa',
    meta: { cat: 'Mediterrâneo', tipo: 'Souvlaki, bacalhau à Gomes de Sá', ativo: 30, pas: 30, main: ['Frango', 'Bacalhau'], eq: 'Forno e grelha' },
    menuDesc: 'Souvlaki de frango com tzatziki e bacalhau à Gomes de Sá leve.',
    lede: 'Dois pratos do Mediterrâneo, com azeite na medida e o sal sob controle. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'souvlaki', label: 'Souvlaki de frango com tzatziki', short: 'Souvlaki', desc: 'Espetinhos grelhados e iogurte com pepino.', r: SOUVLAKI },
      { id: 'gomesdesa', label: 'Bacalhau à Gomes de Sá leve', short: 'Gomes de Sá', desc: 'Metade bacalhau, metade peixe fresco.', r: BACALHAU }
    ]
  }, [
 {
  "id": "souvlaki",
  "family": "Souvlaki de frango com tzatziki",
  "v": [
   "souvlaki"
  ],
  "base": [
   "Frango em cubos",
   "Limão, azeite, alho e orégano",
   "Tzatziki"
  ]
 },
 {
  "id": "gomesdesa",
  "family": "Bacalhau à Gomes de Sá",
  "v": [
   "gomesdesa"
  ],
  "base": [
   "Bacalhau (ou peixe branco)",
   "Batata",
   "Cebola",
   "Azeite",
   "Ovos cozidos e azeitonas"
  ]
 }
]);
})();
