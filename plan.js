/* ===== Planejamento v1 (app 3.6+) — Projeção com espaços P/C/G, metadados por receita, visitas e lista de compras =====
   Arquivo à parte do index.html: só redefine funções da casca (screenProjecao, pageCompras, mealLines, decorate, renderRecipe)
   e acrescenta ações em ACT. Dados novos ficam em D.plan (vão no backup). Valores iniciais em plan-meta.js. */
(function () {
  const ML = ['Café da manhã', 'Almoço', 'Janta', 'Lanches/Outros'];
  const MSH = ['Café', 'Almoço', 'Janta', 'Lanche'];
  const SLOTN = { P: 'Proteína', C: 'Carboidrato', G: 'Gordura', '*': 'Lanche' };
  const SLOTS = ['P', 'C', 'G']; /*v40: só P, C e G (L vira P+C, V vira C) */
  const REFL = { p: 'Preferível', a: 'Aceita', n: 'Não entra' };
  const PERL = { sem: 'Por semana', mes: 'Por mês', xm: 'A cada X meses', dias: 'Personalizar' };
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
    if (!f || !(f.n > 0) || f.per === 'dias') return 0;
    return f.per === 'sem' ? 7 / f.n : f.per === 'mes' ? 30 / f.n : 30 * f.n;
  }
  function weight(it, m, mi, d, ctx) {
    const lv = m.r[mi];
    let w = lv === 'p' ? 3 : lv === 'a' ? 1 : 0;
    if (!w) return 0;
    if (it.simple || alimIt(it)) w *= 0.45; /*a38w*/
    const last = lastBefore(ctx.h, it.key, d), iv = intervalOf(m.freq);
    if (m.freq && m.freq.per === 'dias' && Array.isArray(m.freq.days) && m.freq.days.length) { /* 4.9: dias da semana escolhidos */
      w *= m.freq.days.indexOf(fromIso(d).getDay()) >= 0 ? 6 : 0.01;
    } else if (iv) {
      if (!last) w *= 2;
      else { const ratio = dayDiff(last, d) / iv; w *= ratio < 0.5 ? 0.04 : ratio < 1 ? 0.3 : Math.min(4, ratio); }
    } else if (last && !it.simple) { const ds = dayDiff(last, d); w *= ds <= 1 ? 0.2 : ds <= 3 ? 0.6 : 1; }
    if (ctx.day.indexOf(it.key) >= 0) w *= it.simple ? 0.3 : 0.03;
    if (!it.simple && PD().cfg.pantryBias !== false) { const pb = pantryBonus(it); if (pb > 1) w *= pb; } /* 4.9.1: tem em casa */
    return w;
  }
  /* 4.9.1: receitas cujo ingrediente principal está na Despensa sobem nas sugestões */
  let PKC = null;
  function pantryKeys() {
    if (PKC && Date.now() - PKC.t < 15000) return PKC.l;
    const P = PD(), H = P.have || {}, lim = addDays(todayIso(), -30), l = [];
    Object.keys(H).forEach(k => { if (H[k] && H[k].v > 0) l.push(k.slice(0, k.lastIndexOf('|'))); });
    (P.buys || []).forEach(b => { if (b.d >= lim && l.indexOf(b.key) < 0) l.push(b.key); });
    PKC = { t: Date.now(), l: l.map(k => k.split(' ')) }; return PKC.l;
  }
  function pantryBonus(it) {
    const r = R(it.id), mains = (r && r.m && r.m.main) || []; if (!mains.length) return 1;
    const pk = pantryKeys(); if (!pk.length) return 1;
    let hit = 0; mains.forEach(mn => { const w = keyOf(synName(String(mn).toLowerCase())).split(' ').filter(x => x.length > 2); if (w.length && pk.some(p => w.every(x => p.indexOf(x) >= 0))) hit++; });
    return hit ? 1 + 1.5 * hit / mains.length * (hit === mains.length ? 1.4 : 1) : 1;
  }
  window.PANTRY_BONUS = pantryBonus;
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
    if (meal.out) { meal.items = []; return meal; } /* 4.9.1: vamos comer fora */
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
  function genMeal(mi, d, ctx, k) {
    const meal = { k: k || ML[mi], items: [] };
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
  function balMeal(mi, d, ctx, k, sh) {
    if (sh == null) sh = SHARE[mi];
    if (!BAL) return genMeal(mi, d, ctx, k);
    const G = BAL.G, cands = [];
    for (let t = 0; t < 18; t++) { const c2 = { h: ctx.h, day: ctx.day.slice() }, m = genMeal(mi, d, c2, k); const keys = m.items.filter(x => x.key).map(x => x.key); const sc = mealScore(keys, mi, G, BAL.wAcc, BAL.wTgt, sh); sc.s += recentPen(keys, d, ctx.h); cands.push({ m, c2, sc }); }
    cands.sort((a, b) => a.sc.s - b.sc.s);
    const pick = cands[Math.random() < 0.7 ? 0 : 1] || cands[0];
    ctx.day.splice(0, ctx.day.length, ...pick.c2.day);
    NK.forEach(q => { BAL.wAcc[q] += pick.sc.mn[q]; BAL.wTgt[q] += G[q] * sh; });
    return pick.m;
  }
  /* v4.6: a Projeção guarda o plano por dia (PD().projD[data]); a janela visível (U.proj.from, U.proj.days) só escolhe quais dias mostrar.
     Dia salvo ou editado continua igual ao sair e voltar; só os dias que ainda não têm plano são gerados. */
  const sigD = d => dayMeals(d).map(m => m.id + ':' + m.n).join(',');
  function genDates(dates, P) {
    dates = dates.slice().sort(); if (!dates.length) return;
    const h = histMap(dates[0]), G = famGoal(); BAL = null;
    const initBal = first => { BAL = { G, wAcc: { kcal: 0, prot: 0, carb: 0, fat: 0 }, wTgt: { kcal: 0, prot: 0, carb: 0, fat: 0 } };
      const ws = weekStart(first); for (let d = ws; d < first; d = addDays(d, 1)) { const pd = P.projD[d], lg = d < todayIso() ? loggedDay(d) : null;
        if (lg) NK.forEach(k => { BAL.wAcc[k] += lg[k]; BAL.wTgt[k] += G[k]; });
        else if (pd && pd.meals) { try { const dt = dayTotal(pd, G); NK.forEach(k => { BAL.wAcc[k] += dt[k] || 0; BAL.wTgt[k] += G[k]; }); } catch (e) {} }
        else entryKeysByMeal(d).forEach((ks, mi) => { if (ks.length) { const mn = mealNut(ks, mi, G); NK.forEach(k => { BAL.wAcc[k] += mn[k]; BAL.wTgt[k] += G[k] * SHARE[mi]; }); } }); } };
    let wk = null;
    dates.forEach(d => {
      if (G && weekStart(d) !== wk) { wk = weekStart(d); initBal(d); }
      const ctx = { h, day: [] }, dm = dayMeals(d), ids = dm.map(m => m.id), old = P.projD[d];
      const meals = dm.map(m => { const om = old && old.meals && old.meals.find(x => x.k === m.id); if (om) { om.items.forEach(x => { if (x.key) ctx.day.push(x.key); }); return om; } return balMeal(miOf(m.id), d, ctx, m.id, shareOf(m.id, ids)); });
      meals.forEach(m => m.items.forEach(x => { if (x.key) (h[x.key] = h[x.key] || []).push(d); }));
      P.projD[d] = Object.assign(old || {}, { date: d, meals, sig: sigD(d) });
    });
  }
  function winDates() { const st = projStart(), n = Math.max(1, Math.min(14, U.proj.days || 3)), a = []; for (let i = 0; i < n; i++) a.push(addDays(st, i)); return a; }
  function projD() {
    const P = PD();
    if (!P.projD || typeof P.projD !== 'object') { P.projD = {}; if (P.proj && P.proj.plan) P.proj.plan.forEach(pd => { if (pd && pd.meals && pd.date) P.projD[pd.date] = pd; }); }
    if (P.proj) delete P.proj;
    return P.projD;
  }
  function genAll() { const P = PD(), M = projD(), t = todayIso(); winDates().forEach(d => { if (d >= t) delete M[d]; }); curPlan(); save(); }
  function curPlan() {
    const P = PD(), M = projD(), ds = winDates();
    const miss = ds.filter(d => { const x = M[d]; return !x || !x.meals || x.meals.some(m => !m || !m.items) || x.sig !== sigD(d); });
    if (miss.length) { genDates(miss, P); const lim = addDays(todayIso(), -60); Object.keys(M).forEach(d => { if (d < lim) delete M[d]; }); save(); }
    return ds.map(d => M[d]);
  }
  window.PROJ_DAY = d => projD()[d] || null;
  /* v41: refeições editáveis (as mesmas do Registro), fatia de cada uma normalizada no dia, e data de início da Projeção */
  function mLabel(k) { const c = D.mealcfg || {}, f = l => (l || []).find(x => x.id === k); let m = f(c.perm); if (!m && c.days) for (const d in c.days) { m = f(c.days[d]); if (m) break; } return m ? m.n : (MSH[ML.indexOf(k)] || k); }
  function miOf(k) { const i = ML.indexOf(k); if (i >= 0) return i; const n = norm(mLabel(k) || ''); return /caf/.test(n) ? 0 : /almoc/.test(n) ? 1 : /jant|ceia/.test(n) ? 2 : 3; }
  function dayMeals(d) { return window.mealsFor ? mealsFor(d) : ML.map((id, i) => ({ id, n: MSH[i] })); }
  function shareOf(k, ids) { const tot = ids.reduce((s, id) => s + SHARE[miOf(id)], 0) || 1; return SHARE[miOf(k)] / tot; }
  function mealSig(start, days) { const a = []; for (let i = 0; i < days; i++) a.push(dayMeals(addDays(start, i)).map(m => m.id + ':' + m.n).join(',')); return a.join('|'); }
  function projStart() { if (!U.proj.from) { if (!U.proj.v46) { U.proj.v46 = 1; let n = 0; try { n = parseInt(localStorage.getItem('rcp.pvis'), 10); } catch (e) {} U.proj.days = n > 0 ? n : (innerWidth >= 1100 ? 7 : 2); } U.proj.from = U.proj.days >= 7 ? weekStart(todayIso()) : todayIso(); } return U.proj.from; }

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
    /* 4.9.1: a meta escolhida na Projeção (macros digitadas ou de uma pessoa) manda na proporção de P/C/G das sugestões */
    const tc = PD().cfg.tgt || {}, src = tc.mode === 'm' && tc.kcal > 0 ? tc : tc.mode === 'p' ? ((D.people || []).find(p => p.id === tc.id) || {}).goal : null;
    if (src && Number(src.kcal) > 0) {
      ['prot', 'carb', 'fat'].forEach(k => { const v = Number(src[k]); if (v > 0) g[k] = v * g.kcal / Number(src.kcal); });
      fitKcal(g); return Object.assign(g, { n, hard: '', src: tc.mode });
    }
    const h = PD().cfg.hard === false ? null : hardest();
    if (h && n > 1) ['prot', 'carb', 'fat'].forEach(k => { g[k] = Math.max(g[k], g.kcal * h.sh[k] / KF[k]); });
    fitKcal(g);
    return Object.assign(g, { n, hard: h ? h.p.name : '' });
  }
  /* v41: as metas de macro somadas não podem passar das calorias (senão nenhuma refeição fecha). Proteína fica; carboidrato e gordura encolhem juntos. */
  function fitKcal(g) {
    const e = g.prot * 4 + g.carb * 4 + g.fat * 9; if (!(g.kcal > 0) || e <= g.kcal * 1.02) return g;
    const rest = g.carb * 4 + g.fat * 9, room = Math.max(0, g.kcal - g.prot * 4);
    if (rest > 0 && room > 0) { const f = room / rest; g.carb *= f; g.fat *= f; } else { const f = g.kcal / e; NK.forEach(k => { if (k !== 'kcal') g[k] *= f; }); }
    return g;
  }
  const NUT = {};
  function nutOf(key, sn) {
    if (sn && !(sn.o && Object.keys(sn.o).length)) sn = null;
    const ck0 = key; if (sn) key = key + '|' + JSON.stringify(sn.o) + '|' + (sn.a || '');
    if (NUT[key]) return NUT[key];
    const it = byKey(ck0); let o = { kcal: 0, prot: 0, carb: 0, fat: 0 };
    if (it && it.simple) { const a = SIMPLE_N[it.simple.id] || [100, 3, 15, 3]; o = { kcal: a[0], prot: a[1], carb: a[2], fat: a[3] }; }
    else if (it) {
      const r = R(it.id), keep = S[r.id]; delete S[r.id];
      try {
        const st = stateOf(r);
        if (it.v && r.variants && it.v !== st.v) { st.v = it.v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
        if (sn) { applyEntryOpts(st, sn.o); if (sn.a > 0) st.amount = sn.a; }
        const c = r.compute(st), mx = mixOf(r, st, c), n = mixNutri(mx.comps, mx.cookedG);
        NK.forEach(k => { o[k] = n[k] || 0; });
      } catch (e) { const m = r.m || {}; o = { kcal: m.kcal || 0, prot: m.prot || 0, carb: m.carb || 0, fat: m.fat || 0 }; }
      finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
    }
    NUT[key] = o; return o;
  }
  /* quanto a família come de cada item: a refeição mira a fatia de calorias dela (café 25%, almoço 35%, janta 30%, lanche 10%),
     dividida entre os itens; cada item tem um teto por pessoa (porção normal), então pratos leves ficam abaixo da meta. */
  /* v41: porções em gramas (família). Os itens da refeição dividem a fatia de calorias dela; um item posto no "+" vem POR CIMA
     (soma, não divide); grama digitada pelo Julio (x.g) vale como está. A "quantidade padrão" saiu do cálculo. */
  function portions(list, mi, G, sh) {
    const T = (sh == null ? SHARE[mi] : sh) * G.kcal;
    const wf = it => { if (it.simple) { const p = it.simple.p; return /^(G)$/.test(p) ? 0.12 : p === 'V' ? 0.25 : 0.5; } return 1; };
    const L = list.map(x => { const it = x.key && byKey(x.key); if (!it) return null; const n = nutOf(x.key, snapX(x)); return n.kcal > 0 ? { x, it, n, w: wf(it), fw: whoFrac(x.who, G) } : null; }).filter(Boolean);
    const base = L.filter(o => !o.x.extra), tw = (base.length ? base : L).reduce((s2, o) => s2 + o.w, 0) || 1;
    L.forEach(o => {
      let g = o.x.g > 0 ? o.x.g : T * o.w / (o.x.extra && base.length ? tw + o.w : tw) / o.n.kcal * 100 * o.fw.f;
      const cap = (o.it.simple ? (SIMPLE_MAX[o.it.simple.id] || 150) : alimIt(o.it) ? 250 : 450) * (o.fw.n || G.n); if (!(o.x.g > 0) && g > cap) g = cap;
      o.g = g; o.t = {}; NK.forEach(k => { o.t[k] = (o.n[k] || 0) * g / 100; });
    });
    return L;
  }
  /* v4.6.1: item com opções próprias (x.snap.o) e item só para algumas pessoas (x.who) */
  function snapX(x) { return x && x.snap && x.sk === x.key && x.snap.o ? x.snap : null; }
  function whoFrac(who, G) {
    const ps = D.people || []; if (!who || !who.length || who.length >= ps.length) return { f: 1, n: 0 };
    const kc = p => (p.goal && p.goal.kcal) || 0, all = ps.reduce((a, p) => a + kc(p), 0), sub = ps.filter(p => who.indexOf(p.id) >= 0).reduce((a, p) => a + kc(p), 0);
    return { f: all > 0 ? sub / all : who.length / ps.length, n: who.length };
  }
  window.PLAN_WHO = whoFrac;
  function whoTag(x) { const ps = D.people || []; if (!x.who || !x.who.length || x.who.length >= ps.length) return ''; return ' <small class="pwho">só ' + esc(ps.filter(p => x.who.indexOf(p.id) >= 0).map(p => p.name.split(' ')[0]).join(', ')) + '</small>'; }
  function mealNut(keys, mi, G, sh, xs) {
    const out = { kcal: 0, prot: 0, carb: 0, fat: 0 }; if (!G) return out;
    const list = xs || keys.map(k => ({ key: k })); if (!list.length) return out;
    portions(list, mi, G, sh).forEach(o => NK.forEach(k => { out[k] += o.t[k]; }));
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
        const mi = miOf(m.k), sh = shareOf(m.k, pd.meals.map(y => y.k)), xs = m.items.filter(x => x.key), mn = mealNut(null, mi, G, sh, xs), mt = z();
        add(mt, G, sh); add(dAcc, mn); add(dTgt, mt); add(wAcc, mn); add(wTgt, mt);
        row.push({ sh, meal: mn, mtgt: mt, day: Object.assign({}, dAcc), dtgt: Object.assign({}, dTgt), week: Object.assign({}, wAcc), wtgt: Object.assign({}, wTgt) });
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
  function mealWant(mi, G, wAcc, wTgt, sh) {
    const w = {}; if (sh == null) sh = SHARE[mi];
    NK.forEach(k => { const mt = G[k] * sh, def = (wTgt[k] || 0) - (wAcc[k] || 0); w[k] = mt + Math.max(-0.1 * mt, Math.min(0.1 * mt, def)); });
    return w;
  }
  function mealScore(keys, mi, G, wAcc, wTgt, sh) {
    if (sh == null) sh = SHARE[mi];
    const mn = mealNut(keys, mi, G, sh), want = mealWant(mi, G, wAcc, wTgt, sh); let s = 0;
    NK.forEach(k => {
      const mt = G[k] * sh; if (!(mt > 0)) return;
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
  /* ===== v41: Projeção no estilo FatSecret. Em cima de cada dia, a linha do dia; em cada refeição, os itens com gramas e macros,
     a linha "Esta refeição" e a linha "Até aqui" (acumulado do dia). Os números são de UMA pessoa conforme a meta escolhida
     (média da família, alguém da família ou um número digitado). No fim, gráfico do projetado contra a meta. ===== */
  function basis(G) {
    const ps = (D.people || []).filter(p => p.goal && Number(p.goal.kcal) > 0); if (!ps.length || !G) return null;
    const sum = { kcal: 0, prot: 0, carb: 0, fat: 0 }; ps.forEach(p => NK.forEach(k => { sum[k] += Number(p.goal[k]) || 0; }));
    const c = PD().cfg.tgt || {}, p = c.mode === 'p' && ps.find(x => x.id === c.id), o = {};
    if (p) { NK.forEach(k => { o[k] = Number(p.goal[k]) || 0; }); return { f: o.kcal / G.kcal, tg: o, label: p.name }; }
    if (c.mode === 'm' && c.kcal > 0) { NK.forEach(k => { o[k] = Number(c[k]) || G[k] * c.kcal / G.kcal; }); return { f: c.kcal / G.kcal, tg: o, label: 'meta digitada' }; }
    if (c.mode === 'n' && c.kcal > 0) { const r = c.kcal / sum.kcal; NK.forEach(k => { o[k] = sum[k] * r; }); return { f: c.kcal / G.kcal, tg: o, label: 'número digitado' }; }
    NK.forEach(k => { o[k] = sum[k] / ps.length; }); return { f: o.kcal / G.kcal, tg: o, label: ps.length > 1 ? 'média da família' : ps[0].name };
  }
  const g0 = v => nf0.format(Math.round(v || 0));
  function nrow(t, B, cls, label, accPct) {
    const pk = B.tg.kcal > 0 ? t.kcal * B.f / B.tg.kcal * 100 : 0;
    const cell = k => { const v = t[k] * B.f; if (!accPct) return '<b>' + g0(v) + '</b>'; const pc = B.tg[k] > 0 ? v / B.tg[k] * 100 : 0, ex = accPct > 0 && accPct !== true ? accPct : 1; return '<b class="nb' + band(k, pc / ex) + '" title="' + NNAME[k] + ': ' + g0(v) + ' g, ' + g0(pc) + '% da meta do dia (o previsto até aqui era ' + g0(ex * 100) + '%)">' + g0(pc) + '%</b>'; };
    return '<div class="nrw ' + cls + '">' + (label ? '<span class="nlab">' + label + '</span>' : '') + cell('prot') + cell('carb') + cell('fat') + '<b>' + g0(pk) + '%</b><b class="nk">' + g0(t.kcal * B.f) + '</b></div>';
  }
  const NHEAD = '<div class="nrw nhd"><span>Prote&shy;ína</span><span>Carboi&shy;drato</span><span>Gordura</span><span>Meta</span><span class="nk">kcal</span></div>';
  function mealAlert(mn, sh, B) {
    if (!B) return '';
    const r = k => { const t = B.tg[k] * sh; return t > 0 ? mn[k] * B.f / t : 1; }, rk = r('kcal'), rp = r('prot'), rc = r('carb'), rf = r('fat');
    let m = '';
    if (rk > 1.25) m = 'Calorias demais nesta refeição (' + g0(rk * 100) + '% do previsto): diminua ou tire um item.';
    else if (rc > 1.25 && rp < 0.9) m = 'Muito carboidrato e pouca proteína: troque um carboidrato por uma proteína.';
    else if (rc > 1.3) m = 'Muito carboidrato (' + g0(rc * 100) + '% do previsto): tire ou diminua um carboidrato.';
    else if (rf > 1.4) m = 'Muita gordura (' + g0(rf * 100) + '% do previsto): troque ou diminua um item gorduroso.';
    else if (rp < 0.75) m = 'Falta proteína (' + g0(rp * 100) + '% do previsto): ponha ou troque por uma proteína.';
    else if (rk < 0.75) m = 'Pouca caloria (' + g0(rk * 100) + '% do previsto): ponha mais um item no +.';
    return m ? '<p class="palert">' + ic('info', 'sm') + '<span>' + m + '</span></p>' : '';
  }
  function mealHTML(i, j, meal, pd, G, B, acc) {
    const mi = miOf(meal.k), cov = coverOf(meal), need = needSlots(meal, mi), sh = shareOf(meal.k, pd.meals.map(y => y.k));
    const outB = '<button type="button" class="iconb sm pmout' + (meal.out ? ' on' : '') + '" data-a="pmout" data-i="' + i + '" data-j="' + j + '" aria-pressed="' + !!meal.out + '" aria-label="' + (meal.out ? 'Vamos comer em casa' : 'Vamos comer fora') + '" title="' + (meal.out ? 'Voltar a comer em casa' : 'Vamos comer fora (não faz esta refeição)') + '">' + ic('bag', 'sm') + '</button>';
    if (meal.out) { acc._sh = (acc._sh || 0) + sh;
      return '<div class="pml pout"><div class="pmh"><span class="mdot" style="background:' + (MCOL[meal.k] || MCOL[ML[mi]]) + '"></span><b>' + esc(mLabel(meal.k)) + '</b><span class="pouttag">Comer fora</span>' + outB + '</div>' +
        '<p class="pouth">Vamos comer fora: não fazemos esta refeição. Não entra na lista de compras nem nas Tarefas. Toque na sacola para voltar a comer em casa.</p></div>'; }
    const P2 = G ? portions(meal.items.filter(x => x.key), mi, G, sh) : [], mn = { kcal: 0, prot: 0, carb: 0, fat: 0 };
    P2.forEach(o => NK.forEach(k => { mn[k] += o.t[k]; })); NK.forEach(k => { acc[k] += mn[k]; }); acc._sh = (acc._sh || 0) + sh;
    let h = '<div class="pml"><div class="pmh"><span class="mdot" style="background:' + (MCOL[meal.k] || MCOL[ML[mi]]) + '"></span><b>' + esc(mLabel(meal.k)) + '</b>' +
      (B ? '<span class="pmk">' + g0(mn.kcal * B.f) + '<small> kcal</small></span>' : '') +
      '<button type="button" class="iconb sm" data-a="ppplus" data-i="' + i + '" data-j="' + j + '" aria-label="Adicionar mais um item em ' + esc(mLabel(meal.k)) + '" title="Adicionar mais um item">' + ic('plus', 'sm') + '</button>' + outB +
      '<button type="button" class="iconb sm" data-a="pmregen" data-i="' + i + '" data-j="' + j + '" aria-label="Trocar ' + esc(mLabel(meal.k)) + ' inteira" title="Gerar esta refeição de novo">' + ic('swap', 'sm') + '</button></div>';
    meal.items.forEach((x, n) => {
      const it = x.key && byKey(x.key), o = P2.find(q => q.x === x);
      const ro = it ? rolesOf(metaOf(it)) : [x.slot];
      const tags = (ro.length ? ro : [x.slot]).filter(s => need.indexOf(s) >= 0 || s === x.slot).map(slotTag).join('');
      const pk = ' data-i="' + i + '" data-j="' + j + '" data-n="' + n + '"';
      h += '<div class="pit"><div class="pit1"><button type="button" class="ptags" data-a="ppick"' + pk + ' aria-label="Escolher ' + esc((SLOTN[x.slot] || 'item').toLowerCase()) + '">' + tags + '</button>' +
        (x.none ? '<button type="button" class="pnm pempty pnone" data-a="ppick"' + pk + '>Sem ' + esc((SLOTN[x.slot] || '').toLowerCase()) + '</button>' : it ? (it.simple ? '<span class="pnm" data-pj="' + i + ',' + j + ',' + n + '" tabindex="0">' + esc(it.short) + '</span>' : '<button type="button" class="rlink pnm" data-pj="' + i + ',' + j + ',' + n + '" data-a="open" data-id="' + it.id + '"' + (it.v ? ' data-v="' + esc(it.v) + '"' : '') + ' title="' + esc(it.label) + '">' + esc(it.short) + (snapX(x) && x.snap.od ? ' · ' + esc(x.snap.od) : '') + whoTag(x) + '</button>')
          : '<button type="button" class="pnm pempty" data-a="ppick"' + pk + '>Escolher ' + esc((SLOTN[x.slot] || '').toLowerCase()) + '</button>') +
        (o && B ? '<span class="pik">' + g0(o.t.kcal * B.f) + '</span>' : '') +
        '<button type="button" class="iconb sm" data-a="pswap2"' + pk + ' aria-label="Sortear outro">' + ic('swap', 'sm') + '</button></div>' +
        (o && B ? (x.gp && x.gpk === x.key && x.gsum > 0 ? '<button type="button" class="pgr own pgsum" data-a="pajust" data-i="' + i + '" data-j="' + j + '" title="Ajustado por pessoa: toque para mudar">' + g0(x.gsum) + ' g <small>família</small></button><small class="pgpp">' + (D.people || []).filter(p => x.gp[p.id] > 0).map(p => esc(p.name.split(' ')[0]) + ' ' + g0(x.gp[p.id])).join(' · ') + '</small>' : '<button type="button" class="pgr' + (x.g > 0 ? ' own' : '') + '" data-a="pgram"' + pk + ' title="Mudar a quantidade">' + g0(o.g * B.f) + ' g</button>') +
          '<div class="nrw nit"><b>' + nf1.format(o.t.prot * B.f) + '</b><b>' + nf1.format(o.t.carb * B.f) + '</b><b>' + nf1.format(o.t.fat * B.f) + '</b><b>' + g0(B.tg.kcal > 0 ? o.t.kcal * B.f / B.tg.kcal * 100 : 0) + '%</b><b class="nk"></b></div>' : '') + '</div>';
    });
    const miss = need.filter(s => s !== '*' && !cov[s] && !meal.items.some(x => x.slot === s));
    if (miss.length) h += '<div class="pit"><div class="pit1">' + miss.map(slotTag).join('') + '<button type="button" class="pnm pempty" data-a="ppadd" data-i="' + i + '" data-j="' + j + '" data-s="' + miss[0] + '">Adicionar ' + esc(SLOTN[miss[0]].toLowerCase()) + '</button></div></div>';
    h += '</div>';
    if (B && P2.length) h += '<div class="pnf">' + mealAlert(mn, sh, B) + nrow(mn, B, 'nme', 'Esta refeição') + nrow(acc, B, 'nac', 'Até aqui (do dia)', acc._sh) + '</div>';
    return h;
  }
  function dayTotal(pd, G) {
    const t = { kcal: 0, prot: 0, carb: 0, fat: 0 }; if (!G) return t; const ids = pd.meals.map(y => y.k);
    pd.meals.forEach(m => portions(m.items.filter(x => x.key), miOf(m.k), G, shareOf(m.k, ids)).forEach(o => NK.forEach(k => { t[k] += o.t[k]; })));
    return t;
  }
  function projChart(plan, G, B) {
    const tot = { kcal: 0, prot: 0, carb: 0, fat: 0 }; plan.forEach(pd => { const t = dayTotal(pd, G); NK.forEach(k => { tot[k] += t[k] * B.f; }); });
    const n = plan.length, MAX = 150, BL = { g: 'dentro da faixa', y: 'perto da faixa', r: 'fora da faixa' };
    return '<section class="card pchart"><h3>Projetado contra a meta</h3><p class="hint">' + n + (n === 1 ? ' dia' : ' dias') + ', meta de ' + esc(B.label) + '. A linha tracejada é 100% da meta. Contorno <span class="pcl g">verde</span> 90–110%, <span class="pcl y">amarelo</span> 75–90 ou 110–125%, <span class="pcl r">vermelho</span> fora disso.</p>' +
      ['prot', 'carb', 'fat', 'kcal'].map(k => { const tg = B.tg[k] * n, pc = tg > 0 ? tot[k] / tg * 100 : 0, bd = band(k, pc);
        return '<div class="pcr" title="' + NNAME[k] + ': ' + g0(pc) + '% da meta, ' + BL[bd] + '"><span class="pcn">' + NNAME[k] + '</span><div class="pct"><i class="pcb b' + bd + '" style="width:' + Math.min(100, pc / MAX * 100).toFixed(1) + '%"></i><i class="pc100" style="left:' + (100 / MAX * 100).toFixed(1) + '%"></i></div><span class="pcv"><b>' + g0(pc) + '%</b> ' + g0(tot[k]) + (k === 'kcal' ? ' de ' : ' g de ') + g0(tg) + (k === 'kcal' ? ' kcal' : ' g') + '</span></div>'; }).join('') + '</section>';
  }
  screenProjecao = function () {
    const P = PD(), plan = curPlan(), G = famGoal(), B = basis(G), st = projStart();
    const ws = weekStart(st), last = addDays(st, plan.length - 1), wl = ws === weekStart(todayIso()) ? 'Esta semana' : ws === addDays(weekStart(todayIso()), 7) ? 'Próxima semana' : ws === addDays(weekStart(todayIso()), -7) ? 'Semana passada' : 'Semana de ' + dmy(ws).slice(0, 5);
    let h = '<div class="pwk"><button type="button" class="cnav" data-a="pwmove" data-v="-1" aria-label="Dias anteriores">' + ic('left') + '</button><div class="pwkt"><b>' + wl + ' · ' + dmy(ws).slice(0, 5) + ' a ' + dmy(addDays(ws, 6)).slice(0, 5) + '</b>' +
      (plan.length < 7 || st !== ws ? '<small>Na tela: ' + (plan.length === 1 ? dlong(st) : dlong(st) + ' a ' + dlong(last)) + '</small>' : '') + '</div><button type="button" class="cnav" data-a="pwmove" data-v="1" aria-label="Próximos dias">' + ic('right') + '</button></div>' +
      '<div class="pwkb"><button type="button" class="btn sm" data-a="pwtoday">Hoje</button><span class="pwkl">Dias na tela</span><div class="seg mini">' + [1, 2, 3, 4, 5, 7].map(n => '<button type="button" data-a="pwvis" data-v="' + n + '" aria-pressed="' + (plan.length === n) + '">' + n + '</button>').join('') + '</div><button type="button" class="btn sm" data-a="pstart">' + ic('cal', 'sm') + ' Ir para…</button></div>' +
      '<div class="btnrow"><button type="button" class="btn" data-a="pregen">' + ic('swap', 'sm') + ' Gerar de novo</button><button type="button" class="btn pri" data-a="paccall">' + ic('save', 'sm') + ' Salvar todos</button></div>' +
      '<div class="btnrow"><button type="button" class="btn sm" data-a="pmedit">' + ic('edit', 'sm') + ' Editar refeições</button>' + (B ? '<button type="button" class="btn sm ptgb" data-a="ptgt" title="Meta: ' + esc(B.label) + '">Meta <b>' + g0(B.tg.kcal) + ' kcal</b> ' + ic('down', 'sm') + '</button>' : '') + '</div>' +
      '<p class="hint">' + slotTag('P') + ' proteína ' + slotTag('C') + ' carboidrato ' + slotTag('G') + ' gordura. Toque na letra para escolher à mão, em ' + ic('plus', 'sm') + ' para pôr mais um item (ele soma, não divide), em ' + ic('swap', 'sm') + ' para sortear outro, e nos gramas para mudar a quantidade. Os números são de uma pessoa: ' + (B ? esc(B.label) : '—') + '. "Meta" = % das calorias do dia. Em "Até aqui", a cor diz se o acumulado está perto do previsto até aquela refeição (verde), um pouco fora (amarelo) ou longe (vermelho).</p>';
    if (!B) h += '<p class="hint">Cadastre as pessoas e as metas em Metas (alvo no topo) para ver as quantidades e as macros.</p>';
    const n = plan.length, U2 = []; plan.forEach(pd => { let at = 0; pd.meals.forEach(m => { const k = U2.indexOf(m.k); if (k < 0) U2.splice(at++, 0, m.k); else at = k + 1; }); });
    const M = Math.max(1, U2.length);
    h += '<div class="pgrid" lang="pt-BR" style="--rows:' + (M + 3) + ';--n:' + n + '">' + plan.map((pd, i) => {
      const vis = P.vis[pd.date] || 0, acc = { kcal: 0, prot: 0, carb: 0, fat: 0 }, dt = B ? dayTotal(pd, G) : null;
      return '<div class="pc pc-h"><div class="pdh"><b>Dia ' + (i + 1) + '</b><span>' + dlong(pd.date) + '</span><button type="button" class="iconb sm" data-a="pmedit" data-d="' + pd.date + '" aria-label="Editar refeições deste dia" title="Editar refeições deste dia">' + ic('edit', 'sm') + '</button></div>' +
        '<button type="button" class="chip pvis' + (vis ? ' on' : '') + '" data-a="pvis" data-d="' + pd.date + '">' + esc(visLabel(pd.date)) + '</button></div>' +
        '<div class="pc pday">' + (B ? NHEAD + nrow(dt, B, 'nday', '') : '') + '</div>' +
        U2.map(k => { const j = pd.meals.findIndex(m => m.k === k); return j < 0 ? '<div class="pc pempty2"></div>' : '<div class="pc">' + mealHTML(i, j, pd.meals[j], pd, G, B, acc) + '</div>'; }).join('') +
        '<div class="pc pc-f"><div class="pdf"><button type="button" class="btn sm' + (pd.saved ? '' : ' pri') + '" data-a="pacc2" data-i="' + i + '">' + (pd.saved ? ic('check', 'sm') + ' Salvo' : 'Salvar dia') + '</button>' +
        '<button type="button" class="btn sm" data-a="paccept" data-i="' + i + '">Outra data…</button></div></div>';
    }).join('') + '</div>';
    if (B) h += projChart(plan, G, B);
    return h;
  };
  ACT.pgram = function (b) { setOv({ k: 'pgram', i: +b.dataset.i, j: +b.dataset.j, n: +b.dataset.n }); };
  ACT.pgok = function () { const o = U.ov, plan = curPlan(), x = plan[o.i].meals[o.j].items[o.n], G = famGoal(), B = basis(G), v = parseFloat(String(($('#pgin') || {}).value || '').replace(',', '.'));
    if (!x || !B) return; if (v > 0) x.g = v / B.f; else delete x.g; touch(o.i); save(); U.ov = null; rerender(); };
  ACT.pgauto = function () { const o = U.ov, x = curPlan()[o.i].meals[o.j].items[o.n]; if (x) delete x.g; touch(o.i); save(); U.ov = null; rerender(); };
  ACT.ptgt = function () { setOv({ k: 'ptgt' }); };
  ACT.ptset = function (b) { const c = PD().cfg; c.tgt = b.dataset.v === 'fam' ? { mode: 'fam' } : { mode: 'p', id: b.dataset.v }; save(); U.ov = null; rerender(); };
  ACT.ptmac = function () {
    const rd = k => parseFloat(String(($('#ptm-' + k) || {}).value || '').replace(/\./g, '').replace(',', '.'));
    const o = { mode: 'm', kcal: Math.round(rd('kcal')), prot: Math.round(rd('prot')) || 0, carb: Math.round(rd('carb')) || 0, fat: Math.round(rd('fat')) || 0 };
    if (!(o.kcal > 300)) { toast('Digite as calorias do dia (ex.: 2200).'); return; }
    if (!(o.prot > 0 || o.carb > 0 || o.fat > 0)) { toast('Digite pelo menos uma das macros (proteína, carboidrato ou gordura).'); return; }
    const e = o.prot * 4 + o.carb * 4 + o.fat * 9; PD().cfg.tgt = o; save(); U.ov = null; rerender();
    toast('Meta da Projeção: ' + o.kcal + ' kcal · P ' + o.prot + ' · C ' + o.carb + ' · G ' + o.fat + ' g' + (e > o.kcal * 1.05 ? ' (as macros somam ' + Math.round(e) + ' kcal; o app encolhe carboidrato e gordura)' : '') + '. Toque em Gerar para refazer os dias.');
  };
  ACT.ptnum = function () { const v = parseFloat(String(($('#ptin') || {}).value || '').replace(/\./g, '').replace(',', '.')); if (!(v > 300)) { toast('Digite as calorias do dia (ex.: 2200).'); return; } PD().cfg.tgt = { mode: 'n', kcal: Math.round(v) }; save(); U.ov = null; rerender(); };
  ACT.pstart = function () { const f = fromIso(projStart()); U.cm = { y: f.getFullYear(), m: f.getMonth() }; setOv({ k: 'pstart' }); };
  ACT.pstd = function (b) { const d = b.dataset.d; U.proj.from = (U.proj.days || 3) >= 7 ? weekStart(d) : d; U.ov = null; rerender(); };
  ACT.pmedit = function (b) { const d = (b && b.dataset.d) || projStart(); setOv({ k: 'medit', d, list: dayMeals(d).map(m => ({ id: m.id, n: m.n })), scope: b && b.dataset.d ? 'dia' : '7' }); };
  window.PROJ_GO = function (start, days) { projStart(); if (days) U.proj.days = Math.max(1, Math.min(14, days)); U.proj.from = start ? ((U.proj.days || 3) >= 7 ? weekStart(start) : start) : null; };
  ACT.pwmove = function (b) { const n = U.proj.days || 3, st = projStart(); U.proj.from = n >= 7 ? addDays(weekStart(st), 7 * +b.dataset.v) : addDays(st, n * +b.dataset.v); rerender(); };
  ACT.pwtoday = function () { U.proj.from = (U.proj.days || 3) >= 7 ? weekStart(todayIso()) : todayIso(); rerender(); };
  ACT.pwvis = function (b) { const n = +b.dataset.v, st = projStart(); U.proj.days = n; try { localStorage.setItem('rcp.pvis', String(n)); } catch (e) {} U.proj.from = n >= 7 ? weekStart(st) : (st < todayIso() && weekStart(st) === weekStart(todayIso()) ? todayIso() : st); rerender(); };
  ACT.pnmode = function (b) { PD().cfg.nmode = b.dataset.v; save(); rerender(); };
  let entriesOfDay = function (pd) {
    const out = [], P0 = PD(), qd = P0.qty || {};
    pd.meals.forEach(m => m.items.forEach(x => {
      const it = x.key && byKey(x.key); if (!it) return;
      const e = it.simple ? { k: m.k, id: '_s', s: it.simple.id, nm: it.simple.label } : { k: m.k, id: it.id };
      if (!it.simple && it.v) { const r = R(it.id), v = r.variants.find(z => z.id === it.v); e.v = it.v; e.vl = v ? v.label : it.v; e.vt = (r.family || r.title) + (v ? ' · ' + v.label : ''); }
      if (!it.simple && qd[it.key] && qd[it.key].a > 0) e.a = qd[it.key].a;
      e.pj = 1; e.iid = newIid(); if (x.who && x.who.length && x.who.length < (D.people || []).length) e.who = x.who.slice(); out.push(e);
    }));
    return out;
  };
  function saveDay(i, date) {
    const pd = curPlan()[i], es = entriesOfDay(pd);
    const P = PD();
    if (date !== pd.date && P.vis[pd.date] && !P.vis[date]) { P.vis[date] = P.vis[pd.date]; if (P.visM && P.visM[pd.date]) P.visM[date] = P.visM[pd.date].slice(); }
    D.cal[date] = (D.cal[date] || []).concat(es); pd.saved = date; try { window.V45_AFTERSAVE && V45_AFTERSAVE([date]); } catch (e) {} save();
    return es.length;
  }
  function touch(i) { const pd = curPlan()[i]; if (pd) pd.saved = null; }

  /* ---- ações da Projeção ---- */
  Object.assign(ACT, {
    pregen() { genAll(); rerender(); toast('Dias de hoje em diante gerados de novo; os passados ficaram.'); },
    pmeals(b) { const c = PD().cfg, v = Number(b.dataset.v), k = c.meals.indexOf(v); if (k >= 0) { if (c.meals.length > 1) c.meals.splice(k, 1); } else c.meals.push(v); save(); rerender(); },
    pveg() { const P = PD(); P.cfg.veg = !P.cfg.veg; save(); const plan = curPlan(); plan.forEach((pd, i) => pd.meals.forEach(m => { const ctx = ctxFor(plan, i); if (!P.cfg.veg) m.items = m.items.filter(x => x.slot !== 'V' || x.a); fillMeal(m, miOf(m.k), pd.date, ctx); })); save(); rerender(); },
    pmout(b) {
      const i = +b.dataset.i, j = +b.dataset.j, plan = curPlan(), pd = plan[i], m = pd && pd.meals[j]; if (!m) return;
      if (!m.out) { m.outItems = m.items; m.items = []; m.out = 1; toast(mLabel(m.k) + ' de ' + dlong(pd.date) + ': vamos comer fora.'); }
      else { delete m.out; m.items = (m.outItems || []).filter(x => x.key || x.none); delete m.outItems; if (!m.items.length) { const ctx = ctxFor(plan, i); pd.meals[j] = genMeal(miOf(m.k), pd.date, ctx, m.k); } toast(mLabel(m.k) + ': de volta em casa.'); }
      touch(i); save(); rerender();
    },
    pmregen(b) { const i = +b.dataset.i, j = +b.dataset.j, plan = curPlan(), pd = plan[i], m = pd.meals[j]; m.items = []; const ctx = ctxFor(plan, i); pd.meals[j] = genMeal(miOf(m.k), pd.date, ctx, m.k); touch(i); save(); rerender(); },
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
      setOv({ k: 'ppick', i, j, n, f: [], q: '' }); },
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
      const kd = o.kd == null ? '' : o.kd; if (kd && (kd === 'a') !== alimIt(it)) return null; /*a38k*/
      return { it, mt, ro, w: weight(it, mt, mi, pd.date, ctx) };
    }).filter(Boolean).sort((a, b) => (b.w > 0) - (a.w > 0) || b.w - a.w || a.it.label.localeCompare(b.it.label, 'pt-BR'));
    if (!list.length) return '<p class="empty">Nada encontrado' + (q ? ' para “' + esc(o.q) + '”' : '') + '.</p>' + (window.V46 ? V46.cadHTML(o.q) : '');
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
        '<div class="chips ppkind">' + [['r', 'Receita'], ['a', 'Alimento'], ['', 'Tudo']].map(z => '<button type="button" class="chip' + ((o.kd == null ? '' : o.kd) === z[0] ? ' on' : '') + '" data-a="ppk" data-v="' + z[0] + '">' + z[1] + '</button>').join('') + '</div>' /*a38c*/ +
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
      applyEntryOpts(st, e.o);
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
  /* v41: preços guardados em RM; a moeda escolhida converte pela cotação do dia (frankfurter.app, BCE; reserva open.er-api.com) */
  const CUR = { 'RM': 'MYR', 'R$': 'BRL', '₹': 'INR', 'US$': 'USD' };
  function fx() { const P = PD(); return P.fx || null; }
  function fxLoad(force) {
    const P = PD(), f = P.fx; if (!force && f && f.d === todayIso()) return;
    const done = r => { if (!r) return; P.fx = { d: todayIso(), r, at: Date.now() }; save(); if (NAV.page === 'compras' || NAV.tab === 'inicio') rerender(); };
    fetch('https://api.frankfurter.app/latest?from=MYR&to=BRL,INR,USD').then(x => x.json()).then(j => done(j && j.rates ? Object.assign({ MYR: 1 }, j.rates) : null))
      .catch(() => fetch('https://open.er-api.com/v6/latest/MYR').then(x => x.json()).then(j => done(j && j.rates ? { MYR: 1, BRL: j.rates.BRL, INR: j.rates.INR, USD: j.rates.USD } : null)).catch(() => {}));
  }
  function rateTo(c) { const f = fx(), k = CUR[c] || 'MYR'; if (k === 'MYR') return 1; return f && f.r && f.r[k] ? f.r[k] : null; }
  const money = v => { const c = PD().cfg.cur || 'RM', r = rateTo(c); return r ? c + ' ' + nf2.format(v * r) : 'RM ' + nf2.format(v); }; window.PLAN_MONEY = money;
  const toRM = (v, c) => { const k = CUR[c] || c; if (!k || k === 'MYR') return v; const f = fx(); return f && f.r && f.r[k] ? v / f.r[k] : null; };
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

  /* v4.7.1: o que vale para a compra num dia: a Projeção do dia (se foi mexida depois de salva, ou nunca salva)
     mais o que foi salvo à mão no calendário; dia salvo e não mexido = o calendário. */
  function dayEnts(d) {
    const pd = window.PROJ_DAY ? PROJ_DAY(d) : null, cal = calOf(d);
    if (!pd || pd.saved || d < todayIso() && cal.length) return cal;
    const pj = entriesOfDay(pd);
    return pj.length ? pj.concat(cal.filter(e => !e.pj)) : cal;
  }
  window.SHOP_DAY = dayEnts;
  /* v4.8: itens já fechados numa compra desta semana saem da lista */
  function closedK() { const W = window.V45S && V45S.range(), c = D.shop && D.shop.closedK; return (W && c && c[W.ws]) || {}; }
  const allBtn = ks => ks.length ? '<button type="button" class="chip shall' + (ks.every(k => D.shop.done[k]) ? ' on' : '') + '" data-a="shall" data-ks="' + esc(JSON.stringify(ks)) + '">' + ic('check', 'sm') + ' Marcar todos</button>' : '';
  ACT.shall = function (b) { let ks = []; try { ks = JSON.parse(b.dataset.ks); } catch (e) {} const on = !ks.every(k => D.shop.done[k]); ks.forEach(k => { if (on) D.shop.done[k] = 1; else delete D.shop.done[k]; }); save(); rerender(); };
  function gather(from, days) {
    const base = famBase(), agg = {}, loose = [], simple = {}, per = [], BAD = []; /* 4.9.2: um item com problema não derruba a lista */
    for (let i = 0; i < days; i++) {
      const d = addDays(from, i);
      let ents = []; try { ents = dayEnts(d) || []; } catch (er) { BAD.push({ d, n: 'dia ' + d, m: String(er && er.message || er) }); ents = calOf(d); }
      ents.forEach(e => { try { gatherOne(e, d); } catch (er) { BAD.push({ d, n: (e && (e.vt || e.nm || e.id)) || '?', m: String(er && er.message || er) }); } });
    }
    return { agg, loose, simple, per, bad: BAD };
    function gatherOne(e, d) {
        if (!e || e.sob || e.sb49) return; /* 4.9.1: sobra já está pronta, não se compra de novo */
        if (e.id === '_s') { const k = e.nm || e.s; simple[k] = (simple[k] || 0) + 1; return; }
        const r = R(e.id); if (!r) return;
        const vis = visOf(e, d), f = (base + vis) / base * (e.who && !e.o ? whoFrac(e.who).f : 1), rows = rowsFor(e), nm = entryName(e, r);
        per.push({ d, e, r, nm, f, rows });
        rows.forEach(x => {
          let disp = canonDisp(x); if (isWater(disp)) return; const x0 = x;
          /* v4.6.1: claras viram ovos na compra (1 clara = 1 ovo; a gema fica para outra receita) */
          if (/^claras?\b/.test(disp)) { const mc = String(x.q).replace(/<[^>]*>/g, '').match(/([\d.,]+)\s*(g|claras?)?/i); if (mc) { let v = parseFloat(mc[1].replace(/\./g, '').replace(',', '.')); if (/^g$/i.test(mc[2] || '')) v = v / 33; x = { n: 'Ovos', l: 'Ovos', q: Math.round(v) + ' un' }; disp = canonDisp(x); } }
          const p = parseQ(x.q);
          if (!p) { loose.push({ n: cap(disp), q: x.q, from: nm, f }); return; }
          const dk = keyOf(disp), dn = DENS[norm(disp)];
          if (p.u === 'g' && dn) { p.v /= dn; p.u = 'ml'; }
          if (dk === 'ovo' && p.u === 'g') { p.v /= 50; p.u = 'un'; }
          const k = dk + '|' + p.u; x0.ak = k;
          if (!agg[k]) agg[k] = { k, key: keyOf(disp), n: cap(disp), u: p.u, v: 0, from: [] };
          agg[k].v += p.v * f; const fl = r.family || r.title; if (agg[k].from.indexOf(fl) < 0) agg[k].from.push(fl);
        });
    }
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
    const ci = col(['item']), cl = col(['local', 'loja', 'mercado', 'restaurante']), cu = hd.findIndex(h => h.indexOf('unidade') === 0 && h.indexOf('loja') < 0), cf = col(['filial', 'unidade_loja', 'unidadeloja', 'loja_unidade']), cp = col(['preco', 'valor']), cd = col(['data']), cm = col(['moeda']);
    let ce = col(['embalagem', 'tamanho']), cq = col(['quantidade_comprada', 'qtd_comprada', 'compradas', 'pacotes']);
    if (ce < 0) ce = col(['qtd', 'quantidade']); else if (cq < 0) cq = col(['quantidade', 'qtd']);
    const hcur = /rm$/.test(hd[cp] || '') ? 'RM' : /brl|reais|r\$$/.test(hd[cp] || '') ? 'R$' : /inr|rupia|rs$/.test(hd[cp] || '') ? '₹' : /usd|dolar/.test(hd[cp] || '') ? 'US$' : '';
    if (ci < 0 || cp < 0) return [];
    const num = s => { s = String(s || '').trim().replace(/[^\d.,-]/g, ''); if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); return parseFloat(s); };
    return rows.slice(1).map(r => {
      let emb = ce >= 0 ? String(r[ce] || '').trim() : '1', u = cu >= 0 ? norm(r[cu] || '').trim() : '';
      let p = parseQ(emb.replace('.', ',') + (u ? ' ' + u : ''));
      if (!p) { const m = emb.match(/^([\d.,]+)\s*(kg|g|ml|l|un\w*)?$/i); p = m ? parseQ(m[1] + ' ' + (m[2] || u || 'un')) : null; }
      if (!p && u) p = parseQ('1 ' + u);
      const it = String(r[ci] || '').trim(), raw = num(r[cp]);
      if (!it || !p || !(raw > 0) || !(p.v > 0)) return null;
      let cur = cm >= 0 ? String(r[cm] || '').trim().toUpperCase() : hcur; cur = { MYR: 'RM', BRL: 'R$', INR: '₹', USD: 'US$', RS: '₹', 'R$': 'R$', RM: 'RM' }[cur] || cur || 'RM';
      const rm = toRM(raw, cur), q = cq >= 0 ? num(r[cq]) : 1;
      const loja = cl >= 0 ? String(r[cl] || '').trim() || '—' : '—', fil = cf >= 0 ? String(r[cf] || '').trim() : '';
      return { item: it, key: keyOf(it), loja, filial: fil, local: fil && norm(loja).indexOf(norm(fil)) < 0 ? loja + ' ' + fil : loja, v: p.v, u: p.u, preco: rm == null ? raw : rm, cur, raw, q: q > 0 ? q : 1, data: cd >= 0 ? isoD(String(r[cd] || '').trim()) : '', src };
    }).filter(Boolean);
  }
  function isoD(t) { const m = t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/); if (m) return (m[3].length === 2 ? '20' + m[3] : m[3]) + '-' + String(m[2]).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0'); return t; }
  function prices() {
    const up = PD().prices, list = parsePrices(REMOTE || '', 'site').concat(up ? parsePrices(up.txt, 'app') : []).concat(...(PD().pricesR || []).map(f => parsePrices(f.txt, 'app')));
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
  const haveManual = a => { const H = PD().have || {}; if (H[a.k]) return H[a.k]; const l = haveLegacy(a); if (!l.length) return null; const b = l.sort((x, y) => y.v - x.v)[0]; return { v: b.v, at: (H[b.hk] || {}).at || '' }; };
  /* v41: Despensa. Estoque estimado = o que você disse que tem (com a data) + compras do arquivo depois disso − o que as receitas do
     calendário gastaram nos dias que já passaram. Sem "tenho" digitado, conta só as compras dos últimos 45 dias. */
  const kMatch = (x, a) => x === a || a.indexOf(x + ' ') === 0 || x.indexOf(a + ' ') === 0;
  let USE = {};
  function usedFrom(start) {
    const t = todayIso(); if (!start || start >= t) return {};
    const ck = start + '|' + t + '|' + Object.keys(D.cal).length; if (USE[ck]) return USE[ck];
    const n = Math.min(120, dayDiff(start, t)); const G2 = gather(start, n).agg; USE = {}; USE[ck] = G2; return G2;
  }
  function buysFor(a) { return (PD().buys || []).filter(b => kMatch(b.key, a.key) && (b.u === a.u || (b.u !== 'un' && a.u !== 'un'))).map(b => Object.assign({ q2: conv(b.v * (b.q || 1), b.u, a.u, densOf(a)) }, b)); }
  function stockOf(a) {
    const an = haveManual(a), t = todayIso(), lim = addDays(t, -45);
    const bl = buysFor(a).filter(b => an ? (b.d > (an.at || '') || (an.ts && b.at > an.ts)) : b.d >= lim);
    if (!an && !bl.length) return { v: 0, est: false };
    const start = an ? addDays(an.at || t, 1) : bl.map(b => b.d).sort()[0];
    const u = usedFrom(start)[a.k], used = u ? u.v : 0;
    const v = Math.max(0, (an ? an.v : 0) + bl.reduce((s2, b) => s2 + b.q2, 0) - used);
    return { v, est: bl.length > 0 || used > 0, an, bl, used };
  }
  const haveOf = a => stockOf(a).v;

  /* v4.8.2: ordem da lista (corredor, A–Z, mais importante) com títulos; noHead = só ordena */
  const SHG = (l, nf, ff, fn, noHead) => window.SHGRP ? SHGRP(l, nf, ff, fn, noHead) : l.map(fn).join('');
  function shopData(days, start) {
    const t = start || todayIso(), G = gather(t, days), all = gather(t, 60), P = prices();
    const items = Object.keys(G.agg).map(k => {
      const a = G.agg[k], fut = all.agg[k] ? all.agg[k].v : a.v, stk = stockOf(a), have = stk.v, falta = Math.max(0, a.v - have), faltaAll = Math.max(0, fut - have);
      const of = offersFor(a, P), b1 = bestBuy(falta, of, a), b2 = faltaAll > falta + 1e-6 ? bestBuy(faltaAll, of, a) : null;
      return Object.assign({}, a, { have, est: stk.est && !(stk.an && !stk.bl.length && !stk.used), falta, fut, faltaAll, of, b1, b2: b2 && (!b1 || b2.o !== b1.o || b2.n !== b1.n) ? b2 : null });
    }).sort((x, y) => x.n.localeCompare(y.n, 'pt-BR'));
    let lastDay = ''; Object.keys(D.cal).forEach(d => { if (d >= t && d <= addDays(t, 59) && D.cal[d].length && d > lastDay) lastDay = d; });
    window.__shopBad = G.bad || []; return { n: G.per.length + Object.keys(G.simple).length, items, loose: G.loose, simple: G.simple, per: G.per, P, lastDay, bad: G.bad || [] };
  }
  function SD45() { const W = window.V45S ? V45S.range() : null; return W ? shopData(W.days, W.start) : shopData(PD().cfg.shop || 7); }
  window.SD45 = SD45;
  pageCompras = function () {
    const P = PD(), WK = window.V45S ? V45S.range() : null, days = WK ? WK.days : (P.cfg.shop || 7), view = P.cfg.shopView === 'rec' || P.cfg.shopView === 'loja' ? P.cfg.shopView : 'item', S2 = shopData(days, WK && WK.start);
    const chk = (k, body) => '<label class="chk"><input type="checkbox" data-i="sdone" data-k="' + esc(k) + '"' + (D.shop.done[k] ? ' checked' : '') + '><span>' + body + '</span></label>';
    const segb = (v, l) => '<button type="button" data-a="shview" data-v="' + v + '" aria-pressed="' + (view === v) + '">' + l + '</button>';
    fxLoad();
    const pv = U.shopMode === 'pantry';
    let h = '<div class="seg full shmode" style="margin-bottom:10px"><button type="button" data-a="shmode" data-v="pantry" aria-pressed="' + pv + '">' + ic('home', 'sm') + ' Despensa</button><button type="button" data-a="shmode" data-v="list" aria-pressed="' + !pv + '">' + ic('cart', 'sm') + ' Lista de compras</button></div>';
    if (pv) return h + pantryHTML();
    h += '<div class="seg full" style="margin-bottom:10px">' + segb('rec', 'Por receita') + segb('item', 'Por item') + segb('loja', 'Por loja') + '</div>' + (window.SHCAT ? SHCAT.sortSeg() : '') +
      '<div class="chips">' + [3, 7, 14, 30].map(n => '<button type="button" class="chip' + (days === n ? ' on' : '') + '" data-a="shdays" data-v="' + n + '">' + n + ' dias</button>').join('') + '</div>' +
      '<p class="hint">Receitas da Projeção (e as salvas no Calendário) de ' + (WK ? dlong(WK.start) : 'hoje') + ' até ' + dlong(addDays(WK ? WK.start : todayIso(), days - 1)) + ', com a variação e as quantidades salvas. Visitas aumentam na proporção da família (' + famBase() + ').</p>';
    if (!S2.n) h += '<p class="empty">Nenhuma refeição salva nestes dias. Salve uma receita num dia, ou use Calendário › Projeção › Salvar dia.</p>';
    else if (view === 'item') {
      const CK = closedK();
      h += '<div class="card"><div class="shh"><span>Item</span><span>Precisa · tenho</span></div>' + (SHG(S2.items.filter(a => !CK[a.k]), a => a.n, a => a.from, a => {
        const done = D.shop.done['a|' + a.k], ok = a.falta <= 1e-6;
        let sug = '';
        if (ok) sug = '<span class="shok">' + ic('check', 'sm') + ' Tem em casa</span>';
        else {
          sug = '<span>Falta <b>' + esc(qfmt(a.falta, a.u)) + '</b></span>';
          if (a.b1) sug += '<span>Compre ' + a.b1.n + ' × ' + esc(qfmt(a.b1.o.v, a.b1.o.u)) + ' · ' + esc(a.b1.o.local) + ' · ' + money(a.b1.cost) + '</span>';
          if (a.b1) { const alt = Array.from(new Set(a.of.map(o => o.local))).filter(l => l !== a.b1.o.local).map(l => ({ l, b: bestBuy(a.falta, a.of.filter(o => o.local === l), a) })).filter(z => z.b).sort((x, y) => x.b.cost - y.b.cost).slice(0, 2);
            if (alt.length) sug += '<span class="shalt">Mais barato em ' + esc(a.b1.o.local) + '. ' + alt.map(z => esc(z.l) + ': ' + money(z.b.cost)).join(' · ') + '</span>'; }
        }
        if (a.b2) sug += '<span>Esta e as próximas planejadas (' + esc(qfmt(a.faltaAll, a.u)) + ' até ' + dmy(S2.lastDay) + '): ' + a.b2.n + ' × ' + esc(qfmt(a.b2.o.v, a.b2.o.u)) + ' · ' + esc(a.b2.o.local) + ' · ' + money(a.b2.cost) + '</span>';
        return '<div class="shr' + (done ? ' done' : '') + '"><div class="shl">' + chk('a|' + a.k, '<b>' + esc(a.n) + '</b><small class="rs" style="display:block">' + esc(a.from.join(', ')) + '</small>') + '<div class="shs">' + sug + '</div></div>' +
          '<div class="shq"><b>' + esc(qfmt(a.v, a.u)) + '</b><button type="button" class="chip shave' + (a.have ? ' on' : '') + '" data-a="shave" data-k="' + esc(a.k) + '"' + (a.est ? ' title="Estimado pela Despensa: compras menos o que as receitas gastaram"' : '') + '>' + (a.have ? 'Tenho ' + esc(qfmt(a.have, a.u)) + (a.est ? ' ~' : '') : 'Tenho…') + '</button></div></div>';
      }) || '<p class="empty">—</p>') + '</div>';
      if (S2.loose.length) h += '<div class="card"><h3>Outras medidas</h3>' + S2.loose.map(x => chk('l|' + x.from + '|' + x.n, esc(x.n) + ' <b>' + esc(x.q) + (x.f !== 1 ? ' × ' + nf1.format(x.f) : '') + '</b><small class="rs" style="display:block">' + esc(x.from) + '</small>')).join('') + '</div>';
    } else if (view === 'loja') {
      const g = {}, none = [];
      const CK = closedK();
      S2.items.forEach(a => { if (a.falta <= 1e-6 || CK[a.k]) return; if (a.b1) (g[a.b1.o.local] = g[a.b1.o.local] || []).push(a); else none.push(a); });
      const lojas = Object.keys(g).sort((x, y) => x.localeCompare(y, 'pt-BR'));
      let tot = 0;
      h += lojas.map(l => { const s = g[l].reduce((t2, a) => t2 + a.b1.cost, 0); tot += s;
        return '<div class="card"><div class="shh"><b>' + esc(l) + '</b><span class="shhr">' + allBtn(g[l].map(a => 'a|' + a.k)) + '<b>' + money(s) + '</b></span></div>' + SHG(g[l], a => a.n, a => a.from, a => chk('a|' + a.k, esc(a.n) + ' · ' + a.b1.n + ' × ' + esc(qfmt(a.b1.o.v, a.b1.o.u)) + ' <b>' + money(a.b1.cost) + '</b>')) + '</div>'; }).join('');
      let sel = 0; lojas.forEach(l => g[l].forEach(a => { if (D.shop.done['a|' + a.k]) sel += a.b1.cost; }));
      const cur = PD().cfg.cur || 'RM', rt = rateTo(cur), F = fx();
      if (lojas.length) h += '<div class="card shtot"><div class="shh"><b>Total estimado</b><b>' + money(tot) + '</b></div><div class="shh"><span>Total selecionado</span><b>' + money(sel) + '</b></div><div class="shh"><span>Faltante (não marcado)</span><b>' + money(tot - sel) + '</b></div>' +
        (cur !== 'RM' ? '<p class="hint">' + (rt ? 'Convertido pela cotação de ' + (F && F.d ? dmy(F.d) : 'hoje') + ': 1 RM = ' + cur + ' ' + nf2.format(rt) + '.' : 'Sem cotação agora (sem internet?): valores em RM.') + '</p>' : '') +
        '<p class="hint">Marque os itens que vai comprar: o selecionado soma os marcados e o faltante, o resto. Cada item vai para a loja onde a embalagem que cobre o que falta sai mais barata.</p></div>';
      if (none.length) h += '<div class="card"><div class="shrh"><h3>Sem preço</h3>' + allBtn(none.map(a => 'a|' + a.k)) + '</div>' + SHG(none, a => a.n, a => a.from, a => chk('a|' + a.k, esc(a.n) + ' <b>' + esc(qfmt(a.falta, a.u)) + '</b>')) + '</div>';
      if (!lojas.length && !none.length) h += '<p class="empty">Tudo que estas receitas pedem já está em casa.</p>';
    } else {
      const CK = closedK(), rk = (p, x) => (x.ak ? 'a|' + x.ak : 'r|' + p.d + '|' + p.r.id + '|' + x.n);
      h += S2.per.map(p => { const xs = p.rows.filter(x => !isWater(canonDisp(x)) && !(x.ak && CK[x.ak])); if (!xs.length) return '';
        return '<div class="card"><div class="shrh"><h3>' + esc(p.nm) + ' <small>' + dlong(p.d) + ' · ' + esc(p.e.k) + (p.f !== 1 ? ' · × ' + nf1.format(p.f) + ' (visitas)' : '') + '</small></h3>' + allBtn(xs.map(x => rk(p, x))) + '</div>' +
        SHG(xs, x => x.n, null, x => { const q = parseQ(x.q); return chk(rk(p, x), esc(x.n) + ' <b>' + esc(q ? qfmt(q.v * p.f, q.u) : x.q) + '</b>'); }, 1) + '</div>'; }).join('');
    }
    const sk = Object.keys(S2.simple);
    if (sk.length) h += '<div class="card"><h3>Itens simples</h3>' + sk.map(k => chk('s|' + k, esc(k) + ' <small>' + S2.simple[k] + (S2.simple[k] === 1 ? ' refeição' : ' refeições') + '</small>')).join('') + '</div>';
    const extra = D.shop.extra.map((x, i) => '<div class="sub3">' + chk('x|' + x, esc(x)) + '<button type="button" class="iconb" data-a="sxdel" data-i="' + i + '" aria-label="Remover">' + ic('x') + '</button></div>').join('');
    h += '<div class="card"><h3>Outros itens</h3>' + extra + '<div class="addrow"><input id="sx" class="inp" type="text" placeholder="Item"><button type="button" class="btn" data-a="sxadd">Adicionar</button></div></div>' +
      '<div class="btnrow"><button type="button" class="btn" data-a="shcopy">Copiar lista</button><button type="button" class="btn" data-a="shclear">Desmarcar tudo</button></div>';
    /* preços */
    const pr = S2.P, locs = Array.from(new Set(pr.map(x => x.local))), up = P.prices, rem = parsePrices(REMOTE || '', 'site').length;
    h += '<div class="card"><h3>Preços</h3><p class="hint">Arquivo <b>precos.csv</b> na pasta do app no GitHub (colunas item, local, filial, embalagem, unidade, preco_rm, data; filial é a unidade da loja, ex.: NSK Kepong), ou envie um arquivo aqui. O enviado vale por cima do do GitHub (e vai para a família pelo Espelho).</p>' +
      '<p>' + (pr.length ? pr.length + ' preços em ' + locs.length + (locs.length === 1 ? ' local' : ' locais') + ': ' + esc(locs.join(', ')) : 'Nenhum preço carregado.') + '</p>' +
      '<p class="hint">GitHub: ' + (REMOTE === null ? 'carregando…' : rem ? rem + ' linhas' : 'sem precos.csv') + ' · Enviado no app: ' + (up ? parsePrices(up.txt, 'app').length + ' linhas (' + esc(up.name || '') + ', ' + dmy(up.at) + ')' : 'nenhum') + '</p>' +
      '<div class="btnrow"><label class="btn">' + ic('up', 'sm') + ' Enviar precos.csv<input type="file" accept=".csv,text/csv,text/plain" data-i="shprices" hidden></label>' + (up ? '<button type="button" class="btn" data-a="shpdel">Usar só o do GitHub</button>' : '') + '</div>' +
      '<div class="prow"><span>Moeda</span><div class="seg mini">' + ['RM', 'R$', '₹', 'US$'].map(c => '<button type="button" data-a="shcur" data-v="' + c + '" aria-pressed="' + ((P.cfg.cur || 'RM') === c) + '">' + c + '</button>').join('') + '</div></div></div>';
    return h;
  };
  function findA(k) {
    let a = SD45().items.find(x => x.k === k) || shopData(30).items.find(x => x.k === k); if (a) return a;
    const i = k.lastIndexOf('|'), key = k.slice(0, i), u = k.slice(i + 1), b = (PD().buys || []).find(x => x.key === key);
    a = { k, key, u, n: cap(b ? b.n : key), v: 0, fut: 0, from: [] }; a.have = stockOf(a).v; return a;
  }
  function pantryList() {
    let S30; try { S30 = shopData(30); } catch (e) { window.__pantryErr = String(e && e.stack || e); S30 = { items: [] }; } /* 4.9.2: a Despensa abre mesmo se a lista falhar */
    const seen = [], out = [], H = PD().have || {};
    S30.items.forEach(a => { if (a.have > 0 || (H[a.k] && H[a.k].v > 0)) { out.push(a); seen.push(a.key); } });
    (PD().buys || []).forEach(b => { if (seen.some(k => kMatch(b.key, k))) return; const a = { k: b.key + '|' + b.u, key: b.key, u: b.u, n: cap(b.n), v: 0, from: [] }; seen.push(a.key); const st = stockOf(a); if (st.v > 0) { a.have = st.v; a.est = true; out.push(a); } });
    Object.keys(H).forEach(k => { const i = k.lastIndexOf('|'), key = k.slice(0, i); if (!(H[k].v > 0) || seen.some(x => kMatch(key, x))) return; seen.push(key); const a = { k, key, u: k.slice(i + 1), n: cap(H[k].n || key), v: 0, from: [], own: 1 }; a.have = stockOf(a).v; if (a.have > 0) out.push(a); });
    return out.sort((x, y) => x.n.localeCompare(y.n, 'pt-BR'));
  }
  function lastBuy(a) { const l = buysFor(a).sort((x, y) => x.d < y.d ? 1 : -1)[0]; return l ? dmy(l.d) + ' · ' + l.local : ''; }
  function pantryHTML() {
    const L = pantryList(), nb = (PD().buys || []).length;
    let h = '<div class="card"><h3>' + ic('up', 'sm') + ' Subir compras</h3><p class="hint">Use o mesmo arquivo de preços (item, local, embalagem, unidade, preço, data; pode ter <b>moeda</b> e <b>quantidade comprada</b>). Ele atualiza os preços e põe na Despensa o que foi comprado nos últimos 60 dias. O que as receitas salvas no Calendário gastam sai sozinho, dia a dia.</p>' +
      '<div class="btnrow"><label class="btn pri">' + ic('up', 'sm') + ' Subir arquivo de compras<input type="file" accept=".csv,text/csv,text/plain" data-i="shprices" hidden></label></div>' + (nb ? '<p class="hint">' + nb + (nb === 1 ? ' compra registrada.' : ' compras registradas.') + '</p>' : '') + '</div>';
    h = pantryAddHTML() + h;
    if (!L.length) return h + '<p class="empty">A Despensa está vazia. Adicione acima o que tem em casa, suba o arquivo de compras ou use o botão Tenho na lista Por item.</p>';
    return h + '<div class="card"><div class="shh"><span>O que tenho</span><span>Quanto</span></div>' + L.map(a => { const lb = lastBuy(a);
      return '<div class="shr"><div class="shl"><b>' + esc(a.n) + '</b><small class="rs" style="display:block">' + (a.v > 0 ? 'Precisa de ' + esc(qfmt(a.v, a.u)) + ' nos próximos 30 dias' : 'Sem uso planejado') + (lb ? ' · última compra ' + esc(lb) : '') + '</small></div>' +
        '<div class="shq"><b>' + esc(qfmt(a.have, a.u)) + '</b>' + (a.est ? '<small class="hint">estimado</small>' : '') + '<button type="button" class="chip" data-a="shave" data-k="' + esc(a.k) + '">Ajustar</button>' + (a.own ? '<button type="button" class="iconb sm" data-a="pndel" data-k="' + esc(a.k) + '" aria-label="Tirar ' + esc(a.n) + ' da Despensa">' + ic('trash', 'sm') + '</button>' : '') + '</div></div>'; }).join('') + '</div>' +
      '<p class="hint">Estimado = o que você disse que tinha + compras − o que as receitas do calendário usaram desde então. Pesou e deu diferente? Toque em Ajustar.</p>';
  }
  window.PLAN_PANTRY = () => pantryHTML();
  function pantryAddHTML() {
    const nm = []; try { shopData(30).items.forEach(a => { if (nm.indexOf(a.n) < 0) nm.push(a.n); }); } catch (e) {}
    (PD().buys || []).forEach(b => { const n = cap(b.n || b.key); if (nm.indexOf(n) < 0) nm.push(n); });
    const P = PD(), cf = P.cfg.pantryBias !== false;
    return '<div class="card pnadd"><h3>' + ic('plus', 'sm') + ' Adicionar o que tenho em casa</h3><p class="hint">A qualquer momento, com ou sem semana planejada. O que está aqui sai da lista de compras e ajuda nas sugestões da Projeção.</p>' +
      '<input id="pnn" class="inp" type="text" placeholder="Item (ex.: arroz, ovos, peito de frango)" list="pnl" autocomplete="off"><datalist id="pnl">' + nm.sort((a, b) => a.localeCompare(b, 'pt-BR')).map(n => '<option value="' + esc(n) + '">').join('') + '</datalist>' +
      '<div class="addrow" style="margin-top:6px"><input id="pnq" class="inp" type="text" inputmode="decimal" placeholder="Quantidade" autocomplete="off"><select id="pnu" class="inp" style="max-width:96px">' + ['g', 'kg', 'ml', 'l', 'un'].map(u => '<option value="' + u + '">' + u + '</option>').join('') + '</select><button type="button" class="btn pri" data-a="pnadd">Adicionar</button></div>' +
      '<label class="chk" style="margin-top:8px"><input type="checkbox" data-i="pnbias"' + (cf ? ' checked' : '') + '><span>Na Projeção, sugerir primeiro receitas com o que tenho em casa</span></label></div>';
  }
  INP.pnbias = function (t) { PD().cfg.pantryBias = !!t.checked; save(); };
  ACT.pnadd = function () {
    const name = String(($('#pnn') || {}).value || '').trim(), q = parseFloat(String(($('#pnq') || {}).value || '').replace(/\./g, '').replace(',', '.')), u0 = ($('#pnu') || {}).value || 'g';
    if (!name) { toast('Escreva o nome do item.'); return; }
    if (!(q > 0)) { toast('Escreva a quantidade.'); return; }
    const u = u0 === 'kg' ? 'g' : u0 === 'l' ? 'ml' : u0, v = q * (u0 === 'kg' || u0 === 'l' ? 1000 : 1);
    let key = keyOf(synName(name.toLowerCase()));
    try { const m = shopData(60).items.find(a => a.u === u && (a.key === key || kMatch(key, a.key))); if (m) key = m.key; } catch (e) {}
    const P = PD(); P.have = P.have || {}; const k = key + '|' + u, old = P.have[k], st = old ? stockOf({ k, key, u, n: name }).v : 0;
    P.have[k] = { v: Math.round((st + v) * 100) / 100, at: todayIso(), ts: Date.now(), n: old && old.n ? old.n : name };
    PKC = null; save(); rerender(); toast(cap(name) + ': ' + qfmt(P.have[k].v, u) + ' na Despensa.');
  };
  ACT.pndel = function (b) { const P = PD(); if (P.have) delete P.have[b.dataset.k]; PKC = null; save(); rerender(); toast('Saiu da Despensa.'); };
  function haveSheet(o) {
    const a = findA(o.k); if (!a) return '';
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
    shcur(b) { PD().cfg.cur = b.dataset.v; save(); fxLoad(); rerender(); },
    shmode(b) { U.shopMode = b.dataset.v; rerender(); },
    shclear() { D.shop.done = {}; save(); rerender(); },
    shpdel() { delete PD().prices; save(); rerender(); toast('Usando só o precos.csv do GitHub.'); },
    shave(b) { setOv({ k: 'shave', key: b.dataset.k }); },
    shunit(b) { const v = $('#hvin') ? $('#hvin').value : ''; U.ov.unit = b.dataset.v; renderOv(); if ($('#hvin')) $('#hvin').value = v; },
    shhok() { const o = U.ov, v = parseFloat(String(($('#hvin') || {}).value || '').replace(/\./g, '').replace(',', '.')), m = o.unit === 'kg' || o.unit === 'l' ? 1000 : 1; const P = PD(); P.have = P.have || {};
      const a = findA(o.key); if (a) haveLegacy(a).forEach(x => { delete P.have[x.hk]; });
      const nm0 = (P.have[o.key] || {}).n; P.have[o.key] = { v: v > 0 ? v * m : 0, at: todayIso(), ts: Date.now() }; if (nm0) P.have[o.key].n = nm0; save(); U.ov = null; rerender(); },
    shhzero() { const P = PD(); if (P.have) { const a = findA(U.ov.key); if (a) haveLegacy(a).forEach(x => { delete P.have[x.hk]; }); P.have[U.ov.key] = { v: 0, at: todayIso(), ts: Date.now() }; } save(); U.ov = null; rerender(); },
    shcopy() {
      const P = PD(), S2 = SD45();
      const lines = S2.items.filter(a => !D.shop.done['a|' + a.k] && a.falta > 1e-6).map(a => '• ' + a.n + ': ' + qfmt(a.falta, a.u) + (a.b1 ? ' (' + a.b1.n + ' × ' + qfmt(a.b1.o.v, a.b1.o.u) + ', ' + a.b1.o.local + ')' : ''))
        .concat(S2.loose.map(x => '• ' + x.n + ': ' + x.q)).concat(Object.keys(S2.simple).map(k => '• ' + k)).concat(D.shop.extra.filter(x => !D.shop.done['x|' + x]).map(x => '• ' + x));
      const txt = 'Lista de compras\n' + lines.join('\n');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Lista copiada.'), () => toast('Não consegui copiar neste aparelho.'));
    }
  });
  const _sdone = INP.sdone;
  INP.sdone = function (t) { _sdone.apply(this, arguments); const box = $('.shtot'); if (!box) return;
    const S2 = SD45(); let tot = 0, sel = 0; S2.items.forEach(a => { if (a.falta > 1e-6 && a.b1) { tot += a.b1.cost; if (D.shop.done['a|' + a.k]) sel += a.b1.cost; } });
    const r = box.querySelectorAll('.shh b'); if (r.length >= 3) { r[1].textContent = money(tot); r[2].textContent = money(sel); r[3] && (r[3].textContent = money(tot - sel)); } };
  INP.shprices = function (t, e) {
    if (e && e.type !== 'change') return;
    const f = t.files && t.files[0]; if (!f) return;
    f.text().then(txt => { const rows = parsePrices(txt, 'app'), n = rows.length; if (!n) { toast('Não achei preços. Confira o cabeçalho: item, local, embalagem, unidade, preco_rm (ou preco e moeda), data.'); return; }
      const P = PD(); P.prices = { txt, name: f.name, at: todayIso() }; P.buys = P.buys || [];
      /* v41: o mesmo arquivo entra na Despensa. Cada linha com data dos últimos 60 dias é uma compra (uma vez só, mesmo que o arquivo volte). */
      const lim = addDays(todayIso(), -60), sig = b => [b.key, norm(b.local), b.v + b.u, b.d, b.raw].join('|'), have = new Set(P.buys.map(sig)); let nb = 0;
      rows.forEach(x => { if (!/^\d{4}-\d{2}-\d{2}$/.test(x.data) || x.data < lim || x.data > todayIso()) return; const b = { key: x.key, n: x.item, v: x.v, u: x.u, q: x.q, d: x.data, local: x.local, raw: x.preco === x.raw ? x.raw : x.raw, cur: x.cur, at: Date.now() }; if (have.has(sig(b))) return; have.add(sig(b)); P.buys.push(b); nb++; });
      USE = {}; save(); rerender(); toast(n + ' preços carregados' + (nb ? '; ' + nb + (nb === 1 ? ' compra nova' : ' compras novas') + ' na Despensa.' : '.')); });
  };

  /* ---- Planejamento dentro de cada receita ---- */
  function curItem(r) { const st = stateOf(r); return byKey(r.id + '/' + (st.v || '')) || { key: r.id + '/', id: r.id, v: null, label: r.title }; }
  function planSecHTML(r) {
    const it = curItem(r), m = metaOf(it), ro = rolesOf(m); m.p = (m.p || '').replace(/L/g, 'PC').replace(/V/g, 'C'); const X = (m.p || '').indexOf('X') >= 0, f = m.freq || null, own = !!PD().meta[it.key];
    const segR = mi => '<div class="prow"><span>' + ML[mi].replace('Lanches/Outros', 'Lanche') + '</span><div class="seg mini">' + ['p', 'a', 'n'].map(v => '<button type="button" data-a="pmref" data-id="' + r.id + '" data-m="' + mi + '" data-v="' + v + '" aria-pressed="' + (m.r[mi] === v) + '">' + REFL[v] + '</button>').join('') + '</div></div>';
    const roleChip = (c, l) => '<button type="button" class="chip' + ((c === 'X' ? X : ro.indexOf(c) >= 0 && !(X && 'PCG'.indexOf(c) >= 0)) ? ' on' : '') + '" data-a="pmrole" data-id="' + r.id + '" data-v="' + c + '">' + l + '</button>';
    const hist = histMap('9999'), lu = lastBefore(hist, it.key, addDays(todayIso(), 1));
    const fams = RECIPES.filter(x => x.id !== r.id);
    const DSL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    const fl = f && f.per === 'dias' ? ((f.days || []).length ? 'Repete toda semana: ' + f.days.slice().sort().map(i => DSL[i]).join(', ').replace(/, ([^,]*)$/, ' e $1') + '. A Projeção põe nestes dias e evita os outros' : 'Toque nos dias da semana em que ela se repete') : f ? (f.per === 'xm' ? '1 vez a cada ' + f.n + (f.n === 1 ? ' mês' : ' meses') : f.n + (f.n === 1 ? ' vez ' : ' vezes ') + (f.per === 'sem' ? 'por semana' : 'por mês')) : 'Livre (só evita repetir em dias seguidos)';
    return '<div class="card-head"><h2>Planejamento</h2><p>Para a Projeção do Calendário sugerir esta receita na refeição certa e com os acompanhamentos certos. Vale para <b>' + esc(it.label) + '</b>' + (r.variants && r.variants.length > 1 ? ' (cada variação tem o seu)' : '') + '.</p></div>' +
      '' +
      '<h3 class="ph3">Em que refeição ela entra?</h3>' + [0, 1, 2, 3].map(segR).join('') +
      '<h3 class="ph3">Papel no prato</h3><div class="chips">' + roleChip('P', 'Proteína') + roleChip('C', 'Carboidrato') + roleChip('G', 'Gordura') + roleChip('X', 'Prato completo (P+C+G)') + '</div>' +
      '<p class="hint">' + (X ? 'Prato completo: entra sozinho na refeição.' : ro.length ? 'A Projeção completa o que faltar de ' + ['P', 'C', 'G'].filter(c => ro.indexOf(c) < 0).map(c => SLOTN[c].toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' e $1') + '.' : 'Sem papel marcado: não entra como prato principal.') + '</p>' +
      '<details class="pdet"><summary>Combina com' + (m.com && m.com.length ? ': ' + esc(m.com.map(id => { const x = R(id); return x ? (x.family || x.title) : id; }).join(', ')) : ' (opcional)') + '</summary><div class="chips">' +
      fams.map(x => '<button type="button" class="chip' + ((m.com || []).indexOf(x.id) >= 0 ? ' on' : '') + '" data-a="pmcom" data-id="' + r.id + '" data-v="' + x.id + '">' + esc(x.family || x.title) + '</button>').join('') + '</div></details>' +
      '<h3 class="ph3">Repetir</h3><div class="chips">' + ['', 'sem', 'mes', 'xm', 'dias'].map(p => '<button type="button" class="chip' + ((f ? f.per : '') === p ? ' on' : '') + '" data-a="pmfreq" data-id="' + r.id + '" data-v="' + p + '">' + (p ? PERL[p] : 'Livre') + '</button>').join('') + '</div>' +
      (f && f.per === 'dias' ? '<div class="chips pmdays">' + ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((l, i) => '<button type="button" class="chip' + ((f.days || []).indexOf(i) >= 0 ? ' on' : '') + '" data-a="pmday" data-id="' + r.id + '" data-v="' + i + '" aria-pressed="' + ((f.days || []).indexOf(i) >= 0) + '">' + l + '</button>').join('') + '</div>' : '') +
      (f && f.per !== 'dias' ? '<div class="prow"><span>' + (f.per === 'xm' ? 'Meses' : 'Vezes') + '</span><div class="seg mini"><button type="button" data-a="pmfn" data-id="' + r.id + '" data-v="-1" aria-label="Menos">−</button><button type="button" disabled><b>' + f.n + '</b></button><button type="button" data-a="pmfn" data-id="' + r.id + '" data-v="1" aria-label="Mais">+</button></div></div>' : '') +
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
    pmfreq(b) { upd(b, m => ({ freq: b.dataset.v === 'dias' ? { n: 1, per: 'dias', days: m.freq && m.freq.per === 'dias' && m.freq.days ? m.freq.days.slice() : [] } : b.dataset.v ? { n: (m.freq && m.freq.per === b.dataset.v ? m.freq.n : b.dataset.v === 'xm' ? 3 : 1), per: b.dataset.v } : null })); },
    pmday(b) { upd(b, m => { const f = m.freq && m.freq.per === 'dias' ? m.freq : { n: 1, per: 'dias', days: [] }, a = (f.days || []).slice(), v = +b.dataset.v, k = a.indexOf(v); if (k >= 0) a.splice(k, 1); else a.push(v); a.sort(); return { freq: { n: Math.max(1, a.length), per: 'dias', days: a } }; }); },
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
      if (G) { const sc = mealScore(keys, mi, G, wAcc, wTgt, tl && tl[i] && tl[i][j] ? tl[i][j].sh : null); s = sc.s + recentPen([c.it.key], pd.date, ctx.h); mn = sc.mn; } else s = 1 / (c.w + 0.01);
      return { it: c.it, s, mn }; }).sort((a, b) => a.s - b.s);
    const fams = [], pick = [];
    out.forEach(c => { const f = famOf(c.it); if (pick.length < 3 && fams.indexOf(f) < 0) { fams.push(f); pick.push(c); } });
    return pick;
  }
  const isTouch = () => !(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
  let POP = null, popT = 0;
  function popHide() { clearTimeout(popT); if (POP) { POP.remove(); POP = null; } if (POPDIRTY) { POPDIRTY = false; setTimeout(rerender, 0); } }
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
      ((D.people || []).length > 1 && it ? '<div class="pjwho"><small>Para quem</small><div class="chips">' + D.people.map(p => '<button type="button" class="chip' + (!x.who || !x.who.length || x.who.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="pjwho" data-p="' + p.id + '"' + pk + '>' + esc(p.name.split(' ')[0]) + '</button>').join('') + '</div></div>' : '') +
      '<div class="pjb">' + (it && !it.simple ? '<button type="button" class="btn sm pri" data-a="pjedit"' + pk + '>' + ic('book', 'sm') + ' Abrir a receita</button>' : '') +
      (it ? '<button type="button" class="btn sm" data-a="pjrep"' + pk + '>' + ic('copy', 'sm') + ' Repetir…</button>' : '') +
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
    openWith(it.id, it.v, snapX(p.x)); };
  /* v4.6.1: cada item abre a receita com as próprias opções (duas vezes a mesma receita não se misturam) */
  function openWith(rid, v, sn) {
    const r = R(rid); if (!r) return; delete S[rid];
    _open0({ dataset: { id: rid, v: v || '' } });
    if (sn) { const st = stateOf(r); applyEntryOpts(st, sn.o); if (sn.a > 0) st.amount = sn.a; render(); }
  }
  window.OPEN_WITH = openWith;
  const _open0 = ACT.open;
  ACT.open = function (b) {
    try { if (b && b.dataset && b.dataset.pj) { const p = pjXY(b), it = p.x && byKey(p.x.key); if (it && !it.simple) { openWith(it.id, it.v, snapX(p.x)); return; } } } catch (e) {}
    return _open0.apply(this, arguments);
  };
  ACT.pjwho = function (b) {
    const p = pjXY(b); if (!p.x) return; const ps = D.people || [], id = b.dataset.p;
    let w = p.x.who && p.x.who.length ? p.x.who.slice() : ps.map(z => z.id); const k = w.indexOf(id);
    if (k >= 0) { if (w.length > 1) w.splice(k, 1); else { toast('Pelo menos uma pessoa.'); return; } } else w.push(id);
    if (w.length >= ps.length) delete p.x.who; else p.x.who = w;
    if (p.x.gp) { delete p.x.gp; delete p.x.gpk; delete p.x.gsum; }
    b.classList.toggle('on', k < 0); touch(p.i); save(); POPDIRTY = true;
  };
  let POPDIRTY = false;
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
      if (s.v) { e.v = s.v; e.vl = s.vl; e.vt = s.vt; } if (s.m) e.m = s.m; if (s.ch && s.ch.length) e.ch = s.ch; if (s.env) e.env = { room: s.env.room, out: s.env.out }; if (s.o) e.o = s.o; if (s.od) e.od = s.od; }));
    return es;
  };
  /* v4.5: gramas por pessoa (ajuste da refeição) vão para o calendário e aparecem no Registro de cada um */
  const _eod45 = entriesOfDay;
  entriesOfDay = function (pd) {
    const es = _eod45(pd); let q = 0;
    pd.meals.forEach(m => m.items.forEach(x => { const it = x.key && byKey(x.key); if (!it) return; const e = es[q++]; if (e && x.gp && x.gpk === x.key) e.gp = Object.assign({}, x.gp); }));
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
    try { window.V45_AFTERSAVE && V45_AFTERSAVE(rg.map(x => x.d)); } catch (e) {}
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
    const ck = JSON.stringify([e.id, e.v || '', e.a || 0, e.ge || 0, e.x || 0, e.cu || 0, e.ch || 0, e.o || 0]);
    if (ENUT[ck]) return ENUT[ck];
    if (r.alim && e.ge > 0) { const n = nutOf(r.id + '/base'); const g = e.ge; ENUT[ck] = { g, kcal: n.kcal * g / 100, prot: n.prot * g / 100, carb: n.carb * g / 100, fat: n.fat * g / 100 }; return ENUT[ck]; }
    const keep = S[r.id]; delete S[r.id];
    try {
      const st = stateOf(r), v = e.v || (e.id === 'friedrice' ? 'fried' : null);
      if (v && r.variants && v !== st.v && r.variants.some(z => z.id === v)) { st.v = v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
      if (e.a) st.amount = e.a;
      applyEntryOpts(st, e.o);
      const c = r.compute(st), mx = mixOf(r, st, c), n = mixNutri(mx.comps, mx.cookedG), g = mx.cookedG;
      Object.assign(o, { g, kcal: n.kcal * g / 100, prot: n.prot * g / 100, carb: n.carb * g / 100, fat: n.fat * g / 100 });
    } catch (err) { const m = r.m || {}; o.g = 0; }
    finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
    ENUT[ck] = o; return o;
  }
  window.PLAN_API = { parsePrices, keyOf, clearUse: () => { USE = {}; }, touch, fillMeal, genMeal, ctxFor, miOf, needSlots, coverOf, ents: pd => entriesOfDay(pd), saveDayAt: (i, d) => saveDay(i, d), NK, ML, pantryList, qfmt, stockOf, findA, basis, portions, shareOf, dayMeals, mLabel, items, byKey, metaOf, rolesOf, nutOf, entryNut, shopData, famGoal, hardest, timeline, curPlan, keyOfEntry, weekStart, loggedDay, mealNut, entryKeysByMeal, SHARE, PD, famBase, lastBefore, histMap, slotTag, SLOTN, alimIt };

  /* ---- estilos ---- */
  const css = document.createElement('style');
  css.textContent = [
    '.pgrid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--rows),auto);grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 0 10px;margin-top:8px;-webkit-overflow-scrolling:touch}',
    '.pgrid{--pcw:max(205px,calc((100% - 24px) / 3));grid-template-columns:repeat(var(--n),minmax(var(--pcw),1fr))!important}',
    '.pc .pdh{display:flex;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:2px 6px;text-align:left}.pc .pdh .iconb{margin-left:auto;align-self:center}.pday{padding-top:2px;padding-bottom:6px}',
    '.nrw{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.2fr);gap:2px;text-align:center;font-variant-numeric:tabular-nums;font-size:.8rem;padding:4px 0;border-top:1px solid var(--line)}.nrw b{font-weight:600}.nrw .nk{text-align:right}',
    '.nrw.nhd{border-top:0;color:var(--muted,#777);font-size:.68rem;padding-bottom:0}.nrw.nday{font-size:.9rem;border-top:0}.nrw.nday b{font-weight:800}',
    '.nlab{grid-column:1/-1;text-align:left;font-size:.66rem;font-style:italic;color:var(--muted,#777)}.nrw.nit{border-top:0;color:var(--muted,#777);font-size:.72rem;padding:0 0 3px}',
    '.nrw .nbg{color:#2f855a}.nrw .nby{color:#b7791f}.nrw .nbr{color:#c53030}.nrw.nac{background:var(--soft,#eef5f3);border-radius:8px;padding:4px 4px}',
    '.pmh{display:flex;align-items:center;gap:4px}.pmh .pmk{margin-left:auto;font-weight:700;font-variant-numeric:tabular-nums}.pmh .pmk small{font-weight:400;color:var(--muted,#777)}',
    '.pit{display:block!important}.pit1{display:flex;align-items:center;gap:4px}.pit1 .pnm{flex:1;min-width:0;text-align:left}.pik{font-variant-numeric:tabular-nums;font-size:.8rem}',
    '.pgr{border:0;background:none;color:#2f855a;font:inherit;font-size:.8rem;font-weight:600;padding:0 0 0 28px;cursor:pointer;text-decoration:underline dotted}.pgr.own{color:#c2410c}',
    '.pnf{margin-top:auto;padding-top:4px}.palert{display:flex;gap:6px;align-items:flex-start;background:#fff4d6;color:#5a4300;border:1px solid #e9c46a;border-radius:8px;padding:5px 7px;font-size:.74rem;margin:4px 0}',
    '.pchart .pcr{display:grid;grid-template-columns:92px 1fr;gap:4px 10px;align-items:center;margin:10px 0}.pcn{font-size:.85rem;font-weight:600}.pcv{grid-column:2;font-size:.78rem;color:var(--muted,#777)}.pcv b{color:var(--ink)}',
    '.pct{position:relative;height:18px;background:var(--soft,#f1f1f1);border-radius:4px}.pcb{position:absolute;left:0;top:2px;bottom:2px;background:#8aa5a0;border-radius:0 4px 4px 0;box-shadow:0 0 0 2px var(--c) inset}.pcb.bg{--c:#2f855a}.pcb.by{--c:#d69e2e}.pcb.br{--c:#c53030}',
    '.pc100{position:absolute;top:-3px;bottom:-3px;border-left:2px dashed var(--ink)}.pcl{font-weight:700}.pcl.g{color:#2f855a}.pcl.y{color:#b7791f}.pcl.r{color:#c53030}',
    '.lrow{display:flex;flex-direction:column;align-items:flex-start;text-align:left;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;color:inherit;cursor:pointer}.lrow.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}.lrow small{color:var(--muted,#777)}',
    '.pc{background:var(--surface);border:1px solid var(--line);border-top:0;border-bottom:0;padding:6px 8px;font-size:.85rem;min-width:0}',
    '.pc-h{border-top:1px solid var(--line);border-radius:14px 14px 0 0;padding-top:10px;scroll-snap-align:start}.pc-f{border-bottom:1px solid var(--line);border-radius:0 0 14px 14px;padding-bottom:10px}',
    '.pc .pml{border-top:1px solid var(--line);padding:6px 0 0}.pc:not(.pc-h):not(.pc-f){display:flex;flex-direction:column}.pc .plt{margin-top:auto;padding-top:4px}',
    '.plt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;margin:4px 0 0}.pkc{font-size:.68rem;font-style:italic;color:var(--muted,#777);margin:2px 0 2px;line-height:1.2}',
    '.plb{display:inline-flex;align-items:center;justify-content:center;gap:2px;border-radius:6px;padding:2px 4px;font-size:.72rem;font-weight:700;color:#fff;white-space:nowrap}.plb i{font-style:normal;opacity:.85;font-weight:600;margin-right:2px}.plb em{font-style:normal}',
    '.plb.bg{background:#2f855a}.plb.by{background:#b7791f}.plb.br{background:#c53030}.hint .plb{padding:0 5px;font-size:.7rem}',
    '.pnbar{display:flex;flex-direction:column;gap:6px;margin:8px 0}',
    '@media(max-width:520px){.pgrid{--pcw:236px}}.ptgb{white-space:nowrap}',
    '.pdh{display:flex;flex-direction:column;margin-bottom:6px}.pdh span{color:var(--muted,#777);font-size:.8rem}',
    '.pvis{min-height:30px;padding:4px 10px;font-size:.78rem;margin-bottom:6px}',
    '.pml{border-top:1px solid var(--line);padding:6px 0}.pmh{display:flex;align-items:center;gap:6px;margin-bottom:2px}.pmh b{flex:1;font-size:.82rem}',
    '.pit{display:flex;align-items:flex-start;gap:4px;padding:3px 0}.pnm{flex:1;min-width:0;text-align:left;font-size:.82rem;line-height:1.25;overflow-wrap:break-word;hyphens:auto}',
    '.pg3 .pc{padding:6px 5px}.pg3 .pnm,.pg3 .pit .rlink{font-size:.74rem}.pg3 .iconb.sm{width:22px;height:22px;min-height:22px}.pg3 .ptag{min-width:15px;height:15px;font-size:.6rem}.pg3 .plb{font-size:.6rem;padding:2px 1px}.pg3 .plb i{margin-right:1px}.pg3 .pkc{font-size:.6rem}.pg3 .pdf .btn{font-size:.72rem}',
    '.pempty{background:none;border:1px dashed var(--line);border-radius:8px;padding:4px 6px;color:var(--muted,#777);font:inherit;font-size:.78rem;cursor:pointer}',
    '.ptags{display:flex;flex-direction:column;gap:2px;background:none;border:0;padding:0;cursor:pointer;flex:none}.pit .rlink{font-size:.82rem}.iconb.sm{width:28px;height:28px;min-height:28px;padding:0}',
    '.ptag{display:inline-grid;place-items:center;min-width:18px;height:18px;border-radius:5px;font-size:.68rem;font-weight:700;color:#fff;flex:none;margin-top:1px}',
    '.ptag.tP{background:#c2410c}.ptag.tC{background:#2f97bd}.ptag.tG{background:#b7791f}.ptag.t\\*{background:#9B5FC0}',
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
    '.pwho{font-size:.66rem;color:var(--muted,#777);font-weight:400}.pjwho{margin:6px 0}.pjwho small{color:var(--muted,#777);font-size:.72rem}.pjwho .chips{margin-top:3px}',
    '.pjb{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.pjb .btn{flex:1 1 auto;white-space:nowrap;padding-left:10px;padding-right:10px}',
    '.pjban{display:flex;gap:8px;align-items:flex-start;background:#fff4d6;color:#5a4300;border:1px solid #e9c46a;border-radius:12px;padding:10px 12px;margin:10px 16px;font-size:.88rem}',
    '.pjc{display:flex;flex-direction:column;padding:6px 0;border-bottom:1px solid var(--line)}.pjc small{color:var(--muted,#777)}',
    '.shs{display:flex;flex-direction:column;gap:2px;font-size:.8rem;margin:2px 0 0 30px}.shs .muted{color:var(--muted,#777)}.shok{color:#2f855a;display:inline-flex;gap:4px;align-items:center}'
  ].join('\n');
  document.head.appendChild(css);
  const _ov41 = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'pgram') {
      const plan = curPlan(), pd = plan[o.i], m = pd && pd.meals[o.j], x = m && m.items[o.n], it = x && byKey(x.key), G = famGoal(), B = basis(G); if (!it || !B) return sheet('Quantidade', '<p class="hint">Sem dados.</p>', true);
      const P2 = portions(m.items.filter(y => y.key), miOf(m.k), G, shareOf(m.k, pd.meals.map(y => y.k))), q = P2.find(y => y.x === x), g = q ? q.g * B.f : 0;
      return sheet('Quantidade · ' + it.short, '<p class="hint">Gramas para uma pessoa (' + esc(B.label) + '). A família toda come ' + g0(q ? q.g : 0) + ' g.' + (x.g > 0 ? ' Esta quantidade foi digitada por você.' : ' Hoje é a sugestão do app.') + '</p>' +
        '<label class="lab" for="pgin">Gramas</label><input id="pgin" class="inp" type="text" inputmode="decimal" value="' + g0(g) + '">' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="pgok">Salvar</button>' + (x.g > 0 ? '<button type="button" class="btn" data-a="pgauto">Voltar à sugestão</button>' : '') + '<button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
    }
    if (o && o.k === 'ptgt') {
      const G = famGoal(), B = basis(G), c = PD().cfg.tgt || { mode: 'fam' }, ps = (D.people || []).filter(p => p.goal && Number(p.goal.kcal) > 0);
      const opt = (v, on, l, sub) => '<button type="button" class="lrow' + (on ? ' on' : '') + '" data-a="ptset" data-v="' + v + '"><b>' + esc(l) + '</b><small>' + sub + '</small></button>';
      const mv = k => c.mode === 'm' && c[k] > 0 ? g0(c[k]) : '';
      const mform = '<h4 style="margin-top:14px">Ou digite a meta completa</h4><p class="hint">Calorias, proteína, carboidrato e gordura do dia, para uma pessoa. As sugestões de cardápio (Gerar, Trocar, refazer a refeição) passam a buscar essas proporções.</p>' +
        '<div class="ptm91">' + [['kcal', 'Calorias', 'kcal'], ['prot', 'Proteína', 'g'], ['carb', 'Carboidrato', 'g'], ['fat', 'Gordura', 'g']].map(f => '<label><span>' + f[1] + ' <small>' + f[2] + '</small></span><input id="ptm-' + f[0] + '" class="inp" type="text" inputmode="numeric" value="' + mv(f[0]) + '"></label>').join('') + '</div>' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="ptmac">Usar esta meta</button></div>';
      return sheet('Meta da Projeção', '<div class="stack">' + opt('fam', c.mode !== 'p' && c.mode !== 'n' && c.mode !== 'm', 'Média da família', ps.length ? g0(ps.reduce((a, p) => a + Number(p.goal.kcal), 0) / ps.length) + ' kcal' : '') +
        ps.map(p => opt(p.id, c.mode === 'p' && c.id === p.id, p.name, g0(p.goal.kcal) + ' kcal · P ' + g0(p.goal.prot) + ' · C ' + g0(p.goal.carb) + ' · G ' + g0(p.goal.fat) + ' g')).join('') + '</div>' +
        '<label class="lab" for="ptin">Ou digite as calorias do dia</label><div class="btnrow"><input id="ptin" class="inp" type="text" inputmode="numeric" value="' + (c.mode === 'n' ? c.kcal : '') + '" placeholder="ex.: 2200"><button type="button" class="btn pri" data-a="ptnum">Usar</button></div>' +
        mform + '<p class="hint">Com a média da família ou só calorias, as sugestões seguem as metas da família. Com uma pessoa ou com a meta completa, as sugestões seguem a proporção de proteína, carboidrato e gordura dela; as quantidades continuam para a família toda. Depois de mudar, toque em Gerar de novo para refazer os dias.</p>', true);
    }
    if (o && o.k === 'pstart') return sheet('Começar a Projeção em', '<div class="card flat">' + calGrid('pstd', { sel: projStart() }) + '</div><div class="btnrow"><button type="button" class="btn" data-a="pstd" data-d="' + todayIso() + '">Hoje</button></div>', true);
    return _ov41.apply(this, arguments);
  };
})();
