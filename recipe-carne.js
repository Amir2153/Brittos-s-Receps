/* RECEITA: carne — família Carne (moída, chili de búfalo, tempero seco) · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };
  const CA_MOIDA = cap(() => {
/* ===== RECEITA: carnemoida — Carne moída bem dourada =====
   v01 · 2026-12-03 · padrão do cartão v05 (motor v05). */
(function () {
  const PORTION_RAW = 150, NA_LIMIT = 400, LEVA = 500;
  const SALT = { low: 0.004, std: 0.0044, high: 0.008 };
  const BEEF = {
    l95: { label: '95/5', loss: 0.28, n: { kcal: 137, carb: 0, prot: 21.4, fat: 5, sat: 2.2, mono: 2.1, poly: 0.2, chol: 62, fiber: 0, na: 66, ca: 10, fe: 2.4, mg: 22, p: 198, k: 346, zn: 5.2, b3: 5.8, b6: 0.4 } },
    l90: { label: '90/10', loss: 0.30, n: { kcal: 176, carb: 0, prot: 20, fat: 10, sat: 3.9, mono: 4.2, poly: 0.3, chol: 65, fiber: 0, na: 66, ca: 12, fe: 2.2, mg: 20, p: 184, k: 321, zn: 4.8, b3: 5.3, b6: 0.37 } },
    l80: { label: '80/20', loss: 0.34, n: { kcal: 254, carb: 0, prot: 17.2, fat: 20, sat: 7.6, mono: 8.9, poly: 0.5, chol: 71, fiber: 0, na: 66, ca: 18, fe: 1.9, mg: 17, p: 158, k: 270, zn: 4.2, b3: 4.2, b6: 0.32 } }
  };
  const N = {
    oil: { kcal: 884, fat: 100, sat: 15.7, mono: 22.8, poly: 57.7 },
    salt: { na: 39340 },
    onion: { kcal: 40, carb: 9.3, prot: 1.1, fat: 0.1, fiber: 1.7, na: 4, ca: 23, fe: 0.2, mg: 10, p: 29, k: 146 },
    garlic: { kcal: 149, carb: 33, prot: 6.4, fat: 0.5, fiber: 2.1, na: 17, ca: 181, fe: 1.7, mg: 25, p: 153, k: 401 },
    tomato: { kcal: 18, carb: 3.9, prot: 0.9, fat: 0.2, fiber: 1.2, na: 5, ca: 10, fe: 0.3, mg: 11, p: 24, k: 237 },
    puree: { kcal: 38, carb: 9, prot: 1.7, fat: 0.2, fiber: 1.9, na: 28, ca: 18, fe: 1.8, mg: 23, p: 40, k: 439 },
    carrot: { kcal: 41, carb: 9.6, prot: 0.9, fat: 0.2, fiber: 2.8, na: 69, ca: 33, fe: 0.3, mg: 12, p: 35, k: 320 },
    peas: { kcal: 81, carb: 14.5, prot: 5.4, fat: 0.4, fiber: 5.1, na: 5, ca: 25, fe: 1.5, mg: 33, p: 108, k: 244 },
    pepper: { kcal: 20, carb: 4.6, prot: 0.9, fat: 0.2, fiber: 1.7, na: 3, ca: 10, fe: 0.3, mg: 10, p: 20, k: 175 },
    ginger: { kcal: 80, carb: 17.8, prot: 1.8, fat: 0.8, fiber: 2, na: 13, ca: 16, fe: 0.6, mg: 43, p: 34, k: 415 },
    spice: { kcal: 330, carb: 55, prot: 13, fat: 13, fiber: 25, na: 60, ca: 500, fe: 18, mg: 200, p: 350, k: 1700 },
    herb: { kcal: 23, carb: 3.7, prot: 2.1, fat: 0.5, fiber: 2.8, na: 46, ca: 67, fe: 1.8, mg: 26, p: 48, k: 521 }
  };
  /* g por kg de carne crua; y = fração que sobra no fogo */
  const X = [
    { id: 'tomato', label: 'Tomate', name: 'Tomate (tamatar)', sub: 'sem pele e sem sementes, picado', per: 200, y: 0.6, moist: 94 },
    { id: 'puree', label: 'Purê de tomate', name: 'Purê de tomate (tomato puree)', sub: 'sem sal: confira o rótulo', per: 200, y: 0.75, moist: 89 },
    { id: 'carrot', label: 'Cenoura', name: 'Cenoura (gajar)', sub: 'ralada ou em cubinhos', per: 150, y: 0.9, moist: 88 },
    { id: 'peas', label: 'Ervilha', name: 'Ervilha (matar)', sub: 'congelada serve', per: 150, y: 0.9, moist: 79 },
    { id: 'pepper', label: 'Pimentão', name: 'Pimentão (shimla mirch)', sub: 'em cubinhos', per: 150, y: 0.85, moist: 93 },
    { id: 'ginger', label: 'Gengibre', name: 'Gengibre (adrak)', sub: 'ralado', per: 15, y: 1, moist: 79 },
    { id: 'paprika', label: 'Páprica defumada', name: 'Páprica defumada', sub: '', per: 6, y: 1, moist: 10, n: 'spice' },
    { id: 'cumin', label: 'Cominho', name: 'Cominho (jeera)', sub: 'em pó', per: 4, y: 1, moist: 8, n: 'spice' },
    { id: 'garam', label: 'Garam masala', name: 'Garam masala', sub: 'sem sal', per: 6, y: 1, moist: 8, n: 'spice' },
    { id: 'turmeric', label: 'Cúrcuma', name: 'Cúrcuma (haldi)', sub: '', per: 2, y: 1, moist: 10, n: 'spice' },
    { id: 'oregano', label: 'Orégano', name: 'Orégano seco', sub: '', per: 2, y: 1, moist: 10, n: 'spice' },
    { id: 'herb', label: 'Cheiro-verde', name: 'Salsinha ou coentro (dhania)', sub: 'só no final', per: 20, y: 1, moist: 90 }
  ];
  const KEYS = { beef: 'carne', onion: 'cebola', garlic: 'alho', salt: 'sal', oil: 'óleo' };
  const PANS = { kadai: 'Kadai ou ferro: aqueça 3 minutos em fogo <b>alto</b>.', inox: 'Inox: aqueça 3 minutos em fogo <b>médio-alto</b>, até a gota de água deslizar.', non: 'Antiaderente: aqueça 1 minuto em fogo <b>médio-alto</b>, nunca vazia em fogo alto.' };
  const g = v => nf0.format(Math.round(v)) + ' g';

  function calc(st) {
    const o = st.opts || {}, xs = o.minimal ? {} : (st.xs || {}), skip = st.skip || {}, ov = st.ov || {};
    const use = id => !skip[id];
    const B = BEEF[o.fat] || BEEF.l95, ch = st.amount;
    const beef = ov.beef != null ? Number(ov.beef) : ch;
    const q = per => Math.max(1, Math.round(beef * per));
    const b0 = { beef: ch, oil: use('oil') ? q(0.015) : 0, onion: use('onion') ? q(0.2) : 0, garlic: use('garlic') ? q(0.015) : 0, salt: use('salt') ? q(SALT[o.salt] || SALT.std) : 0 };
    if (!use('beef')) b0.beef = 0;
    X.forEach(e => { b0[e.id] = xs[e.id] ? q(e.per / 1000) : 0; });
    const x = Object.assign({}, b0);
    Object.keys(ov).forEach(k => { const v = Number(ov[k]); if (b0[k] > 0 && isFinite(v) && v >= 0) x[k] = v; });
    const parts = [{ g: x.beef, y: 1 - B.loss, moist: 73, n: B.n }, { g: x.oil, y: 1, moist: 0, n: N.oil }, { g: x.onion, y: 0.7, moist: 89, n: N.onion }, { g: x.garlic, y: 1, moist: 59, n: N.garlic }, { g: x.salt, y: 1, moist: 0, n: N.salt }]
      .concat(X.map(e => ({ g: x[e.id], y: e.y, moist: e.moist, n: N[e.n || e.id] })));
    const cooked = parts.reduce((s, p) => s + p.g * p.y, 0) || 1;
    const P = Math.max(1, x.beef / PORTION_RAW);
    return { o, use, B, x, b0, parts, cooked, P, perP: cooked / P, lots: Math.max(1, Math.ceil(x.beef / LEVA)), pan: PANS[o.pan] ? o.pan : 'kadai' };
  }
  const mixOf = c => ({ comps: c.parts.map(p => ({ g: p.g, moist: p.moist, n: p.n })), cookedG: c.cooked });

  function rows(c) {
    const out = [];
    const key = (id, name, sub) => out.push({ id, key: true, label: KEYS[id], name, sub, off: !c.use(id), offNote: 'removido da receita', vs: g(c.x[id]), orig: c.b0[id], num: c.x[id], u: 'g' });
    key('beef', 'Carne moída (keema)', c.B.label + ', halal, bem seca');
    key('onion', 'Cebola roxa (pyaz)', 'picada fina');
    key('garlic', 'Alho (lahsun)', 'picado');
    key('salt', 'Sal (namak)', 'só depois de dourar');
    key('oil', 'Óleo (tel)', 'sem ghee nem manteiga');
    X.forEach(e => { if (c.b0[e.id] > 0) out.push({ id: e.id, name: e.name, sub: e.sub, tag: 'adicional', vs: g(c.x[e.id]), orig: c.b0[e.id], num: c.x[e.id], u: 'g' }); });
    return out;
  }

  function verdicts(c, n) {
    const v = [], off = Object.keys(KEYS).filter(id => !c.use(id));
    if (off.length) v.push({ cls: off.includes('beef') ? 'crit' : 'warn', pill: 'Muda o resultado', title: 'Sem ' + off.map(i => KEYS[i]).join(', '), desc: 'O prato perde parte da identidade. Marque “Usar” para voltar.' });
    v.push(c.lots === 1 ? { cls: 'good', pill: 'Tranquilo', title: 'Doure numa leva só', desc: 'Até cerca de 500 g de carne numa kadai ou frigideira de 28 a 30 cm.' }
      : { cls: 'warn', pill: 'Em levas', title: 'Doure em ' + c.lots + ' levas de cerca de ' + g(c.x.beef / c.lots), desc: 'Panela lotada solta água e a carne cozinha em vez de dourar.' });
    const na = n.na * c.perP / 100;
    v.push({ cls: na <= NA_LIMIT ? 'good' : 'warn', pill: na <= NA_LIMIT ? 'Dentro da meta' : 'Acima da meta', title: '≈ ' + nf0.format(na) + ' mg de sódio por porção', desc: 'Meta: até ' + NA_LIMIT + ' mg por porção (150 g de carne crua).' });
    if (c.o.fat === 'l80') v.push({ cls: 'warn', pill: 'Gordura alta', title: 'A carne 80/20 pesa na meta de gordura', desc: 'Escorra a gordura depois de dourar, ou prefira 95/5.' });
    return v;
  }

  function steps(c) {
    const x = c.x, L = c.lots, has = id => x[id] > 0;
    const list = ids => ids.filter(has).map(i => X.find(e => e.id === i).label.toLowerCase() + ' (<b>' + g(x[i]) + '</b>)').join(', ');
    const s = [];
    s.push({ id: 'prep', title: 'Preparar e secar', body: '<ul><li>Pique ' + (has('onion') ? 'a cebola (<b>' + g(x.onion) + '</b>)' : 'os legumes') + (has('garlic') ? ' e o alho (<b>' + g(x.garlic) + '</b>)' : '') + '.</li><li>Seque a carne (<b>' + g(x.beef) + '</b>) com papel-toalha e desfaça em pedaços grandes.</li></ul><p class="tip">Deixe a carne na geladeira até a hora do fogo.</p>' });
    s.push({ id: 'doura', title: 'Dourar a carne', body: (L > 1 ? '<p class="lotnote">' + L + ' levas de cerca de ' + g(x.beef / L) + ', com o óleo dividido.</p>' : '') + '<ul><li>' + PANS[c.pan] + '</li>' + (has('oil') ? '<li>Junte o óleo (<b>' + g(x.oil / L) + '</b> por leva).</li>' : '') + '<li>Espalhe a carne, aperte contra o fundo e <b>não mexa por 3 a 4 minutos</b>, até formar crosta.</li><li>Vire em blocos, quebre e doure mais <b>3 minutos</b>. Reserve.</li></ul><p class="tip">A crosta é o sabor: se aparecer líquido, a panela está fria ou cheia.</p>', timers: [{ id: 'crosta', label: 'Crosta sem mexer', secs: 210 }] });
    const ar = list(['ginger']), sp = list(['paprika', 'cumin', 'garam', 'turmeric', 'oregano']);
    s.push({ id: 'refoga', title: 'Refogado na mesma panela', body: '<ul>' + (has('onion') ? '<li>Fogo médio: cebola por <b>5 minutos</b>, raspando o fundo (um gole de água ajuda).</li>' : '') + (has('garlic') || ar ? '<li>' + [has('garlic') ? 'alho' : '', ar].filter(Boolean).join(', ') + ': 40 segundos.</li>' : '') + (list(['carrot', 'pepper']) ? '<li>Junte ' + list(['carrot', 'pepper']) + ': 4 minutos.</li>' : '') + (sp ? '<li>Especiarias: ' + sp + '. Mexa 30 segundos em fogo baixo, sem queimar.</li>' : '') + '</ul>', timers: [{ id: 'cebola', label: 'Cebola', secs: 300 }] });
    const wet = list(['tomato', 'puree', 'peas']);
    s.push({ id: 'junta', title: 'Juntar e apurar', body: '<ul><li>Volte a carne' + (has('salt') ? ', junte o sal (<b>' + g(x.salt) + '</b>)' : '') + (wet ? ' e ' + wet : '') + '.</li><li>' + (has('tomato') || has('puree') ? 'Fogo baixo, tampado, <b>15 minutos</b>; destampe e reduza.' : 'Junte um pouco de água, tampe por <b>8 minutos</b> em fogo baixo e deixe secar.') + '</li></ul>', timers: [{ id: 'apura', label: 'Apurar', secs: has('tomato') || has('puree') ? 900 : 480 }] });
    s.push({ id: 'fim', title: 'Finalizar e guardar', body: '<ul><li>A carne moída deve chegar a <b>71 °C</b>.</li>' + (has('herb') ? '<li>Fora do fogo, junte o cheiro-verde (<b>' + g(x.herb) + '</b>).</li>' : '') + '<li>Sobras: geladeira em até 1 hora, por até 3 dias; congelada, até 3 meses.</li></ul>' });
    return s;
  }

  const grp = (id, title, ids, extra) => Object.assign({ id, title, items: ids.map(i => ({ id: i, label: X.find(e => e.id === i).label })) }, extra);
  RECIPES.push({
    id: 'carnemoida', ovNative: true,
    meta: { cat: 'Brasileiro', tipo: 'Carnes e frango', ativo: 25, pas: 15, main: ['Carne moída'], eq: 'Kadai ou frigideira', minOpts: { minimal: '1' } },
    title: 'Carne moída bem dourada',
    menuDesc: 'De 250 g a 2 kg: base brasileira e variações ragu, tex-mex e keema matar.',
    lede: 'Carne dourada primeiro, refogado depois, na mesma panela. Escolha o peso e marque uma variação.',
    amount: { label: 'Carne moída crua', min: 250, max: 2000, step: 50, def: 1000, unit: 'g', ticks: ['250 g', '1 kg', '2 kg'], presets: [{ label: '500 g', amount: 500 }, { label: '1 kg', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'fat', label: 'Carne', choices: [{ id: 'l95', label: '95/5' }, { id: 'l90', label: '90/10' }, { id: 'l80', label: '80/20' }], def: 'l95' },
      { id: 'salt', label: 'Sal', choices: [{ id: 'low', label: '0,4%' }, { id: 'std', label: '0,44%' }, { id: 'high', label: '0,8%' }], def: 'std' },
      { id: 'pan', label: 'Panela', choices: [{ id: 'kadai', label: 'Kadai ou ferro' }, { id: 'inox', label: 'Inox' }, { id: 'non', label: 'Antiaderente' }], def: 'kadai' }
    ],
    extras: { title: 'Adicionais e variações', def: ['tomato', 'herb'], groups: [
      grp('br', 'Brasileira', ['tomato', 'carrot', 'herb'], { all: 'Montar esta variação', none: 'Limpar' }),
      grp('it', 'Ragu italiano', ['puree', 'carrot', 'oregano'], { all: 'Montar esta variação', none: 'Limpar' }),
      grp('mx', 'Tex-Mex', ['tomato', 'pepper', 'paprika', 'cumin'], { all: 'Montar esta variação', none: 'Limpar' }),
      grp('in', 'Keema matar', ['tomato', 'peas', 'ginger', 'cumin', 'garam', 'turmeric', 'herb'], { all: 'Montar esta variação', none: 'Limpar' })
    ] },
    minimum: { title: 'Ingredientes mínimos', items: [{ id: 'beef', name: 'Carne moída', why: 'a base' }, { id: 'onion', name: 'Cebola', why: 'doçura do refogado' }, { id: 'garlic', name: 'Alho', why: 'aroma' }, { id: 'salt', name: 'Sal', why: 'tempero' }, { id: 'oil', name: 'Óleo', why: 'dourar sem grudar' }] },
    compute(st) {
      const c = calc(st); c.rows = rows(c);
      c.totalRow = { name: 'Pronto, estimado', v: c.cooked, p: c.cooked };
      c.tableNote = 'Tudo em gramas inteiras.';
      const n = mixNutri(mixOf(c).comps, c.cooked), f = c.perP / 100;
      c.tiles = [{ k: 'Pronto, estimado', v: g(c.cooked), s: '≈ ' + nf1.format(c.P) + ' porções de ' + g(c.perP) },
        { k: 'Por porção', v: nf0.format(n.prot * f) + ' g de proteína', s: nf0.format(n.kcal * f) + ' kcal · ' + nf0.format(n.fat * f) + ' g de gordura' }];
      c.verdicts = verdicts(c, n); c.steps = steps(c); c.lots = 1;
      return c;
    },
    notes: ['Porção de referência: 150 g de carne crua.', 'Diverticulite: tomate sem pele e sem sementes e legumes bem cozidos são mais suaves; em crise, siga a orientação do médico.', 'Purê de tomate no ragu: use sem tomate fresco, se quiser o molho clássico (desmarque “Tomate”).'],
    verse: '1Co 10.31 e Pv 31.15: preparar o alimento da casa é serviço, e a mesa pode glorificar a Deus. Tudo é dom bom recebido com gratidão (1Tm 4.4,5).',
    nutri: { eatLabel: 'Carne consumida', of: 'carne moída pronta', intro: 'Informe as gramas já prontas.', defaultEat: 150, options: [], hide: ['sugar', 'addsugar', 'trans', 'b1', 'b2', 'fol', 'cu', 'mn'],
      chips(c) { return [{ label: '100 g', g: 100 }, { label: '1 porção · ' + nf0.format(c.perP) + ' g', g: Math.round(c.perP) }, { label: '200 g', g: 200 }]; },
      mix(c) { return mixOf(c); },
      fine: ['Estimativa: carne, USDA (valores arredondados); especiarias com um perfil médio. Perdas no fogo são hipóteses. Toda a gordura da carne entra na conta.'] }
  });
})();
/* ===== FIM DA RECEITA: carnemoida ===== */

  });

  const CHILI = dishOf({
    id: 'chili', per: 1000,
    meta: { cat: 'Mexicano', tipo: 'Carnes', ativo: 40, pas: 90, main: ['Filé de búfalo', 'Rajma'], eq: 'Panela de pressão' },
    title: 'Chili de búfalo com rajma', lede: 'Filé de búfalo selado e cozido na pressão, rajma kashmiri cozida à parte sem tempero, e tudo junto com páprica defumada, orégano e taco seasoning. Base: 1 kg de carne para 500 g de rajma seca.',
    amount: { label: 'Filé de búfalo (cru)', min: 500, max: 3000, step: 250, def: 1000, unit: 'g', ticks: ['500 g', '1,75 kg', '3 kg'], presets: [{ label: '1 kg · como fiz', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'gord', label: 'Gordura do refogado', choices: [{ id: 'ghee', label: 'Ghee (como fiz)' }, { id: 'oleo', label: 'Óleo, 5 ml por porção' }], def: 'ghee' },
      { id: 'feijao', label: 'Rajma', choices: [{ id: 'seca', label: 'Seca, cozinho em casa' }, { id: 'lata', label: 'Já cozida' }], def: 'seca' }
    ],
    servings: c => Math.max(1, Math.round(c.q.carne / 150)), oilCheck: false,
    ing: [
      { id: 'carne', name: 'Filé de búfalo (carabeef)', sub: 'em cubos de 2 cm', q: 1000, loss: 0.3, n: NUT.bufalo },
      { id: 'rajma', name: 'Rajma kashmiri seca', q: 500, when: o => o.feijao === 'seca', n: NUT.rajma, moist: 11, loss: -1.4, h: () => 'deixe de molho na véspera' },
      { id: 'rajmac', name: 'Rajma cozida e escorrida', q: 1250, when: o => o.feijao === 'lata', n: (() => { const o = {}; Object.keys(NUT.rajma).forEach(k => { o[k] = NUT.rajma[k] / 2.5; }); return o; })(), moist: 64 },
      { id: 'cebola', name: 'Cebola (pyaz)', q: 100, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') },
      { id: 'alho', name: 'Alho (lahsun)', q: 50, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') },
      { id: 'ghee', name: 'Ghee', q: 30, when: o => o.gord === 'ghee', n: NUT.ghee, oil: true },
      { id: 'oleo', name: 'Óleo (tel)', q: 31, sub: '5 ml por porção', when: o => o.gord === 'oleo', n: NUT.oleo, oil: true },
      { id: 'taco', name: 'Taco seasoning', q: 25, n: NUT.taco, sub: 'já tem sal: não salgue antes de provar', h: g => H.csopa(g, 8) },
      { id: 'paprica', name: 'Páprica defumada', q: 10, n: NUT.paprica, h: g => H.csopa(g, 7) },
      { id: 'oregano', name: 'Orégano seco', q: 3, n: NUT.oregano, h: g => H.csopa(g, 1.5) },
      { id: 'agua', name: 'Água para a pressão', q: 300, loss: 0.7, moist: 100, n: {} }
    ],
    steps: c => {
      const q = c.q, g = c.g, s = [];
      if (q.rajma) s.push({ id: 'rajma', title: 'Rajma (véspera e cozimento)', body: '<ul><li>Deixe ' + g('rajma') + ' de rajma de molho na véspera, de 8 a 12 horas. Descarte a água.</li><li>Cozinhe na pressão com água limpa cobrindo 3 dedos, <b>sem sal e sem tempero</b>: 15 minutos depois do apito. Escorra.</li></ul>', timers: [{ id: 'rajma', label: 'Rajma na pressão', secs: 900 }] });
      s.push({ id: 'refogado', title: 'Refogar', body: '<ul><li>Na panela de pressão aberta, aqueça ' + (q.ghee ? g('ghee') + ' de ghee' : g('oleo') + ' de óleo') + ' e doure a cebola (' + g('cebola') + '), uns 6 minutos.</li><li>Junte o alho (' + g('alho') + ') e mexa 1 minuto.</li></ul>', timers: [{ id: 'cebola', label: 'Cebola', secs: 360 }] });
      s.push({ id: 'sela', title: 'Selar a carne', body: '<ul><li>Seque a carne no papel-toalha. Sele em levas de até 400 g, em fogo alto, até dourar por fora.</li><li>Volte tudo à panela.</li></ul>' });
      s.push({ id: 'pressao', title: 'Pressão', body: '<ul><li>Junte ' + g('agua') + ' de água, feche e cozinhe <b>10 minutos</b> depois do apito.</li><li>Deixe a pressão sair sozinha.</li></ul>', timers: [{ id: 'pressao', label: 'Carne na pressão', secs: 600 }] });
      s.push({ id: 'junta', title: 'Juntar e temperar', body: '<ul><li>Junte a rajma cozida, a páprica (' + g('paprica') + '), o orégano (' + g('oregano') + ') e o taco seasoning (' + g('taco') + ').</li><li>Ferva destampado, mexendo, até engrossar, uns <b>10 minutos</b>. Prove antes de pôr qualquer sal.</li></ul>', timers: [{ id: 'reduz', label: 'Engrossar', secs: 600 }] });
      return s;
    },
    eatLabel: 'Chili consumido', of: 'chili pronto', defaultEat: 350,
    fine: ['Taco seasoning: estimativa média de rótulo (com sal). Rajma seca rende cerca de 2,5 vezes o peso cozida.']
  });
  const TEMPERO = dishOf({
    id: 'tempero', per: 1000,
    meta: { cat: 'Temperos', tipo: 'Carnes', ativo: 5, pas: 30, main: ['Páprica defumada'], eq: 'Tigela' },
    title: 'Tempero seco para carne', lede: 'Mistura seca de sabor marcante e defumado. A páprica defumada é a estrela. Base por kg de carne: 9 g de sal, 6 g de italian seasoning, 2,5 g de pimenta-do-reino e 11 g de páprica defumada.',
    amount: { label: 'Carne a temperar (crua)', min: 250, max: 5000, step: 250, def: 1000, unit: 'g', ticks: ['250 g', '2,5 kg', '5 kg'], presets: [{ label: '1 kg', amount: 1000 }, { label: '2 kg', amount: 2000 }] },
    options: [
      { id: 'carne', label: 'Carne', choices: [{ id: 'bufalo', label: 'Búfalo ou boi' }, { id: 'frango', label: 'Frango' }], def: 'bufalo' },
      { id: 'sal', label: 'Sal', choices: [{ id: 'cheio', label: '9 g por kg' }, { id: 'menos', label: '5 g por kg' }], def: 'menos' },
      { id: 'desc', label: 'Descanso', choices: [{ id: 'curto', label: '30 minutos' }, { id: 'noite', label: 'Na geladeira, de um dia para o outro' }], def: 'noite' }
    ],
    servings: c => Math.max(1, Math.round(c.q.carne / 150)),
    ing: [
      { id: 'carne', name: 'Carne crua', label: 'Carne', q: 1000, n: o => o.carne === 'frango' ? NUT.frango : NUT.bufalo, loss: 0.25, sub: 'em bifes ou peça, seca no papel-toalha' },
      { id: 'sal', name: 'Sal iodado (namak)', q: o => o.sal === 'cheio' ? 9 : 5, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) },
      { id: 'italiano', name: 'Italian seasoning', q: 6, n: NUT.italiano, h: g => H.csopa(g, 5) },
      { id: 'pimenta', name: 'Pimenta-do-reino moída (kali mirch)', q: 2.5, n: NUT.pimentareino, h: g => H.ccha(g, 2.5) },
      { id: 'paprica', name: 'Páprica defumada', q: 11, n: NUT.paprica, h: g => H.csopa(g, 7) }
    ],
    steps: c => {
      const g = c.g, s = [];
      s.push({ id: 'mistura', title: 'Misturar o tempero', body: '<ul><li>Numa tigela, misture o sal, o italian seasoning, a pimenta e a páprica até ficar homogêneo.</li><li>Sobrou? Guarde em pote seco e fechado.</li></ul>' });
      s.push({ id: 'esfrega', title: 'Secar e esfregar', body: '<ul><li>Seque a carne com papel-toalha.</li><li>Esfregue o tempero por toda a superfície, pressionando.</li></ul>' });
      if (c.o.desc === 'noite') s.push({ id: 'descansa', title: 'Descansar na geladeira', body: '<ul><li>Coberta, na geladeira, de um dia para o outro: o sal entra fundo e o sabor fica uniforme.</li><li>Tire 15 minutos antes de ir ao fogo. Em cozinha acima de 28 °C, não deixe mais que isso fora da geladeira.</li></ul>' });
      else s.push({ id: 'descansa', title: 'Descansar', body: '<ul><li>Deixe 30 minutos, coberta, na geladeira.</li></ul>', timers: [{ id: 'descansa', label: 'Descanso', secs: 1800 }] });
      s.push({ id: 'sela', title: 'Selar', body: '<ul><li>Fogo alto (grelha, chapa ou frigideira) até formar crosta dourada. A páprica ajuda na cor.</li><li>Termine no ponto em fogo mais baixo ou no forno, conforme o corte.</li></ul>' });
      return s;
    },
    eatLabel: 'Carne pronta consumida', of: 'carne temperada pronta', defaultEat: 150,
    fine: ['A carne perde cerca de 25% de água ao selar.']
  });

  splitFamily({
    id: 'carne', family: 'Carne',
    meta: { cat: 'Carnes e frango', tipo: 'Carnes', ativo: 25, pas: 30, main: ['Carne'], eq: 'Kadai, frigideira ou pressão' },
    menuDesc: 'Carne moída, chili de búfalo com rajma e o tempero seco para carne.',
    lede: 'Carne em três jeitos. Escolha a variação: quantidades, passos e nutrição mudam junto, e o histórico guarda o nome do que você fez.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'moida', label: 'Carne moída', short: 'Moída', desc: 'Refogada na kadai, em levas.', r: CA_MOIDA },
      { id: 'chili', label: 'Chili de búfalo com rajma', short: 'Chili', desc: 'Pressão, páprica defumada e taco seasoning.', r: CHILI },
      { id: 'tempero', label: 'Tempero seco para carne', short: 'Tempero seco', desc: 'Páprica defumada, italian seasoning, pimenta e sal.', r: TEMPERO }
    ]
  }, [
 {
  "id": "carne",
  "family": "Carne moída refogada",
  "v": [
   "moida"
  ],
  "base": [
   "Carne moída",
   "Cebola",
   "Alho",
   "Sal"
  ]
 },
 {
  "id": "chili",
  "family": "Chili com rajma",
  "v": [
   "chili"
  ],
  "base": [
   "Carne (búfalo ou boi)",
   "Feijão (rajma)",
   "Cebola e alho",
   "Tempero de chili (cominho, páprica, orégano, pimenta)"
  ]
 },
 {
  "id": "temperocarne",
  "family": "Tempero seco para carne",
  "v": [
   "tempero"
  ],
  "base": [
   "Sal",
   "Pimenta-do-reino",
   "Páprica",
   "Ervas (italian seasoning)"
  ]
 }
]);

})();
