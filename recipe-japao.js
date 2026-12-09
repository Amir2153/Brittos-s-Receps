/* RECEITA: japao — família Cozinha japonesa · v01 · motor v06.2 · 2026-12-08 */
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

  /* Japão: oyakodon, peixe teriyaki e missoshiru com tofu. Sem mirin e sem saquê: açúcar e vinagre de arroz no lugar. */
  const OYAKO = dishOf({
    id: 'oyakodon', per: 1000,
    meta: { cat: 'Japonês', tipo: 'Frango', ativo: 25, pas: 20, main: ['Frango', 'Ovos', 'Arroz japonês'], eq: 'Frigideira com tampa' },
    title: 'Oyakodon',
    lede: '“Pai e filho”: frango e cebola cozidos num caldo leve e adocicado, com ovo mole por cima, sobre arroz japonês. Shoyu na medida da meta de sódio. Base: 1 kg de frango para 5 tigelas.',
    amount: { label: 'Frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 tigelas', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'arroz', label: 'Arroz', choices: [{ id: 'com', label: 'Na tigela' }, { id: 'sem', label: 'À parte (não conta)' }], def: 'com' },
      { id: 'peca', label: 'Peça', choices: [{ id: 'peito', label: 'Peito' }, { id: 'coxa', label: 'Coxa sem pele' }], def: 'peito' }
    ],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Frango', q: 1000, loss: 0.25, n: o => o.peca === 'coxa' ? NUT.coxa : NUT.frango, sub: 'em pedaços de 2 cm' },
      { id: 'cebola', name: 'Cebola', q: 400, loss: 0.4, n: NUT.cebola, sub: 'em meias-luas finas' },
      { id: 'ovos', name: 'Ovos', q: 300, n: NUT.ovo, h: g => H.un(g, 50, 'ovo', 'ovos'), sub: 'batidos de leve' },
      { id: 'agua', name: 'Água (caldo)', q: 400, loss: 0.5, moist: 100, n: {} },
      { id: 'shoyu', name: 'Shoyu', q: 18, n: NUT.shoyu, sub: 'pouco, pela meta de sódio', h: g => H.csopa(g, 16) },
      { id: 'acucar', name: 'Açúcar (no lugar do mirin)', q: 15, n: NUT.acucar, h: g => H.csopa(g, 12) },
      { id: 'gengibre', name: 'Gengibre ralado', q: 10, n: NUT.gengibre },
      { id: 'arroz', name: 'Arroz japonês cru', q: 400, when: o => o.arroz === 'com', n: NUT.arrozjapones, moist: 12, loss: -1.25 },
      { id: 'cebolinha', name: 'Cebolinha (daun bawang)', q: 20, n: NUT.cebolinha }
    ],
    steps: c => {
      const q = c.q, g = c.g, s = [];
      if (q.arroz) s.push({ id: 'arroz', title: 'Arroz', body: '<ul><li>Lave ' + g('arroz') + ' de arroz até a água clarear. Panela elétrica ou 1,2 vez de água, ferveu, tampado em fogo mínimo por <b>15 minutos</b> e descanso de 10.</li></ul>', timers: [{ id: 'arroz', label: 'Arroz', secs: 900 }] });
      s.push({ id: 'caldo', title: 'Caldo e cebola', body: '<ul><li>Frigideira com água (' + g('agua') + '), shoyu (' + g('shoyu') + '), açúcar e gengibre. Ferva e junte a cebola, <b>3 minutos</b>.</li></ul>', timers: [{ id: 'cebola', label: 'Cebola', secs: 180 }] });
      s.push({ id: 'frango', title: 'Frango', body: '<ul><li>Frango no caldo, tampe e cozinhe <b>' + (c.o.peca === 'coxa' ? '8' : '6') + ' minutos</b> em fogo médio, virando uma vez.</li></ul>', timers: [{ id: 'frango', label: 'Frango', secs: c.o.peca === 'coxa' ? 480 : 360 }] });
      s.push({ id: 'ovo', title: 'Ovo', body: '<ul><li>Faça em levas de 1 ou 2 tigelas. Despeje dois terços do ovo em círculo, tampe <b>1 minuto</b>; o resto do ovo, mais 30 segundos. Tem que ficar mole.</li></ul>', timers: [{ id: 'ovo', label: 'Ovo', secs: 90 }] });
      s.push({ id: 'serve', title: 'Servir', body: '<ul><li>' + (q.arroz ? 'Arroz na tigela e o frango com ovo deslizado por cima' : 'Frango com ovo sobre o arroz') + ', com o caldo. Cebolinha.</li></ul>' });
      return s;
    },
    eatLabel: 'Oyakodon consumido', of: 'tigela pronta', defaultEat: 550,
    notes: ['Ovo mole: use ovos frescos e de boa procedência (ovos com selo de inspeção do DVS).'],
    verse: 'Sl 128.2,3: do trabalho das tuas mãos comerás; feliz serás. A mesa da família é bênção do Senhor.'
  });

  const TERIYAKI = dishOf({
    id: 'teriyaki', per: 1000,
    meta: { cat: 'Japonês', tipo: 'Peixes', ativo: 20, pas: 10, main: ['Peixe'], eq: 'Frigideira antiaderente' },
    title: 'Peixe teriyaki',
    lede: 'Filé selado na frigideira e laqueado no molho teriyaki feito na hora: shoyu, açúcar, gengibre e um fio de vinagre de arroz, sem mirin. Base: 1 kg de peixe para 5 porções.',
    amount: { label: 'Filé de peixe cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'tenggiri', label: 'Tenggiri (cavala)' }, { id: 'salmao', label: 'Salmão' }, { id: 'branco', label: 'Peixe branco' }], def: 'tenggiri' }],
    servings: c => Math.max(1, Math.round(c.q.peixe / 200)),
    ing: [
      { id: 'peixe', name: 'Filé de peixe', q: 1000, loss: 0.2, n: o => o.peixe === 'salmao' ? NUT.salmao : o.peixe === 'branco' ? NUT.peixebranco : NUT.tenggiri, sub: c => c.o.peixe === 'tenggiri' ? 'ikan tenggiri em postas finas' : c.o.peixe === 'salmao' ? 'com pele' : 'kurau ou siakap' },
      { id: 'amido', name: 'Amido de milho (para selar)', q: 10, n: NUT.amido, h: g => H.csopa(g, 8) },
      { id: 'oleo', name: 'Óleo', q: 12, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'shoyu', name: 'Shoyu', q: 25, n: NUT.shoyu, eaten: 0.85, h: g => H.csopa(g, 16) },
      { id: 'acucar', name: 'Açúcar', q: 20, n: NUT.acucar, eaten: 0.85, h: g => H.csopa(g, 12) },
      { id: 'vinagre', name: 'Vinagre de arroz', q: 10, n: NUT.vinagre },
      { id: 'gengibre', name: 'Gengibre ralado', q: 15, n: NUT.gengibre },
      { id: 'alho', name: 'Alho', q: 5, n: NUT.alho },
      { id: 'agua', name: 'Água', q: 60, loss: 0.9, moist: 100, n: {} },
      { id: 'gergelim', name: 'Gergelim', q: 10, n: NUT.gergelim },
      { id: 'cebolinha', name: 'Cebolinha', q: 15, n: NUT.cebolinha }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'molho', title: 'Molho', body: '<ul><li>Shoyu (' + g('shoyu') + '), açúcar (' + g('acucar') + '), vinagre, gengibre, alho e água num copo. Mexa até dissolver.</li></ul>' },
        { id: 'sela', title: 'Selar', body: '<ul><li>Peixe (' + g('peixe') + ') bem seco, polvilhado com o amido. Óleo (' + g('oleo') + ') em fogo médio-alto.</li><li>' + (c.o.peixe === 'salmao' ? 'Pele para baixo, ' : '') + '<b>3 minutos</b>, vire, mais 2.</li></ul>', timers: [{ id: 'sela', label: 'Selar', secs: 300 }] },
        { id: 'laca', title: 'Laquear', body: '<ul><li>Tire o excesso de óleo com papel. Molho na frigideira, fogo médio, regando o peixe com a colher até o molho ficar brilhante e grosso, <b>2 minutos</b>.</li><li>Gergelim e cebolinha por cima.</li></ul>', timers: [{ id: 'laca', label: 'Laquear', secs: 120 }] }
      ];
    },
    eatLabel: 'Peixe consumido', of: 'peixe laqueado', defaultEat: 200,
    fine: ['Do molho, o cartão conta 85%: um pouco fica na frigideira.'],
    notes: ['Se você já tem o tarê do cartão Salmão, use 60 g dele no lugar do molho.'],
    verse: 'Mt 7.9,10: se o filho pedir um peixe, lhe dará uma cobra? Quanto mais o Pai que está nos céus dará boas coisas aos que lhe pedirem.'
  });

  const MISSO = dishOf({
    id: 'missoshiru', per: 300,
    meta: { cat: 'Japonês', tipo: 'Sopas', ativo: 10, pas: 10, main: ['Tofu', 'Missô'], eq: 'Panela' },
    title: 'Missoshiru com tofu',
    lede: 'Sopa de missô com tofu, cogumelo shiitake e cebolinha. Missô na medida da meta de sódio e sem dashi em pó: o shiitake e o gengibre dão o fundo. Base: 300 g de tofu para 4 tigelas.',
    amount: { label: 'Tofu firme', min: 150, max: 1200, step: 50, def: 300, unit: 'g', ticks: ['150 g', '600 g', '1,2 kg'], presets: [{ label: '300 g · 4 tigelas', amount: 300 }, { label: '600 g', amount: 600 }] },
    options: [
      { id: 'caldo', label: 'Caldo', choices: [{ id: 'shiitake', label: 'Shiitake e gengibre' }, { id: 'dashi', label: 'Dashi em pó' }], def: 'shiitake' },
      { id: 'wakame', label: 'Wakame', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Com' }], def: 'sem' }
    ],
    servings: c => Math.max(1, Math.round(c.q.tofu / 75)),
    ing: [
      { id: 'tofu', name: 'Tofu firme (taukua) ou macio', q: 300, n: NUT.tofu, sub: 'em cubos de 1,5 cm' },
      { id: 'agua', name: 'Água', q: 1000, loss: 0.1, moist: 100, n: {} },
      { id: 'shiitake', name: 'Shiitake fresco ou seco hidratado', q: 100, n: NUT.cogumelo, sub: 'fatiado' },
      { id: 'gengibre', name: 'Gengibre em lâminas', q: 5, n: NUT.gengibre, eaten: 0 },
      { id: 'dashi', name: 'Dashi em pó', q: 3, when: o => o.caldo === 'dashi', n: NUT.hondashi, h: g => H.ccha(g, 3) },
      { id: 'misso', name: 'Missô (shiro ou awase)', q: 40, n: NUT.misso, h: g => H.csopa(g, 18) },
      { id: 'wakame', name: 'Wakame seca', q: 4, when: o => o.wakame === 'com', n: { kcal: 45, carb: 9, prot: 3, fat: 0.6, fiber: 0.5, na: 3600, ca: 150, mg: 107 }, moist: 10, loss: -6 },
      { id: 'cebolinha', name: 'Cebolinha', q: 20, n: NUT.cebolinha }
    ],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'caldo', title: 'Caldo', body: '<ul><li>Água (' + g('agua') + ') com o shiitake e o gengibre. Ferva e deixe em fogo baixo <b>8 minutos</b>.' + (q.dashi ? ' Junte o dashi (' + g('dashi') + ').' : '') + ' Tire o gengibre.</li></ul>', timers: [{ id: 'caldo', label: 'Caldo', secs: 480 }] },
        { id: 'tofu', title: 'Tofu' + (q.wakame ? ' e wakame' : ''), body: '<ul><li>Tofu (' + g('tofu') + ')' + (q.wakame ? ' e wakame (' + g('wakame') + ')' : '') + ' no caldo, <b>2 minutos</b> sem ferver forte.</li></ul>', timers: [{ id: 'tofu', label: 'Tofu', secs: 120 }] },
        { id: 'misso', title: 'Missô', body: '<ul><li>Desligue. Dissolva o missô (' + g('misso') + ') numa concha com caldo e volte para a panela. Missô não ferve: perde aroma.</li><li>Cebolinha na tigela.</li></ul>' }
      ];
    },
    eatLabel: 'Missoshiru consumido', of: 'sopa pronta', defaultEat: 330,
    notes: ['Missô (Hikari, Marukome) nos mercados japoneses de KL e na Jaya Grocer.'],
    verse: 'Sl 34.8: provai e vede que o Senhor é bom. Até a tigela simples de sopa lembra o cuidado diário de Deus.'
  });

  MX.japao = {
    oyakodon: { main: 'frango', free: ['arroz', 'ovos'], lev: { arroz: [0.5, 1.5], ovos: [0.5, 1.5] } },
    teriyaki: { main: 'peixe', lev: { oleo: [0.3, 1], acucar: [0.5, 1] } },
    missoshiru: { main: 'tofu', lev: { shiitake: [0.5, 2] } }
  };
  splitFamily({
    id: 'japao', family: 'Cozinha japonesa',
    meta: { cat: 'Japonês', tipo: 'Oyakodon, teriyaki, missoshiru', ativo: 20, pas: 15, main: ['Frango', 'Peixe', 'Tofu'], eq: 'Frigideira e panela' },
    menuDesc: 'Oyakodon, peixe teriyaki e missoshiru com tofu.',
    lede: 'Três pratos japoneses de casa, sem mirin e sem saquê, com o shoyu e o missô na medida da meta de sódio. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'oyakodon', label: 'Oyakodon', short: 'Oyakodon', desc: 'Frango, cebola e ovo mole sobre arroz.', r: OYAKO },
      { id: 'teriyaki', label: 'Peixe teriyaki', short: 'Teriyaki', desc: 'Selado e laqueado no molho da hora.', r: TERIYAKI },
      { id: 'missoshiru', label: 'Missoshiru com tofu', short: 'Missoshiru', desc: 'Sopa de missô com tofu e shiitake.', r: MISSO }
    ]
  }, [
 {
  "id": "oyakodon",
  "family": "Oyakodon",
  "v": [
   "oyakodon"
  ],
  "base": [
   "Frango",
   "Ovos",
   "Cebola",
   "Caldo de shoyu"
  ]
 },
 {
  "id": "teriyaki",
  "family": "Peixe teriyaki",
  "v": [
   "teriyaki"
  ],
  "base": [
   "Filé de peixe",
   "Molho teriyaki (shoyu, açúcar, vinagre)"
  ]
 },
 {
  "id": "missoshiru",
  "family": "Missoshiru com tofu",
  "v": [
   "missoshiru"
  ],
  "base": [
   "Missô",
   "Caldo",
   "Tofu"
  ]
 }
]);
})();
