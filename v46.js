/* ===== App 4.6 (pedidos do Julio de 12/12, segunda rodada) =====
   - Projeção por semana: cabeçalho, setas, Hoje e Dias na tela (estilos; a lógica está no plan.js).
   - Busca sem resultado (Registro e Projeção): "Cadastrar": alimento/produto pronto (formulário completo) ou receita só com as macros.
   - Abrir a receita a partir da Projeção com quantidades ajustadas: aviso com a soma da família e quanto é de cada um.
   - Item na lista de compras: tela redesenhada (o que, quando, repetição). */
(function () {
  const num = v => { const n = parseFloat(String(v == null ? '' : v).trim().replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : NaN; };

  /* ---------- cadastro pela busca ---------- */
  function cadHTML(q) {
    q = String(q || '').trim();
    return '<div class="cad46"><p>' + (q ? 'Não tem “' + esc(q) + '” no app. Cadastrar agora:' : 'Não achou? Cadastre:') + '</p><div class="btnrow">' +
      '<button type="button" class="btn sm pri" data-a="qcad" data-v="a" data-q="' + esc(q) + '">' + ic('plus', 'sm') + ' Alimento ou produto pronto</button>' +
      '<button type="button" class="btn sm" data-a="qcad" data-v="r" data-q="' + esc(q) + '">' + ic('plus', 'sm') + ' Receita (só macros)</button></div></div>';
  }
  ACT.qcad = function (b) {
    const back = U.ov ? Object.assign({}, U.ov) : null, q = b.dataset.q || '';
    const ret = r => { if (back) { back.q = r ? r.title : q; if (back.k === 'ppick') back.kd = ''; if (back.k === 'xpick') back.kd = 't'; setOv(back); } else { U.ov = null; rerender(); } };
    if (b.dataset.v === 'a') { if (window.V45R_PROD) V45R_PROD(q, ret); return; }
    setOv({ k: 'qrec', nome: q, ret });
  };
  function qrecSheet(o) {
    const f = (id, l, v) => '<label class="pfr' + (id !== 'por' ? ' req' : '') + '"><span>' + l + '</span><input class="inp sm" id="qr_' + id + '" type="text" inputmode="decimal" value="' + (v == null ? '' : v) + '"><small>' + (id === 'kcal' ? 'kcal' : 'g') + '</small></label>';
    return sheet('Receita só com as macros', '<p class="hint">Para registrar rápido uma receita sem variações nem passo a passo. Valores por 100 g do prato pronto. Depois, se quiser, complete em Receitas › Minhas receitas.</p>' +
      '<label class="pfl"><small>Nome</small><input id="qr_nome" class="inp" value="' + esc(o.nome || '') + '"></label>' +
      '<div class="pft">' + f('kcal', 'Calorias *') + f('prot', 'Proteína *') + f('carb', 'Carboidrato *') + f('fat', 'Gordura *') + f('por', 'Porção comum', 150) + '</div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="qrecok">' + ic('check', 'sm') + ' Salvar e usar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
  }
  ACT.qrecok = function () {
    const o = U.ov, nome = (($('#qr_nome') || {}).value || '').trim(), n = {};
    ['kcal', 'prot', 'carb', 'fat'].forEach(k => { n[k] = num(($('#qr_' + k) || {}).value); });
    if (!nome) { toast('Digite o nome.'); return; }
    if (Object.keys(n).some(k => !(n[k] >= 0))) { toast('Preencha calorias, proteína, carboidrato e gordura.'); return; }
    const r = window.V45R_QUICK ? V45R_QUICK(nome, n, num(($('#qr_por') || {}).value) || 150) : null;
    toast('Receita salva em Receitas › Minhas receitas.'); o.ret(r);
  };

  /* ---------- Item na lista de compras: tela nova ---------- */
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'qrec') return qrecSheet(o);
    if (o && o.k === 's45') return itemSheet(o);
    return _ov();
  };
  const wsOf = d => addDays(d, -fromIso(d).getDay());
  function itemSheet(o) {
    const cs = window.V45S ? V45S.compras() : [{ id: 'm', n: 'Compra principal', wd: 5, per: 'manhã' }], ws0 = wsOf(todayIso()), wks = [];
    for (let i = 0; i < 8; i++) wks.push(addDays(ws0, 7 * i));
    if (o.wk < ws0) o.wk = ws0;
    const r = o.rep || {}, simple = [['none', 'Só esta vez'], ['each', 'Em toda compra'], ['week', 'Toda semana'], ['b2', 'A cada 15 dias'], ['month', 'Todo mês']];
    const cur = r.t === 'custom' && r.u === 'w' && r.n === 2 ? 'b2' : r.t, more = ['day', 'year', 'custom'].indexOf(cur) >= 0 || o.more;
    const wl = w => (w === ws0 ? 'Esta semana' : w === addDays(ws0, 7) ? 'Próxima' : dmy(w).slice(0, 5));
    return sheet(o.id ? 'Editar item da lista' : 'Item na lista de compras',
      '<div class="it46"><section><h4>1. O que comprar</h4><div class="it46r"><label class="it46n"><small>Item</small><input id="s45n" class="inp" value="' + esc(o.n || '') + '" placeholder="ex.: lenços umedecidos"></label><label class="it46q"><small>Quantidade</small><input id="s45q" class="inp" value="' + esc(o.q || '') + '" placeholder="ex.: 3 pacotes"></label></div></section>' +
      '<section><h4>2. Quando</h4><small class="hint">Semana</small><div class="chips it46w">' + wks.map(w => '<button type="button" class="chip' + (w === o.wk ? ' on' : '') + '" data-a="it46w" data-v="' + w + '">' + wl(w) + '<small>' + dmy(w).slice(0, 5) + '–' + dmy(addDays(w, 6)).slice(0, 5) + '</small></button>').join('') + '</div>' +
      '<small class="hint">Em qual compra</small><div class="chips">' + cs.map(c => '<button type="button" class="chip' + (o.c === c.id ? ' on' : '') + '" data-a="s45c" data-v="' + c.id + '">' + esc(c.n) + '<small>' + DSEM[c.wd] + ' ' + dmy(addDays(o.wk, c.wd)).slice(0, 5) + ', ' + c.per + '</small></button>').join('') +
      '</div><small class="hint">Para mudar os dias das compras: lista › Compras.</small></section>' +
      '<section><h4>3. Repete?</h4><div class="chips">' + simple.map(z => '<button type="button" class="chip' + (cur === z[0] ? ' on' : '') + '" data-a="it46r" data-v="' + z[0] + '">' + z[1] + '</button>').join('') +
      '<button type="button" class="chip' + (more ? ' on' : '') + '" data-a="it46more">Outra…</button></div>' +
      (more ? '<div class="it46x">' + REP45.html(r, 's45') + '</div>' : (cur !== 'none' && cur !== 'each' ? '<p class="hint">Repete ' + esc(REP45.label(r.t === 'custom' ? Object.assign({}, r, { wd: [] }) : r)) + ', sem data para acabar. Para escolher quando termina, toque em Outra…</p>' : '')) + '</section></div>' +
      '<div class="btnrow it46b"><button type="button" class="btn pri" data-a="s45ok">' + ic('check', 'sm') + ' Salvar</button><button type="button" class="btn" data-a="ovx">Cancelar</button>' + (o.id ? '<button type="button" class="btn danger" data-a="s45del">' + ic('trash', 'sm') + ' Tirar da lista</button>' : '') + '</div>');
  }
  const keep = () => { const o = U.ov; if (!o || o.k !== 's45') return; const g = id => ($('#' + id) || {}).value; if (g('s45n') != null) o.n = g('s45n'); if (g('s45q') != null) o.q = g('s45q'); };
  ACT.it46w = function (b) { keep(); U.ov.wk = b.dataset.v; renderOv(); };
  ACT.it46more = function () { keep(); U.ov.more = !U.ov.more; renderOv(); };
  ACT.it46r = function (b) {
    keep(); const o = U.ov, v = b.dataset.v, r = o.rep; o.more = false;
    if (v === 'b2') Object.assign(r, { t: 'custom', u: 'w', n: 2, end: 'never' }); else Object.assign(r, { t: v, end: 'never' });
    renderOv();
  };
  const _c = ACT.s45c; ACT.s45c = function (b) { keep(); return _c.apply(this, arguments); };

  /* ---------- receita aberta pela Projeção com quantidades ajustadas ---------- */
  const _render = render;
  render = function () {
    _render.apply(this, arguments);
    try {
      const E = U.pjEdit; if (!E || NAV.rid !== E.rid || !window.PLAN_API) return;
      const pd = PLAN_API.curPlan()[E.i], x = pd && pd.meals[E.j] && pd.meals[E.j].items[E.n]; if (!x || !x.gp || !(x.gsum > 0)) return;
      const ban = document.querySelector('.pjban'); if (!ban || ban.querySelector('.gp46')) return;
      ban.insertAdjacentHTML('beforeend', '<p class="gp46">Ajustado por pessoa: faça <b>' + nf0.format(x.gsum) + ' g de prato pronto</b> (' + (D.people || []).filter(p => x.gp[p.id] > 0).map(p => esc(p.name) + ' ' + nf0.format(x.gp[p.id]) + ' g').join(', ') + '). Na conta abaixo, escolha “Prato pronto” e digite ' + nf0.format(x.gsum) + ' g.</p>');
    } catch (e) {}
  };

  /* ---------- Congelar e adiantar: em todas as receitas ---------- */
  if (typeof IC !== 'undefined' && !IC.snowflake) IC.snowflake = '<path d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11M9 4l3 2 3-2M9 20l3-2 3 2"/>';
  const FRZ = [
    { re: /p[aã]o de queijo/i, f: 'Use a opção “Quando” acima: congele as bolinhas cruas e asse direto do freezer.', a: 'Massa pronta dura 2 dias na geladeira, bem tampada.' },
    { re: /quiche|torta|empada/i, f: 'Massa crua (disco ou já na fôrma) congela 3 meses. A quiche assada congela em fatias 2 meses; aqueça no forno a 170 °C, 15 a 20 min.', a: 'Massa da véspera na geladeira; recheio cortado e refogado até 2 dias antes. Monte e asse no dia.' },
    { re: /rocambole|p[aã]o|pizza|roti|chapati|paratha|naan|tortilla|wrap|focaccia|esfiha|calzone/i, f: 'Assado e frio, congela 3 meses em saco (fatiado, se for pão grande). Massa crua também congela depois da primeira crescida; descongele na geladeira de véspera.', a: 'Massa pode crescer devagar na geladeira por até 48 horas: faça na véspera e só modele e asse no dia.' },
    { re: /panqueca|crepe|waffle|muffin|bolo|barrinha|cookie|biscoito|bolinho|falafel|coxinha/i, f: 'Pronto e frio, congela 2 a 3 meses com papel-manteiga entre as unidades. Aqueça direto do freezer (forno, airfryer ou frigideira).', a: 'Massa ou mistura seca medida até 2 dias antes; massa com fermento químico, só no dia.' },
    { re: /sopa|caldo|ensopado|puchero|curry|dal|khichdi|feij[aã]o|chili|ragu|bolonhesa|molho|cozido de|rajma|chole|chana|guisado|moqueca/i, f: 'Congela em porções por 3 meses (deixe 2 cm livres no pote). Batata, macarrão e creme não congelam bem: junte na hora de servir.', a: 'Fica até melhor no dia seguinte: até 3 dias na geladeira. Adiante o refogado (cebola, alho e tomate) e os legumes cortados até 2 dias antes.' },
    { re: /arroz|fried rice|nasi|biryani|pulao|risoto/i, f: 'Arroz cozido congela 1 mês em saco achatado; vai direto à panela ou ao micro-ondas.', a: 'Fried rice e arroz frito ficam melhores com arroz cozido na véspera (frio, mais soltinho). Legumes cortados até 2 dias antes.' },
    { re: /frango|carne|bife|peixe|salm[aã]o|atum|kebab|kofta|almôndega|alm[oô]ndega|tikka|satay|teriyaki|bulgogi|souvlaki|shawarma/i, f: 'Marine e congele cru na própria marinada (3 meses): descongela na geladeira de véspera já temperado. Pronto e desfiado, congela 2 a 3 meses.', a: 'Marinada de iogurte ou limão: até 24 horas antes na geladeira. Carne cozida: 3 dias na geladeira.' },
    { re: /salada|vinagrete|homus|hummus|raita|tzatziki|iogurte|ricota|paneer|coalhada|guacamole|salsa/i, f: 'Não congela: folhas, pepino, tomate cru e laticínios frescos soltam água e talham.', a: 'Corte os legumes e prepare o molho até 2 dias antes, em potes separados; misture só na hora. Homus e pastas: 4 dias na geladeira.' },
    { re: /ovo|omelete|fritada|shakshuka|tamago/i, f: 'Ovo mexido ou frito não congela bem. Muffin e fritada de forno congelam 2 meses.', a: 'Ovos cozidos com casca: 7 dias na geladeira. Legumes do recheio cortados até 2 dias antes.' }
  ];
  function frzOf(r) {
    const txt = [r.id, r.title, r.family, r.meta && r.meta.tipo, r.meta && r.meta.cat].concat((r.meta && r.meta.main) || []).join(' ');
    return FRZ.find(z => z.re.test(txt)) || { f: 'Pronto e frio, congela em porções por 2 a 3 meses, se não tiver folhas cruas, creme de leite ou batata. Descongele na geladeira de véspera.', a: 'Deixe legumes cortados, temperos medidos e o refogado prontos até 2 dias antes; no dia, só junte e cozinhe.' };
  }
  window.FRZ46 = frzOf;
  function frzHTML(r) {
    const z = frzOf(r), own = (r.options || []).some(o => o.id === 'plano' || /__plano$/.test(o.id));
    return '<div class="card frz46"><h3>' + ic('snowflake', 'sm') + ' Congelar e adiantar</h3>' + (own ? '<p class="hint">Esta receita tem a opção “Quando” lá em cima: ela muda os passos para congelar ou fazer na véspera.</p>' : '') +
      '<dl class="vdl"><dt>Congelar</dt><dd>' + esc(z.f) + '</dd><dt>Adiantar</dt><dd>' + esc(z.a) + '</dd></dl></div>';
  }
  const _rr46 = renderRecipe;
  renderRecipe = function (r) {
    _rr46.apply(this, arguments);
    try {
      if (!r || r.alim || r.quick) return; const el = views[r.id]; if (!el) return;
      const h = frzHTML(r), cur = el.querySelector('.frz46');
      if (cur) { cur.outerHTML = h; return; }
      const w = document.createElement('div'); w.innerHTML = h; const node = w.firstChild;
      const pl = el.querySelector('.val45, .plansec, .rfoot');
      if (pl && pl.parentNode) pl.parentNode.insertBefore(node, pl); else el.appendChild(node);
    } catch (e) { window.__v46Err = String(e && e.stack || e); }
  };

  window.V46 = { cadHTML };
  const st = document.createElement('style');
  st.textContent = [
    '.pwk{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px}.pwkt{display:flex;flex-direction:column;align-items:center;text-align:center}.pwkt small{color:var(--muted)}',
    '.pwkb{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 10px}.pwkl{font-size:.8rem;color:var(--muted)}',
    '.pgsum small{font-weight:400;opacity:.8}.pgpp{display:block;font-size:.68rem;color:var(--muted);margin:2px 0 0}',
    '.ajc{display:flex;align-items:center;gap:2px;justify-content:flex-end}.lkc1{border:0;background:none;cursor:pointer;font-size:.7rem;padding:0 2px;opacity:.55}.lkc1.on{opacity:1}td.lkc .ajin{outline:2px solid var(--warn,#b45309)}',
    '.ajgap{font-size:.78rem;margin:2px 0 8px 0;padding:6px 8px;border-radius:8px;background:color-mix(in srgb,var(--warn,#b45309) 12%,transparent)}.ajgap .kopt{margin:3px 4px 0 0}',
    '.cad46{margin-top:8px;padding:10px;border:1px dashed var(--line);border-radius:12px}.cad46 p{margin:0 0 6px}',
    '.it46 section{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 10px}.it46 h4{margin:0 0 8px;font-size:.95rem}.it46r{display:grid;grid-template-columns:2fr 1fr;gap:8px}.it46r label{display:flex;flex-direction:column;gap:3px}.it46r small{color:var(--muted)}',
    '.it46 .chip small{display:block;font-size:.68rem;opacity:.8}.it46 .chips{margin:4px 0 8px}.it46w{flex-wrap:nowrap!important;overflow-x:auto}.it46w .chip{flex:none}.it46x{margin-top:6px}.it46b{position:sticky;bottom:0;background:var(--surface);padding:8px 0}',
    '.gp46{margin:6px 0 0}.frz46 h3{display:flex;align-items:center;gap:6px}'
  ].join('\n');
  document.head.appendChild(st);
})();
