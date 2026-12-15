/* ===== App 4.5 — parte P: Projeção (Planejamento) =====
   - Item 13: o alerta de estouro da refeição abre "Ajustar refeição": uma coluna por pessoa (gramas pelas metas de cada um), cadeado por item,
     "Ajustar automaticamente" recalcula só os itens destravados. Guarda x.gp = { pid: gramas } e x.g = soma (a família toda).
   - Item 15: "Copiar" no fim de cada refeição: marca os itens, escolhe dia e refeição, e repete como no Google Agenda (ou "próximos N dias").
   - Item 16: segurar e arrastar muda a ordem dos itens dentro da refeição (celular e computador); tocar e soltar continua abrindo o menu.
   - Item 17: "Limpar" ao lado de cada recalcular: item, refeição e dia (em cima e embaixo do dia).
   - REP45: a tela de repetição (também usada na lista de compras). */
(function () {
  const A = () => window.PLAN_API;
  const g0 = v => nf0.format(Math.round(v || 0));
  const MSH = ['Café', 'Almoço', 'Janta', 'Lanche'];

  /* ---------- repetição estilo Google Agenda ---------- */
  const WD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const REPT = [['none', 'Não se repete'], ['day', 'Todo dia'], ['week', 'Toda semana'], ['month', 'Todo mês'], ['year', 'Todo ano'], ['custom', 'Personalizado…']];
  function repNew(extra) { return Object.assign({ t: 'none', n: 1, u: 'w', wd: [], end: 'never', until: '', count: 10 }, extra || {}); }
  function repHTML(r, ctx, extraTypes) {
    const types = (extraTypes || []).concat(REPT);
    let h = '<label class="lab">Repetição</label><div class="chips repc">' + types.map(t => '<button type="button" class="chip' + (r.t === t[0] ? ' on' : '') + '" data-a="rept" data-c="' + ctx + '" data-v="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    if (r.t === 'nd') h += '<div class="reprow"><span>Copiar para os próximos</span><input class="inp sm" type="number" min="1" max="60" value="' + (r.nd || 6) + '" data-i="repf" data-c="' + ctx + '" data-f="nd"><span>dias</span></div>';
    if (r.t === 'custom') {
      h += '<div class="reprow"><span>A cada</span><input class="inp sm" type="number" min="1" max="99" value="' + r.n + '" data-i="repf" data-c="' + ctx + '" data-f="n"><select class="inp sm" data-i="repf" data-c="' + ctx + '" data-f="u">' + [['d', 'dia(s)'], ['w', 'semana(s)'], ['m', 'mês(es)'], ['y', 'ano(s)']].map(u => '<option value="' + u[0] + '"' + (r.u === u[0] ? ' selected' : '') + '>' + u[1] + '</option>').join('') + '</select></div>';
      if (r.u === 'w') h += '<div class="reprow"><span>Repetir:</span><span class="wdb">' + WD.map((w, i) => '<button type="button" class="wdc' + (r.wd.indexOf(i) >= 0 ? ' on' : '') + '" data-a="repwd" data-c="' + ctx + '" data-v="' + i + '" aria-label="' + DSEM[i] + '">' + w + '</button>').join('') + '</span></div>';
    }
    if (r.t !== 'none' && r.t !== 'nd' && r.t !== 'each') {
      h += '<label class="lab">Termina</label><div class="repend">' +
        '<label class="chk"><input type="radio" name="re' + ctx + '" data-i="repf" data-c="' + ctx + '" data-f="end" value="never"' + (r.end === 'never' ? ' checked' : '') + '><span>Nunca' + (ctx === 'pc' ? ' <small class="hint">(o app copia até 90 dias)</small>' : '') + '</span></label>' +
        '<label class="chk"><input type="radio" name="re' + ctx + '" data-i="repf" data-c="' + ctx + '" data-f="end" value="date"' + (r.end === 'date' ? ' checked' : '') + '><span>Em</span></label><input class="inp sm" type="date" value="' + (r.until || '') + '" data-i="repf" data-c="' + ctx + '" data-f="until">' +
        '<label class="chk"><input type="radio" name="re' + ctx + '" data-i="repf" data-c="' + ctx + '" data-f="end" value="count"' + (r.end === 'count' ? ' checked' : '') + '><span>Após</span></label><span class="reprow"><input class="inp sm" type="number" min="1" max="365" value="' + r.count + '" data-i="repf" data-c="' + ctx + '" data-f="count"><span>ocorrências</span></span></div>';
    }
    return h;
  }
  function addM(d, n) { const f = fromIso(d), day = f.getDate(); f.setDate(1); f.setMonth(f.getMonth() + n); const last = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate(); f.setDate(Math.min(day, last)); return iso(f); }
  /* datas a partir de start (inclusive), no máximo até horizon dias */
  function repDates(start, r, horizon) {
    horizon = horizon || 90; const lim = addDays(start, horizon), out = [];
    const endOk = (d, k) => (r.end === 'date' && r.until ? d <= r.until : true) && (r.end === 'count' ? k < (r.count || 1) : true) && d <= lim;
    if (r.t === 'none') return [start];
    if (r.t === 'nd') { for (let i = 0; i < (r.nd || 1); i++) out.push(addDays(start, i)); return out; }
    let k = 0, d = start, guard = 0;
    const push = x => { if (endOk(x, k)) { out.push(x); k++; return true; } return false; };
    if (r.t === 'day' || (r.t === 'custom' && r.u === 'd')) { const st = r.t === 'day' ? 1 : Math.max(1, r.n); while (guard++ < 800 && push(d)) d = addDays(d, st); return out; }
    if (r.t === 'month' || (r.t === 'custom' && r.u === 'm')) { const st = r.t === 'month' ? 1 : Math.max(1, r.n); let i = 0; while (guard++ < 400 && push(addM(start, i * st))) i++; return out; }
    if (r.t === 'year' || (r.t === 'custom' && r.u === 'y')) { const st = r.t === 'year' ? 1 : Math.max(1, r.n); let i = 0; while (guard++ < 50 && push(addM(start, 12 * i * st))) i++; return out; }
    /* semanas */
    const st = r.t === 'week' ? 1 : Math.max(1, r.n), wds = r.t === 'custom' && r.wd.length ? r.wd.slice().sort() : [fromIso(start).getDay()];
    const ws0 = addDays(start, -fromIso(start).getDay());
    for (let w = 0; guard++ < 400; w += st) { const ws = addDays(ws0, 7 * w); let stop = false; for (const x of wds) { const dd = addDays(ws, x); if (dd < start) continue; if (!push(dd)) { stop = true; break; } } if (stop || ws > lim) break; }
    return out;
  }
  function repLabel(r) {
    if (!r || r.t === 'none') return 'não se repete';
    if (r.t === 'nd') return 'próximos ' + r.nd + ' dias';
    if (r.t === 'each') return 'em toda compra';
    const base = r.t === 'day' ? 'todo dia' : r.t === 'week' ? 'toda semana' : r.t === 'month' ? 'todo mês' : r.t === 'year' ? 'todo ano' : 'a cada ' + r.n + ' ' + ({ d: 'dia(s)', w: 'semana(s)', m: 'mês(es)', y: 'ano(s)' })[r.u] + (r.u === 'w' && r.wd.length ? ' (' + r.wd.map(i => DSEM[i]).join(', ') + ')' : '');
    return base + (r.end === 'date' && r.until ? ' até ' + dmy(r.until) : r.end === 'count' ? ', ' + r.count + ' vezes' : '');
  }
  const repOf = c => (U.ov && U.ov.rep && U.ov.repc === c ? U.ov.rep : U.ov && U.ov['rep_' + c]);
  ACT.rept = function (b) { const r = repOf(b.dataset.c); if (!r) return; r.t = b.dataset.v; if (r.t === 'custom' && !r.wd.length) r.wd = [fromIso(U.ov.d || todayIso()).getDay()]; if (r.t === 'nd' && !r.nd) r.nd = 6; keepForm(); renderOv(); };
  ACT.repwd = function (b) { const r = repOf(b.dataset.c), v = +b.dataset.v, k = r.wd.indexOf(v); if (k >= 0) r.wd.splice(k, 1); else r.wd.push(v); keepForm(); renderOv(); };
  INP.repf = function (t) { const r = repOf(t.dataset.c); if (!r) return; const f = t.dataset.f; if (t.type === 'radio') { if (t.checked) r[f] = t.value; return; } r[f] = /^(n|count|nd)$/.test(f) ? Math.max(1, parseInt(t.value, 10) || 1) : t.value; if (f === 'u') { keepForm(); renderOv(); } };
  document.addEventListener('change', e => { const t = e.target; if (t && t.dataset && t.dataset.i === 'repf' && t.tagName === 'SELECT') INP.repf(t); });
  function keepForm() { const o = U.ov; if (o && o.k === 'pcopy') readCopy(o); if (window.V45S && V45S.keep) V45S.keep(); }
  window.REP45 = { html: repHTML, dates: repDates, label: repLabel, make: repNew };

  /* ---------- Limpar e recalcular ---------- */
  ACT.pclri = function (b) { const i = +b.dataset.i, j = +b.dataset.j, n = +b.dataset.n, m = A().curPlan()[i].meals[j], x = m.items[n]; if (!x) return;
    if (x.extra || x.a || A().miOf(m.k) === 3) m.items.splice(n, 1); else { x.key = null; delete x.none; delete x.g; delete x.gp; delete x.gpk; delete x.lk; }
    A().touch(i); save(); rerender(); };
  ACT.pclrm = function (b) { const i = +b.dataset.i, j = +b.dataset.j, m = A().curPlan()[i].meals[j]; m.items = []; A().touch(i); save(); rerender(); toast(A().mLabel(m.k) + ' limpo.'); };
  ACT.pclrd = function (b) { const i = +b.dataset.i, pd = A().curPlan()[i]; pd.meals.forEach(m => { m.items = []; }); A().touch(i); save(); rerender(); toast('Dia ' + dlong(pd.date) + ' limpo.'); };
  ACT.pregd = function (b) { const i = +b.dataset.i, plan = A().curPlan(), pd = plan[i]; pd.meals.forEach((m, j) => { m.items = []; const ctx = A().ctxFor(plan, i); pd.meals[j] = A().genMeal(A().miOf(m.k), pd.date, ctx, m.k); }); A().touch(i); save(); rerender(); };
  /* troca de item apaga o ajuste por pessoa que era do item antigo */
  ['ppset', 'pswap2', 'pmregen'].forEach(nm => { const f = ACT[nm]; if (!f) return; ACT[nm] = function () { const r = f.apply(this, arguments); try { A().curPlan().forEach(pd => pd.meals.forEach(m => m.items.forEach(x => { if (x.gpk && x.gpk !== x.key) { delete x.gp; delete x.gpk; delete x.g; delete x.lk; } }))); } catch (e) {} return r; }; });

  /* ---------- botões novos na tela da Projeção ---------- */
  const btn = (a, attrs, icn, label, cls) => '<button type="button" class="iconb sm' + (cls ? ' ' + cls : '') + '" data-a="' + a + '"' + attrs + ' aria-label="' + esc(label) + '" title="' + esc(label) + '">' + ic(icn, 'sm') + '</button>';
  function decorateProj(html) {
    const box = document.createElement('div'); box.innerHTML = html;
    /* item: limpar ao lado do sortear */
    $$('[data-a="pswap2"]', box).forEach(b => { const d = b.dataset; b.insertAdjacentHTML('afterend', btn('pclri', ' data-i="' + d.i + '" data-j="' + d.j + '" data-n="' + d.n + '"', 'broom', 'Limpar este item')); const pit = b.closest('.pit'); if (pit) { pit.dataset.ij = d.i + ',' + d.j; pit.dataset.n = d.n; pit.classList.add('pdrag'); } });
    /* refeição: limpar ao lado do gerar de novo; Copiar e Limpar no fim */
    $$('[data-a="pmregen"]', box).forEach(b => {
      const d = b.dataset, at = ' data-i="' + d.i + '" data-j="' + d.j + '"';
      b.insertAdjacentHTML('afterend', btn('pclrm', at, 'broom', 'Limpar a refeição'));
      const cell = b.closest('.pc'); if (!cell) return;
      cell.insertAdjacentHTML('beforeend', '<div class="pmf"><button type="button" class="btn sm" data-a="pcopy"' + at + '>' + ic('copy', 'sm') + ' Copiar</button><button type="button" class="btn sm" data-a="pajust"' + at + '>' + ic('lock', 'sm') + ' Ajustar</button>' + '<button type="button" class="btn sm" data-a="pmregen"' + at + '>' + ic('swap', 'sm') + ' Recalcular</button><button type="button" class="btn sm" data-a="pclrm"' + at + '>' + ic('broom', 'sm') + ' Limpar</button></div>');
      const al = $('.palert', cell); if (al) { al.setAttribute('data-a', 'pajust'); al.setAttribute('data-i', d.i); al.setAttribute('data-j', d.j); al.setAttribute('role', 'button'); al.setAttribute('tabindex', '0'); al.classList.add('palink'); al.insertAdjacentHTML('beforeend', '<b class="paj">Ajustar ›</b>'); }
    });
    /* dia: recalcular e limpar em cima e embaixo */
    $$('.pdh [data-a="pmedit"]', box).forEach((b, i) => { b.insertAdjacentHTML('beforebegin', btn('pregd', ' data-i="' + i + '"', 'swap', 'Gerar o dia de novo') + btn('pclrd', ' data-i="' + i + '"', 'broom', 'Limpar o dia')); });
    $$('.pdf', box).forEach(f => { const s = f.querySelector('[data-a="pacc2"]'); const i = s ? s.dataset.i : ''; f.insertAdjacentHTML('beforeend', '<div class="pmf"><button type="button" class="btn sm" data-a="pregd" data-i="' + i + '">' + ic('swap', 'sm') + ' Recalcular o dia</button><button type="button" class="btn sm" data-a="pclrd" data-i="' + i + '">' + ic('broom', 'sm') + ' Limpar o dia</button></div>'); });
    const hint = $('.hint', box); if (hint && /Toque na letra/.test(hint.textContent)) hint.insertAdjacentHTML('beforeend', ' ' + ic('broom', 'sm') + ' limpa (item, refeição ou dia). Segure um item e arraste para mudar a ordem. "Copiar" no fim da refeição leva os itens para outros dias.');
    return box.innerHTML;
  }

  /* ---------- Copiar refeição ---------- */
  ACT.pcopy = function (b) {
    const i = +b.dataset.i, j = +b.dataset.j, pd = A().curPlan()[i], m = pd.meals[j];
    const items = m.items.map((x, n) => ({ n, x, it: x.key && A().byKey(x.key) })).filter(z => z.it);
    if (!items.length) { toast('A refeição está vazia.'); return; }
    setOv({ k: 'pcopy', i, j, sel: items.map(z => z.n), d: addDays(pd.date, 1), mk: m.k, rep: repNew({ t: 'nd', nd: 6 }), repc: 'pc' });
  };
  function readCopy(o) { const d = ($('#pcd') || {}).value; if (d) o.d = d; const mk = ($('#pcm') || {}).value; if (mk) o.mk = mk; o.sel = $$('#layer input[data-pci]').filter(c => c.checked).map(c => +c.dataset.pci); }
  ACT.pcsel = function () { readCopy(U.ov); };
  INP.pcd = function () { readCopy(U.ov); renderOv(); };
  function copySheet(o) {
    const pd = A().curPlan()[o.i], m = pd && pd.meals[o.j]; if (!m) return sheet('Copiar', '<p class="empty">Refeição não encontrada.</p>', true);
    const ms = A().dayMeals(o.d), dates = repDates(o.d, o.rep, 90);
    return sheet('Copiar ' + A().mLabel(m.k) + ' de ' + dlong(pd.date),
      '<p class="hint">Marque o que vai copiar (dá para levar só uma parte).</p><div class="stack pcl">' + m.items.map((x, n) => { const it = x.key && A().byKey(x.key); return it ? '<label class="chk"><input type="checkbox" data-pci="' + n + '" data-a="pcsel"' + (o.sel.indexOf(n) >= 0 ? ' checked' : '') + '><span>' + esc(it.label) + '</span></label>' : ''; }).join('') + '</div>' +
      '<div class="agrow"><label><small>A partir do dia</small><input id="pcd" class="inp" type="date" value="' + o.d + '" data-i="pcd"></label><label><small>Na refeição</small><select id="pcm" class="inp">' + ms.map(x => '<option value="' + esc(x.id) + '"' + (x.id === o.mk ? ' selected' : '') + '>' + esc(x.n) + '</option>').join('') + '</select></label></div>' +
      repHTML(o.rep, 'pc', [['nd', 'Próximos N dias']]) +
      '<p class="hint">' + dates.length + (dates.length === 1 ? ' dia' : ' dias') + (dates.length ? ': ' + dates.slice(0, 8).map(dmy).join(', ') + (dates.length > 8 ? '…' : '') : '') + '. Copiando a refeição toda, ela fica igual no destino; copiando só uma parte, cada item entra no lugar do que tem o mesmo papel (P, C ou G). Dias que estão na Projeção recebem os itens nela; os outros vão direto para o calendário.</p>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="pcok">' + ic('copy', 'sm') + ' Copiar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
  }
  ACT.pcok = function () {
    const o = U.ov; readCopy(o); const plan = A().curPlan(), src = plan[o.i].meals[o.j], xs = o.sel.map(n => src.items[n]).filter(x => x && x.key);
    if (!xs.length) { toast('Marque pelo menos um item.'); return; }
    const dates = repDates(o.d, o.rep, 90).filter(d => !(d === plan[o.i].date && o.mk === src.k)); let np = 0, nc = 0;
    dates.forEach(d => {
      const k = plan.findIndex(pd => pd.date === d);
      const clone = x => { const c = JSON.parse(JSON.stringify(x)); delete c.none; return c; };
      if (k >= 0) {
        const pd = plan[k]; let m = pd.meals.find(y => y.k === o.mk); if (!m) { m = { k: o.mk, items: [] }; pd.meals.push(m); }
        const full = xs.length === src.items.filter(x => x.key).length;
        if (full) m.items = xs.map(clone);
        else { const done = []; m.items = m.items.filter(y => y.key || y.none);
          xs.forEach(x => { let at = m.items.findIndex(y => y.key === x.key); if (at < 0) at = m.items.findIndex(y => done.indexOf(y) < 0 && y.slot === x.slot && !y.extra); const c = clone(x); if (at >= 0) m.items[at] = c; else m.items.push(c); done.push(c); }); }
        A().touch(k); np++;
      } else {
        const es = A().ents({ date: d, meals: [{ k: o.mk, items: xs.map(clone) }] }).map(e => Object.assign(e, { k: o.mk, cp: 1 }));
        D.cal[d] = calOf(d).filter(e => !(e.k === o.mk && es.some(z => z.id === e.id && (z.s || '') === (e.s || '')))).concat(es); nc++;
      }
    });
    try { window.V45_AFTERSAVE && V45_AFTERSAVE(dates.filter(d => plan.findIndex(pd => pd.date === d) < 0)); } catch (e) {}
    save(); U.ov = null; rerender();
    toast(xs.length + (xs.length === 1 ? ' item copiado' : ' itens copiados') + ' para ' + (np + nc) + (np + nc === 1 ? ' dia' : ' dias') + (nc ? ' (' + nc + ' direto no calendário)' : '') + '.');
  };

  /* ---------- Ajustar refeição por pessoa ---------- */
  const people = () => (D.people || []).filter(p => p.goal && Number(p.goal.kcal) > 0);
  function mealTargets(pd, m, p) { const sh = A().shareOf(m.k, pd.meals.map(y => y.k)); const o = {}; ['kcal', 'prot', 'carb', 'fat'].forEach(k => { o[k] = (Number(p.goal[k]) || 0) * sh; }); return o; }
  function initGrams(pd, m) {
    const G = A().famGoal(), ps = people(), sum = ps.reduce((s, p) => s + Number(p.goal.kcal), 0) || 1, mi = A().miOf(m.k);
    const P2 = G ? A().portions(m.items.filter(y => y.key), mi, G, A().shareOf(m.k, pd.meals.map(y => y.k))) : [];
    return m.items.map(x => { if (!x.key) return null; if (x.gp && x.gpk === x.key) return Object.assign({}, x.gp); const q = P2.find(z => z.x === x), tot = q ? q.g : 0, o = {}, inW = p => !x.who || !x.who.length || x.who.indexOf(p.id) >= 0, sw = ps.filter(inW).reduce((s, p) => s + Number(p.goal.kcal), 0) || sum; ps.forEach(p => { o[p.id] = inW(p) ? Math.round(tot * Number(p.goal.kcal) / sw) : 0; }); return o; });
  }
  /* mínimos quadrados com gramas ≥ 0, pelo gradiente projetado */
  function solve(nut, g0s, locked, T) {
    const K = ['kcal', 'prot', 'carb', 'fat'], W = { kcal: 1.2, prot: 1, carb: 0.6, fat: 0.6 }, n = nut.length, g = g0s.slice();
    const free = g.map((x, i) => !locked[i] && nut[i] && nut[i].kcal > 0);
    if (!free.some(Boolean)) return g;
    const tot = () => { const o = { kcal: 0, prot: 0, carb: 0, fat: 0 }; for (let i = 0; i < n; i++) if (nut[i]) K.forEach(k => { o[k] += (nut[i][k] || 0) * g[i] / 100; }); return o; };
    /* ponto de partida: as mesmas proporções, escaladas para as calorias da meta; o ajuste mexe pouco a partir dele (fica parecido com um prato de verdade) */
    { const t0 = tot(), fixedK = g.reduce((s2, x, i) => s2 + (!free[i] && nut[i] ? (nut[i].kcal || 0) * x / 100 : 0), 0), freeK = t0.kcal - fixedK, f = freeK > 0 && T.kcal > fixedK ? (T.kcal - fixedK) / freeK : 1; for (let i = 0; i < n; i++) if (free[i]) g[i] = g[i] * f; }
    const base = g.slice(), LAM = 0.12, sc = base.map(x => Math.max(x, 30));
    let L = 0; for (let i = 0; i < n; i++) if (free[i]) { K.forEach(k => { if (T[k] > 0) L += 2 * W[k] * Math.pow((nut[i][k] || 0) / 100 / T[k], 2) * n; }); L += 2 * LAM / (sc[i] * sc[i]); }
    const step = L > 0 ? 1 / L : 1;
    for (let it = 0; it < 3000; it++) {
      const t = tot(), grad = new Array(n).fill(0);
      K.forEach(k => { if (!(T[k] > 0)) return; let e = (t[k] - T[k]) / T[k]; if (k === 'prot' && e > 0) e *= 0.3; for (let i = 0; i < n; i++) if (free[i]) grad[i] += 2 * W[k] * e * (nut[i][k] || 0) / 100 / T[k]; });
      for (let i = 0; i < n; i++) if (free[i]) grad[i] += 2 * LAM * (g[i] - base[i]) / (sc[i] * sc[i]);
      let ch = 0; for (let i = 0; i < n; i++) if (free[i]) { const ng = Math.max(0, Math.min(800, g[i] - step * grad[i])); ch += Math.abs(ng - g[i]); g[i] = ng; }
      if (ch < 0.01) break;
    }
    /* v4.6: as calorias da refeição ficam na meta (as macros seguem as proporções que der) */
    { const t1 = tot(), fixedK = g.reduce((s2, x, i) => s2 + (!free[i] && nut[i] ? (nut[i].kcal || 0) * x / 100 : 0), 0), freeK = t1.kcal - fixedK;
      if (T.kcal > 0 && freeK > 0 && T.kcal > fixedK) { const f = (T.kcal - fixedK) / freeK; if (f > 1.1 || f < 0.9) for (let i = 0; i < n; i++) if (free[i]) g[i] = Math.min(900, g[i] * f); } }
    return g.map((x, i) => (free[i] ? Math.round(x / 5) * 5 : x));
  }
  ACT.pajust = function (b) {
    const i = +b.dataset.i, j = +b.dataset.j, pd = A().curPlan()[i], m = pd.meals[j];
    if (!people().length) { toast('Cadastre as metas da família em Metas.'); return; }
    if (!m.items.some(x => x.key)) { toast('A refeição está vazia.'); return; }
    setOv({ k: 'pajust', i, j, gp: initGrams(pd, m), lk: m.items.map(x => !!x.lk), lkc: m.items.map(x => Object.assign({}, x.lkc || {})) });
  };
  ACT.pajlk = function (b) { const o = U.ov, n = +b.dataset.n; readAdj(o); o.lk[n] = !o.lk[n]; renderOv(); };
  ACT.pajlkc = function (b) { const o = U.ov, n = +b.dataset.n, pid = b.dataset.p; readAdj(o); o.lkc[n] = o.lkc[n] || {}; o.lkc[n][pid] = !o.lkc[n][pid]; renderOv(); };
  /* falta de macro: sugere um alimento que cobre e põe na refeição com um toque */
  ACT.pajaddp = function (b) {
    const o = U.ov; readAdj(o); const pd = A().curPlan()[o.i], m = pd.meals[o.j], key = b.dataset.k;
    m.items.push({ key, extra: 1 }); const ps = people(), gp = {}; ps.forEach(p => { gp[p.id] = 0; }); gp[b.dataset.p] = +b.dataset.g || 0;
    o.gp.push(gp); o.lk.push(false); o.lkc.push({}); A().touch(o.i); save(); renderOv(); toast('Acrescentado à refeição. Toque em Ajustar automaticamente para redistribuir, ou ajuste os gramas.');
  };
  function readAdj(o) { $$('#layer input[data-ajn]').forEach(inp => { const n = +inp.dataset.ajn, pid = inp.dataset.p, v = parseFloat(String(inp.value).replace(',', '.')); if (o.gp[n] && isFinite(v) && v >= 0) o.gp[n][pid] = Math.round(v); }); }
  INP.ajg = function (t) { const o = U.ov; readAdj(o); const ft = $('#ajfoot'); if (ft) { const pd = A().curPlan()[o.i], m = pd.meals[o.j]; ft.innerHTML = adjFoot(o, pd, m); } };
  ACT.pajauto = function () {
    const o = U.ov; readAdj(o); const pd = A().curPlan()[o.i], m = pd.meals[o.j];
    const nut = m.items.map(x => (x.key ? A().nutOf(x.key, x.snap && x.sk === x.key ? x.snap : null) : null));
    people().forEach(p => {
      const T = mealTargets(pd, m, p), g = m.items.map((x, n) => (o.gp[n] ? o.gp[n][p.id] || 0 : 0));
      const lk = m.items.map((x, n) => !!(o.lk[n] || (o.lkc[n] && o.lkc[n][p.id]) || (x.who && x.who.length && x.who.indexOf(p.id) < 0)));
      const start = g.map((v, n) => (m.items[n].who && m.items[n].who.length && m.items[n].who.indexOf(p.id) < 0 ? 0 : lk[n] || !nut[n] ? v : Math.max(v, 30)));
      const res = solve(nut, start, lk, T);
      res.forEach((v, n) => { if (o.gp[n]) o.gp[n][p.id] = v; });
    });
    renderOv(); toast('Quantidades recalculadas pelas metas de cada um' + (o.lk.some(Boolean) ? ' (itens travados ficaram iguais).' : '.'));
  };
  ACT.pajok = function () {
    const o = U.ov; readAdj(o); const plan = A().curPlan(), pd = plan[o.i], m = pd.meals[o.j];
    m.items.forEach((x, n) => { if (!x.key || !o.gp[n]) return; x.gp = Object.assign({}, o.gp[n]); x.gpk = x.key; x.gsum = Object.keys(x.gp).reduce((s, k) => s + (x.gp[k] || 0), 0); const B = A().basis(A().famGoal()), G = A().famGoal(); x.g = B && G ? x.gsum / G.n : x.gsum; if (o.lk[n]) x.lk = 1; else delete x.lk; const c = o.lkc[n] || {}; if (Object.keys(c).some(k => c[k])) x.lkc = c; else delete x.lkc; });
    A().touch(o.i); save(); U.ov = null; rerender(); toast('Quantidades por pessoa salvas. Ao salvar o dia, elas aparecem no Registro de cada um.');
  };
  ACT.pajreset = function () { const o = U.ov, pd = A().curPlan()[o.i], m = pd.meals[o.j]; m.items.forEach(x => { delete x.gp; delete x.gpk; delete x.g; delete x.lk; delete x.lkc; delete x.gsum; }); A().touch(o.i); save(); U.ov = null; rerender(); toast('Voltou à sugestão do app.'); };
  function adjFoot(o, pd, m) {
    const ps = people(), nut = m.items.map(x => (x.key ? A().nutOf(x.key, x.snap && x.sk === x.key ? x.snap : null) : null));
    const band = pc => (pc >= 90 && pc <= 110 ? 'g' : pc >= 75 && pc <= 125 ? 'y' : 'r');
    return ps.map(p => { const T = mealTargets(pd, m, p), t = { kcal: 0, prot: 0, carb: 0, fat: 0 }; m.items.forEach((x, n) => { if (!nut[n] || !o.gp[n]) return; Object.keys(t).forEach(k => { t[k] += (nut[n][k] || 0) * (o.gp[n][p.id] || 0) / 100; }); });
      const cell = k => { const pc = T[k] > 0 ? t[k] / T[k] * 100 : 0; return '<span class="nb' + band(pc) + '">' + (k === 'kcal' ? g0(t.kcal) + ' kcal · ' : '') + g0(pc) + '%</span>'; };
      return '<div class="ajr"><b>' + esc(p.name) + '</b>' + cell('kcal') + '<span>P ' + cell('prot') + '</span><span>C ' + cell('carb') + '</span><span>G ' + cell('fat') + '</span></div>' + gapHTML(p, T, t, m); }).join('');
  }
  /* o que falta (proteína primeiro) e 3 alimentos que cobrem, para pôr na refeição ou comer em outra hora do dia */
  function gapHTML(p, T, t, m) {
    const gap = { prot: T.prot - t.prot, carb: T.carb - t.carb }, rp = T.prot > 0 ? t.prot / T.prot : 1, rc = T.carb > 0 ? t.carb / T.carb : 1;
    const k = rp < 0.85 && gap.prot > 5 ? 'prot' : rc < 0.8 && gap.carb > 10 ? 'carb' : null; if (!k) return '';
    const have = m.items.map(x => x.key), API = A();
    const bad = /tempero|molho|caldo|farinha|fermento|whey|gelatina|sal |p[oó] de|amido|ess[eê]ncia/i;
    const opts = API.items().filter(it => !it.simple && have.indexOf(it.key) < 0 && !bad.test((it.label || '') + ' ')).map(it => { const n = API.nutOf(it.key); if (!n || !(n.kcal > 0)) return null; const dn = (n[k] || 0) / 100; if (dn < (k === 'prot' ? 0.12 : 0.12)) return null;
      if (k === 'prot' && (n.fat || 0) > (n.prot || 0) * 0.9) return null; const g = Math.round(Math.min(250, gap[k] / dn) / 5) * 5; return { it, g, sc: (n[k] * 4) / n.kcal + Math.random() * 0.1 }; }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 10).sort(() => Math.random() - 0.5).slice(0, 3);
    if (!opts.length) return '';
    return '<div class="ajgap">Falta ' + g0(gap[k]) + ' g de ' + (k === 'prot' ? 'proteína' : 'carboidrato') + ' para ' + esc(p.name) + '. Ponha na refeição ou coma em outra hora do dia: ' +
      opts.map(o => '<button type="button" class="kopt" data-a="pajaddp" data-k="' + esc(o.it.key) + '" data-p="' + p.id + '" data-g="' + o.g + '">+ ' + esc(o.it.short || o.it.label) + ' ' + o.g + ' g</button>').join('') + '</div>';
  }
  function adjSheet(o) {
    const pd = A().curPlan()[o.i], m = pd && pd.meals[o.j]; if (!m) return sheet('Ajustar', '', true); if (!o.lkc) o.lkc = m.items.map(() => ({})); while (o.lkc.length < m.items.length) o.lkc.push({});
    const ps = people();
    const head = '<tr><th>Item</th><th></th>' + ps.map(p => '<th class="q">' + esc(p.name) + '<small>' + g0(mealTargets(pd, m, p).kcal) + ' kcal</small></th>').join('') + '</tr>';
    const rows = m.items.map((x, n) => { const it = x.key && A().byKey(x.key); if (!it) return '';
      return '<tr' + (o.lk[n] ? ' class="lkd"' : '') + '><td>' + esc(it.short || it.label) + '</td><td><button type="button" class="lkb' + (o.lk[n] ? ' on' : '') + '" data-a="pajlk" data-n="' + n + '" aria-pressed="' + !!o.lk[n] + '" title="' + (o.lk[n] ? 'Destravar' : 'Travar: mantém a quantidade ao reajustar') + '">' + (o.lk[n] ? '🔒' : '🔓') + '</button></td>' +
        ps.map(p => { const cl = o.lkc[n] && o.lkc[n][p.id]; return '<td class="q' + (cl ? ' lkc' : '') + '"><div class="ajc"><input class="inp sm ajin" type="text" inputmode="numeric" value="' + g0(o.gp[n] ? o.gp[n][p.id] : 0) + '" data-i="ajg" data-ajn="' + n + '" data-p="' + p.id + '" aria-label="Gramas de ' + esc(it.short || it.label) + ' para ' + esc(p.name) + '">' +
          '<button type="button" class="lkc1' + (cl ? ' on' : '') + '" data-a="pajlkc" data-n="' + n + '" data-p="' + p.id + '" aria-pressed="' + !!cl + '" title="' + (cl ? 'Destravar só para ' : 'Travar só para ') + esc(p.name) + '">' + (cl ? '🔒' : '🔓') + '</button></div></td>'; }).join('') + '</tr>'; }).join('');
    return sheet('Ajustar ' + A().mLabel(m.k) + ' · ' + dlong(pd.date),
      '<p class="hint">Gramas de cada item para cada pessoa. Toque num número para digitar. O cadeado da linha trava o item para todos; o cadeado pequeno de cada número trava só aquela pessoa. O travado mantém a quantidade quando você toca em Ajustar automaticamente. Ao salvar, a Projeção mostra a soma da família. A meta da refeição é a fatia do dia de cada um (café 25%, almoço 35%, janta 30%, lanche 10%).</p>' +
      '<div class="table-wrap"><table class="rtab ajt"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>' +
      '<div id="ajfoot" class="ajf">' + adjFoot(o, pd, m) + '</div>' +
      '<div class="btnrow"><button type="button" class="btn" data-a="pajauto">' + ic('swap', 'sm') + ' Ajustar automaticamente</button><button type="button" class="btn pri" data-a="pajok">' + ic('check', 'sm') + ' Salvar</button><button type="button" class="btn" data-a="pajreset">Voltar à sugestão</button></div>');
  }

  /* ---------- segurar e arrastar ----------
     4.9.1: arrasta para outra posição na mesma refeição, para outra refeição do mesmo dia ou para outro dia.
     Perto da borda da grade ela rola de lado (outros dias); perto do topo ou do fim da tela, a página rola. */
  let DR = null;
  const isTouchEv = e => e.pointerType === 'touch' || e.pointerType === 'pen';
  document.addEventListener('pointerdown', e => {
    const pit = e.target.closest && e.target.closest('.pgrid .pit.pdrag'); if (!pit || e.button > 0) return;
    if (e.target.closest('[data-a="pswap2"],[data-a="pclri"],[data-a="ppick"],input')) return;
    DR = { pit, x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, id: e.pointerId, on: false, t: setTimeout(() => { if (DR && !DR.moved) startDrag(); }, isTouchEv(e) ? 380 : 250) };
  });
  const mealIJ = pml => { const b = pml && pml.querySelector('.pmh [data-i][data-j]'); return b ? [+b.dataset.i, +b.dataset.j] : null; };
  function startDrag() {
    if (!DR) return; DR.on = true; const p = DR.pit, r = p.getBoundingClientRect(); p.classList.add('dragging'); document.body.classList.add('pdragon');
    DR.sibs = $$('.pit.pdrag', p.parentElement).filter(s => s.dataset.ij === p.dataset.ij); DR.from = DR.sibs.indexOf(p); DR.to = DR.from;
    DR.src = p.closest('.pml'); DR.tgt = DR.src; DR.grid = p.closest('.pgrid');
    const g = p.cloneNode(true); g.classList.add('pghost'); g.classList.remove('dragging'); g.style.width = r.width + 'px'; g.style.left = r.left + 'px'; g.style.top = r.top + 'px'; document.body.appendChild(g);
    DR.ghost = g; DR.ox = DR.x - r.left; DR.oy = DR.y - r.top;
    try { navigator.vibrate && navigator.vibrate(15); } catch (e) {}
    DR.raf = requestAnimationFrame(autoScroll);
  }
  function autoScroll() {
    if (!DR || !DR.on) return;
    const vh = innerHeight, y = DR.cy, x = DR.cx, ed = 56;
    if (y < ed) scrollBy(0, -Math.ceil((ed - y) / 4)); else if (y > vh - ed) scrollBy(0, Math.ceil((y - (vh - ed)) / 4));
    const gr = DR.grid; if (gr && gr.scrollWidth > gr.clientWidth + 2) { const r = gr.getBoundingClientRect(); if (x < r.left + ed) gr.scrollLeft -= Math.ceil((r.left + ed - x) / 3); else if (x > r.right - ed) gr.scrollLeft += Math.ceil((x - (r.right - ed)) / 3); }
    track();
    DR.raf = requestAnimationFrame(autoScroll);
  }
  function track() {
    const d = DR; if (!d || !d.on) return;
    d.ghost.style.left = (d.cx - d.ox) + 'px'; d.ghost.style.top = (d.cy - d.oy) + 'px';
    const el = document.elementFromPoint(d.cx, d.cy), pml = el && el.closest && el.closest('.pgrid .pml');
    $$('.pml.pdropm').forEach(m => { if (m !== pml) m.classList.remove('pdropm'); });
    d.sibs.forEach(s => s.classList.remove('dropa', 'dropb'));
    d.tgt = pml || null;
    if (!pml) return;
    if (pml !== d.src) { pml.classList.add('pdropm'); return; }
    const mids = d.sibs.map(s => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
    let to = 0; mids.forEach((m, k) => { if (d.sibs[k] !== d.pit && d.cy > m) to = k + (k >= d.from ? 0 : 1); }); if (d.cy <= Math.min.apply(null, mids)) to = 0;
    to = Math.max(0, Math.min(d.sibs.length - 1, to)); d.to = to;
    d.sibs.forEach((s, k) => { s.classList.toggle('dropb', k === to && to < d.from); s.classList.toggle('dropa', k === to && to > d.from); });
  }
  document.addEventListener('pointermove', e => {
    if (!DR) return;
    if (!DR.on) { if (Math.abs(e.clientX - DR.x) + Math.abs(e.clientY - DR.y) > 8) { clearTimeout(DR.t); DR = null; } return; }
    e.preventDefault(); DR.moved = true; DR.cx = e.clientX; DR.cy = e.clientY; track();
  }, { passive: false });
  document.addEventListener('touchmove', e => { if (DR && DR.on) { e.preventDefault(); const t = e.touches[0]; if (t) { DR.cx = t.clientX; DR.cy = t.clientY; } } }, { passive: false });
  function endDrag(cancel) {
    if (!DR) return; clearTimeout(DR.t); const d = DR; DR = null;
    if (!d.on) return;
    cancelAnimationFrame(d.raf); if (d.ghost && d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    document.body.classList.remove('pdragon'); d.pit.classList.remove('dragging'); d.pit.style.transform = ''; d.sibs.forEach(s => s.classList.remove('dropa', 'dropb')); $$('.pml.pdropm').forEach(m => m.classList.remove('pdropm'));
    window.__pjNoClick = Date.now();
    if (cancel || !d.tgt) return;
    const ij = d.pit.dataset.ij.split(',').map(Number), plan = A().curPlan(), m = plan[ij[0]].meals[ij[1]];
    if (d.tgt !== d.src) { moveTo(ij, +d.pit.dataset.n, mealIJ(d.tgt)); return; }
    if (d.to === d.from) return;
    const ns = d.sibs.map(s => +s.dataset.n), order = ns.slice(); const mv = order.splice(d.from, 1)[0]; order.splice(d.to, 0, mv);
    const items = m.items.slice(), keep = items.filter((x, k) => ns.indexOf(k) < 0); m.items = order.map(k => items[k]).concat(keep);
    A().touch(ij[0]); save(); rerender(); toast('Ordem mudada.');
  }
  /* leva o item n da refeição ij para a refeição tj (pode ser outro dia) */
  function moveTo(ij, n, tj) {
    if (!tj) return; const plan = A().curPlan(), sd = plan[ij[0]], td = plan[tj[0]]; if (!sd || !td) return;
    const sm = sd.meals[ij[1]], tm = td.meals[tj[1]], x = sm && sm.items[n]; if (!x || !tm || !x.key) return;
    if (tm.out) { toast(A().mLabel(tm.k) + ' está marcada como comer fora. Toque na sacola dela para voltar a comer em casa.'); return; }
    sm.items.splice(n, 1);
    ['gp', 'gpk', 'gsum', 'lk', 'lkc'].forEach(k => { delete x[k]; });
    const smi = A().miOf(sm.k), tmi = A().miOf(tm.k);
    if (tmi === 3) x.slot = '*'; else if (x.slot === '*') { const it = A().byKey(x.key); x.slot = (it && A().rolesOf(A().metaOf(it))[0]) || 'C'; }
    const k = tm.items.findIndex(y => !y.key && (y.none || y.slot === x.slot));
    if (k >= 0) { tm.items.splice(k, 1, x); if (!tm.items.some((y, q) => q !== k && y.key)) delete x.extra; }
    else { if (tm.items.some(y => y.key)) { x.extra = 1; delete x.a; } else delete x.extra; tm.items.push(x); }
    if (smi === 3 && !sm.items.some(y => y.key)) sm.items = [];
    A().touch(ij[0]); if (tj[0] !== ij[0]) A().touch(tj[0]); save(); rerender();
    const it = A().byKey(x.key);
    toast((it ? it.short : 'Item') + ' foi para ' + A().mLabel(tm.k) + (td.date !== sd.date ? ', ' + dlong(td.date) : '') + '.');
  }
  window.PJ_MOVE = moveTo;
  document.addEventListener('pointerup', () => endDrag(false));
  document.addEventListener('pointercancel', () => endDrag(true));
  document.addEventListener('click', e => { if (window.__pjNoClick && Date.now() - window.__pjNoClick < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.pgrid .pit.pdrag')) e.preventDefault(); });

  /* ---------- ligar ---------- */
  const _ov = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 'pcopy') return copySheet(o); if (o && o.k === 'pajust') return adjSheet(o); return _ov(); };
  const _sp = screenProjecao;
  screenProjecao = function () { const h = _sp.apply(this, arguments); try { return decorateProj(h); } catch (e) { window.__v45Err = String(e && e.stack || e); return h; } };

  const st = document.createElement('style');
  st.textContent = [
    '.pmf{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:6px 0 2px;border-top:1px dashed var(--line);margin-top:4px}.pmf .btn{padding:4px 8px;font-size:.78rem}',
    '.palink{cursor:pointer}.palink .paj{margin-left:auto;white-space:nowrap;color:var(--accent);font-size:.78rem}.palert.palink{display:flex;gap:6px;align-items:flex-start}',
    '.pghost{position:fixed;z-index:9999;pointer-events:none;background:var(--surface);box-shadow:0 10px 26px rgba(0,0,0,.3);border-radius:8px;opacity:.95;transform:rotate(-1.5deg)}.pit.dragging{opacity:.35}.pml.pdropm{outline:2px dashed var(--accent);outline-offset:2px;border-radius:10px;background:color-mix(in srgb,var(--accent) 8%,transparent)}',
    '.pit.pdrag{touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.pit.dragging{position:relative;z-index:5;background:var(--surface);box-shadow:0 6px 18px rgba(0,0,0,.25);border-radius:8px;opacity:.35}.pdragon,.pdragon *{cursor:grabbing!important}.pit.dropb{box-shadow:inset 0 3px 0 var(--accent)}.pit.dropa{box-shadow:inset 0 -3px 0 var(--accent)}',
    '.repc .chip{font-size:.8rem}.reprow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:6px 0}.reprow .inp.sm{width:72px}.reprow select.inp.sm{width:auto}.repend{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center}.repend .reprow{margin:0}',
    '.wdb{display:flex;gap:4px}.wdc{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:.8rem;cursor:pointer}.wdc.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}',
    '.pcl .chk{padding:4px 0}',
    '.ajt th small{display:block;font-weight:400;color:var(--muted);font-size:.7rem}.ajt td{vertical-align:middle}.ajin{width:64px;text-align:right}.ajt tr.lkd td{background:color-mix(in srgb,var(--accent) 8%,transparent)}',
    '.ajf{display:flex;flex-direction:column;gap:4px;margin:8px 0}.ajr{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:.8rem;align-items:baseline}.ajr b{min-width:70px}.ajr .nbg{color:#2f855a}.ajr .nby{color:#b7791f}.ajr .nbr{color:#c53030}'
  ].join('\n');
  document.head.appendChild(st);
})();
