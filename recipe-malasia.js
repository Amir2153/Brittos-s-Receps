/* RECEITA: malasia — família Cozinha malaia e tailandesa · v01 · motor v06.2 · 2026-12-08 */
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

  /* Malásia e Tailândia: ayam percik, nasi ulam e curry verde tailandês de frango. */
  const PERCIK = dishOf({
    id: 'percik', per: 1000,
    meta: { cat: 'Malaio', tipo: 'Frango', ativo: 35, pas: 70, main: ['Frango'], eq: 'Forno ou grelha e panela' },
    title: 'Ayam percik',
    lede: 'Frango de Kelantan: marinado em cúrcuma e alho, grelhado e pincelado várias vezes com o molho percik (santan, serai, chalota, pimenta seca e asam jawa) até caramelizar. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Frango cru (ayam)', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'peca', label: 'Peça', choices: [{ id: 'peito', label: 'Peito' }, { id: 'coxa', label: 'Coxa sem pele' }], def: 'coxa' },
      { id: 'pedas', label: 'Picância', choices: [{ id: 'suave', label: 'Suave' }, { id: 'media', label: 'Média' }, { id: 'pedas', label: 'Pedas' }], def: 'media' }
    ],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Frango (ayam)', q: 1000, loss: 0.25, n: o => o.peca === 'coxa' ? NUT.coxa : NUT.frango, sub: 'pedaços grandes, abertos' },
      { id: 'kunyit', name: 'Cúrcuma em pó (kunyit)', q: 3, n: NUT.haldi, h: g => H.ccha(g, 3) },
      { id: 'alho', name: 'Alho (bawang putih)', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'sal', name: 'Sal (garam)', q: 2, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'chalota', name: 'Chalota (bawang merah)', q: 120, loss: 0.5, n: NUT.cebola },
      { id: 'serai', name: 'Capim-limão (serai)', q: 40, n: NUT.serai, eaten: 0.5, h: g => H.un(g, 20, 'talo', 'talos') },
      { id: 'lengkuas', name: 'Galanga (lengkuas)', q: 15, n: NUT.gengibre },
      { id: 'gengibre', name: 'Gengibre (halia)', q: 15, n: NUT.gengibre },
      { id: 'cili', name: 'Pimenta seca hidratada (cili kering)', q: o => ({ suave: 4, media: 8, pedas: 14 })[o.pedas], n: NUT.pimentapo },
      { id: 'santan', name: 'Leite de coco (santan)', q: 200, n: NUT.santan, eaten: 0.8 },
      { id: 'asam', name: 'Polpa de tamarindo (asam jawa)', q: 15, n: NUT.tamarindo, sub: 'diluída em 3 colheres de água e coada' },
      { id: 'gula', name: 'Açúcar de palma (gula melaka)', q: 15, n: NUT.mascavo, eaten: 0.8 },
      { id: 'oleo', name: 'Óleo', q: 12, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'marina', title: 'Marinar', body: '<ul><li>Frango (' + g('frango') + ') com kunyit, metade do alho amassado e o sal (' + g('sal') + '). <b>1 hora</b> na geladeira.</li></ul>', timers: [{ id: 'marina', label: 'Marinada', secs: 3600 }] },
        { id: 'pasta', title: 'Pasta do percik', body: '<ul><li>Bata no pilão ou mixer: chalota, o resto do alho, serai (só a parte branca), lengkuas, gengibre e a cili hidratada.</li></ul>' },
        { id: 'molho', title: 'Molho percik', body: '<ul><li>Óleo (' + g('oleo') + '), a pasta em fogo médio <b>5 minutos</b>, até perfumar.</li><li>Santan (' + g('santan') + '), asam e gula melaka. Fogo baixo, mexendo, <b>10 minutos</b>, até engrossar como um molho de passar.</li></ul>', timers: [{ id: 'pasta', label: 'Pasta', secs: 300 }, { id: 'molho', label: 'Molho', secs: 600 }] },
        { id: 'grelha', title: 'Grelhar e pincelar', body: '<ul><li>Forno 220 °C (ou grelha) por <b>15 minutos</b>.</li>' + FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 a 15 min' }, { f: 'Assar pincelando', T: 220, r: 'cb', min: '15 min' }, { f: 'Tostar o molho', T: 220, r: 'c', min: '2 a 3 min' }], { grade: 'do meio para cima' }) + '<li>Pincele com o percik, vire, pincele de novo: 3 rodadas de <b>5 minutos</b>, até caramelizar.</li></ul>', timers: [{ id: 'g1', label: 'Primeira etapa', secs: 900 }, { id: 'g2', label: 'Rodadas de molho', secs: 900 }] }
      ];
    },
    eatLabel: 'Ayam percik consumido', of: 'frango com o molho', defaultEat: 230,
    fine: ['Do molho percik, o cartão conta 80%: parte fica na assadeira.'],
    verse: 'Sl 67.4,5: alegrem-se e regozijem-se as nações. Os sabores dos povos também louvam ao Criador.'
  });

  const ULAM = dishOf({
    id: 'ulam', per: 300,
    meta: { cat: 'Malaio', tipo: 'Arroz', ativo: 30, pas: 25, main: ['Arroz', 'Peixe', 'Ervas'], eq: 'Panela de arroz e frigideira' },
    title: 'Nasi ulam',
    lede: 'Arroz frio misturado com muitas ervas cruas picadas fino (daun kesum, ulam raja, kaduk, serai, daun limau purut, bunga kantan), peixe grelhado lascado e um pouco de kerisik. Base: 300 g de arroz para 5 porções.',
    amount: { label: 'Arroz cru', min: 150, max: 1000, step: 50, def: 300, unit: 'g', ticks: ['150 g', '600 g', '1 kg'], presets: [{ label: '300 g · 5 porções', amount: 300 }, { label: '600 g', amount: 600 }] },
    options: [{ id: 'peixe', label: 'Peixe', choices: [{ id: 'kembung', label: 'Ikan kembung (cavalinha)' }, { id: 'tenggiri', label: 'Tenggiri' }], def: 'tenggiri' }],
    servings: c => Math.max(1, Math.round(c.q.arroz / 60)),
    ing: [
      { id: 'arroz', name: 'Arroz (beras)', q: 300, n: NUT.basmati, moist: 12, loss: -1.25, sub: 'cozido na véspera e frio' },
      { id: 'peixe', name: 'Peixe', q: 600, loss: 0.2, n: o => o.peixe === 'kembung' ? NUT.salmao : NUT.tenggiri, sub: c => c.o.peixe === 'kembung' ? 'ikan kembung, grelhado e lascado sem espinha' : 'postas de tenggiri, grelhadas e lascadas' },
      { id: 'kesum', name: 'Daun kesum', q: 20, n: NUT.erva },
      { id: 'ulamraja', name: 'Ulam raja', q: 20, n: NUT.erva },
      { id: 'kaduk', name: 'Daun kaduk', q: 15, n: NUT.erva },
      { id: 'serai', name: 'Serai (parte branca)', q: 15, n: NUT.serai },
      { id: 'limau', name: 'Daun limau purut', q: 3, n: NUT.erva, sub: 'tiras finíssimas' },
      { id: 'kantan', name: 'Bunga kantan (flor de gengibre)', q: 20, n: NUT.erva },
      { id: 'chalota', name: 'Chalota (bawang merah)', q: 60, n: NUT.cebola },
      { id: 'taugeh', name: 'Broto de feijão (taugeh)', q: 100, n: NUT.taugeh, sub: 'escaldado 10 segundos' },
      { id: 'kerisik', name: 'Kerisik (coco tostado moído)', q: 25, n: NUT.cocoralado },
      { id: 'pimenta', name: 'Pimenta-do-reino', q: 1, n: NUT.pimentareino },
      { id: 'limao', name: 'Suco de limão (limau kasturi)', q: 20, n: NUT.limao },
      { id: 'oleo', name: 'Óleo (grelhar o peixe)', q: 8, n: NUT.oleo, oil: true },
      { id: 'sal', name: 'Sal (garam)', q: 3, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'arroz', title: 'Arroz', body: '<ul><li>Arroz (' + g('arroz') + ') cozido solto, aberto na assadeira para esfriar (ou da véspera). Arroz quente murcha as ervas.</li></ul>', timers: [{ id: 'arroz', label: 'Arroz', secs: 900 }] },
        { id: 'peixe', title: 'Peixe', body: '<ul><li>Peixe (' + g('peixe') + ') com uma pitada do sal, óleo (' + g('oleo') + '), frigideira ou grelha <b>4 minutos</b> de cada lado. Lasque e tire todas as espinhas.</li></ul>', timers: [{ id: 'peixe', label: 'Peixe', secs: 480 }] },
        { id: 'ervas', title: 'Ervas', body: '<ul><li>Lave e seque bem. Pique todas as ervas, o serai, a chalota e a bunga kantan o mais fino que conseguir. Daun limau purut em fios de cabelo.</li></ul>' },
        { id: 'mistura', title: 'Misturar', body: '<ul><li>Arroz frio, peixe, ervas, taugeh, kerisik (' + g('kerisik') + '), pimenta, limão e o resto do sal. Misture com as mãos, sem amassar. Sirva no mesmo dia.</li></ul>' }
      ];
    },
    eatLabel: 'Nasi ulam consumido', of: 'nasi ulam pronto', defaultEat: 330,
    notes: ['As ervas de ulam estão no pasar pagi e nas bancas malaias; faltou alguma, aumente as outras.', 'Kerisik pronto nos mercados ou: coco ralado tostado na frigideira seca e moído.'],
    verse: 'Gn 2.9: Deus fez brotar da terra toda árvore agradável à vista e boa para alimento. As ervas do ulam são pequenas amostras do jardim.'
  });

  const CURRY = dishOf({
    id: 'curryverde', per: 1000,
    meta: { cat: 'Malaio', tipo: 'Frango', ativo: 20, pas: 20, main: ['Frango'], eq: 'Wok ou panela' },
    title: 'Frango ao curry verde tailandês',
    lede: 'Pasta de curry verde frita no santan, frango, berinjela tailandesa, vagem e manjericão. Pasta pronta na medida da meta de sódio, reforçada com serai, galanga e daun limau purut frescos. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Peito de frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'coco', label: 'Leite de coco', choices: [{ id: 'cheio', label: 'Santan 250 ml' }, { id: 'meio', label: 'Metade + água' }], def: 'cheio' },
      { id: 'peixe', label: 'Molho de peixe', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: '1 colher' }], def: 'sem' }
    ],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Peito de frango', q: 1000, loss: 0.25, n: NUT.frango, sub: 'fatias finas' },
      { id: 'pasta', name: 'Pasta de curry verde', q: 50, n: NUT.pastacurry, h: g => H.csopa(g, 16), sub: 'Maesri ou Mae Ploy' },
      { id: 'oleo', name: 'Óleo', q: 10, n: NUT.oleo, oil: true },
      { id: 'santan', name: 'Leite de coco (santan)', q: o => o.coco === 'cheio' ? 250 : 125, n: NUT.santan },
      { id: 'agua', name: 'Água', q: o => o.coco === 'cheio' ? 300 : 425, loss: 0.5, moist: 100, n: {} },
      { id: 'serai', name: 'Serai', q: 20, n: NUT.serai, eaten: 0, h: g => H.un(g, 20, 'talo', 'talos'), sub: 'amassado, sai antes de servir' },
      { id: 'lengkuas', name: 'Galanga (lengkuas)', q: 10, n: NUT.gengibre, eaten: 0, sub: 'em lâminas, sai antes de servir' },
      { id: 'limau', name: 'Daun limau purut', q: 2, n: NUT.erva, h: () => '4 folhas' },
      { id: 'berinjela', name: 'Berinjela tailandesa (terung bulat) ou comum', q: 300, loss: 0.1, n: NUT.berinjela },
      { id: 'vagem', name: 'Vagem (kacang panjang)', q: 150, n: NUT.vagem },
      { id: 'pimentao', name: 'Pimenta vermelha grande (cili merah)', q: 40, n: NUT.pimentao },
      { id: 'gula', name: 'Açúcar de palma (gula melaka)', q: 10, n: NUT.mascavo },
      { id: 'molhopeixe', name: 'Molho de peixe (budu ou fish sauce)', q: 15, when: o => o.peixe === 'com', n: NUT.molhopeixe },
      { id: 'manjericao', name: 'Manjericão tailandês (daun selasih)', q: 15, n: NUT.manjericao }
    ],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'pasta', title: 'Fritar a pasta', body: '<ul><li>Wok com o óleo (' + g('oleo') + ') e um terço do santan. Ferva até a gordura do coco separar, <b>3 minutos</b>.</li><li>Pasta de curry (' + g('pasta') + '), mexendo, <b>2 minutos</b>, até perfumar.</li></ul>', timers: [{ id: 'pasta', label: 'Pasta', secs: 300 }] },
        { id: 'frango', title: 'Frango', body: '<ul><li>Frango (' + g('frango') + ') até ficar branco por fora, 3 minutos.</li><li>Resto do santan, a água, serai, lengkuas, daun limau, gula' + (q.molhopeixe ? ' e o molho de peixe' : '') + '.</li></ul>' },
        { id: 'legumes', title: 'Legumes', body: '<ul><li>Berinjela e vagem. Fogo médio <b>8 minutos</b>, até a berinjela ficar macia. Pimenta vermelha no último minuto.</li></ul>', timers: [{ id: 'leg', label: 'Legumes', secs: 480 }] },
        { id: 'fim', title: 'Finalizar', body: '<ul><li>Desligue, manjericão. Tire serai e lengkuas. Sirva com arroz.</li></ul>' }
      ];
    },
    eatLabel: 'Curry consumido', of: 'curry pronto, com caldo', defaultEat: 400,
    notes: ['A pasta pronta concentra o sódio; os aromáticos frescos dão sabor sem sal.'],
    verse: 'Ec 3.13: que todo homem coma e beba e desfrute o bem de todo o seu trabalho: isto é dom de Deus.'
  });

  MX.malasia = {
    percik: { main: 'frango', lev: { santan: [0.5, 1], gula: [0.5, 1], oleo: [0.3, 1] } },
    ulam: { main: 'arroz', free: ['peixe'], lev: { peixe: [0.5, 2], kerisik: [0.3, 1], arroz: [0.6, 1] } },
    curryverde: { main: 'frango', lev: { santan: [0.5, 1], berinjela: [0.5, 2] } }
  };
  splitFamily({
    id: 'malasia', family: 'Cozinha malaia e tailandesa',
    meta: { cat: 'Malaio', tipo: 'Ayam percik, nasi ulam, curry verde', ativo: 30, pas: 30, main: ['Frango', 'Peixe', 'Arroz'], eq: 'Wok, forno e panela de arroz' },
    menuDesc: 'Ayam percik, nasi ulam e frango ao curry verde tailandês.',
    lede: 'Três pratos daqui do Sudeste Asiático, com os ingredientes do pasar e o santan na medida. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'percik', label: 'Ayam percik', short: 'Ayam percik', desc: 'Grelhado e pincelado com molho de santan.', r: PERCIK },
      { id: 'ulam', label: 'Nasi ulam', short: 'Nasi ulam', desc: 'Arroz com ervas cruas e peixe.', r: ULAM },
      { id: 'curryverde', label: 'Frango ao curry verde tailandês', short: 'Curry verde', desc: 'Santan, berinjela e manjericão.', r: CURRY }
    ]
  }, [
 {
  "id": "percik",
  "family": "Ayam percik",
  "v": [
   "percik"
  ],
  "base": [
   "Frango",
   "Molho percik (leite de coco, temperos e tamarindo)"
  ]
 },
 {
  "id": "nasiulam",
  "family": "Nasi ulam",
  "v": [
   "ulam"
  ],
  "base": [
   "Arroz",
   "Ervas ulam picadas",
   "Peixe grelhado desfiado",
   "Kerisik"
  ]
 },
 {
  "id": "curryverde",
  "family": "Frango ao curry verde tailandês",
  "v": [
   "curryverde"
  ],
  "base": [
   "Frango",
   "Pasta de curry verde",
   "Leite de coco",
   "Legumes"
  ]
 }
]);
})();
