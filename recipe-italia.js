/* RECEITA: italia — família Cozinha italiana · v01 · motor v06.2 · 2026-12-08 */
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

  /* Itália: frango à cacciatora, almôndegas ao sugo, minestrone com feijão branco e risoto de cogumelos com frango. */
  const CACCIATORA = dishOf({
    id: 'cacciatora', per: 1000,
    meta: { cat: 'Italiano', tipo: 'Frango', ativo: 25, pas: 35, main: ['Frango'], eq: 'Frigideira funda ou caçarola com tampa' },
    title: 'Frango à cacciatora',
    lede: 'Frango dourado e cozido devagar no tomate com pimentão, cogumelo, alecrim e azeitona. Sem vinho: um fio de vinagre faz o papel da acidez. Base: 1 kg de frango para 5 porções.',
    amount: { label: 'Frango cru', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 5 porções', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'peca', label: 'Peça', choices: [{ id: 'peito', label: 'Peito' }, { id: 'coxa', label: 'Coxa sem pele' }], def: 'peito' },
      { id: 'azeitona', label: 'Azeitona preta', choices: [{ id: 'com', label: 'Com' }, { id: 'sem', label: 'Sem' }], def: 'com' }
    ],
    servings: c => Math.max(1, Math.round(c.q.frango / 200)),
    ing: [
      { id: 'frango', name: 'Frango (ayam)', q: 1000, loss: 0.25, n: o => o.peca === 'coxa' ? NUT.coxa : NUT.frango, sub: 'em pedaços grandes' },
      { id: 'cebola', name: 'Cebola', q: 200, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'alho', name: 'Alho', q: 20, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'pimentao', name: 'Pimentão vermelho', q: 300, loss: 0.3, n: NUT.pimentao, sub: 'em tiras' },
      { id: 'cogumelo', name: 'Cogumelo (cendawan butang)', q: 300, loss: 0.4, n: NUT.cogumelo, sub: 'fatiado' },
      { id: 'tomate', name: 'Tomate pelado ou passata', q: 600, loss: 0.3, n: NUT.tomatepure, sub: 'sem sal adicionado' },
      { id: 'vinagre', name: 'Vinagre de vinho', q: 15, n: NUT.vinagre },
      { id: 'azeite', name: 'Azeite', q: 23, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'ervas', name: 'Alecrim e orégano secos', q: 3, n: NUT.oregano, h: g => H.ccha(g, 1) },
      { id: 'azeitona', name: 'Azeitona preta', q: 25, when: o => o.azeitona === 'com', n: NUT.azeitona, h: g => H.un(g, 4, 'azeitona', 'azeitonas') },
      { id: 'sal', name: 'Sal', q: 2, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água', q: 150, loss: 0.7, moist: 100, n: {} }
    ],
    steps: c => {
      const g = c.g;
      return [
        { id: 'doura', title: 'Dourar o frango', body: '<ul><li>Seque o frango e tempere com o sal (' + g('sal') + '). Metade do azeite (' + g('azeite') + ' ao todo), fogo médio-alto, doure <b>3 minutos</b> de cada lado. Reserve.</li></ul>', timers: [{ id: 'doura', label: 'Dourar', secs: 360 }] },
        { id: 'legumes', title: 'Legumes', body: '<ul><li>Resto do azeite, cebola e pimentão por 5 minutos; cogumelo até soltar e secar a água, mais 5; alho e ervas por 1 minuto.</li><li>Vinagre (' + g('vinagre') + '), raspando o fundo.</li></ul>', timers: [{ id: 'legumes', label: 'Legumes', secs: 600 }] },
        { id: 'cozinha', title: 'Cozinhar no tomate', body: '<ul><li>Tomate (' + g('tomate') + '), água e o frango de volta. Tampe e cozinhe em fogo baixo <b>25 minutos</b>' + (c.o.peca === 'coxa' ? ' (coxa: 35 minutos)' : '') + '.</li>' + (c.q.azeitona ? '<li>Azeitonas nos últimos 5 minutos.</li>' : '') + '</ul>', timers: [{ id: 'cozinha', label: 'Cozinhar', secs: c.o.peca === 'coxa' ? 2100 : 1500 }] }
      ];
    },
    eatLabel: 'Cacciatora consumida', of: 'frango com o molho', defaultEat: 380,
    notes: ['Coxa sem pele (peha ayam tanpa kulit) fica mais macia; peito tem mais proteína por caloria.'],
    verse: 'Sl 104.14,15: o pão que fortalece e o óleo que faz o rosto brilhar vêm da mão do Criador.'
  });

  const ALMONDEGAS = dishOf({
    id: 'almondegas', per: 1000,
    meta: { cat: 'Italiano', tipo: 'Carnes', ativo: 35, pas: 30, main: ['Carne moída'], eq: 'Assadeira e panela' },
    title: 'Almôndegas ao sugo',
    lede: 'Almôndegas de carne moída com aveia no lugar da farinha de rosca, assadas no forno (sem fritar) e terminadas no molho de tomate com manjericão. Base: 1 kg de carne, umas 30 almôndegas.',
    amount: { label: 'Carne moída crua', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · 30 almôndegas', amount: 1000 }, { label: '2 kg · congelar', amount: 2000 }] },
    options: [
      { id: 'carne', label: 'Carne', choices: [{ id: 'magra', label: 'Moída magra (topside)' }, { id: 'comum', label: 'Moída comum' }], def: 'magra' },
      { id: 'preparo', label: 'Como dourar', choices: [{ id: 'forno', label: 'Forno ou air fryer' }, { id: 'frigideira', label: 'Frigideira' }], def: 'forno' }
    ],
    servings: c => Math.max(1, Math.round(c.q.carne / 200)),
    ing: [
      { id: 'carne', name: 'Carne moída (daging kisar)', q: 1000, loss: 0.22, n: o => o.carne === 'magra' ? NUT.boi : NUT.carnemoida, sub: c => c.o.carne === 'magra' ? 'peça a topside moída na hora' : '' },
      { id: 'ovo', name: 'Ovo', q: 50, n: NUT.ovo, h: g => H.un(g, 50, 'ovo', 'ovos') },
      { id: 'aveia', name: 'Aveia em flocos finos', q: 60, n: NUT.aveiaflocos, h: g => H.csopa(g, 6) },
      { id: 'cebola', name: 'Cebola ralada', q: 100, loss: 0.4, n: NUT.cebola },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'salsinha', name: 'Salsinha', q: 20, n: NUT.salsinha },
      { id: 'parmesao', name: 'Parmesão ralado', q: 20, n: NUT.parmesao },
      { id: 'sal', name: 'Sal da carne', q: 1.5, n: NUT.sal, moist: 0, key: true },
      { id: 'molho', name: 'Passata de tomate', q: 800, loss: 0.25, n: NUT.tomatepure },
      { id: 'azeite', name: 'Azeite', q: 20, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'manjericao', name: 'Manjericão (selasih)', q: 10, n: NUT.manjericao },
      { id: 'oregano', name: 'Orégano', q: 1, n: NUT.oregano },
      { id: 'salmolho', name: 'Sal do molho', q: 0.3, n: NUT.sal, moist: 0 }
    ],
    tiles: c => [{ k: 'Rende', v: '≈ ' + nf0.format(Math.round((c.q.carne || 0) * 1.25 / 42)) + ' almôndegas', s: c.serv + ' porções de ≈ ' + nf0.format(c.portion) + ' g com molho' }, { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.protP) + ' g de proteína · ' + nf0.format(c.naP) + ' mg de sódio' }],
    steps: c => {
      const g = c.g, forno = c.o.preparo === 'forno';
      return [
        { id: 'massa', title: 'Massa', body: '<ul><li>Aveia (' + g('aveia') + ') com o ovo e a cebola ralada: descanse 5 minutos para hidratar.</li><li>Junte carne, alho, salsinha, parmesão e sal (' + g('sal') + '). Misture só até ligar: amassar demais deixa dura.</li><li>Bolinhas de 40 g com a mão molhada.</li></ul>' },
        forno ? { id: 'forno', title: 'Dourar no forno', body: '<ul><li>Assadeira com papel-manteiga, forno a 220 °C por <b>15 minutos</b> (air fryer: 200 °C por 10). Não precisa virar.</li>' + FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 a 15 min' }, { f: 'Assar', T: 220, r: 'cb', min: '15 min' }], { grade: 'do meio' }) + '</ul>', timers: [{ id: 'forno', label: 'Forno', secs: 900 }] }
          : { id: 'frigideira', title: 'Dourar na frigideira', body: '<ul><li>Frigideira antiaderente com metade do azeite, em levas, girando até dourar por fora, <b>6 minutos</b>.</li></ul>', timers: [{ id: 'frig', label: 'Frigideira', secs: 360 }] },
        { id: 'molho', title: 'Molho', body: '<ul><li>Azeite (' + g('azeite') + (forno ? '' : ', o que sobrou') + '), passata (' + g('molho') + '), orégano e sal (' + g('salmolho') + '). Ferva.</li><li>Almôndegas no molho, tampe e cozinhe em fogo baixo <b>15 minutos</b>. Manjericão no fim.</li></ul>', timers: [{ id: 'molho', label: 'No molho', secs: 900 }] }
      ];
    },
    eatLabel: 'Almôndegas consumidas', of: 'almôndegas com molho', defaultEat: 350,
    notes: ['Congela já no molho, em marmitas.'],
    verse: 'Cl 3.17: tudo o que fizerdes, fazei em nome do Senhor Jesus, dando graças a Deus Pai por meio dele.'
  });

  const MINESTRONE = dishOf({
    id: 'minestrone', per: 250,
    meta: { cat: 'Italiano', tipo: 'Sopas', ativo: 30, pas: 40, main: ['Feijão branco', 'Legumes'], eq: 'Panela de pressão e panela grande' },
    title: 'Minestrone com feijão branco',
    lede: 'Sopa grossa de legumes com feijão branco e um pouco de macarrão curto, azeite e manjericão por cima. Para mais proteína, junte frango desfiado. Base: 250 g de feijão seco para 5 pratos fundos.',
    amount: { label: 'Feijão branco seco', min: 125, max: 1000, step: 125, def: 250, unit: 'g', ticks: ['125 g', '500 g', '1 kg'], presets: [{ label: '250 g · 5 pratos', amount: 250 }, { label: '500 g', amount: 500 }] },
    options: [
      { id: 'massa', label: 'Macarrão curto', choices: [{ id: 'com', label: 'Com' }, { id: 'sem', label: 'Sem' }], def: 'com' },
      { id: 'frango', label: 'Proteína a mais', choices: [{ id: 'sem', label: 'Só o feijão' }, { id: 'com', label: 'Frango desfiado' }], def: 'com' }
    ],
    servings: c => Math.max(1, Math.round(c.q.feijao / 50)),
    ing: [
      { id: 'feijao', name: 'Feijão branco seco (navy ou cannellini)', q: 250, n: NUT.feijaobranco, moist: 11, loss: -1.4, sub: '8 a 12 h de molho' },
      { id: 'frango', name: 'Peito de frango', q: 500, when: o => o.frango === 'com', loss: 0.25, n: NUT.frango, sub: 'cozido na sopa e desfiado' },
      { id: 'cebola', name: 'Cebola', q: 150, loss: 0.3, n: NUT.cebola },
      { id: 'alho', name: 'Alho', q: 15, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'cenoura', name: 'Cenoura', q: 150, n: NUT.cenoura },
      { id: 'aipo', name: 'Salsão (daun saderi, o talo)', q: 100, n: NUT.aipo },
      { id: 'abobrinha', name: 'Abobrinha (zucchini)', q: 200, n: NUT.abobrinha },
      { id: 'repolho', name: 'Repolho', q: 150, n: NUT.repolho, sub: 'em tiras' },
      { id: 'tomate', name: 'Tomate pelado', q: 400, n: NUT.tomatepure },
      { id: 'macarrao', name: 'Macarrão curto (ditalini ou conchinha)', q: 100, when: o => o.massa === 'com', n: NUT.macarrao, moist: 10, loss: -1.2 },
      { id: 'azeite', name: 'Azeite', q: 23, n: NUT.azeite, oil: true, sub: 'metade no refogado, metade no prato', h: g => H.ml(g, OIL_DENS) },
      { id: 'sal', name: 'Sal', q: 2.5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'agua', name: 'Água', q: 1300, loss: 0.45, moist: 100, n: {} },
      { id: 'manjericao', name: 'Manjericão', q: 15, n: NUT.manjericao },
      { id: 'parmesao', name: 'Parmesão por cima', q: 15, n: NUT.parmesao }
    ],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'feijao', title: 'Feijão', body: '<ul><li>Feijão (' + g('feijao') + ') de molho na véspera. Escorra e cozinhe na pressão com água limpa, <b>15 minutos</b>, sem sal.</li></ul>', timers: [{ id: 'feijao', label: 'Feijão', secs: 900 }] },
        { id: 'refoga', title: 'Refogado', body: '<ul><li>Metade do azeite, cebola, cenoura e salsão picados em cubinhos, <b>8 minutos</b> em fogo médio. Alho por 1 minuto.</li></ul>', timers: [{ id: 'refoga', label: 'Refogado', secs: 480 }] },
        { id: 'sopa', title: 'Sopa', body: '<ul><li>Tomate, água (' + g('agua') + ')' + (q.frango ? ', o frango inteiro (' + g('frango') + ')' : '') + ' e o sal. Ferva <b>15 minutos</b>.</li>' + (q.frango ? '<li>Tire o frango, desfie e volte.</li>' : '') + '<li>Abobrinha, repolho e o feijão cozido' + (q.macarrao ? ', e o macarrão (' + g('macarrao') + ')' : '') + '. Mais <b>10 minutos</b>.</li></ul>', timers: [{ id: 'sopa', label: 'Sopa', secs: 900 }, { id: 'final', label: 'Legumes e massa', secs: 600 }] },
        { id: 'serve', title: 'Servir', body: '<ul><li>No prato: manjericão rasgado, o resto do azeite e o parmesão (' + g('parmesao') + ').</li></ul>' }
      ];
    },
    eatLabel: 'Minestrone consumido', of: 'minestrone pronto', defaultEat: 450,
    notes: ['No dia seguinte engrossa: afine com água quente. Congele sem o macarrão, se for guardar.'],
    verse: 'Gn 1.29: as plantas que dão semente vos serão para mantimento. Legumes e grãos são o cuidado de Deus na mesa simples.'
  });

  const RISOTO = dishOf({
    id: 'risoto', per: 300,
    meta: { cat: 'Italiano', tipo: 'Arroz', ativo: 35, pas: 0, main: ['Arroz arbóreo', 'Frango', 'Cogumelo'], eq: 'Panela larga' },
    title: 'Risoto de cogumelos com frango',
    lede: 'Risoto de mexer, com cogumelos dourados, cubos de frango e parmesão. Sem manteiga e sem caldo em cubo: o sabor vem do cogumelo tostado e do parmesão. Base: 300 g de arroz para 5 porções.',
    amount: { label: 'Arroz cru', min: 150, max: 1000, step: 50, def: 300, unit: 'g', ticks: ['150 g', '600 g', '1 kg'], presets: [{ label: '300 g · 5 porções', amount: 300 }, { label: '600 g', amount: 600 }] },
    options: [
      { id: 'arroz', label: 'Arroz', choices: [{ id: 'arboreo', label: 'Arbóreo' }, { id: 'japones', label: 'Japonês (calrose)' }], def: 'arboreo' },
      { id: 'final', label: 'Final', choices: [{ id: 'leve', label: 'Só parmesão' }, { id: 'manteiga', label: 'Com manteiga (da casa)' }], def: 'leve' }
    ],
    servings: c => Math.max(1, Math.round(c.q.arroz / 60)),
    ing: [
      { id: 'arroz', name: 'Arroz para risoto', q: 300, n: NUT.arrozjapones, moist: 12, loss: -1.6, sub: c => c.o.arroz === 'japones' ? 'calrose: mexa menos, fica pronto 3 minutos antes' : 'não lave' },
      { id: 'frango', name: 'Peito de frango', q: 600, loss: 0.25, n: NUT.frango, sub: 'cubos de 2 cm' },
      { id: 'cogumelo', name: 'Cogumelos (shiitake e paris)', q: 400, loss: 0.45, n: NUT.cogumelo, sub: 'fatiados' },
      { id: 'cebola', name: 'Cebola', q: 120, loss: 0.4, n: NUT.cebola, sub: 'picada fino' },
      { id: 'alho', name: 'Alho', q: 10, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'azeite', name: 'Azeite', q: 20, n: NUT.azeite, oil: true, h: g => H.ml(g, OIL_DENS) },
      { id: 'agua', name: 'Água quente (no lugar do caldo)', q: 1100, loss: 0.92, moist: 100, n: {}, sub: 'numa panela ao lado, fervendo baixo' },
      { id: 'sal', name: 'Sal', q: 2.3, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'parmesao', name: 'Parmesão ralado', q: 40, n: NUT.parmesao },
      { id: 'manteiga', name: 'Manteiga', q: 20, when: o => o.final === 'manteiga', n: NUT.manteiga, oil: true },
      { id: 'salsinha', name: 'Salsinha', q: 10, n: NUT.salsinha }
    ],
    verdicts: c => c.q.manteiga ? [{ cls: 'warn', pill: 'Versão da casa', title: 'Tem manteiga', desc: 'Fora da regra do programa. “Só parmesão” fica cremoso se você mexer bem no fim.' }] : [],
    steps: c => {
      const q = c.q, g = c.g;
      return [
        { id: 'frango', title: 'Frango e cogumelos', body: '<ul><li>Um terço do azeite, frango (' + g('frango') + ') com uma pitada do sal até dourar, <b>6 minutos</b>. Reserve.</li><li>Mais um terço do azeite e os cogumelos (' + g('cogumelo') + ') em fogo alto, sem mexer no começo, até dourar. Reserve junto.</li></ul>', timers: [{ id: 'frango', label: 'Frango', secs: 360 }, { id: 'cog', label: 'Cogumelos', secs: 360 }] },
        { id: 'arroz', title: 'Tostar o arroz', body: '<ul><li>Resto do azeite, cebola por 3 minutos, alho por 30 segundos. Arroz (' + g('arroz') + ') mexendo <b>2 minutos</b>, até as bordas ficarem translúcidas.</li></ul>' },
        { id: 'mexe', title: 'Mexer com a água', body: '<ul><li>Uma concha de água quente por vez, mexendo, e a próxima só quando secar. O resto do sal no meio do caminho.</li><li><b>18 minutos</b> no total: o grão fica macio por fora e firme no centro.</li></ul>', timers: [{ id: 'mexe', label: 'Risoto', secs: 1080 }] },
        { id: 'fim', title: 'Finalizar', body: '<ul><li>Frango e cogumelos de volta. Desligue, parmesão (' + g('parmesao') + ')' + (q.manteiga ? ' e manteiga (' + g('manteiga') + ')' : '') + ' e mexa forte 30 segundos. Tampe 2 minutos, salsinha e sirva já.</li></ul>' }
      ];
    },
    eatLabel: 'Risoto consumido', of: 'risoto pronto', defaultEat: 380,
    notes: ['Arbóreo na Jaya Grocer e Village Grocer; o calrose (arroz japonês) também dá um bom risoto.'],
    verse: 'Fp 4.11,12: aprendi a viver contente em toda e qualquer situação. A comida boa é motivo de gratidão, não de excesso.'
  });

  MX.italia = {
    cacciatora: { main: 'frango', lev: { azeite: [0.3, 1], cogumelo: [0.5, 2], azeitona: [0, 1] } },
    almondegas: { main: 'carne', lev: { azeite: [0.3, 1], aveia: [0.5, 1.5], parmesao: [0.5, 1] } },
    minestrone: { main: 'feijao', free: ['frango', 'macarrao'], lev: { frango: [0.5, 2], macarrao: [0, 1.5], azeite: [0.3, 1] } },
    risoto: { main: 'arroz', free: ['frango', 'cogumelo'], lev: { frango: [0.5, 2], azeite: [0.3, 1], parmesao: [0.5, 1] } }
  };
  splitFamily({
    id: 'italia', family: 'Cozinha italiana',
    meta: { cat: 'Italiano', tipo: 'Cacciatora, almôndegas, minestrone, risoto', ativo: 30, pas: 30, main: ['Frango', 'Carne moída', 'Feijão branco', 'Arroz'], eq: 'Panela e forno' },
    menuDesc: 'Frango à cacciatora, almôndegas ao sugo, minestrone com feijão branco e risoto de cogumelos com frango.',
    lede: 'Quatro pratos italianos de casa, sem fritura e sem creme, no peso do programa de saúde. Escolha a variação: quantidades, passos e nutrição mudam junto.',
    variantsTitle: 'Prato', variantsLede: 'O dia salvo no calendário leva o nome do prato.',
    variants: [
      { id: 'cacciatora', label: 'Frango à cacciatora', short: 'Cacciatora', desc: 'No tomate, com pimentão e cogumelo.', r: CACCIATORA },
      { id: 'almondegas', label: 'Almôndegas ao sugo', short: 'Almôndegas', desc: 'Assadas, terminadas no molho.', r: ALMONDEGAS },
      { id: 'minestrone', label: 'Minestrone com feijão branco', short: 'Minestrone', desc: 'Sopa grossa, com frango se quiser.', r: MINESTRONE },
      { id: 'risoto', label: 'Risoto de cogumelos com frango', short: 'Risoto', desc: 'Sem manteiga e sem caldo em cubo.', r: RISOTO }
    ]
  }, [
 {
  "id": "cacciatora",
  "family": "Frango à cacciatora",
  "v": [
   "cacciatora"
  ],
  "base": [
   "Frango",
   "Tomate",
   "Pimentão, cebola e cogumelo",
   "Vinagre de vinho e ervas"
  ]
 },
 {
  "id": "almondegas",
  "family": "Almôndegas ao sugo",
  "v": [
   "almondegas"
  ],
  "base": [
   "Carne moída",
   "Ovo e aveia (liga)",
   "Cebola, alho e salsinha",
   "Molho de tomate"
  ]
 },
 {
  "id": "minestrone",
  "family": "Minestrone com feijão branco",
  "v": [
   "minestrone"
  ],
  "base": [
   "Feijão branco",
   "Legumes (cenoura, salsão, abobrinha, repolho)",
   "Tomate",
   "Cebola e alho"
  ]
 },
 {
  "id": "risoto",
  "family": "Risoto de cogumelos com frango",
  "v": [
   "risoto"
  ],
  "base": [
   "Arroz para risoto",
   "Cogumelos",
   "Cebola",
   "Parmesão"
  ]
 }
]);
})();
