/* ===== App 4.5 — parte A: barra nova, + Adicionar, Início Pessoal | Família, água por horário, pontuação (Julio, 2026-12-12) =====
   - Barra: Início, Calendário, + Adicionar (meio), Receitas e Alimentos (duas linhas), Sono. Busca saiu: a busca inteligente foi para a busca de Receitas e Alimentos.
   - Início: botão Pessoal | Família no topo (fica só neste aparelho, chave "rcp.imode", como a pessoa escolhida).
     Pessoal = 4 quadros da pessoa, pontuação, Equilíbrio da semana dela, gráficos de alimentação, sono, exercício e água (cada barra abre os dados) e o cruzamento dos três.
     Família = planejamento (semana de domingo a sábado, com setas), compras e despensa, configuração, últimas atualizações, atalhos.
   - Água: cada registro guarda a hora (L.wl = [{ t: 'HH:MM', ml }]); L.water continua sendo o total do dia. */
(function () {
  const PA = () => window.PLAN_API || null;
  const pct = (a, b) => (b > 0 ? a / b * 100 : 0);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const CP = '#c2410c', CC = '#3fa9cf', CG = '#c99a12', CW = '#3182ce';
  const hm = m => { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
  const wkStart = d => addDays(d, -fromIso(d).getDay());
  const nowHM = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  Object.assign(IC, {
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    broom: '<path d="M20 3l-8 8"/><path d="M10.5 9.5l4 4c-1.6 3.6-4.8 6.3-9.5 7.5-.3-4.4 1.6-8.6 5.5-11.5z"/><path d="M7.5 16.5l2 2"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21M12 3C9.5 5.5 8.2 8.5 8.2 12s1.3 6.5 3.8 9"/>',
    grip: '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
    cup: '<path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2"/>',
    bag: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
    box: '<path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/>',
    score: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>'
  });

  /* ---------- barra de baixo ---------- */
  function setTabs() {
    TABS.length = 0;
    [['inicio', 'home', 'Início'], ['calendario', 'cal', 'Calendário'], ['add', 'plus', 'Adicionar'], ['receitas', 'book', 'Receitas<br>e Alimentos'], ['outros', 'moon', 'Sono']].forEach(t => TABS.push(t));
    TTL.calendario = 'Calendário'; TTL.outros = 'Sono'; TTL.receitas = 'Receitas e Alimentos';
  }
  function fixTabs() {
    $$('#tabs button').forEach(b => {
      const t = TABS.find(x => x[0] === b.dataset.t); if (!t) return;
      const s = b.querySelector('span'); if (s) s.innerHTML = t[2];
      if (b.dataset.t === 'add') { b.dataset.a = 'addm'; b.classList.add('tadd'); b.setAttribute('aria-label', 'Adicionar'); }
    });
  }
  const _tab = ACT.tab;
  ACT.tab = function (b) { if (b && b.dataset.t === 'add') return ACT.addm(); if (b && b.dataset.t === 'busca') { NAV.ak = 'r'; } return _tab.apply(this, arguments); };

  /* ---------- modo do Início ---------- */
  const MODEK = 'rcp.imode';
  const imode = () => { try { return localStorage.getItem(MODEK) === 'fam' ? 'fam' : 'pes'; } catch (e) { return 'pes'; } };
  ACT.imode = function (b) { try { localStorage.setItem(MODEK, b.dataset.v); } catch (e) {} U.ov = null; window.scrollTo(0, 0); render(); };
  function headFix() {
    const top = $('#top'); if (!top) return;
    const home = NAV.tab === 'inicio' && !NAV.rid && !NAV.alvo && !NAV.page, m = imode();
    top.classList.toggle('famode', home && m === 'fam');
    if (home) $('#ttl').innerHTML = '<span class="imode seg" role="group" aria-label="Ver"><button type="button" data-a="imode" data-v="pes" aria-pressed="' + (m === 'pes') + '">' + ic('user', 'sm') + 'Pessoal</button><button type="button" data-a="imode" data-v="fam" aria-pressed="' + (m === 'fam') + '">' + ic('home', 'sm') + 'Família</button></span>';
    if (NAV.tab === 'busca' && !NAV.rid && !NAV.page) $('#ttl').textContent = 'Busca';
  }

  /* ---------- água com horário ---------- */
  function wl(L) { if (!Array.isArray(L.wl)) { L.wl = []; if (L.water > 0) L.wl.push({ t: '', ml: L.water, old: 1 }); } return L.wl; }
  function waterAdd(p, d, ml, t) {
    const L = logOf(p.id, d, true), a = wl(L);
    if (!(ml > 0)) return;
    a.push({ t: t || nowHM(), ml: Math.round(ml) }); a.sort((x, y) => String(x.t).localeCompare(String(y.t)));
    L.water = a.reduce((s, x) => s + (x.ml || 0), 0);
  }
  window.waterAdd = waterAdd;
  const _wadd = ACT.wadd;
  ACT.wadd = function (b) {
    const p = selP(); if (!p) return; const v = Number(b.dataset.v), d = U.sel || todayIso();
    if (!v) { const L = logOf(p.id, d, true); L.wl = []; L.water = 0; save(); rerender(); return; }
    waterAdd(p, d, v); save(); rerender();
  };
  const _iw = INP.water;
  INP.water = function (t) {
    const p = selP(); if (!p) return; const d = U.sel || todayIso(), L = logOf(p.id, d, true), a = wl(L), v = Math.max(0, Math.min(10000, Number(t.value) || 0));
    const cur = a.reduce((s, x) => s + (x.ml || 0), 0), diff = v - cur;
    if (diff > 0) a.push({ t: nowHM(), ml: diff, adj: 1 }); else if (diff < 0) { let r = -diff; for (let i = a.length - 1; i >= 0 && r > 0; i--) { const take = Math.min(a[i].ml, r); a[i].ml -= take; r -= take; if (!a[i].ml) a.splice(i, 1); } }
    L.water = a.reduce((s, x) => s + (x.ml || 0), 0); save();
    const bb = $('#wbar'); if (bb) bb.style.width = clamp(pct(L.water, p.goal.agua || 2000), 0, 100) + '%';
  };
  ACT.wdel = function (b) { const p = (D.people || []).find(x => x.id === b.dataset.p) || selP(), d = b.dataset.d, L = logOf(p.id, d, true), a = wl(L); a.splice(+b.dataset.v, 1); L.water = a.reduce((s, x) => s + (x.ml || 0), 0); save(); renderOv(); if (!U.ov) rerender(); };
  ACT.agua = function (b) { setOv({ k: 'agua', d: (b && b.dataset.d) || todayIso(), pid: (b && b.dataset.p) || (selP() || {}).id, ml: 250, t: nowHM() }); };
  ACT.aguaml = function (b) { U.ov.ml = Number(b.dataset.v); renderOv(); };
  ACT.aguaok = function () {
    const o = U.ov, p = (D.people || []).find(x => x.id === o.pid); if (!p) { toast('Cadastre a família em Metas.'); return; }
    const ml = parseFloat(String(($('#agml') || {}).value || o.ml).replace(',', '.')), t = ($('#agt') || {}).value || nowHM(), d = ($('#agd') || {}).value || o.d;
    if (!(ml > 0)) { toast('Digite quantos ml.'); return; }
    waterAdd(p, d, ml, t); save(); o.ml = ml; renderOv(); toast(nf0.format(ml) + ' ml de água para ' + p.name + ' às ' + t + '.'); if (NAV.tab !== 'add') rerender();
  };
  ACT.aguap = function (b) { U.ov.pid = b.dataset.v; renderOv(); };
  function aguaSheet(o) {
    const ps = D.people || [], p = ps.find(x => x.id === o.pid) || ps[0]; if (p) o.pid = p.id;
    const L = p ? logOf(p.id, o.d) : null, a = L ? wl(L) : [], tot = a.reduce((s, x) => s + (x.ml || 0), 0), g = p ? (p.goal.agua || 2000) : 2000;
    return sheet('Água tomada', (ps.length > 1 ? '<div class="chips">' + ps.map(x => '<button type="button" class="chip' + (x.id === o.pid ? ' on' : '') + '" data-a="aguap" data-v="' + x.id + '">' + esc(x.name) + '</button>').join('') + '</div>' : '') +
      '<div class="chips">' + [150, 200, 250, 300, 500, 750].map(v => '<button type="button" class="chip' + (o.ml === v ? ' on' : '') + '" data-a="aguaml" data-v="' + v + '">' + v + ' ml</button>').join('') + '</div>' +
      '<div class="agrow"><label><small>ml</small><input id="agml" class="inp" type="number" inputmode="numeric" min="0" max="5000" step="50" value="' + (o.ml || '') + '"></label><label><small>Hora</small><input id="agt" class="inp" type="time" value="' + esc(o.t || nowHM()) + '"></label><label><small>Dia</small><input id="agd" class="inp" type="date" value="' + o.d + '"></label></div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="aguaok">' + ic('drop', 'sm') + ' Registrar</button></div>' +
      '<h4 class="dh4">' + esc(dlong(o.d)) + (p ? ' · ' + esc(p.name) : '') + ': ' + nf0.format(tot) + ' de ' + nf0.format(g) + ' ml</h4><div class="pbar"><i style="width:' + clamp(pct(tot, g), 0, 100) + '%;background:' + CW + '"></i></div>' +
      (a.length ? '<div class="stack wlst">' + a.map((x, i) => '<div class="wli"><b>' + (x.t || '—') + '</b><span>' + nf0.format(x.ml) + ' ml' + (x.old ? ' <small class="hint">(registro antigo, sem hora)</small>' : x.adj ? ' <small class="hint">(ajuste do total)</small>' : '') + '</span><button type="button" class="iconb sm" data-a="wdel" data-p="' + p.id + '" data-d="' + o.d + '" data-v="' + i + '" aria-label="Apagar">' + ic('trash', 'sm') + '</button></div>').join('') + '</div>' : '<p class="empty">Nenhum registro de água neste dia.</p>'));
  }

  /* ---------- sono à mão ---------- */
  ACT.sonoadd = function () { const p = selP(); setOv({ k: 'sonoadd', pid: p && p.id, d: todayIso(), t: 'noite' }); };
  ACT.sonoaddt = function (b) { U.ov.t = b.dataset.v; renderOv(); };
  ACT.sonoaddp = function (b) { U.ov.pid = b.dataset.v; renderOv(); };
  ACT.sonoaddok = function () {
    const o = U.ov, p = (D.people || []).find(x => x.id === o.pid); if (!p) return;
    const d = ($('#snd') || {}).value || o.d, i = ($('#sni') || {}).value, f = ($('#snf') || {}).value;
    const tm = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
    if (tm(i) == null || tm(f) == null) { toast('Preencha as duas horas.'); return; }
    const dur = ((tm(f) - tm(i)) + 1440) % 1440; if (!(dur > 0)) { toast('Confira as horas.'); return; }
    if (!D.sono || typeof D.sono !== 'object') D.sono = {}; const S = D.sono[p.id] || (D.sono[p.id] = {});
    S[d] = (S[d] || []).filter(x => o.t === 'soneca' || x.t === 'soneca'); S[d].push({ t: o.t, i, f, dur, src: 'manual' });
    save(); U.ov = null; rerender(); toast((o.t === 'soneca' ? 'Soneca' : 'Noite') + ' de ' + p.name + ': ' + hm(dur) + '.');
  };
  function sonoSheet(o) {
    const ps = D.people || [];
    return sheet('Registrar sono', '<div class="chips">' + ps.map(x => '<button type="button" class="chip' + (x.id === o.pid ? ' on' : '') + '" data-a="sonoaddp" data-v="' + x.id + '">' + esc(x.name) + '</button>').join('') + '</div>' +
      '<div class="seg full" style="margin:8px 0"><button type="button" data-a="sonoaddt" data-v="noite" aria-pressed="' + (o.t !== 'soneca') + '">Noite</button><button type="button" data-a="sonoaddt" data-v="soneca" aria-pressed="' + (o.t === 'soneca') + '">Soneca</button></div>' +
      '<div class="agrow"><label><small>Dia em que acordou</small><input id="snd" class="inp" type="date" value="' + o.d + '"></label><label><small>Dormiu</small><input id="sni" class="inp" type="time" value="' + (o.t === 'soneca' ? '14:00' : '23:00') + '"></label><label><small>Acordou</small><input id="snf" class="inp" type="time" value="' + (o.t === 'soneca' ? '14:30' : '07:00') + '"></label></div>' +
      '<p class="hint">Do relógio, use Sono › Importar CSV: traz fases e pontuação. Aqui fica só o horário.</p><div class="btnrow"><button type="button" class="btn pri" data-a="sonoaddok">Salvar</button></div>', true);
  }

  /* ---------- + Adicionar ---------- */
  function mealNow() { const h = new Date().getHours() + new Date().getMinutes() / 60; return h < 10.5 ? 'Café da manhã' : h < 15 ? 'Almoço' : h < 18.5 ? 'Lanches/Outros' : 'Janta'; }
  ACT.addm = function () { setOv({ k: 'addm' }); };
  const ADD = [
    ['comi', 'fork', 'Refeição ou alimento comido', 'No Registro de hoje, na refeição desta hora'],
    ['agua', 'drop', 'Água tomada', 'Com a hora, para cada pessoa'],
    ['shop', 'cart', 'Item na lista de compras', 'Escolhe a semana, a compra e se repete'],
    ['despensa', 'home', 'O que tenho em casa (Despensa)', 'A qualquer momento, sem precisar de semana planejada'],
    ['terc', 'bag', 'Comida feita por outros', 'Restaurante, festa, casa de amigos: monta por botões'],
    ['prod', 'box', 'Produto de marca', 'Comprado pronto: rótulo, fotos ou busca na internet'],
    ['rec', 'book', 'Receita própria', 'Ingredientes, rendimento e validade'],
    ['ex', 'run', 'Exercício', 'Para a pessoa escolhida, hoje'],
    ['sono', 'moon', 'Sono', 'Noite ou soneca, à mão'],
    ['lote', 'hourglass', 'Fiz hoje (lote)', 'Ricota, iogurte, pão: quanto rendeu e a validade'],
    ['bio', 'pie', 'Bioimpedância', 'Peso, gordura e massa magra'],
    ['nota', 'note', 'Nota, preferência ou substituição', 'Nas Notas da receita ou gerais'],
    ['meta', 'target', 'Metas de uma pessoa', 'Calorias, proteína, água']
  ];
  function addSheet() {
    return sheet('Adicionar', '<div class="addg">' + ADD.map(x => '<button type="button" class="addi" data-a="addgo" data-v="' + x[0] + '">' + ic(x[1]) + '<span><b>' + x[2] + '</b><small>' + x[3] + '</small></span></button>').join('') + '</div>');
  }
  ACT.addgo = function (b) {
    const v = b.dataset.v; U.ov = null;
    if (v === 'comi') { U.sel = todayIso(); nav({ tab: 'calendario', cal: 'registro', page: null, rid: null, alvo: null }, true); setOv({ k: 'xpick', m: mealNow(), q: '', kd: 'rec' }); return; }
    if (v === 'agua') return ACT.agua();
    if (v === 'despensa') { U.shopMode = 'pantry'; nav({ tab: 'inicio', page: 'compras', rid: null, alvo: null }, true); setTimeout(() => { const i = $('#pnn'); if (i) i.focus(); }, 60); return; }
    if (v === 'shop') return window.V45S && V45S.addItem ? V45S.addItem() : nav({ tab: 'inicio', page: 'compras', rid: null, alvo: null }, true);
    if (v === 'terc') return window.V45R && V45R.terc ? V45R.terc() : toast('Em breve.');
    if (v === 'prod') return window.V45R && V45R.prod ? V45R.prod() : toast('Em breve.');
    if (v === 'rec') return window.V45R && V45R.urec ? V45R.urec() : toast('Em breve.');
    if (v === 'lote') return window.V45L && V45L.fiz ? V45L.fiz() : toast('Em breve.');
    if (v === 'ex') { U.exd = todayIso(); nav({ page: 'exdia', rid: null, alvo: null }, true); return ACT.exadd(); }
    if (v === 'sono') return ACT.sonoadd();
    if (v === 'bio') return ACT.biogo();
    if (v === 'nota') { U.ncur = null; return nav({ tab: 'inicio', page: 'notas', rid: null, alvo: null }, true); }
    if (v === 'meta') return ACT.gometas();
  };

  /* ---------- números por pessoa e por dia ---------- */
  function sonoCfg(p) { const c = Object.assign({ hrs: 8, napMin: 0 }, p.sono || {}); return { hrs: Number(c.hrs) || 8, nap: Number(c.napMin) || 0 }; }
  function sleepMin(p, d) { const s = window.sonoDay ? sonoDay(p, d) : null; if (s && s.has) return s.tot; const r = D.ex && D.ex[p.id + '|' + d]; return r && r.src === 'x' ? r.sleep : null; }
  function exOf(p, d) { const r = D.ex && D.ex[p.id + '|' + d]; if (!r || !r.items || !r.items.length) return { min: 0, kcal: 0, has: false }; return { min: r.items.reduce((s, x) => s + (x.min || 0), 0), kcal: r.items.reduce((s, x) => s + (x.kcal || 0), 0), has: true }; }
  function foodOf(p, d) { const L = logOf(p.id, d); if (!L || !L.items.some(it => it.g > 0)) return null; return window.dayIn ? dayIn(p, d) : null; }
  function waterOf(p, d) { const L = logOf(p.id, d); return L && L.water > 0 ? L.water : null; }
  /* pontuação de 0 a 100 */
  const bandScore = (pc, kind) => { if (kind === 'min') return pc >= 90 ? 100 : Math.max(0, 100 - (90 - pc) * 2.5); if (kind === 'max') return pc <= 110 ? 100 : Math.max(0, 100 - (pc - 110) * 2.5); const dv = Math.max(0, Math.abs(pc - 100) - 10); return Math.max(0, 100 - dv * 2.5); };
  function sFood(p, d) { const f = foodOf(p, d); if (!f) return null; const g = p.goal || {}, gt = p.gt || {}; let s = 0, w = 0;
    [['kcal', 0.4], ['prot', 0.3], ['carb', 0.15], ['fat', 0.15]].forEach(z => { if (g[z[0]] > 0) { s += bandScore(pct(f[z[0]], g[z[0]]), z[0] === 'prot' ? 'min' : gt[z[0]] === 'max' ? 'max' : '~') * z[1]; w += z[1]; } });
    return w ? s / w : null; }
  function sSleep(p, d) { const m = sleepMin(p, d); if (m == null) return null; const c = sonoCfg(p), goal = c.hrs * 60 + c.nap, pc = pct(m, goal); return pc >= 95 ? (pc > 125 ? Math.max(60, 100 - (pc - 125) * 2) : 100) : Math.max(0, 100 - (95 - pc) * 2.5); }
  function sWater(p, d) { const w = waterOf(p, d); if (w == null) return null; return Math.min(100, pct(w, p.goal.agua || 2000)); }
  function weekScores(p, ws) {
    const t = todayIso(), last = addDays(ws, 6) < t ? addDays(ws, 6) : t; if (ws > t) return null;
    const A = { food: [], sleep: [], water: [] }; let exm = 0, nd = 0;
    for (let d = ws; d <= last; d = addDays(d, 1)) { nd++; const f = sFood(p, d), s = sSleep(p, d), w = sWater(p, d); if (f != null) A.food.push(f); if (s != null) A.sleep.push(s); if (w != null) A.water.push(w); exm += exOf(p, d).min; }
    const av = a => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
    const anyEx = Object.keys(D.ex || {}).some(k => k.indexOf(p.id + '|') === 0 && k.slice(p.id.length + 1) <= last);
    const some = A.food.length || A.sleep.length || A.water.length || exm > 0;
    const o = { food: av(A.food), sleep: av(A.sleep), water: av(A.water), ex: anyEx && some ? Math.min(100, pct(exm, 150 * nd / 7)) : null, exm, nd, some };
    const v = ['food', 'sleep', 'water', 'ex'].map(k => o[k]).filter(x => x != null); o.all = v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
    return o;
  }
  window.V45SCORE = { weekScores, sFood, sSleep, sWater };
  function firstWeek(p) {
    let f = '';
    Object.keys(D.log || {}).forEach(k => { if (k.indexOf(p.id + '|') === 0) { const d = k.slice(p.id.length + 1); if (!f || d < f) f = d; } });
    const S = D.sono && D.sono[p.id]; if (S) Object.keys(S).forEach(d => { if (!f || d < f) f = d; });
    return f ? wkStart(f) : '';
  }

  /* ---------- desenhos ---------- */
  function ring(p, col, label, sub) {
    const r = 26, c = 2 * Math.PI * r, v = clamp(p, 0, 100);
    return '<div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="' + r + '" class="rbg"/><circle cx="32" cy="32" r="' + r + '" class="rfg" style="stroke:' + col + '" stroke-dasharray="' + (c * v / 100) + ' ' + c + '" transform="rotate(-90 32 32)"/></svg><b>' + label + '</b><span>' + sub + '</span></div>';
  }
  const bandCol = pc => (pc >= 90 && pc <= 110 ? 'var(--good)' : (pc >= 75 && pc <= 125) ? 'var(--warn)' : 'var(--crit)');
  /* barras verticais clicáveis: cols = [{ l, v, g, c, a, t }] */
  function vbars(cols, unit, opt) {
    opt = opt || {}; const mx = Math.max.apply(null, cols.map(c => Math.max(c.v || 0, c.g || 0)).concat([1])) * 1.08;
    return '<div class="vb" role="list">' + cols.map(c => '<button type="button" class="vbc" role="listitem" ' + (c.a || '') + ' title="' + esc(c.t || (c.l + ': ' + nf0.format(c.v || 0) + ' ' + unit)) + '"><span class="vbt">' +
      (c.g ? '<em style="bottom:' + (c.g / mx * 100).toFixed(1) + '%"></em>' : '') + '<i style="height:' + ((c.v || 0) / mx * 100).toFixed(1) + '%;background:' + (c.c || 'var(--accent)') + '"></i></span><small>' + c.l + '</small></button>').join('') + '</div>';
  }
  const arrow = (d, inv) => d == null || Math.abs(d) < 0.5 ? '<span class="dlt eq">=</span>' : '<span class="dlt ' + ((d > 0) !== !!inv ? 'up' : 'dn') + '">' + (d > 0 ? '▲' : '▼') + ' ' + nf0.format(Math.abs(d)) + '</span>';
  const sc0 = v => (v == null ? '—' : nf0.format(v));

  /* ---------- Início › Pessoal ---------- */
  function pessoal() {
    const p = selP(); if (!p) return famForm();
    const t = todayIso(), ws = wkStart(t), y = addDays(t, -1);
    const fi = (window.dayIn && dayIn(p, t)) || { kcal: 0 }, kg = p.goal.kcal || 0;
    const sl = sleepMin(p, t) != null ? sleepMin(p, t) : sleepMin(p, y), sc = sonoCfg(p), sg = sc.hrs * 60 + sc.nap, ex = exOf(p, t), w = waterOf(p, t) || 0, wg = p.goal.agua || 2000;
    let h = '<div class="dash">';
    h += '<div class="rings">' +
      '<button type="button" class="ringb" data-a="hgo" data-t="reg" aria-label="Abrir o Registro de hoje">' + ring(pct(fi.kcal, kg), pct(fi.kcal, kg) > 110 ? 'var(--crit)' : 'var(--accent)', nf0.format(fi.kcal), 'kcal hoje, de ' + nf0.format(kg)) + '</button>' +
      '<button type="button" class="ringb" data-a="sgo" data-d="' + (sleepMin(p, t) != null ? t : y) + '" aria-label="Abrir o sono">' + ring(sl != null ? pct(sl, sg) : 0, '#6b46c1', sl != null ? Math.floor(sl / 60) + 'h' + pad(Math.round(sl % 60)) : '—', 'sono da última noite') + '</button>' +
      '<button type="button" class="ringb" data-a="exgo" data-d="' + t + '" aria-label="Abrir os exercícios de hoje">' + ring(pct(ex.min, 30), 'var(--good)', ex.min ? nf0.format(ex.min) + '′' : '0', ex.kcal ? 'min de exercício, ' + nf0.format(ex.kcal) + ' kcal' : 'min de exercício hoje') + '</button>' +
      '<button type="button" class="ringb" data-a="agua" data-p="' + p.id + '" data-d="' + t + '" aria-label="Registrar água">' + ring(pct(w, wg), CW, nf1.format(w / 1000).replace(',0', '') + ' L', 'água, de ' + nf1.format(wg / 1000).replace(',0', '') + ' L') + '</button></div>';

    /* pontuação */
    const W0 = weekScores(p, ws), W1 = weekScores(p, addDays(ws, -7)), fw = firstWeek(p), WF = fw && fw < ws ? weekScores(p, fw) : null;
    const dd = (a, b, k) => (a && b && a[k] != null && b[k] != null ? a[k] - b[k] : null);
    const area = (k, l, i, a) => '<button type="button" class="sca" ' + a + '><span class="scl">' + ic(i, 'sm') + l + '</span><b>' + sc0(W0 && W0[k]) + '</b>' + arrow(dd(W0, W1, k)) + '</button>';
    h += '<section class="card dc"><div class="dch">' + ic('score', 'sm') + '<h3>Pontuação de ' + esc(p.name) + '</h3><span class="bdg">semana desde domingo</span></div>' +
      '<div class="scg"><div class="scbig"><b>' + sc0(W0 && W0.all) + '</b><small>de 100</small>' + '<span>' + arrow(dd(W0, W1, 'all')) + ' vs. semana passada</span>' + (WF ? '<span>' + arrow(dd(W0, WF, 'all')) + ' desde ' + dmy(fw) + '</span>' : '') + '</div>' +
      '<div class="scs">' + area('food', 'Alimentação', 'fork', 'data-a="hgo" data-t="reg"') + area('sleep', 'Sono', 'moon', 'data-a="sgo" data-d="' + y + '"') + area('ex', 'Exercício', 'run', 'data-a="exgo" data-d="' + t + '"') + area('water', 'Água', 'drop', 'data-a="agua" data-p="' + p.id + '" data-d="' + t + '"') + '</div></div>' +
      '<p class="hint">Cada área vai de 0 a 100. Alimentação: quão perto das metas de calorias e macros (90–110% vale 100; proteína só perde se faltar). Sono: horas contra a meta de ' + hm(sg) + '. Exercício: 150 min por semana. Água: ml contra a meta. A seta compara com a semana passada' + (WF ? ' e com a primeira semana registrada' : '') + '.</p></section>';

    /* equilíbrio da semana desta pessoa */
    const acc = { kcal: 0, prot: 0, carb: 0, fat: 0 }; let nd = 0, wa = 0, wn = 0;
    for (let d = ws; d <= t; d = addDays(d, 1)) { const f = foodOf(p, d); if (f) { nd++; Object.keys(acc).forEach(k => { acc[k] += f[k] || 0; }); } const wv = waterOf(p, d); if (wv != null) { wa += wv; wn++; } }
    h += '<section class="card dc"><div class="dch">' + ic('target', 'sm') + '<h3>Equilíbrio da semana</h3><span class="bdg">' + esc(p.name) + '</span></div>';
    if (nd || wn) {
      const rows = [['prot', 'Proteína', CP], ['carb', 'Carboidrato', CC], ['fat', 'Gordura', CG], ['kcal', 'Calorias', 'var(--muted)']].map(z => { const tg = (p.goal[z[0]] || 0) * nd, v = pct(acc[z[0]], tg); return { l: z[1], v, t: nf0.format(v) + '% · ' + nf0.format(acc[z[0]]) + (z[0] === 'kcal' ? ' de ' : ' g de ') + nf0.format(tg), c: z[2], a: 'data-a="hcons" data-k="' + z[0] + '" role="button" tabindex="0"' }; });
      if (wn) rows.push({ l: 'Água', v: pct(wa, wg * wn), t: nf0.format(pct(wa, wg * wn)) + '% · ' + nf1.format(wa / 1000) + ' L', c: CW, a: 'data-a="hcons" data-k="agua" role="button" tabindex="0"' });
      h += '<div class="hbs">' + rows.map(r => '<div class="hb" ' + r.a + '><span class="hl">' + esc(r.l) + '</span><span class="hbar"><i style="width:' + clamp(r.v / 150 * 100, r.v > 0 ? 1.5 : 0, 100) + '%;background:' + r.c + '"></i><em style="left:' + (100 / 150 * 100).toFixed(1) + '%"></em></span><b>' + esc(r.t) + '</b></div>').join('') + '</div>' +
        '<p class="hint">% da meta de ' + esc(p.name) + ' nos ' + nd + (nd === 1 ? ' dia' : ' dias') + ' com registro desde domingo. A linha marca 100%. Toque numa barra para ver o que foi comido.</p>';
    } else h += '<p class="empty">Nada registrado por ' + esc(p.name) + ' nesta semana ainda.</p>';
    h += '</section>';

    /* gráficos dos últimos 14 dias */
    const days = []; for (let i = 13; i >= 0; i--) days.push(addDays(t, -i));
    const lab = d => '<b>' + DSEM[fromIso(d).getDay()].charAt(0).toUpperCase() + '</b>' + d.slice(8);
    const food = days.map(d => { const f = foodOf(p, d), v = f ? f.kcal : 0; return { l: lab(d), v, g: kg, c: f ? bandCol(pct(v, kg)) : 'var(--line)', a: 'data-a="hgo" data-t="cal" data-v="registro" data-d="' + d + '"', t: dlong(d) + ': ' + (f ? nf0.format(v) + ' kcal (' + nf0.format(pct(v, kg)) + '% da meta)' : 'sem registro') }; });
    const sleep = days.map(d => { const m = sleepMin(p, d); return { l: lab(d), v: m || 0, g: sg, c: m != null ? bandCol(pct(m, sg) >= 95 ? 100 : pct(m, sg)) : 'var(--line)', a: 'data-a="sgo" data-d="' + d + '"', t: dlong(d) + ': ' + (m != null ? hm(m) : 'sem dado') }; });
    const exs = days.map(d => { const e = exOf(p, d); return { l: lab(d), v: e.min, g: 30, c: 'var(--good)', a: 'data-a="exgo" data-d="' + d + '"', t: dlong(d) + ': ' + (e.has ? nf0.format(e.min) + ' min, ' + nf0.format(e.kcal) + ' kcal' : 'sem exercício') }; });
    const wat = days.map(d => { const v = waterOf(p, d) || 0; return { l: lab(d), v, g: wg, c: CW, a: 'data-a="agua" data-p="' + p.id + '" data-d="' + d + '"', t: dlong(d) + ': ' + nf0.format(v) + ' ml' }; });
    const avg = a => { const l = a.filter(x => x.v > 0); return l.length ? l.reduce((s, x) => s + x.v, 0) / l.length : 0; };
    h += '<section class="card dc"><div class="dch">' + ic('chart', 'sm') + '<h3>Últimos 14 dias</h3><span class="bdg">toque numa barra</span></div>' +
      '<h4 class="dh4">' + ic('fork', 'sm') + ' Alimentação <small>média ' + nf0.format(avg(food)) + ' kcal · meta ' + nf0.format(kg) + '</small></h4>' + vbars(food, 'kcal') +
      '<h4 class="dh4">' + ic('moon', 'sm') + ' Sono <small>média ' + hm(avg(sleep)) + ' · meta ' + hm(sg) + '</small></h4>' + vbars(sleep, 'min') +
      '<h4 class="dh4">' + ic('run', 'sm') + ' Exercício <small>' + nf0.format(exs.reduce((s, x) => s + x.v, 0)) + ' min em 14 dias</small></h4>' + vbars(exs, 'min') +
      '<h4 class="dh4">' + ic('drop', 'sm') + ' Água <small>média ' + nf1.format(avg(wat) / 1000) + ' L · meta ' + nf1.format(wg / 1000) + ' L</small></h4>' + vbars(wat, 'ml') +
      '<p class="hint">Linha tracejada = meta. Cor da alimentação e do sono: verde perto da meta, amarelo um pouco fora, vermelho longe. Alimentação abre o Registro do dia; sono abre o dia no Sono; exercício abre o dia de exercícios; água mostra a hora de cada copo.</p></section>';

    /* cruzando os três históricos */
    const wk = []; for (let i = 0; i < 8; i++) { const s = addDays(ws, -7 * i), W = weekScores(p, s); if (!W || !W.some) continue;
      let sm = 0, sn = 0, kc = 0, kn = 0, wv = 0, wn2 = 0; for (let k = 0; k < 7; k++) { const d = addDays(s, k); if (d > t) break; const m = sleepMin(p, d); if (m != null) { sm += m; sn++; } const f = foodOf(p, d); if (f) { kc += f.kcal; kn++; } const w2 = waterOf(p, d); if (w2 != null) { wv += w2; wn2++; } }
      wk.push({ s, W, sl: sn ? sm / sn : null, kc: kn ? kc / kn : null, wa: wn2 ? wv / wn2 : null }); }
    const has = wk.some(x => x.W.all != null);
    h += '<section class="card dc"><div class="dch">' + ic('table', 'sm') + '<h3>Sono × alimentação × exercício</h3></div>';
    if (has) {
      h += '<div class="table-wrap"><table class="rtab xt"><thead><tr><th>Semana</th><th class="q">Sono</th><th class="q">kcal/dia</th><th class="q">Exerc.</th><th class="q">Água</th><th class="q">Pontos</th></tr></thead><tbody>' +
        wk.map((x, i) => { const pv = wk[i + 1]; return '<tr><td><button type="button" class="rlink" data-a="hgo" data-t="cal" data-v="registro" data-d="' + x.s + '">' + dmy(x.s) + '</button></td><td class="q">' + (x.sl != null ? hm(x.sl).replace(' min', '') : '—') + '</td><td class="q">' + (x.kc != null ? nf0.format(x.kc) : '—') + '</td><td class="q">' + nf0.format(x.W.exm) + ' min</td><td class="q">' + (x.wa != null ? nf1.format(x.wa / 1000) + ' L' : '—') + '</td><td class="q"><b>' + sc0(x.W.all) + '</b> ' + (pv ? arrow(x.W.all != null && pv.W.all != null ? x.W.all - pv.W.all : null) : '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
      /* o que o cruzamento mostra */
      const good = [], bad = [], exd = [], nex = [];
      for (let i = 1; i <= 42; i++) { const d = addDays(t, -i), f = sFood(p, d); if (f == null) continue; const m = sleepMin(p, d); if (m != null) (m >= sg * 0.95 ? good : bad).push(f); (exOf(p, d).has ? exd : nex).push(f); }
      const av2 = a => a.reduce((s, x) => s + x, 0) / a.length, ins = [];
      if (good.length >= 3 && bad.length >= 3) { const g2 = av2(good), b2 = av2(bad); ins.push('Nos dias em que dormiu a meta, a alimentação de ' + esc(p.name) + ' fez <b>' + nf0.format(g2) + '</b> pontos; nos de pouco sono, <b>' + nf0.format(b2) + '</b>' + (Math.abs(g2 - b2) >= 5 ? (g2 > b2 ? ': dormir bem ajuda a comer dentro da meta.' : ': o sono curto não piorou a comida.') : ': quase igual.')); }
      if (exd.length >= 3 && nex.length >= 3) { const a1 = av2(exd), a2 = av2(nex); ins.push('Com exercício, alimentação com <b>' + nf0.format(a1) + '</b> pontos; sem, <b>' + nf0.format(a2) + '</b>.'); }
      h += ins.length ? '<ul class="ins">' + ins.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '<p class="hint">Com mais dias registrados (sono e comida), aparece aqui o que um influencia no outro.</p>';
    } else h += '<p class="empty">Registre comida, sono e exercício para cruzar os três.</p>';
    h += '<div class="btnrow"><button type="button" class="btn sm" data-a="gocons">' + ic('cons', 'sm') + ' Consolidado</button><button type="button" class="btn sm" data-a="hgo" data-t="tab" data-v="receitas" data-k="r">' + ic('book', 'sm') + ' Receitas</button><button type="button" class="btn sm" data-a="hgo" data-t="pantry">' + ic('home', 'sm') + ' Despensa</button></div></section>';
    h += '</div>';
    return h;
  }

  /* ---------- Início › Família ---------- */
  /* v4.6: o quadro reflete a Projeção. Linhas = refeições de cada dia (as mesmas de Editar refeições); célula cheia = salva no
     calendário, contorno = na Projeção (ainda não salva), tracejada = sem nada, traço = essa refeição não existe naquele dia. */
  function planWeek(off) {
    const t = todayIso(), ws = addDays(wkStart(t), 7 * off), order = [], name = {};
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(ws, i), ms = window.mealsFor ? mealsFor(d) : MEALS.map(m => ({ id: m, n: m })), es = calOf(d), pd = window.PROJ_DAY ? PROJ_DAY(d) : null;
      ms.forEach(m => { if (order.indexOf(m.id) < 0) { order.push(m.id); name[m.id] = m.n; } });
      const st = {}; ms.forEach(m => { const sv = es.some(e => e.k === m.id), pm = pd && pd.meals && pd.meals.find(x => x.k === m.id); st[m.id] = sv ? 'sav' : pm && pm.items && pm.items.some(x => x.key || x.none) ? 'proj' : 'none'; });
      return { d, st };
    });
    const MI = k => { const i = MEALS.indexOf(k); return i >= 0 ? i : 9; }; order.sort((a, b) => MI(a) - MI(b));
    return { order, name, days, ws };
  }
  ACT.hwk = function (b) { U.hwk = (U.hwk || 0) + +b.dataset.d; if (b.dataset.d === '0') U.hwk = 0; rerender(); };
  ACT.hpgo = function (b) { const d = b.dataset.d; if (window.PROJ_GO) PROJ_GO(d); nav({ tab: 'calendario', cal: 'projecao', page: null, rid: null, alvo: null }, true); };
  function planCard() {
    const off = U.hwk || 0, G = planWeek(off), t = todayIso(), short = n => String(n || '').replace('Lanches/Outros', 'Lanche').replace('Café da manhã', 'Café');
    const miss = G.days.reduce((s, x) => s + (x.d >= t ? Object.keys(x.st).filter(k => x.st[k] === 'none').length : 0), 0);
    const cell = (x, k) => { const v = x.st[k]; if (!v) return '<span class="hc no" title="' + esc(dlong(x.d)) + ': sem ' + esc(short(G.name[k])) + '">–</span>';
      const lbl = v === 'sav' ? 'salva no calendário' : v === 'proj' ? 'na Projeção, ainda não salva' : 'sem refeição';
      return v === 'sav' || x.d < t ? '<button type="button" class="hc' + (v === 'sav' ? ' on' : v === 'proj' ? ' pj' : '') + (x.d < t ? ' past' : '') + '" data-a="hgo" data-t="cal" data-v="registro" data-d="' + x.d + '" title="' + esc(dlong(x.d) + ' · ' + short(G.name[k]) + ': ' + lbl) + '"></button>'
        : '<button type="button" class="hc' + (v === 'proj' ? ' pj' : '') + '" data-a="hpgo" data-d="' + x.d + '" title="' + esc(dlong(x.d) + ' · ' + short(G.name[k]) + ': ' + lbl) + '"></button>'; };
    const lbl = off === 0 ? 'Esta semana' : off === 1 ? 'Próxima semana' : off === -1 ? 'Semana passada' : 'Semana de ' + dmy(G.ws);
    return '<section class="card dc"><div class="dch">' + ic('cal', 'sm') + '<h3>Planejamento</h3>' + (miss ? '<span class="bdg warn">' + miss + (miss === 1 ? ' refeição sem plano' : ' refeições sem plano') + '</span>' : '<span class="bdg ok">Tudo planejado</span>') + '</div>' +
      '<div class="dnav hwn"><button type="button" class="cnav" data-a="hwk" data-d="-1" aria-label="Semana anterior">' + ic('left') + '</button><b>' + lbl + ' · ' + dmy(G.ws).slice(0, 5) + ' a ' + dmy(addDays(G.ws, 6)).slice(0, 5) + '</b><button type="button" class="cnav" data-a="hwk" data-d="1" aria-label="Próxima semana">' + ic('right') + '</button></div>' +
      '<div class="btnrow hwtd"><button type="button" class="btn sm' + (off ? ' pri' : '') + '" data-a="hwk" data-d="0">Hoje</button></div>' +
      '<div class="hgrid" style="grid-template-columns:auto repeat(7,1fr)"><span></span>' + G.days.map(x => '<span class="hd' + (x.d === t ? ' tdy' : '') + '">' + DSEM[fromIso(x.d).getDay()].slice(0, 3) + '<small>' + x.d.slice(8) + '</small></span>').join('') +
      G.order.map(k => '<span class="hm">' + esc(short(G.name[k])) + '</span>' + G.days.map(x => cell(x, k)).join('')).join('') + '</div>' +
      '<p class="hint"><i class="lgd on"></i> salva <i class="lgd pj"></i> na Projeção <i class="lgd"></i> sem nada · – não tem essa refeição no dia. Dias que passaram abrem o Registro; os de hoje em diante abrem a Projeção naquele dia.</p>' +
      '<div class="btnrow"><button type="button" class="btn sm pri" data-a="hpgo" data-d="' + (off ? G.ws : t) + '">Abrir Projeção</button></div></section>';
  }
  function familia() {
    let h = _si.apply(this, arguments);
    const box = document.createElement('div'); box.innerHTML = h;
    /* tira o que é pessoal (Equilíbrio vai para o Pessoal) e troca o planejamento pela semana de domingo a sábado */
    $$('section', box).forEach(s => { const t = (s.querySelector('h3') || {}).textContent || ''; if (/Equilíbrio da semana/.test(t)) s.remove(); else if (/^Planejamento/.test(t)) s.outerHTML = planCard(); });
    const rings = $('.rings', box);
    if (rings) {
      const A = PA(), t = todayIso(); let wf = 0, wn = 0; for (let i = 0; i < 7; i++) { const d = addDays(t, i), es = calOf(d); (window.mealsFor ? mealsFor(d) : MEALS.map(m => ({ id: m }))).forEach(m => { wn++; if (es.some(e => e.k === m.id)) wf++; }); }
      const bs = $$('.ringb', rings); if (bs[0]) bs[0].remove();
      const lv = window.V45L && V45L.soon ? V45L.soon() : [];
      rings.insertAdjacentHTML('afterbegin', '<button type="button" class="ringb" data-a="hgo" data-t="cal" data-v="projecao" aria-label="Abrir a Projeção">' + ring(pct(wf, wn), 'var(--accent)', wf + '/' + wn, 'refeições nos próximos 7 dias') + '</button>');
      const old = $$('.ringb', rings).find(b => /próximos 7 dias/.test(b.textContent) && b !== rings.firstElementChild); if (old) old.remove();
      rings.insertAdjacentHTML('beforeend', '<button type="button" class="ringb" data-a="lotes" aria-label="Validades">' + ring(lv.length ? 100 : 0, lv.length ? 'var(--warn)' : 'var(--good)', String(lv.length), lv.length === 1 ? 'lote vencendo em 2 dias' : 'lotes vencendo em 2 dias') + '</button>');
    }
    return box.innerHTML;
  }
  let _si = null;
  function screenInicio45() { return imode() === 'fam' ? familia() : pessoal(); }

  /* ---------- folhas ---------- */
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'addm') return addSheet();
    if (o && o.k === 'agua') return aguaSheet(o);
    if (o && o.k === 'sonoadd') return sonoSheet(o);
    return _ov();
  };

  window.V45 = {
    late() {
      setTabs();
      _si = screenInicio; screenInicio = screenInicio45;
      const _bs = buildShell; buildShell = function () { _bs.apply(this, arguments); fixTabs(); };
      const _r = render; render = function () { if (NAV.tab === 'add') NAV.tab = 'inicio'; const x = _r.apply(this, arguments); try { headFix(); fixTabs(); $$('#tabs button').forEach(b => { b.setAttribute('aria-current', b.dataset.t === NAV.tab || (NAV.tab === 'busca' && b.dataset.t === 'receitas') ? 'page' : 'false'); }); } catch (e) { window.__v45Err = String(e && e.stack || e); } return x; };
      /* Busca saiu da barra: a busca de Receitas e Alimentos entende também as buscas inteligentes */
      window.V45_BUSCA = true;
    }
  };

  const st = document.createElement('style');
  st.textContent = [
    '#tabs{grid-template-columns:repeat(5,1fr)}#tabs button{font-size:.6875rem!important;line-height:1.1}#tabs button span{font-size:1em!important;line-height:1.1;text-align:center;min-height:2.2em;display:flex;align-items:center}#tabs button svg{width:24px;height:24px;flex:none}',
    '#tabs button.tadd{color:var(--accent)}#tabs button.tadd svg{width:24px;height:24px;padding:6px;box-sizing:content-box;border-radius:50%;background:var(--accent);color:var(--accent-ink);margin-top:-2px}',
    '.imode{display:inline-flex}.imode button{display:flex;align-items:center;gap:5px;font-size:.9rem;padding:7px 12px}#top.famode .hpes{display:none}',
    '@media(max-width:420px){.imode button{padding:6px 8px;font-size:.82rem}.imode button svg{display:none}}',
    '.addg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}.addi{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:12px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);font:inherit;cursor:pointer}.addi svg{color:var(--accent);flex:none;margin-top:2px}.addi span{display:flex;flex-direction:column;gap:2px}.addi small{color:var(--muted);font-size:.78rem}',
    '.agrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin:8px 0}.agrow label{display:flex;flex-direction:column;gap:3px}.agrow small{color:var(--muted)}',
    '.wlst{margin-top:8px}.wli{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--line)}.wli b{width:52px;font-variant-numeric:tabular-nums}.wli span{flex:1}',
    '.scg{display:grid;grid-template-columns:120px 1fr;gap:10px;align-items:stretch}.scbig{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:14px;background:var(--soft);padding:10px;text-align:center}.scbig b{font-size:2.4rem;line-height:1}.scbig small{color:var(--muted)}.scbig span{font-size:.75rem;color:var(--muted);margin-top:4px}',
    '.scs{display:grid;grid-template-columns:1fr 1fr;gap:6px}.sca{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;text-align:left}.sca b{font-size:1.4rem;line-height:1.1}.scl{display:flex;align-items:center;gap:4px;font-size:.78rem;color:var(--muted)}',
    '.dlt{font-size:.75rem;font-weight:700}.dlt.up{color:var(--good)}.dlt.dn{color:var(--crit)}.dlt.eq{color:var(--muted)}',
    '.vb{display:grid;grid-template-columns:repeat(14,1fr);gap:3px;align-items:end;margin:4px 0 10px}.vbc{display:flex;flex-direction:column;align-items:stretch;gap:2px;border:0;background:none;padding:0;cursor:pointer;color:var(--muted);font:inherit}.vbt{position:relative;height:90px;border-radius:6px;background:var(--soft);overflow:hidden;display:flex;align-items:flex-end}.vbt i{display:block;width:100%;border-radius:5px 5px 0 0}.vbt em{position:absolute;left:0;right:0;border-top:2px dashed var(--muted);opacity:.7}.vbc small{font-size:.62rem;text-align:center;line-height:1.05;display:flex;flex-direction:column}.vbc small b{font-weight:600}.vbc:hover .vbt,.vbc:focus-visible .vbt{outline:2px solid var(--accent)}',
    '.dh4 small{font-weight:400;color:var(--muted);font-size:.78rem;margin-left:4px}.dh4{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
    '.xt td,.xt th{white-space:nowrap}.ins{margin:8px 0 0;padding-left:18px}.ins li{margin:4px 0}',
    '.hc.pj{background:transparent;border:2px solid var(--accent)}.lgd.pj{background:transparent;border:2px solid var(--accent)}.hc.no{display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:.8rem}.hwtd{justify-content:center;margin:0 0 6px}.hwn{margin:4px 0 8px}.hwn b{font-size:.9rem;text-align:center}.hd.tdy{color:var(--accent);font-weight:700}.hc.past{opacity:.75}.linkb{border:0;background:none;color:var(--accent);font:inherit;text-decoration:underline;cursor:pointer;padding:0}',
    '.hb[data-a]{cursor:pointer}.hb>b{font-size:.75rem;white-space:nowrap;margin-left:6px}',
    '.dit45 .dit2{gap:8px}.dit45 .dit2 .dim{flex:1;margin:0}.dit45 .dik{width:48px;text-align:right;flex:none}.dit45 .dgin{flex:none;width:92px}.dit45 .dgin input{width:100%}.dit45 .xbtns{display:flex;gap:4px;flex:none}.dit45 .dit1{align-items:center}.dit45 .dpl{display:block;margin-top:2px;color:var(--muted);font-size:.74rem}',
    '.dmlab{margin:0 168px 6px 12px!important;font-size:.62rem!important;line-height:1.1}.dmlab span{hyphens:manual}.nhd span{font-size:.6rem;line-height:1.05;hyphens:manual;min-width:0}.dmm .dim{margin-right:136px}.dsum small{font-size:.66rem}',
    '.hmin{display:flex;align-items:center;gap:6px}.hmin input{width:72px}.hmin span{color:var(--muted)}',
    '@media(max-width:420px){.scg{grid-template-columns:1fr}.vb{gap:2px}.vbt{height:70px}}'
  ].join('\n');
  document.head.appendChild(st);
})();
