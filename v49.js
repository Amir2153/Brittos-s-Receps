/* ===== App 4.9 =====
   - Tela mais leve: desenhar a tela sem recriar o campo onde você está digitando (o teclado não fecha nem reabre),
     busca com uma pequena espera entre as letras, aviso de versão nova.
   - Calendário: "Agora" saiu; no lugar entrou "Tarefas" (preparos de cada receita numa semana com horários, arrastar,
     congelar, ingredientes).
   - Receitas e Alimentos: botão Visualização (Categoria | Tabela) embaixo da busca.
   - Configurações: país onde estou (a busca de produtos dá preferência a ele).
   - Computador (900 px ou mais): app na largura toda, menu lateral, refeições em colunas, listas em grade. */
(function () {
  'use strict';
  const PA = () => window.PLAN_API || null;
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* =====================================================================
     1) Desenhar a tela mantendo o campo com foco
     ===================================================================== */
  function typingEl(host) {
    const a = document.activeElement;
    return a && host.contains(a) && a.id && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|file|range)$/.test(a.type))) ? a : null;
  }
  function syncAttrs(live, nu, keepValue) {
    Array.from(live.attributes).forEach(at => { if (!nu.hasAttribute(at.name) && !(keepValue && at.name === 'value')) live.removeAttribute(at.name); });
    Array.from(nu.attributes).forEach(at => { if (keepValue && at.name === 'value') return; if (live.getAttribute(at.name) !== at.value) live.setAttribute(at.name, at.value); });
  }
  function patchKeep(host, tmp, a) {
    const n = tmp.querySelector('#' + CSS.escape(a.id));
    if (!n || n.tagName !== a.tagName) return false;
    const lc = [], nc = [];
    for (let x = a; x && x !== host; x = x.parentNode) lc.unshift(x);
    for (let x = n; x && x !== tmp; x = x.parentNode) nc.unshift(x);
    if (lc.length !== nc.length || lc.some((x, i) => x.tagName !== nc[i].tagName)) return false;
    let lp = host;
    for (let i = 0; i < lc.length; i++) {
      const lk = lc[i], nk = nc[i];
      while (lk.previousSibling) lp.removeChild(lk.previousSibling);
      while (lk.nextSibling) lp.removeChild(lk.nextSibling);
      const before = [], after = [];
      for (let s = nk.previousSibling; s; s = s.previousSibling) before.unshift(s);
      for (let s = nk.nextSibling; s; s = s.nextSibling) after.push(s);
      before.forEach(x => lp.insertBefore(x, lk)); after.forEach(x => lp.appendChild(x));
      syncAttrs(lk, nk, lk === a);
      lp = lk;
    }
    return true;
  }
  window.SCREEN_SET = function (html) {
    const host = $('#screen'); if (!host) return;
    const a = typingEl(host);
    if (a) {
      const tmp = document.createElement('main'); tmp.innerHTML = html; post(tmp);
      if (patchKeep(host, tmp, a)) return;
      host.innerHTML = ''; while (tmp.firstChild) host.appendChild(tmp.firstChild);
      return;
    }
    host.innerHTML = html; post(host);
  };
  /* arrumação extra (para o computador): refeições do Registro num bloco que vira colunas */
  function post(root) {
    const ms = $$(':scope > section.dmeal', root);
    if (ms.length > 1) {
      const w = document.createElement('div'); w.className = 'dmeals49';
      ms[0].parentNode.insertBefore(w, ms[0]); ms.forEach(m => w.appendChild(m));
      const rest = []; for (let s = w.nextElementSibling; s; s = s.nextElementSibling) rest.push(s);
      if (rest.length > 1) { const r2 = document.createElement('div'); r2.className = 'drest49'; w.parentNode.insertBefore(r2, w.nextSibling); rest.forEach(x => r2.appendChild(x)); }
    }
  }

  /* busca de Receitas e Alimentos: espera 120 ms entre as letras e não recria o campo */
  let sfT = 0;
  INP.sfq = function (t) { U.sf.q = t.value; clearTimeout(sfT); sfT = setTimeout(() => { if (document.activeElement && document.activeElement.id === 'sfq') rerender(); else rerender(); }, 120); };

  /* versão nova: o app abre na hora pelo que está guardado e baixa a novidade por trás; quando ela chega, recarrega sozinho se você não estiver digitando */
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller; let done = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!had || done) return; done = true;
      const go = () => { try { flushSave(); } catch (e) {} location.reload(); };
      const busy = () => !!U.ov || !!(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName));
      if (!busy()) go(); else { toast('Versão nova pronta: ela entra quando você fechar e abrir o app.'); }
    });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); });
  }

  /* =====================================================================
     2) País (Configurações) e busca de produtos com preferência pelo país
     ===================================================================== */
  const COUNTRIES = [['my', 'Malásia', 'en:malaysia'], ['br', 'Brasil', 'en:brazil'], ['in', 'Índia', 'en:india'], ['sg', 'Singapura', 'en:singapore'], ['id', 'Indonésia', 'en:indonesia'], ['th', 'Tailândia', 'en:thailand'],
    ['pt', 'Portugal', 'en:portugal'], ['us', 'Estados Unidos', 'en:united-states'], ['gb', 'Reino Unido', 'en:united-kingdom'], ['ca', 'Canadá', 'en:canada'], ['au', 'Austrália', 'en:australia'], ['jp', 'Japão', 'en:japan'],
    ['fr', 'França', 'en:france'], ['de', 'Alemanha', 'en:germany'], ['es', 'Espanha', 'en:spain'], ['it', 'Itália', 'en:italy'], ['ae', 'Emirados Árabes', 'en:united-arab-emirates'], ['', 'Nenhum (mundo todo)', '']];
  const cc = () => { const c = D.cfg && D.cfg.country; return c == null ? 'my' : c; };
  const ccRow = () => COUNTRIES.find(x => x[0] === cc()) || COUNTRIES[COUNTRIES.length - 1];
  window.COUNTRY49 = () => ccRow();
  const _ph = pageHTML;
  pageHTML = function (p) {
    const h = _ph.apply(this, arguments);
    if (p !== 'config') return h;
    const card = '<section class="card" id="ctry49"><h3>' + ic('home', 'sm') + ' País onde estou</h3><p class="hint">A busca de produtos de marca (Open Food Facts) mostra primeiro os vendidos neste país e depois os do resto do mundo.</p>' +
      '<select class="inp" data-i="ctry49" aria-label="País">' + COUNTRIES.map(c => '<option value="' + c[0] + '"' + (c[0] === cc() ? ' selected' : '') + '>' + esc(c[1]) + '</option>').join('') + '</select></section>';
    const i = h.indexOf('</section>');
    return i >= 0 ? h.slice(0, i + 10) + card + h.slice(i + 10) : h + card;
  };
  INP.ctry49 = function (t) { if (!t || t.type === undefined) return; D.cfg.country = t.value; save(); toast('País: ' + ccRow()[1] + '.'); };
  document.addEventListener('change', e => { if (e.target && e.target.dataset && e.target.dataset.i === 'ctry49') INP.ctry49(e.target); });
  const _fetch = window.fetch.bind(window);
  window.fetch = function (u, opt) {
    try {
      const s = typeof u === 'string' ? u : (u && u.url) || '';
      const tag = ccRow()[2];
      if (tag && /openfoodfacts\.org\/cgi\/search\.pl/.test(s) && s.indexOf('tagtype_0=') < 0) {
        const local = s + '&tagtype_0=countries&tag_contains_0=contains&tag_0=' + encodeURIComponent(tag);
        return Promise.all([_fetch(local, opt).then(r => r.json()).catch(() => null), _fetch(s, opt).then(r => r.json()).catch(() => null)]).then(([a, b]) => {
          if (!a && !b) throw new Error('rede');
          const seen = {}, out = [];
          ((a && a.products) || []).forEach(x => { if (!seen[x.code]) { seen[x.code] = 1; out.push(x); } });
          const nLocal = out.length;
          ((b && b.products) || []).forEach(x => { if (!seen[x.code]) { seen[x.code] = 1; out.push(x); } });
          window.__off49 = nLocal;
          return new Response(JSON.stringify({ products: out.slice(0, 30), count: out.length }), { headers: { 'content-type': 'application/json' } });
        });
      }
    } catch (e) {}
    return _fetch(u, opt);
  };
  if (ACT.offgo) { const _og = ACT.offgo; ACT.offgo = async function () { window.__off49 = null; const r = await _og.apply(this, arguments); const o = U.ov; if (o && o.res && o.res.length && window.__off49 != null && ccRow()[2]) { o.offMsg = (window.__off49 ? 'Primeiro ' + window.__off49 + ' vendido(s) em ' + ccRow()[1] + ', depois o resto do mundo. ' : 'Nenhum resultado marcado como vendido em ' + ccRow()[1] + '; mostrando do mundo todo. ') + (o.offMsg || ''); renderOv(); } return r; }; }

  /* =====================================================================
     3) Receitas e Alimentos: Visualização Categoria | Tabela
     ===================================================================== */
  if (!U.t.atab) U.t.atab = tstate();
  const VIS = LS.get('rcp.vis49', {}) || {};
  function visOf(a) { return VIS[a ? 'a' : 'r'] === 'tab' ? 'tab' : 'cat'; }
  ACT.vis49 = function (b) { VIS[b.dataset.k] = b.dataset.v; LS.set('rcp.vis49', VIS); rerender(); };
  function sfHit(r) {
    const f = U.sf || {}; if (f.m && window.macOf && macOf(r).indexOf(f.m) < 0) return false;
    const q = norm(f.q || '').trim(); if (!q) return true;
    const hay = norm([r.title, r.family || '', r.m.cat, (r.m.main || []).join(' '), r.m.ing || ''].join(' '));
    return q.split(/\s+/).every(t => hay.indexOf(t) >= 0);
  }
  function wrapSR() {
    const _sr = screenReceitas;
    screenReceitas = function () {
      const h = _sr.apply(this, arguments);
      if (NAV.tab !== 'receitas' || NAV.cat || NAV.rid) return h;
      const ak = NAV.ak; if (ak !== 'r' && ak !== 'a') return h;
      const a = ak === 'a', v = visOf(a), k = a ? 'a' : 'r';
      const seg = '<div class="vis49"><span>Visualização</span><div class="seg"><button type="button" data-a="vis49" data-k="' + k + '" data-v="cat" aria-pressed="' + (v === 'cat') + '">' + ic('grid', 'sm') + ' Categoria</button><button type="button" data-a="vis49" data-k="' + k + '" data-v="tab" aria-pressed="' + (v === 'tab') + '">' + ic('table', 'sm') + ' Tabela</button></div></div>';
      const mk = 'autocomplete="off"></div></div>', i = h.indexOf(mk);
      if (i < 0) return h;
      const pre = h.slice(0, i + mk.length);
      if (v === 'cat') return pre + seg + h.slice(i + mk.length);
      const ctx = a ? 'atab' : 'now', list = RECIPES.filter(r => (a ? !!r.alim : !r.alim) && sfHit(r));
      return pre + seg + filterBar(ctx) + '<p class="hint">' + list.length + (a ? ' alimentos' : ' receitas') + '. Toque no título da coluna para ordenar e no funil para filtrar; “…” escolhe as colunas.</p>' + tableView(ctx, list);
    };
  }

  /* =====================================================================
     4) Calendário: sai "Agora", entra "Tarefas"
     ===================================================================== */
  function wrapCal() {
    screenCalendario = function () {
      if (NAV.cal === 'agora') NAV.cal = 'tarefas';
      const sub = (v, l) => '<button type="button" data-a="csub" data-v="' + v + '" aria-pressed="' + (NAV.cal === v) + '">' + l + '</button>';
      return '<div class="seg full">' + sub('registro', 'Registro') + sub('tarefas', 'Tarefas') + sub('projecao', 'Projeção') + '</div>' +
        (NAV.cal === 'projecao' ? screenProjecao() : NAV.cal === 'tarefas' ? screenTarefas() : screenRegistro());
    };
  }

  /* =====================================================================
     5) Tarefas: preparos de cada receita salva no calendário, numa semana com horários
     ===================================================================== */
  const TK = () => { if (!D.tasks || typeof D.tasks !== 'object') D.tasks = {}; const t = D.tasks; ['mv', 'done', 'fz', 'nofz', 'mt', 'del'].forEach(k => { if (!t[k] || typeof t[k] !== 'object') t[k] = {}; }); return t; };
  const HOUR0 = 5, HOUR1 = 24;
  const hm = m => { m = Math.round(m); const d = Math.floor(m / 1440); m -= d * 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  const durL = m => { m = Math.round(m); if (m < 60) return m + ' min'; const h = Math.floor(m / 60), r = m % 60; return h + ' h' + (r ? ' ' + r + ' min' : ''); };
  const waitL = m => m >= 1440 && m % 1440 === 0 ? (m / 1440) + (m === 1440 ? ' dia' : ' dias') : durL(m);
  /* minutos absolutos desde 2000-01-01, para comparar datas e horas */
  const EP = fromIso('2000-01-01').getTime();
  const abs = (d, m) => Math.round((fromIso(d).getTime() - EP) / 864e5) * 1440 + m;
  const fromAbs = x => { const day = Math.floor(x / 1440); const dt = new Date(fromIso('2000-01-01')); dt.setDate(dt.getDate() + day); return { d: iso(dt), m: x - day * 1440 }; };
  function mealName(e, d) { try { if (window.mealsFor) { const m = mealsFor(d).find(x => x.id === e.k); if (m && m.n) return m.n; } } catch (er) {} return e.k === 'Lanches/Outros' ? 'Lanche' : e.k; }
  const MT0 = { 'Café da manhã': 450, 'Almoço': 750, 'Janta': 1170, 'Lanches/Outros': 960 };
  function mealTime(k, d) {
    const t = TK().mt; if (t[k] != null) return t[k];
    if (MT0[k] != null) return MT0[k];
    const n = norm(mealName({ k }, d)); return /cafe|manha/.test(n) ? 450 : /almo/.test(n) ? 750 : /jant|ceia/.test(n) ? 1170 : 960;
  }
  const strip = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const WAITRE = /ferment|cresc|descans|geladeira|molho|incub|marin|repous|gelar|levedar|conferir|aclimat|dessalg|escorrer|esfriar|congel/i;
  const ekOf = (e, d, i) => e.iid ? 'i' + e.iid : d + '|' + e.k + '|' + e.id + '|' + i;
  function entState(r, e) {
    const keep = S[r.id]; delete S[r.id];
    try {
      const st = stateOf(r), v = e.v;
      if (v && r.variants && v !== st.v && r.variants.some(z => z.id === v)) { st.v = v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
      if (e.a) st.amount = e.a; applyEntryOpts(st, e.o);
      return r.compute(st);
    } finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
  }
  const SCACHE = {};
  /* etapas de uma receita: blocos de trabalho separados pelas esperas longas (fermentar, geladeira, de molho…) */
  function stagesOf(r, e) {
    const sig = r.id + '|' + (e.v || '') + '|' + JSON.stringify(e.o || {}) + '|' + (e.a || '');
    if (SCACHE[sig]) return SCACHE[sig];
    let steps = [];
    try { steps = (entState(r, e).steps || []).map(s => ({ t: strip(s.title), b: strip(s.body), sec: (s.timers || []).reduce((a, x) => a + (x.secs || 0), 0) })); } catch (er) { steps = []; }
    const ativo = (r.m && r.m.ativo) || 20, out = [];
    if (!steps.length) { const x = [{ nm: 'Preparar', from: '', dur: Math.max(10, (r.m && r.m.total) || ativo), wait: 0 }]; SCACHE[sig] = x; return x; }
    const longOf = s => { const m = s.sec / 60; return (WAITRE.test(s.t) && m >= 90) || m >= 360 ? m : 0; };
    const noT = steps.filter(s => !s.sec && !longOf(s)).length, tAct = steps.reduce((a, s) => a + (longOf(s) ? 0 : s.sec / 60), 0);
    const each = noT ? Math.max(3, Math.min(20, (ativo - Math.min(ativo * 0.6, tAct * 0.3)) / noT)) : 0;
    let cur = { steps: [], dur: 0 };
    steps.forEach(s => {
      const L = longOf(s);
      if (L) { cur.steps.push(s.t); cur.dur += 5; cur.wait = L; cur.wt = s.t; out.push(cur); cur = { steps: [], dur: 0 }; return; }
      cur.steps.push(s.t); cur.dur += s.sec ? s.sec / 60 : each;
    });
    if (cur.steps.length) { cur.wait = 0; out.push(cur); } else if (out.length) out[out.length - 1].wait = 0;
    const st2 = out.map((c, i) => ({ nm: out.length === 1 ? 'Preparar e servir' : i === out.length - 1 ? 'Finalizar' : 'Adiantar (' + (i + 1) + ' de ' + out.length + ')', from: c.steps[0] + (c.steps.length > 1 ? ' … ' + c.steps[c.steps.length - 1] : ''), list: c.steps, dur: Math.max(5, Math.round(c.dur / 5) * 5), wait: Math.round(c.wait || 0), wt: c.wt || '' }));
    SCACHE[sig] = st2; return st2;
  }
  function frzRule(r) { try { return window.FRZ46 ? FRZ46(r) : null; } catch (e) { return null; } }
  const canFreeze = r => { const z = frzRule(r); return !(z && /n[aã]o congela/i.test(String(z.f).split('.')[0])); };
  function frozenOpt(e) { const o = e.o || {}; return Object.keys(o).some(k => /(^|__)plano$|quando/i.test(k) && /cong/i.test(String(o[k]))); }
  function nowMin() { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
  /* todas as tarefas (preparos) a partir das receitas salvas no calendário */
  function allTasks() {
    const T = TK(), t = todayIso(), out = [], from = addDays(t, -10), to = addDays(t, 60);
    Object.keys(D.cal).forEach(d => {
      if (d < from || d > to) return;
      D.cal[d].forEach((e, i) => {
        if (!e || e.id === '_s' || e.sob || e.sb49 || e.mp49) return; const r = R(e.id); if (!r || r.alim || r.quick || r.dyn) return;
        const ek = ekOf(e, d, i), mT = mealTime(e.k, d), end = abs(d, mT), nm = (typeof entryName === 'function' ? entryName(e, r) : r.title);
        const fz = (T.fz[ek] || frozenOpt(e)) && !T.nofz[ek];
        let list;
        if (fz) {
          const sts = stagesOf(r, e), prep = Math.min(240, sts.reduce((a, s) => a + s.dur, 0)), fd = (T.fz[ek] && T.fz[ek].d) || t;
          const pStart = abs(fd, Math.max(19 * 60, fd === t ? Math.ceil((nowMin() + 15) / 15) * 15 : 0));
          list = [
            { si: 'f0', nm: 'Preparar e congelar', from: 'Faça a receita (ou a parte que congela) e guarde no freezer', dur: prep, auto: Math.min(pStart, end - 1440 - prep), wait: 0, fz: 1 },
            { si: 'f1', nm: 'Passar do freezer para a geladeira', from: 'Descongela devagar, de véspera', dur: 5, auto: end - 1440 + 120 > end - 60 ? end - 600 : abs(addDays(d, -1), 21 * 60), wait: 0, fz: 1 },
            { si: 'f2', nm: 'Aquecer e servir', from: 'Do jeito que a receita pede', dur: 20, auto: end - 20, wait: 0, fz: 1 }
          ];
          if (list[0].auto > list[1].auto - list[0].dur) list[0].auto = list[1].auto - list[0].dur - 60;
        } else {
          const sts = stagesOf(r, e); let next = end; list = [];
          for (let k = sts.length - 1; k >= 0; k--) {
            const s = sts[k]; let st = next - s.dur;
            const tod = ((st % 1440) + 1440) % 1440; if (k < sts.length - 1 && (tod >= 23 * 60 || tod < 6 * 60)) { const day = Math.floor(st / 1440) - (tod < 6 * 60 ? 1 : 0); st = day * 1440 + 22 * 60 - s.dur; }
            list.unshift(Object.assign({ si: String(k), auto: st }, s)); next = st - (k > 0 ? sts[k - 1].wait : 0);
          }
        }
        list.forEach((s, k) => {
          if (T.del[ek + '|' + s.si]) return;
          const tk = ek + '|' + s.si, mv = T.mv[tk], st = mv ? abs(mv.d, mv.m) : s.auto;
          out.push({ tk, ek, d, i, e, r, nm, meal: mealName(e, d), mealK: e.k, mealEnd: end, k, n: list.length, nmS: s.nm, from: s.from, list: s.list, dur: s.dur, wait: s.wait, wt: s.wt, auto: s.auto, start: st, moved: !!mv, done: !!T.done[tk], fz: !!s.fz });
        });
      });
    });
    /* avisos: não dá tempo */
    const byE = {}; out.forEach(x => { (byE[x.ek] = byE[x.ek] || []).push(x); });
    Object.keys(byE).forEach(k => { const a = byE[k].sort((x, y) => x.k - y.k);
      a.forEach((x, j) => {
        const nx = a[j + 1], fin = x.start + x.dur;
        if (nx) { const lim = nx.start - (x.fz ? 0 : x.wait); if (fin > lim + 1) x.warn = x.wait ? 'Não dá tempo: depois desta etapa a receita precisa de ' + waitL(x.wait) + (x.wt ? ' (' + x.wt + ')' : '') + ' antes da próxima, que está em ' + dlong(fromAbs(nx.start).d) + ' às ' + hm(nx.start) + '. Termine até ' + dlong(fromAbs(lim).d) + ', ' + hm(lim) + '.' : 'Está depois da etapa seguinte (' + dlong(fromAbs(nx.start).d) + ', ' + hm(nx.start) + ').'; }
        else if (fin > x.mealEnd + 1) x.warn = 'Fica pronta às ' + hm(fin) + (fromAbs(fin).d !== x.d ? ' de ' + dlong(fromAbs(fin).d) : '') + ', depois do horário do ' + x.meal.toLowerCase() + ' (' + dlong(x.d) + ', ' + hm(x.mealEnd) + ').';
        if (!x.warn && j > 0) { const pv = a[j - 1]; if (x.start < pv.start + pv.dur + (pv.fz ? 0 : pv.wait) - 1 && !pv.warn) x.warn = 'Começa antes de terminar a etapa anterior e a espera dela (' + waitL(pv.wait) + ').'; }
      });
    });
    return out;
  }
  /* ingredientes: o que falta até a data da receita (pela Despensa e pelo que você marcou como "Tenho") */
  function missingFor(x, days) {
    const A = PA(); if (!A || !A.shopData) return null;
    const t = todayIso(); if (x.d < t) return null;
    const n = Math.max(1, Math.min(60, Math.round((fromIso(x.d) - fromIso(t)) / 864e5) + 1));
    const S2 = MCACHE[n] || (MCACHE[n] = A.shopData(days || n, t));
    const p = S2.per.find(p => p.d === x.d && (p.e === x.e || (p.e.iid && p.e.iid === x.e.iid) || (p.e.id === x.e.id && p.e.k === x.e.k)));
    if (!p) return null;
    const miss = [];
    p.rows.forEach(rw => { if (!rw.ak) return; const it = S2.items.find(a => a.k === rw.ak); if (it && it.falta > 1e-6 && !miss.some(m => m.k === it.k)) miss.push({ k: it.k, n: it.n, q: A.qfmt ? A.qfmt(it.falta, it.u) : '' }); });
    return { miss, loose: (S2.loose || []).filter(l => l.from === p.nm).length };
  }
  let MCACHE = {};

  /* ---------- tela ---------- */
  const TV = () => { if (!U.tk49) { let n = LS.get('rcp.tkvis', 0); U.tk49 = { n: n > 0 ? n : (innerWidth >= 900 ? 7 : 3), from: null }; } const v = U.tk49; if (!v.from) v.from = v.n >= 7 ? weekStart49(todayIso()) : todayIso(); return v; };
  function weekStart49(d) { const x = fromIso(d); return addDays(d, -x.getDay()); }
  const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function rangeL(a, b) { const A = fromIso(a), B = fromIso(b); return A.getMonth() === B.getMonth() ? A.getDate() + ' a ' + B.getDate() + ' de ' + MES[B.getMonth()] : A.getDate() + ' de ' + MES[A.getMonth()] + ' a ' + B.getDate() + ' de ' + MES[B.getMonth()]; }
  const DS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  function layoutDay(items) {
    items.sort((a, b) => a.start - b.start || b.dur - a.dur);
    const cols = []; let group = [], gEnd = -1;
    const flush = () => { const nc = Math.max(1, ...group.map(g => g._c + 1)); group.forEach(g => { g._n = nc; }); group = []; };
    items.forEach(x => {
      if (x.start >= gEnd && group.length) { flush(); cols.length = 0; }
      let c = cols.findIndex(end => end <= x.start); if (c < 0) { c = cols.length; cols.push(0); }
      cols[c] = x.start + Math.max(x.dur, 25); x._c = c; group.push(x); gEnd = Math.max(gEnd, cols[c]);
    });
    if (group.length) flush();
  }
  function screenTarefas() {
    MCACHE = {};
    const v = TV(), t = todayIso(), days = []; for (let i = 0; i < v.n; i++) days.push(addDays(v.from, i));
    const all = allTasks(), H = innerWidth >= 900 ? 48 : 44, top0 = HOUR0 * 60;
    const lo = abs(days[0], 0), hi = abs(days[days.length - 1], 1440);
    const vis = all.filter(x => x.start + x.dur > lo && x.start < hi);
    let missMap = {}; try { const n = Math.max(1, Math.min(60, Math.round((fromIso(days[days.length - 1]) - fromIso(t)) / 864e5) + 1)); vis.forEach(x => { if (!(x.ek in missMap)) { const m = missingFor(x, n); missMap[x.ek] = m; } }); } catch (er) { missMap = {}; }
    const chip = n => '<button type="button" class="chip' + (v.n === n ? ' on' : '') + '" data-a="tk49n" data-v="' + n + '">' + n + (n === 1 ? ' dia' : ' dias') + '</button>';
    let h = '<div class="tk49h"><button type="button" class="cnav" data-a="tk49nav" data-v="-1" aria-label="Anteriores">' + ic('left') + '</button><div class="tk49t"><b>' + (v.n >= 7 ? 'Semana de ' : '') + rangeL(days[0], days[days.length - 1]) + '</b><span class="rs">Preparos das receitas salvas no calendário</span></div><button type="button" class="cnav" data-a="tk49nav" data-v="1" aria-label="Próximos">' + ic('right') + '</button></div>' +
      '<div class="tk49bar"><div class="chips">' + chip(1) + chip(3) + chip(7) + '<button type="button" class="chip" data-a="tk49today">Hoje</button><button type="button" class="chip" data-a="tk49mt">' + ic('clock', 'sm') + ' Horários das refeições</button></div></div>';
    h += '<p class="hint tk49hint">Cada bloco é uma parte do preparo, do tamanho do tempo que ela leva. Arraste para outro horário ou dia (no celular, segure o bloco um instante antes de arrastar). Tocar abre: data e hora exatas, congelar, ingredientes e a receita.</p>';
    if (!all.length) return h + '<p class="empty">Nenhuma receita salva no calendário entre os últimos 10 dias e os próximos 60. Salve uma receita num dia (dentro da receita ou em Projeção › Salvar dia) e os preparos aparecem aqui.</p>';
    const byD = {}; days.forEach(d => { byD[d] = []; });
    vis.forEach(x => { const f = fromAbs(x.start); let d = f.d, m = f.m; if (!byD[d]) { if (x.start < lo) { d = days[0]; m = 0; } else return; } byD[d].push(Object.assign({}, x, { _m: m })); });
    const hours = []; for (let k = HOUR0; k < HOUR1; k++) hours.push(k);
    const nowM = nowMin();
    h += '<div class="tk49g" style="--n:' + v.n + ';--hh:' + H + 'px"><div class="tk49hd"><span></span>' + days.map(d => { const x = fromIso(d); return '<span class="' + (d === t ? 'tod' : '') + '"><small>' + DS[x.getDay()] + '</small><b>' + x.getDate() + '</b></span>'; }).join('') + '</div>' +
      '<div class="tk49body"><div class="tk49hrs">' + hours.map(k => '<span style="top:' + ((k * 60 - top0) / 60 * H) + 'px">' + pad(k) + ':00</span>').join('') + '</div>' +
      days.map(d => {
        const items = byD[d]; items.forEach(x => { x.start2 = Math.max(top0, x._m); });
        const lay = items.map(x => ({ x, start: x.start2, dur: x.dur })); layoutDay(lay);
        return '<div class="tk49col' + (d === t ? ' tod' : '') + '" data-d="' + d + '" style="height:' + ((HOUR1 - HOUR0) * H) + 'px">' + (d === t && nowM >= top0 ? '<i class="tk49now" style="top:' + ((nowM - top0) / 60 * H) + 'px"></i>' : '') +
          lay.map(z => { const x = z.x, mm = missMap[x.ek], miss = mm && mm.miss.length;
            const tp = (z.start - top0) / 60 * H, ht = Math.max(22, x.dur / 60 * H - 2), w = 100 / z._n;
            return '<button type="button" class="tk49b' + (x.done ? ' done' : '') + (x.warn ? ' warn' : '') + (x.fz ? ' fz' : '') + (ht < 40 ? ' sm' : '') + '" data-tk="' + esc(x.tk) + '" style="top:' + tp + 'px;height:' + ht + 'px;left:calc(' + (z._c * w) + '% + 2px);width:calc(' + w + '% - 4px);--mc:' + (MCOL[x.mealK] || '#2a9d8f') + '">' +
              '<b>' + (x.warn ? '⚠ ' : '') + (x.fz ? '❄ ' : '') + esc(x.nm) + '</b><span>' + esc(x.nmS) + ' · ' + hm(x._m) + '–' + hm(x._m + x.dur) + '</span>' + (ht >= 58 ? '<span>' + esc(x.meal) + ' de ' + dlong(x.d) + (miss ? ' · falta ' + mm.miss.length + ' ingred.' : mm ? ' · ingredientes ok' : '') + '</span>' : '') + '</button>';
          }).join('') + '</div>';
      }).join('') + '</div></div>';
    /* lista dos dias */
    const flat = days.map(d => ({ d, a: byD[d].slice().sort((a, b) => a.start - b.start) })).filter(z => z.a.length);
    h += '<section class="card tk49list"><h3>Lista</h3>' + (flat.length ? flat.map(z => '<div class="tk49ld"><b>' + dlong(z.d) + (z.d === t ? ' · hoje' : '') + '</b>' + z.a.map(x => { const mm = missMap[x.ek];
      return '<div class="tk49li' + (x.done ? ' done' : '') + '"><label class="chk"><input type="checkbox" data-i="tk49done" data-tk="' + esc(x.tk) + '"' + (x.done ? ' checked' : '') + '><span></span></label><button type="button" class="linkb tk49lb" data-a="tk49open" data-tk="' + esc(x.tk) + '"><b>' + hm(x._m) + '</b> ' + (x.fz ? '❄ ' : '') + esc(x.nm) + ' · ' + esc(x.nmS) + ' <small>(' + durL(x.dur) + (x.wait && !x.fz ? ', depois espera ' + waitL(x.wait) : '') + ')</small>' +
        (x.warn ? '<small class="tk49w">⚠ ' + esc(x.warn) + '</small>' : '') + (mm ? (mm.miss.length ? '<small class="tk49m">Falta: ' + esc(mm.miss.map(m => m.n + (m.q ? ' ' + m.q : '')).join(', ')) + '</small>' : '<small class="tk49ok">Ingredientes: tem tudo em casa</small>') : '') + '</button></div>'; }).join('') + '</div>').join('') : '<p class="empty">Nenhum preparo nestes dias.</p>') + '</section>';
    return h;
  }
  window.screenTarefas = screenTarefas;
  const findTask = tk => allTasks().find(x => x.tk === tk);
  Object.assign(ACT, {
    tk49n(b) { const v = TV(), n = +b.dataset.v; v.n = n; LS.set('rcp.tkvis', n); v.from = n >= 7 ? weekStart49(v.from) : v.from; rerender(); },
    tk49nav(b) { const v = TV(); v.from = addDays(v.from, (+b.dataset.v) * (v.n >= 7 ? 7 : v.n)); rerender(); },
    tk49today() { const v = TV(); v.from = v.n >= 7 ? weekStart49(todayIso()) : todayIso(); rerender(); },
    tk49open(b) { setOv({ k: 'tk49', tk: b.dataset.tk }); },
    tk49del() { const o = U.ov; if (o) setOv({ k: 'tk49del', tk: o.tk }); },
    tk49delok(b) {
      const o = U.ov, x = findTask(o.tk), T = TK(); if (!x) { U.ov = null; rerender(); return; }
      const v = b.dataset.v;
      if (v === 'prep') { T.del[x.tk] = 1; toast('Preparo apagado das Tarefas. A receita continua no calendário.'); }
      else if (v === 'all') { allTasks().filter(y => y.ek === x.ek).forEach(y => { T.del[y.tk] = 1; }); toast('Preparos desta receita apagados das Tarefas.'); }
      else {
        const a = D.cal[x.d] || [], k = a.indexOf(x.e); if (k >= 0) a.splice(k, 1); if (!a.length) delete D.cal[x.d];
        Object.keys(T).forEach(g => { const m = T[g]; if (m && typeof m === 'object') Object.keys(m).forEach(q => { if (q === x.ek || q.indexOf(x.ek + '|') === 0) delete m[q]; }); });
        toast(x.nm + ' saiu do calendário (' + dlong(x.d) + ').');
      }
      save(); U.ov = null; rerender();
    },
    tk49mt() { setOv({ k: 'tk49mt' }); },
    tk49set() {
      const o = U.ov, x = findTask(o.tk); if (!x) return;
      const d = ($('#tk49d') || {}).value, tm = ($('#tk49h') || {}).value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '') || !/^\d{1,2}:\d{2}$/.test(tm || '')) { toast('Escolha a data e a hora.'); return; }
      const m = +tm.split(':')[0] * 60 + +tm.split(':')[1];
      TK().mv[x.tk] = { d, m }; save(); afterMove(x.tk); renderOv(); rerender();
    },
    tk49auto() { const o = U.ov; delete TK().mv[o.tk]; save(); renderOv(); rerender(); toast('Voltou ao horário automático.'); },
    tk49allauto() { const o = U.ov, x = findTask(o.tk); if (!x) return; Object.keys(TK().mv).forEach(k => { if (k.indexOf(x.ek + '|') === 0) delete TK().mv[k]; }); save(); renderOv(); rerender(); },
    tk49fz(b) {
      const o = U.ov, x = findTask(o.tk); if (!x) return; const T = TK();
      if (b.dataset.v === '1') { T.fz[x.ek] = { d: todayIso() }; delete T.nofz[x.ek]; } else { delete T.fz[x.ek]; if (frozenOpt(x.e)) T.nofz[x.ek] = 1; }
      Object.keys(T.mv).forEach(k => { if (k.indexOf(x.ek + '|') === 0) delete T.mv[k]; });
      save(); const nx = allTasks().find(y => y.ek === x.ek); U.ov = nx ? { k: 'tk49', tk: nx.tk } : null; renderOv(); rerender();
      toast(b.dataset.v === '1' ? 'Congelar: o preparo entrou para hoje.' : 'Sem congelar: voltou ao preparo no dia.');
    },
    tk49rec() {
      const o = U.ov, x = findTask(o.tk); if (!x) return; const r = x.r, e = x.e;
      U.ov = null; renderOv(); U.tkEdit = { ek: x.ek, d: x.d, rid: r.id, k: e.k };
      openRecipe(r.id);
      try {
        if (e.v && r.variants && r.variants.some(z => z.id === e.v)) setVariant(r, e.v);
        const st = stateOf(r); if (e.a) st.amount = e.a; applyEntryOpts(st, e.o); renderRecipe(r); render();
      } catch (er) {}
    },
    tk49shop() { U.ov = null; renderOv(); nav({ page: 'compras', rid: null, alvo: null }, true); }
  });
  INP.tk49done = function (t) { const T = TK(); if (t.checked) T.done[t.dataset.tk] = 1; else delete T.done[t.dataset.tk]; save(); rerender(); };
  INP.tk49mt = function (t) { const v = t.value; if (!/^\d{1,2}:\d{2}$/.test(v)) return; TK().mt[t.dataset.k] = +v.split(':')[0] * 60 + +v.split(':')[1]; save(); rerender(); };
  document.addEventListener('change', e => { const t = e.target; if (t && t.dataset && t.dataset.i === 'tk49mt') INP.tk49mt(t); });
  function afterMove(tk) {
    const x = findTask(tk); if (!x) return;
    const all = allTasks().filter(y => y.ek === x.ek), w = all.find(y => y.warn);
    toast(w ? '⚠ ' + w.warn : 'Preparo movido para ' + dlong(fromAbs(x.start).d) + ', ' + hm(x.start) + '. A data da receita não mudou.');
  }
  /* Salvar receita aberta pela Tarefas: atualiza o item do calendário */
  const _saveR = RH.saveRecipe;
  RH.saveRecipe = function (r, st, snap) {
    const E2 = U.tkEdit;
    if (E2 && E2.rid === r.id) {
      const es = D.cal[E2.d] || [], e = es.find((z, i) => ekOf(z, E2.d, i) === E2.ek);
      if (e) {
        const s = snap || {};
        ['a', 'u', 'v', 'vl', 'vt', 'm', 'o', 'od'].forEach(k => { if (s[k] != null) e[k] = s[k]; });
        if (s.xl && s.xl.length) e.x = s.xl; if (s.cu && s.cu.length) e.cu = s.cu; if (s.ch && s.ch.length) e.ch = s.ch; if (s.env) e.env = { room: s.env.room, out: s.env.out };
        save(); U.tkEdit = null; nav({ rid: null, tab: 'calendario', cal: 'tarefas', page: null, alvo: null, cat: null }, false);
        toast('Atualizado no calendário: ' + (s.vt || r.title) + ' (' + dlong(E2.d) + ').'); return;
      }
      U.tkEdit = null;
    }
    return _saveR.apply(this, arguments);
  };
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'tk49') {
      const x = findTask(o.tk); if (!x) return sheet('Preparo', '<p class="empty">Este preparo não existe mais (a receita saiu do calendário?).</p>', true);
      const f = fromAbs(x.start), mm = (() => { try { MCACHE = {}; return missingFor(x); } catch (e) { return null; } })(), z = frzRule(x.r), fzOk = canFreeze(x.r);
      const steps = (x.list || []).length ? '<details class="tk49st"><summary>Etapas desta parte (' + x.list.length + ')</summary><ol>' + x.list.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol></details>' : '';
      return sheet(x.nm, '<p class="tk49s"><b>' + esc(x.nmS) + '</b>' + (x.from ? '<br><span class="rs">' + esc(x.from) + '</span>' : '') + '</p>' +
        '<p>Receita para: <b>' + esc(x.meal) + ', ' + dlong(x.d) + ' às ' + hm(x.mealEnd) + '</b></p>' +
        '<p>Este preparo: <b>' + dlong(f.d) + ', ' + hm(f.m) + ' a ' + hm(f.m + x.dur) + '</b> (' + durL(x.dur) + ')' + (x.wait && !x.fz ? '. Depois espera ' + waitL(x.wait) + (x.wt ? ' (' + esc(x.wt) + ')' : '') : '') + '. ' + (x.moved ? '<i>Movido por você.</i>' : '<i>Horário automático.</i>') + '</p>' +
        (x.warn ? '<p class="tk49warn">⚠ ' + esc(x.warn) + '</p>' : '') + steps +
        '<h3 class="ph3">Fazer em outra data e hora</h3><div class="tk49dt"><input id="tk49d" class="inp" type="date" value="' + f.d + '"><input id="tk49h" class="inp" type="time" step="900" value="' + hm(f.m) + '"></div>' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="tk49set">Salvar data e hora</button>' + (x.moved ? '<button type="button" class="btn" data-a="tk49auto">Voltar ao automático</button>' : '') + '</div>' +
        '<p class="hint">Mover o preparo não muda a data da receita no calendário.</p>' +
        '<label class="chk"><input type="checkbox" data-i="tk49done" data-tk="' + esc(x.tk) + '"' + (x.done ? ' checked' : '') + '><span>Feito</span></label>' +
        '<h3 class="ph3">Ingredientes</h3>' + (x.d < todayIso() ? '<p class="hint">Receita de um dia que já passou.</p>' : !mm ? '<p class="hint">Sem dados de ingredientes desta receita.</p>' : mm.miss.length ? '<p class="tk49m">Falta comprar (somando as receitas até ' + dlong(x.d) + '):</p><ul class="tk49ul">' + mm.miss.map(m => '<li>' + esc(m.n) + (m.q ? ' <b>' + esc(m.q) + '</b>' : '') + '</li>').join('') + '</ul>' : '<p class="tk49ok">Tem tudo em casa, pela Despensa e pelo que você marcou como “Tenho”.</p>') +
        '<div class="btnrow"><button type="button" class="btn sm" data-a="tk49shop">' + ic('cart', 'sm') + ' Lista de compras</button></div>' +
        '<h3 class="ph3">' + ic('snowflake', 'sm') + ' Congelar</h3>' + (fzOk ? (x.fz ? '<p>Esta receita está marcada para <b>congelar</b>: prepara antes, guarda no freezer, passa para a geladeira na véspera e aquece no dia.</p><div class="btnrow"><button type="button" class="btn" data-a="tk49fz" data-v="0">Não congelar</button></div>' : '<div class="btnrow"><button type="button" class="btn" data-a="tk49fz" data-v="1">Congelar (preparar hoje)</button></div>') + (z ? '<p class="hint">' + esc(z.f) + '</p>' : '') : '<p class="hint">' + esc(z ? z.f : 'Esta receita não congela bem.') + '</p>') +
        '<div class="btnrow tk49foot"><button type="button" class="btn pri" data-a="tk49rec">' + ic('book', 'sm') + ' Abrir e alterar a receita</button><button type="button" class="btn danger" data-a="tk49del">' + ic('trash', 'sm') + ' Excluir preparo</button>' + (x.moved ? '<button type="button" class="btn" data-a="tk49allauto">Todos os preparos desta receita no automático</button>' : '') + '</div>' +
        '<p class="hint">Na receita, mude o que quiser e toque em <b>Salvar receita</b> no fim: o item do calendário é atualizado e você volta para Tarefas.</p>');
    }
    if (o && o.k === 'tk49del') {
      const x = findTask(o.tk); if (!x) return sheet('Excluir preparo', '<p class="empty">Este preparo não existe mais.</p>', true);
      return sheet('Excluir preparo', '<p><b>' + esc(x.nm) + '</b> · ' + esc(x.nmS) + '<br><small>' + esc(x.meal) + ', ' + dlong(x.d) + '</small></p>' +
        '<div class="stack"><button type="button" class="rrow" data-a="tk49delok" data-v="prep"><span class="rt">Apagar só este preparo</span><span class="rs">A receita continua no calendário (e na lista de compras); só este bloco sai das Tarefas.' + (x.n > 1 ? ' Os outros ' + (x.n - 1) + ' preparos desta receita ficam.' : '') + '</span></button>' +
        (x.n > 1 ? '<button type="button" class="rrow" data-a="tk49delok" data-v="all"><span class="rt">Apagar todos os preparos desta receita</span><span class="rs">A receita continua no calendário; nenhum preparo dela aparece em Tarefas.</span></button>' : '') +
        '<button type="button" class="rrow" data-a="tk49delok" data-v="rec"><span class="rt" style="color:var(--danger,#c0392b)">Apagar a receita toda</span><span class="rs">Tira a receita do calendário (' + esc(x.meal) + ', ' + dlong(x.d) + '), da lista de compras e das Tarefas.</span></button></div>' +
        '<div class="btnrow"><button type="button" class="btn" data-a="tk49open" data-tk="' + esc(x.tk) + '">Voltar</button></div>');
    }
    if (o && o.k === 'tk49mt') {
      const ks = []; MEALS.forEach(k => ks.push(k)); try { (window.mealsFor ? mealsFor(todayIso()) : []).forEach(m => { if (ks.indexOf(m.id) < 0) ks.push(m.id); }); } catch (e) {}
      return sheet('Horários das refeições', '<p class="hint">Os preparos são calculados para a receita ficar pronta neste horário.</p>' + ks.map(k => '<div class="prow"><span>' + esc(mealName({ k }, todayIso())) + '</span><input class="inp tk49tm" type="time" step="900" data-i="tk49mt" data-k="' + esc(k) + '" value="' + hm(mealTime(k, todayIso())) + '"></div>').join(''), true);
    }
    if (o && o.k === 'rsave' && o.step !== 'dia') {
      const h = _ov(), r = R(o.rid); if (!r || r.alim || !canFreeze(r)) return h;
      const box = '<label class="chk rsfz49"><input type="checkbox" data-i="rsfz49"' + (o.fz49 ? ' checked' : '') + '><span>' + ic('snowflake', 'sm') + ' Congelar: preparar hoje e guardar no freezer (vira tarefa de hoje)</span></label>';
      const mk = '<p class="hint" style="margin:8px 0 4px">Qual refeição?</p>';
      return h.indexOf(mk) >= 0 ? h.replace(mk, box + mk) : h;
    }
    return _ov();
  };
  INP.rsfz49 = function (t) { if (U.ov) U.ov.fz49 = t.checked; };
  const _rst = ACT.rstipo;
  ACT.rstipo = function () {
    const o = U.ov, before = {}; Object.keys(D.cal).forEach(d => D.cal[d].forEach(e => { if (e.iid) before[e.iid] = 1; }));
    const res = _rst.apply(this, arguments);
    if (o && o.fz49) { let first = null; Object.keys(D.cal).sort().forEach(d => D.cal[d].forEach(e => { if (e.iid && !before[e.iid] && e.id === o.rid) { if (!first) { first = 1; TK().fz['i' + e.iid] = { d: todayIso() }; } } })); save(); if (first) toast('Salva e marcada para congelar: o preparo está em Calendário › Tarefas, hoje.'); }
    return res;
  };
  /* banner na receita aberta pela Tarefas */
  const _rnd = render;
  render = function () {
    const r = _rnd.apply(this, arguments);
    try {
      $$('.tkban49').forEach(x => { if (!(U.tkEdit && NAV.rid === U.tkEdit.rid && x.closest('#rhost'))) x.remove(); });
      if (!NAV.rid && U.tkEdit) U.tkEdit = null;
      if (U.tkEdit && NAV.rid === U.tkEdit.rid) { const el = views[NAV.rid]; if (el && !el.querySelector('.tkban49')) { const b = document.createElement('div'); b.className = 'pjban tkban49'; b.innerHTML = ic('cal', 'sm') + '<span>Aberta pela Tarefas (' + esc(mealName({ k: U.tkEdit.k }, U.tkEdit.d)) + ', ' + dlong(U.tkEdit.d) + '). Mude o que quiser e toque em <b>Salvar receita</b> no fim: o item do calendário é atualizado.</span>'; el.insertBefore(b, el.firstChild); } }
      document.body.dataset.scr = NAV.rid ? 'rec' : NAV.page ? 'pg-' + NAV.page : NAV.alvo ? 'alvo' : NAV.tab + (NAV.tab === 'calendario' ? '-' + NAV.cal : NAV.tab === 'receitas' ? '-' + (NAV.cat ? 'cat' : NAV.ak || 'n') : '');
    } catch (e) {}
    return r;
  };

  /* ---------- arrastar ---------- */
  let DR = null;
  function colAt(x, y) { return $$('.tk49col').find(c => { const b = c.getBoundingClientRect(); return x >= b.left && x <= b.right; }) || null; }
  function dragMove(ev) {
    if (!DR) return;
    const p = ev.touches ? ev.touches[0] : ev; if (!p) return;
    if (!DR.on) { if (Math.hypot(p.clientX - DR.x0, p.clientY - DR.y0) > 6) { if (DR.touch) { clearTimeout(DR.hold); DR = null; } else startDrag(); } return; }
    if (ev.cancelable) ev.preventDefault();
    DR.px = p.clientX; DR.py = p.clientY;
    DR.g.style.transform = 'translate(' + (p.clientX - DR.x0) + 'px,' + (p.clientY - DR.y0) + 'px)';
    const g = $('.tk49g'); if (!g) return; const gb = g.getBoundingClientRect();
    const edge = p.clientX < gb.left + 56 ? -1 : p.clientX > gb.right - 24 ? 1 : 0;
    if (edge !== DR.edge) { DR.edge = edge; clearTimeout(DR.et); if (edge) DR.et = setTimeout(function sh() { if (!DR || DR.edge !== edge) return; const v = TV(); v.from = addDays(v.from, edge); rerender(); DR.et = setTimeout(sh, 700); }, 650); }
    const c = colAt(p.clientX, p.clientY); $$('.tk49col.over').forEach(x => x.classList.remove('over')); if (c) c.classList.add('over');
    const vh = innerHeight; if (p.clientY < 70) window.scrollBy(0, -12); else if (p.clientY > vh - 90) window.scrollBy(0, 12);
    if (c) { const H = parseFloat(getComputedStyle(g).getPropertyValue('--hh')) || 44, cb = c.getBoundingClientRect(); let m = HOUR0 * 60 + (p.clientY - DR.dy - cb.top) / H * 60; m = Math.max(0, Math.min(1440 - 15, Math.round(m / 15) * 15)); DR.tgt = { d: c.dataset.d, m }; DR.lab.textContent = dlong(c.dataset.d) + ' · ' + hm(m); }
  }
  function startDrag() {
    DR.on = true; const b = DR.b, r = b.getBoundingClientRect();
    const g = b.cloneNode(true); g.classList.add('ghost'); g.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;z-index:80;pointer-events:none';
    const lab = document.createElement('i'); lab.className = 'tk49lab'; g.appendChild(lab); document.body.appendChild(g); DR.g = g; DR.lab = lab; DR.dy = DR.y0 - r.top; b.classList.add('dragging');
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
  }
  function dragEnd() {
    if (!DR) return; const d = DR; DR = null; clearTimeout(d.hold); clearTimeout(d.et);
    $$('.tk49col.over').forEach(x => x.classList.remove('over'));
    if (!d.on) return;
    d.g.remove(); d.b.classList.remove('dragging'); d.moved = true; LAST_DRAG = Date.now();
    if (d.tgt) { TK().mv[d.tk] = { d: d.tgt.d, m: d.tgt.m }; save(); rerender(); afterMove(d.tk); } else rerender();
  }
  let LAST_DRAG = 0;
  document.addEventListener('pointerdown', ev => {
    const b = ev.target.closest && ev.target.closest('.tk49b'); if (!b || ev.button > 0) return;
    const touch = ev.pointerType !== 'mouse';
    DR = { b, tk: b.dataset.tk, x0: ev.clientX, y0: ev.clientY, touch, on: false };
    if (touch) DR.hold = setTimeout(() => { if (DR && !DR.on) startDrag(); }, 330);
  });
  document.addEventListener('pointermove', ev => { if (DR && (!DR.touch || DR.on)) dragMove(ev); else if (DR && DR.touch && !DR.on && Math.hypot(ev.clientX - DR.x0, ev.clientY - DR.y0) > 8) { clearTimeout(DR.hold); DR = null; } });
  document.addEventListener('touchmove', ev => { if (DR && DR.on) dragMove(ev); }, { passive: false });
  document.addEventListener('pointerup', dragEnd); document.addEventListener('pointercancel', ev => { if (DR && DR.on) return; if (DR) { clearTimeout(DR.hold); DR = null; } });
  document.addEventListener('touchend', () => { if (DR && DR.on) dragEnd(); });
  document.addEventListener('contextmenu', ev => { if (ev.target.closest && ev.target.closest('.tk49b')) ev.preventDefault(); });
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('.tk49b'); if (!b) return;
    ev.stopPropagation(); ev.preventDefault(); if (Date.now() - LAST_DRAG < 400) return;
    setOv({ k: 'tk49', tk: b.dataset.tk });
  }, true);

  /* ---------- montar no fim do carregamento ---------- */
  const _late = window.V45 && V45.late;
  if (window.V45) V45.late = function () { const r = _late ? _late.apply(this, arguments) : undefined; try { wrapSR(); wrapCal(); } catch (e) { window.__v49Err = String(e && e.stack || e); } return r; };
  else { wrapSR(); wrapCal(); }

  /* ---------- estilos ---------- */
  const css = document.createElement('style');
  css.textContent = [
    '.vis49{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0 6px}.vis49>span{font-size:.875rem;color:var(--muted);font-weight:600}.vis49 .seg button{display:inline-flex;align-items:center;gap:6px}',
    '.tk49h{display:flex;align-items:center;justify-content:space-between;gap:8px}.tk49t{display:flex;flex-direction:column;align-items:center;text-align:center}.tk49bar .chips{flex-wrap:wrap}.tk49hint{margin:2px 0 4px}',
    '.tk49g{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:clip;--tw:44px}',
    '.tk49hd{display:grid;grid-template-columns:var(--tw) repeat(var(--n),minmax(0,1fr));border-bottom:1px solid var(--line);position:sticky;top:var(--toph,56px);z-index:5;background:var(--surface)}.tk49hd span{display:flex;flex-direction:column;align-items:center;padding:4px 0;font-size:.8rem;line-height:1.1}.tk49hd span small{color:var(--muted)}.tk49hd span.tod b{background:var(--accent);color:var(--accent-ink);border-radius:999px;padding:1px 7px}',
    '.tk49body{display:grid;grid-template-columns:var(--tw) repeat(var(--n),minmax(0,1fr));position:relative;background-image:repeating-linear-gradient(to bottom,var(--line) 0 1px,transparent 1px var(--hh));background-position:0 0}',
    '.tk49hrs{position:relative}.tk49hrs span{position:absolute;left:0;right:4px;text-align:right;font-size:.68rem;color:var(--muted);transform:translateY(-1px)}',
    '.tk49col{position:relative;border-left:1px solid var(--line)}.tk49col.tod{background:color-mix(in srgb,var(--accent) 5%,transparent)}.tk49col.over{background:color-mix(in srgb,var(--accent) 12%,transparent)}.tk49now{position:absolute;left:0;right:0;height:2px;background:var(--crit);z-index:2}',
    '.tk49b{position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:1px;overflow:hidden;text-align:left;font:inherit;font-size:.72rem;line-height:1.2;padding:3px 5px;border:0;border-left:4px solid var(--mc);border-radius:7px;background:color-mix(in srgb,var(--mc) 22%,var(--surface));color:var(--ink);cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:3}',
    '.tk49b b{font-size:.78rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tk49b span{color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tk49b.sm{flex-direction:row;gap:4px;align-items:center}.tk49b.sm span{display:none}',
    '.tk49b.warn{outline:2px solid var(--crit);outline-offset:-2px}.tk49b.done{opacity:.5}.tk49b.done b{text-decoration:line-through}.tk49b.fz{background-image:repeating-linear-gradient(135deg,transparent 0 6px,color-mix(in srgb,#5aa9e6 18%,transparent) 6px 9px)}',
    '.tk49b.dragging{opacity:.35}.tk49b.ghost{box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:.95;cursor:grabbing}.tk49lab{position:absolute;left:0;bottom:100%;margin-bottom:4px;background:var(--ink);color:var(--bg);font-style:normal;font-size:.75rem;padding:2px 6px;border-radius:6px;white-space:nowrap}',
    '.tk49list .tk49ld{display:flex;flex-direction:column;gap:4px;margin:8px 0}.tk49li{display:flex;align-items:flex-start;gap:6px}.tk49li.done .tk49lb{opacity:.55;text-decoration:line-through}.tk49lb{text-align:left;display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:2px 0}.tk49lb small{display:block}',
    '.tk49w,.tk49warn{color:var(--crit)}.tk49m{color:var(--warn)}.tk49ok{color:var(--good)}.tk49warn{background:var(--crit-bg);border-radius:10px;padding:8px 10px}.tk49dt{display:flex;gap:8px}.tk49dt input{flex:1}.tk49ul{margin:4px 0 8px;padding-left:20px}.tk49tm{width:130px}.tk49st ol{margin:6px 0;padding-left:20px;font-size:.9rem}',
    '.rsfz49{margin:8px 0 2px}.dmeals49,.drest49{display:flex;flex-direction:column;gap:16px}',
    /* ---------- computador: 900 px ou mais ---------- */
    '@media (min-width:900px){',
    ' body{padding-bottom:24px!important;padding-left:212px}',
    ' #top{max-width:none!important;margin:0!important;padding:12px 24px!important}',
    ' main.wrap,#rhost>.wrap,body.pwide main.wrap{max-width:none!important;margin:0!important;padding:16px 24px 48px!important}',
    ' body.pwide main.wrap>*:not(.pgrid){max-width:none!important}',
    ' #tabs{top:0;bottom:0!important;right:auto!important;left:0;width:196px;display:flex!important;flex-direction:column;justify-content:flex-start;gap:4px;padding:16px 10px;border-top:0!important;border-right:1px solid var(--line);grid-template-columns:none!important;z-index:40}',
    ' #tabs::before{order:-2;content:"Receitas";font-family:var(--font-display);font-weight:700;font-size:1.3rem;padding:4px 12px 14px;color:var(--accent)}',
    ' #tabs button{flex-direction:row!important;justify-content:flex-start!important;gap:12px!important;min-height:44px!important;padding:8px 12px!important;border-radius:10px;font-size:.95rem!important;text-align:left}',
    ' #tabs button span{font-size:1em!important;min-height:0!important;text-align:left!important;display:inline!important}',
    ' #tabs button[aria-current="page"]{background:var(--soft)}#tabs button:hover{background:color-mix(in srgb,var(--soft) 70%,transparent)}',
    ' #tabs button.tadd{order:-1;margin-bottom:8px;background:var(--accent);color:var(--accent-ink)!important}#tabs button.tadd svg{background:transparent!important;padding:0!important;margin:0!important;color:inherit!important}',
    ' #toast{bottom:24px!important;left:calc(50% + 106px)!important}',
    ' .sheet,#layer .sheet{max-width:640px}',
    /* Início */
    ' .dash{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}.dash>.rings{grid-column:1/-1}',
    /* Calendário › Registro: resumo no topo e refeições lado a lado */
    ' body[data-scr="calendario-registro"] .dsum{position:sticky;top:var(--toph,60px);z-index:6;box-shadow:0 6px 16px -10px rgba(0,0,0,.25)}',
    ' .dmeals49{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;align-items:start}.dmeals49>.dmeal{margin:0!important}',
    ' .drest49{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;align-items:start}.drest49>*{margin:0!important}',
    ' body[data-scr="calendario-registro"] .dmlab{display:none}',
    /* Receitas e Alimentos: grades */
    ' .cgrid{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))!important}',
    ' body[data-scr^="receitas"] #screen .stack:has(> .rrow){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}',
    ' .pgrid:not(.pjg){grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}',
    ' body[data-scr^="receitas"] .ana,body[data-scr="receitas-n"] #screen{}',
    /* receita aberta: duas colunas */
    ' #rhost>.wrap{display:block!important;columns:2 460px;column-gap:24px}',
    ' #rhost>.wrap>*{break-inside:avoid;margin-bottom:16px;display:block}',
    ' #rhost>.wrap>.back,#rhost>.wrap>.rbar,#rhost>.wrap>header,#rhost>.wrap>.pjban,#rhost>.wrap>h1,#rhost>.wrap>.lede,#rhost>.wrap>.rhead{column-span:all}',
    /* Projeção: menu lateral só com ícones, para as 7 colunas caberem */
    ' body[data-scr="calendario-projecao"]{padding-left:68px}body[data-scr="calendario-projecao"] #tabs{width:60px;padding:12px 6px}body[data-scr="calendario-projecao"] #tabs::before{display:none}body[data-scr="calendario-projecao"] #tabs button{justify-content:center!important;padding:8px 0!important}body[data-scr="calendario-projecao"] #tabs button span{display:none!important}body[data-scr="calendario-projecao"] main.wrap{padding-left:12px!important;padding-right:12px!important}body[data-scr="calendario-projecao"] #toast{left:calc(50% + 34px)!important}',
    /* Tarefas */
    ' .tk49g{--tw:54px}.tk49b{font-size:.78rem}.tk49b b{font-size:.84rem}',
    ' body[data-scr="calendario-tarefas"] #screen{display:grid!important;grid-template-columns:minmax(0,1fr) 340px;gap:16px;align-items:start}body[data-scr="calendario-tarefas"] #screen>*{grid-column:1/-1}body[data-scr="calendario-tarefas"] #screen>.tk49g{grid-column:1}body[data-scr="calendario-tarefas"] #screen>.tk49list{grid-column:2;grid-row:span 1;position:sticky;top:calc(var(--toph,60px) + 8px);max-height:calc(100vh - var(--toph,60px) - 24px);overflow:auto}',
    '}',
    '@media (min-width:900px) and (max-width:1199px){body[data-scr="calendario-tarefas"] #screen{grid-template-columns:minmax(0,1fr)}body[data-scr="calendario-tarefas"] #screen>.tk49list{grid-column:1;position:static;max-height:none}}'
  ].join('\n');
  document.head.appendChild(css);
})();
