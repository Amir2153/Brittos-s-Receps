/* ===== App 4.5 — parte L: Validade, armazenamento e sobras de lote (itens 1 e 14 da fila do Julio) =====
   - No fim de cada cartão de receita: "Como armazenar" e "Dias de validade" (padrão por receita, editável em D.val[id]),
     botão "Fiz hoje" e o histórico dos lotes (feito → vence, quanto rendeu, quanto ainda resta).
   - Lote (D.lotes[id] = {rid, v, d, g, dias, vence, pids}): ao registrar que fez, ou ao salvar no planejamento um dia com
     ricota ou iogurte, o app distribui o que sobra nos lanches, a começar pelo próprio dia, até acabar antes de vencer,
     dividido entre as pessoas pela meta de calorias de cada uma (e.gp por pessoa, e.sob no calendário). */
(function () {
  const num = v => { const n = parseFloat(String(v == null ? '' : v).trim().replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : NaN; };
  const LANCHE = 'Lanches/Outros';
  /* padrões: rendimento de um lote típico (garrafa de 2 L de leite) e validade */
  const DEF = {
    iogurte: { lote: 1, g: 2000, dias: 7, arm: 'Geladeira, em pote de vidro com tampa fechada. Sirva com colher limpa e seca. Separe 2 colheres como fermento para o próximo lote.' },
    ricota: { lote: 1, g: 400, dias: 4, arm: 'Geladeira, em pote fechado com papel-toalha por baixo para puxar o soro; troque o papel no 2º dia. O soro pode ir na massa do pão.' },
    'ricota/paneer': { lote: 1, g: 350, dias: 4, arm: 'Geladeira, em pote fechado coberto de água fria; troque a água todo dia.' },
    pao: { lote: 1, g: 900, dias: 3, arm: 'Temperatura ambiente, em saco fechado ou pano. Fatiado, no freezer até 3 meses (torre direto do congelado).' },
    paosirio: { lote: 1, g: 500, dias: 2, arm: 'Saco fechado em temperatura ambiente; freezer até 2 meses.' },
    paodequeijo: { g: 600, dias: 2, arm: 'Assado: pote fechado, 2 dias. Cru e boleado: freezer até 3 meses, assa direto do congelado.' },
    rocambole: { lote: 1, g: 1500, dias: 3, arm: 'Geladeira, embrulhado em papel-manteiga dentro de pote fechado. Aquecer 8 a 10 min no forno a 180 °C.' }
  };
  const GEN = { dias: 3, arm: 'Geladeira, em pote com tampa fechada. Esfrie antes de tampar (até 2 horas fora da geladeira).' };
  const ALIM_ARM = { dias: 0, arm: '' };
  function DV() { if (!D.val || typeof D.val !== 'object') D.val = {}; return D.val; }
  function DL() { if (!D.lotes || typeof D.lotes !== 'object') D.lotes = {}; return D.lotes; }
  function defOf(rid, v) { return DEF[rid + '/' + v] || DEF[rid] || null; }
  function valOf(r, v) {
    const own = DV()[r.id] || {}, df = defOf(r.id, v) || (r.alim ? ALIM_ARM : GEN);
    return { arm: own.arm != null && own.arm !== '' ? own.arm : df.arm, dias: own.dias > 0 ? +own.dias : df.dias, own: !!(own.arm || own.dias) };
  }
  const isLoteRecipe = rid => !!(defOf(rid) && defOf(rid).lote);
  const people = () => (D.people || []);
  function shares(pids) {
    const ps = people().filter(p => !pids || !pids.length || pids.indexOf(p.id) >= 0);
    const tot = ps.reduce((s, p) => s + ((p.goal && p.goal.kcal) || 2000), 0) || 1;
    const o = {}; ps.forEach(p => { o[p.id] = ((p.goal && p.goal.kcal) || 2000) / tot; }); return o;
  }
  const gpSum = e => (e.gp ? Object.keys(e.gp).reduce((s, k) => s + (+e.gp[k] || 0), 0) : 0);
  /* quanto já está planejado (fora as sobras automáticas) */
  function usedPlanned(L) {
    let u = 0;
    for (let d = L.d; d < L.vence; d = addDays(d, 1)) (D.cal[d] || []).forEach(e => { if (e.id === L.rid && !(e.sob && e.sob.lid)) u += gpSum(e); });
    return u;
  }
  function eaten(L) { /* registrado no diário de consumo */
    let u = 0; Object.keys(D.log || {}).forEach(k => { const d = k.slice(k.indexOf('|') + 1); if (d < L.d || d >= L.vence) return; (D.log[k].items || []).forEach(it => { if (it.rid === L.rid && it.g > 0) u += it.g; }); }); return u;
  }
  function restOf(L) {
    const t = todayIso(); let u = 0;
    for (let d = L.d; d < L.vence && d < t; d = addDays(d, 1)) (D.cal[d] || []).forEach(e => { if (e.id === L.rid) u += gpSum(e); });
    return Math.max(0, L.g - Math.max(u, eaten(L)));
  }
  /* espalha a sobra nos lanches, do dia do lote até a véspera do vencimento */
  function distribute(L) {
    Object.keys(D.cal).forEach(d => { const a = D.cal[d]; if (!a) return; const b = a.filter(e => !(e.sob && e.sob.lid === L.id)); if (b.length !== a.length) { if (b.length) D.cal[d] = b; else delete D.cal[d]; } });
    const t = todayIso(), from = L.d > t ? L.d : t; if (from >= L.vence) return 0;
    let left = L.g - usedPlanned(L); if (left < 20) return 0;
    const days = []; for (let d = from; d < L.vence; d = addDays(d, 1)) days.push(d);
    const sh = shares(L.pids), per = left / days.length;
    days.forEach(d => {
      const gp = {}; Object.keys(sh).forEach(pid => { gp[pid] = Math.max(5, Math.round(per * sh[pid] / 5) * 5); });
      const e = { k: LANCHE, id: L.rid, pj: 1, gp, sob: { lid: L.id, tot: Math.round(per), pp: Math.round(per / Math.max(1, Object.keys(sh).length)) } };
      if (L.v) { const r = R(L.rid), v = r && r.variants && r.variants.find(z => z.id === L.v); e.v = L.v; if (v) { e.vl = v.label; e.vt = (r.family || r.title) + ' · ' + v.label; } }
      (D.cal[d] = D.cal[d] || []).push(e);
    });
    return left;
  }
  function newLote(rid, v, d, g, dias, pids) {
    const L = { id: 'lt' + Date.now().toString(36) + Math.floor(Math.random() * 99), rid, v: v || '', d, g: Math.round(g), dias, vence: addDays(d, dias), pids: pids || null, at: Date.now() };
    DL()[L.id] = L; return L;
  }
  /* ao salvar dias no planejamento: ricota/iogurte num dia sem lote vira lote daquele dia */
  window.V45_AFTERSAVE = function (dates) {
    try {
      (dates || []).forEach(d => {
        const ids = Array.from(new Set((D.cal[d] || []).filter(e => !(e.sob && e.sob.lid) && isLoteRecipe(e.id)).map(e => e.id + '|' + (e.v || ''))));
        ids.forEach(x => {
          const [rid, v] = x.split('|');
          let L = Object.keys(DL()).map(k => DL()[k]).find(l => l && l.rid === rid && l.d <= d && l.vence > d);
          if (!L) { const df = defOf(rid, v), val = valOf(R(rid), v); L = newLote(rid, v, d, df.g, val.dias); L.auto = 1; }
          distribute(L);
        });
      });
      save();
    } catch (e) { window.__v45Err = String(e && e.stack || e); }
  };

  /* ---------- cartão da receita ---------- */
  function lotesOf(rid) { return Object.keys(DL()).map(k => DL()[k]).filter(l => l && l.rid === rid).sort((a, b) => (a.d < b.d ? 1 : -1)); }
  function secHTML(r) {
    const st = window.S && S[r.id], v = r.variants ? (st && st.v) || '' : '', val = valOf(r, v), ls = lotesOf(r.id).slice(0, 6), t = todayIso();
    if (r.alim && !val.arm && !ls.length) return '<div class="card val45"><h3>' + ic('hourglass', 'sm') + ' Validade e armazenamento</h3><p class="hint">Sem dados de armazenamento. <button type="button" class="linkb" data-a="valed" data-id="' + r.id + '">Acrescentar</button></p></div>';
    return '<div class="card val45"><h3>' + ic('hourglass', 'sm') + ' Validade e armazenamento</h3>' +
      '<dl class="vdl"><dt>Como armazenar</dt><dd>' + esc(val.arm) + '</dd><dt>Dias de validade</dt><dd><b>' + val.dias + (val.dias === 1 ? ' dia' : ' dias') + '</b>' + (val.own ? '' : ' <small class="hint">(padrão)</small>') + '</dd></dl>' +
      '<div class="btnrow"><button type="button" class="btn sm pri" data-a="fizhoje" data-id="' + r.id + '">' + ic('check', 'sm') + ' Fiz hoje</button><button type="button" class="btn sm" data-a="valed" data-id="' + r.id + '">' + ic('edit', 'sm') + ' Editar</button></div>' +
      (ls.length ? '<h4>Histórico</h4><div class="stack vhist">' + ls.map(l => { const rest = restOf(l), on = l.vence > t;
        return '<div class="vrow' + (on ? '' : ' old') + '"><span><b>Feito ' + dmy(l.d).slice(0, 5) + ' → vence ' + dmy(l.vence).slice(0, 5) + '</b><small>' + nf0.format(l.g) + ' g' + (on ? ' · resta ≈ ' + nf0.format(rest) + ' g' : ' · venceu') + '</small></span>' + (on ? '<button type="button" class="chip" data-a="lotere" data-id="' + l.id + '">Redistribuir</button>' : '') + '<button type="button" class="iconb sm" data-a="lotedel" data-id="' + l.id + '" aria-label="Apagar lote">' + ic('trash', 'sm') + '</button></div>'; }).join('') + '</div>' : '') + '</div>';
  }
  const _rr = renderRecipe;
  renderRecipe = function (r) {
    _rr.apply(this, arguments);
    try { const el = views[r.id]; if (!el) return; let s = el.querySelector('.val45'); const h = secHTML(r);
      if (s) s.outerHTML = h; else { const pl = el.querySelector('.plansec, .rfoot'); const w = document.createElement('div'); w.innerHTML = h; const node = w.firstChild; if (pl && pl.parentNode) pl.parentNode.insertBefore(node, pl); else el.appendChild(node); } } catch (e) { window.__v45Err = String(e && e.stack || e); }
  };
  ACT.valed = function (b) { const r = R(b.dataset.id); if (!r) return; const v = valOf(r); setOv({ k: 'valed', id: r.id, arm: v.arm, dias: v.dias }); };
  ACT.valok = function () { const o = U.ov, arm = ($('#vlarm') || {}).value || '', dias = num(($('#vldias') || {}).value); DV()[o.id] = { arm: arm.trim(), dias: dias > 0 ? Math.round(dias) : '' }; save(); U.ov = null; const r = R(o.id); if (r) renderRecipe(r); toast('Validade salva.'); };
  ACT.valreset = function () { delete DV()[U.ov.id]; save(); const r = R(U.ov.id); U.ov = null; renderOv(); if (r) renderRecipe(r); };
  function valSheet(o) {
    return sheet('Validade · ' + ((R(o.id) || {}).title || ''), '<label class="pfl"><small>Como armazenar</small><textarea id="vlarm" class="inp" rows="3" placeholder="ex.: geladeira, pote fechado, papel por baixo">' + esc(o.arm || '') + '</textarea></label>' +
      '<div class="chips">' + ['Geladeira, pote fechado', 'Pote aberto na geladeira', 'Papel-toalha por baixo', 'Temperatura ambiente, saco fechado', 'Freezer'].map(x => '<button type="button" class="chip" data-a="vlchip" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div>' +
      '<label class="pfl"><small>Dias de validade</small><input id="vldias" class="inp sm" type="number" min="0" inputmode="numeric" value="' + (o.dias || '') + '"></label>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="valok">Salvar</button><button type="button" class="btn" data-a="valreset">Voltar ao padrão</button></div>', true);
  }
  ACT.vlchip = function (b) { const t = $('#vlarm'); if (t) t.value = (t.value.trim() ? t.value.trim().replace(/\.$/, '') + '. ' : '') + b.dataset.v + '.'; };

  /* ---------- Fiz hoje ---------- */
  function cookedOf(r) { try { const c = r.compute(stateOf(r)); return Math.round(c.cooked || c.raw || 0); } catch (e) { return 0; } }
  function fizSheet(o) {
    if (!o.id) {
      const q = norm(o.q || ''), list = RECIPES.filter(r => !r.alim && (!q || norm(r.title).indexOf(q) >= 0)).sort((a, b) => (isLoteRecipe(b.id) - isLoteRecipe(a.id)) || a.title.localeCompare(b.title, 'pt-BR')).slice(0, 40);
      return sheet('Fiz uma receita', '<p class="hint">Registre o lote (iogurte, ricota, pão…): o app guarda a validade e espalha o que sobrar nos lanches até acabar antes de vencer.</p><div class="ppsearch">' + ic('search', 'sm') + '<input class="inp" type="search" data-i="fizq" placeholder="Buscar receita" value="' + esc(o.q || '') + '"></div><div class="stack" id="fizl">' +
        list.map(r => '<button type="button" class="rrow" data-a="fizpick" data-id="' + r.id + '"><span class="rt">' + esc(r.title) + '</span><span class="rs">' + (isLoteRecipe(r.id) ? 'lote · ' : '') + valOf(r).dias + ' dias de validade</span></button>').join('') + '</div>');
    }
    const r = R(o.id), ps = people();
    return sheet('Fiz · ' + r.title, (r.variants && r.variants.length > 1 ? '<label class="lab">Variação</label><div class="chips">' + r.variants.map(v => '<button type="button" class="chip' + (o.v === v.id ? ' on' : '') + '" data-a="fizv" data-v="' + v.id + '">' + esc(v.label) + '</button>').join('') + '</div>' : '') +
      '<div class="agrow"><label><small>Quanto rendeu (g)</small><input id="fzg" class="inp" type="number" inputmode="decimal" value="' + (o.g || '') + '"></label><label><small>Feito em</small><input id="fzd" class="inp" type="date" value="' + o.d + '"></label></div>' +
      '<div class="agrow"><label><small>Dias de validade</small><input id="fzdias" class="inp" type="number" inputmode="numeric" value="' + o.dias + '"></label><label><small>Vence</small><input class="inp" disabled value="' + dmy(addDays(o.d, o.dias)) + '"></label></div>' +
      '<label class="lab">Para quem</label><div class="chips">' + ps.map(p => '<button type="button" class="chip' + (o.pids.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="fizp" data-v="' + p.id + '">' + esc(p.name) + '</button>').join('') + '</div>' +
      '<label class="chk"><input type="checkbox" id="fzdist"' + (o.dist ? ' checked' : '') + '><span>Espalhar a sobra nos lanches até acabar (começa pelo lanche de hoje)</span></label>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="fizok">' + ic('check', 'sm') + ' Registrar lote</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>' +
      '<p class="hint">' + esc(valOf(r, o.v).arm) + '</p>');
  }
  function fizOpen(rid, extra) {
    const r = rid && R(rid), st = r && window.S && S[r.id], v = r && r.variants ? ((st && st.v) || r.variants[0].id) : '';
    const df = r && defOf(r.id, v);
    setOv(Object.assign({ k: 'fiz', id: r ? r.id : null, v, d: todayIso(), g: r ? (df && df.g) || cookedOf(r) || 500 : 0, dias: r ? valOf(r, v).dias : 3, pids: people().map(p => p.id), dist: true, q: '' }, extra || {}));
  }
  function readFiz(o) { const g = num(($('#fzg') || {}).value); if (g > 0) o.g = g; const d = ($('#fzd') || {}).value; if (d) o.d = d; const n = num(($('#fzdias') || {}).value); if (n > 0) o.dias = Math.round(n); const c = $('#fzdist'); if (c) o.dist = c.checked; }
  ACT.fizhoje = function (b) { fizOpen(b.dataset.id); };
  ACT.fizpick = function (b) { fizOpen(b.dataset.id); };
  INP.fizq = function (t) { U.ov.q = t.value; const h = fizSheet(U.ov), m = h.match(/<div class="stack" id="fizl">([\s\S]*)<\/div><\/div><\/div><\/div>$/); const l = $('#fizl'); if (l && m) l.innerHTML = m[1]; };
  ACT.fizv = function (b) { const o = U.ov; readFiz(o); o.v = b.dataset.v; const df = defOf(o.id, o.v); if (df) o.g = df.g; o.dias = valOf(R(o.id), o.v).dias; renderOv(); };
  ACT.fizp = function (b) { const o = U.ov; readFiz(o); const k = o.pids.indexOf(b.dataset.v); if (k >= 0) o.pids.splice(k, 1); else o.pids.push(b.dataset.v); renderOv(); };
  ACT.fizok = function () {
    const o = U.ov; readFiz(o); if (!(o.g > 0)) { toast('Digite quanto rendeu.'); return; }
    const L = newLote(o.id, o.v, o.d, o.g, o.dias, o.pids.length === people().length ? null : o.pids.slice());
    let left = 0; if (o.dist) left = distribute(L);
    save(); U.ov = null; const r = R(o.id); if (r) renderRecipe(r); rerender();
    toast('Lote registrado: vence ' + dmy(L.vence) + (left > 0 ? '. ' + nf0.format(left) + ' g espalhados nos lanches.' : '.'));
  };
  ACT.lotere = function (b) { const L = DL()[b.dataset.id]; if (!L) return; const left = distribute(L); save(); const r = R(L.rid); if (r) renderRecipe(r); rerender(); toast(left > 0 ? nf0.format(left) + ' g redistribuídos nos lanches.' : 'Nada para redistribuir.'); };
  ACT.lotedel = function (b) { const L = DL()[b.dataset.id]; if (!L) return; L.g = 0; distribute(L); delete DL()[L.id]; save(); const r = R(L.rid); if (r) renderRecipe(r); rerender(); toast('Lote apagado; as sobras saíram do calendário.'); };

  /* ---------- lotes vencendo (anel da Família) ---------- */
  function active() { const t = todayIso(); return Object.keys(DL()).map(k => DL()[k]).filter(l => l && l.vence > t && l.d <= t); }
  function soon() { const t = todayIso(), lim = addDays(t, 2); return active().filter(l => l.vence <= addDays(lim, 1) && restOf(l) > 20); }
  ACT.lotes = function () { setOv({ k: 'lotes' }); };
  function lotesSheet() {
    const a = active().sort((x, y) => (x.vence < y.vence ? -1 : 1));
    return sheet('Lotes na geladeira', (a.length ? '<div class="stack">' + a.map(l => { const r = R(l.rid), rest = restOf(l), dl = dayDiffL(todayIso(), l.vence);
      return '<button type="button" class="rrow" data-a="open" data-id="' + l.rid + '"><span class="rt">' + esc(r ? r.title : l.rid) + '</span><span class="rs">feito ' + dmy(l.d).slice(0, 5) + ' · vence ' + dmy(l.vence).slice(0, 5) + (dl <= 1 ? ' (amanhã ou hoje)' : ' (em ' + dl + ' dias)') + ' · resta ≈ ' + nf0.format(rest) + ' g</span></button>'; }).join('') + '</div>' : '<p class="empty">Nenhum lote ativo. Registre em + Adicionar › Fiz uma receita, ou no botão Fiz hoje dentro da receita.</p>') +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="fiznew">' + ic('plus', 'sm') + ' Fiz uma receita</button></div>');
  }
  const dayDiffL = (a, b) => Math.round((fromIso(b) - fromIso(a)) / 864e5);
  ACT.fiznew = function () { fizOpen(null); };

  const _ov = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 'fiz') return fizSheet(o); if (o && o.k === 'valed') return valSheet(o); if (o && o.k === 'lotes') return lotesSheet(); return _ov(); };

  window.V45L = { fiz(rid) { fizOpen(rid || null); }, soon, active, restOf, distribute, valOf };
  const st = document.createElement('style');
  st.textContent = '.val45 h3{display:flex;align-items:center;gap:6px}.vdl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:6px 0}.vdl dt{color:var(--muted);font-size:.85rem}.vdl dd{margin:0}.val45 h4{margin:12px 0 4px;font-size:.85rem;color:var(--muted)}' +
    '.vrow{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)}.vrow span{flex:1;display:flex;flex-direction:column}.vrow small{color:var(--muted)}.vrow.old{opacity:.55}.linkb{background:none;border:0;color:var(--accent);text-decoration:underline;cursor:pointer;font:inherit;padding:0}';
  document.head.appendChild(st);
})();
