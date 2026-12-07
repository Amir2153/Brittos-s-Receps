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
