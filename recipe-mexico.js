/* RECEITA: mexico — família Cozinha mexicana · v01 · motor v06.2 · 2026-12-08 */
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

  /* México: fajitas de frango, burrito bowl de carne, tacos de peixe e feijão refrito leve. */
  const FAJITAS = dishOf({
    id: 'fajitas', per: 1000,
    meta: { cat: 'Mexicano', tipo: 'Frango', ativo: 25, pas: 30, main: ['Peito de frango', 'Pimentões'], eq: 'Frigideira grande ou chapa' },
    title: 'Fajitas de frango',
    lede: 'Tiras de frango marinadas no limão com cominho e páprica defumada, pimentões e cebola roxa na chapa bem quente. Servir com roti caseiro ou wrap. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [optPao('Tortilha (wrap)'), { id: 'guaca', label: 'Guacamole', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Com' }], def: 'com' }],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Peito de frango', q: 1000, loss: 0.25, n: NUT.frango, sub: 'em tiras de 1 cm' },
      { id: 'limao', name: 'Suco de limão (limau nipis)', q: 40, n: NUT.limao },
      { id: 'alho', name: 'Alho', q: 10, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'cominho', name: 'Cominho em pó', q: 4, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'paprica', name: 'Páprica defumada', q: 6, n: NUT.paprica, h: g => H.ccha(g, 2.5) },
      { id: 'pimenta', name: 'Pimenta em pó (cili serbuk)', q: 2, n: NUT.pimentapo, h: g => H.ccha(g, 2.5) },
      { id: 'oregano', name: 'Orégano', q: 2, n: NUT.oregano },
      { id: 'sal', name: 'Sal', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'oleo', name: 'Óleo', q: 23, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'pimentao', name: 'Pimentões (vermelho, amarelo e verde)', q: 450, loss: 0.3, n: NUT.pimentao, sub: 'em tiras' },
      { id: 'cebola', name: 'Cebola roxa (bawang merah besar)', q: 250, loss: 0.4, n: NUT.cebola, sub: 'em meias-luas' },
      { id: 'coentro', name: 'Coentro', q: 15, n: NUT.coentro },
      { id: 'abacate', name: 'Abacate', q: 250, when: o => o.guaca === 'com', n: NUT.abacate, sub: 'para o guacamole, com limão e coentro' },
      { id: 'tomate', name: 'Tomate (guacamole)', q: 100, when: o => o.guaca === 'com', n: NUT.tomate },
      paoIng('wrap', 'Tortilha (wrap ou roti)', 400)
    ],
    verdicts: c => c.o.pao === 'com' ? [{ cls: 'warn', pill: 'Wrap pronto tem sal', title: 'O wrap pesa no sódio', desc: 'Roti caseiro sem sal (cartão Roti) deixa a porção bem abaixo da meta.' }] : [],
    steps: c => {
      const q = c.q, g = c.g;
      const s = [
        { id: 'marina', title: 'Marinar', body: '<ul><li>Frango (' + g('frango') + ') com limão, alho, cominho, páprica, pimenta, orégano, sal (' + g('sal') + ') e metade do óleo. <b>30 minutos</b> na geladeira (até 8 h).</li></ul>', timers: [{ id: 'marina', label: 'Marinada', secs: 1800 }] },
        { id: 'legumes', title: 'Pimentões na chapa', body: '<ul><li>Frigideira bem quente com o resto do óleo. Pimentões e cebola por <b>5 minutos</b>, mexendo pouco: devem tostar nas bordas e continuar firmes. Reserve.</li></ul>', timers: [{ id: 'leg', label: 'Pimentões', secs: 300 }] },
        { id: 'frango', title: 'Frango', body: '<ul><li>Na mesma frigideira, frango em camada única (em levas), <b>3 minutos</b> de cada lado.</li><li>Legumes de volta, 1 minuto, coentro por cima.</li></ul>', timers: [{ id: 'fr', label: 'Frango', secs: 360 }] }
      ];
      if (q.abacate) s.push({ id: 'guaca', title: 'Guacamole', body: '<ul><li>Abacate (' + g('abacate') + ') amassado com tomate picado, um pouco de limão, coentro e cebola. Sem sal: o frango já tem.</li></ul>' });
      s.push({ id: 'serve', title: 'Servir', body: '<ul><li>' + (q.wrap ? 'Aqueça as tortilhas 20 segundos de cada lado na frigideira seca.' : 'Com roti caseiro ou wrap à parte, ou sobre arroz.') + '</li></ul>' });
      return s;
    },
    eatLabel: 'Fajitas consumidas', of: 'recheio pronto' , defaultEat: 330,
    notes: ['Páprica defumada e cominho: nas lojas indianas e em qualquer hipermercado.'],
    verse: 'At 14.17: Deus não ficou sem testemunho, dando chuvas e estações frutíferas, enchendo de mantimento e alegria o coração.'
  });

  const BOWL = dishOf({
    id: 'bowl', per: 1000,
    meta: { cat: 'Mexicano', tipo: 'Carnes', ativo: 40, pas: 60, main: ['Carne bovina', 'Arroz', 'Feijão'], eq: 'Frigideira, panela de arroz e pressão' },
    title: 'Burrito bowl de carne',
    lede: 'Tigela de burrito sem tortilha: arroz com limão e coentro, feijão, carne temperada, milho, pico de gallo, alface e iogurte no lugar do creme azedo. Base: 1 kg de carne para 5 tigelas.',
    amount: { label: 'Carne crua', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 tigelas', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [{ id: 'carne', label: 'Carne', choices: [{ id: 'tiras', label: 'Em tiras (topside)' }, { id: 'moida', label: 'Moída magra' }], def: 'tiras' }],
    servings: c => Math.max(1, Math.round(c.q.carne / 200)),
    ing: [
      { id: 'carne', name: 'Carne bovina magra', q: 1000, loss: 0.28, n: NUT.boi, sub: c => c.o.carne === 'moida' ? 'moída' : 'em tiras finas' },
      { id: 'cominho', name: 'Cominho em pó', q: 5, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'paprica', name: 'Páprica defumada', q: 8, n: NUT.paprica, h: g => H.ccha(g, 2.5) },
      { id: 'pimenta', name: 'Pimenta em pó', q: 3, n: NUT.pimentapo, h: g => H.ccha(g, 2.5) },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'sal', name: 'Sal da carne', q: 1.7, n: NUT.sal, moist: 0, key: true },
      { id: 'oleo', name: 'Óleo', q: 23, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'arroz', name: 'Arroz basmati cru', q: 400, n: NUT.basmati, moist: 12, loss: -1.25 },
      { id: 'salarroz', name: 'Sal do arroz', q: 1, n: NUT.sal, moist: 0 },
      { id: 'feijao', name: 'Rajma ou feijão carioca seco', q: 200, n: NUT.rajma, moist: 11, loss: -1.4, sub: 'de molho na véspera' },
      { id: 'milho', name: 'Milho verde (jagung manis)', q: 300, n: NUT.milho, sub: 'congelado ou da espiga' },
      { id: 'tomate', name: 'Tomate (pico de gallo)', q: 300, n: NUT.tomate, sub: 'picado' },
      { id: 'cebola', name: 'Cebola roxa', q: 100, n: NUT.cebola, sub: 'picada fino' },
      { id: 'coentro', name: 'Coentro', q: 30, n: NUT.coentro },
      { id: 'limao', name: 'Suco de limão', q: 50, n: NUT.limao },
      { id: 'alface', name: 'Alface (romaine ou iceberg)', q: 200, n: NUT.alface },
      { id: 'iogurte', name: 'Iogurte drenado (no lugar do creme azedo)', q: 200, n: NUT.iogurtedrenado }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'feijao', title: 'Feijão (véspera e pressão)', body: '<ul><li>Feijão (' + g('feijao') + ') de molho na véspera. Pressão com água limpa, <b>20 minutos</b>, sem sal. Escorra.</li></ul>', timers: [{ id: 'feijao', label: 'Feijão', secs: 1200 }] },
        { id: 'arroz', title: 'Arroz com limão', body: '<ul><li>Arroz (' + g('arroz') + ') lavado, 1,5 vez de água e o sal (' + g('salarroz') + '). Ferveu, tampado em fogo mínimo por <b>12 minutos</b>; descanse 5.</li><li>Solte com metade do limão e metade do coentro.</li></ul>', timers: [{ id: 'arroz', label: 'Arroz', secs: 720 }] },
        { id: 'carne', title: 'Carne', body: '<ul><li>Carne (' + g('carne') + ') com cominho, páprica, pimenta, alho e sal (' + g('sal') + ').</li><li>Óleo (' + g('oleo') + ') em fogo alto, em levas, <b>4 minutos</b> por leva, até dourar.</li></ul>', timers: [{ id: 'carne', label: 'Carne', secs: 240 }] },
        { id: 'milho', title: 'Milho tostado e pico de gallo', body: '<ul><li>Milho na frigideira seca até tostar, 4 minutos.</li><li>Tomate, cebola, o resto do coentro e do limão: está pronto o pico de gallo.</li></ul>' },
        { id: 'monta', title: 'Montar as tigelas', body: '<ul><li>Arroz, feijão, carne, milho, pico de gallo, alface em tiras e uma colherada de iogurte (' + g('iogurte') + ' ao todo).</li></ul>' }
      ];
    },
    eatLabel: 'Tigela consumida', of: 'tigela montada', defaultEat: 600,
    notes: ['Monte as marmitas da semana sem a alface e o iogurte; junte na hora.'],
    verse: 'Sl 145.15,16: os olhos de todos esperam em ti, e tu lhes dás o alimento a seu tempo.'
  });

  const TACOS = dishOf({
    id: 'tacos', per: 1000,
    meta: { cat: 'Mexicano', tipo: 'Peixes', ativo: 30, pas: 20, main: ['Peixe branco'], eq: 'Frigideira ou forno' },
    title: 'Tacos de peixe',
    lede: 'Peixe branco com páprica e limão, grelhado (sem empanar), com salada crocante de repolho roxo e molho de iogurte com limão. Base: 1 kg de peixe para 5 porções.',
    amount: { label: 'Peixe branco cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [optPao('Tortilha', 'roti'), { id: 'preparo', label: 'Preparo', choices: [{ id: 'frig', label: 'Frigideira' }, { id: 'forno', label: 'Forno' }], def: 'frig' }],
    servings: c => Math.max(1, Math.round(c.q.peixe / 200)),
    ing: [
      { id: 'peixe', name: 'Peixe branco (ikan dori, kurau ou siakap)', q: 1000, loss: 0.2, n: NUT.peixebranco, sub: 'filés' },
      { id: 'paprica', name: 'Páprica defumada', q: 6, n: NUT.paprica, h: g => H.ccha(g, 2.5) },
      { id: 'cominho', name: 'Cominho em pó', q: 3, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'alho', name: 'Alho em pó', q: 3, n: NUT.alho, h: g => H.ccha(g, 3) },
      { id: 'limao', name: 'Suco de limão', q: 50, n: NUT.limao },
      { id: 'sal', name: 'Sal', q: 2, n: NUT.sal, moist: 0, key: true },
      { id: 'oleo', name: 'Óleo', q: 18, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'repolho', name: 'Repolho roxo', q: 300, n: NUT.repolho, sub: 'em tiras finas' },
      { id: 'cebola', name: 'Cebola roxa', q: 60, n: NUT.cebola },
      { id: 'coentro', name: 'Coentro', q: 20, n: NUT.coentro },
      { id: 'iogurte', name: 'Iogurte drenado', q: 200, n: NUT.iogurtedrenado, sub: 'com limão e uma pitada de pimenta' },
      paoIng('wrap', 'Tortilha (wrap ou roti)', 400)
    ],
    steps: c => {
      const q = c.q, g = c.g, forno = c.o.preparo === 'forno';
      return [
        { id: 'tempera', title: 'Temperar', body: '<ul><li>Peixe (' + g('peixe') + ') seco no papel, com páprica, cominho, alho em pó, metade do limão, sal (' + g('sal') + ') e metade do óleo. <b>10 minutos</b>.</li></ul>', timers: [{ id: 'tempera', label: 'Tempero', secs: 600 }] },
        { id: 'salada', title: 'Salada e molho', body: '<ul><li>Repolho com cebola, coentro e o resto do limão. Aperte com as mãos para amaciar.</li><li>Iogurte (' + g('iogurte') + ') com 1 colher de limão.</li></ul>' },
        forno ? { id: 'forno', title: 'Assar', body: '<ul><li>Assadeira untada com o resto do óleo, 220 °C por <b>10 a 12 minutos</b>. Lasque com o garfo.</li>' + FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 a 15 min' }, { f: 'Assar', T: 220, r: 'cb', min: '10 a 12 min' }], { grade: 'do meio' }) + '</ul>', timers: [{ id: 'forno', label: 'Forno', secs: 660 }] }
          : { id: 'frig', title: 'Grelhar', body: '<ul><li>Frigideira bem quente com o resto do óleo, <b>3 minutos</b> de cada lado, sem mexer. Lasque.</li></ul>', timers: [{ id: 'frig', label: 'Peixe', secs: 360 }] },
        { id: 'monta', title: 'Montar', body: '<ul><li>' + (q.wrap ? 'Tortilha aquecida, ' : '') + 'peixe, salada e molho por cima.</li></ul>' }
      ];
    },
    verdicts: c => c.o.pao === 'com' ? [{ cls: 'warn', pill: 'Tortilha pronta tem sal', title: 'A tortilha pesa no sódio', desc: 'Com roti caseiro sem sal, a porção fica bem abaixo da meta.' }] : [],
    eatLabel: 'Tacos consumidos', of: 'tacos montados', defaultEat: 400,
    notes: ['Ikan dori (pangasius) é o mais barato e fácil; kurau e siakap são mais firmes.'],
    verse: 'Jo 21.9,12: “Vinde, comei”, disse Jesus, com o peixe sobre as brasas. O Senhor ressuscitado serviu a mesa aos seus.'
  });

  const REFRITO = dishOf({
    id: 'refrito', per: 500,
    meta: { cat: 'Mexicano', tipo: 'Leguminosas', ativo: 20, pas: 60, main: ['Feijão carioca'], eq: 'Panela de pressão e frigideira' },
    title: 'Feijão refrito leve',
    lede: 'Feijão cozido e amassado na frigideira com cebola, alho, cominho e pimenta verde, com pouco óleo e o próprio caldo. Acompanha tacos, fajitas e ovos. Base: 500 g de feijão seco para 8 porções.',
    amount: { label: 'Feijão seco', min: 250, max: 2000, step: 250, def: 500, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g · 8 porções', amount: 500 }, { label: '1 kg', amount: 1000 }] },
    options: [{ id: 'textura', label: 'Textura', choices: [{ id: 'liso', label: 'Lisa' }, { id: 'rustica', label: 'Com pedaços' }], def: 'rustica' }],
    servings: c => Math.max(1, Math.round(c.q.feijao / 62.5)),
    ing: [
      { id: 'feijao', name: 'Feijão carioca seco (pinto beans)', q: 500, n: NUT.feijao, moist: 11, loss: -1.4, sub: 'de molho na véspera' },
      { id: 'cebola', name: 'Cebola', q: 150, loss: 0.5, n: NUT.cebola },
      { id: 'alho', name: 'Alho', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'pimenta', name: 'Pimenta verde (cili hijau)', q: 20, n: NUT.pimentaverde, h: g => H.un(g, 5, 'pimenta', 'pimentas') },
      { id: 'cominho', name: 'Cominho em pó', q: 4, n: NUT.cominho, h: g => H.ccha(g, 2) },
      { id: 'oleo', name: 'Óleo', q: 30, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'sal', name: 'Sal', q: 4.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'caldo', name: 'Caldo do cozimento', q: 400, loss: 0.5, moist: 100, n: {} },
      { id: 'limao', name: 'Suco de limão', q: 15, n: NUT.limao }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'feijao', title: 'Cozinhar', body: '<ul><li>Feijão (' + g('feijao') + ') de molho na véspera. Pressão com água limpa cobrindo 3 dedos, <b>25 minutos</b>, sem sal.</li><li>Escorra guardando o caldo.</li></ul>', timers: [{ id: 'feijao', label: 'Pressão', secs: 1500 }] },
        { id: 'refoga', title: 'Refogar', body: '<ul><li>Frigideira larga, óleo (' + g('oleo') + '), cebola picada até dourar (6 minutos), alho, pimenta e cominho por 1 minuto.</li></ul>', timers: [{ id: 'refoga', label: 'Refogado', secs: 420 }] },
        { id: 'amassa', title: 'Amassar', body: '<ul><li>Feijão e o sal (' + g('sal') + ') na frigideira. Amasse ' + (c.o.textura === 'liso' ? 'até ficar liso (ou use o mixer)' : 'deixando pedaços') + ', juntando caldo (' + g('caldo') + ') aos poucos.</li><li><b>5 minutos</b> mexendo até virar uma pasta cremosa. Limão no fim.</li></ul>', timers: [{ id: 'amassa', label: 'Amassar', secs: 300 }] }
      ];
    },
    eatLabel: 'Refrito consumido', of: 'feijão refrito pronto', defaultEat: 150,
    notes: ['Congela em porções. Na geladeira endurece: aqueça com um pouco de água.'],
    verse: 'Rt 2.14: “Achega-te para aqui, e come do pão.” A hospitalidade de Boaz aponta para a mesa farta do Redentor.'
  });

  MX.mexico = {
    fajitas: { main: 'frango', free: ['abacate', 'wrap'], own: { tomate: ['abacate'] }, lev: { oleo: [0.3, 1], abacate: [0, 1], pimentao: [0.5, 2], wrap: [0, 1.5] } },
    bowl: { main: 'carne', free: ['arroz', 'feijao', 'milho', 'iogurte'], own: { salarroz: ['arroz'] }, lev: { arroz: [0.5, 1.6], feijao: [0.5, 2], oleo: [0.3, 1], iogurte: [0.5, 2] } },
    tacos: { main: 'peixe', free: ['wrap', 'iogurte'], lev: { wrap: [0, 1.5], iogurte: [0.5, 2], oleo: [0.3, 1] } },
    refrito: { main: 'feijao', macro: false }
  };
  splitFamily({
    id: 'mexico', family: 'Cozinha mexicana',
    meta: { cat: 'Mexicano', tipo: 'Fajitas, burrito bowl, tacos, refrito', ativo: 30, pas: 30, main: ['Frango', 'Carne', 'Peixe', 'Feijão'], eq: 'Frigideira' },
    menuDesc: 'Fajitas de frango, burrito bowl de carne, tacos de peixe e feijão refrito leve.',
    lede: 'Quatro pratos mexicanos sem fritura, com iogurte no lugar do creme azedo e a tortilha contada só quando você quiser. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'fajitas', label: 'Fajitas de frango', short: 'Fajitas', desc: 'Frango e pimentões na chapa.', r: FAJITAS },
      { id: 'bowl', label: 'Burrito bowl de carne', short: 'Burrito bowl', desc: 'Arroz, feijão, carne e pico de gallo.', r: BOWL },
      { id: 'tacos', label: 'Tacos de peixe', short: 'Tacos', desc: 'Peixe grelhado, repolho roxo e iogurte.', r: TACOS },
      { id: 'refrito', label: 'Feijão refrito leve', short: 'Refrito', desc: 'Amassado com pouco óleo.', r: REFRITO }
    ]
  }, [
 {
  "id": "fajitas",
  "family": "Fajitas de frango",
  "v": [
   "fajitas"
  ],
  "base": [
   "Frango em tiras",
   "Pimentões e cebola",
   "Cominho, páprica e limão"
  ]
 },
 {
  "id": "burritobowl",
  "family": "Burrito bowl de carne",
  "v": [
   "bowl"
  ],
  "base": [
   "Carne temperada",
   "Arroz",
   "Feijão",
   "Pico de gallo"
  ]
 },
 {
  "id": "tacospeixe",
  "family": "Tacos de peixe",
  "v": [
   "tacos"
  ],
  "base": [
   "Peixe branco",
   "Tortilha",
   "Repolho roxo",
   "Molho de iogurte e limão"
  ]
 },
 {
  "id": "feijaorefrito",
  "family": "Feijão refrito leve",
  "v": [
   "refrito"
  ],
  "base": [
   "Feijão cozido",
   "Cebola e alho",
   "Cominho"
  ]
 }
]);
})();
