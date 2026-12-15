/* ===== App 4.9.2 — a Lista de compras e a Despensa abrem sempre =====
   Se alguma receita ou item do calendário/Projeção der erro ao montar a lista, ele fica de fora (com aviso) e o resto aparece.
   Se a página inteira der erro, abre uma versão simples com a Despensa e o motivo, em vez de ficar em branco. */
(function () {
  const seg = pv => '<div class="seg full shmode" style="margin-bottom:10px"><button type="button" data-a="shmode" data-v="pantry" aria-pressed="' + pv + '">' + ic('home', 'sm') + ' Despensa</button><button type="button" data-a="shmode" data-v="list" aria-pressed="' + !pv + '">' + ic('cart', 'sm') + ' Lista de compras</button></div>';
  const badNote = () => {
    const b = window.__shopBad || []; if (!b.length) return '';
    const names = []; b.forEach(x => { const n = String(x.n) + (x.d ? ' (' + dlong(x.d) + ')' : ''); if (names.indexOf(n) < 0) names.push(n); });
    return '<div class="alert">' + ic('bell', 'sm') + '<span><b>' + names.length + (names.length === 1 ? ' item ficou' : ' itens ficaram') + ' fora da lista</b> porque deu erro ao ler: ' + esc(names.slice(0, 6).join('; ')) + (names.length > 6 ? '…' : '') + '. O resto da lista está certo. <small>(' + esc(b[0].m) + ')</small></span></div>';
  };
  const _pc = pageCompras;
  pageCompras = function () {
    window.__shopBad = [];
    let h;
    try { h = _pc.apply(this, arguments); }
    catch (e) {
      window.__shopErr = String(e && e.stack || e);
      const pv = U.shopMode === 'pantry';
      let body = '';
      if (pv) { try { body = window.PLAN_PANTRY ? PLAN_PANTRY() : ''; } catch (e2) { body = ''; } }
      if (!body) body = '<div class="card"><h3>' + (pv ? 'Despensa' : 'Lista de compras') + '</h3><p>Não consegui montar ' + (pv ? 'a Despensa' : 'a lista') + ' com os dados de agora.</p><p class="hint">Motivo: ' + esc(String(e && e.message || e)) + '</p>' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="shmode" data-v="' + (pv ? 'list' : 'pantry') + '">' + (pv ? 'Ver a lista' : 'Abrir a Despensa') + '</button><button type="button" class="btn" data-a="hgo" data-t="cal" data-v="projecao">Planejar na Projeção</button></div></div>';
      return seg(pv) + body;
    }
    const bn = badNote();
    if (bn) { const k = h.indexOf('</div>', h.indexOf('shmode')); h = k > 0 ? h.slice(0, k + 6) + bn + h.slice(k + 6) : bn + h; }
    return h;
  };
})();
