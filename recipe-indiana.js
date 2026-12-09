/* RECEITA: indiana — família Cozinha indiana · v01 · motor v06.2 · 2026-12-08 */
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

  /* Índia: tandoori chicken, palak paneer, chana masala e rajma. */
  const TANDOORI = dishOf({
    id: 'tandoori', per: 1000,
    meta: { cat: 'Indiano', tipo: 'Frango', ativo: 20, pas: 400, main: ['Frango'], eq: 'Forno, air fryer ou tawa' },
    title: 'Tandoori chicken',
    lede: 'Duas marinadas: primeiro limão, sal e pimenta kashmiri; depois iogurte drenado com gengibre, alho e masalas, de 6 a 12 horas. Forno bem quente, sem fritar. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Frango cru (murgh)', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'peca', label: 'Peça', choices: [{ id: 'peito', label: 'Peito' }, { id: 'coxa', label: 'Coxa sem pele' }], def: 'peito' },
      { id: 'forno', label: 'Onde assar', choices: [{ id: 'forno', label: 'Forno' }, { id: 'airfryer', label: 'Air fryer' }, { id: 'tawa', label: 'Tawa (frigideira)' }], def: 'forno' }
    ],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Frango (murgh)', q: 1000, loss: 0.25, n: o => o.peca === 'coxa' ? NUT.coxa : NUT.frango, sub: 'pedaços grandes com cortes fundos' },
      { id: 'limao', name: 'Suco de limão (nimbu)', q: 30, n: NUT.limao },
      { id: 'sal', name: 'Sal (namak)', q: 3, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'kashmiri', name: 'Pimenta kashmiri (kashmiri lal mirch)', q: 10, n: NUT.pimentapo, h: g => H.ccha(g, 2.5), sub: 'cor sem muita ardência' },
      { id: 'iogurte', name: 'Iogurte drenado (hung curd)', q: 200, n: NUT.iogurtedrenado, eaten: 0.7 },
      { id: 'alho', name: 'Alho (lahsun)', q: 25, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'gengibre', name: 'Gengibre (adrak)', q: 20, n: NUT.gengibre },
      { id: 'haldi', name: 'Haldi', q: 2, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'garam', name: 'Garam masala', q: 5, n: NUT.garammasala, h: g => H.ccha(g, 2) },
      { id: 'jeera', name: 'Cominho em pó (jeera)', q: 3, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'dhania', name: 'Coentro em pó (dhania)', q: 3, n: NUT.dhania, h: g => H.ccha(g, 2) },
      { id: 'methi', name: 'Kasuri methi', q: 2, n: NUT.oregano, h: g => H.csopa(g, 1) },
      { id: 'oleo', name: 'Óleo de mostarda ou comum (tel)', q: 15, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'cebola', name: 'Cebola em rodelas para servir (pyaz)', q: 150, n: NUT.cebola }
    ],
    steps: c => {
      const g = c.g, f = c.o.forno;
      return [
        { id: 'm1', title: 'Primeira marinada', body: '<ul><li>Cortes fundos no frango (' + g('frango') + '). Esfregue limão, sal (' + g('sal') + ') e metade da kashmiri. <b>30 minutos</b>.</li></ul>', timers: [{ id: 'm1', label: 'Marinada 1', secs: 1800 }] },
        { id: 'm2', title: 'Segunda marinada', body: '<ul><li>Iogurte drenado (' + g('iogurte') + ') com alho e gengibre amassados, o resto da kashmiri, haldi, garam masala, jeera, dhania, methi esfregado entre as mãos e o óleo (' + g('oleo') + ').</li><li>Frango bem coberto, <b>6 a 12 horas</b> na geladeira.</li></ul>', timers: [{ id: 'm2', label: 'Marinada 2', secs: 21600 }] },
        f === 'forno' ? { id: 'asa', title: 'Forno', body: '<ul><li>Tire da geladeira 20 minutos antes. Grade sobre assadeira, forno no máximo (250 °C) por <b>20 minutos</b>, vire, mais 8. Grill 3 minutos para tostar.</li>' + FORNO([{ f: 'Pré-aquecer', T: 250, r: 'cb', min: '15 a 20 min' }, { f: 'Primeiro lado', T: 250, r: 'cb', min: '20 min' }, { f: 'Virar e assar', T: 250, r: 'cb', min: '8 min' }, { f: 'Tostar (grill)', T: 250, r: 'c', min: '3 min' }], { grade: 'do meio para cima' }) + '</ul>', timers: [{ id: 'a1', label: 'Primeiro lado', secs: 1200 }, { id: 'a2', label: 'Segundo lado', secs: 480 }] }
          : f === 'airfryer' ? { id: 'asa', title: 'Air fryer', body: '<ul><li>200 °C por <b>18 minutos</b>, virando na metade, em levas.</li></ul>', timers: [{ id: 'a1', label: 'Air fryer', secs: 1080 }] }
          : { id: 'asa', title: 'Tawa', body: '<ul><li>Tawa bem quente, tampada, <b>6 minutos</b> de cada lado em fogo médio; destampe no fim para tostar.</li></ul>', timers: [{ id: 'a1', label: 'Tawa', secs: 720 }] },
        { id: 'serve', title: 'Servir', body: '<ul><li>Com a cebola (' + g('cebola') + '), limão e chutney de hortelã.</li></ul>' }
      ];
    },
    eatLabel: 'Tandoori consumido', of: 'frango assado', defaultEat: 220,
    fine: ['Da marinada de iogurte, o cartão conta 70%: o resto fica na grade.'],
    verse: '1Co 10.31: quer comais, quer bebais, ou façais outra qualquer coisa, fazei tudo para a glória de Deus.'
  });

  const PALAK = dishOf({
    id: 'palakpaneer', per: 400,
    meta: { cat: 'Indiano', tipo: 'Vegetariano', ativo: 30, pas: 15, main: ['Palak', 'Paneer'], eq: 'Kadai e liquidificador' },
    title: 'Palak paneer',
    lede: 'Espinafre branqueado e batido com pimenta verde, refogado com cebola, tomate, alho e gengibre, e cubos de paneer. Sem creme: um pouco de iogurte no fim. Base: 400 g de paneer e 800 g de espinafre para 4 porções.',
    amount: { label: 'Paneer', min: 200, max: 1600, step: 100, def: 400, unit: 'g', ticks: ['200 g', '800 g', '1,6 kg'], presets: [{ label: '400 g · 4 porções', amount: 400 }, { label: '800 g', amount: 800 }] },
    options: [{ id: 'proteina', label: 'Proteína', choices: [{ id: 'paneer', label: 'Paneer caseiro' }, { id: 'tofu', label: 'Tofu firme' }], def: 'paneer' }],
    servings: c => Math.max(1, Math.round(c.q.paneer / 100)),
    ing: [
      { id: 'paneer', name: 'Paneer (ou tofu firme)', q: 400, n: o => o.proteina === 'tofu' ? NUT.tofu : NUT.paneer, sub: c => c.o.proteina === 'tofu' ? 'tofu firme (taukua) em cubos' : 'faça no cartão Ricota · Paneer; em cubos' },
      { id: 'palak', name: 'Espinafre (palak, bayam)', q: 800, loss: 0.35, n: NUT.palak, sub: 'folhas, sem talos grossos' },
      { id: 'pimenta', name: 'Pimenta verde (hari mirch)', q: 10, n: NUT.pimentaverde, h: g => H.un(g, 5, 'pimenta', 'pimentas') },
      { id: 'cebola', name: 'Cebola (pyaz)', q: 200, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'tomate', name: 'Tomate (tamatar)', q: 200, loss: 0.3, n: NUT.tomate },
      { id: 'alho', name: 'Alho (lahsun)', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'gengibre', name: 'Gengibre (adrak)', q: 15, n: NUT.gengibre },
      { id: 'oleo', name: 'Óleo (tel)', q: 18, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'jeera', name: 'Cominho em grão (jeera)', q: 3, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'garam', name: 'Garam masala', q: 3, n: NUT.garammasala, h: g => H.ccha(g, 2) },
      { id: 'methi', name: 'Kasuri methi', q: 2, n: NUT.oregano },
      { id: 'iogurte', name: 'Iogurte (dahi), no lugar do creme', q: 100, n: NUT.iogurte },
      { id: 'sal', name: 'Sal (namak)', q: 1.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'branqueia', title: 'Branquear o palak', body: '<ul><li>Água fervendo, espinafre (' + g('palak') + ') por <b>2 minutos</b>. Direto para água gelada: mantém o verde.</li><li>Bata com a pimenta verde e um pouco da água gelada até virar purê.</li></ul>', timers: [{ id: 'branq', label: 'Branquear', secs: 120 }] },
        { id: 'tadka', title: 'Refogado', body: '<ul><li>Kadai, óleo (' + g('oleo') + '), jeera até chiar. Cebola até dourar, <b>6 minutos</b>; alho e gengibre por 1 minuto; tomate até desmanchar.</li></ul>', timers: [{ id: 'tadka', label: 'Refogado', secs: 480 }] },
        { id: 'junta', title: 'Juntar', body: '<ul><li>Purê de palak e sal (' + g('sal') + '). Fogo baixo <b>5 minutos</b>, sem tampar (tampar escurece).</li><li>Paneer (' + g('paneer') + '), garam masala e methi. Mais 3 minutos.</li></ul>', timers: [{ id: 'junta', label: 'Palak', secs: 300 }] },
        { id: 'fim', title: 'Finalizar', body: '<ul><li>Desligue e misture o iogurte (' + g('iogurte') + ') batido. Com o fogo ligado ele talha.</li></ul>' }
      ];
    },
    eatLabel: 'Palak paneer consumido', of: 'palak paneer pronto', defaultEat: 350,
    notes: ['Bayam (espinafre local) serve; o “Chinese spinach” também. Paneer: cartão Ricota, variação Paneer.'],
    verse: 'Is 55.2: comei o que é bom, e a vossa alma se deleite com a gordura. O melhor alimento aponta para a fartura da graça.'
  });

  const legumeOf = kind => dishOf({
    id: kind, per: 500,
    meta: { cat: 'Indiano', tipo: 'Leguminosas', ativo: 30, pas: 40, main: [kind === 'chana' ? 'Grão-de-bico' : 'Rajma'], eq: 'Panela de pressão' },
    title: kind === 'chana' ? 'Chana masala' : 'Rajma',
    lede: kind === 'chana' ? 'Grão-de-bico de molho e na pressão, depois no masala de cebola dourada, tomate e especiarias. Um saquinho de chá preto no cozimento escurece como no Punjab. Base: 500 g de chana seca para 8 porções.'
      : 'Feijão vermelho de molho, na pressão até ficar cremoso, e cozido no masala de cebola e tomate até engrossar. Para comer com arroz (rajma chawal). Base: 500 g de rajma seca para 8 porções.',
    amount: { label: kind === 'chana' ? 'Grão-de-bico seco' : 'Rajma seca', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 8 porções', amount: 500 }, { label: '1 kg · congelar', amount: 1000 }] },
    options: [{ id: 'pic', label: 'Picância', choices: [{ id: 'suave', label: 'Suave' }, { id: 'media', label: 'Média' }, { id: 'forte', label: 'Forte' }], def: 'media' }],
    servings: c => Math.max(1, Math.round(c.q.leg / 62.5)),
    ing: [
      { id: 'leg', name: kind === 'chana' ? 'Grão-de-bico (kabuli chana)' : 'Feijão vermelho (rajma)', q: 500, n: kind === 'chana' ? NUT.grao : NUT.rajma, moist: 11, loss: -1.3, sub: 'de molho 8 a 12 h' },
      kind === 'chana' ? { id: 'cha', name: 'Saquinho de chá preto', q: 2, n: {}, noMass: true, noNutri: true, sub: 'só para a cor; sai antes de servir' } : null,
      { id: 'cebola', name: 'Cebola (pyaz)', q: 300, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'tomate', name: 'Tomate (tamatar)', q: 400, loss: 0.3, n: NUT.tomate, sub: 'batido' },
      { id: 'alho', name: 'Alho (lahsun)', q: 25, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'gengibre', name: 'Gengibre (adrak)', q: 20, n: NUT.gengibre },
      { id: 'mirch', name: 'Pimenta verde (hari mirch)', q: o => ({ suave: 0, media: 10, forte: 20 })[o.pic], n: NUT.pimentaverde, h: g => H.un(g, 5, 'pimenta', 'pimentas') },
      { id: 'oleo', name: 'Óleo (tel)', q: 36, n: NUT.oleo, oil: true, sub: '5 ml por porção', h: g => H.ml(g, OIL_DENS) },
      { id: 'jeera', name: 'Cominho em grão (jeera)', q: 4, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'haldi', name: 'Haldi', q: 2, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'lal', name: 'Pimenta em pó (lal mirch)', q: o => ({ suave: 2, media: 4, forte: 7 })[o.pic], n: NUT.pimentapo, h: g => H.ccha(g, 2.5) },
      { id: 'dhania', name: 'Coentro em pó (dhania)', q: 6, n: NUT.dhania, h: g => H.ccha(g, 2) },
      { id: 'masala', name: kind === 'chana' ? 'Chana masala em pó' : 'Garam masala', q: kind === 'chana' ? 12 : 5, n: NUT.garammasala, h: g => H.ccha(g, 2), sub: kind === 'chana' ? 'confira o rótulo: algumas marcas têm sal' : '' },
      { id: 'methi', name: 'Kasuri methi', q: 2, n: NUT.oregano },
      { id: 'sal', name: 'Sal (namak)', q: 6, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água (pani)', q: 1500, loss: 0.7, moist: 100, n: {} },
      { id: 'coentro', name: 'Coentro fresco (hara dhania)', q: 20, n: NUT.coentro },
      { id: 'limao', name: 'Suco de limão (nimbu)', q: kind === 'chana' ? 20 : 0, n: NUT.limao }
    ].filter(Boolean),
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'molho', title: 'Molho', body: '<ul><li>' + g('leg') + ' de molho em bastante água por <b>8 a 12 horas</b> (geladeira, no calor). Descarte a água.</li></ul>' },
        { id: 'pressao', title: 'Pressão', body: '<ul><li>Pressão com a água (' + g('agua') + '), o haldi e metade do sal' + (q.cha ? ', e os saquinhos de chá' : '') + '. ' + (kind === 'chana' ? '<b>15 minutos</b>' : '<b>20 minutos</b>: rajma tem que ficar cremosa por dentro') + ' depois do apito. Deixe a pressão sair sozinha.' + (q.cha ? ' Tire os saquinhos.' : '') + '</li></ul>', timers: [{ id: 'pressao', label: 'Pressão', secs: kind === 'chana' ? 900 : 1200 }] },
        { id: 'masala', title: 'Masala', body: '<ul><li>Kadai, óleo (' + g('oleo') + '), jeera até chiar. Cebola (' + g('cebola') + ') até dourar bem, <b>10 minutos</b>.</li><li>Alho, gengibre' + (q.mirch ? ' e pimenta verde' : '') + ' por 1 minuto. Lal mirch, dhania e ' + (kind === 'chana' ? 'chana masala' : 'garam masala') + ' com 2 colheres de água, 30 segundos.</li><li>Tomate até a gordura soltar nas bordas, <b>6 minutos</b>.</li></ul>', timers: [{ id: 'cebola', label: 'Cebola', secs: 600 }, { id: 'tomate', label: 'Tomate', secs: 360 }] },
        { id: 'junta', title: 'Juntar e engrossar', body: '<ul><li>' + (kind === 'chana' ? 'Grão' : 'Rajma') + ' com a água do cozimento no masala, o resto do sal e o methi. Fogo baixo <b>15 minutos</b>; amasse uma concha na lateral para engrossar.</li><li>Coentro' + (q.limao ? ' e limão' : '') + ' no fim.</li></ul>', timers: [{ id: 'junta', label: 'Engrossar', secs: 900 }] }
      ];
    },
    eatLabel: (kind === 'chana' ? 'Chana' : 'Rajma') + ' consumido', of: (kind === 'chana' ? 'chana masala' : 'rajma') + ' pronto', defaultEat: 280,
    notes: ['Congela bem em marmitas por até 3 meses.'],
    verse: kind === 'chana' ? 'Dn 1.12,15: dez dias de legumes e água, e Daniel e seus amigos pareceram mais robustos. Deus sustenta com o simples.' : 'Mt 6.11: o pão nosso de cada dia dá-nos hoje. Cada refeição é resposta de oração.'
  });
  const CHANA = legumeOf('chana'), RAJMA = legumeOf('rajma');

  MX.indiana = {
    tandoori: { main: 'frango', macro: false },
    palakpaneer: { main: 'paneer', lev: { oleo: [0.3, 1], iogurte: [0.5, 2] } },
    chana: { main: 'leg', macro: false },
    rajma: { main: 'leg', macro: false }
  };
  splitFamily({
    id: 'indiana', family: 'Cozinha indiana',
    meta: { cat: 'Indiano', tipo: 'Tandoori, palak paneer, chana masala, rajma', ativo: 30, pas: 40, main: ['Frango', 'Paneer', 'Grão-de-bico', 'Rajma'], eq: 'Kadai, forno e pressão' },
    menuDesc: 'Tandoori chicken, palak paneer, chana masala e rajma.',
    lede: 'Quatro clássicos do norte da Índia, com 5 ml de óleo por porção e sem creme. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'tandoori', label: 'Tandoori chicken', short: 'Tandoori', desc: 'Duas marinadas, forno bem quente.', r: TANDOORI },
      { id: 'palakpaneer', label: 'Palak paneer', short: 'Palak paneer', desc: 'Espinafre batido, paneer, sem creme.', r: PALAK },
      { id: 'chana', label: 'Chana masala', short: 'Chana masala', desc: 'Grão-de-bico no masala de cebola e tomate.', r: CHANA },
      { id: 'rajma', label: 'Rajma', short: 'Rajma', desc: 'Feijão vermelho cremoso.', r: RAJMA }
    ]
  }, [
 {
  "id": "tandoori",
  "family": "Tandoori chicken",
  "v": [
   "tandoori"
  ],
  "base": [
   "Frango",
   "Iogurte drenado",
   "Alho e gengibre",
   "Pimenta kashmiri e garam masala"
  ]
 },
 {
  "id": "palakpaneer",
  "family": "Palak paneer",
  "v": [
   "palakpaneer"
  ],
  "base": [
   "Espinafre (palak)",
   "Paneer (ou tofu)",
   "Cebola, alho e gengibre"
  ]
 },
 {
  "id": "chana",
  "family": "Chana masala",
  "v": [
   "chana"
  ],
  "base": [
   "Grão-de-bico",
   "Cebola e tomate",
   "Alho e gengibre",
   "Chana masala"
  ]
 },
 {
  "id": "rajma",
  "family": "Rajma",
  "v": [
   "rajma"
  ],
  "base": [
   "Feijão vermelho (rajma)",
   "Cebola e tomate",
   "Alho e gengibre",
   "Masalas"
  ]
 }
]);
})();
