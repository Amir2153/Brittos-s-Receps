/* RECEITA: chinacoreia — família Cozinha chinesa e coreana · v01 · motor v06.2 · 2026-12-08 */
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

  /* China e Coreia: carne com brócolis e bibimbap. */
  const BROCOLIS = dishOf({
    id: 'brocolis', per: 1000,
    meta: { cat: 'Chinês e coreano', tipo: 'Carnes', ativo: 30, pas: 20, main: ['Carne bovina', 'Brócolis'], eq: 'Wok' },
    title: 'Carne com brócolis',
    lede: 'Fatias finas de carne amaciadas no amido (velveting), seladas no wok bem quente com brócolis crocante e molho de shoyu, gengibre e alho. Base: 1 kg de carne para 5 porções.',
    amount: { label: 'Carne crua', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [{ id: 'ostra', label: 'Molho de ostra', choices: [{ id: 'sem', label: 'Sem' }, { id: 'com', label: 'Com 1 colher' }], def: 'sem' }],
    servings: c => Math.max(1, Math.round(c.q.carne / 200)),
    ing: [
      { id: 'carne', name: 'Carne magra (flank ou topside)', q: 1000, loss: 0.25, n: NUT.boi, sub: 'fatias de 3 mm contra a fibra' },
      { id: 'amido', name: 'Amido de milho', q: 15, n: NUT.amido, h: g => H.csopa(g, 8) },
      { id: 'brocolis', name: 'Brócolis', q: 600, loss: 0.1, n: NUT.brocolis, sub: 'floretes, o talo em lâminas' },
      { id: 'alho', name: 'Alho', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'gengibre', name: 'Gengibre (halia)', q: 15, n: NUT.gengibre },
      { id: 'shoyu', name: 'Shoyu', q: 20, n: NUT.shoyu, h: g => H.csopa(g, 16) },
      { id: 'ostra', name: 'Molho de ostra (sos tiram)', q: 18, when: o => o.ostra === 'com', n: { kcal: 51, carb: 11, sugar: 8, prot: 1.4, na: 2733, k: 54 } },
      { id: 'acucar', name: 'Açúcar mascavo', q: 8, n: NUT.mascavo },
      { id: 'vinagre', name: 'Vinagre de arroz', q: 10, n: NUT.vinagre },
      { id: 'oleo', name: 'Óleo', q: 20, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'oleog', name: 'Óleo de gergelim (no fim)', q: 3, n: NUT.oleogergelim, oil: true },
      { id: 'agua', name: 'Água', q: 150, loss: 0.7, moist: 100, n: {} },
      { id: 'gergelim', name: 'Gergelim', q: 8, n: NUT.gergelim }
    ],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'velvet', title: 'Amaciar a carne', body: '<ul><li>Carne (' + g('carne') + ') com 2 colheres de água, metade do amido e 1 colher do shoyu. <b>15 minutos</b>.</li></ul>', timers: [{ id: 'velvet', label: 'Amaciar', secs: 900 }] },
        { id: 'molho', title: 'Molho', body: '<ul><li>Resto do shoyu' + (q.ostra ? ', molho de ostra' : '') + ', açúcar, vinagre, o resto do amido e a água (' + g('agua') + ') num copo.</li></ul>' },
        { id: 'brocolis', title: 'Brócolis', body: '<ul><li>Wok com 3 colheres de água e o brócolis (' + g('brocolis') + '), tampado, <b>2 minutos</b>. Tem que ficar verde e firme. Reserve.</li></ul>', timers: [{ id: 'broc', label: 'Brócolis', secs: 120 }] },
        { id: 'carne', title: 'Selar', body: '<ul><li>Wok seco e bem quente, metade do óleo (' + g('oleo') + ' ao todo). Carne em levas de 300 g, <b>1 minuto</b> sem mexer e mais 1 mexendo. Reserve.</li></ul>', timers: [{ id: 'carne', label: 'Por leva', secs: 120 }] },
        { id: 'junta', title: 'Juntar', body: '<ul><li>Resto do óleo, alho e gengibre por 20 segundos. Molho até engrossar, carne e brócolis de volta, 1 minuto.</li><li>Óleo de gergelim (' + g('oleog') + ') e gergelim.</li></ul>' }
      ];
    },
    eatLabel: 'Carne com brócolis consumida', of: 'prato pronto', defaultEat: 320,
    notes: ['Corte a carne meio congelada: sai fina com facilidade.'],
    verse: 'Pv 24.27: prepara de fora a tua obra e apronta-a no campo. A boa cozinha começa no preparo, e o preparo também é serviço.'
  });

  const BIBIMBAP = dishOf({
    id: 'bibimbap', per: 600,
    meta: { cat: 'Chinês e coreano', tipo: 'Arroz', ativo: 50, pas: 20, main: ['Arroz', 'Carne', 'Legumes'], eq: 'Frigideira e panela de arroz' },
    title: 'Bibimbap',
    lede: 'Tigela coreana: arroz, carne no tempero bulgogi, legumes salteados um a um (namul), ovo e molho de gochujang na medida da meta de sódio. Base: 600 g de carne para 5 tigelas.',
    amount: { label: 'Carne crua', min: 300, max: 2000, step: 100, def: 600, unit: 'g', ticks: ['300 g', '1,1 kg', '2 kg'], presets: [{ label: '600 g · 5 tigelas', amount: 600 }, { label: '1,2 kg', amount: 1200 }] },
    options: [
      { id: 'carne', label: 'Carne', choices: [{ id: 'moida', label: 'Moída magra' }, { id: 'tiras', label: 'Em tiras' }], def: 'tiras' },
      { id: 'ovo', label: 'Ovo', choices: [{ id: 'frito', label: 'Na frigideira, gema mole' }, { id: 'cozido', label: 'Cozido 7 minutos' }], def: 'frito' }
    ],
    servings: c => Math.max(1, Math.round(c.q.carne / 120)),
    ing: [
      { id: 'carne', name: 'Carne bovina magra', q: 600, loss: 0.25, n: NUT.boi, sub: c => c.o.carne === 'moida' ? 'moída' : 'tiras finas' },
      { id: 'shoyu', name: 'Shoyu (bulgogi)', q: 9, n: NUT.shoyu, h: g => H.csopa(g, 16) },
      { id: 'acucar', name: 'Açúcar mascavo', q: 10, n: NUT.mascavo },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'arroz', name: 'Arroz japonês cru', q: 400, n: NUT.arrozjapones, moist: 12, loss: -1.25 },
      { id: 'ovos', name: 'Ovos', q: 250, n: NUT.ovo, h: g => H.un(g, 50, 'ovo', 'ovos'), sub: '1 por tigela' },
      { id: 'espinafre', name: 'Espinafre (bayam)', q: 150, loss: 0.5, n: NUT.palak },
      { id: 'taugeh', name: 'Broto de feijão (taugeh)', q: 250, loss: 0.2, n: NUT.taugeh },
      { id: 'cenoura', name: 'Cenoura', q: 150, loss: 0.1, n: NUT.cenoura, sub: 'palitos finos' },
      { id: 'abobrinha', name: 'Abobrinha', q: 200, loss: 0.2, n: NUT.abobrinha, sub: 'meias-luas' },
      { id: 'cogumelo', name: 'Cogumelo shiitake', q: 150, loss: 0.4, n: NUT.cogumelo },
      { id: 'oleo', name: 'Óleo', q: 15, n: NUT.oleo, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'oleog', name: 'Óleo de gergelim', q: 8, n: NUT.oleogergelim, oil: true },
      { id: 'gochujang', name: 'Gochujang', q: 15, n: NUT.gochujang, h: g => H.csopa(g, 18) },
      { id: 'gochugaru', name: 'Pimenta coreana (gochugaru)', q: 3, n: NUT.pimentapo, sub: 'deixa o molho forte com menos sal' },
      { id: 'vinagre', name: 'Vinagre de arroz', q: 15, n: NUT.vinagre },
      { id: 'gergelim', name: 'Gergelim', q: 10, n: NUT.gergelim }
    ],
    steps: c => {
      const g = c.g, frito = c.o.ovo === 'frito';
      return [
        { id: 'arroz', title: 'Arroz', body: '<ul><li>Arroz (' + g('arroz') + ') lavado, 1,2 vez de água, ferveu, fogo mínimo <b>15 minutos</b> e descanso de 10.</li></ul>', timers: [{ id: 'arroz', label: 'Arroz', secs: 900 }] },
        { id: 'carne', title: 'Carne bulgogi', body: '<ul><li>Carne (' + g('carne') + ') com shoyu, açúcar, alho e metade do óleo de gergelim. <b>15 minutos</b>.</li><li>Frigideira bem quente, 4 minutos, até secar.</li></ul>', timers: [{ id: 'marina', label: 'Marinada', secs: 900 }] },
        { id: 'namul', title: 'Legumes, um a um', body: '<ul><li>Espinafre e taugeh escaldados 30 segundos, espremidos, com uma gota de óleo de gergelim.</li><li>Na frigideira com o óleo (' + g('oleo') + '), cada um separado, 2 a 3 minutos: cenoura, abobrinha, cogumelo.</li></ul>' },
        { id: 'ovo', title: 'Ovo', body: frito ? '<ul><li>Ovos na frigideira antiaderente, tampada, até a clara firmar, <b>2 minutos</b>. Gema mole.</li></ul>' : '<ul><li>Água fervendo, <b>7 minutos</b>, gelo. Descasque e corte ao meio.</li></ul>', timers: [{ id: 'ovo', label: 'Ovo', secs: frito ? 120 : 420 }] },
        { id: 'molho', title: 'Molho', body: '<ul><li>Gochujang (' + g('gochujang') + '), gochugaru, vinagre, o resto do óleo de gergelim e 2 colheres de água.</li></ul>' },
        { id: 'monta', title: 'Montar', body: '<ul><li>Arroz na tigela, legumes e carne em setores, ovo no centro, gergelim. Molho à mesa: misture tudo antes de comer.</li></ul>' }
      ];
    },
    eatLabel: 'Bibimbap consumido', of: 'tigela montada', defaultEat: 500,
    notes: ['Gochujang e gochugaru nos mercados coreanos de KL (Mont Kiara, Ampang) e na Lotus’s.'],
    verse: 'Ef 4.16: todo o corpo, bem ajustado e ligado, cresce. Como na tigela, cada parte no seu lugar compõe um todo bom.'
  });

  MX.chinacoreia = {
    brocolis: { main: 'carne', free: ['brocolis'], lev: { brocolis: [0.5, 2], oleo: [0.3, 1], acucar: [0.5, 1] } },
    bibimbap: { main: 'carne', free: ['arroz', 'ovos'], lev: { arroz: [0.5, 1.5], ovos: [0.5, 2], oleo: [0.3, 1] } }
  };
  splitFamily({
    id: 'chinacoreia', family: 'Cozinha chinesa e coreana',
    meta: { cat: 'Chinês e coreano', tipo: 'Carne com brócolis, bibimbap', ativo: 40, pas: 20, main: ['Carne', 'Arroz', 'Legumes'], eq: 'Wok' },
    menuDesc: 'Carne com brócolis no wok e bibimbap.',
    lede: 'Dois pratos do Leste Asiático, no wok e na tigela, com shoyu e gochujang na medida da meta de sódio. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'brocolis', label: 'Carne com brócolis', short: 'Carne com brócolis', desc: 'Velveting e wok bem quente.', r: BROCOLIS },
      { id: 'bibimbap', label: 'Bibimbap', short: 'Bibimbap', desc: 'Arroz, carne bulgogi, namul e ovo.', r: BIBIMBAP }
    ]
  }, [
 {
  "id": "carnebrocolis",
  "family": "Carne com brócolis",
  "v": [
   "brocolis"
  ],
  "base": [
   "Carne em tiras",
   "Brócolis",
   "Shoyu",
   "Alho e gengibre"
  ]
 },
 {
  "id": "bibimbap",
  "family": "Bibimbap",
  "v": [
   "bibimbap"
  ],
  "base": [
   "Arroz",
   "Carne bulgogi",
   "Legumes salteados",
   "Ovo",
   "Gochujang"
  ]
 }
]);
})();
