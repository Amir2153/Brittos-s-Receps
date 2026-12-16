/* ===== App 4.9.3 — Calendário › Registro: segurar e arrastar uma receita para outra refeição do mesmo dia =====
   Muda e.k no calendário (D.cal[dia]) e it.k no registro de cada pessoa (D.log), para a mesma linha (id~iid).
   Mouse: segurar 250 ms; toque: segurar 380 ms. A refeição de destino fica destacada. */
(function () {
  let DR = null;
  const isTouch = e => e.pointerType === 'touch' || e.pointerType === 'pen';
  const onReg = () => NAV.tab === 'calendario' && (NAV.cal || 'registro') === 'registro' && !NAV.rid && !NAV.page;
  const rowKey = row => { const b = row.querySelector('[data-a="openE"][data-k][data-id],[data-a="xdel"][data-k][data-id]'); return b ? { k: b.dataset.k, rk: b.dataset.id } : null; };
  const mealOf = sec => { const b = sec && sec.querySelector('.dmh [data-a="xadd"][data-k]'); return b ? b.dataset.k : null; };
  document.addEventListener('pointerdown', e => {
    if (!onReg() || e.button > 0) return;
    const row = e.target.closest && e.target.closest('section.dmeal .dit'); if (!row) return;
    if (e.target.closest('input,select,textarea,.xbtns,label')) return;
    const rk = rowKey(row); if (!rk) return;
    DR = { row, rk, x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, on: false, t: setTimeout(() => { if (DR && !DR.moved) start(); }, isTouch(e) ? 380 : 250) };
  });
  function start() {
    const d = DR; if (!d) return; d.on = true; const r = d.row.getBoundingClientRect();
    d.src = d.row.closest('section.dmeal'); d.row.classList.add('rdrag93'); document.body.classList.add('pdragon');
    const g = d.row.cloneNode(true); g.className += ' pghost'; g.style.width = r.width + 'px'; g.style.left = r.left + 'px'; g.style.top = r.top + 'px'; document.body.appendChild(g);
    d.ghost = g; d.ox = d.x - r.left; d.oy = d.y - r.top;
    try { navigator.vibrate && navigator.vibrate(15); } catch (er) {}
    d.raf = requestAnimationFrame(loop);
  }
  function loop() {
    const d = DR; if (!d || !d.on) return;
    const vh = innerHeight, ed = 60; if (d.cy < ed) scrollBy(0, -Math.ceil((ed - d.cy) / 4)); else if (d.cy > vh - ed) scrollBy(0, Math.ceil((d.cy - (vh - ed)) / 4));
    track(); d.raf = requestAnimationFrame(loop);
  }
  function track() {
    const d = DR; if (!d || !d.on) return;
    d.ghost.style.left = (d.cx - d.ox) + 'px'; d.ghost.style.top = (d.cy - d.oy) + 'px';
    const el = document.elementFromPoint(d.cx, d.cy), sec = el && el.closest && el.closest('section.dmeal');
    $$('section.dmeal.pdropm').forEach(s => { if (s !== sec) s.classList.remove('pdropm'); });
    d.tgt = sec && sec !== d.src ? sec : null; if (d.tgt) d.tgt.classList.add('pdropm');
  }
  document.addEventListener('pointermove', e => {
    if (!DR) return;
    if (!DR.on) { if (Math.abs(e.clientX - DR.x) + Math.abs(e.clientY - DR.y) > 8) { clearTimeout(DR.t); DR = null; } return; }
    e.preventDefault(); DR.moved = true; DR.cx = e.clientX; DR.cy = e.clientY; track();
  }, { passive: false });
  document.addEventListener('touchmove', e => { if (DR && DR.on) { e.preventDefault(); const t = e.touches[0]; if (t) { DR.cx = t.clientX; DR.cy = t.clientY; track(); } } }, { passive: false });
  function end(cancel) {
    if (!DR) return; clearTimeout(DR.t); const d = DR; DR = null; if (!d.on) return;
    cancelAnimationFrame(d.raf); if (d.ghost && d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    d.row.classList.remove('rdrag93'); document.body.classList.remove('pdragon'); $$('section.dmeal.pdropm').forEach(s => s.classList.remove('pdropm'));
    window.__pjNoClick = Date.now();
    if (cancel || !d.tgt) return;
    const to = mealOf(d.tgt); if (!to || to === d.rk.k) return;
    moveEntry(U.sel || todayIso(), d.rk.k, d.rk.rk, to);
  }
  document.addEventListener('pointerup', () => end(false));
  document.addEventListener('pointercancel', () => end(true));
  document.addEventListener('contextmenu', e => { if (onReg() && e.target.closest && e.target.closest('section.dmeal .dit')) e.preventDefault(); });

  function moveEntry(day, from, rk, to) {
    const rid = String(rk).split('~')[0], iid = String(rk).split('~')[1];
    const same = (id, ii) => id === rid && (iid ? ii === iid : !ii);
    let n = 0;
    (D.cal[day] || []).forEach(e => { if (e.k === from && same(e.id, e.iid)) { e.k = to; n++; } });
    Object.keys(D.log || {}).forEach(key => { if (key.slice(key.indexOf('|') + 1) !== day) return; (D.log[key].items || []).forEach(it => { if (it.k === from && same(it.rid, it.iid)) { it.k = to; n++; } }); });
    if (!n) { toast('Não achei esta receita para mudar.'); return; }
    save(); rerender();
    const r = R(rid), nm = n && r ? (r.family || r.title) : 'Receita', lab = window.mealsFor ? ((mealsFor(day).find(m => m.id === to) || {}).n || to) : to;
    toast(nm + ' foi para ' + lab + '.');
  }
  window.REG_MOVE = moveEntry;

  const st = document.createElement('style');
  st.textContent = 'section.dmeal .dit{touch-action:pan-y;-webkit-touch-callout:none}section.dmeal .dit.rdrag93{opacity:.35}section.dmeal.pdropm{outline:2px dashed var(--accent);outline-offset:3px;border-radius:12px;background:color-mix(in srgb,var(--accent) 8%,transparent)}';
  document.head.appendChild(st);
})();
