/* ===== App 4.9.1 (fila do Julio de 14/12/2026) =====
   - Salvar receita em mais de uma refeição do dia (almoço que também vira janta): a quantidade é dividida entre as refeições;
     a primeira é o preparo (Tarefas), as outras são "mesmo preparo" (e.mp49 = { of: iid }).
   - Sobras: botão no fim da receita. Escolhe o dia/refeição em que foi feita, quanto sobrou e quando vamos comer;
     cria itens no calendário com e.sob = { of: iid, tot, pp } e gramas por pessoa (e.gp). Sobra não entra na lista de compras nem nas Tarefas.
   - Despensa no Início e no + Adicionar (o formulário de adicionar fica em plan.js).
   - Alimentos: Gerenciar categorias e Atribuir em lote, como em Receitas (categorias criadas ali ficam em D.cats.al).
   Arrastar entre refeições e dias, Comer fora e Meta com macros ficam em v45p.js e plan.js. */
(function () {
  const A = () => window.PLAN_API;
  const isA = r => !!(r && r.alim);
  const ppl = () => D.people || [];
  function shares(pids) {
    const ps = ppl().filter(p => !pids || !pids.length || pids.indexOf(p.id) >= 0);
    const tot = ps.reduce((s, p) => s + ((p.goal && p.goal.kcal) || 2000), 0) || 1;
    const o = {}; ps.forEach(p => { o[p.id] = ((p.goal && p.goal.kcal) || 2000) / tot; }); return o;
  }
  const mealsOf = d => (window.mealsFor ? mealsFor(d) : MEALS.map(m => ({ id: m, n: m })));
  const mLab = (k, d) => { const m = mealsOf(d).find(x => x.id === k); if (m) return m.n; try { return A().mLabel(k); } catch (e) { return k; } };
  const num = v => parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.'));

  /* ---------- 1. Salvar em mais de uma refeição ---------- */
  const MK = '<p class="hint" style="margin:8px 0 4px">Qual refeição?</p>';
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'rsave' && o.step !== 'dia') {
      let h = _ov.apply(this, arguments); const i = h.indexOf(MK); if (i < 0) return h;
      const tog = '<label class="chk rsm49t"><input type="checkbox" data-i="rsm49on"' + (o.ms49on ? ' checked' : '') + '><span>Mais de uma refeição neste dia (ex.: almoço que também vira janta)</span></label>';
      if (!o.ms49on) return h.slice(0, i) + tog + h.slice(i);
      const ms = o.ms49 || [];
      const list = '<p class="hint" style="margin:8px 0 4px">Marque as refeições. A quantidade da receita é dividida entre elas; o preparo fica na primeira.</p><div class="stack">' +
        MEALS.map(m => { const on = ms.indexOf(m) >= 0; return '<button type="button" class="rrow" data-a="rsm49" data-v="' + esc(m) + '" aria-pressed="' + on + '"><span class="rt">' + (on ? ic('check', 'sm') + ' ' : '<span class="cbox"></span> ') + '<span class="mdot" style="background:' + MCOL[m] + '"></span> ' + esc(m) + '</span></button>'; }).join('') + '</div>' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="rsm49ok">' + ic('check', 'sm') + ' Salvar ' + (ms.length > 1 ? 'nas ' + ms.length + ' refeições' : '') + '</button></div>';
      /* corta a lista original (do marcador até o fim da pilha de botões) */
      let j = h.indexOf('<div class="stack">', i); let depth = 0, k = j;
      for (; k < h.length; k++) { if (h.startsWith('<div', k)) depth++; else if (h.startsWith('</div>', k)) { depth--; if (!depth) { k += 6; break; } } }
      return h.slice(0, i) + tog + list + h.slice(k);
    }
    if (o && o.k === 'sob49') return sobSheet(o);
    if (o && o.k === 'lote' && o.al) return onlyAlim(true, () => _ov.apply(this, arguments).replace(/receitas/g, 'alimentos').replace(/Receitas/g, 'Alimentos').replace(/receita/g, 'alimento').replace(/Buscar alimento/g, 'Buscar alimento'));
    if (o && o.k === 'lote') return onlyAlim(false, () => _ov.apply(this, arguments));
    if (o && o.k === 'cats' && o.al && !o.rid) return onlyAlim(true, () => _ov.apply(this, arguments).replace(/ receitas</g, ' alimentos<').replace(/ receita</g, ' alimento<').replace('Para mudar a categoria de uma receita, abra a receita', 'Para mudar a categoria de um alimento, abra o alimento ou use Atribuir em lote'));
    return _ov.apply(this, arguments);
  };
  INP.rsm49on = function (t) { const o = U.ov; if (!o) return; o.ms49on = t.checked; if (t.checked && !(o.ms49 && o.ms49.length)) o.ms49 = ['Almoço', 'Janta']; renderOv(); };
  ACT.rsm49 = function (b) { const o = U.ov; o.ms49 = o.ms49 || []; const v = b.dataset.v, k = o.ms49.indexOf(v); if (k >= 0) o.ms49.splice(k, 1); else o.ms49.push(v); renderOv(); };
  ACT.rsm49ok = function () {
    const o = U.ov; if (!o) return; const ms = MEALS.filter(m => (o.ms49 || []).indexOf(m) >= 0);
    if (!ms.length) { toast('Marque pelo menos uma refeição.'); return; }
    if (ms.length === 1) { ACT.rstipo({ dataset: { v: ms[0] } }); return; }
    const s0 = o.snap || {}, n = ms.length, first = {};
    ms.forEach((m, idx) => {
      const before = {}; Object.keys(D.cal).forEach(d => D.cal[d].forEach(e => { if (e.iid) before[e.iid] = 1; }));
      const o2 = Object.assign({}, o, { snap: Object.assign({}, s0) }); if (s0.a > 0) o2.snap.a = Math.round(s0.a / n * 100) / 100; if (idx) o2.fz49 = false;
      U.ov = o2; ACT.rstipo({ dataset: { v: m } });
      Object.keys(D.cal).forEach(d => D.cal[d].forEach(e => { if (!e.iid || before[e.iid] || e.id !== o.rid) return; if (!idx) first[d] = e.iid; else if (first[d]) e.mp49 = { of: first[d] }; }));
    });
    save(); U.ov = null; rerender();
    toast((s0.vt || 'Receita') + ' salva em ' + ms.join(' e ') + ' (' + dlong(o.date) + '). Um preparo só; a quantidade foi dividida.');
  };

  /* ---------- 2. Sobras ---------- */
  const _rf = rfootHTML;
  rfootHTML = function () {
    const h = _rf.apply(this, arguments); if (!h) return h;
    return h.replace(/<\/div>$/, '<button type="button" class="rbtn sob49b" data-a="sob49">' + ic('box', 'sm') + ' Sobras</button></div>');
  };
  function srcList(rid) {
    const t = todayIso(), from = addDays(t, -7), to = addDays(t, 3), out = [];
    Object.keys(D.cal).forEach(d => { if (d < from || d > to) return; D.cal[d].forEach((e, i) => { if (e.id === rid && !e.sob) out.push({ d, i, e }); }); });
    return out.sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : MEALS.indexOf(b.e.k) - MEALS.indexOf(a.e.k));
  }
  function nextMeal(d, k) {
    const ms = mealsOf(d).map(m => m.id).filter(x => x !== 'Lanches/Outros'), i = ms.indexOf(k);
    if (i >= 0 && i < ms.length - 1) return { d, k: ms[i + 1] };
    const d2 = addDays(d, 1), m2 = mealsOf(d2).map(m => m.id).filter(x => x !== 'Café da manhã' && x !== 'Lanches/Outros');
    return { d: d2, k: m2[0] || 'Almoço' };
  }
  const sobOf = (rid, iid) => { const out = []; Object.keys(D.cal).forEach(d => D.cal[d].forEach(e => { if (e.id === rid && e.sob && e.sob.of && e.sob.of === iid) out.push({ d, e }); })); return out.sort((a, b) => a.d < b.d ? -1 : 1); };
  ACT.sob49 = function () {
    const rid = NAV.rid, L = srcList(rid), t = todayIso(); if (!R(rid)) return;
    const s = L.find(x => x.d <= t) || L[0], o = { k: 'sob49', rid, src: s ? s.d + '|' + s.i : '', g: '', rows: [], who: ppl().map(p => p.id) };
    if (s) { const nm = nextMeal(s.d, s.e.k); o.rows = [{ d: nm.d, k: nm.k, g: '' }]; } else o.rows = [{ d: t, k: 'Janta', g: '' }];
    setOv(o);
  };
  function srcOf(o) { if (!o.src) return null; const p = o.src.split('|'), e = (D.cal[p[0]] || [])[+p[1]]; return e && e.id === o.rid ? { d: p[0], i: +p[1], e } : null; }
  function sobSheet(o) {
    const r = R(o.rid); if (!r) return sheet('Sobras', '<p class="empty">Receita não encontrada.</p>', true);
    const L = srcList(o.rid), S = srcOf(o);
    if (!L.length) return sheet('Sobras · ' + (r.family || r.title), '<p>Esta receita não está salva no calendário nos últimos 7 dias.</p><p class="hint">Primeiro toque em <b>Salvar receita</b> (escolhe o dia e a refeição em que foi feita). Depois volte aqui e toque em <b>Sobras</b>.</p>', true);
    const nm = x => { const e = x.e; return mLab(e.k, x.d) + ', ' + dlong(x.d) + (e.vl && e.vl !== (r.family || r.title) ? ' · ' + e.vl : ''); };
    const old = S && S.e.iid ? sobOf(o.rid, S.e.iid) : [];
    const tot = o.rows.reduce((a, x) => a + (num(x.g) || 0), 0), G = num(o.g) || 0;
    const mopt = (d, k) => { const ms = mealsOf(d); if (!ms.some(m => m.id === k)) ms.push({ id: k, n: mLab(k, d) }); return ms.map(m => '<option value="' + esc(m.id) + '"' + (m.id === k ? ' selected' : '') + '>' + esc(m.n) + '</option>').join(''); };
    return sheet('Sobras · ' + (r.family || r.title),
      '<label class="lab" for="sbsrc">Feita em</label><select id="sbsrc" class="inp" data-i="sb49src">' + L.map(x => '<option value="' + x.d + '|' + x.i + '"' + (S && S.d === x.d && S.i === x.i ? ' selected' : '') + '>' + esc(nm(x)) + '</option>').join('') + '</select>' +
      '<label class="lab" for="sbg">Quanto sobrou (gramas)</label><input id="sbg" class="inp" type="text" inputmode="decimal" data-i="sb49g" value="' + esc(o.g) + '" placeholder="ex.: 600" autocomplete="off">' +
      (ppl().length > 1 ? '<p class="hint" style="margin:10px 0 4px">Quem vai comer</p><div class="chips">' + ppl().map(p => '<button type="button" class="chip' + (o.who.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="sb49who" data-v="' + p.id + '">' + esc(p.name) + '</button>').join('') + '</div>' : '') +
      '<h4 style="margin-top:12px">Quando vamos comer</h4><div class="sb49rows">' +
      o.rows.map((x, n) => '<div class="sb49r"><input class="inp" type="date" data-i="sb49rd" data-n="' + n + '" value="' + x.d + '"><select class="inp" data-i="sb49rk" data-n="' + n + '">' + mopt(x.d, x.k) + '</select><input class="inp sb49gr" type="text" inputmode="decimal" data-i="sb49rg" data-n="' + n + '" value="' + esc(x.g) + '" placeholder="' + (o.rows.length === 1 ? 'tudo' : 'g') + '" aria-label="Gramas nesta refeição">' + (o.rows.length > 1 ? '<button type="button" class="iconb sm" data-a="sb49rm" data-n="' + n + '" aria-label="Tirar esta refeição">' + ic('trash', 'sm') + '</button>' : '') + '</div>').join('') + '</div>' +
      '<div class="btnrow"><button type="button" class="btn sm" data-a="sb49add">' + ic('plus', 'sm') + ' Dividir em mais uma refeição</button></div>' +
      '<p class="hint" id="sb49sum">' + sumTxt(o, G, tot) + '</p>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="sb49ok">' + ic('check', 'sm') + ' Planejar as sobras</button></div>' +
      (old.length ? '<h4>Sobras já planejadas desta receita</h4><div class="stack">' + old.map(x => '<div class="rrow" style="cursor:default"><span class="rt">' + esc(mLab(x.e.k, x.d)) + ', ' + dlong(x.d) + '</span><span class="rs">' + Math.round(x.e.sob.tot || 0) + ' g <button type="button" class="linkb" data-a="sb49del" data-d="' + x.d + '" data-iid="' + esc(x.e.iid) + '">apagar</button></span></div>').join('') + '</div>' : '') +
      '<p class="hint">A sobra entra no calendário com as gramas de cada pessoa (pela meta de calorias). Não entra na lista de compras nem nas Tarefas, porque já está pronta.</p>');
  }
  function sumTxt(o, G, tot) {
    if (!(G > 0)) return 'Digite quanto sobrou.';
    if (o.rows.length === 1 && !(num(o.rows[0].g) > 0)) return 'Os ' + Math.round(G) + ' g vão para uma refeição.';
    const left = G - tot; return 'Planejado ' + Math.round(tot) + ' de ' + Math.round(G) + ' g' + (Math.abs(left) >= 1 ? (left > 0 ? ' (faltam ' + Math.round(left) + ' g; vão para a última refeição)' : ' (passou ' + Math.round(-left) + ' g)') : '') + '.';
  }
  const refreshSum = () => { const o = U.ov, el = $('#sb49sum'); if (o && el) el.textContent = sumTxt(o, num(o.g) || 0, o.rows.reduce((a, x) => a + (num(x.g) || 0), 0)); };
  INP.sb49src = function (t) { const o = U.ov; o.src = t.value; const S = srcOf(o); if (S && o.rows.length === 1) { const nm = nextMeal(S.d, S.e.k); o.rows[0].d = nm.d; o.rows[0].k = nm.k; } renderOv(); };
  INP.sb49g = function (t) { U.ov.g = t.value; refreshSum(); };
  INP.sb49rd = function (t) { const x = U.ov.rows[+t.dataset.n]; if (x && t.value) { x.d = t.value; renderOv(); } };
  INP.sb49rk = function (t) { const x = U.ov.rows[+t.dataset.n]; if (x) x.k = t.value; };
  INP.sb49rg = function (t) { const x = U.ov.rows[+t.dataset.n]; if (x) x.g = t.value; refreshSum(); };
  const keepVals = () => { const o = U.ov, g = $('#sbg'); if (g) o.g = g.value; $$('#layer [data-i="sb49rg"]').forEach(i => { const x = o.rows[+i.dataset.n]; if (x) x.g = i.value; }); };
  ACT.sb49who = function (b) { keepVals(); const o = U.ov, v = b.dataset.v, k = o.who.indexOf(v); if (k >= 0) { if (o.who.length > 1) o.who.splice(k, 1); } else o.who.push(v); renderOv(); };
  ACT.sb49add = function () {
    keepVals(); const o = U.ov, last = o.rows[o.rows.length - 1], nm = nextMeal(last.d, last.k), G = num(o.g) || 0;
    o.rows.push({ d: nm.d, k: nm.k, g: '' });
    if (G > 0) { const each = Math.round(G / o.rows.length); o.rows.forEach((x, k) => { x.g = String(k === o.rows.length - 1 ? Math.round(G - each * (o.rows.length - 1)) : each); }); }
    renderOv();
  };
  ACT.sb49rm = function (b) { keepVals(); U.ov.rows.splice(+b.dataset.n, 1); renderOv(); };
  ACT.sb49del = function (b) { const a = D.cal[b.dataset.d] || [], k = a.findIndex(e => e.iid === b.dataset.iid); if (k >= 0) a.splice(k, 1); if (!a.length) delete D.cal[b.dataset.d]; save(); renderOv(); rerender(); toast('Sobra apagada do calendário.'); };
  ACT.sb49ok = function () {
    keepVals(); const o = U.ov, S = srcOf(o), G = num(o.g) || 0;
    if (!S) { toast('Escolha em que dia a receita foi feita.'); return; }
    if (!(G > 0)) { toast('Digite quanto sobrou, em gramas.'); return; }
    if (!S.e.iid) S.e.iid = newIid();
    let rows = o.rows.map(x => ({ d: x.d, k: x.k, g: num(x.g) || 0 })).filter(x => x.d && x.k);
    if (!rows.length) { toast('Escolha quando vamos comer.'); return; }
    if (rows.length === 1 && !(rows[0].g > 0)) rows[0].g = G;
    const tot = rows.reduce((a, x) => a + x.g, 0); if (tot < G - 0.5) rows[rows.length - 1].g += G - tot;
    rows = rows.filter(x => x.g > 0);
    const sh = shares(o.who), np = Object.keys(sh).length, e0 = S.e;
    rows.forEach(x => {
      const gp = {}; Object.keys(sh).forEach(pid => { gp[pid] = Math.max(5, Math.round(x.g * sh[pid] / 5) * 5); });
      const e = { k: x.k, id: o.rid, iid: newIid(), gp, sob: { of: e0.iid, tot: Math.round(x.g), pp: Math.round(x.g / Math.max(1, np)), d: S.d } };
      ['v', 'vl', 'vt', 'o', 'od', 'm', 'x', 'cu', 'ch'].forEach(k => { if (e0[k] != null) e[k] = JSON.parse(JSON.stringify(e0[k])); });
      if (o.who.length < ppl().length) e.who = o.who.slice();
      (D.cal[x.d] = D.cal[x.d] || []).push(e);
    });
    save(); U.ov = null; rerender();
    toast('Sobras planejadas: ' + rows.map(x => Math.round(x.g) + ' g em ' + mLab(x.k, x.d) + ' (' + dlong(x.d) + ')').join('; ') + '.');
  };

  /* ---------- 3. Despensa: atalho no Início (v40.js) e no + Adicionar (v45.js) ---------- */

  /* ---------- 4. Alimentos: Gerenciar categorias e Atribuir em lote ---------- */
  function onlyAlim(al, fn) {
    const all = RECIPES.slice(); RECIPES.length = 0; all.filter(r => al ? isA(r) : !isA(r)).forEach(r => RECIPES.push(r));
    try { return fn(); } finally { RECIPES.length = 0; all.forEach(r => RECIPES.push(r)); }
  }
  const alCats = () => { const C = catsData(); if (!Array.isArray(C.al)) C.al = []; return C.al; };
  const _ltall = ACT.ltall; ACT.ltall = function () { const o = U.ov, a = arguments, t = this; return onlyAlim(!!(o && o.al), () => _ltall.apply(t, a)); };
  const _ltsrc = INP.ltsrc; if (_ltsrc) INP.ltsrc = function () { const o = U.ov, a = arguments, t = this; return onlyAlim(!!(o && o.al), () => _ltsrc.apply(t, a)); };
  const _ltq = INP.ltq; if (_ltq) INP.ltq = function () { const o = U.ov, a = arguments, t = this; return onlyAlim(!!(o && o.al), () => _ltq.apply(t, a)); };
  const _ltfc = INP.ltfc; if (_ltfc) INP.ltfc = function () { const o = U.ov, a = arguments, t = this; return onlyAlim(!!(o && o.al), () => _ltfc.apply(t, a)); };
  const _ltrec = ACT.ltrec; ACT.ltrec = function () { const o = U.ov, a = arguments, t = this; return onlyAlim(!!(o && o.al), () => _ltrec.apply(t, a)); };
  const _ltnone = ACT.ltnone; ACT.ltnone = function () { const o = U.ov, a = arguments, t = this; return onlyAlim(!!(o && o.al), () => _ltnone.apply(t, a)); };
  ACT.alcatman = function () { setOv({ k: 'cats', al: 1 }); };
  ACT.alcatlote = function () { setOv({ k: 'lote', al: 1 }); };
  const _cn = ACT.catnew;
  ACT.catnew = function () {
    const o = U.ov, al = !!(o && o.al && !o.rid), nm = al ? cleanCatName(($('#catnew') || {}).value) : '', before = al ? catsData().list.length : 0;
    const res = _cn.apply(this, arguments);
    if (al && catsData().list.length > before) { const l = alCats(); if (l.indexOf(nm) < 0) l.push(nm); save(); }
    return res;
  };
  function installSR() {
    const _sr = screenReceitas;
    screenReceitas = function () {
      let h = _sr.apply(this, arguments);
      if (NAV.tab !== 'receitas') return h;
      const al = NAV.ak === 'a', C = catsData(), L = alCats().filter(c => cidx(C.list, c) >= 0);
      if (al && !NAV.cat && h.indexOf('class="cgrid"') >= 0) {
        /* categorias novas criadas em Alimentos aparecem mesmo vazias */
        L.forEach(c => { if (h.indexOf('data-c="' + esc(c) + '"') < 0) { const n = RECIPES.filter(r => isA(r) && inCat(r, c)).length; h = h.replace(/(<div class="cgrid">[\s\S]*?)(<\/div>)/, '$1<button type="button" class="ccard" data-a="cat" data-c="' + esc(c) + '"><span class="ct">' + esc(c) + '</span><span class="cs">' + n + (n === 1 ? ' alimento' : ' alimentos') + '</span></button>$2'); } });
        const btns = '<div class="btnrow"><button type="button" class="btn" data-a="alcatman">' + ic('tag', 'sm') + ' Gerenciar categorias</button></div><div class="btnrow"><button type="button" class="btn" data-a="alcatlote">' + ic('check', 'sm') + ' Atribuir em lote</button></div>';
        const mk = '<p class="hint">Alimentos são coisas', k = h.indexOf(mk);
        h = k >= 0 ? h.slice(0, k) + btns + h.slice(k) : h + btns;
      } else if (!al && !NAV.cat) {
        /* do lado das receitas, some a categoria criada em Alimentos que não tem receita */
        L.forEach(c => { if (!RECIPES.some(r => !isA(r) && inCat(r, c))) h = h.replace(new RegExp('<button type="button" class="ccard" data-a="cat" data-c="' + esc(c).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '">.*?</button>'), ''); });
      }
      return h;
    };
  }

  /* ---------- ligar ---------- */
  const _late = window.V45 && V45.late;
  if (window.V45) V45.late = function () { try { _late && _late.apply(this, arguments); } catch (e) { window.__v491e = String(e); } installSR(); };
  else installSR();

  const st = document.createElement('style');
  st.textContent = [
    '.pml.pout{opacity:.92}.pml.pout .pmh b{text-decoration:line-through;text-decoration-thickness:1px;opacity:.7}.pouttag{font-size:.72rem;font-weight:700;color:var(--accent);background:var(--soft);border-radius:999px;padding:2px 8px;margin-left:4px}',
    '.pouth{font-size:.8rem;color:var(--muted,#777);margin:4px 0 6px;padding:8px 10px;border:1px dashed var(--line);border-radius:8px}',
    '.iconb.pmout.on{background:var(--accent);color:var(--accent-ink,#fff);border-radius:8px}',
    '.ptm91{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ptm91 label{display:flex;flex-direction:column;gap:3px;font-size:.82rem}.ptm91 small{opacity:.65}',
    '.sb49r{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1.2fr) 72px auto;gap:6px;align-items:center;margin-bottom:6px}.sb49r .inp{min-width:0}',
    '.rsm49t{margin:10px 0 2px}.sob49b{margin-left:auto}',
    '.pgrid .pmh{flex-wrap:wrap;row-gap:2px}.pgrid .pmh .iconb.sm{flex:none}'
  ].join('\n');
  document.head.appendChild(st);
})();
