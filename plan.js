/* ===== Planejamento v1 (app 3.6+) — Projeção com espaços P/C/G, metadados por receita, visitas e lista de compras =====
   Arquivo à parte do index.html: só redefine funções da casca (screenProjecao, pageCompras, mealLines, decorate, renderRecipe)
   e acrescenta ações em ACT. Dados novos ficam em D.plan (vão no backup). Valores iniciais em plan-meta.js. */
(function () {
  const ML = ['Café da manhã', 'Almoço', 'Janta', 'Lanches/Outros'];
  const MSH = ['Café', 'Almoço', 'Janta', 'Lanche'];
  const SLOTN = { P: 'Proteína', C: 'Carboidrato', G: 'Gordura', '*': 'Lanche' };
  const SLOTS = ['P', 'C', 'G']; /*v40: só P, C e G (L vira P+C, V vira C) */
  const REFL = { p: 'Preferível', a: 'Aceita', n: 'Não entra' };
  const PERL = { sem: 'Por semana', mes: 'Por mês', xm: 'A cada X meses' };
  const PM = () => window.PLAN_META || {};
  /* 3.8 alimentos */ const alimIt = it => !!(it && (it.simple || (R(it.id) || {}).alim));
  const SIMPLE = () => window.PLAN_SIMPLE || [];

  /* ---- dados ---- */
  function PD() {
    if (!D.plan || typeof D.plan !== 'object') D.plan = {};
    const P = D.plan;
    if (!P.meta) P.meta = {};
    if (!P.vis) P.vis = {};
    if (!P.cfg) P.cfg = { meals: [0, 1, 2], veg: false, shop: 7, shopView: 'soma' };
    return P;
  }
  const famBase = () => Math.max(1, (D.people || []).length || 2);
  /* 3.7.2: visitas por refeição. P.vis[d] = quantas pessoas; P.visM[d] = refeições (índices de ML) em que estão; sem visM = todas */
  function visFor(d, mi) { const P = PD(), n = P.vis[d] || 0; if (!n) return 0; const ms = P.visM && P.visM[d]; return !ms || ms.indexOf(mi < 0 ? 3 : mi) >= 0 ? n : 0; }
  function visMealsTxt(d) { const P = PD(), ms = P.visM && P.visM[d]; return ms && ms.length < 4 ? ms.slice().sort().map(i => MSH[i]).join(', ') : ''; }
  function visLabel(d) { const n = PD().vis[d] || 0; if (!n) return 'Visitas: 0'; const t = visMealsTxt(d); return '+' + n + (n === 1 ? ' visita' : ' visitas') + (t ? ' · ' + t : ''); }
  function visOf(e, d) { const P = PD(); if (P.vis[d] != null) return visFor(d, ML.indexOf(e && e.k)); return e && e.vis != null && !e.pj ? e.vis : 0; }

  /* ---- itens planejáveis: cada variação de cada receita + itens simples ---- */
  let ITEMS = null;
  function items() {
    if (ITEMS && ITEMS._n === RECIPES.length) return ITEMS;
    const out = [];
    RECIPES.forEach(r => {
      (r.variants || [null]).forEach(v => out.push({ key: r.id + '/' + (v ? v.id : ''), id: r.id, v: v ? v.id : null,
        get label() { return (r.family || r.title) + (v && r.variants.length > 1 ? ' · ' + v.label : ''); },
        get short() { const f = r.family || r.title; if (!v || r.variants.length < 2) return f; const w = norm(f).split(' ')[0];
          return /^cozinha/.test(norm(f)) || norm(v.label).indexOf(w) >= 0 || v.label.length > 14 ? v.label : f + ' ' + v.label.charAt(0).toLowerCase() + v.label.slice(1); } }));
    });
    SIMPLE().forEach(s => out.push({ key: 's:' + s.id, simple: s, label: s.label, short: s.label }));
    out._n = RECIPES.length; ITEMS = out; return out;
  }
  const byKey = k => items().find(x => x.key === k);
  function keyOfEntry(e) {
    if (e.id === '_s') return 's:' + e.s;
    const r = R(e.id); if (!r) return null;
    const v = e.v || (r.variants ? (ALIAS[e.id] === r.id && e.id === 'friedrice' ? 'fried' : (r.variantDef || r.variants[0].id)) : '');
    return r.id + '/' + (v || '');
  }
  function infer(it) {
    const r = R(it.id), m = (r && r.m) || {}, cat = norm(m.cat || '');
    let p = '';
    if (m.prot >= 12) p += 'P';
    if (m.carb >= 18) p += 'C';
    if (m.fat >= 7) p += 'G';
    if (p.indexOf('P') >= 0 && p.indexOf('C') >= 0 && p.indexOf('G') >= 0) p = 'X';
    let rr = 'nppa';
    if (/cafe/.test(cat)) rr = 'pnnp';
    else if (/sobremesa|doce|bolo/.test(cat)) rr = 'nnnp';
    else if (/panific|pao/.test(cat)) rr = 'pnaa';
    return { r: rr, p: p || 'C' };
  }
  function baseMeta(it) {
    if (it.simple) return { r: it.simple.r, p: it.simple.p };
    const pm = PM(), r = R(it.id);
    const own = r && r.meta && r.meta.plan;
    const ownV = own && it.v && own[it.v];
    return Object.assign({}, pm[it.key] || pm[it.id + '/'] || (ownV || (own && own.r ? own : null)) || infer(it));
  }
  function metaOf(it) {
    const b = baseMeta(it), u = PD().meta[it.key];
    const m = Object.assign({ r: 'nppa', p: '', leg: false, com: [], freq: null }, b, u || {});
    m.r = String(m.r || 'nnnn').padEnd(4, 'n');
    return m;
  }
  function setMeta(it, patch) {
    const P = PD(), cur = Object.assign({}, P.meta[it.key] || {}, patch);
    P.meta[it.key] = cur; save();
  }
  function rolesOf(m) {
    const s = (m.p || '').replace(/L/g, 'PC').replace(/V/g, 'C');
    const a = Array.from(new Set(s.split('').filter(c => SLOTS.indexOf(c) >= 0)));
    if (s.indexOf('X') >= 0) ['P', 'C', 'G'].forEach(c => { if (a.indexOf(c) < 0) a.push(c); });
    return a;
  }

  /* ---- histórico: últimas datas de uso por chave ---- */
  function histMap(before) {
    const h = {};
    Object.keys(D.cal).forEach(d => { if (d < before) D.cal[d].forEach(e => { const k = keyOfEntry(e); if (k) (h[k] = h[k] || []).push(d); }); });
    return h;
  }
  const dayDiff = (a, b) => Math.round((fromIso(b) - fromIso(a)) / 864e5);
  function lastBefore(h, k, d) { let best = ''; (h[k] || []).forEach(x => { if (x < d && x > best) best = x; }); return best; }
  function intervalOf(f) {
    if (!f || !(f.n > 0)) return 0;
    return f.per === 'sem' ? 7 / f.n : f.per === 'mes' ? 30 / f.n : 30 * f.n;
  }
  function weight(it, m, mi, d, ctx) {
    const lv = m.r[mi];
    let w = lv === 'p' ? 3 : lv === 'a' ? 1 : 0;
    if (!w) return 0;
    if (it.simple || alimIt(it)) w *= 0.45; /*a38w*/
    const last = lastBefore(ctx.h, it.key, d), iv = intervalOf(m.freq);
    if (iv) {
      if (!last) w *= 2;
      else { const ratio = dayDiff(last, d) / iv; w *= ratio < 0.5 ? 0.04 : ratio < 1 ? 0.3 : Math.min(4, ratio); }
    } else if (last && !it.simple) { const ds = dayDiff(last, d); w *= ds <= 1 ? 0.2 : ds <= 3 ? 0.6 : 1; }
    if (ctx.day.indexOf(it.key) >= 0) w *= it.simple ? 0.3 : 0.03;
    return w;
  }
  function pickW(list) {
    const tot = list.reduce((s, x) => s + x.w, 0); if (!(tot > 0)) return null;
    let r = Math.random() * tot;
    for (const x of list) { r -= x.w; if (r <= 0) return x; }
    return list[list.length - 1];
  }

  /* ---- montar uma refeição ---- */
  function famOf(it) { return it.simple ? it.key : it.id; }
  function needSlots(meal, mi) {
    if (mi === 3) return ['*'];
    return ['P', 'C', 'G'];
  }
  function coverOf(meal) {
    const cov = {};
    meal.items.forEach(x => { const it = x.key && byKey(x.key); if (it) rolesOf(metaOf(it)).forEach(c => { if (!cov[c]) cov[c] = x.key; }); });
    meal.items.forEach(x => { if (x.none && !cov[x.slot]) cov[x.slot] = 'none'; });
    return cov;
  }
  function candidates(mi, slot, meal, d, ctx, excl) {
    const chosen = meal.items.filter(x => x.key).map(x => byKey(x.key)).filter(Boolean);
    const fams = chosen.map(famOf), cov = coverOf(meal);
    const pairs = [];
    chosen.forEach(it => (metaOf(it).com || []).forEach(f => pairs.push(f)));
    return items().map(it => {
      if (excl && excl.indexOf(it.key) >= 0) return null;
      if (fams.indexOf(famOf(it)) >= 0) return null;
      const m = metaOf(it), ro = rolesOf(m);
      if (slot === '*') { const w = weight(it, m, mi, d, ctx); return w > 0 ? { it, w } : null; }
      if (slot === 'A') { if (it.simple || alimIt(it) /*a38a*/ || !ro.length) return null; const w = weight(it, m, mi, d, ctx); return w > 0 ? { it, w } : null; }
      if (ro.indexOf(slot) < 0 || (m.p || '').indexOf('X') >= 0) return null;
      let w = weight(it, m, mi, d, ctx); if (!w) return null;
      if (ro.some(c => c !== slot && cov[c])) { if (slot === 'G') return null; w *= 0.3; }
      const mine = m.com || [];
      if (pairs.indexOf(it.id) >= 0 || chosen.some(c => mine.indexOf(c.id) >= 0)) w *= 4;
      return { it, w };
    }).filter(Boolean);
  }
  function fillMeal(meal, mi, d, ctx) {
    meal.items = meal.items.filter(x => x.key || x.lock || x.none);
    for (let guard = 0; guard < 8; guard++) {
      const cov = coverOf(meal), need = needSlots(meal, mi).filter(s => s !== '*' && !cov[s]);
      if (!need.length) break;
      const s = need[0], c = pickW(candidates(mi, s, meal, d, ctx));
      if (!c) { meal.items.push({ slot: s, key: null }); break; }
      meal.items.push({ slot: s, key: c.it.key }); ctx.day.push(c.it.key);
    }
    /* espaço vazio que ficou coberto por outro item some */
    const cov = coverOf(meal);
    meal.items = meal.items.filter(x => x.key || x.none || !cov[x.slot]);
    return meal;
  }
  function genMeal(mi, d, ctx) {
    const meal = { k: ML[mi], items: [] };
    if (mi === 3) { const c = pickW(candidates(3, '*', meal, d, ctx)); meal.items.push({ slot: '*', key: c ? c.it.key : null }); if (c) ctx.day.push(c.it.key); return meal; }
    const a = pickW(candidates(mi, 'A', meal, d, ctx));
    if (a) { meal.items.push({ slot: rolesOf(metaOf(a.it))[0] || 'C', key: a.it.key, a: 1 }); ctx.day.push(a.it.key); }
    return fillMeal(meal, mi, d, ctx);
  }
  function ctxFor(plan, i) {
    const d = plan[i].date, h = histMap(plan[0].date);
    plan.forEach(pd => { if (pd.date < d) pd.meals.forEach(m => m.items.forEach(x => { if (x.key) (h[x.key] = h[x.key] || []).push(pd.date); })); });
    const day = []; plan[i].meals.forEach(m => m.items.forEach(x => { if (x.key) day.push(x.key); }));
    return { h, day };
  }
  let BAL = null;
  /* sorteia várias refeições possíveis e fica com uma das que mais aproximam o acumulado da semana da meta da família */
  function balMeal(mi, d, ctx) {
    if (!BAL) return genMeal(mi, d, ctx);
    const G = BAL.G, cands = [];
    for (let t = 0; t < 18; t++) { const c2 = { h: ctx.h, day: ctx.day.slice() }, m = genMeal(mi, d, c2); const keys = m.items.filter(x => x.key).map(x => x.key); const sc = mealScore(keys, mi, G, BAL.wAcc, BAL.wTgt); sc.s += recentPen(keys, d, ctx.h); cands.push({ m, c2, sc }); }
    cands.sort((a, b) => a.sc.s - b.sc.s);
    const pick = cands[Math.random() < 0.7 ? 0 : 1] || cands[0];
    ctx.day.splice(0, ctx.day.length, ...pick.c2.day);
    NK.forEach(k => { BAL.wAcc[k] += pick.sc.mn[k]; BAL.wTgt[k] += G[k] * SHARE[mi]; });
    return pick.m;
  }
  function genAll() {
    const P = PD(), start = todayIso(), days = U.proj.days, h = histMap(start), plan = [];
    const G = famGoal(); BAL = null;
    if (G) { BAL = { G, wAcc: { kcal: 0, prot: 0, carb: 0, fat: 0 }, wTgt: { kcal: 0, prot: 0, carb: 0, fat: 0 } };
      /* acumulado da semana antes de hoje */
      const ws = weekStart(start); for (let d = ws; d < start; d = addDays(d, 1)) { const lg = loggedDay(d); if (lg) NK.forEach(k => { BAL.wAcc[k] += lg[k]; BAL.wTgt[k] += G[k]; }); else entryKeysByMeal(d).forEach((ks, mi) => { if (ks.length) { const mn = mealNut(ks, mi, G); NK.forEach(k => { BAL.wAcc[k] += mn[k]; BAL.wTgt[k] += G[k] * SHARE[mi]; }); } }); } }
    for (let i = 0; i < days; i++) {
      const d = addDays(start, i), ctx = { h, day: [] };
      if (i > 0 && weekStart(d) === d && BAL) { BAL.wAcc = { kcal: 0, prot: 0, carb: 0, fat: 0 }; BAL.wTgt = { kcal: 0, prot: 0, carb: 0, fat: 0 }; }
      const meals = P.cfg.meals.slice().sort().map(mi => balMeal(mi, d, ctx));
      meals.forEach(m => m.items.forEach(x => { if (x.key) (h[x.key] = h[x.key] || []).push(d); }));
      plan.push({ date: d, meals });
    }
    P.proj = { start, days, meals: P.cfg.meals.slice().sort().join(','), plan }; save();
  }
  function curPlan() {
    const P = PD(), pr = P.proj;
    if (!pr || pr.start !== todayIso() || pr.days !== U.proj.days || pr.meals !== P.cfg.meals.slice().sort().join(',') || !pr.plan || pr.plan.some(x => !x.meals)) genAll();
    return P.proj.plan;
  }
  const miOf = k => ML.indexOf(k);

  /* ---- 3.6.2: nutrição na Projeção (metas da família, acumulado do dia e da semana) ---- */
  const NK = ['kcal', 'prot', 'carb', 'fat'];
  const NL = { kcal: 'kcal', prot: 'P', carb: 'C', fat: 'G' };
  const NNAME = { kcal: 'Calorias', prot: 'Proteína', carb: 'Carboidrato', fat: 'Gordura' };
  const SHARE = [0.25, 0.35, 0.30, 0.10];
  const SIMPLE_N = { feijao: [76, 4.8, 13.6, 0.5], manteiga: [717, 0.9, 0.1, 81], abacate: [160, 2, 8.5, 14.7], castanhas: [600, 18, 22, 50], queijo: [350, 25, 2, 27], azeite: [884, 0, 0, 100], fruta: [60, 0.7, 15, 0.2], salada: [20, 1, 3.5, 0.2] };
  const SIMPLE_MAX = { feijao: 200, manteiga: 12, abacate: 80, castanhas: 30, queijo: 40, azeite: 10, fruta: 200, salada: 150 };
  /* faixas do semáforo, em % do que deveria estar acumulado */
  const BANDS = { '~': { g: [90, 110], y: [75, 125] }, min: { g: [90, Infinity], y: [75, Infinity] }, max: { g: [0, 110], y: [0, 125] } };
  function goalType(k) { const p = (D.people || [])[0], f = (typeof GF !== 'undefined' ? GF : []).find(x => x[0] === k); return (p && p.gt && p.gt[k]) || (f ? f[3] : '~'); }
  /* v40: quem tem a meta mais difícil de bater. Compara a fatia de calorias que a pessoa precisa de cada macro com a média das receitas
     (proteína pesa mais, depois carboidrato, depois gordura). As metas de macro da família seguem as proporções dessa pessoa. */
  const KF = { prot: 4, carb: 4, fat: 9 }, PRI = { kcal: 0.8, prot: 1, carb: 0.65, fat: 0.4 };
  let POOL = null;
  function poolShare() {
    if (POOL && POOL._n === RECIPES.length) return POOL;
    const a = { prot: 0, carb: 0, fat: 0 }; let n = 0;
    items().forEach(it => { if (it.simple || alimIt(it)) return; const m = (R(it.id) || {}).m || {}; const k = m.kcal || 0; if (!(k > 40)) return; n++; ['prot', 'carb', 'fat'].forEach(x => { a[x] += (m[x] || 0) * KF[x] / k; }); });
    POOL = { prot: n ? a.prot / n : 0.2, carb: n ? a.carb / n : 0.45, fat: n ? a.fat / n : 0.35, _n: RECIPES.length }; return POOL;
  }
  function hardest() {
    const ps = (D.people || []).filter(p => p.goal && Number(p.goal.kcal) > 0); if (!ps.length) return null;
    const pool = poolShare(); let best = null;
    ps.forEach(p => { const g = p.goal, sh = {}; let d = 0;
      ['prot', 'carb', 'fat'].forEach(k => { sh[k] = (Number(g[k]) || 0) * KF[k] / g.kcal; const ty = (p.gt && p.gt[k]) || '~'; const gap = ty === 'max' ? Math.max(0, pool[k] - sh[k]) : Math.max(0, sh[k] - pool[k]); d += PRI[k] * gap / (pool[k] || 0.1); });
      if (!best || d > best.d) best = { p, sh, d }; });
    return best;
  }
  function famGoal() {
    const g = { kcal: 0, prot: 0, carb: 0, fat: 0 }; let n = 0;
    (D.people || []).forEach(p => { const go = p.goal || {}; if (Number(go.kcal) > 0) { n++; NK.forEach(k => { g[k] += Number(go[k]) || 0; }); } });
    if (!n) return null;
    const h = PD().cfg.hard === false ? null : hardest();
    if (h && n > 1) ['prot', 'carb', 'fat'].forEach(k => { g[k] = Math.max(g[k], g.kcal * h.sh[k] / KF[k]); });
    return Object.assign(g, { n, hard: h ? h.p.name : '' });
  }
  const NUT = {};
  function nutOf(key) {
    if (NUT[key]) return NUT[key];
    const it = byKey(key); let o = { kcal: 0, prot: 0, carb: 0, fat: 0 };
    if (it && it.simple) { const a = SIMPLE_N[it.simple.id] || [100, 3, 15, 3]; o = { kcal: a[0], prot: a[1], carb: a[2], fat: a[3] }; }
    else if (it) {
      const r = R(it.id), keep = S[r.id]; delete S[r.id];
      try {
        const st = stateOf(r);
        if (it.v && r.variants && it.v !== st.v) { st.v = it.v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
        const c = r.compute(st), mx = mixOf(r, st, c), n = mixNutri(mx.comps, mx.cookedG);
        NK.forEach(k => { o[k] = n[k] || 0; });
      } catch (e) { const m = r.m || {}; o = { kcal: m.kcal || 0, prot: m.prot || 0, carb: m.carb || 0, fat: m.fat || 0 }; }
      finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
    }
    NUT[key] = o; return o;
  }
  /* quanto a família come de cada item: a refeição mira a fatia de calorias dela (café 25%, almoço 35%, janta 30%, lanche 10%),
     dividida entre os itens; cada item tem um teto por pessoa (porção normal), então pratos leves ficam abaixo da meta. */
  function mealNut(keys, mi, G) {
    const out = { kcal: 0, prot: 0, carb: 0, fat: 0 }; if (!G || !keys.length) return out;
    const T = SHARE[mi] * G.kcal;
    const wts = keys.map(k => { const it = byKey(k); if (!it) return 0; if (it.simple) { const p = it.simple.p; return /^(G)$/.test(p) ? 0.12 : p === 'V' ? 0.25 : 0.5; } const ro = rolesOf(metaOf(it)); return ro.length === 1 && (ro[0] === 'V' || ro[0] === 'L') ? 0.6 : 1; });
    const tw = wts.reduce((s, x) => s + x, 0) || 1;
    const qd = PD().qty || {};
    keys.forEach((k, i) => {
      const it = byKey(k), n = nutOf(k); if (!it || !(n.kcal > 0)) return;
      /* 3.7.2: quantidade padrão salva na Sugestão da receita (g servidos à família) */
      const aq = window.alimQty && alimQty(k, mi); /*a38q*/
      if (aq && aq.g > 0) { const g0 = aq.g * (aq.n > 0 ? G.n / aq.n : 1); NK.forEach(x => { out[x] += n[x] * g0 / 100; }); return; }
      if (qd[k] && qd[k].g > 0) { const g0 = qd[k].g * (qd[k].n > 0 ? G.n / qd[k].n : 1); NK.forEach(x => { out[x] += n[x] * g0 / 100; }); return; }
      let g = T * wts[i] / tw / n.kcal * 100;
      const cap = (it.simple ? (SIMPLE_MAX[it.simple.id] || 150) : 450) * G.n; if (g > cap) g = cap;
      NK.forEach(x => { out[x] += n[x] * g / 100; });
    });
    return out;
  }
  function entryKeysByMeal(d) {
    const m = [[], [], [], []];
    calOf(d).forEach(e => { const k = keyOfEntry(e), i = miOf(e.k); if (k && byKey(k)) m[i < 0 ? 3 : i].push(k); });
    return m;
  }
  function loggedDay(d) {
    const o = { kcal: 0, prot: 0, carb: 0, fat: 0 }; let has = false;
    (D.people || []).forEach(p => { const t = dayTot(p.id, d); if (t.has && t.kcal > 0) { has = true; NK.forEach(k => { o[k] += t[k] || 0; }); } });
    return has ? o : null;
  }
  const weekStart = d => addDays(d, -fromIso(d).getDay()); /* v40: semana de domingo a sábado */
  /* linha do tempo: para cada dia/refeição do plano, o que ela traz e o acumulado do dia e da semana contra a meta */
  function timeline(plan) {
    const G = famGoal(); if (!G || !plan.length) return null;
    const add = (a, b, f) => { NK.forEach(k => { a[k] += (b[k] || 0) * (f == null ? 1 : f); }); };
    const z = () => ({ kcal: 0, prot: 0, carb: 0, fat: 0 });
    let wAcc = z(), wTgt = z(), ws = weekStart(plan[0].date);
    for (let d = ws; d < plan[0].date; d = addDays(d, 1)) {
      const lg = loggedDay(d);
      if (lg) { add(wAcc, lg); add(wTgt, G); }
      else { const em = entryKeysByMeal(d); em.forEach((ks, mi) => { if (ks.length) { add(wAcc, mealNut(ks, mi, G)); add(wTgt, G, SHARE[mi]); } }); }
    }
    const out = [];
    plan.forEach((pd, i) => {
      if (i > 0 && weekStart(pd.date) === pd.date) { wAcc = z(); wTgt = z(); }
      const dAcc = z(), dTgt = z(), row = [];
      pd.meals.forEach(m => {
        const mi = miOf(m.k), keys = m.items.filter(x => x.key).map(x => x.key), mn = mealNut(keys, mi, G), mt = z();
        add(mt, G, SHARE[mi]); add(dAcc, mn); add(dTgt, mt); add(wAcc, mn); add(wTgt, mt);
        row.push({ meal: mn, mtgt: mt, day: Object.assign({}, dAcc), dtgt: Object.assign({}, dTgt), week: Object.assign({}, wAcc), wtgt: Object.assign({}, wTgt) });
      });
      out.push(row);
    });
    return out;
  }
  function band(k, pct) {
    const b = BANDS[goalType(k)] || BANDS['~'];
    return pct >= b.g[0] && pct <= b.g[1] ? 'g' : pct >= b.y[0] && pct <= b.y[1] ? 'y' : 'r';
  }
  function lights(t, mode) {
    if (!t) return '';
    const one = k => {
      const acc = mode === 'dia' ? t.day[k] : t.week[k], tg = mode === 'dia' ? t.dtgt[k] : t.wtgt[k];
      const pct = tg > 0 ? acc / tg * 100 : 0, mr = t.mtgt[k] > 0 ? t.meal[k] / t.mtgt[k] : 1;
      const ar = mr > 1.1 ? '↑' : mr < 0.9 ? '↓' : '';
      return { pct, ar, mr, h: '<span class="plb b' + band(k, pct) + '" title="' + NNAME[k] + ': ' + nf0.format(pct) + '% do acumulado ' + (mode === 'dia' ? 'do dia' : 'da semana') + '; esta refeição traz ' + nf0.format(mr * 100) + '% do previsto para ela"><i>' + NL[k] + '</i>' + nf0.format(pct) + (ar ? '<em>' + ar + '</em>' : '') + '</span>' };
    };
    const kc = one('kcal');
    return '<div class="plt">' + ['prot', 'carb', 'fat'].map(k => one(k).h).join('') + '</div><div class="pkc">kcal ' + nf0.format(kc.pct) + '%' + (kc.ar ? ' ' + kc.ar : '') + ' · ' + nf0.format(t.meal.kcal) + ' kcal na refeição</div>';
  }
  /* pontuação: quão longe o acumulado da semana fica da meta depois desta refeição (menor é melhor) */
  /* v40: a refeição mira a fatia dela da meta, mais uma correção do que ficou faltando (ou sobrando) na semana desde segunda,
     limitada a 10% da refeição, para não desequilibrar os outros macros. Prioridade: proteína, depois carboidrato, depois gordura. */
  function mealWant(mi, G, wAcc, wTgt) {
    const w = {};
    NK.forEach(k => { const mt = G[k] * SHARE[mi], def = (wTgt[k] || 0) - (wAcc[k] || 0); w[k] = mt + Math.max(-0.1 * mt, Math.min(0.1 * mt, def)); });
    return w;
  }
  function mealScore(keys, mi, G, wAcc, wTgt) {
    const mn = mealNut(keys, mi, G), want = mealWant(mi, G, wAcc, wTgt); let s = 0;
    NK.forEach(k => {
      const mt = G[k] * SHARE[mi]; if (!(mt > 0)) return;
      const r = (mn[k] - want[k]) / mt, ty = goalType(k);
      const dev = ty === 'min' ? Math.max(0, -r) + Math.max(0, r - 0.25) * 0.3 : ty === 'max' ? Math.max(0, r) : Math.abs(r);
      s += dev * PRI[k];
    });
    return { s, mn };
  }
  /* quanto tempo faz que a refeição foi comida (penalidade para o que saiu nos últimos dias) */
  function recentPen(keys, d, h) { let p = 0; keys.forEach(k => { const it = byKey(k); if (!it || it.simple) return; const l = lastBefore(h, k, d); if (l) { const ds = dayDiff(l, d); if (ds < 10) p += 0.3 * (10 - ds) / 10; } }); return p; }

  /* ---- Projeção: dias lado a lado ---- */
  function itemName(x) { const it = x.key && byKey(x.key); return it ? it.label : '—'; }
  function slotTag(s) { return '<span class="ptag t' + s + '" title="' + (SLOTN[s] || '') + '">' + (s === '*' ? '•' : s) + '</span>'; }
  function mealHTML(i, j, meal) {
    const mi = miOf(meal.k), cov = coverOf(meal), need = needSlots(meal, mi);
    let h = '<div class="pml"><div class="pmh"><span class="mdot" style="background:' + MCOL[meal.k] + '"></span><b>' + MSH[mi] + '</b>' +
      '<button type="button" class="iconb sm" data-a="ppplus" data-i="' + i + '" data-j="' + j + '" aria-label="Adicionar mais um item em ' + MSH[mi] + '" title="Adicionar mais um item">' + ic('plus', 'sm') + '</button>' +
      '<button type="button" class="iconb sm" data-a="pmregen" data-i="' + i + '" data-j="' + j + '" aria-label="Trocar ' + MSH[mi] + ' inteira">' + ic('swap', 'sm') + '</button></div>';
    meal.items.forEach((x, n) => {
      const it = x.key && byKey(x.key);
      const ro = it ? rolesOf(metaOf(it)) : [x.slot];
      const tags = (ro.length ? ro : [x.slot]).filter(s => need.indexOf(s) >= 0 || s === x.slot).map(slotTag).join('');
      const pk = ' data-i="' + i + '" data-j="' + j + '" data-n="' + n + '"';
      h += '<div class="pit"><button type="button" class="ptags" data-a="ppick"' + pk + ' aria-label="Escolher ' + esc((SLOTN[x.slot] || 'item').toLowerCase()) + '">' + tags + '</button>' +
        (x.none ? '<button type="button" class="pnm pempty pnone" data-a="ppick"' + pk + '>Sem ' + esc((SLOTN[x.slot] || '').toLowerCase()) + '</button>' : it ? (it.simple ? '<span class="pnm" data-pj="' + i + ',' + j + ',' + n + '" tabindex="0">' + esc(it.short) + '</span>' : '<button type="button" class="rlink pnm" data-pj="' + i + ',' + j + ',' + n + '" data-a="open" data-id="' + it.id + '"' + (it.v ? ' data-v="' + esc(it.v) + '"' : '') + ' title="' + esc(it.label) + '">' + esc(it.short) + '</button>')
          : '<button type="button" class="pnm pempty" data-a="ppick"' + pk + '>Escolher ' + esc((SLOTN[x.slot] || '').toLowerCase()) + '</button>') +
        '<button type="button" class="iconb sm" data-a="pswap2"' + pk + ' aria-label="Sortear outro">' + ic('swap', 'sm') + '</button></div>';
    });
    const miss = need.filter(s => s !== '*' && !cov[s] && !meal.items.some(x => x.slot === s));
    if (miss.length) h += '<div class="pit">' + miss.map(slotTag).join('') + '<button type="button" class="pnm pempty" data-a="ppadd" data-i="' + i + '" data-j="' + j + '" data-s="' + miss[0] + '">Adicionar ' + esc(SLOTN[miss[0]].toLowerCase()) + '</button></div>';
    return h + '</div>';
  }
  screenProjecao = function () {
    const P = PD(), plan = curPlan(), cfg = P.cfg, mode = cfg.nmode === 'dia' ? 'dia' : 'semana', tl = timeline(plan);
    const mchip = mi => '<button type="button" class="chip' + (cfg.meals.indexOf(mi) >= 0 ? ' on' : '') + '" data-a="pmeals" data-v="' + mi + '" aria-pressed="' + (cfg.meals.indexOf(mi) >= 0) + '">' + MSH[mi] + '</button>';
    let h = '<div class="btnrow"><button type="button" class="btn" data-a="pdays">Dias: <b>' + U.proj.days + '</b> ' + ic('down', 'sm') + '</button><button type="button" class="btn" data-a="pregen">' + ic('swap', 'sm') + ' Gerar de novo</button><button type="button" class="btn pri" data-a="paccall">' + ic('save', 'sm') + ' Salvar todos</button></div>' +
      '<div class="chips">' + [0, 1, 2, 3].map(mchip).join('') + '</div>' +
      '<p class="hint">' + slotTag('P') + ' proteína ' + slotTag('C') + ' carboidrato ' + slotTag('G') + ' gordura. Toque na letra para escolher à mão (com filtros e busca), em ' + ic('plus', 'sm') + ' para pôr mais um item na refeição, ou em ' + ic('swap', 'sm') + ' para sortear outro. As sugestões seguem o <b>Planejamento</b> de cada receita (fim do cartão)' + (tl ? ' e equilibram as metas da família em Metas' : '') + '.</p>';
    if (tl) h += '<div class="pnbar"><div class="seg mini"><button type="button" data-a="pnmode" data-v="semana" aria-pressed="' + (mode === 'semana') + '">Semana</button><button type="button" data-a="pnmode" data-v="dia" aria-pressed="' + (mode === 'dia') + '">Dia</button></div>' +
      '<span class="hint">% do que já deveria ter sido comido ' + (mode === 'dia' ? 'no dia' : 'na semana (desde domingo, com o que foi registrado)') + ' até a refeição. <span class="plb bg">verde</span> 90–110% <span class="plb by">amarelo</span> 75–90 ou 110–125% <span class="plb br">vermelho</span> fora disso. ↑ ↓ = a refeição traz mais ou menos que o previsto para ela.</span></div>';
    else h += '<p class="hint">Cadastre as pessoas e as metas em Outros › Metas do dia para ver os indicadores de proteína, carboidrato, gordura e calorias.</p>';
    const n = plan.length, M = plan[0] ? plan[0].meals.length : 0;
    h += '<div class="pgrid' + (n === 3 ? ' pg3' : '') + '" lang="pt-BR" style="--rows:' + (M + 2) + ';grid-template-columns:repeat(' + n + ',' + (n <= 3 ? 'minmax(0,1fr)' : 'minmax(150px,1fr)') + ')">' + plan.map((pd, i) => {
      const vis = P.vis[pd.date] || 0;
      return '<div class="pc pc-h"><div class="pdh"><b>Dia ' + (i + 1) + '</b><span>' + dlong(pd.date) + '</span></div>' +
        '<button type="button" class="chip pvis' + (vis ? ' on' : '') + '" data-a="pvis" data-d="' + pd.date + '">' + esc(visLabel(pd.date)) + '</button></div>' +
        pd.meals.map((m, j) => '<div class="pc">' + mealHTML(i, j, m) + (tl ? lights(tl[i][j], mode) : '') + '</div>').join('') +
        '<div class="pc pc-f"><div class="pdf"><button type="button" class="btn sm' + (pd.saved ? '' : ' pri') + '" data-a="pacc2" data-i="' + i + '">' + (pd.saved ? ic('check', 'sm') + ' Salvo' : 'Salvar dia') + '</button>' +
        '<button type="button" class="btn sm" data-a="paccept" data-i="' + i + '">Outra data…</button></div></div>';
    }).join('') + '</div>';
    return h;
  };
  ACT.pnmode = function (b) { PD().cfg.nmode = b.dataset.v; save(); rerender(); };
  let entriesOfDay = function (pd) {
    const out = [], P0 = PD(), qd = P0.qty || {};
    pd.meals.forEach(m => m.items.forEach(x => {
      const it = x.key && byKey(x.key); if (!it) return;
      const e = it.simple ? { k: m.k, id: '_s', s: it.simple.id, nm: it.simple.label } : { k: m.k, id: it.id };
      if (!it.simple && it.v) { const r = R(it.id), v = r.variants.find(z => z.id === it.v); e.v = it.v; e.vl = v ? v.label : it.v; e.vt = (r.family || r.title) + (v ? ' · ' + v.label : ''); }
      if (!it.simple && qd[it.key] && qd[it.key].a > 0) e.a = qd[it.key].a;
      e.pj = 1; out.push(e);
    }));
    return out;
  };
  function saveDay(i, date) {
    const pd = curPlan()[i], es = entriesOfDay(pd);
    const P = PD();
    if (date !== pd.date && P.vis[pd.date] && !P.vis[date]) { P.vis[date] = P.vis[pd.date]; if (P.visM && P.visM[pd.date]) P.visM[date] = P.visM[pd.date].slice(); }
    D.cal[date] = (D.cal[date] || []).concat(es); pd.saved = date; save();
    return es.length;
  }
  function touch(i) { const pd = curPlan()[i]; if (pd) pd.saved = null; }

  /* ---- ações da Projeção ---- */
  Object.assign(ACT, {
    pregen() { genAll(); rerender(); },
    pmeals(b) { const c = PD().cfg, v = Number(b.dataset.v), k = c.meals.indexOf(v); if (k >= 0) { if (c.meals.length > 1) c.meals.splice(k, 1); } else c.meals.push(v); save(); rerender(); },
    pveg() { const P = PD(); P.cfg.veg = !P.cfg.veg; save(); const plan = curPlan(); plan.forEach((pd, i) => pd.meals.forEach(m => { const ctx = ctxFor(plan, i); if (!P.cfg.veg) m.items = m.items.filter(x => x.slot !== 'V' || x.a); fillMeal(m, miOf(m.k), pd.date, ctx); })); save(); rerender(); },
    pmregen(b) { const i = +b.dataset.i, j = +b.dataset.j, plan = curPlan(), pd = plan[i], m = pd.meals[j]; m.items = []; const ctx = ctxFor(plan, i); pd.meals[j] = genMeal(miOf(m.k), pd.date, ctx); touch(i); save(); rerender(); },
    pswap2(b) {
      const i = +b.dataset.i, j = +b.dataset.j, n = +b.dataset.n, plan = curPlan(), pd = plan[i], m = pd.meals[j], x = m.items[n], mi = miOf(m.k);
      const old = x.key; const ctx = ctxFor(plan, i);
      if (x.a || mi === 3) {
        const c = pickW(candidates(mi, mi === 3 ? '*' : 'A', { items: [] }, pd.date, ctx, [old]));
        if (!c) { toast('Nenhuma outra receita marcada para ' + MSH[mi] + '.'); return; }
        m.items = [{ slot: mi === 3 ? '*' : (rolesOf(metaOf(c.it))[0] || 'C'), key: c.it.key, a: 1 }].concat(m.items.filter(y => y.none)); if (mi !== 3) fillMeal(m, mi, pd.date, ctx);
      } else {
        const rest = { items: m.items.filter((y, k) => k !== n) };
        const c = pickW(candidates(mi, x.slot, rest, pd.date, ctx, [old]));
        if (!c) { toast('Nenhuma outra opção de ' + SLOTN[x.slot].toLowerCase() + ' para ' + MSH[mi] + '.'); return; }
        x.key = c.it.key; delete x.none; fillMeal(m, mi, pd.date, ctx);
      }
      touch(i); save(); rerender();
    },
    ppick(b) { const i = +b.dataset.i, j = +b.dataset.j, n = +b.dataset.n, m = curPlan()[i].meals[j], x = m.items[n], mi = miOf(m.k);
      setOv({ k: 'ppick', i, j, n, f: x && !x.a && !x.extra && mi !== 3 ? [x.slot] : [], q: '' }); },
    ppplus(b) { const i = +b.dataset.i, j = +b.dataset.j, m = curPlan()[i].meals[j], mi = miOf(m.k); m.items.push({ slot: mi === 3 ? '*' : 'C', key: null, extra: 1 }); setOv({ k: 'ppick', i, j, n: m.items.length - 1, f: [], q: '' }); },
    ppf(b) { const o = U.ov, v = b.dataset.v; if (!v) o.f = []; else { const k = o.f.indexOf(v); if (k >= 0) o.f.splice(k, 1); else o.f.push(v); } ppRefresh(true); },
    ppnone() {
      const o = U.ov, plan = curPlan(), pd = plan[o.i], m = pd.meals[o.j], x = m.items[o.n], mi = miOf(m.k); if (!x) return;
      if (x.extra || x.a || mi === 3) m.items.splice(o.n, 1);
      else { x.key = null; x.none = 1; }
      if (mi !== 3) fillMeal(m, mi, pd.date, ctxFor(plan, o.i));
      touch(o.i); save(); U.ov = null; rerender();
    },
    ppadd(b) { const i = +b.dataset.i, j = +b.dataset.j, m = curPlan()[i].meals[j]; m.items.push({ slot: b.dataset.s, key: null }); setOv({ k: 'ppick', i, j, n: m.items.length - 1, f: [b.dataset.s], q: '' }); },
    ppset(b) {
      const o = U.ov, plan = curPlan(), pd = plan[o.i], m = pd.meals[o.j], x = m.items[o.n], k = b.dataset.k || null, mi = miOf(m.k);
      if (!x) return;
      if (!k) m.items.splice(o.n, 1);
      else {
        const it = byKey(k), ro = it ? rolesOf(metaOf(it)) : [];
        x.key = k; delete x.none;
        if (mi === 3) x.slot = '*';
        else if (x.a) x.slot = ro[0] || x.slot;
        else if (ro.length && ro.indexOf(x.slot) < 0) x.slot = (o.f || []).find(s2 => ro.indexOf(s2) >= 0) || ro[0];
        /* tira itens que o novo já cobre (não vale para o "+", que é um item a mais de propósito) */
        if (mi !== 3 && !x.extra) m.items = m.items.filter(y => y === x || y.a || y.extra || y.none || !y.key || ro.indexOf(y.slot) < 0);
      }
      if (mi !== 3) fillMeal(m, mi, pd.date, ctxFor(plan, o.i));
      touch(o.i); save(); U.ov = null; rerender();
    },
    pvis(b) { setOv({ k: 'pvis', d: b.dataset.d }); },
    pvn(b) { U.ov.n = +b.dataset.v || 0; renderOv(); },
    pvnin() { const v = Number(($('#pvin') || {}).value); U.ov.n = isFinite(v) ? Math.max(0, Math.min(50, Math.round(v))) : 0; renderOv(); },
    pvm(b) { const o = U.ov, v = +b.dataset.v, k = o.ms.indexOf(v); if (k >= 0) { if (o.ms.length > 1) o.ms.splice(k, 1); } else o.ms.push(v); renderOv(); },
    pvmall() { U.ov.ms = [0, 1, 2, 3]; renderOv(); },
    pvd(b) { const o = U.ov; o.days = +b.dataset.v || 1; if (o.days > 1) o.ms = [0, 1, 2, 3]; renderOv(); },
    pvsave() {
      const o = U.ov, P = PD(); P.visM = P.visM || {};
      for (let i = 0; i < o.days; i++) {
        const d = addDays(o.d, i);
        if (o.n > 0) { P.vis[d] = o.n; if (o.days === 1 && o.ms.length < 4) P.visM[d] = o.ms.slice().sort(); else delete P.visM[d]; }
        else { delete P.vis[d]; delete P.visM[d]; }
      }
      save(); const n = o.n, dd = o.days; U.ov = null; rerender();
      toast(n ? '+' + n + (n === 1 ? ' visita' : ' visitas') + (dd > 1 ? ' por ' + dd + ' dias, em todas as refeições.' : visMealsTxt(o.d) ? ' em: ' + visMealsTxt(o.d) + '.' : ' em todas as refeições do dia.') : 'Visitas tiradas.');
    },
    pvclear() { const o = U.ov, P = PD(); delete P.vis[o.d]; if (P.visM) delete P.visM[o.d]; save(); U.ov = null; rerender(); toast('Visitas tiradas de ' + dlong(o.d) + '.'); },
    pvset(b) { const d = U.ov.d, n = Math.max(0, Math.min(50, +b.dataset.v || 0)); if (n) PD().vis[d] = n; else delete PD().vis[d]; save(); U.ov = null; rerender(); },
    pvok() { const v = Number(($('#pvin') || {}).value); ACT.pvset({ dataset: { v: isFinite(v) ? Math.round(v) : 0 } }); },
    pacc2(b) { const i = +b.dataset.i, pd = curPlan()[i]; if (pd.saved) { setOv({ k: 'confirm', msg: 'Este dia já foi salvo em ' + dlong(pd.saved) + '. Salvar de novo (as refeições ficam duplicadas)?', yes: 'paccdup', yesLabel: 'Salvar de novo' }); U.ov.i = i; return; } const n = saveDay(i, pd.date); rerender(); toast(n + ' itens salvos em ' + dlong(pd.date) + '.'); },
    paccdup() { const i = U.ov.i, pd = curPlan()[i]; U.ov = null; const n = saveDay(i, pd.date); rerender(); toast(n + ' itens salvos em ' + dlong(pd.date) + '.'); },
    paccall() { const plan = curPlan(); let n = 0, d = 0; plan.forEach((pd, i) => { if (!pd.saved) { n += saveDay(i, pd.date); d++; } }); rerender(); toast(d ? d + (d === 1 ? ' dia salvo' : ' dias salvos') + ' no calendário (' + n + ' itens).' : 'Todos os dias já estavam salvos.'); },
    accday(b) { const d = b.dataset.d, i = U.ov.i; U.ov = null; const n = saveDay(i, d); U.sel = d; rerender(); toast(n + ' itens salvos em ' + dlong(d) + '.'); }
  });
  ACT.pset = function (b) { U.proj.days = Number(b.dataset.v); U.ov = null; rerender(); };

  /* ---- 3.7.2: seletor com filtros P/C/G/L/V (vários ou todos) e busca ---- */
  function ppListHTML(o) {
    const plan = curPlan(), pd = plan[o.i], m = pd.meals[o.j], x = m.items[o.n], mi = miOf(m.k), ctx = ctxFor(plan, o.i), f = o.f || [], q = norm(o.q || '').trim();
    const list = items().map(it => {
      const mt = metaOf(it), ro = rolesOf(mt);
      if (f.length && !f.some(c => ro.indexOf(c) >= 0)) return null;
      if (q && norm(it.label).indexOf(q) < 0) return null;
      const kd = o.kd == null ? 'r' : o.kd; if (kd && (kd === 'a') !== alimIt(it)) return null; /*a38k*/
      return { it, mt, ro, w: weight(it, mt, mi, pd.date, ctx) };
    }).filter(Boolean).sort((a, b) => (b.w > 0) - (a.w > 0) || b.w - a.w || a.it.label.localeCompare(b.it.label, 'pt-BR'));
    if (!list.length) return '<p class="empty">Nada encontrado' + (q ? ' para “' + esc(o.q) + '”' : '') + '. Tente Todas ou outra palavra.</p>';
    return list.slice(0, 150).map(c => { const lu = lastBefore(ctx.h, c.it.key, pd.date);
      return '<button type="button" class="rrow" data-a="ppset" data-k="' + esc(c.it.key) + '"><span class="rt">' + (c.ro.length ? c.ro.map(slotTag).join('') + ' ' : '') + esc(c.it.label) + (c.it.key === x.key ? ' ✓' : '') + '</span><span class="rs">' +
        (REFL[c.mt.r[mi]] || '') + (c.mt.r[mi] === 'n' ? ' em ' + MSH[mi] : '') + (c.ro.length ? ' · ' + c.ro.map(s2 => SLOTN[s2]).join(', ') : '') + (lu ? ' · última vez ' + dmy(lu) : '') + '</span></button>'; }).join('');
  }
  function ppRefresh(chips) {
    const l = $('#pplist'); if (!l) return;
    if (chips) { const sb = $('#layer .sb'), y = sb ? sb.scrollTop : 0, q = $('#ppq'), had = q && document.activeElement === q; renderOv(); const s2 = $('#layer .sb'); if (s2) s2.scrollTop = y; if (had && $('#ppq')) $('#ppq').focus(); return; }
    l.innerHTML = ppListHTML(U.ov);
  }
  ACT.ppk = function (b) { U.ov.kd = b.dataset.v; ppRefresh(true); }; /*a38t*/
  INP.ppq = function (t) { U.ov.q = t.value; ppRefresh(false); };

  /* ---- folhas (overlays) novas ---- */
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'ppick') {
      const plan = curPlan(), pd = plan[o.i], m = pd && pd.meals[o.j], x = m && m.items[o.n]; if (!x) return '';
      const mi = miOf(m.k), f = o.f || [];
      const fchip = (v, l) => '<button type="button" class="chip' + ((v ? f.indexOf(v) >= 0 : !f.length) ? ' on' : '') + '" data-a="ppf" data-v="' + v + '">' + (v ? slotTag(v) + ' ' : '') + l + '</button>';
      const what = x.extra ? 'Mais um item' : x.a ? 'Prato principal' : mi === 3 ? 'Lanche' : SLOTN[x.slot] || 'Item';
      return sheet(what + ' · ' + MSH[mi] + ' · ' + dlong(pd.date),
        '<div class="chips ppkind">' + [['r', 'Receita'], ['a', 'Alimento'], ['', 'Tudo']].map(z => '<button type="button" class="chip' + ((o.kd == null ? 'r' : o.kd) === z[0] ? ' on' : '') + '" data-a="ppk" data-v="' + z[0] + '">' + z[1] + '</button>').join('') + '</div>' /*a38c*/ +
        '<div class="chips ppf">' + fchip('', 'Todas') + ['P', 'C', 'G'].map(c => fchip(c, SLOTN[c])).join('') + '</div>' +
        '<div class="ppsearch">' + ic('search', 'sm') + '<input id="ppq" class="inp" type="search" data-i="ppq" placeholder="Buscar receita ou alimento" value="' + esc(o.q || '') + '" autocomplete="off"></div>' +
        '<p class="hint">Marque um ou mais papéis, ou Todas. As receitas marcadas como preferível ou aceita para ' + MSH[mi] + ' vêm primeiro; as outras aparecem no fim.</p>' +
        '<div class="stack" id="pplist">' + ppListHTML(o) + '</div>' +
        '<div class="btnrow">' + (x.extra ? '<button type="button" class="btn" data-a="ppnone">Tirar esta linha</button>'
          : x.a || mi === 3 ? '<button type="button" class="btn" data-a="ppnone">Tirar da refeição</button>'
          : '<button type="button" class="btn' + (x.none ? ' pri' : '') + '" data-a="ppnone">' + (x.none ? ic('check', 'sm') + ' ' : '') + 'Deixar vazio: sem ' + esc((SLOTN[x.slot] || 'item').toLowerCase()) + ' nesta refeição</button>') + '</div>');
    }
    if (o && o.k === 'shave') return haveSheet({ k: o.key, get unit() { return o.unit; }, set unit(v) { o.unit = v; } });
    if (o && o.k === 'pvis') {
      const P = PD();
      if (o.n == null) { o.n = P.vis[o.d] || 0; o.ms = (P.visM && P.visM[o.d]) ? P.visM[o.d].slice() : [0, 1, 2, 3]; o.days = 1; }
      const multi = o.days > 1, allM = multi || o.ms.length === 4;
      const nchip = n => '<button type="button" class="chip' + (o.n === n ? ' on' : '') + '" data-a="pvn" data-v="' + n + '">' + (n ? '+' + n : 'Nenhuma') + '</button>';
      const mchip = mi => '<button type="button" class="chip' + (allM || o.ms.indexOf(mi) >= 0 ? ' on' : '') + '" data-a="pvm" data-v="' + mi + '"' + (multi ? ' disabled' : '') + '>' + MSH[mi] + '</button>';
      const dchip = n => '<button type="button" class="chip' + (o.days === n ? ' on' : '') + '" data-a="pvd" data-v="' + n + '">' + (n === 1 ? 'Só este dia' : n + ' dias') + '</button>';
      const end = addDays(o.d, o.days - 1);
      return sheet('Visitas · ' + dlong(o.d),
        '<h4>Quantas pessoas a mais</h4><p class="hint">Além da família (' + famBase() + ' em Metas). A lista de compras aumenta na mesma proporção, só nas refeições marcadas.</p><div class="chips">' + [0, 1, 2, 3, 4, 5, 6, 8, 10].map(nchip).join('') + '</div>' +
        '<div class="addrow"><input id="pvin" class="inp" type="number" inputmode="numeric" min="0" max="50" placeholder="Outro número" value="' + ([0, 1, 2, 3, 4, 5, 6, 8, 10].indexOf(o.n) < 0 ? o.n : '') + '"><button type="button" class="btn" data-a="pvnin">Usar</button></div>' +
        '<h4>Quantos dias ficam</h4><div class="chips">' + [1, 2, 3, 4, 5, 7, 10, 14].map(dchip).join('') + '</div>' +
        (multi ? '<p class="hint">De ' + dlong(o.d) + ' até ' + dlong(end) + ', em <b>todas as refeições</b> de cada dia.</p>' : '') +
        '<h4>Em quais refeições</h4><div class="chips">' + [0, 1, 2, 3].map(mchip).join('') + '</div>' +
        (multi ? '' : '<div class="btnrow"><button type="button" class="btn sm' + (allM ? ' pri' : '') + '" data-a="pvmall">Todas as refeições do dia</button></div>') +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="pvsave">Salvar</button>' + (P.vis[o.d] ? '<button type="button" class="btn" data-a="pvclear">Tirar visitas deste dia</button>' : '') + '</div>');
    }
    let h = _ov();
    if (o && o.k === 'rsave' && o.step !== 'dia') {
      if (o.vis == null) o.vis = PD().vis[o.date] || 0;
      const blk = '<div class="card flat"><b>Visitas nesta refeição</b><p class="hint">Pessoas a mais além da família (' + famBase() + '). Aumenta a lista de compras.</p><div class="chips">' +
        [0, 1, 2, 3, 4, 6, 8].map(n => '<button type="button" class="chip' + (o.vis === n ? ' on' : '') + '" data-a="rsvis" data-v="' + n + '">' + (n ? '+' + n : 'Nenhuma') + '</button>').join('') + '</div></div>';
      h = h.replace('<div class="sb">', '<div class="sb">' + blk);
    }
    return h;
  };
  ACT.rsvis = function (b) { U.ov.vis = Number(b.dataset.v); renderOv(); };
  const _rst = ACT.rstipo;
  ACT.rstipo = function (b) {
    const o = U.ov, r = R(o.rid); let rows = null;
    try { rows = r.compute(stateOf(r)).rows.filter(x => !x.off).map(rowMap); } catch (e) {}
    const d = o.date, vis = o.vis || 0, n0 = (D.cal[d] || []).length;
    _rst(b);
    const e = (D.cal[d] || [])[n0];
    if (e) { if (rows) e.sh = rows; if (vis) e.vis = vis; save(); }
  };

  /* ---- Registro: linhas do dia com itens simples e visitas ---- */
  const _ml = mealLines;
  mealLines = function (d) {
    const es = calOf(d), vis = PD().vis[d] || 0;
    let h = _ml(d);
    const simple = es.filter(e => e.id === '_s');
    if (simple.length) h += '<div class="mline"><span class="mdot" style="background:var(--muted, #888)"></span><div><b>Itens simples</b>' + simple.map(e => '<span class="rs" style="display:block">' + esc(e.k) + ': ' + esc(e.nm || e.s) + '</span>').join('') + '</div></div>';
    const ev = es.filter(e => e.vis && !e.pj).map(e => e.vis);
    if (vis || ev.length) h += '<p class="hint">Visitas: +' + (vis || Math.max.apply(null, ev)) + ' além da família' + (vis && visMealsTxt(d) ? ' (' + visMealsTxt(d) + ')' : '') + '.</p>';
    return h;
  };
  const _reg = screenRegistro;
  screenRegistro = function () {
    const h = _reg(), d = U.sel, vis = PD().vis[d] || 0;
    return h.replace('<div class="btnrow"><button type="button" class="btn pri" data-a="add">', '<div class="btnrow"><button type="button" class="chip' + (vis ? ' on' : '') + '" data-a="pvis" data-d="' + d + '">' + esc(visLabel(d)) + '</button><button type="button" class="btn pri" data-a="add">');
  };

  /* ---- Lista de compras a partir dos dias salvos ---- */
  const rowMap = x => ({ n: String(x.name || '').replace(/<[^>]*>/g, ''), l: String(x.label || '').replace(/<[^>]*>/g, ''), q: x.vs || '' });
  function rowsFor(e) {
    if (e.sh) return e.sh;
    const r = R(e.id); if (!r) return [];
    const keep = S[r.id]; delete S[r.id]; let rows = [];
    try {
      const st = stateOf(r);
      const v = e.v || (e.id === 'friedrice' ? 'fried' : null);
      if (v && r.variants && v !== st.v && r.variants.some(z => z.id === v)) { st.v = v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
      if (e.a) st.amount = e.a;
      rows = r.compute(st).rows.filter(x => !x.off).map(rowMap);
    } catch (err) { rows = []; }
    finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
    return rows;
  }
  function parseQ(q) {
    const m = String(q || '').replace(/<[^>]*>/g, '').trim().match(/^(\d+(?:\.\d{3})*(?:,\d+)?|\d+(?:,\d+)?)\s*(g|kg|ml|l|un\.?|unidades?|ovos?|dentes?)?$/i);
    if (!m) return null;
    let v = parseFloat(m[1].replace(/\./g, '').replace(',', '.')), u = (m[2] || 'un').toLowerCase();
    if (u === 'kg') { v *= 1000; u = 'g'; } if (u === 'l') { v *= 1000; u = 'ml'; }
    if (/^(un|ovo|dente)/.test(u)) u = 'un';
    return { v, u };
  }
  const UL = { g: 'g', ml: 'ml', un: 'un.' };
  const qfmt = (v, u) => (u === 'g' && v >= 1000 ? nf1.format(v / 1000) + ' kg' : u === 'ml' && v >= 1000 ? nf1.format(v / 1000) + ' l' : (v < 10 && v % 1 ? nf1.format(v) : nf0.format(Math.round(v))) + ' ' + (UL[u] || u));
  const money = v => (PD().cfg.cur || 'RM') + ' ' + nf2.format(v);
  /* nome canônico: "Sal do molho (namak)" e "Sal fino" viram "sal"; plural e acentos não importam.
     3.7.2: sinônimos (Azeite, Azeite de oliva, Azeite por cima = azeite), "em pó" separado do fresco, prefixo "A · " das partes da receita fora. */
  const SYN = [
    [/^azeite\b/, 'azeite'],
    [/^oleo$|^oleo vegetal\b|^oleo de mostarda ou comum/, 'óleo vegetal'],
    [/^cebola ralada/, 'cebola'], [/^cebolinha\b/, 'cebolinha'], [/^salsinha picada/, 'salsinha'],
    [/^garam masala/, 'garam masala'], [/^(haldi|curcuma|acafrao-da-terra)\b(?!.*em po)/, 'cúrcuma (haldi)'],
    [/^iogurte( natural)?$|^iogurte natural desnatado/, 'iogurte natural'],
    [/^leite( integral)?( fresco)?$/, 'leite integral'],
    [/^ovos?( grandes| inteiros?( batidos?)?| cozidos)?$/, 'ovos'],
    [/^(peito de )?frango$/, 'peito de frango'],
    [/^farinha de trigo( branca)?$/, 'farinha de trigo branca'], [/^(farinha( de trigo)? integral|atta)$/, 'farinha integral (atta)'],
    [/^fermento( biologico.*)?$/, 'fermento biológico seco'],
    [/^oregano( seco)?$/, 'orégano'], [/^pimenta-do-reino( moida)?$/, 'pimenta-do-reino'], [/^pimenta( vermelha)? em po$/, 'pimenta vermelha em pó'],
    [/^suco de limao/, 'suco de limão'], [/^(shoyu|molho de soja)\b/, 'shoyu'],
    [/^grao-de-bico( seco)?$/, 'grão-de-bico seco'], [/^tomate pelado( triturado)?$/, 'tomate pelado'],
    [/^parmesao\b/, 'parmesão ralado'], [/^paprica$|^paprica por cima/, 'páprica'], [/^acucar$/, 'açúcar'],
    [/^gergelim( branco)?$/, 'gergelim'], [/^(serai|capim-limao)\b/, 'capim-limão (serai)'], [/^vinagre de arroz/, 'vinagre de arroz']
  ];
  /* líquidos comprados por volume: g vira ml pela densidade (g por ml) */
  const DENS = { 'azeite': 0.91, 'oleo vegetal': 0.92, 'oleo de gergelim': 0.92, 'oleo de amendoim': 0.92, 'oleo de palma vermelho': 0.91, 'leite integral': 1.03, 'leite de coco': 1.0, 'shoyu': 1.15, 'vinagre de arroz': 1.0, 'vinagre de vinho': 1.0, 'suco de limao': 1.0 };
  function synName(s) { const n = norm(s).trim(); for (const x of SYN) if (x[0].test(n)) return x[1]; return s; }
  function canonDisp(x) {
    let s = (x.l && x.l.trim().length > 1 ? x.l : x.n).replace(/\s*\(.*?\)\s*/g, ' ').toLowerCase().trim();
    s = s.replace(/^[a-h] · /, '').replace(/\s+·\s+.*$/, '').trim();
    const po = /\bem p[óo]\b/.test(s);
    s = s.replace(/\s*,.*$/, '').replace(/\s+por cima\b.*$/, '');
    s = s.replace(/\s+(do|da|dos|das|para|pra|no|na|em|a)\s.*$/, '').replace(/\s+a\s+\d.*$/, '').trim();
    if (po && !/em p[óo]/.test(s)) s += ' em pó';
    if (/^sal\b/.test(norm(s))) s = 'sal';
    return synName(s);
  }
  const keyOf = s => norm(s).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).map(w => w.length > 3 ? w.replace(/(oes|aes)$/, 'ao').replace(/s$/, '') : w).join(' ');
  const isWater = s => /^agua\b/.test(norm(s)) || /^gelo\b/.test(norm(s));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function gather(from, days) {
    const base = famBase(), agg = {}, loose = [], simple = {}, per = [];
    for (let i = 0; i < days; i++) {
      const d = addDays(from, i);
      calOf(d).forEach(e => {
        if (e.id === '_s') { const k = e.nm || e.s; simple[k] = (simple[k] || 0) + 1; return; }
        const r = R(e.id); if (!r) return;
        const vis = visOf(e, d), f = (base + vis) / base, rows = rowsFor(e), nm = entryName(e, r);
        per.push({ d, e, r, nm, f, rows });
        rows.forEach(x => {
          const disp = canonDisp(x); if (isWater(disp)) return;
          const p = parseQ(x.q);
          if (!p) { loose.push({ n: cap(disp), q: x.q, from: nm, f }); return; }
          const dk = keyOf(disp), dn = DENS[norm(disp)];
          if (p.u === 'g' && dn) { p.v /= dn; p.u = 'ml'; }
          if (dk === 'ovo' && p.u === 'g') { p.v /= 50; p.u = 'un'; }
          const k = dk + '|' + p.u;
          if (!agg[k]) agg[k] = { k, key: keyOf(disp), n: cap(disp), u: p.u, v: 0, from: [] };
          agg[k].v += p.v * f; const fl = r.family || r.title; if (agg[k].from.indexOf(fl) < 0) agg[k].from.push(fl);
        });
      });
    }
    return { agg, loose, simple, per };
  }

  /* ---- preços: precos.csv do site (GitHub) + arquivo enviado no app ---- */
  let REMOTE = null;
  fetch('precos.csv', { cache: 'no-cache' }).then(r => r.ok ? r.text() : '').then(t => { REMOTE = t || ''; if (NAV.page === 'compras') rerender(); }).catch(() => { REMOTE = ''; });
  function csvRows(txt) {
    const out = []; let row = [], cell = '', q = false;
    txt = String(txt || '').replace(/^﻿/, '');
    const sep = (txt.split('\n')[0].match(/;/g) || []).length > (txt.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (q) { if (c === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(cell); out.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell || row.length) { row.push(cell); out.push(row); }
    return out.filter(r => r.some(x => String(x).trim()));
  }
  function parsePrices(txt, src) {
    const rows = csvRows(txt); if (!rows.length) return [];
    const hd = rows[0].map(h => norm(h).trim());
    const col = names => hd.findIndex(h => names.some(n => h === n || h.indexOf(n) === 0));
    const ci = col(['item']), cl = col(['local', 'loja', 'mercado', 'restaurante']), ce = col(['embalagem', 'tamanho', 'qtd', 'quantidade']), cu = col(['unidade']), cp = col(['preco', 'valor']), cd = col(['data']);
    if (ci < 0 || cp < 0) return [];
    const num = s => { s = String(s || '').trim().replace(/[^\d.,-]/g, ''); if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); return parseFloat(s); };
    return rows.slice(1).map(r => {
      let emb = ce >= 0 ? String(r[ce] || '').trim() : '1', u = cu >= 0 ? norm(r[cu] || '').trim() : '';
      let p = parseQ(emb.replace('.', ',') + (u ? ' ' + u : ''));
      if (!p) { const m = emb.match(/^([\d.,]+)\s*(kg|g|ml|l|un\w*)?$/i); p = m ? parseQ(m[1] + ' ' + (m[2] || u || 'un')) : null; }
      if (!p && u) p = parseQ('1 ' + u);
      const it = String(r[ci] || '').trim(), price = num(r[cp]);
      if (!it || !p || !(price > 0) || !(p.v > 0)) return null;
      return { item: it, key: keyOf(it), local: cl >= 0 ? String(r[cl] || '').trim() || '—' : '—', v: p.v, u: p.u, preco: price, data: cd >= 0 ? String(r[cd] || '').trim() : '', src };
    }).filter(Boolean);
  }
  function prices() {
    const up = PD().prices, list = parsePrices(REMOTE || '', 'site').concat(up ? parsePrices(up.txt, 'app') : []);
    const best = {};
    list.forEach(x => { const k = x.key + '|' + norm(x.local) + '|' + x.v + x.u; const o = best[k]; if (!o || (x.src === 'app' && o.src === 'site') || (x.src === o.src && x.data >= o.data)) best[k] = x; });
    return Object.keys(best).map(k => best[k]);
  }
  function offersFor(a, P) {
    const words = a.key.split(' ');
    let bestLen = 0, out = [];
    P.forEach(x => {
      const iw = x.key.split(' ');
      const ok = x.key === a.key || a.key.indexOf(x.key + ' ') === 0 || x.key.indexOf(a.key + ' ') === 0;
      if (!ok) return;
      const len = x.key === a.key ? 99 : iw.length;
      if (len > bestLen) { bestLen = len; out = []; }
      if (len === bestLen) out.push(x);
    });
    return out.filter(x => x.u === a.u || (x.u !== 'un' && a.u !== 'un'));
  }
  const densOf = a => DENS[norm(a.n)] || 1;
  const conv = (v, from, to, d) => from === to ? v : from === 'g' && to === 'ml' ? v / d : from === 'ml' && to === 'g' ? v * d : v;
  function bestBuy(qty0, offers, a) {
    if (!(qty0 > 0) || !offers.length) return null;
    let b = null;
    offers.forEach(o => { const qty = a ? conv(qty0, a.u, o.u, densOf(a)) : qty0, n = Math.ceil(qty / o.v - 1e-9), cost = n * o.preco, left = n * o.v - qty; if (!b || cost < b.cost - 1e-9 || (Math.abs(cost - b.cost) < 1e-9 && left < b.left)) b = { o, n, cost, left }; });
    return b;
  }
  function haveLegacy(a) {
    const H = PD().have || {}, out = [];
    Object.keys(H).forEach(hk => { if (hk === a.k) return; const i = hk.lastIndexOf('|'), nm = hk.slice(0, i), u = hk.slice(i + 1);
      if (keyOf(synName(nm)) === a.key) out.push({ hk, v: conv(H[hk].v, u === 'un' && a.key === 'ovo' ? 'un' : u, a.u, densOf(a)) }); });
    return out;
  }
  const haveOf = a => { const H = PD().have || {}; if (H[a.k]) return H[a.k].v; const l = haveLegacy(a); return l.length ? Math.max.apply(null, l.map(x => x.v)) : 0; };

  function shopData(days) {
    const t = todayIso(), G = gather(t, days), all = gather(t, 60), P = prices();
    const items = Object.keys(G.agg).map(k => {
      const a = G.agg[k], fut = all.agg[k] ? all.agg[k].v : a.v, have = haveOf(a), falta = Math.max(0, a.v - have), faltaAll = Math.max(0, fut - have);
      const of = offersFor(a, P), b1 = bestBuy(falta, of, a), b2 = faltaAll > falta + 1e-6 ? bestBuy(faltaAll, of, a) : null;
      return Object.assign({}, a, { have, falta, fut, faltaAll, of, b1, b2: b2 && (!b1 || b2.o !== b1.o || b2.n !== b1.n) ? b2 : null });
    }).sort((x, y) => x.n.localeCompare(y.n, 'pt-BR'));
    let lastDay = ''; Object.keys(D.cal).forEach(d => { if (d >= t && d <= addDays(t, 59) && D.cal[d].length && d > lastDay) lastDay = d; });
    return { n: G.per.length + Object.keys(G.simple).length, items, loose: G.loose, simple: G.simple, per: G.per, P, lastDay };
  }
  pageCompras = function () {
    const P = PD(), days = P.cfg.shop || 7, view = P.cfg.shopView === 'rec' || P.cfg.shopView === 'loja' ? P.cfg.shopView : 'item', S2 = shopData(days);
    const chk = (k, body) => '<label class="chk"><input type="checkbox" data-i="sdone" data-k="' + esc(k) + '"' + (D.shop.done[k] ? ' checked' : '') + '><span>' + body + '</span></label>';
    const segb = (v, l) => '<button type="button" data-a="shview" data-v="' + v + '" aria-pressed="' + (view === v) + '">' + l + '</button>';
    let h = '<div class="seg full" style="margin-bottom:10px">' + segb('rec', 'Por receita') + segb('item', 'Por item') + segb('loja', 'Por loja') + '</div>' +
      '<div class="chips">' + [3, 7, 14, 30].map(n => '<button type="button" class="chip' + (days === n ? ' on' : '') + '" data-a="shdays" data-v="' + n + '">' + n + ' dias</button>').join('') + '</div>' +
      '<p class="hint">Receitas salvas no Calendário de hoje até ' + dlong(addDays(todayIso(), days - 1)) + ', com a variação e as quantidades salvas. Visitas aumentam na proporção da família (' + famBase() + ').</p>';
    if (!S2.n) h += '<p class="empty">Nenhuma refeição salva nestes dias. Salve uma receita num dia, ou use Calendário › Projeção › Salvar dia.</p>';
    else if (view === 'item') {
      h += '<div class="card"><div class="shh"><span>Item</span><span>Precisa · tenho</span></div>' + (S2.items.map(a => {
        const done = D.shop.done['a|' + a.k], ok = a.falta <= 1e-6;
        let sug = '';
        if (ok) sug = '<span class="shok">' + ic('check', 'sm') + ' Tem em casa</span>';
        else {
          sug = '<span>Falta <b>' + esc(qfmt(a.falta, a.u)) + '</b></span>';
          if (a.b1) sug += '<span>Compre ' + a.b1.n + ' × ' + esc(qfmt(a.b1.o.v, a.b1.o.u)) + ' · ' + esc(a.b1.o.local) + ' · ' + money(a.b1.cost) + '</span>';
        }
        if (a.b2) sug += '<span>Esta e as próximas planejadas (' + esc(qfmt(a.faltaAll, a.u)) + ' até ' + dmy(S2.lastDay) + '): ' + a.b2.n + ' × ' + esc(qfmt(a.b2.o.v, a.b2.o.u)) + ' · ' + esc(a.b2.o.local) + ' · ' + money(a.b2.cost) + '</span>';
        return '<div class="shr' + (done ? ' done' : '') + '"><div class="shl">' + chk('a|' + a.k, '<b>' + esc(a.n) + '</b><small class="rs" style="display:block">' + esc(a.from.join(', ')) + '</small>') + '<div class="shs">' + sug + '</div></div>' +
          '<div class="shq"><b>' + esc(qfmt(a.v, a.u)) + '</b><button type="button" class="chip shave' + (a.have ? ' on' : '') + '" data-a="shave" data-k="' + esc(a.k) + '">' + (a.have ? 'Tenho ' + esc(qfmt(a.have, a.u)) : 'Tenho…') + '</button></div></div>';
      }).join('') || '<p class="empty">—</p>') + '</div>';
      if (S2.loose.length) h += '<div class="card"><h3>Outras medidas</h3>' + S2.loose.map(x => chk('l|' + x.from + '|' + x.n, esc(x.n) + ' <b>' + esc(x.q) + (x.f !== 1 ? ' × ' + nf1.format(x.f) : '') + '</b><small class="rs" style="display:block">' + esc(x.from) + '</small>')).join('') + '</div>';
    } else if (view === 'loja') {
      const g = {}, none = [];
      S2.items.forEach(a => { if (a.falta <= 1e-6) return; if (a.b1) (g[a.b1.o.local] = g[a.b1.o.local] || []).push(a); else none.push(a); });
      const lojas = Object.keys(g).sort((x, y) => x.localeCompare(y, 'pt-BR'));
      let tot = 0;
      h += lojas.map(l => { const s = g[l].reduce((t2, a) => t2 + a.b1.cost, 0); tot += s;
        return '<div class="card"><div class="shh"><b>' + esc(l) + '</b><b>' + money(s) + '</b></div>' + g[l].map(a => chk('a|' + a.k, esc(a.n) + ' · ' + a.b1.n + ' × ' + esc(qfmt(a.b1.o.v, a.b1.o.u)) + ' <b>' + money(a.b1.cost) + '</b>')).join('') + '</div>'; }).join('');
      if (lojas.length) h += '<div class="card"><div class="shh"><b>Total estimado</b><b>' + money(tot) + '</b></div><p class="hint">Cada item vai para a loja onde a embalagem que cobre o que falta sai mais barata.</p></div>';
      if (none.length) h += '<div class="card"><h3>Sem preço</h3>' + none.map(a => chk('a|' + a.k, esc(a.n) + ' <b>' + esc(qfmt(a.falta, a.u)) + '</b>')).join('') + '</div>';
      if (!lojas.length && !none.length) h += '<p class="empty">Tudo que estas receitas pedem já está em casa.</p>';
    } else {
      h += S2.per.map(p => '<div class="card"><h3>' + esc(p.nm) + ' <small>' + dlong(p.d) + ' · ' + esc(p.e.k) + (p.f !== 1 ? ' · × ' + nf1.format(p.f) + ' (visitas)' : '') + '</small></h3>' +
        p.rows.filter(x => !isWater(canonDisp(x))).map(x => { const q = parseQ(x.q); return chk('r|' + p.d + '|' + p.r.id + '|' + x.n, esc(x.n) + ' <b>' + esc(q ? qfmt(q.v * p.f, q.u) : x.q) + '</b>'); }).join('') + '</div>').join('');
    }
    const sk = Object.keys(S2.simple);
    if (sk.length) h += '<div class="card"><h3>Itens simples</h3>' + sk.map(k => chk('s|' + k, esc(k) + ' <small>' + S2.simple[k] + (S2.simple[k] === 1 ? ' refeição' : ' refeições') + '</small>')).join('') + '</div>';
    const extra = D.shop.extra.map((x, i) => '<div class="sub3">' + chk('x|' + x, esc(x)) + '<button type="button" class="iconb" data-a="sxdel" data-i="' + i + '" aria-label="Remover">' + ic('x') + '</button></div>').join('');
    h += '<div class="card"><h3>Outros itens</h3>' + extra + '<div class="addrow"><input id="sx" class="inp" type="text" placeholder="Item"><button type="button" class="btn" data-a="sxadd">Adicionar</button></div></div>' +
      '<div class="btnrow"><button type="button" class="btn" data-a="shcopy">Copiar lista</button><button type="button" class="btn" data-a="shclear">Desmarcar tudo</button></div>';
    /* preços */
    const pr = S2.P, locs = Array.from(new Set(pr.map(x => x.local))), up = P.prices, rem = parsePrices(REMOTE || '', 'site').length;
    h += '<div class="card"><h3>Preços</h3><p class="hint">Arquivo <b>precos.csv</b> na pasta do app no GitHub (colunas item, local, embalagem, unidade, preco_rm, data), ou envie um arquivo aqui. O enviado vale por cima do do GitHub (e vai para a família pelo Espelho).</p>' +
      '<p>' + (pr.length ? pr.length + ' preços em ' + locs.length + (locs.length === 1 ? ' local' : ' locais') + ': ' + esc(locs.join(', ')) : 'Nenhum preço carregado.') + '</p>' +
      '<p class="hint">GitHub: ' + (REMOTE === null ? 'carregando…' : rem ? rem + ' linhas' : 'sem precos.csv') + ' · Enviado no app: ' + (up ? parsePrices(up.txt, 'app').length + ' linhas (' + esc(up.name || '') + ', ' + dmy(up.at) + ')' : 'nenhum') + '</p>' +
      '<div class="btnrow"><label class="btn">' + ic('up', 'sm') + ' Enviar precos.csv<input type="file" accept=".csv,text/csv,text/plain" data-i="shprices" hidden></label>' + (up ? '<button type="button" class="btn" data-a="shpdel">Usar só o do GitHub</button>' : '') + '</div>' +
      '<div class="prow"><span>Moeda</span><div class="seg mini">' + ['RM', 'R$', '₹', 'US$'].map(c => '<button type="button" data-a="shcur" data-v="' + c + '" aria-pressed="' + ((P.cfg.cur || 'RM') === c) + '">' + c + '</button>').join('') + '</div></div></div>';
    return h;
  };
  function haveSheet(o) {
    const S2 = shopData(PD().cfg.shop || 7), a = S2.items.find(x => x.k === o.k); if (!a) return '';
    const units = a.u === 'g' ? [['g', 1], ['kg', 1000]] : a.u === 'ml' ? [['ml', 1], ['l', 1000]] : [['un.', 1]];
    if (!o.unit) o.unit = units[0][0];
    return sheet('Tenho em casa · ' + a.n, '<p>Precisa de <b>' + esc(qfmt(a.v, a.u)) + '</b> nestes dias' + (a.fut > a.v + 1e-6 ? ' (' + esc(qfmt(a.fut, a.u)) + ' com as próximas planejadas)' : '') + '.</p>' +
      '<label class="lab" for="hvin">Quanto você tem</label><div class="addrow"><input id="hvin" class="inp" type="text" inputmode="decimal" value="' + (a.have ? String(Math.round(a.have / (units.find(u => u[0] === o.unit) || units[0])[1] * 100) / 100).replace('.', ',') : '') + '" autocomplete="off">' +
      '<div class="seg mini">' + units.map(u => '<button type="button" data-a="shunit" data-v="' + u[0] + '" aria-pressed="' + (o.unit === u[0]) + '">' + u[0] + '</button>').join('') + '</div></div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="shhok">Salvar</button>' + (a.have ? '<button type="button" class="btn" data-a="shhzero">Não tenho</button>' : '') + '</div>' +
      '<p class="hint">Fica guardado até você mudar. Vale para o item inteiro: abate de todas as receitas que usam ' + esc(a.n.toLowerCase()) + ' (' + esc(a.from.join(', ')) + '), na lista por item e por loja.' + (a.u === 'ml' && DENS[norm(a.n)] ? ' Em ml; 1 ml ≈ ' + nf2.format(DENS[norm(a.n)]) + ' g.' : '') + '</p>', true);
  }
  Object.assign(ACT, {
    shdays(b) { PD().cfg.shop = Number(b.dataset.v); save(); rerender(); },
    shview(b) { PD().cfg.shopView = b.dataset.v; save(); rerender(); },
    shcur(b) { PD().cfg.cur = b.dataset.v; save(); rerender(); },
    shclear() { D.shop.done = {}; save(); rerender(); },
    shpdel() { delete PD().prices; save(); rerender(); toast('Usando só o precos.csv do GitHub.'); },
    shave(b) { setOv({ k: 'shave', key: b.dataset.k }); },
    shunit(b) { const v = $('#hvin') ? $('#hvin').value : ''; U.ov.unit = b.dataset.v; renderOv(); if ($('#hvin')) $('#hvin').value = v; },
    shhok() { const o = U.ov, v = parseFloat(String(($('#hvin') || {}).value || '').replace(/\./g, '').replace(',', '.')), m = o.unit === 'kg' || o.unit === 'l' ? 1000 : 1; const P = PD(); P.have = P.have || {};
      const a = shopData(P.cfg.shop || 7).items.find(x => x.k === o.key); if (a) haveLegacy(a).forEach(x => { delete P.have[x.hk]; });
      if (v > 0) P.have[o.key] = { v: v * m, at: todayIso() }; else delete P.have[o.key]; save(); U.ov = null; rerender(); },
    shhzero() { const P = PD(); if (P.have) { const a = shopData(P.cfg.shop || 7).items.find(x => x.k === U.ov.key); if (a) haveLegacy(a).forEach(x => { delete P.have[x.hk]; }); delete P.have[U.ov.key]; } save(); U.ov = null; rerender(); },
    shcopy() {
      const P = PD(), S2 = shopData(P.cfg.shop || 7);
      const lines = S2.items.filter(a => !D.shop.done['a|' + a.k] && a.falta > 1e-6).map(a => '• ' + a.n + ': ' + qfmt(a.falta, a.u) + (a.b1 ? ' (' + a.b1.n + ' × ' + qfmt(a.b1.o.v, a.b1.o.u) + ', ' + a.b1.o.local + ')' : ''))
        .concat(S2.loose.map(x => '• ' + x.n + ': ' + x.q)).concat(Object.keys(S2.simple).map(k => '• ' + k)).concat(D.shop.extra.filter(x => !D.shop.done['x|' + x]).map(x => '• ' + x));
      const txt = 'Lista de compras\n' + lines.join('\n');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Lista copiada.'), () => toast('Não consegui copiar neste aparelho.'));
    }
  });
  INP.shprices = function (t, e) {
    if (e && e.type !== 'change') return;
    const f = t.files && t.files[0]; if (!f) return;
    f.text().then(txt => { const n = parsePrices(txt, 'app').length; if (!n) { toast('Não achei preços. Confira o cabeçalho: item, local, embalagem, unidade, preco_rm, data.'); return; }
      PD().prices = { txt, name: f.name, at: todayIso() }; save(); rerender(); toast(n + ' preços carregados.'); });
  };

  /* ---- Planejamento dentro de cada receita ---- */
  function curItem(r) { const st = stateOf(r); return byKey(r.id + '/' + (st.v || '')) || { key: r.id + '/', id: r.id, v: null, label: r.title }; }
  function planSecHTML(r) {
    const it = curItem(r), m = metaOf(it), ro = rolesOf(m); m.p = (m.p || '').replace(/L/g, 'PC').replace(/V/g, 'C'); const X = (m.p || '').indexOf('X') >= 0, f = m.freq || null, own = !!PD().meta[it.key];
    const segR = mi => '<div class="prow"><span>' + ML[mi].replace('Lanches/Outros', 'Lanche') + '</span><div class="seg mini">' + ['p', 'a', 'n'].map(v => '<button type="button" data-a="pmref" data-id="' + r.id + '" data-m="' + mi + '" data-v="' + v + '" aria-pressed="' + (m.r[mi] === v) + '">' + REFL[v] + '</button>').join('') + '</div></div>';
    const roleChip = (c, l) => '<button type="button" class="chip' + ((c === 'X' ? X : ro.indexOf(c) >= 0 && !(X && 'PCG'.indexOf(c) >= 0)) ? ' on' : '') + '" data-a="pmrole" data-id="' + r.id + '" data-v="' + c + '">' + l + '</button>';
    const hist = histMap('9999'), lu = lastBefore(hist, it.key, addDays(todayIso(), 1));
    const fams = RECIPES.filter(x => x.id !== r.id);
    const fl = f ? (f.per === 'xm' ? '1 vez a cada ' + f.n + (f.n === 1 ? ' mês' : ' meses') : f.n + (f.n === 1 ? ' vez ' : ' vezes ') + (f.per === 'sem' ? 'por semana' : 'por mês')) : 'Livre (só evita repetir em dias seguidos)';
    return '<div class="card-head"><h2>Planejamento</h2><p>Para a Projeção do Calendário sugerir esta receita na refeição certa e com os acompanhamentos certos. Vale para <b>' + esc(it.label) + '</b>' + (r.variants && r.variants.length > 1 ? ' (cada variação tem o seu)' : '') + '.</p></div>' +
      (function () { const q = (PD().qty || {})[it.key]; return '<h3 class="ph3">Quantidade nas sugestões</h3><p class="hint">' + (q ? 'Padrão salvo pela Sugestão: <b>' + nf0.format(q.a) + ' ' + esc(q.u || '') + '</b> (servir ≈ ' + nf0.format(q.g) + ' g de prato pronto). A Projeção usa esta quantidade.' : 'A Projeção calcula a porção sozinha. Para fixar uma quantidade, use o botão <b>Sugestão</b> no topo da receita e toque em “Salvar como quantidade padrão”.') + '</p>'; })() +
      '<h3 class="ph3">Em que refeição ela entra?</h3>' + [0, 1, 2, 3].map(segR).join('') +
      '<h3 class="ph3">Papel no prato</h3><div class="chips">' + roleChip('P', 'Proteína') + roleChip('C', 'Carboidrato') + roleChip('G', 'Gordura') + roleChip('X', 'Prato completo (P+C+G)') + '</div>' +
      '<p class="hint">' + (X ? 'Prato completo: entra sozinho na refeição.' : ro.length ? 'A Projeção completa o que faltar de ' + ['P', 'C', 'G'].filter(c => ro.indexOf(c) < 0).map(c => SLOTN[c].toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' e $1') + '.' : 'Sem papel marcado: não entra como prato principal.') + '</p>' +
      '<details class="pdet"><summary>Combina com' + (m.com && m.com.length ? ': ' + esc(m.com.map(id => { const x = R(id); return x ? (x.family || x.title) : id; }).join(', ')) : ' (opcional)') + '</summary><div class="chips">' +
      fams.map(x => '<button type="button" class="chip' + ((m.com || []).indexOf(x.id) >= 0 ? ' on' : '') + '" data-a="pmcom" data-id="' + r.id + '" data-v="' + x.id + '">' + esc(x.family || x.title) + '</button>').join('') + '</div></details>' +
      '<h3 class="ph3">Repetir</h3><div class="chips">' + ['', 'sem', 'mes', 'xm'].map(p => '<button type="button" class="chip' + ((f ? f.per : '') === p ? ' on' : '') + '" data-a="pmfreq" data-id="' + r.id + '" data-v="' + p + '">' + (p ? PERL[p] : 'Livre') + '</button>').join('') + '</div>' +
      (f ? '<div class="prow"><span>' + (f.per === 'xm' ? 'Meses' : 'Vezes') + '</span><div class="seg mini"><button type="button" data-a="pmfn" data-id="' + r.id + '" data-v="-1" aria-label="Menos">−</button><button type="button" disabled><b>' + f.n + '</b></button><button type="button" data-a="pmfn" data-id="' + r.id + '" data-v="1" aria-label="Mais">+</button></div></div>' : '') +
      '<p class="hint">' + fl + (lu ? ' · última vez no calendário: ' + dlong(lu) : ' · ainda não está no calendário') + '.</p>' +
      '<div class="btnrow">' + (r.variants && r.variants.length > 1 ? '<button type="button" class="btn sm" data-a="pmall" data-id="' + r.id + '">Copiar para todas as variações</button>' : '') + (own ? '<button type="button" class="btn sm" data-a="pmreset" data-id="' + r.id + '">Voltar ao padrão</button>' : '') + '</div>';
  }
  function planSec(r) {
    const el = views[r.id]; if (!el) return;
    let s = el.querySelector('.plansec');
    if (!s) { s = document.createElement('section'); s.className = 'card plansec'; s.setAttribute('aria-label', 'Planejamento'); const foot = el.querySelector('.rfoot'); if (foot) foot.parentNode.insertBefore(s, foot); else el.appendChild(s); }
    s.innerHTML = planSecHTML(r);
  }
  function upd(b, fn) { const r = R(b.dataset.id), it = curItem(r), m = metaOf(it); const patch = fn(m) || {}; setMeta(it, patch); planSec(r); if (PD().proj) PD().proj.stale = 1; }
  Object.assign(ACT, {
    pmref(b) { upd(b, m => { const a = m.r.split(''); a[+b.dataset.m] = b.dataset.v; return { r: a.join('') }; }); },
    pmrole(b) { upd(b, m => { const c = b.dataset.v; m.p = Array.from(new Set((m.p || '').replace(/L/g, 'PC').replace(/V/g, 'C').split(''))).join(''); let p = (m.p || '').replace(/X/, (m.p || '').indexOf('X') >= 0 ? 'PCG' : ''); p = Array.from(new Set(p.split(''))).join('');
      if (c === 'X') p = (m.p || '').indexOf('X') >= 0 ? p.replace(/[PCG]/g, '') + 'C' : 'X' + p.replace(/[PCG]/g, '');
      else p = p.indexOf(c) >= 0 ? p.replace(c, '') : p + c;
      if (/P/.test(p) && /C/.test(p) && /G/.test(p) && c !== 'X' && (m.p || '').indexOf('X') < 0) { /* marcou os três: continua como itens separados */ }
      return { p }; }); },
    pmcom(b) { upd(b, m => { const a = (m.com || []).slice(), v = b.dataset.v, k = a.indexOf(v); if (k >= 0) a.splice(k, 1); else a.push(v); return { com: a }; }); },
    pmfreq(b) { upd(b, m => ({ freq: b.dataset.v ? { n: (m.freq && m.freq.per === b.dataset.v ? m.freq.n : b.dataset.v === 'xm' ? 3 : 1), per: b.dataset.v } : null })); },
    pmfn(b) { upd(b, m => { const f = m.freq || { n: 1, per: 'sem' }; return { freq: { per: f.per, n: Math.max(1, Math.min(f.per === 'sem' ? 14 : f.per === 'mes' ? 30 : 24, f.n + Number(b.dataset.v))) } }; }); },
    pmreset(b) { const r = R(b.dataset.id), it = curItem(r); delete PD().meta[it.key]; save(); planSec(r); },
    pmall(b) { const r = R(b.dataset.id), it = curItem(r), m = metaOf(it), P = PD(); r.variants.forEach(v => { P.meta[r.id + '/' + v.id] = { r: m.r, p: m.p, leg: m.leg, com: (m.com || []).slice(), freq: m.freq ? Object.assign({}, m.freq) : null }; }); save(); planSec(r); toast('Planejamento copiado para as ' + r.variants.length + ' variações.'); }
  });
  RH.afterSgDef = function (r) { try { planSec(r); } catch (e) {} };
  INP.pmleg = function (t) { const r = R(t.dataset.id), it = curItem(r); setMeta(it, { leg: t.checked }); };

  const _dec = decorate;
  decorate = function (r, el) { _dec(r, el); };
  const _rr2 = renderRecipe;
  renderRecipe = function (r) { _rr2(r); try { planSec(r); } catch (e) { window.__planErr = String(e && e.stack || e); } };

  /* ===== v40: alternativas ao passar o mouse (ou tocar), editar e trocar, Salvar todos com data, nutrição de cada item do calendário ===== */
  const z4 = () => ({ kcal: 0, prot: 0, carb: 0, fat: 0 });
  function altsFor(i, j, n) {
    const plan = curPlan(), pd = plan[i], m = pd && pd.meals[j], x = m && m.items[n]; if (!x) return [];
    const mi = miOf(m.k), ctx = ctxFor(plan, i), G = famGoal(), tl = G ? timeline(plan) : null;
    const wAcc = z4(), wTgt = z4();
    if (tl && tl[i] && tl[i][j]) { const t = tl[i][j]; NK.forEach(k => { wAcc[k] = t.week[k] - t.meal[k]; wTgt[k] = t.wtgt[k] - t.mtgt[k]; }); }
    const slot = x.a ? 'A' : mi === 3 || x.extra ? '*' : x.slot;
    const rest = m.items.filter((y, k) => k !== n && y.key && !(x.a && !y.extra && !y.a && false));
    const restKeys = rest.map(y => y.key);
    let cs = candidates(mi, slot, { items: x.a ? [] : rest }, pd.date, ctx, [x.key].concat(restKeys));
    cs.sort((a, b) => b.w - a.w); cs = cs.slice(0, 70);
    const out = cs.map(c => { const keys = restKeys.concat([c.it.key]); let s = 0, mn = null;
      if (G) { const sc = mealScore(keys, mi, G, wAcc, wTgt); s = sc.s + recentPen([c.it.key], pd.date, ctx.h); mn = sc.mn; } else s = 1 / (c.w + 0.01);
      return { it: c.it, s, mn }; }).sort((a, b) => a.s - b.s);
    const fams = [], pick = [];
    out.forEach(c => { const f = famOf(c.it); if (pick.length < 3 && fams.indexOf(f) < 0) { fams.push(f); pick.push(c); } });
    return pick;
  }
  const isTouch = () => !(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
  let POP = null, popT = 0;
  function popHide() { clearTimeout(popT); if (POP) { POP.remove(); POP = null; } }
  function popShow(el) {
    const a = (el.dataset.pj || '').split(',').map(Number); if (a.length < 3) return;
    const [i, j, n] = a, plan = curPlan(), pd = plan[i], m = pd && pd.meals[j], x = m && m.items[n]; if (!x) return;
    const it = x.key && byKey(x.key), mi = miOf(m.k), list = altsFor(i, j, n), G = famGoal();
    popHide();
    const d = document.createElement('div'); d.className = 'pjpop'; d.setAttribute('role', 'dialog');
    const pk = ' data-pj="' + i + ',' + j + ',' + n + '"';
    d.innerHTML = '<div class="pjh"><b>Outras opções</b><span>' + MSH[mi] + ' · ' + esc(dlong(pd.date)) + '</span></div>' +
      (list.length ? list.map(c => { const ro = rolesOf(metaOf(c.it));
        return '<button type="button" class="pjr" data-a="pjalt" data-k="' + esc(c.it.key) + '"' + pk + '><span class="pjn">' + ro.map(slotTag).join('') + ' ' + esc(c.it.label) + '</span>' +
          (c.mn ? '<small>Refeição com ela: P ' + nf0.format(c.mn.prot / G.n) + ' · C ' + nf0.format(c.mn.carb / G.n) + ' · G ' + nf0.format(c.mn.fat / G.n) + ' g por pessoa</small>' : '') + '</button>'; }).join('')
        : '<p class="hint">Nenhuma outra opção para este lugar.</p>') +
      '<div class="pjb">' + (it && !it.simple ? '<button type="button" class="btn sm" data-a="pjopen"' + pk + '>Abrir</button><button type="button" class="btn sm pri" data-a="pjedit"' + pk + '>' + ic('edit', 'sm') + ' Editar e trocar</button>' : '') +
      '<button type="button" class="btn sm" data-a="ppick" data-i="' + i + '" data-j="' + j + '" data-n="' + n + '">Mais opções…</button></div>';
    document.body.appendChild(d); POP = d;
    const r = el.getBoundingClientRect(), W = Math.min(300, window.innerWidth - 16);
    d.style.width = W + 'px';
    let left = Math.max(8, Math.min(window.innerWidth - W - 8, r.left));
    let top = r.bottom + 4; const h = d.offsetHeight;
    if (top + h > window.innerHeight - 70 && r.top - h - 4 > 8) top = r.top - h - 4;
    d.style.left = left + 'px'; d.style.top = Math.max(8, top) + 'px';
    d.addEventListener('mouseenter', () => clearTimeout(popT));
    d.addEventListener('mouseleave', () => { if (!isTouch()) popT = setTimeout(popHide, 300); });
  }
  document.addEventListener('mouseover', e => {
    if (isTouch()) return; const el = e.target.closest && e.target.closest('[data-pj].pnm'); if (!el) return;
    clearTimeout(popT); popT = setTimeout(() => popShow(el), 350);
  });
  document.addEventListener('mouseout', e => {
    if (isTouch()) return; const el = e.target.closest && e.target.closest('[data-pj].pnm'); if (!el) return;
    if (e.relatedTarget && POP && POP.contains(e.relatedTarget)) return;
    clearTimeout(popT); popT = setTimeout(popHide, 300);
  });
  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('[data-pj].pnm');
    if (el && isTouch()) { e.preventDefault(); e.stopPropagation(); popShow(el); return; }
    if (POP && !(e.target.closest && e.target.closest('.pjpop'))) popHide();
    else if (POP && e.target.closest && e.target.closest('.pjpop [data-a]')) setTimeout(popHide, 0);
  }, true);
  window.addEventListener('scroll', () => { if (POP && !isTouch()) { POP.remove(); POP = null; } }, { passive: true });
  function pjXY(b) { const a = (b.dataset.pj || '').split(',').map(Number); const plan = curPlan(), pd = plan[a[0]], m = pd && pd.meals[a[1]], x = m && m.items[a[2]]; return { i: a[0], j: a[1], n: a[2], pd, m, x }; }
  ACT.pjalt = function (b) { const p = pjXY(b); if (!p.x) return; U.ov = { k: 'ppick', i: p.i, j: p.j, n: p.n, f: p.x.a || p.x.extra ? [] : [p.x.slot] }; ACT.ppset(b); toast('Trocado por ' + (byKey(b.dataset.k) || {}).label + '.'); };
  ACT.pjopen = function (b) { const p = pjXY(b), it = p.x && byKey(p.x.key); if (!it || it.simple) return; ACT.open({ dataset: { id: it.id, v: it.v || '' } }); };
  ACT.pjedit = function (b) { const p = pjXY(b), it = p.x && byKey(p.x.key); if (!it || it.simple) return; U.pjEdit = { i: p.i, j: p.j, n: p.n, rid: it.id, date: p.pd.date, k: p.m.k };
    ACT.open({ dataset: { id: it.id, v: it.v || '' } }); };
  /* Salvar da receita aberta por "Editar e trocar": troca o item da Projeção pela receita como ficou */
  const _saveR = RH.saveRecipe;
  RH.saveRecipe = function (r, st, snap) {
    const E2 = U.pjEdit;
    if (E2 && E2.rid === r.id) {
      const plan = curPlan(), pd = plan[E2.i], m = pd && pd.meals[E2.j], x = m && m.items[E2.n];
      if (x && pd.date === E2.date) {
        const key = r.id + '/' + ((snap && snap.v) || st.v || '');
        x.key = byKey(key) ? key : r.id + '/'; x.snap = snap; x.sk = x.key; delete x.none;
        if (miOf(m.k) !== 3) fillMeal(m, miOf(m.k), pd.date, ctxFor(plan, E2.i));
        touch(E2.i); save(); U.pjEdit = null;
        nav({ rid: null, tab: 'calendario', cal: 'projecao' }, false);
        toast('Trocado na Projeção: ' + ((snap && snap.vt) || r.title) + ' em ' + MSH[miOf(m.k)] + ', ' + dlong(pd.date) + '.');
        return;
      }
      U.pjEdit = null;
    }
    return _saveR.apply(this, arguments);
  };
  const _renderPj = render;
  render = function () {
    _renderPj.apply(this, arguments);
    document.querySelectorAll('.pjban').forEach(x => { if (!(U.pjEdit && NAV.rid === U.pjEdit.rid && x.closest('[id="view-' + NAV.rid + '"]'))) x.remove(); });
    if (!NAV.rid && U.pjEdit) U.pjEdit = null;
    if (U.pjEdit && NAV.rid === U.pjEdit.rid) {
      const el = views[NAV.rid]; if (el && !el.querySelector('.pjban')) { const b = document.createElement('div'); b.className = 'pjban';
        b.innerHTML = ic('swap', 'sm') + '<span>Editando para a Projeção (' + MSH[miOf(U.pjEdit.k)] + ', ' + dlong(U.pjEdit.date) + '). Ajuste a receita e toque em <b>Salvar receita</b> no fim: ela entra no lugar da que estava.</span>';
        el.insertBefore(b, el.firstChild); }
    }
  };
  ['ppset', 'pswap2'].forEach(nm => { const f = ACT[nm]; ACT[nm] = function () { const r = f.apply(this, arguments); try { curPlan().forEach(pd => pd.meals.forEach(m => m.items.forEach(x => { if (x.snap && x.sk !== x.key) { delete x.snap; delete x.sk; } }))); } catch (e) {} return r; }; });
  const _eod = entriesOfDay;
  entriesOfDay = function (pd) {
    const es = _eod(pd); let q = 0;
    pd.meals.forEach(m => m.items.forEach(x => { const it = x.key && byKey(x.key); if (!it) return; const e = es[q++]; if (!e || !x.snap || x.sk !== x.key) return;
      const s = x.snap; if (s.a) { e.a = s.a; e.u = s.u; } if (s.xl && s.xl.length) e.x = s.xl; if (s.cu && s.cu.length) e.cu = s.cu;
      if (s.v) { e.v = s.v; e.vl = s.vl; e.vt = s.vt; } if (s.m) e.m = s.m; if (s.ch && s.ch.length) e.ch = s.ch; if (s.env) e.env = { room: s.env.room, out: s.env.out }; }));
    return es;
  };

  /* Salvar todos: pergunta o primeiro dia e se sobrepõe dias que já têm refeições */
  function pjRange(o) { const plan = curPlan(); return plan.map((pd, i) => { const d = addDays(o.d, i), names = pd.meals.map(m => m.k); const old = calOf(d).filter(e => names.indexOf(e.k) >= 0); return { pd, i, d, old }; }); }
  ACT.paccall = function () { const plan = curPlan(); if (!plan.length) return; const d0 = plan[0].date, f = fromIso(d0); U.cm = { y: f.getFullYear(), m: f.getMonth() }; setOv({ k: 'pjall', d: d0, step: 'dia' }); };
  ACT.pjsd = function (b) { U.ov.d = b.dataset.d; renderOv(); };
  ACT.pjsok = function () { const o = U.ov, rg = pjRange(o); if (rg.some(x => x.old.length)) { o.step = 'conf'; renderOv(); } else ACT.pjsrun({ dataset: { v: 'add' } }); };
  ACT.pjsrun = function (b) {
    const o = U.ov, mode = b.dataset.v, rg = pjRange(o), P = PD(); let n = 0, dd = 0, sk = 0;
    rg.forEach(x => {
      if (x.old.length && mode === 'vazio') { sk++; return; }
      const names = x.pd.meals.map(m => m.k);
      if (x.old.length && mode === 'sub') D.cal[x.d] = calOf(x.d).filter(e => names.indexOf(e.k) < 0);
      const es = entriesOfDay(x.pd);
      if (x.d !== x.pd.date && P.vis[x.pd.date] && !P.vis[x.d]) { P.vis[x.d] = P.vis[x.pd.date]; if (P.visM && P.visM[x.pd.date]) P.visM[x.d] = P.visM[x.pd.date].slice(); }
      D.cal[x.d] = calOf(x.d).concat(es); x.pd.saved = x.d; n += es.length; dd++;
    });
    save(); U.ov = null; rerender();
    try { window.v40Act && v40Act('Projeção salva: ' + dd + (dd === 1 ? ' dia' : ' dias') + ' a partir de ' + dlong(o.d)); } catch (e) {}
    toast(dd + (dd === 1 ? ' dia salvo' : ' dias salvos') + ' (' + n + ' itens)' + (sk ? '; ' + sk + (sk === 1 ? ' dia com refeições ficou como estava' : ' dias com refeições ficaram como estavam') : '') + '.');
  };
  const _ovPj = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'pjall') {
      const plan = curPlan(), N = plan.length, end = addDays(o.d, N - 1);
      if (o.step === 'dia') return sheet('Salvar todos: primeiro dia', '<p class="hint">Em que dia começa a série de ' + N + (N === 1 ? ' dia' : ' dias') + '? Toque no dia.</p><div class="card flat">' + calGrid('pjsd', N > 1 ? { a: o.d, b: end } : { sel: o.d }) + '</div>' +
        '<p>De <b>' + dlong(o.d) + '</b>' + (N > 1 ? ' até <b>' + dlong(end) + '</b>' : '') + '.</p><div class="btnrow"><button type="button" class="btn pri" data-a="pjsok">Continuar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
      const rg = pjRange(o).filter(x => x.old.length);
      return sheet('Já tem refeição nestes dias', '<p>' + rg.length + (rg.length === 1 ? ' dia já tem' : ' dias já têm') + ' refeições nas mesmas refeições da Projeção:</p><div class="stack">' +
        rg.map(x => '<div class="pjc"><b>' + esc(dlong(x.d)) + '</b><small>' + esc(x.old.map(e => { const r = R(e.id); return e.k.replace('Lanches/Outros', 'Lanche').replace('Café da manhã', 'Café') + ': ' + (e.id === '_s' ? (e.nm || e.s) : r ? entryName(e, r) : e.id); }).join(' · ')) + '</small></div>').join('') + '</div>' +
        '<p><b>Quer sobrepor?</b> Sim troca essas refeições pelas da Projeção. Não deixa esses dias como estão e grava só nos dias vazios.</p>' +
        '<div class="btnrow"><button type="button" class="btn danger" data-a="pjsrun" data-v="sub">Sim, sobrepor</button><button type="button" class="btn pri" data-a="pjsrun" data-v="vazio">Não, só nos dias vazios</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
    }
    return _ovPj();
  };

  /* nutrição de um item salvo no calendário (a receita inteira, como foi salva) */
  const ENUT = {};
  function entryNut(e) {
    const o = { g: 0, kcal: 0, prot: 0, carb: 0, fat: 0 };
    if (!e) return o;
    if (e.id === '_s') { const a = SIMPLE_N[e.s] || [100, 3, 15, 3], g = (SIMPLE_MAX[e.s] || 100) * famBase(); return { g, kcal: a[0] * g / 100, prot: a[1] * g / 100, carb: a[2] * g / 100, fat: a[3] * g / 100 }; }
    const r = R(e.id); if (!r) return o;
    const ck = JSON.stringify([e.id, e.v || '', e.a || 0, e.ge || 0, e.x || 0, e.cu || 0, e.ch || 0]);
    if (ENUT[ck]) return ENUT[ck];
    if (r.alim && e.ge > 0) { const n = nutOf(r.id + '/base'); const g = e.ge; ENUT[ck] = { g, kcal: n.kcal * g / 100, prot: n.prot * g / 100, carb: n.carb * g / 100, fat: n.fat * g / 100 }; return ENUT[ck]; }
    const keep = S[r.id]; delete S[r.id];
    try {
      const st = stateOf(r), v = e.v || (e.id === 'friedrice' ? 'fried' : null);
      if (v && r.variants && v !== st.v && r.variants.some(z => z.id === v)) { st.v = v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
      if (e.a) st.amount = e.a;
      const c = r.compute(st), mx = mixOf(r, st, c), n = mixNutri(mx.comps, mx.cookedG), g = mx.cookedG;
      Object.assign(o, { g, kcal: n.kcal * g / 100, prot: n.prot * g / 100, carb: n.carb * g / 100, fat: n.fat * g / 100 });
    } catch (err) { const m = r.m || {}; o.g = 0; }
    finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
    ENUT[ck] = o; return o;
  }
  window.PLAN_API = { items, byKey, metaOf, rolesOf, nutOf, entryNut, shopData, famGoal, hardest, timeline, curPlan, keyOfEntry, weekStart, loggedDay, mealNut, entryKeysByMeal, SHARE, PD, famBase, lastBefore, histMap, slotTag, SLOTN, alimIt };

  /* ---- estilos ---- */
  const css = document.createElement('style');
  css.textContent = [
    '.pgrid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--rows),auto);grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 0 10px;margin-top:8px;-webkit-overflow-scrolling:touch}',
    '.pc{background:var(--surface);border:1px solid var(--line);border-top:0;border-bottom:0;padding:6px 8px;font-size:.85rem;min-width:0}',
    '.pc-h{border-top:1px solid var(--line);border-radius:14px 14px 0 0;padding-top:10px;scroll-snap-align:start}.pc-f{border-bottom:1px solid var(--line);border-radius:0 0 14px 14px;padding-bottom:10px}',
    '.pc .pml{border-top:1px solid var(--line);padding:6px 0 0}.pc:not(.pc-h):not(.pc-f){display:flex;flex-direction:column}.pc .plt{margin-top:auto;padding-top:4px}',
    '.plt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;margin:4px 0 0}.pkc{font-size:.68rem;font-style:italic;color:var(--muted,#777);margin:2px 0 2px;line-height:1.2}',
    '.plb{display:inline-flex;align-items:center;justify-content:center;gap:2px;border-radius:6px;padding:2px 4px;font-size:.72rem;font-weight:700;color:#fff;white-space:nowrap}.plb i{font-style:normal;opacity:.85;font-weight:600;margin-right:2px}.plb em{font-style:normal}',
    '.plb.bg{background:#2f855a}.plb.by{background:#b7791f}.plb.br{background:#c53030}.hint .plb{padding:0 5px;font-size:.7rem}',
    '.pnbar{display:flex;flex-direction:column;gap:6px;margin:8px 0}',
    '.pdh{display:flex;flex-direction:column;margin-bottom:6px}.pdh span{color:var(--muted,#777);font-size:.8rem}',
    '.pvis{min-height:30px;padding:4px 10px;font-size:.78rem;margin-bottom:6px}',
    '.pml{border-top:1px solid var(--line);padding:6px 0}.pmh{display:flex;align-items:center;gap:6px;margin-bottom:2px}.pmh b{flex:1;font-size:.82rem}',
    '.pit{display:flex;align-items:flex-start;gap:4px;padding:3px 0}.pnm{flex:1;min-width:0;text-align:left;font-size:.82rem;line-height:1.25;overflow-wrap:break-word;hyphens:auto}',
    '.pg3 .pc{padding:6px 5px}.pg3 .pnm,.pg3 .pit .rlink{font-size:.74rem}.pg3 .iconb.sm{width:22px;height:22px;min-height:22px}.pg3 .ptag{min-width:15px;height:15px;font-size:.6rem}.pg3 .plb{font-size:.6rem;padding:2px 1px}.pg3 .plb i{margin-right:1px}.pg3 .pkc{font-size:.6rem}.pg3 .pdf .btn{font-size:.72rem}',
    '.pempty{background:none;border:1px dashed var(--line);border-radius:8px;padding:4px 6px;color:var(--muted,#777);font:inherit;font-size:.78rem;cursor:pointer}',
    '.ptags{display:flex;flex-direction:column;gap:2px;background:none;border:0;padding:0;cursor:pointer;flex:none}.pit .rlink{font-size:.82rem}.iconb.sm{width:28px;height:28px;min-height:28px;padding:0}',
    '.ptag{display:inline-grid;place-items:center;min-width:18px;height:18px;border-radius:5px;font-size:.68rem;font-weight:700;color:#fff;flex:none;margin-top:1px}',
    '.ptag.tP{background:#c2410c}.ptag.tC{background:#b7791f}.ptag.tG{background:#6b46c1}.ptag.t\\*{background:#9B5FC0}',
    '.hint .ptag{vertical-align:-3px}',
    '.ppsearch{display:flex;align-items:center;gap:6px;margin:8px 0}.ppsearch .inp{flex:1}.ppf .chip{display:inline-flex;align-items:center;gap:4px}.rrow .rt .ptag{margin-right:2px;vertical-align:-3px}',
    '.pnone{border-style:dotted;font-style:italic}',
    '.pdf{display:flex;flex-wrap:wrap;gap:6px;border-top:1px solid var(--line);padding-top:8px}.pdf .btn{flex:1;min-width:0;padding-left:6px;padding-right:6px}',
    '.plansec .prow{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 0;flex-wrap:wrap}.plansec .prow>span{font-weight:600;font-size:.9rem}',
    '.plansec .ph3{font-size:.95rem;margin:14px 0 6px}.plansec .pdet{margin:10px 0}.plansec .pdet summary{cursor:pointer;font-weight:600;font-size:.9rem;margin-bottom:6px}',
    '.plansec{margin-top:14px}',
    '.shh{display:flex;justify-content:space-between;gap:8px;font-size:.8rem;color:var(--muted,#777);padding-bottom:4px;border-bottom:1px solid var(--line)}',
    '.shr{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line)}.shr.done{opacity:.55}.shl{flex:1;min-width:0}',
    '.shq{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none;text-align:right}.shave{min-height:30px;padding:4px 10px;font-size:.78rem}',
    '.pjpop{position:fixed;z-index:60;background:var(--surface,#fff);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:10px;display:flex;flex-direction:column;gap:6px;max-height:70vh;overflow:auto}',
    '.pjh{display:flex;flex-direction:column;font-size:.85rem}.pjh span{color:var(--muted,#777);font-size:.75rem}',
    '.pjr{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;background:var(--soft,#eef5f3);border:1px solid var(--line);border-radius:10px;padding:7px 9px;font:inherit;font-size:.84rem;cursor:pointer;color:inherit}.pjr:hover{border-color:var(--accent)}.pjr small{color:var(--muted,#777);font-size:.72rem}.pjr .ptag{margin-right:2px;vertical-align:-3px}',
    '.pjb{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.pjb .btn{flex:1 1 auto;white-space:nowrap;padding-left:10px;padding-right:10px}',
    '.pjban{display:flex;gap:8px;align-items:flex-start;background:#fff4d6;color:#5a4300;border:1px solid #e9c46a;border-radius:12px;padding:10px 12px;margin:10px 16px;font-size:.88rem}',
    '.pjc{display:flex;flex-direction:column;padding:6px 0;border-bottom:1px solid var(--line)}.pjc small{color:var(--muted,#777)}',
    '.shs{display:flex;flex-direction:column;gap:2px;font-size:.8rem;margin:2px 0 0 30px}.shs .muted{color:var(--muted,#777)}.shok{color:#2f855a;display:inline-flex;gap:4px;align-items:center}'
  ].join('\n');
  document.head.appendChild(css);
})();
