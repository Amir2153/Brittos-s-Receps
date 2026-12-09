/* RECEITA: orientemedio — família Cozinha do Oriente Médio · v01 · motor v06.2 · 2026-12-08 */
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

  /* Oriente Médio: shawarma de frango, kafta, homus e tabule com grão-de-bico. */
  const SHAWARMA = dishOf({
    id: 'shawarma', per: 1000,
    meta: { cat: 'Oriente Médio', tipo: 'Frango', ativo: 20, pas: 150, main: ['Peito de frango'], eq: 'Forno ou air fryer' },
    title: 'Shawarma de frango',
    lede: 'Frango marinado no iogurte com limão, cominho, páprica, cúrcuma e canela, assado em forno bem quente e fatiado fino, com molho de tahine. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [optPao('Pão sírio ou roti'), { id: 'forno', label: 'Onde assar', choices: [{ id: 'forno', label: 'Forno' }, { id: 'airfryer', label: 'Air fryer' }], def: 'forno' }],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Peito de frango', q: 1000, loss: 0.25, n: NUT.frango, sub: 'em filés finos' },
      { id: 'iogurte', name: 'Iogurte natural (marinada)', q: 150, n: NUT.iogurte, eaten: 0.6 },
      { id: 'limao', name: 'Suco de limão', q: 40, n: NUT.limao },
      { id: 'alho', name: 'Alho', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'cominho', name: 'Cominho em pó', q: 5, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'paprica', name: 'Páprica', q: 5, n: NUT.paprica, h: g => H.ccha(g, 2.5) },
      { id: 'curcuma', name: 'Cúrcuma (kunyit)', q: 2, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'canela', name: 'Canela em pó', q: 1, n: NUT.canela, h: () => 'uma pitada' },
      { id: 'dhania', name: 'Coentro em pó', q: 3, n: NUT.dhania, h: g => H.ccha(g, 2) },
      { id: 'pimenta', name: 'Pimenta-do-reino', q: 1, n: NUT.pimentareino },
      { id: 'sal', name: 'Sal', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'azeite', name: 'Azeite', q: 15, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'cebola', name: 'Cebola (assada junto)', q: 200, loss: 0.5, n: NUT.cebola, sub: 'em gomos' },
      { id: 'tahine', name: 'Tahine (molho)', q: 40, n: NUT.tahine },
      { id: 'iogmolho', name: 'Iogurte (molho)', q: 100, n: NUT.iogurte },
      { id: 'pepino', name: 'Pepino e tomate para servir', q: 300, n: NUT.pepino },
      paoIng('pao', 'Pão sírio ou roti', 400)
    ],
    steps: c => {
      const g = c.g, af = c.o.forno === 'airfryer';
      return [
        { id: 'marina', title: 'Marinar', body: '<ul><li>Iogurte (' + g('iogurte') + '), limão, alho amassado, as especiarias, sal (' + g('sal') + ') e metade do azeite. Frango (' + g('frango') + ') bem envolvido.</li><li><b>2 horas</b> na geladeira (até a noite seguinte).</li></ul>', timers: [{ id: 'marina', label: 'Marinada', secs: 7200 }] },
        af ? { id: 'asa', title: 'Air fryer', body: '<ul><li>200 °C por <b>14 minutos</b>, virando na metade, com a cebola. Em levas, sem amontoar.</li></ul>', timers: [{ id: 'asa', label: 'Air fryer', secs: 840 }] }
          : { id: 'asa', title: 'Forno', body: '<ul><li>Assadeira com a cebola embaixo e o frango por cima, regado com o resto do azeite. 230 °C por <b>20 minutos</b>; 3 minutos no grill para tostar as bordas.</li>' + FORNO([{ f: 'Pré-aquecer', T: 230, r: 'cb', min: '15 min' }, { f: 'Assar', T: 230, r: 'cb', min: '20 min' }, { f: 'Tostar as bordas (grill)', T: 230, r: 'c', min: '3 min' }], { grade: 'do meio' }) + '</ul>', timers: [{ id: 'asa', label: 'Forno', secs: 1200 }] },
        { id: 'molho', title: 'Molho de tahine', body: '<ul><li>Tahine (' + g('tahine') + ') com o iogurte do molho, 1 colher de limão e água até ficar cremoso.</li></ul>' },
        { id: 'fatia', title: 'Fatiar e servir', body: '<ul><li>Descanse 5 minutos e fatie fino. Sirva com pepino, tomate e o molho' + (c.q.pao ? ', no pão' : '') + '.</li></ul>' }
      ];
    },
    eatLabel: 'Shawarma consumido', of: 'frango com molho e salada', defaultEat: 380,
    fine: ['Da marinada de iogurte, o cartão conta 60%: o resto fica na assadeira.'],
    verse: 'Lc 24.30,31: Jesus tomou o pão, abençoou-o e o partiu, e os olhos deles se abriram. A mesa comum é lugar de comunhão.'
  });

  const KAFTA = dishOf({
    id: 'kafta', per: 1000,
    meta: { cat: 'Oriente Médio', tipo: 'Carnes', ativo: 30, pas: 20, main: ['Carne moída'], eq: 'Grelha, air fryer ou forno' },
    title: 'Kafta de carne',
    lede: 'Carne moída com cebola ralada espremida, salsinha, hortelã e especiarias, moldada em espetinhos (lidi satay) e grelhada. Base: 1 kg de carne para umas 15 kaftas.',
    amount: { label: 'Carne moída crua', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 15 kaftas', amount: 1000 }, { label: '2 kg · congelar', amount: 2000 }] },
    options: [
      { id: 'carne', label: 'Carne', choices: [{ id: 'magra', label: 'Moída magra' }, { id: 'comum', label: 'Moída comum' }], def: 'magra' },
      { id: 'preparo', label: 'Onde grelhar', choices: [{ id: 'airfryer', label: 'Air fryer' }, { id: 'forno', label: 'Forno' }, { id: 'grelha', label: 'Grelha ou bifeteira' }], def: 'airfryer' }
    ],
    servings: c => Math.max(1, Math.round(c.q.carne / 200)),
    ing: [
      { id: 'carne', name: 'Carne moída (daging kisar)', q: 1000, loss: 0.25, n: o => o.carne === 'magra' ? NUT.boi : NUT.carnemoida },
      { id: 'cebola', name: 'Cebola ralada e espremida', q: 150, loss: 0.4, n: NUT.cebola },
      { id: 'salsinha', name: 'Salsinha', q: 40, n: NUT.salsinha },
      { id: 'hortela', name: 'Hortelã (daun pudina)', q: 15, n: NUT.hortela },
      { id: 'alho', name: 'Alho', q: 10, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'cominho', name: 'Cominho em pó', q: 4, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'canela', name: 'Canela em pó', q: 1.5, n: NUT.canela, h: g => H.ccha(g, 2.5) },
      { id: 'pimenta', name: 'Pimenta-do-reino e pimenta-da-jamaica', q: 2, n: NUT.pimentareino, h: g => H.ccha(g, 2.5) },
      { id: 'sal', name: 'Sal', q: 3, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'azeite', name: 'Azeite para pincelar', q: 10, n: NUT.azeite, oil: true },
      { id: 'iogurte', name: 'Iogurte drenado para servir', q: 200, n: NUT.iogurtedrenado }
    ],
    tiles: c => [{ k: 'Rende', v: '≈ ' + nf0.format(Math.max(1, Math.round((c.q.carne || 0) * 1.2 / 80))) + ' kaftas', s: c.serv + ' porções de ≈ ' + nf0.format(c.portion) + ' g' }, { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.protP) + ' g de proteína · ' + nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => {
      const g = c.g, p = c.o.preparo;
      return [
        { id: 'massa', title: 'Massa', body: '<ul><li>Rale a cebola e esprema no pano: água fora, senão a kafta cai do espeto.</li><li>Pique salsinha e hortelã bem fino. Misture tudo com a carne e o sal (' + g('sal') + ') e sove <b>2 minutos</b>, até grudar.</li><li>Geladeira por <b>30 minutos</b>: firma.</li></ul>', timers: [{ id: 'gela', label: 'Geladeira', secs: 1800 }] },
        { id: 'molda', title: 'Moldar', body: '<ul><li>Bolas de 80 g, apertadas em volta do espeto em charuto de 12 cm, com a mão molhada. Pincele o azeite (' + g('azeite') + ').</li></ul>' },
        p === 'airfryer' ? { id: 'grelha', title: 'Air fryer', body: '<ul><li>200 °C por <b>10 minutos</b>, virando na metade.</li></ul>', timers: [{ id: 'g', label: 'Air fryer', secs: 600 }] }
          : p === 'forno' ? { id: 'grelha', title: 'Forno', body: '<ul><li>Grade sobre assadeira, 240 °C por <b>12 minutos</b> e 2 minutos de grill.</li>' + FORNO([{ f: 'Pré-aquecer', T: 240, r: 'cb', min: '15 min' }, { f: 'Assar', T: 240, r: 'cb', min: '12 min' }, { f: 'Grill', T: 240, r: 'c', min: '2 min' }], { grade: 'do meio para cima' }) + '</ul>', timers: [{ id: 'g', label: 'Forno', secs: 720 }] }
          : { id: 'grelha', title: 'Grelha', body: '<ul><li>Bem quente, <b>3 minutos</b> de cada um dos 4 lados.</li></ul>', timers: [{ id: 'g', label: 'Grelha', secs: 720 }] },
        { id: 'serve', title: 'Servir', body: '<ul><li>Com iogurte (' + g('iogurte') + '), homus, tabule ou arroz.</li></ul>' }
      ];
    },
    eatLabel: 'Kafta consumida', of: 'kafta grelhada com iogurte', defaultEat: 230,
    notes: ['Congele cruas, já nos espetos, separadas por papel-manteiga.'],
    verse: 'Dt 8.10: comerás, e te fartarás, e louvarás o Senhor teu Deus pela boa terra que te deu.'
  });

  const HOMUS = dishOf({
    id: 'homus', per: 250,
    meta: { cat: 'Oriente Médio', tipo: 'Leguminosas', ativo: 20, pas: 40, main: ['Grão-de-bico'], eq: 'Panela de pressão e processador' },
    title: 'Homus caseiro',
    lede: 'Grão-de-bico cozido até desmanchar, batido quente com tahine, limão, alho e água gelada: fica liso e aerado. Base: 250 g de grão seco para cerca de 6 porções de 110 g.',
    amount: { label: 'Grão-de-bico seco', min: 125, max: 1000, step: 125, def: 250, unit: 'g', ticks: ['125 g', '500 g', '1 kg'], presets: [{ label: '250 g · 6 porções', amount: 250 }, { label: '500 g', amount: 500 }] },
    options: [{ id: 'bica', label: 'Bicarbonato no cozimento', choices: [{ id: 'com', label: 'Com (fica mais liso)' }, { id: 'sem', label: 'Sem' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.q.grao / 42)),
    ing: [
      { id: 'grao', name: 'Grão-de-bico seco (kabuli chana)', q: 250, n: NUT.grao, moist: 10, loss: -1.2, sub: '12 h de molho' },
      { id: 'bica', name: 'Bicarbonato de sódio', q: 2, when: o => o.bica === 'com', n: NUT.bicarb, moist: 0, eaten: 0.15, noMass: true, sub: 'vai embora quase todo com a água' },
      { id: 'tahine', name: 'Tahine', q: 60, n: NUT.tahine, h: g => H.csopa(g, 15) },
      { id: 'limao', name: 'Suco de limão', q: 50, n: NUT.limao },
      { id: 'alho', name: 'Alho', q: 8, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'cominho', name: 'Cominho em pó', q: 1, n: NUT.cominho },
      { id: 'sal', name: 'Sal', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água gelada', q: 80, moist: 100, n: {} },
      { id: 'azeite', name: 'Azeite por cima', q: 12, n: NUT.azeite, oil: true },
      { id: 'paprica', name: 'Páprica por cima', q: 1, n: NUT.paprica }
    ],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'molho', title: 'Molho', body: '<ul><li>Grão (' + g('grao') + ') coberto de água por <b>12 horas</b> (geladeira). Escorra.</li></ul>' },
        { id: 'pressao', title: 'Cozinhar até desmanchar', body: '<ul><li>Pressão com água limpa' + (q.bica ? ' e o bicarbonato (' + g('bica') + ')' : '') + ', <b>25 minutos</b>. Tem que amassar entre os dedos sem esforço.</li><li>Escorra e lave' + (q.bica ? ' bem (tira o gosto do bicarbonato)' : '') + '. Se quiser, esfregue para soltar as cascas.</li></ul>', timers: [{ id: 'pressao', label: 'Pressão', secs: 1500 }] },
        { id: 'bate', title: 'Bater', body: '<ul><li>Primeiro tahine (' + g('tahine') + '), limão, alho e sal (' + g('sal') + ') por 1 minuto, até clarear.</li><li>Grão ainda morno e cominho. Bata <b>3 minutos</b>, juntando a água gelada (' + g('agua') + ') aos poucos.</li></ul>', timers: [{ id: 'bate', label: 'Processador', secs: 180 }] },
        { id: 'serve', title: 'Servir', body: '<ul><li>No prato, faça um sulco com a colher, azeite (' + g('azeite') + ') e páprica.</li></ul>' }
      ];
    },
    eatLabel: 'Homus consumido', of: 'homus pronto', defaultEat: 110,
    notes: ['Dura 4 dias na geladeira, coberto com um fio de azeite.'],
    verse: 'Pv 15.17: melhor é um prato de hortaliças onde há amor. A mesa simples, partilhada em paz, é riqueza.'
  });

  const TABULE = dishOf({
    id: 'tabule', per: 150,
    meta: { cat: 'Oriente Médio', tipo: 'Saladas', ativo: 25, pas: 20, main: ['Triguilho', 'Grão-de-bico'], eq: 'Tigela' },
    title: 'Tabule com grão-de-bico',
    lede: 'Muita salsinha e hortelã, triguilho hidratado, tomate, pepino e grão-de-bico, com limão e azeite. Prato frio e fresco para o calor. Base: 150 g de triguilho para 5 porções.',
    amount: { label: 'Triguilho (bulgur) seco', min: 75, max: 600, step: 25, def: 150, unit: 'g', ticks: ['75 g', '300 g', '600 g'], presets: [{ label: '150 g · 5 porções', amount: 150 }, { label: '300 g', amount: 300 }] },
    options: [{ id: 'grao', label: 'Grão-de-bico', choices: [{ id: 'seco', label: 'Seco, cozinho em casa' }, { id: 'pronto', label: 'Já cozido' }], def: 'seco' }],
    servings: c => Math.max(1, Math.round(c.q.triguilho / 30)),
    ing: [
      { id: 'triguilho', name: 'Triguilho fino (bulgur)', q: 150, n: NUT.triguilho, moist: 9, loss: -1.2 },
      { id: 'grao', name: 'Grão-de-bico seco', q: 150, when: o => o.grao === 'seco', n: NUT.grao, moist: 10, loss: -1.2, sub: 'de molho e cozido' },
      { id: 'graoc', name: 'Grão-de-bico cozido e escorrido', q: 330, when: o => o.grao === 'pronto', n: (() => { const o = {}; Object.keys(NUT.grao).forEach(k => { o[k] = NUT.grao[k] / 2.2; }); o.na = 240; return o; })(), moist: 60, sub: 'de lata: lave bem' },
      { id: 'salsinha', name: 'Salsinha', q: 150, n: NUT.salsinha, sub: 'picada bem fino' },
      { id: 'hortela', name: 'Hortelã', q: 30, n: NUT.hortela },
      { id: 'tomate', name: 'Tomate', q: 300, n: NUT.tomate, sub: 'em cubinhos, sem as sementes' },
      { id: 'pepino', name: 'Pepino (timun)', q: 200, n: NUT.pepino, sub: 'em cubinhos' },
      { id: 'cebola', name: 'Cebola roxa ou cebolinha', q: 60, n: NUT.cebola },
      { id: 'limao', name: 'Suco de limão', q: 80, n: NUT.limao },
      { id: 'azeite', name: 'Azeite', q: 22, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'sal', name: 'Sal', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'pimenta', name: 'Pimenta síria ou do reino', q: 1, n: NUT.pimentareino }
    ],
    steps: c => {
      const q = c.q, g = c.g, s = [];
      if (q.grao) s.push({ id: 'grao', title: 'Grão-de-bico', body: '<ul><li>' + g('grao') + ' de molho por 12 horas e cozido na pressão por <b>20 minutos</b> (firme, não desmanchando). Escorra e esfrie.</li></ul>', timers: [{ id: 'grao', label: 'Pressão', secs: 1200 }] });
      s.push({ id: 'trigo', title: 'Hidratar o triguilho', body: '<ul><li>Triguilho (' + g('triguilho') + ') coberto com água fria, <b>20 minutos</b>. Esprema bem numa peneira.</li></ul>', timers: [{ id: 'trigo', label: 'Triguilho', secs: 1200 }] });
      s.push({ id: 'pica', title: 'Picar', body: '<ul><li>Salsinha e hortelã bem secas antes de picar, senão viram pasta. Tomate, pepino e cebola em cubinhos.</li></ul>' });
      s.push({ id: 'mistura', title: 'Temperar', body: '<ul><li>Tudo na tigela com limão, azeite (' + g('azeite') + '), sal (' + g('sal') + ') e pimenta. <b>15 minutos</b> na geladeira antes de servir.</li></ul>', timers: [{ id: 'gela', label: 'Geladeira', secs: 900 }] });
      return s;
    },
    eatLabel: 'Tabule consumido', of: 'tabule pronto', defaultEat: 250,
    notes: ['Triguilho (bulgur) nas lojas árabes e turcas de KL ou nos importados; quinoa cozida substitui.'],
    verse: 'Gn 1.11,12: a terra produziu relva, ervas que dão semente; e viu Deus que isso era bom.'
  });

  MX.orientemedio = {
    shawarma: { main: 'frango', free: ['pao', 'pepino'], lev: { azeite: [0.3, 1], tahine: [0.5, 1.5], pao: [0, 1.5] } },
    kafta: { main: 'carne', free: ['iogurte'], macro: false },
    homus: { main: 'grao', lev: { tahine: [0.5, 1.2], azeite: [0, 1] } },
    tabule: { main: 'triguilho', free: ['grao', 'graoc'], lev: { grao: [0.5, 2], graoc: [0.5, 2], azeite: [0.3, 1] } }
  };
  splitFamily({
    id: 'orientemedio', family: 'Cozinha do Oriente Médio',
    meta: { cat: 'Oriente Médio', tipo: 'Shawarma, kafta, homus, tabule', ativo: 25, pas: 40, main: ['Frango', 'Carne moída', 'Grão-de-bico'], eq: 'Forno e processador' },
    menuDesc: 'Shawarma de frango, kafta de carne, homus caseiro e tabule com grão-de-bico.',
    lede: 'Quatro pratos do Oriente Médio, assados e frescos, sem fritura. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'shawarma', label: 'Shawarma de frango', short: 'Shawarma', desc: 'Marinado no iogurte, assado, molho de tahine.', r: SHAWARMA },
      { id: 'kafta', label: 'Kafta de carne', short: 'Kafta', desc: 'No espeto, com salsinha e hortelã.', r: KAFTA },
      { id: 'homus', label: 'Homus caseiro', short: 'Homus', desc: 'Liso, batido quente com tahine.', r: HOMUS },
      { id: 'tabule', label: 'Tabule com grão-de-bico', short: 'Tabule', desc: 'Salada fria de ervas e triguilho.', r: TABULE }
    ]
  }, [
 {
  "id": "shawarma",
  "family": "Shawarma de frango",
  "v": [
   "shawarma"
  ],
  "base": [
   "Frango",
   "Marinada de iogurte, limão e especiarias",
   "Molho de tahine"
  ]
 },
 {
  "id": "kafta",
  "family": "Kafta de carne",
  "v": [
   "kafta"
  ],
  "base": [
   "Carne moída",
   "Cebola",
   "Salsinha e hortelã",
   "Cominho e canela"
  ]
 },
 {
  "id": "homus",
  "family": "Homus",
  "v": [
   "homus"
  ],
  "base": [
   "Grão-de-bico",
   "Tahine",
   "Limão",
   "Alho"
  ]
 },
 {
  "id": "tabule",
  "family": "Tabule com grão-de-bico",
  "v": [
   "tabule"
  ],
  "base": [
   "Triguilho",
   "Salsinha e hortelã",
   "Tomate",
   "Limão e azeite"
  ]
 }
]);
})();
