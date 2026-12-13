/* App 4.8.1: Recomeçar o planejamento (pedido do Julio, 13/12/2026).
   - Todas as receitas, variações e itens simples ficam "Não entra" em todas as refeições (P.meta[key].r = 'nnnn').
   - Apaga a Projeção inteira (PD().projD), o calendário de hoje em diante e, nos dias passados, o que veio da Projeção (e.pj).
   - Opcional: apagar também os registros passados feitos à mão.
   - Antes de apagar: backup completo baixado + cópia no aparelho (fora do Espelho) para "Desfazer o recomeço". */
(function () {
  const RK = 'rcpbk.reset';
  const getUndo = () => { try { return JSON.parse(localStorage.getItem(RK) || 'null'); } catch (e) { return null; } };
  const clone = o => JSON.parse(JSON.stringify(o == null ? null : o));

  function counts() {
    const t = todayIso(); let fut = 0, pj = 0, man = 0;
    Object.keys(D.cal || {}).forEach(d => (D.cal[d] || []).forEach(e => { if (d >= t) fut++; else if (e.pj) pj++; else man++; }));
    const P = PLAN_API.PD(), nd = Object.keys(P.projD || {}).length, ni = PLAN_API.items().length;
    return { fut, pj, man, nd, ni };
  }
  function resetSheet() {
    const c = counts(), u = getUndo();
    const ck = (id, on, t, s) => '<label class="chk rcmk"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span><b>' + t + '</b>' + (s ? '<br><small class="hint">' + s + '</small>' : '') + '</span></label>';
    return sheet('Recomeçar o planejamento',
      '<p>Deixa a Projeção e a lista de compras em branco para você montar a semana do zero. Vale para a família toda (vai pelo Espelho).</p>' +
      '<div class="stack">' +
      ck('rcm1', 1, 'Todas as receitas como "Não entra" em todas as refeições', c.ni + ' receitas e variações. A Projeção não sugere mais nada sozinha; você escolhe cada item. Depois é só mudar a receita para Aceita ou Preferível.') +
      ck('rcm2', 1, 'Apagar a Projeção', c.nd + (c.nd === 1 ? ' dia planejado' : ' dias planejados') + ', passados e futuros.') +
      ck('rcm3', 1, 'Apagar do calendário tudo de hoje em diante', c.fut + (c.fut === 1 ? ' item' : ' itens') + ' (inclui receitas salvas com Repetir e sobras de lotes).') +
      ck('rcm4', 1, 'Apagar dos dias passados o que veio da Projeção', c.pj + (c.pj === 1 ? ' item' : ' itens') + '. Atenção: some também do Registro e do Diário desses dias.') +
      ck('rcm5', 0, 'Apagar também os registros passados feitos à mão', c.man + (c.man === 1 ? ' item' : ' itens') + ' de histórico. Deixe desmarcado para guardar o que vocês comeram.') +
      '</div>' +
      '<p class="hint">Não mexe em Metas, pessoas, Despensa, compras fechadas, preços nem nos itens acrescentados à mão na lista. Antes de apagar, o app baixa um backup completo e guarda uma cópia para Desfazer.</p>' +
      '<div class="btnrow"><button type="button" class="btn danger" data-a="rcmok">' + ic('trash', 'sm') + ' Recomeçar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>' +
      (u ? '<p class="hint">Último recomeço: ' + dlong(u.d) + '. <button type="button" class="btn sm" data-a="rcmundo">Desfazer o recomeço</button></p>' : ''));
  }
  ACT.rcmopen = function () { setOv({ k: 'rcm' }); };
  ACT.rcmok = function () {
    const on = id => { const x = document.getElementById(id); return !!(x && x.checked); };
    const o = { meta: on('rcm1'), proj: on('rcm2'), fut: on('rcm3'), pj: on('rcm4'), man: on('rcm5') };
    if (!o.meta && !o.proj && !o.fut && !o.pj && !o.man) { toast('Marque pelo menos uma opção.'); return; }
    try { doBackup(); } catch (e) {}
    const P = PLAN_API.PD();
    try { localStorage.setItem(RK, JSON.stringify({ d: todayIso(), cal: clone(D.cal), meta: clone(P.meta), projD: clone(P.projD) })); } catch (e) {}
    const t = todayIso(); let nc = 0;
    if (o.meta) PLAN_API.items().forEach(it => { P.meta[it.key] = Object.assign({}, P.meta[it.key] || {}, { r: 'nnnn' }); });
    if (o.proj) P.projD = {};
    Object.keys(D.cal || {}).forEach(d => {
      const a = D.cal[d] || [], k = a.filter(e => d >= t ? !o.fut : e.pj ? !o.pj : !o.man);
      nc += a.length - k.length;
      if (k.length) D.cal[d] = k; else delete D.cal[d];
    });
    save(); U.ov = null; rerender();
    toast('Pronto. ' + nc + (nc === 1 ? ' item apagado' : ' itens apagados') + ' do calendário' + (o.proj ? ', Projeção em branco' : '') + (o.meta ? ', receitas como Não entra' : '') + '.');
  };
  ACT.rcmundo = function () {
    const u = getUndo(); if (!u) { toast('Não há recomeço para desfazer neste aparelho.'); return; }
    const P = PLAN_API.PD();
    D.cal = u.cal || {}; P.meta = u.meta || {}; P.projD = u.projD || {};
    localStorage.removeItem(RK); save(); U.ov = null; rerender();
    toast('Recomeço desfeito: calendário, Projeção e preferências das receitas voltaram como estavam.');
  };

  const _ov = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 'rcm') return resetSheet(); return _ov(); };

  const card = () => '<section class="card"><h3>' + ic('broom', 'sm') + ' Recomeçar o planejamento</h3><p class="hint">Deixa todas as receitas como "Não entra", apaga a Projeção e o calendário de hoje em diante, para montar a semana do zero. Pergunta antes e faz backup.</p><div class="btnrow"><button type="button" class="btn" data-a="rcmopen">Recomeçar…</button></div></section>';
  const _pb = pageBackup;
  pageBackup = function () { return _pb.apply(this, arguments) + card(); };
  const _ph = pageHTML;
  pageHTML = function (p) {
    const h = _ph.apply(this, arguments);
    if (p !== 'config') return h;
    return h.replace('data-p="restaurar">', 'data-p="restaurar" data-rcm="1">').replace(/(data-rcm="1">[\s\S]*?<\/button>)/, '$1<button type="button" class="btn" data-a="rcmopen">' + ic('broom', 'sm') + ' Recomeçar o planejamento</button>');
  };

  const css = document.createElement('style');
  css.textContent = '.rcmk{display:flex;gap:.6rem;align-items:flex-start;padding:.45rem 0;border-bottom:1px solid var(--line,#ddd)}.rcmk input{margin-top:.25rem}';
  document.head.appendChild(css);
})();
