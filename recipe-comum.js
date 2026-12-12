/* recipe-comum.js — app 3.7 · 2026-12-09
   Carrega antes das receitas (primeiro item de recipes.json). Traz:
   1. FORNO(): a linha do forno elétrico, com a resistência de cima/baixo em cada fase.
   2. splitFamily(): um cartão = um prato. Separa uma família antiga em pratos, cada um com suas variações de mesma base.
   3. Migração dos dados salvos (calendário, consumo, favoritos, planejamento) dos ids antigos para os pratos novos.
   4. Categorias padrão em vários eixos (CATS_DEF), lidas pelo cats.js. */
(function () {
  /* 3.7.2: soro do iogurte usado em pão, pizza e roti = o soro que sai do iogurte grego do próprio app (recipe-iogurte.js, USDA soro ácido), por 100 g */
  window.SORO_IOG_N = { kcal: 18, prot: 0.76, carb: 3.4, sugar: 3.4, fat: 0.09, sat: 0.06, mono: 0.02, poly: 0, chol: 1, fiber: 0,
    na: 36, ca: 103, fe: 0.02, mg: 9, p: 78, k: 140, zn: 0.43, b1: 0.04, b2: 0.14, b3: 0.08, b6: 0.04, fol: 1 };
  /* ---------- 1. Forno elétrico ---------- */
  const RES = { cb: '▲▼ cima e baixo', b: '▼ só a de baixo', c: '▲ só a de cima (grill)' };
  /* fases: [{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '15 min' }, ...]; o.grade: 'do meio' | 'de baixo' | 'de cima' */
  window.FORNO = function (fases, o) {
    o = o || {};
    return '<li class="forno"><b>Forno elétrico' + (o.grade ? ', grade ' + o.grade : '') + ':</b><br>' +
      fases.map(x => '• <b>' + x.f + '</b>' + (x.T ? ' a ' + x.T + ' °C' : '') + ': ' + RES[x.r] + (x.min ? ', <b>' + x.min + '</b>' : '')).join('<br>') +
      (o.nota ? '<br><span class="why">' + o.nota + '</span>' : '') + '</li>';
  };

  /* ---------- 2. Um cartão = um prato ---------- */
  window.SPLIT_MAP = window.SPLIT_MAP || {};
  window.splitFamily = function (spec, groups) {
    const map = SPLIT_MAP[spec.id] = { _def: groups[0].id };
    const mx = (typeof MX !== 'undefined' && MX[spec.id]) || null;
    groups.forEach(g => {
      const vs = g.v.map(id => { const v = spec.variants.find(x => x.id === id); if (!v) throw new Error('variação ' + spec.id + '/' + id); return v; });
      vs.forEach(v => {
        map[v.id] = g.id;
        if (g.base && !v.r.minimum) v.r.minimum = { title: 'Ingredientes básicos', lede: 'Sem eles já é outro prato. O resto você pode trocar ou tirar.', items: g.base.map(n => ({ name: n })) };
        else if (g.base && v.r.minimum && !v.r.minimum.title) v.r.minimum.title = 'Ingredientes básicos';
      });
      const solo = vs.length === 1;
      const fam = familyOf({
        id: g.id, family: g.family,
        meta: Object.assign({}, spec.meta, { tipo: g.family, main: g.main || spec.meta.main }, g.meta || {}),
        menuDesc: g.menuDesc || (solo ? vs[0].desc : vs.map(v => v.label).join(', ') + '.'),
        lede: g.lede || (solo ? (vs[0].r.lede || vs[0].desc) : spec.lede),
        variantsTitle: 'Variação', variantsLede: g.vlede || 'Mesma base, muda o que vai a mais. O dia salvo no calendário leva o nome da variação.',
        variants: vs.map(v => solo ? Object.assign({}, v, { label: g.family }) : v)
      });
      fam.solo = solo;
      RECIPES.push(fam);
      if (mx) { const m = {}; vs.forEach(v => { if (mx[v.id]) m[v.id] = mx[v.id]; }); if (Object.keys(m).length) MX[g.id] = m; }
    });
  };

  /* Cartão com uma variação só: esconde o seletor e o subtítulo repetido. */
  const st = document.createElement('style');
  st.textContent = 'section.variants[data-solo]{display:none} header:has(+ section.variants[data-solo]) .vname{display:none} li.forno{background:color-mix(in srgb,#E8A33D 12%,transparent);border-radius:10px;padding:8px 10px;margin:6px 0;list-style:none}';
  document.head.appendChild(st);
  if (typeof variantsHTML === 'function') {
    const _vh = variantsHTML;
    variantsHTML = function (r) { const h = _vh(r); return r && r.solo ? h.replace('<section class="card variants"', '<section data-solo class="card variants"') : h; };
  }
  if (typeof entryName === 'function') {
    const _en = entryName;
    entryName = function (e, r) { return r && r.solo ? (r.family || r.title) + (e && e.od ? ' · ' + e.od : '') : _en(e, r); };
  }

  /* ---------- 3. Migração dos dados (uma vez por aparelho) ---------- */
  /* família antiga → { variação: prato novo, _def: prato para referência sem variação } */
  const MIG = {
    frango: { _def: 'frango', grelhado: 'frango', currycasa: 'murghcurry', curryleve: 'murghcurry', xadrez: 'frangoxadrez', estrogonofe: 'estrogonofe' },
    carne: { _def: 'carne', moida: 'carne', chili: 'chili', tempero: 'temperocarne' },
    arroz: { _def: 'arroz', branco: 'arroz', fried: 'friedrice' },
    khichdi: { _def: 'khichdi', khichdi: 'khichdi', moong: 'moongdal', moongpalak: 'moongdal' },
    ovos: { _def: 'ovos', mexidos: 'ovos', cozido: 'ovoscozidos' },
    macarrao: { _def: 'macarrao', alhooleo: 'macarrao', fresca: 'massafresca' },
    salmao: { _def: 'salmao', bake: 'salmao', tare: 'tare' },
    brasil: { _def: 'feijao', feijao: 'feijao', escondidinho: 'escondidinho', moqueca: 'moqueca', picadinho: 'picadinho' },
    italia: { _def: 'cacciatora', cacciatora: 'cacciatora', almondegas: 'almondegas', minestrone: 'minestrone', risoto: 'risoto' },
    mexico: { _def: 'fajitas', fajitas: 'fajitas', bowl: 'burritobowl', tacos: 'tacospeixe', refrito: 'feijaorefrito' },
    orientemedio: { _def: 'shawarma', shawarma: 'shawarma', kafta: 'kafta', homus: 'homus', tabule: 'tabule' },
    indiana: { _def: 'tandoori', tandoori: 'tandoori', palakpaneer: 'palakpaneer', chana: 'chana', rajma: 'rajma' },
    japao: { _def: 'oyakodon', oyakodon: 'oyakodon', teriyaki: 'teriyaki', missoshiru: 'missoshiru' },
    malasia: { _def: 'percik', percik: 'percik', ulam: 'nasiulam', curryverde: 'curryverde' },
    chinacoreia: { _def: 'carnebrocolis', brocolis: 'carnebrocolis', bibimbap: 'bibimbap' },
    mediterraneo: { _def: 'souvlaki', souvlaki: 'souvlaki', gomesdesa: 'gomesdesa' }
  };
  /* ids que a v3.5 já tratava como apelido (ALIAS) e agora são pratos de verdade */
  const OLDV = { friedrice: 'fried', carnemoida: 'moida', estrogonofe: 'estrogonofe', tare: 'tare' };
  window.MIG37 = MIG;
  const nid = (id, v) => { const m = MIG[id]; return m ? (m[v] || m._def) : id; };
  const allOf = id => { const m = MIG[id]; return m ? Object.keys(m).filter(k => k !== '_def').map(k => m[k]).filter((x, i, a) => a.indexOf(x) === i) : [id]; };
  try {
    if (typeof D === 'object' && D && !D.mig37) {
      Object.keys(D.cal || {}).forEach(d => (D.cal[d] || []).forEach(e => {
        if (OLDV[e.id] && !e.v) e.v = OLDV[e.id];
        if (MIG[e.id]) { e.id = nid(e.id, e.v); delete e.vt; }
      }));
      Object.keys(D.log || {}).forEach(k => ((D.log[k] && D.log[k].items) || []).forEach(it => { if (it.rid && MIG[it.rid]) it.rid = nid(it.rid, it.v); }));
      ['fav', 'recent'].forEach(k => { if (Array.isArray(D[k])) { const out = []; D[k].forEach(id => allOf(id).forEach(x => { if (out.indexOf(x) < 0) out.push(x); })); D[k] = k === 'recent' ? out.slice(0, 12) : out; } });
      ['items', 'notes'].forEach(k => { const o = D[k]; if (!o) return; Object.keys(MIG).forEach(id => { if (o[id] != null) { allOf(id).forEach(x => { if (o[x] == null) o[x] = o[id]; }); if (MIG[id]._def !== id) delete o[id]; } }); });
      if (D.rn) Object.keys(MIG).forEach(id => { if (MIG[id]._def !== id) delete D.rn[id]; });
      if (D.plan) {
        if (D.plan.meta) Object.keys(D.plan.meta).forEach(k => { const p = k.split('/'); if (MIG[p[0]]) { const n = nid(p[0], p[1]) + '/' + p[1]; if (n !== k) { D.plan.meta[n] = D.plan.meta[k]; delete D.plan.meta[k]; } } });
        delete D.plan.proj;
      }
      D.mig37 = 1;
      if (typeof save === 'function') save();
    }
  } catch (e) { console.warn('migração 3.7', e); }
  /* referência antiga sem variação (link, favorito vindo de outro aparelho): abre o prato padrão */
  try { Object.keys(MIG).forEach(id => { if (MIG[id]._def !== id) ALIAS[id] = MIG[id]._def; }); Object.keys(OLDV).forEach(id => { if (ALIAS[id]) delete ALIAS[id]; }); } catch (e) {}

  /* ---------- 4. Categorias em eixos (aprovadas pelo Julio) ----------
     Ingrediente principal · Cozinha · Refeição · Tipo · Preparo. Cada prato tem 4 ou mais; o Julio pode trocar no app. */
  window.CATS_ORDER = ["Frango", "Carne", "Peixe", "Ovos", "Laticínios", "Leguminosas", "Tofu e soja", "Grãos e farinhas", "Legumes e verduras", "Brasileira", "Italiana", "Indiana", "Mexicana", "Oriente Médio", "Japonesa", "Chinesa e coreana", "Malaia e tailandesa", "Grega e portuguesa", "Caseira", "Café da manhã", "Almoço", "Janta", "Lanche", "Sobremesa", "Prato principal", "Acompanhamento", "Sopa", "Pães e massas", "Molhos e temperos", "Base caseira", "Doce", "Forno", "Panela de pressão", "Air fryer", "Fermentado", "Sem fogo"];
  window.CATS_DEF = {
    pao: ["Grãos e farinhas", "Brasileira", "Café da manhã", "Lanche", "Pães e massas", "Forno", "Fermentado"],
    pizza: ["Grãos e farinhas", "Laticínios", "Italiana", "Janta", "Pães e massas", "Prato principal", "Forno", "Fermentado"],
    iogurte: ["Laticínios", "Caseira", "Café da manhã", "Lanche", "Base caseira", "Fermentado"],
    ricota: ["Laticínios", "Caseira", "Café da manhã", "Lanche", "Base caseira"],
    frango: ["Frango", "Caseira", "Almoço", "Janta", "Prato principal"],
    murghcurry: ["Frango", "Indiana", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    frangoxadrez: ["Frango", "Chinesa e coreana", "Almoço", "Janta", "Prato principal"],
    estrogonofe: ["Frango", "Laticínios", "Brasileira", "Almoço", "Janta", "Prato principal"],
    carne: ["Carne", "Caseira", "Almoço", "Janta", "Prato principal"],
    chili: ["Carne", "Leguminosas", "Mexicana", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    temperocarne: ["Carne", "Caseira", "Molhos e temperos", "Sem fogo"],
    arroz: ["Grãos e farinhas", "Brasileira", "Almoço", "Janta", "Acompanhamento"],
    friedrice: ["Grãos e farinhas", "Ovos", "Chinesa e coreana", "Almoço", "Janta", "Acompanhamento", "Prato principal"],
    khichdi: ["Leguminosas", "Grãos e farinhas", "Indiana", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    moongdal: ["Leguminosas", "Indiana", "Almoço", "Janta", "Acompanhamento", "Sopa", "Panela de pressão"],
    ovos: ["Ovos", "Caseira", "Café da manhã", "Lanche", "Prato principal"],
    ovoscozidos: ["Ovos", "Caseira", "Café da manhã", "Lanche", "Acompanhamento"],
    panqueca: ["Grãos e farinhas", "Ovos", "Caseira", "Café da manhã", "Lanche", "Pães e massas"],
    aveia: ["Grãos e farinhas", "Laticínios", "Brasileira", "Café da manhã", "Lanche", "Prato principal"],
    macarrao: ["Grãos e farinhas", "Italiana", "Almoço", "Janta", "Pães e massas", "Prato principal"],
    massafresca: ["Grãos e farinhas", "Ovos", "Italiana", "Almoço", "Janta", "Pães e massas", "Base caseira"],
    roti: ["Grãos e farinhas", "Indiana", "Almoço", "Janta", "Café da manhã", "Pães e massas", "Acompanhamento"],
    gajarmatar: ["Legumes e verduras", "Tofu e soja", "Indiana", "Almoço", "Janta", "Acompanhamento"],
    salmao: ["Peixe", "Grãos e farinhas", "Japonesa", "Almoço", "Janta", "Prato principal"],
    tare: ["Japonesa", "Molhos e temperos"],
    tortalimao: ["Laticínios", "Brasileira", "Sobremesa", "Doce", "Forno"],
    pakora: ["Leguminosas", "Legumes e verduras", "Indiana", "Lanche", "Acompanhamento", "Air fryer", "Forno"],
    feijao: ["Leguminosas", "Brasileira", "Almoço", "Janta", "Acompanhamento", "Panela de pressão"],
    escondidinho: ["Frango", "Laticínios", "Brasileira", "Almoço", "Janta", "Prato principal", "Forno"],
    moqueca: ["Peixe", "Brasileira", "Almoço", "Janta", "Prato principal"],
    picadinho: ["Carne", "Legumes e verduras", "Brasileira", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    cacciatora: ["Frango", "Italiana", "Almoço", "Janta", "Prato principal"],
    almondegas: ["Carne", "Italiana", "Almoço", "Janta", "Prato principal", "Forno"],
    minestrone: ["Leguminosas", "Legumes e verduras", "Italiana", "Almoço", "Janta", "Sopa", "Panela de pressão"],
    risoto: ["Grãos e farinhas", "Frango", "Italiana", "Almoço", "Janta", "Prato principal"],
    fajitas: ["Frango", "Mexicana", "Almoço", "Janta", "Prato principal"],
    burritobowl: ["Carne", "Leguminosas", "Grãos e farinhas", "Mexicana", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    tacospeixe: ["Peixe", "Mexicana", "Almoço", "Janta", "Lanche", "Prato principal", "Forno"],
    feijaorefrito: ["Leguminosas", "Mexicana", "Almoço", "Janta", "Lanche", "Acompanhamento", "Panela de pressão"],
    shawarma: ["Frango", "Oriente Médio", "Almoço", "Janta", "Prato principal", "Forno", "Air fryer"],
    kafta: ["Carne", "Oriente Médio", "Almoço", "Janta", "Prato principal", "Air fryer", "Forno"],
    homus: ["Leguminosas", "Oriente Médio", "Lanche", "Acompanhamento", "Molhos e temperos", "Panela de pressão"],
    tabule: ["Grãos e farinhas", "Leguminosas", "Legumes e verduras", "Oriente Médio", "Almoço", "Lanche", "Acompanhamento", "Sem fogo"],
    tandoori: ["Frango", "Indiana", "Almoço", "Janta", "Prato principal", "Forno", "Air fryer"],
    palakpaneer: ["Laticínios", "Legumes e verduras", "Indiana", "Almoço", "Janta", "Prato principal"],
    chana: ["Leguminosas", "Indiana", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    rajma: ["Leguminosas", "Indiana", "Almoço", "Janta", "Prato principal", "Panela de pressão"],
    oyakodon: ["Frango", "Ovos", "Japonesa", "Almoço", "Janta", "Prato principal"],
    teriyaki: ["Peixe", "Japonesa", "Almoço", "Janta", "Prato principal"],
    missoshiru: ["Tofu e soja", "Japonesa", "Café da manhã", "Janta", "Sopa"],
    percik: ["Frango", "Malaia e tailandesa", "Almoço", "Janta", "Prato principal", "Forno"],
    nasiulam: ["Grãos e farinhas", "Peixe", "Malaia e tailandesa", "Almoço", "Prato principal"],
    curryverde: ["Frango", "Malaia e tailandesa", "Almoço", "Janta", "Prato principal"],
    carnebrocolis: ["Carne", "Legumes e verduras", "Chinesa e coreana", "Almoço", "Janta", "Prato principal"],
    bibimbap: ["Grãos e farinhas", "Carne", "Ovos", "Chinesa e coreana", "Almoço", "Janta", "Prato principal"],
    souvlaki: ["Frango", "Grega e portuguesa", "Almoço", "Janta", "Prato principal", "Air fryer", "Forno"],
    gomesdesa: ["Peixe", "Grega e portuguesa", "Almoço", "Janta", "Prato principal", "Forno"]
  };
  /* nomes da versão 3.6 (uma categoria por receita), retirados na primeira abertura da 3.7 */
  const OLD_CATS = ['Panificação', 'Italiano', 'Indiano', 'Brasileiro', 'Carnes e frango', 'Acompanhamentos', 'Japonês', 'Sobremesas', 'Mexicano', 'Malaio', 'Chinês e coreano', 'Mediterrâneo'];
  if (typeof baseCat === 'function') { const _b1 = baseCat; baseCat = function (r) { return (r && CATS_DEF[r.id]) ? CATS_DEF[r.id][0] : _b1(r); }; }
  if (typeof baseCats === 'function') { const _bc = baseCats; baseCats = function (r) { return (r && CATS_DEF[r.id]) ? CATS_DEF[r.id].slice() : _bc(r); }; }
  if (typeof syncCats === 'function') {
    const _sc = syncCats;
    syncCats = function () {
      try {
        const C = catsData(), low = x => norm(x);
        if (!C.v37) {
          C.list = C.list.filter(x => OLD_CATS.map(low).indexOf(low(x)) < 0);
          C.map = {}; C.gone = C.gone.filter(x => CATS_ORDER.map(low).indexOf(low(x)) < 0);
          C.v37 = 1;
        }
        const gone = C.gone.map(low), have = C.list.map(low);
        const std = CATS_ORDER.filter(x => gone.indexOf(low(x)) < 0 && have.indexOf(low(x)) < 0);
        if (std.length) C.list = CATS_ORDER.filter(x => gone.indexOf(low(x)) < 0 && (std.indexOf(x) >= 0 || have.indexOf(low(x)) >= 0)).map(x => { const i = have.indexOf(low(x)); return i >= 0 ? C.list[i] : x; }).concat(C.list.filter(x => CATS_ORDER.map(low).indexOf(low(x)) < 0));
      } catch (e) { console.warn('categorias 3.7', e); }
      return _sc.apply(this, arguments);
    };
  }

  /* ---------- 5. Ingredientes básicos nos pratos que não foram separados ---------- */
  const BASE = {
    pao: ['Farinha', 'Água (ou leite)', 'Fermento', 'Sal'],
    pizza: ['Farinha', 'Água', 'Fermento', 'Sal'],
    iogurte: ['Leite', 'Iogurte natural (fermento)'],
    ricota: ['Leite', 'Ácido (limão ou vinagre)'],
    panqueca: ['Farinha', 'Ovo', 'Líquido (leite ou iogurte)', 'Fermento químico'],
    aveia: ['Aveia', 'Leite'],
    roti: ['Farinha integral (atta)', 'Água'],
    gajarmatar: ['Cenoura (gajar)', 'Ervilha (matar)', 'Cominho e masalas'],
    tortalimao: ['Massa de biscoito', 'Leite condensado', 'Limão'],
    pakora: ['Farinha de grão-de-bico (besan)', 'Legumes ou batata', 'Especiarias']
  };
  const mkMin = l => ({ title: 'Ingredientes básicos', lede: 'Sem eles já é outro prato. O resto você pode trocar ou tirar.', items: l.map(n => ({ name: n })) });
  if (typeof prep === 'function') {
    const _prep = prep;
    prep = function () {
      RECIPES.forEach(r => {
        const l = BASE[r.id]; if (!l) return;
        if (r.minimum) { if (!r.minimum.title) r.minimum.title = 'Ingredientes básicos'; }
        else r.minimum = mkMin(l);
        (r.variants || []).forEach(v => { if (v.over) { if (v.over.minimum) { if (!v.over.minimum.title) v.over.minimum.title = 'Ingredientes básicos'; } else v.over.minimum = r.minimum; } });
      });
      return _prep.apply(this, arguments);
    };
  }
})();
