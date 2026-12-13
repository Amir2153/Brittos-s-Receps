/* ===== App 4.7 (pedidos do Julio de 12/12, tarde) =====
   - Projeção no computador: usa a largura toda da tela e mostra todos os dias escolhidos de uma vez (sem barra de rolagem).
   - A rolagem lateral da Projeção não volta para o início a cada toque.
   - Ao rolar a página para baixo, uma faixa fixa mostra o dia de cada coluna.
   - "Repetir…" no item da Projeção: copia o item com a repetição do Google Agenda (Personalizado…). */
(function () {
  const WIDE = 1100;
  const isProj = () => NAV && NAV.tab === 'calendario' && NAV.cal === 'projecao' && !NAV.rid;
  let keepX = 0;
  const _render = render;
  render = function () {
    const g0 = document.querySelector('.pgrid'); if (g0) keepX = g0.scrollLeft;
    const r = _render.apply(this, arguments);
    try { after(); } catch (e) { window.__v47Err = String(e && e.stack || e); }
    return r;
  };
  function after() {
    const wide = isProj() && window.innerWidth >= WIDE;
    document.body.classList.toggle('pwide', wide);
    const g = document.querySelector('.pgrid');
    let bar = document.querySelector('.pdhbar');
    if (!g || !isProj()) { if (bar) bar.remove(); return; }
    if (!wide && keepX) g.scrollLeft = keepX;
    if (!bar) { bar = document.createElement('div'); bar.className = 'pdhbar'; bar.innerHTML = '<div class="pdht"></div>'; document.body.appendChild(bar); }
    const hs = [...g.querySelectorAll('.pc-h .pdh')].map(h => { const b = h.querySelector('b'), s = h.querySelector('span'); return '<div class="pdhc"><b>' + esc(b ? b.textContent : '') + '</b> <span>' + esc(s ? s.textContent : '') + '</span></div>'; });
    bar.firstChild.innerHTML = hs.join('');
    g.removeEventListener('scroll', sync); g.addEventListener('scroll', sync, { passive: true });
    sync();
  }
  function sync() {
    const g = document.querySelector('.pgrid'), bar = document.querySelector('.pdhbar'); if (!g || !bar) return;
    if (!isProj()) { bar.remove(); return; }
    const hd = document.querySelector('header'), top = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
    const r = g.getBoundingClientRect(), first = g.querySelector('.pc-h'), fb = first ? first.getBoundingClientRect().bottom : r.top;
    const show = fb < top && r.bottom > top + 60;
    bar.classList.toggle('on', show);
    if (!show) return;
    bar.style.top = top + 'px'; bar.style.left = r.left + 'px'; bar.style.width = g.clientWidth + 'px';
    const cs = getComputedStyle(g), t = bar.firstChild;
    t.style.gridTemplateColumns = cs.gridTemplateColumns; t.style.columnGap = cs.columnGap; t.style.width = g.scrollWidth + 'px';
    t.style.transform = 'translateX(' + (-g.scrollLeft) + 'px)';
  }
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', () => { if (isProj()) rerender(); });

  /* ---------- Repetir um item da Projeção ---------- */
  ACT.pjrep = function (b) {
    const a = (b.dataset.pj || '').split(',').map(Number); if (a.length < 3) return;
    ACT.pcopy({ dataset: { i: a[0], j: a[1] } });
    const o = U.ov; if (!o || o.k !== 'pcopy') return;
    o.sel = [a[2]]; o.rep = REP45.make({ t: 'custom', u: 'w', n: 1, wd: [fromIso(o.d).getDay()] }); renderOv();
  };

  const st = document.createElement('style');
  st.textContent = [
    'body.pwide main.wrap{max-width:none;padding-left:24px;padding-right:24px}',
    'body.pwide main.wrap>*:not(.pgrid){max-width:680px;margin-left:auto;margin-right:auto}',
    'body.pwide header{box-shadow:0 0 0 100vmax var(--bg,#fff);clip-path:inset(0 -100vmax)}',
    'body.pwide .pgrid{grid-template-columns:repeat(var(--n),minmax(0,1fr))!important;overflow-x:visible!important;scroll-snap-type:none}',
    '.pdhbar{position:fixed;z-index:30;overflow:hidden;display:none;background:var(--bg,#fff);border-bottom:1px solid var(--line);box-shadow:0 4px 10px rgba(0,0,0,.12)}.pdhbar.on{display:block}',
    '.pdht{display:grid;padding:6px 0}.pdhc{padding:0 10px;font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pdhc span{color:var(--muted);font-size:.75rem}',
    '.shwt{text-align:center;flex:1}.shwt small{display:block;font-weight:400;font-size:.75rem;color:var(--muted)}.shmiss{margin:-4px 0 8px}',
    '.rsrep{margin:4px 0 6px;border:1px solid var(--line);border-radius:10px;padding:6px 10px}.rsrep summary{cursor:pointer;font-size:.9rem}'
  ].join('\n');
  document.head.appendChild(st);
})();
