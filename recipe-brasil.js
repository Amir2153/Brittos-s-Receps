/* RECEITA: brasil — família Cozinha brasileira · v01 · motor v06.2 · 2026-12-08 */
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

  /* Brasil: feijão carioca, escondidinho de frango, moqueca de peixe e picadinho. Ingredientes achados na Malásia. */
  const FEIJAO = dishOf({
    id: 'feijao', per: 500,
    meta: { cat: 'Brasileiro', tipo: 'Leguminosas', ativo: 20, pas: 60, main: ['Feijão carioca'], eq: 'Panela de pressão' },
    title: 'Feijão carioca caseiro',
    lede: 'Feijão de todo dia, sem bacon nem linguiça: molho na véspera, pressão, refogado de alho e cebola e uma concha amassada para engrossar. Base: 500 g de feijão seco para 8 porções.',
    amount: { label: 'Feijão carioca seco', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 8 porções', amount: 500 }, { label: '1 kg · congelar', amount: 1000 }] },
    options: [
      { id: 'panela', label: 'Panela', choices: [{ id: 'pressao', label: 'Pressão' }, { id: 'comum', label: 'Panela comum' }], def: 'pressao' },
      { id: 'carne', label: 'Proteína junto', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Carne magra em cubos' }], def: 'sem' }
    ],
    servings: c => Math.max(1, Math.round(c.q.feijao / 62.5)),
    ing: [
      { id: 'feijao', name: 'Feijão carioca seco (pinto beans)', q: 500, n: NUT.feijao, moist: 11, loss: -1.4, sub: 'catado e lavado; 8 a 12 h de molho' },
      { id: 'carne', name: 'Carne bovina magra (daging lembu, topside)', q: 300, when: o => o.carne === 'com', loss: 0.3, n: NUT.boi, sub: 'cubos de 2 cm' },
      { id: 'louro', name: 'Folha de louro (daun bay)', q: 0.5, n: {}, noMass: true, h: () => '2 folhas' },
      { id: 'cebola', name: 'Cebola', q: 120, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'alho', name: 'Alho', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'oleo', name: 'Óleo', q: 30, n: NUT.oleo, oil: true, sub: 'até 5 ml por porção', h: g => H.ml(g, OIL_DENS) },
      { id: 'sal', name: 'Sal', q: 5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água do cozimento', q: 2000, loss: 0.72, moist: 100, n: {}, sub: 'limpa, depois do molho' }
    ],
    steps: c => {
      const q = c.q, g = c.g, s = [];
      s.push({ id: 'molho', title: 'Molho na véspera', body: '<ul><li>Cate e lave ' + g('feijao') + ' de feijão. Cubra com o triplo de água e deixe de <b>8 a 12 horas</b> (no calor da Malásia, na geladeira).</li><li>Descarte a água do molho: tira parte dos gases.</li></ul>' });
      if (c.o.panela === 'pressao') s.push({ id: 'pressao', title: 'Pressão', body: '<ul><li>Feijão, louro' + (q.carne ? ', a carne (' + g('carne') + ')' : '') + ' e ' + g('agua') + ' de água na pressão.</li><li>Pegou pressão, fogo médio por <b>25 minutos</b>. Deixe a pressão sair sozinha.</li></ul>', timers: [{ id: 'pressao', label: 'Pressão', secs: 1500 }] });
      else s.push({ id: 'comum', title: 'Panela comum', body: '<ul><li>Feijão, louro' + (q.carne ? ', a carne' : '') + ' e a água numa panela grande, semitampada.</li><li>Fogo baixo por <b>1 h 20 min</b>, até o grão desmanchar ao apertar. Complete com água quente se baixar.</li></ul>', timers: [{ id: 'comum', label: 'Cozimento', secs: 4800 }] });
      s.push({ id: 'refoga', title: 'Refogado', body: '<ul><li>Noutra panela, óleo (' + g('oleo') + '), cebola picada até dourar (5 minutos) e alho (' + g('alho') + ') por 1 minuto.</li><li>Junte 2 conchas de feijão e amasse bem no refogado.</li></ul>', timers: [{ id: 'refoga', label: 'Refogado', secs: 360 }] });
      s.push({ id: 'engrossa', title: 'Engrossar e salgar', body: '<ul><li>Volte o refogado para a panela, junte o sal (' + g('sal') + ') e ferva destampado <b>10 minutos</b>, até o caldo encorpar.</li></ul>', timers: [{ id: 'engrossa', label: 'Engrossar', secs: 600 }] });
      return s;
    },
    eatLabel: 'Feijão consumido', of: 'feijão pronto, com caldo', defaultEat: 220,
    notes: ['Congela bem em porções por até 3 meses.', 'Na Malásia: “pinto beans” nas lojas de importados ou feijão carioca nas lojas brasileiras online.'],
    verse: 'Gn 1.29 e Sl 104.14,15: Deus faz brotar da terra o alimento do homem. O feijão de cada dia é dom simples, recebido com gratidão.'
  });

  const ESCONDIDINHO = dishOf({
    id: 'escondidinho', per: 1000,
    meta: { cat: 'Brasileiro', tipo: 'Frango', ativo: 40, pas: 30, main: ['Peito de frango', 'Mandioca'], eq: 'Panela de pressão e refratário' },
    title: 'Escondidinho de frango com mandioca',
    lede: 'Frango desfiado com tomate por baixo e purê de mandioca por cima, gratinado no forno. Versão leve: ricota caseira no purê em vez de requeijão. Base: 1 kg de peito para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · refratário 30×20', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [{ id: 'queijo', label: 'Por cima', choices: [{ id: 'sem', label: 'Só o purê' }, { id: 'mussarela', label: 'Mussarela ralada' }, { id: 'parmesao', label: 'Parmesão' }], def: 'parmesao' }],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Peito de frango (ayam, isi dada)', q: 1000, loss: 0.25, n: NUT.frango, sub: 'cozido e desfiado' },
      { id: 'mandioca', name: 'Mandioca (ubi kayu)', q: 1000, loss: 0.05, n: NUT.mandioca, sub: 'descascada, sem o fio do meio; congelada serve' },
      { id: 'leite', name: 'Leite', q: 200, n: NUT.leite, sub: 'para o purê' },
      { id: 'ricota', name: 'Ricota caseira', q: 150, n: NUT.ricota, sub: 'no lugar do requeijão' },
      { id: 'cebola', name: 'Cebola', q: 200, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'alho', name: 'Alho', q: 25, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'tomate', name: 'Tomate', q: 400, loss: 0.3, n: NUT.tomate, sub: 'picado' },
      { id: 'oleo', name: 'Óleo', q: 20, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'cheiro', name: 'Cheiro-verde (salsinha e cebolinha)', q: 30, n: NUT.salsinha },
      { id: 'mussarela', name: 'Mussarela ralada', q: 100, when: o => o.queijo === 'mussarela', n: NUT.mussarela },
      { id: 'parmesao', name: 'Parmesão ralado', q: 20, when: o => o.queijo === 'parmesao', n: NUT.parmesao },
      { id: 'salfr', name: 'Sal do frango', q: 1, n: NUT.sal, moist: 0, key: true },
      { id: 'salmd', name: 'Sal da mandioca', q: 1, n: NUT.sal, moist: 0, key: true }
    ],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'mandioca', title: 'Cozinhar a mandioca', body: '<ul><li>Mandioca (' + g('mandioca') + ') em pedaços, coberta de água, na pressão: <b>15 minutos</b> depois do apito. Tem que desmanchar no garfo.</li><li>Escorra, tire o fio do meio e amasse quente com o leite (' + g('leite') + '), a ricota (' + g('ricota') + ') e o sal (' + g('salmd') + ').</li></ul>', timers: [{ id: 'mandioca', label: 'Mandioca', secs: 900 }] },
        { id: 'frango', title: 'Cozinhar e desfiar o frango', body: '<ul><li>Frango em pedaços grandes, com água pela metade, na pressão por <b>10 minutos</b>. Desfie com dois garfos.</li><li>Guarde 1 concha do caldo.</li></ul>', timers: [{ id: 'frango', label: 'Frango', secs: 600 }] },
        { id: 'recheio', title: 'Recheio', body: '<ul><li>Óleo (' + g('oleo') + '), cebola até ficar macia (4 minutos) e alho por 1 minuto.</li><li>Tomate até desmanchar, 5 minutos. Frango desfiado, sal (' + g('salfr') + '), o caldo guardado e o cheiro-verde. Deixe úmido, não seco.</li></ul>', timers: [{ id: 'recheio', label: 'Recheio', secs: 540 }] },
        { id: 'monta', title: 'Montar e gratinar', body: '<ul><li>Recheio no fundo do refratário, purê por cima, alisado com a espátula' + (q.mussarela ? ', mussarela (' + g('mussarela') + ')' : q.parmesao ? ', parmesão (' + g('parmesao') + ')' : '') + '.</li><li>Forno a 220 °C por <b>20 minutos</b>, até dourar.</li>' + FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 a 15 min' }, { f: 'Assar', T: 220, r: 'cb', min: '15 min' }, { f: 'Gratinar', T: 220, r: 'c', min: 'os últimos 5 min' }], { grade: 'do meio' }) + '</ul>', timers: [{ id: 'forno', label: 'Forno', secs: 1200 }] }
      ];
    },
    eatLabel: 'Escondidinho consumido', of: 'escondidinho pronto', defaultEat: 450,
    notes: ['Mandioca congelada (ubi kayu beku) dos mercados da Malásia já vem limpa e cozinha mais rápido.', 'Monta na véspera e vai ao forno no dia: congela bem em marmitas.'],
    verse: 'Pv 31.15 e 1Co 10.31: preparar o alimento da casa é serviço, e a mesa pode glorificar a Deus.'
  });

  const MOQUECA = dishOf({
    id: 'moqueca', per: 1000,
    meta: { cat: 'Brasileiro', tipo: 'Peixes', ativo: 25, pas: 30, main: ['Peixe branco'], eq: 'Panela larga com tampa' },
    title: 'Moqueca de peixe',
    lede: 'Peixe firme em camadas com cebola, tomate e pimentão, leite de coco e um fio de dendê, abafado sem mexer. Na Malásia: ikan kurau, tenggiri ou siakap, e o óleo de palma vermelho (minyak sawit merah) no lugar do dendê.',
    amount: { label: 'Peixe em postas', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'gord', label: 'Gordura', choices: [{ id: 'dende', label: 'Dendê (sawit merah)' }, { id: 'azeite', label: 'Azeite' }], def: 'dende' },
      { id: 'coco', label: 'Leite de coco', choices: [{ id: 'cheio', label: 'Santan 200 ml' }, { id: 'meio', label: 'Metade + água' }], def: 'cheio' }
    ],
    servings: c => Math.max(1, Math.round(c.q.peixe / 200)),
    ing: [
      { id: 'peixe', name: 'Peixe branco firme (ikan kurau, tenggiri ou siakap)', q: 1000, loss: 0.2, n: NUT.peixebranco, sub: 'postas de 3 cm' },
      { id: 'limao', name: 'Suco de limão (limau nipis)', q: 40, n: NUT.limao },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'cebola', name: 'Cebola', q: 300, loss: 0.4, n: NUT.cebola, sub: 'em rodelas' },
      { id: 'tomate', name: 'Tomate', q: 400, loss: 0.3, n: NUT.tomate, sub: 'em rodelas' },
      { id: 'pimentao', name: 'Pimentões (vermelho e amarelo)', q: 300, loss: 0.3, n: NUT.pimentao, sub: 'em tiras' },
      { id: 'santan', name: 'Leite de coco (santan)', q: o => o.coco === 'cheio' ? 200 : 100, n: NUT.santan },
      { id: 'aguacoco', name: 'Água', q: 100, when: o => o.coco === 'meio', loss: 0.5, moist: 100, n: {} },
      { id: 'dende', name: 'Óleo de palma vermelho (dendê)', q: 18, when: o => o.gord === 'dende', n: NUT.dende, oil: true, h: g => H.csopa(g, 13) },
      { id: 'azeite', name: 'Azeite', q: 18, when: o => o.gord === 'azeite', n: NUT.azeite, oil: true, h: g => H.csopa(g, 13) },
      { id: 'coentro', name: 'Coentro (daun ketumbar)', q: 25, n: NUT.coentro },
      { id: 'sal', name: 'Sal', q: 3, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) }
    ],
    steps: c => {
      const q = c.q, g = c.g, gd = q.dende ? 'o dendê (' + g('dende') + ')' : 'o azeite (' + g('azeite') + ')';
      return [
        { id: 'marina', title: 'Marinar', body: '<ul><li>Peixe (' + g('peixe') + ') com limão, alho amassado e o sal (' + g('sal') + '). <b>15 minutos</b> na geladeira.</li></ul>', timers: [{ id: 'marina', label: 'Marinada', secs: 900 }] },
        { id: 'camadas', title: 'Camadas', body: '<ul><li>Na panela fria, metade da cebola, do tomate e do pimentão. O peixe por cima, sem empilhar muito. O resto dos legumes e metade do coentro.</li></ul>' },
        { id: 'abafa', title: 'Abafar', body: '<ul><li>Regue com o leite de coco (' + g('santan') + ')' + (q.aguacoco ? ' e a água' : '') + ' e ' + gd + '.</li><li>Tampe, fogo médio até ferver e depois baixo por <b>15 minutos</b>. Não mexa: balance a panela.</li></ul>', timers: [{ id: 'abafa', label: 'Abafado', secs: 900 }] },
        { id: 'fim', title: 'Finalizar', body: '<ul><li>Prove o caldo, coentro por cima. Sirva com arroz e, se quiser, pirão feito com o caldo.</li></ul>' }
      ];
    },
    eatLabel: 'Moqueca consumida', of: 'moqueca pronta, com caldo', defaultEat: 400,
    notes: ['O leite de coco (santan) tem gordura saturada: “Metade + água” corta pela metade e o caldo continua cheiroso.'],
    verse: 'Mt 14.19,20: Jesus tomou os peixes, deu graças e todos comeram e se fartaram. A mesa farta é dádiva do Pai.'
  });

  const PICADINHO = dishOf({
    id: 'picadinho', per: 1000,
    meta: { cat: 'Brasileiro', tipo: 'Carnes', ativo: 30, pas: 40, main: ['Carne bovina magra'], eq: 'Panela de pressão' },
    title: 'Picadinho de carne com legumes',
    lede: 'Carne magra em cubos pequenos, selada e cozida na pressão com cenoura, batata e vagem. Base: 1 kg de carne para 5 porções.',
    amount: { label: 'Carne magra crua', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'carne', label: 'Carne', choices: [{ id: 'boi', label: 'Boi (topside)' }, { id: 'bufalo', label: 'Búfalo (carabeef)' }], def: 'boi' },
      { id: 'panela', label: 'Panela', choices: [{ id: 'pressao', label: 'Pressão' }, { id: 'comum', label: 'Panela comum' }], def: 'pressao' }
    ],
    servings: c => Math.max(1, Math.round(c.q.carne / 200)),
    ing: [
      { id: 'carne', name: 'Carne magra (daging lembu ou kerbau)', q: 1000, loss: 0.3, n: (o) => o.carne === 'bufalo' ? NUT.bufalo : NUT.boi, sub: 'cubos de 1,5 cm, sem gordura aparente' },
      { id: 'cebola', name: 'Cebola', q: 200, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'alho', name: 'Alho', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'tomate', name: 'Tomate', q: 300, loss: 0.3, n: NUT.tomate },
      { id: 'paprica', name: 'Páprica doce', q: 5, n: NUT.paprica, h: g => H.ccha(g, 2.5) },
      { id: 'cenoura', name: 'Cenoura', q: 300, loss: 0.1, n: NUT.cenoura, sub: 'em cubos' },
      { id: 'batata', name: 'Batata', q: 400, loss: 0.05, n: NUT.batata, sub: 'em cubos' },
      { id: 'vagem', name: 'Vagem (kacang buncis)', q: 200, loss: 0.1, n: NUT.vagem, sub: 'em pedaços de 3 cm' },
      { id: 'oleo', name: 'Óleo', q: 23, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'sal', name: 'Sal', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água', q: 400, loss: 0.6, moist: 100, n: {} },
      { id: 'cheiro', name: 'Cheiro-verde', q: 20, n: NUT.salsinha }
    ],
    steps: c => {
      const g = c.g, pr = c.o.panela === 'pressao';
      return [
        { id: 'sela', title: 'Selar', body: '<ul><li>Seque a carne. Óleo (' + g('oleo') + ') bem quente e sele em levas de até 300 g, sem mexer no primeiro minuto.</li></ul>' },
        { id: 'refoga', title: 'Refogar', body: '<ul><li>Cebola e alho na mesma panela, 3 minutos, raspando o fundo. Tomate e páprica até desmanchar.</li></ul>', timers: [{ id: 'refoga', label: 'Refogado', secs: 300 }] },
        pr ? { id: 'pressao', title: 'Pressão', body: '<ul><li>Carne de volta, sal (' + g('sal') + ') e água (' + g('agua') + '). <b>15 minutos</b> de pressão. Solte a pressão.</li><li>Cenoura, batata e vagem, mais <b>4 minutos</b> de pressão.</li></ul>', timers: [{ id: 'carne', label: 'Carne', secs: 900 }, { id: 'legumes', label: 'Legumes', secs: 240 }] }
          : { id: 'comum', title: 'Cozinhar', body: '<ul><li>Carne de volta, sal e água. Tampe e cozinhe em fogo baixo <b>50 minutos</b>.</li><li>Legumes e mais <b>15 minutos</b>.</li></ul>', timers: [{ id: 'carne', label: 'Carne', secs: 3000 }, { id: 'legumes', label: 'Legumes', secs: 900 }] },
        { id: 'fim', title: 'Finalizar', body: '<ul><li>Caldo ralo? Ferva destampado 5 minutos. Cheiro-verde por cima.</li></ul>' }
      ];
    },
    eatLabel: 'Picadinho consumido', of: 'picadinho pronto', defaultEat: 400,
    notes: ['Topside (batang pinang) ou o carabeef indiano congelado dão um picadinho magro e barato.'],
    verse: 'Ec 9.7: come com alegria o teu pão. O trabalho do dia e a refeição simples são dons de Deus.'
  });

  MX.brasil = {
    feijao: { main: 'feijao', macro: false },
    escondidinho: { main: 'frango', lev: { mandioca: [0.5, 1.5], oleo: [0.3, 1], ricota: [0.5, 1.5] } },
    moqueca: { main: 'peixe', macro: false },
    picadinho: { main: 'carne', lev: { batata: [0.5, 2], oleo: [0.3, 1] } }
  };
  splitFamily({
    id: 'brasil', family: 'Cozinha brasileira',
    meta: { cat: 'Brasileiro', tipo: 'Feijão, escondidinho, moqueca, picadinho', ativo: 30, pas: 40, main: ['Feijão', 'Frango', 'Peixe', 'Carne'], eq: 'Panela de pressão' },
    menuDesc: 'Feijão carioca, escondidinho de frango com mandioca, moqueca de peixe e picadinho com legumes.',
    lede: 'Quatro pratos de casa do Brasil, no peso do programa de saúde e com o que se acha na Malásia. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'feijao', label: 'Feijão carioca caseiro', short: 'Feijão', desc: 'Pressão, refogado de alho e cebola.', r: FEIJAO },
      { id: 'escondidinho', label: 'Escondidinho de frango com mandioca', short: 'Escondidinho', desc: 'Purê de mandioca com ricota, gratinado.', r: ESCONDIDINHO },
      { id: 'moqueca', label: 'Moqueca de peixe', short: 'Moqueca', desc: 'Abafada, com santan e sawit merah.', r: MOQUECA },
      { id: 'picadinho', label: 'Picadinho de carne com legumes', short: 'Picadinho', desc: 'Carne magra, cenoura, batata e vagem.', r: PICADINHO }
    ]
  }, [
 {
  "id": "feijao",
  "family": "Feijão carioca caseiro",
  "v": [
   "feijao"
  ],
  "base": [
   "Feijão carioca",
   "Cebola e alho",
   "Louro",
   "Sal"
  ]
 },
 {
  "id": "escondidinho",
  "family": "Escondidinho de frango com mandioca",
  "v": [
   "escondidinho"
  ],
  "base": [
   "Mandioca (purê)",
   "Frango desfiado",
   "Tomate e cebola"
  ]
 },
 {
  "id": "moqueca",
  "family": "Moqueca de peixe",
  "v": [
   "moqueca"
  ],
  "base": [
   "Peixe branco firme",
   "Leite de coco",
   "Tomate, cebola e pimentões",
   "Coentro"
  ]
 },
 {
  "id": "picadinho",
  "family": "Picadinho de carne com legumes",
  "v": [
   "picadinho"
  ],
  "base": [
   "Carne em cubos",
   "Cebola, alho e tomate",
   "Legumes (cenoura, batata, vagem)"
  ]
 }
]);
})();
