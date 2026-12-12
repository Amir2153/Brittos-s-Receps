/* ===== App 4.1 — páginas novas que não cabem nos arquivos antigos =====
   Consumo da semana (tocar numa barra do Equilíbrio), bioimpedância por CSV (bioimpedancia_familia.csv).
   Dados: só lê D.log (Registro) e grava em p.bio, como antes. */
(function () {
  const NK = ['kcal', 'prot', 'carb', 'fat'];
  const NAME = { prot: 'Proteína', carb: 'Carboidrato', fat: 'Gordura', kcal: 'Calorias', agua: 'Água' };
  const UNIT = { prot: 'g', carb: 'g', fat: 'g', kcal: 'kcal', agua: 'ml' };
  const f0 = v => nf0.format(Math.round(v || 0));
  const pct = (a, b) => b > 0 ? a / b * 100 : 0;
  const DSEM2 = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

  /* ---------- consumo da semana (domingo até hoje) ---------- */
  function consData(k, who) {
    const t = todayIso(), ws = addDays(t, -fromIso(t).getDay()), sp = window.selP && selP();
    const ps = who === 'fam' ? (D.people || []) : sp ? [sp] : [];
    const days = [];
    for (let d = ws; d <= t; d = addDays(d, 1)) {
      const rows = [];
      let water = 0;
      ps.forEach(p => {
        const L = logOf(p.id, d); if (!L) return;
        water += L.water || 0;
        (L.items || []).forEach(it => {
          if (!(it.g > 0)) return; const r = R(it.rid), n = it.n || {};
          rows.push({ id: it.rid, nm: r ? r.title : (it.nm || it.rid), p: p.name, g: it.g, v: (n[k] || 0) * it.g / 100, kc: (n.kcal || 0) * it.g / 100 });
        });
      });
      days.push({ d, rows, water });
    }
    return { days, ps };
  }
  function pageConsumo() {
    const o = U.cons || { k: 'prot', v: 'item', who: 'p' }, k = o.k, sp = window.selP && selP();
    const seg = (a, v, l, on) => '<button type="button" data-a="' + a + '" data-v="' + v + '" aria-pressed="' + on + '">' + l + '</button>';
    let h = '<button type="button" class="back" data-a="back">← Início</button>' +
      '<div class="chips">' + ['prot', 'carb', 'fat', 'kcal', 'agua'].map(x => '<button type="button" class="chip' + (x === k ? ' on' : '') + '" data-a="consk" data-v="' + x + '">' + NAME[x] + '</button>').join('') + '</div>' +
      '<div class="btnrow"><div class="seg">' + seg('consv', 'item', 'Por alimento', o.v !== 'data') + seg('consv', 'data', 'Por data', o.v === 'data') + '</div>' +
      '<div class="seg">' + seg('consw', 'p', sp ? esc(sp.name) : 'Pessoa', o.who !== 'fam') + seg('consw', 'fam', 'Família', o.who === 'fam') + '</div></div>';
    const C = consData(k === 'agua' ? 'kcal' : k, o.who);
    const t = todayIso(), ws = addDays(t, -fromIso(t).getDay());
    h += '<p class="hint">' + NAME[k] + ' de ' + (o.who === 'fam' ? 'toda a família' : sp ? esc(sp.name) : '—') + ', de domingo (' + dmy(ws) + ') até hoje, pelo que foi registrado em gramas no Registro.</p>';
    if (k === 'agua') {
      const tot = C.days.reduce((s, x) => s + x.water, 0);
      return h + '<section class="card"><div class="table-wrap"><table class="rtab"><thead><tr><th>Dia</th><th class="q">Água (ml)</th></tr></thead><tbody>' +
        C.days.map(x => '<tr><td>' + DSEM2[fromIso(x.d).getDay()] + ' ' + dmy(x.d) + '</td><td class="q">' + (x.water ? f0(x.water) : '—') + '</td></tr>').join('') +
        '</tbody><tfoot><tr><td>Total da semana</td><td class="q">' + f0(tot) + '</td></tr></tfoot></table></div></section>';
    }
    const all = []; C.days.forEach(x => x.rows.forEach(r => all.push(Object.assign({ d: x.d }, r))));
    if (!all.length) return h + '<p class="empty">Nada registrado nesta semana ainda. Use o Registro (prancheta no topo) e digite os gramas de cada pessoa.</p>';
    const u = UNIT[k], tot = all.reduce((s, r) => s + r.v, 0);
    if (o.v !== 'data') {
      const g = {}; all.forEach(r => { const x = g[r.id] = g[r.id] || { id: r.id, nm: r.nm, g: 0, v: 0, n: 0 }; x.g += r.g; x.v += r.v; x.n++; });
      const L = Object.keys(g).map(i => g[i]).sort((a, b) => b.v - a.v);
      h += '<section class="card"><div class="table-wrap"><table class="rtab"><thead><tr><th>Alimento ou receita</th><th class="q">Comido</th><th class="q">' + NAME[k] + ' (' + u + ')</th><th class="q">% da semana</th></tr></thead><tbody>' +
        L.map(x => '<tr><td><button type="button" class="rlink" data-a="open" data-id="' + esc(x.id) + '">' + esc(x.nm) + '</button><small>' + x.n + (x.n === 1 ? ' vez' : ' vezes') + '</small></td><td class="q">' + (x.g >= 1000 ? nf1.format(x.g / 1000) + ' kg' : f0(x.g) + ' g') + '</td><td class="q">' + (k === 'kcal' ? f0(x.v) : nf1.format(x.v)) + '</td><td class="q">' + f0(tot ? x.v / tot * 100 : 0) + '%</td></tr>').join('') +
        '</tbody><tfoot><tr><td>Total</td><td></td><td class="q">' + (k === 'kcal' ? f0(tot) : nf1.format(tot)) + '</td><td class="q">100%</td></tr></tfoot></table></div></section>';
    } else {
      h += C.days.filter(x => x.rows.length).map(x => { const st = x.rows.reduce((s, r) => s + r.v, 0), rs = x.rows.slice().sort((a, b) => b.v - a.v);
        return '<section class="card"><div class="shh"><b>' + DSEM2[fromIso(x.d).getDay()] + ', ' + dmy(x.d) + '</b><b>' + (k === 'kcal' ? f0(st) : nf1.format(st)) + ' ' + u + '</b></div>' +
          rs.map(r => '<div class="shh"><span>' + esc(r.nm) + ' <small class="hint">' + f0(r.g) + ' g' + (o.who === 'fam' ? ' · ' + esc(r.p) : '') + '</small></span><span>' + (k === 'kcal' ? f0(r.v) : nf1.format(r.v)) + ' ' + u + '</span></div>').join('') + '</section>'; }).join('');
    }
    return h;
  }
  ACT.consk = function (b) { U.cons = Object.assign({}, U.cons, { k: b.dataset.v }); rerender(); };
  ACT.consv = function (b) { U.cons = Object.assign({}, U.cons, { v: b.dataset.v }); rerender(); };
  ACT.consw = function (b) { U.cons = Object.assign({}, U.cons, { who: b.dataset.v }); rerender(); };
  PAGES.consumo = 'Consumo da semana'; PAGES.analist = 'Análise';

  /* ---------- bioimpedância por CSV ---------- */
  const BMAP = { data: 'd', sexo: 'sexo', idade: 'idade', altura_cm: 'alt', peso_kg: 'peso', gordura_pct: 'gord', massa_magra_kg: 'magra', musculo_esqueletico_kg: 'musc', tmb_kcal: 'tmb', gordura_visceral: 'visc',
    gordura_kg: 'gkg', musculo_kg: 'muscT', agua_kg: 'aguakg', proteina_kg: 'protkg', mineral_kg: 'minkg', imc: 'imc', gordura_subcutanea_pct: 'subc', idade_corpo: 'idc', peso_alvo_kg: 'alvo', pontuacao: 'pont', smi: 'smi', whr: 'whr' };
  const BEXTRA = [['gkg', 'Massa gorda', 'kg'], ['muscT', 'Músculo total', 'kg'], ['aguakg', 'Água', 'kg'], ['protkg', 'Proteína', 'kg'], ['minkg', 'Minerais', 'kg'], ['imc', 'IMC', ''], ['subc', 'Gordura subcutânea', '%'], ['idc', 'Idade do corpo', 'anos'], ['alvo', 'Peso alvo', 'kg'], ['pont', 'Pontuação', ''], ['smi', 'SMI', 'kg/m²'], ['whr', 'Cintura/quadril', '']];
  function csvParse(txt) {
    txt = String(txt || '').replace(/^﻿/, ''); const sep = (txt.split('\n')[0].match(/;/g) || []).length > (txt.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
    return txt.split(/\r?\n/).filter(l => l.trim()).map(l => { const out = []; let c = '', q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"') { if (l[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; } else if (ch === '"') q = true; else if (ch === sep) { out.push(c); c = ''; } else c += ch; } out.push(c); return out.map(x => x.trim()); });
  }
  function bioFromCsv(txt) {
    const rows = csvParse(txt); if (rows.length < 2) return { ok: 0, miss: [], err: 'Arquivo vazio.' };
    const hd = rows[0].map(h => norm(h).replace(/\s+/g, '_')), mi = hd.findIndex(h => h === 'membro' || h === 'nome' || h === 'pessoa');
    if (mi < 0) return { ok: 0, miss: [], err: 'Falta a coluna "membro".' };
    let ok = 0; const miss = [], who = [];
    rows.slice(1).forEach(r => {
      const nm = norm(r[mi] || '').trim(); if (!nm) return;
      const p = (D.people || []).find(x => norm(x.name).trim() === nm) || (D.people || []).find(x => norm(x.name).split(' ')[0] === nm.split(' ')[0]);
      if (!p) { miss.push(r[mi]); return; }
      const o = {}; hd.forEach((h, i) => { const f = BMAP[h]; if (!f || i === mi) return; const v = r[i]; if (v == null || v === '') return;
        if (f === 'd') { const m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); o.d = m ? m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0') : v; }
        else if (f === 'sexo') o.sexo = /^f/i.test(v) ? 'F' : 'M';
        else { const n = parseFloat(String(v).replace(',', '.')); if (isFinite(n)) o[f] = n; } });
      if (!o.d) o.d = todayIso();
      if (o.aguakg && o.peso) o.agua = Math.round(o.aguakg / o.peso * 1000) / 10;
      if (!o.magra && o.peso && o.gkg) o.magra = Math.round((o.peso - o.gkg) * 10) / 10;
      const prev = (p.bio || []).slice().sort((a, b) => a.d < b.d ? 1 : -1)[0] || {};
      ['idade', 'alt', 'sexo'].forEach(f => { if (o[f] == null && prev[f] != null) o[f] = prev[f]; });
      if (o.alt && o.alt < 3) o.alt *= 100;
      p.bio = (p.bio || []).filter(x => x.d !== o.d).concat([o]); ok++; who.push(p.name + ' (' + dmy(o.d) + ')');
    });
    return { ok, miss, who };
  }
  window.BIO_EXTRA = BEXTRA;
  const _bf = INP.biofile;
  INP.biofile = function (t, e) {
    if (e && e.type !== 'change') return; const fl = t.files && t.files[0]; if (!fl) return;
    if (!/\.csv$/i.test(fl.name) && !/csv|text\/plain/.test(fl.type)) return _bf.apply(this, arguments);
    fl.text().then(txt => { const r = bioFromCsv(txt);
      if (!r.ok) { toast(r.err || 'Nenhum membro do arquivo bate com os nomes da família.'); return; }
      save(); rerender(); try { v40Act('Bioimpedância por arquivo: ' + r.who.join(', ')); } catch (err) {}
      toast('Bioimpedância preenchida: ' + r.who.join(', ') + (r.miss.length ? '. Sem cadastro: ' + r.miss.join(', ') : '') + '.'); });
  };


  /* ---------- Metas de macronutrientes: cadeados, setas que reequilibram, gerar pela bioimpedância e objetivo ---------- */
  const MAC = ['kcal', 'carb', 'prot', 'fat', 'agua'], EK = { prot: 4, carb: 4, fat: 9 };
  const OBJ = [['recomp', 'Reestruturação corporal'], ['perda', 'Perda de peso'], ['massa', 'Ganho de massa muscular'], ['manter', 'Manter o peso'], ['crianca', 'Crescimento (criança)']];
  window.OBJ_TYPES = OBJ;
  function LK() { if (!D.glock || typeof D.glock !== 'object') D.glock = { col: {}, cell: {} }; D.glock.col = D.glock.col || {}; D.glock.cell = D.glock.cell || {}; return D.glock; }
  const locked = (pid, k) => !!(LK().col[k] || (LK().cell[pid] || {})[k]);
  const ageOf = p => { if (p.nasc) { const b = fromIso(p.nasc), t = fromIso(todayIso()); let a = t.getFullYear() - b.getFullYear(); if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--; return a; } const b = lastBio(p); return b && b.idade ? b.idade : null; };
  window.ageOf = ageOf;
  const lastBio = p => (p.bio || []).slice().sort((a, b) => a.d < b.d ? 1 : -1)[0] || null;
  const objOf = p => (p.objs && p.objs[0] && p.objs[0].t) || p.obj || (ageOf(p) != null && ageOf(p) < 18 ? 'crianca' : 'recomp');
  const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : 0; };
  function rebalance(r, pid, k) {
    const g = r.g, v = {}; ['kcal', 'prot', 'carb', 'fat'].forEach(x => { v[x] = num(g[x]); });
    const E = x => v[x] * EK[x], macros = ['prot', 'carb', 'fat'];
    if (k === 'kcal') {
      const free = macros.filter(x => !locked(pid, x)), fixed = macros.filter(x => locked(pid, x)).reduce((s, x) => s + E(x), 0), cur = free.reduce((s, x) => s + E(x), 0);
      if (free.length && cur > 0) { const f = Math.max(0, v.kcal - fixed) / cur; free.forEach(x => { v[x] *= f; }); }
    } else if (macros.indexOf(k) >= 0) {
      const free = macros.filter(x => x !== k && !locked(pid, x));
      if (free.length) { const fixed = macros.filter(x => x !== k && locked(pid, x)).reduce((s, x) => s + E(x), 0), cur = free.reduce((s, x) => s + E(x), 0), room = Math.max(0, v.kcal - E(k) - fixed);
        if (cur > 0) free.forEach(x => { v[x] *= room / cur; }); else free.forEach(x => { v[x] = room / free.length / EK[x]; }); }
      else if (!locked(pid, 'kcal')) v.kcal = macros.reduce((s, x) => s + E(x), 0);
    } else return;
    ['kcal', 'prot', 'carb', 'fat'].forEach(x => { g[x] = String(Math.max(0, Math.round(v[x]))); });
  }
  function kidKcal(age, F, act) {
    const a = Math.max(1, Math.min(18, Math.round(age || 0)));
    /* v4.7: coluna "ativa" da mesma tabela (Diretrizes dos EUA 2020–2025); é o padrão das crianças */
    if (act !== 'mod') return (F ? [1000, 1000, 1400, 1400, 1600, 1600, 1800, 1800, 2000, 2000, 2200, 2200, 2200, 2400, 2400, 2400, 2400, 2400] : [1000, 1000, 1400, 1600, 1800, 1800, 2000, 2000, 2200, 2200, 2400, 2600, 2800, 3000, 3200, 3200, 3200, 3200])[a - 1];
    const TF = [900, 1000, 1200, 1200, 1200, 1400, 1400, 1400, 1600, 1600, 1800, 1800, 2000, 2000, 2000, 2000, 2000, 2000];
    const TM = [900, 1000, 1400, 1400, 1400, 1600, 1600, 1600, 1800, 1800, 2000, 2200, 2200, 2400, 2600, 2800, 2800, 2800];
    return (F ? TF : TM)[a - 1];
  }
  window.kidKcal = kidKcal;
  function genFor(p, r) {
    const b = lastBio(p) || {}, age = ageOf(p), sexo = b.sexo || p.sexo || 'M', peso = b.peso || num(p.peso), lbm = b.magra || (peso && b.gord ? peso * (1 - b.gord / 100) : 0);
    let tmb = b.tmb || (lbm ? 370 + 21.6 * lbm : 0);
    if (!tmb && peso && b.alt && age) tmb = 10 * peso + 6.25 * b.alt - 5 * age + (sexo === 'F' ? -161 : 5);
    const kid = age != null && age < 18, obj = kid ? 'crianca' : objOf(p);
    /* crianças: abaixo de 7 anos (ou sem bioimpedância) pela tabela de calorias por idade das Diretrizes Alimentares dos EUA 2020–2025 (atividade moderada) */
    const sx0 = b.sexo || p.sexo, act = (r && r.atv) || p.katv || 'ativo', dga = kid ? (sx0 ? kidKcal(age, sx0 === 'F', act) : (kidKcal(age, true, act) + kidKcal(age, false, act)) / 2) : 0, byAge = kid && (age < 7 || !tmb);
    if (!tmb && !kid) return age == null ? 'sem bioimpedância e sem data de nascimento' : 'sem bioimpedância (peso e massa magra ou taxa basal)';
    let exAvg = 0; if (!kid && window.burnedDay) { let n = 0; for (let i = 1; i <= 14; i++) { const bu = burnedDay(p, addDays(todayIso(), -i)); if (bu) { exAvg += bu.exK; n++; } } exAvg = n ? exAvg / 14 : 0; }
    const tdee = kid ? (byAge ? dga : Math.max(dga * 0.8, Math.min(dga * 1.25, tmb * 1.6))) : tmb * 1.22 + exAvg; /* mesmo modelo do Diário: sono 0,95 + acordado 1,35 da basal, mais a média de exercício das 2 últimas semanas */
    let kcal = obj === 'perda' || obj === 'gordura' ? tdee - 500 : obj === 'massa' ? tdee + 300 : obj === 'recomp' ? tdee - 250 : tdee;
    if (!kid) kcal = Math.max(kcal, sexo === 'F' ? 1200 : 1500, tmb);
    const g = r.g, L = x => locked(p.id, x);
    if (L('kcal')) kcal = num(g.kcal);
    let prot = kid ? Math.max((age < 4 ? 1.05 : age < 14 ? 0.95 : 0.85) * (peso || 0), kcal * 0.15 / 4) : (lbm || peso * 0.75) * (obj === 'perda' || obj === 'gordura' ? 2.2 : obj === 'recomp' ? 2.2 : obj === 'massa' ? 2.0 : 1.6);
    if (L('prot')) prot = num(g.prot);
    let fat = kcal * (kid ? (age < 4 ? 0.35 : 0.30) : obj === 'manter' ? 0.30 : 0.27) / 9; if (L('fat')) fat = num(g.fat);
    let carb = Math.max(0, (kcal - prot * 4 - fat * 9) / 4);
    if (L('carb')) { carb = num(g.carb); if (!L('fat')) fat = Math.max(0, (kcal - prot * 4 - carb * 4) / 9); else if (!L('kcal')) kcal = prot * 4 + carb * 4 + fat * 9; }
    const agua = kid ? (age < 4 ? 1300 : age < 9 ? 1700 : age < 14 ? (sexo === 'F' ? 2100 : 2400) : (sexo === 'F' ? 2300 : 3300)) : Math.min(4000, Math.round(35 * peso / 50) * 50);
    const set = (x, v) => { if (!L(x)) g[x] = String(Math.round(v)); };
    set('kcal', kcal); set('prot', prot); set('fat', fat); set('carb', carb); set('agua', agua);
    if (!L('fiber')) g.fiber = String(Math.round(kcal / 1000 * 14));
    const m = r.m, adult = !kid, F = sexo === 'F';
    const MV = { na: kid ? (age < 9 ? 1500 : 1800) : 2000, fe: kid ? (age < 9 ? 10 : age < 14 ? 8 : F ? 15 : 11) : F && age < 51 ? 18 : 8, ca: kid ? (age < 9 ? 1000 : 1300) : (F && age > 50) || age > 70 ? 1200 : 1000,
      k: kid ? (age < 9 ? 2300 : age < 14 ? (F ? 2300 : 2500) : (F ? 2300 : 3000)) : F ? 2600 : 3400, mg: kid ? (age < 9 ? 130 : age < 14 ? 240 : F ? 360 : 410) : F ? 320 : 420, zn: kid ? (age < 9 ? 5 : 8) : F ? 8 : 11,
      sat: kcal * 0.10 / 9, addsugar: kcal * (kid ? 0.05 : 0.10) / 4, fol: kid ? (age < 9 ? 200 : 300) : 400 };
    Object.keys(MV).forEach(x => { if (!L(x)) m[x] = String(Math.round(MV[x])); });
    return '';
  }
  mallForm = function (o) {
    const LKc = LK().col, lockB = (pid, k) => { const on = pid ? !!(LK().cell[pid] || {})[k] : !!LKc[k]; return '<button type="button" class="lkb' + (on ? ' on' : '') + '" data-a="mlock" data-k="' + k + '"' + (pid ? ' data-p="' + pid + '"' : '') + ' aria-pressed="' + on + '" title="' + (on ? 'Destravar' : 'Travar') + (pid ? '' : ' a coluna inteira') + '">' + (on ? '🔒' : '🔓') + '</button>'; };
    const MI = [{ k: 'fiber', l: 'Fibras', u: 'g', g: 1 }].concat(MICROS);
    const colL = { kcal: ['Calorias', 'kcal'], carb: ['Carboidrato', 'g'], prot: ['Proteína', 'g'], fat: ['Gordura', 'g'], agua: ['Água', 'ml'] };
    const th = '<th class="nm" scope="col">Pessoa <button type="button" class="iconb sm" data-a="mgen" title="Gerar para todos pela bioimpedância e objetivo" aria-label="Gerar para todos">' + ic('swap', 'sm') + '</button></th><th scope="col">Nascimento</th>' +
      MAC.map((k, i) => '<th scope="col"' + (i === 0 ? ' class="grp"' : '') + '>' + colL[k][0] + '<small>' + colL[k][1] + '</small>' + lockB(null, k) + '</th>').join('') +
      MI.map((m, i) => '<th scope="col"' + (i === 0 ? ' class="grp"' : '') + '>' + m.l + '<small>' + m.u + '</small>' + lockB(null, m.k) + '</th>').join('') + '<th scope="col" class="grp">Objetivo</th>';
    const cell = (pid, kind, k, v, lab, grp, step) => '<td' + (grp ? ' class="grp"' : '') + '><div class="mc"><input type="text" inputmode="decimal" autocomplete="off" value="' + esc(v) + '" aria-label="' + esc(lab) + '" data-i="mallv" data-p="' + pid + '" data-t="' + kind + '" data-k="' + k + '"' + (locked(pid, k) ? ' class="lkd" readonly' : '') + '>' +
      (step && !locked(pid, k) ? '<span class="stp"><button type="button" data-a="mgstep" data-p="' + pid + '" data-k="' + k + '" data-d="1" aria-label="Mais">▲</button><button type="button" data-a="mgstep" data-p="' + pid + '" data-k="' + k + '" data-d="-1" aria-label="Menos">▼</button></span>' : '') + lockB(pid, k) + '</div></td>';
    const tb = D.people.filter(p => o.rows[p.id]).map(p => { const r = o.rows[p.id], a = ageOf(p), e = ['prot', 'carb', 'fat'].reduce((s, x) => s + num(r.g[x]) * EK[x], 0), kc = num(r.g.kcal), bad = kc > 0 && Math.abs(e - kc) / kc > 0.05;
      return '<tr><th class="nm" scope="row" title="' + esc(p.name) + '"><span>' + esc(p.name) + (a != null ? ' <small>' + a + ' anos</small>' : '') + (a != null && a < 18 ? ' <select class="inp sm matv" data-i="matv" data-p="' + p.id + '" title="Atividade (para a tabela de calorias por idade)"><option value="ativo"' + ((r.atv || 'ativo') === 'ativo' ? ' selected' : '') + '>ativa</option><option value="mod"' + (r.atv === 'mod' ? ' selected' : '') + '>moderada</option></select>' : '') + '</span><button type="button" class="iconb sm" data-a="mgen" data-p="' + p.id + '" title="Gerar ' + esc(p.name) + ' pela bioimpedância e objetivo" aria-label="Gerar ' + esc(p.name) + '">' + ic('swap', 'sm') + '</button>' + (bad ? '<small class="mbad">macros = ' + nf0.format(e) + ' kcal</small>' : '') + '</th>' +
        '<td><input type="date" class="mdate" value="' + esc(r.nasc || '') + '" data-i="mnasc" data-p="' + p.id + '" aria-label="Nascimento de ' + esc(p.name) + '"></td>' +
        MAC.map((k, i) => cell(p.id, 'g', k, r.g[k], colL[k][0] + ' de ' + p.name, i === 0, true)).join('') +
        MI.map((m, i) => cell(p.id, m.g ? 'g' : 'm', m.k, m.g ? r.g[m.k] : r.m[m.k], m.l + ' de ' + p.name, i === 0, false)).join('') +
        '<td class="grp"><select class="inp sm" data-i="mobj" data-p="' + p.id + '">' + OBJ.map(x => '<option value="' + x[0] + '"' + ((r.obj || objOf(p)) === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></td></tr>'; }).join('');
    return '<p class="hint">Uma pessoa por linha. ' + ic('swap', 'sm') + ' ao lado do nome gera a linha inteira pela última bioimpedância, a idade e o objetivo; ao lado de "Pessoa" gera para todos. Cadeado trava a célula (ou, no título, a coluna inteira): o que está travado não muda ao gerar nem ao equilibrar. As setas mudam um valor e reequilibram os outros: mexer nas calorias divide entre carboidrato, proteína e gordura; mexer num macro tira ou põe nos outros dois para as calorias fecharem.</p>' +
      '<div class="mallw"><table class="mall"><thead><tr>' + th + '</tr></thead><tbody>' + tb + '</tbody></table></div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="mallsave">Salvar todos</button><button type="button" class="btn" data-a="medit">Voltar</button></div>';
  };
  const _md = mallDraft;
  mallDraft = function () { const o = _md.apply(this, arguments); D.people.forEach(p => { const r = o.rows[p.id]; if (!r) return; r.nasc = p.nasc || ''; r.obj = objOf(p); r.atv = p.katv || 'ativo'; }); o.orig = JSON.parse(JSON.stringify(o.rows)); return o; };
  const _ms = ACT.mallsave;
  ACT.mallsave = function () {
    const o = U.ov; if (o && o.rows) D.people.forEach(p => { const r = o.rows[p.id]; if (!r) return; if (r.nasc !== (p.nasc || '')) { p.nasc = r.nasc || undefined; } if (r.atv) p.katv = r.atv;
      if (r.obj && r.obj !== objOf(p)) { p.objs = p.objs || []; if (p.objs[0]) p.objs[0].t = r.obj; else p.objs.unshift({ t: r.obj }); } });
    return _ms.apply(this, arguments);
  };
  function rowSync(pid) { const r = U.ov.rows[pid]; $$('#layer input[data-i="mallv"][data-p="' + pid + '"]').forEach(i => { const v = r[i.dataset.t][i.dataset.k]; if (i.value !== v) { i.value = v; i.classList.add('chg'); } }); }
  ACT.mgstep = function (b) { const o = U.ov, d = b.dataset, r = o && o.rows[d.p]; if (!r) return; const st = d.k === 'kcal' ? 10 : d.k === 'agua' ? 100 : 1;
    r.g[d.k] = String(Math.max(0, Math.round(num(r.g[d.k]) + st * Number(d.d)))); rebalance(r, d.p, d.k); rowSync(d.p); };
  ACT.mlock = function (b) { const L = LK(), d = b.dataset; if (d.p) { L.cell[d.p] = L.cell[d.p] || {}; L.cell[d.p][d.k] = !L.cell[d.p][d.k]; } else L.col[d.k] = !L.col[d.k]; save();
    const sc = $('#layer .mallw'), x = sc ? sc.scrollLeft : 0; renderOv(); const sc2 = $('#layer .mallw'); if (sc2) sc2.scrollLeft = x; };
  ACT.mgen = function (b) { const o = U.ov, pid = b.dataset.p, ps = D.people.filter(p => o.rows[p.id] && (!pid || p.id === pid)), err = [];
    ps.forEach(p => { const r = o.rows[p.id], saveObj = p.objs ? JSON.stringify(p.objs) : null; if (r.obj) { p.objs = p.objs || []; if (p.objs[0]) p.objs[0].t = r.obj; else p.objs.unshift({ t: r.obj }); } if (r.nasc) p.nasc = r.nasc;
      const e = genFor(p, r); if (saveObj == null) delete p.objs; else p.objs = JSON.parse(saveObj); if (e) err.push(p.name + ': ' + e); });
    const sc = $('#layer .mallw'), x = sc ? sc.scrollLeft : 0; renderOv(); const sc2 = $('#layer .mallw'); if (sc2) sc2.scrollLeft = x;
    toast(err.length ? 'Não gerei ' + err.join('; ') + '.' : 'Sugestão pronta. Confira e toque em Salvar todos.'); };
  const _mv = INP.mallv;
  INP.mallv = function (t, e) { _mv.apply(this, arguments); if (e && e.type === 'change' && t.dataset.t === 'g' && ['kcal', 'prot', 'carb', 'fat'].indexOf(t.dataset.k) >= 0) { rebalance(U.ov.rows[t.dataset.p], t.dataset.p, t.dataset.k); rowSync(t.dataset.p); } };
  INP.mnasc = function (t) { const r = U.ov && U.ov.rows[t.dataset.p]; if (r) r.nasc = t.value; };
  INP.matv = function (t) { const r = U.ov && U.ov.rows[t.dataset.p]; if (r) r.atv = t.value; };
  INP.mobj = function (t) { const r = U.ov && U.ov.rows[t.dataset.p]; if (r) r.obj = t.value; };

  /* ---------- Metas: objetivos em ordem (principal, secundário…), valor, data e viabilidade ---------- */
  const GOALT = { recomp: ['Reestruturação corporal', '% de gordura', '%'], perda: ['Perder peso', 'peso alvo', 'kg'], gordura: ['Chegar a um % de gordura', '% de gordura', '%'],
    massa: ['Ganhar massa muscular', 'ganhar', 'kg de músculo'], manter: ['Manter o peso', 'peso', 'kg'], crianca: ['Crescimento (criança)', '', ''] };
  const ORD = ['Principal', 'Secundária', 'Terciária'];
  function goalCalc(p, g) {
    const b = lastBio(p); if (!b || !b.peso) return { msg: 'Suba a bioimpedância para calcular.', c: '' };
    const peso = b.peso, gp = b.gord || (b.gkg ? b.gkg / peso * 100 : 0), fm = peso * gp / 100, lbm = peso - fm, t = todayIso();
    const wk = g.until && g.until > t ? (fromIso(g.until) - fromIso(t)) / 864e5 / 7 : 0, v = Number(g.v) || 0;
    let need = '', rate = 0, lim = [0, 0], unit = '', pace = 0, total = 0, fatLoss = 0;
    if ((g.t === 'recomp' || g.t === 'gordura') && v > 0) { const lbm2 = g.t === 'recomp' ? lbm + 1.5 : lbm, w2 = lbm2 / (1 - v / 100); fatLoss = Math.max(0, fm - w2 * v / 100); total = fatLoss; pace = 0.5; lim = [0.5, 0.8]; unit = 'kg de gordura por semana';
      need = 'Perder ' + nf1.format(fatLoss) + ' kg de gordura' + (g.t === 'recomp' ? ' e ganhar cerca de 1,5 kg de massa magra' : '') + ' (peso final ≈ ' + nf1.format(w2) + ' kg).'; }
    else if (g.t === 'perda' && v > 0) { total = Math.max(0, peso - v); fatLoss = total; pace = peso * 0.0075; lim = [peso * 0.0075, peso * 0.01]; unit = 'kg por semana'; need = 'Perder ' + nf1.format(total) + ' kg.'; }
    else if (g.t === 'massa' && v > 0) { total = v; pace = 0.125; lim = [0.125, 0.25]; unit = 'kg de músculo por semana'; need = 'Ganhar ' + nf1.format(v) + ' kg de músculo.'; }
    else if (g.t === 'manter') return { msg: 'Manter perto de ' + nf1.format(v || peso) + ' kg.', c: 'g', def: 0 };
    else return { msg: g.t === 'crianca' ? 'Metas pela idade (tabela de Metas de todos).' : 'Escreva o valor.', c: '' };
    const prev = pace > 0 ? addDays(t, Math.ceil(total / pace * 7)) : '';
    if (!wk) return { msg: need + ' Num ritmo seguro, fica pronto por volta de ' + (prev ? dlong(prev) : '—') + '.', c: '', prev, def: fatLoss > 0 && prev ? fatLoss * 7700 / Math.max(1, (fromIso(prev) - fromIso(t)) / 864e5) : 0 };
    rate = total / wk; const c = rate <= lim[0] ? 'g' : rate <= lim[1] ? 'y' : 'r';
    const def = fatLoss > 0 ? fatLoss * 7700 / (wk * 7) : 0;
    return { msg: need + ' Até ' + dlong(g.until) + ': ' + nf1.format(rate) + ' ' + unit + (def ? ', déficit de ' + nf0.format(def) + ' kcal por dia' : '') + '. ' + (c === 'g' ? 'Dá para fazer.' : c === 'y' ? 'Apertado: exige constância.' : 'Muito difícil (agressivo demais).') + (prev ? ' Data prevista num ritmo seguro: ' + dlong(prev) + '.' : ''), c, prev, def };
  }
  window.goalCalc = goalCalc;
  function goalSuggest(p, g) {
    const b = lastBio(p); if (!b || !b.peso) return false; const peso = b.peso, gp = b.gord || 0, F = (b.sexo || p.sexo) === 'F';
    if (g.t === 'recomp' || g.t === 'gordura') g.v = Math.round(Math.max(F ? 24 : 15, gp - 10));
    else if (g.t === 'perda') g.v = Math.round(b.alvo || (b.alt ? 24.9 * Math.pow(b.alt / 100, 2) : peso * 0.9));
    else if (g.t === 'massa') g.v = 3;
    else if (g.t === 'manter') g.v = Math.round(peso);
    const c = goalCalc(p, g); if (c.prev) g.until = c.prev; return true;
  }
  function goalsCard(p) {
    const L = p.objs || [];
    const row = (g, i) => { const T = GOALT[g.t] || GOALT.recomp, c = goalCalc(p, g);
      return '<div class="gobj"><div class="gobh"><span class="bdg">' + (ORD[i] || (i + 1) + 'ª') + '</span><select class="inp sm" data-i="gobt" data-v="' + i + '">' + Object.keys(GOALT).map(k => '<option value="' + k + '"' + (k === g.t ? ' selected' : '') + '>' + GOALT[k][0] + '</option>').join('') + '</select>' +
        '<button type="button" class="iconb sm" data-a="gobsug" data-v="' + i + '" title="Sugerir pela bioimpedância" aria-label="Sugerir pela bioimpedância">' + ic('swap', 'sm') + '</button><button type="button" class="iconb sm" data-a="gobmv" data-v="' + i + '" data-d="-1" aria-label="Subir"' + (i ? '' : ' disabled') + '>' + ic('chevu', 'sm') + '</button><button type="button" class="iconb sm" data-a="gobmv" data-v="' + i + '" data-d="1" aria-label="Descer"' + (i < L.length - 1 ? '' : ' disabled') + '>' + ic('down', 'sm') + '</button><button type="button" class="iconb sm" data-a="gobdel" data-v="' + i + '" aria-label="Apagar">' + ic('trash', 'sm') + '</button></div>' +
        (T[1] ? '<div class="gobf"><label><small>' + T[1] + '</small><span><input class="inp sm" type="text" inputmode="decimal" data-i="gobv" data-v="' + i + '" value="' + (g.v != null ? String(g.v).replace('.', ',') : '') + '"> ' + T[2] + '</span></label><label><small>até</small><input class="inp sm" type="date" data-i="gobd" data-v="' + i + '" value="' + esc(g.until || '') + '"></label></div>' : '') +
        '<p class="gobm' + (c.c ? ' f' + c.c : '') + '">' + (c.c ? '<i></i>' : '') + esc(c.msg) + '</p></div>'; };
    return '<section class="card gobs"><h3>' + ic('target', 'sm') + ' Metas de ' + esc(p.name) + '</h3><p class="hint">A ordem diz o que vem primeiro. ' + ic('swap', 'sm') + ' sugere valor e data pela última bioimpedância; a cor diz se a data é viável (verde), apertada (amarelo) ou difícil demais (vermelho). A principal vale também na tabela de Metas de todos e guia o Diário.</p>' +
      (L.length ? L.map(row).join('') : '<p class="empty">Nenhuma meta ainda.</p>') + '<div class="btnrow">' + (L.length ? '<button type="button" class="btn sm pri" data-a="gobsave">' + ic('check', 'sm') + ' Salvar metas</button>' : '') + '<button type="button" class="btn sm" data-a="gobadd">' + ic('plus', 'sm') + ' Adicionar meta</button></div></section>';
  }
  const gP = () => window.selP && selP();
  ACT.gobadd = function () { const p = gP(); if (!p) return; p.objs = p.objs || []; const g = { t: p.objs.length ? 'massa' : (ageOf(p) != null && ageOf(p) < 18 ? 'crianca' : 'recomp') }; goalSuggest(p, g); p.objs.push(g); save(); rerender(); };
  ACT.gobdel = function (b) { const p = gP(); p.objs.splice(+b.dataset.v, 1); save(); rerender(); };
  ACT.gobmv = function (b) { const p = gP(), l = p.objs, i = +b.dataset.v, j = i + +b.dataset.d; if (j < 0 || j >= l.length) return; const t = l[i]; l[i] = l[j]; l[j] = t; save(); rerender(); };
  ACT.gobsug = function (b) { const p = gP(), g = p.objs[+b.dataset.v]; if (!goalSuggest(p, g)) { toast('Suba a bioimpedância de ' + p.name + ' primeiro.'); return; } save(); rerender(); };
  INP.gobt = function (t) { const p = gP(), g = p.objs[+t.dataset.v]; g.t = t.value; delete g.v; goalSuggest(p, g); save(); rerender(); };
  function gobMsg(t, p, g) { const box = t.closest('.gobj'), m = box && box.querySelector('.gobm'); if (!m) return; const c = goalCalc(p, g); m.className = 'gobm' + (c.c ? ' f' + c.c : ''); m.innerHTML = (c.c ? '<i></i>' : '') + esc(c.msg); }
  INP.gobv = function (t) { const p = gP(), g = p.objs[+t.dataset.v], v = parseFloat(t.value.replace(',', '.')); if (isFinite(v)) g.v = v; else delete g.v; save(); gobMsg(t, p, g); };
  INP.gobd = function (t) { const p = gP(), g = p.objs[+t.dataset.v]; if (t.value) g.until = t.value; else delete g.until; save(); gobMsg(t, p, g); };
  ACT.gobsave = function () { $$('[data-i="gobv"],[data-i="gobd"]').forEach(t => { (t.dataset.i === 'gobv' ? INP.gobv : INP.gobd)(t); }); save(); rerender(); toast('Metas salvas.'); };
  /* antes de qualquer toque num botão, grava o que estiver nos campos de meta (no celular a data às vezes ainda não disparou "change") */
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-a]'); if (!b || !$('.gobs')) return; $$('[data-i="gobv"],[data-i="gobd"]').forEach(t => { try { (t.dataset.i === 'gobv' ? INP.gobv : INP.gobd)(t); } catch (x) {} }); }, true);
  const _sm2 = screenMetas;
  screenMetas = function () { const p = gP(), h = _sm2.apply(this, arguments); if (!p) return h; const i = h.indexOf('<div class="seg'); return i >= 0 ? h.slice(0, i) + goalsCard(p) + h.slice(i) : goalsCard(p) + h; };

  /* ---------- Diário: mês inteiro e a coluna do coach ---------- */
  function coachDay(p, d, ctx) {
    const t = todayIso(), kt = Number(p.goal.kcal) || 0, fi = dayIn(p, d), bu = burnedDay(p, d), bf = burnedDay(p, d, true), base = bf ? bf.total : 0;
    if (d > t) return { tx: 'comer ' + nf0.format(kt) + ' · queimar ' + nf0.format(base + ctx.exT), cls: 'fut' };
    if (d < t) { if (!(fi.kcal > 0)) return { tx: 'sem registro', cls: 'mut' }; const net = (bu ? bu.total : base) - fi.kcal, dif = net - ctx.def;
      return { tx: Math.abs(dif) < 100 ? 'no plano' : dif > 0 ? nf0.format(dif) + ' kcal melhor que o plano' : nf0.format(-dif) + ' kcal acima do plano', cls: Math.abs(dif) < 100 ? 'ok' : dif > 0 ? 'ok' : 'bad' }; }
    /* hoje: compensa o saldo da semana (desde domingo) dividido pelos dias que faltam */
    const ws = addDays(t, -fromIso(t).getDay()); let bal = 0;
    for (let x = ws; x < t; x = addDays(x, 1)) { const f2 = dayIn(p, x); if (!(f2.kcal > 0)) continue; const b2 = burnedDay(p, x) || burnedDay(p, x, true); bal += (b2 ? b2.total : 0) - f2.kcal - ctx.def; }
    const left = 7 - fromIso(t).getDay(), fix = Math.max(-500, Math.min(600, -bal / left));
    const y = addDays(t, -1), fy = dayIn(p, y), pg = Number(p.goal.prot) || 0, tips = [];
    if (fix > 80) { const mpm = bf && bf.bm ? 3.5 * bf.bm.v / 1440 : 5; tips.push('Coma ' + nf0.format(fix) + ' kcal a menos hoje ou caminhe ' + Math.round(fix / mpm / 5) * 5 + ' min a mais'); }
    else if (fix < -80) tips.push('Pode comer até ' + nf0.format(-fix) + ' kcal a mais hoje');
    else tips.push('Mantenha o padrão');
    if (fy.kcal > 0 && pg && fy.prot < pg * 0.85) tips.push('adicione ' + Math.round((pg - fy.prot) / 5) * 5 + ' g de proteína (ontem ficou em ' + nf0.format(fy.prot) + ' g)');
    if (ctx.agg) tips.push('déficit pedido pela meta é agressivo');
    return { tx: tips.join('; ') + '.', cls: 'today' };
  }
  function screenMes2() {
    const p = gP(); if (!p) return _so.apply(this, arguments);
    const m = U.dm || (U.dm = { y: new Date().getFullYear(), m: new Date().getMonth() }), t = todayIso(), n = new Date(m.y, m.m + 1, 0).getDate();
    const g0 = (p.objs || [])[0], gc = g0 ? goalCalc(p, g0) : null, kt = Number(p.goal.kcal) || 0, bm0 = burnedDay(p, t, true);
    const def = gc && gc.def ? gc.def : 0, exT = Math.max(0, def - ((bm0 ? bm0.total : 0) - kt)), ctx = { def, exT, agg: def > 1000 };
    let sF = 0, nF = 0, sE = 0, nE = 0, rows = '';
    for (let i = 1; i <= n; i++) {
      const d = m.y + '-' + pad(m.m + 1) + '-' + pad(i), fut = d > t, fi = dayIn(p, d), bu = burnedDay(p, d), dow = DSEM[fromIso(d).getDay()], co = coachDay(p, d, ctx);
      if (!fut) { if (fi.kcal > 0) { sF += fi.kcal; nF++; } if (bu) { sE += bu.total; nE++; } }
      rows += '<div class="mr mr3' + (fromIso(d).getDay() === 0 ? ' sun' : '') + (fut ? ' fut' : '') + (d === t ? ' tod' : '') + '"><div class="mrd"><b>' + i + '</b><span>' + dow + '</span></div>' +
        '<button type="button" class="mrc" data-a="dfood" data-d="' + d + '">' + ic('fork', 'sm') + (fi.kcal > 0 ? '<b>' + nf0.format(fi.kcal) + '</b>' : fut ? '<em>' + nf0.format(kt) + '</em>' : ic('plus', 'sm')) + '</button>' +
        '<button type="button" class="mrc" data-a="exgo" data-d="' + d + '">' + ic('run', 'sm') + (bu ? '<b>' + nf0.format(bu.total) + '</b>' : fut && bm0 ? '<em>' + nf0.format(bm0.total + exT) + '</em>' : ic('plus', 'sm')) + '</button>' +
        '<div class="mco ' + co.cls + '">' + esc(co.tx) + '</div></div>';
    }
    return '<div class="calh"><button type="button" class="cnav" data-a="dmon" data-d="-1" aria-label="Mês anterior">' + ic('left') + '</button><b>' + MESES[m.m] + ' ' + m.y + ' · ' + esc(p.name) + '</b><button type="button" class="cnav" data-a="dmon" data-d="1" aria-label="Próximo mês">' + ic('right') + '</button></div>' +
      (g0 ? '<p class="hint">Meta principal: <b>' + esc((GOALT[g0.t] || GOALT.recomp)[0]) + '</b>' + (g0.until ? ' até ' + dlong(g0.until) : '') + (def ? ' · déficit pedido ' + nf0.format(def) + ' kcal/dia' : '') + '. Em cinza, o planejado: comer a meta de calorias e queimar o suficiente para o déficit. A coluna Coach diz como compensar.</p>' : '<p class="hint">Cadastre a meta principal em Metas (alvo no topo) para o Coach calcular o déficit. Em cinza, o planejado.</p>') +
      '<div class="mr mr3 mh"><span></span><span>' + ic('fork', 'sm') + ' Ingeridas</span><span>' + ic('run', 'sm') + ' Queimadas</span><span>Coach</span></div>' + rows +
      '<section class="card msum"><h3>Resumo do mês</h3><div class="mr mh"><span></span><span>Ingeridas</span><span>Queimadas</span></div>' +
      '<div class="mr"><div class="mrd"><b>Média</b></div><div class="mrv">' + (nF ? nf0.format(sF / nF) : '—') + (nF && kt ? '<small>' + nf0.format(pct(sF / nF, kt)) + '% da meta</small>' : '') + '</div><div class="mrv">' + (nE ? nf0.format(sE / nE) : '—') + '</div></div>' +
      '<div class="mr"><div class="mrd"><b>Total</b></div><div class="mrv">' + nf0.format(sF) + '<small>' + nF + (nF === 1 ? ' dia' : ' dias') + '</small></div><div class="mrv">' + nf0.format(sE) + '<small>' + nE + (nE === 1 ? ' dia' : ' dias') + '</small></div></div>' +
      (nF && nE ? '<div class="dr msal"><span>Saldo médio por dia (ingerida − queimada)</span><b class="' + (sF / nF - sE / nE > 0 ? 'red' : '') + '">' + nf0.format(sF / nF - sE / nE) + ' kcal</b></div>' : '') + '</section>';
  }
  const _so = screenOutros; screenOutros = screenMes2;

  /* ---------- Receitas: Ajustar macros já ligado pelas metas dos adultos (Julio e Raquel); complemento para as crianças ---------- */
  const isKid = p => { const a = ageOf(p); return a != null && a < 18; };
  const adults = () => (D.people || []).filter(p => !isKid(p)).map(p => p.name);
  const _mxs = mxState;
  mxState = function (r) { const st = stateOf(r); if (!st.mx) { const ad = adults(), all = (D.people || []).length; st.mx = { on: true, who: ad.length && ad.length < all ? ad : null, open: false }; } return _mxs.apply(this, arguments); };
  /* o que falta para a criança nesta refeição e 3 alimentos que cobrem */
  function kidComp(p, n, gr, share) {
    const g = p.goal || {}, kc = Number(g.kcal) || 0; if (!kc) return null;
    const eat = k => (n[k] || 0) * gr / 100, need = { carb: (Number(g.carb) || 0) * share - eat('carb'), prot: (Number(g.prot) || 0) * share - eat('prot'), fat: (Number(g.fat) || 0) * share - eat('fat') };
    const rp = (Number(g.prot) || 0) * share > 0 ? eat('prot') / ((Number(g.prot) || 0) * share) : 1, rc = (Number(g.carb) || 0) * share > 0 ? eat('carb') / ((Number(g.carb) || 0) * share) : 1;
    const k = need.prot > 6 && rp <= rc ? 'prot' : need.carb > 10 ? 'carb' : need.prot > 6 ? 'prot' : null; if (!k) return { ok: true, need };
    const A = window.PLAN_API; if (!A) return { need, k, opts: [] };
    const opts = A.items().filter(it => !it.simple && A.alimIt(it)).map(it => { const m = A.nutOf(it.key); const dns = (m[k] || 0) / 100; if (dns < (k === 'carb' ? 0.1 : 0.08) || !(m.kcal > 0)) return null;
      const gq = Math.min(300, need[k] / dns), score = (m[k] * (k === 'carb' ? 4 : 4)) / m.kcal; return { it, g: Math.round(gq / 5) * 5, score: score + Math.random() * 0.15 }; }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12).sort(() => Math.random() - 0.5).slice(0, 3);
    return { need, k, opts };
  }
  function compHTML(r, gramsOf, share, title) {
    const st = stateOf(r), n = st.sgN || {}; if (!(n.kcal > 0)) return '';
    const kids = (D.people || []).filter(p => p.goal && Number(p.goal.kcal) > 0); if (!kids.length) return '';
    const out = kids.map(p => { const gr = gramsOf(p); if (!(gr > 0)) return ''; const c = kidComp(p, n, gr, share); if (!c || c.ok) return '';
      const nm = c.k === 'carb' ? 'carboidrato' : 'proteína';
      return '<div class="kcomp"><b>' + xesc(p.name) + '</b> (' + nf0.format(gr) + ' g do prato): faltam <b>' + nf0.format(c.need[c.k]) + ' g de ' + nm + '</b> nesta refeição' + (c.k === 'prot' ? ' (ponha na receita, ou coma mais proteína em outra refeição do dia)' : '') + '.' + (c.opts.length ? ' Complemento: ' + c.opts.map(o => '<button type="button" class="kopt" data-a="open" data-id="' + o.it.id + '">' + xesc(o.it.short || o.it.label) + ' ' + nf0.format(o.g) + ' g</button>').join(' ') : '') + '</div>'; }).join('');
    return out ? '<div class="kbox"><p class="kh">' + title + '</p>' + out + '</div>' : '';
  }
  const _mxb = mxBoxHTML;
  mxBoxHTML = function (r, st, c) {
    let h = _mxb.apply(this, arguments); if (!h) return h;
    const g = mxState(r), who = g.who || [], kids = (D.people || []).filter(p => p.goal && Number(p.goal.kcal) > 0);
    if (kids.length) { const n = st.sgN || {}, kd = (n.kcal || 0) / 100;
      h += compHTML(r, p => kd > 0 ? (Number(p.goal.kcal) || 0) * 0.35 / kd : 0, 0.35, 'O que ainda falta para cada um (estimativa no almoço; a quantidade de cada um fica na Sugestão)'); }
    return h;
  };
  const _rs = renderSug;
  renderSug = function (r) {
    _rs.apply(this, arguments);
    const el = views[r.id], out = el && $('[data-x="sgout"]', el), g = sgState(r); if (!out || !g.show) return;
    const s = sgCalc(r), rows = s.rows; const map = {}; rows.forEach(x => { if (x.on) map[x.name] = x.gr; });
    const h = compHTML(r, p => map[p.name] || 0, s.meal[2], 'Complemento por pessoa');
    if (h) out.insertAdjacentHTML('beforeend', h);
  };

  /* a "quantidade padrão" saiu: a Sugestão só mostra a conta (a Projeção calcula as porções pelas metas) */
  const _sgs = sgSheetHTML;
  sgSheetHTML = function (r) { return _sgs.apply(this, arguments).replace('<button type="button" class="rbtn pri" data-role="sgsave">Salvar como quantidade padrão</button>', '').replace(/<p class="fine">Salvar não marca nenhum dia:[\s\S]*?<\/p><\/div>$/, '</div>'); };
  const _sgd = sgDefHTML; sgDefHTML = function () { return ''; };
  /* ---------- ligar as páginas ---------- */
  const _ph = pageHTML;
  pageHTML = function (p) {
    if (p === 'consumo') return pageConsumo();
    if (p === 'analist') return window.pageAnaList ? pageAnaList() : '';
    let h = _ph.apply(this, arguments);
    if (p === 'bio') {
      /* botão de arquivo aceita CSV, e mostra os dados extras da última medida */
      h = h.replace('accept="application/pdf,image/*"', 'accept="application/pdf,image/*,.csv,text/csv"').replace(' Subir PDF ou foto<', ' Subir arquivo (PDF, foto ou CSV)<')
        .replace('O app guarda o arquivo, mas não consegue ler os números sozinho.', 'PDF ou foto ficam guardados e você digita os valores abaixo. Arquivo <b>.csv</b> no modelo bioimpedancia_familia.csv (uma linha por membro) preenche tudo sozinho, para cada pessoa da família pelo nome.');
      const sp = window.selP && selP(), b = sp && (sp.bio || []).slice().sort((x, y) => x.d < y.d ? 1 : -1)[0];
      if (b && BEXTRA.some(x => b[x[0]] != null)) {
        const ex = '<section class="card"><h3>Outros dados da última medida (' + dmy(b.d) + ')</h3><div class="bioex">' + BEXTRA.filter(x => b[x[0]] != null).map(x => '<div><small>' + x[1] + '</small><b>' + String(b[x[0]]).replace('.', ',') + (x[2] ? ' ' + x[2] : '') + '</b></div>').join('') + '</div></section>';
        const i = h.indexOf('<section class="card"><h3>Histórico');
        h = i >= 0 ? h.slice(0, i) + ex + h.slice(i) : h + ex;
      }
    }
    return h;
  };
  const st = document.createElement('style');
  st.textContent = [
    '.mall .mc{display:flex;align-items:center;gap:2px}.mall .mc input{min-width:58px}.mall input.lkd{background:var(--soft,#eef5f3);font-weight:700}.stp{display:flex;flex-direction:column}.mall .stp button{border:0!important;background:none!important;box-shadow:none!important;min-height:0!important;width:16px;height:13px;font-size:.55rem;line-height:1;padding:0!important;cursor:pointer;color:var(--muted,#777)}.mall .lkb,.lkb{border:0!important;background:none!important;box-shadow:none!important;min-height:0!important;width:auto;height:auto;cursor:pointer;font-size:.78rem;padding:0 1px!important;opacity:.4;filter:grayscale(1)}.lkb.on{opacity:1;filter:none}.mall th .lkb{display:block;margin:2px auto 0}.mall th.nm{white-space:nowrap}.mall th.nm small{color:var(--muted,#777);font-weight:400}.mbad{display:block;color:#c53030;font-weight:600}.mdate{min-width:120px;font:inherit;border:1px solid var(--line);border-radius:8px;padding:4px}',
    '.gobj{border-top:1px solid var(--line);padding:8px 0}.gobh{display:flex;gap:4px;align-items:center;flex-wrap:wrap}.gobh select{flex:1;min-width:150px}.gobf{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}.gobf label{display:flex;flex-direction:column}.gobf span{display:flex;align-items:center;gap:4px}.gobf input{max-width:110px}.gobm{font-size:.82rem;margin:6px 0 0;display:flex;gap:6px;align-items:flex-start}.gobm i{flex:none;width:10px;height:10px;border-radius:50%;margin-top:4px}.gobm.fg i{background:#2f855a}.gobm.fy i{background:#d69e2e}.gobm.fr i{background:#c53030}',
    '.mr.mr3{grid-template-columns:44px 1fr 1fr 1.4fr!important}.mr.fut .mrc em{color:var(--muted,#999);font-style:normal;font-weight:600}.mr.fut{opacity:.8}.mr.tod{outline:2px solid var(--accent);border-radius:10px}.mco{font-size:.72rem;line-height:1.25;color:var(--muted,#777);align-self:center}.mco.today{color:var(--ink);font-weight:600}.mco.bad{color:#c53030}.mco.ok{color:#2f855a}.mco.fut{color:var(--muted,#999)}',
    '.kbox{background:#fff4d6;border:1px solid #e9c46a;border-radius:12px;padding:8px 10px;margin:8px 0;color:#5a4300;font-size:.85rem}.kh{font-weight:700;margin:0 0 4px}.kcomp{margin:4px 0}.kopt{border:1px solid #e9c46a;background:#fff;border-radius:999px;padding:2px 8px;margin:2px;font:inherit;font-size:.8rem;cursor:pointer;color:#5a4300}',
    '.anatb{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}.anaplus{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:160px;border:2px dashed var(--line);background:var(--soft,#f1f1f1);border-radius:16px;color:var(--muted,#777);font:inherit;cursor:pointer}.anaplus svg{width:32px;height:32px}.aned{outline:2px dashed var(--accent);outline-offset:-2px}.adrag{cursor:grab;font-size:1.2rem;color:var(--muted,#777);padding:0 4px}.adragging{opacity:.5}.adrop{box-shadow:0 0 0 3px var(--accent)}.anah .iconb{flex:none}',
    '.rtab td small{display:block;color:var(--muted,#777);font-size:.72rem}.bioex{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.bioex div{display:flex;flex-direction:column;background:var(--soft,#eef5f3);border-radius:10px;padding:6px 8px}.bioex small{color:var(--muted,#777);font-size:.72rem}',
    '.ringb{border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;border-radius:14px}.ringb:focus-visible{outline:2px solid var(--accent)}',
    '.hb[data-hweek]{grid-template-columns:1fr auto;row-gap:2px}.hb[data-hweek] .hbar{grid-column:1/-1;grid-row:2}.hb[data-hweek] .hl{white-space:normal}.hb[data-a]{cursor:pointer}.hb[data-a]:hover .hl{text-decoration:underline}.hsh{margin-right:auto}.cfr.q .cfi{background:#d69e2e;color:#fff}'
  ].join('\n');
  document.head.appendChild(st);
  window.V41 = { late() {} };
})();

/* ===== 4.1 parte 2: busca P/C/G, Alimentos em vistas, tabelas tipo Excel, Calendário em vistas ===== */
(function () {
  const PA = () => window.PLAN_API;
  const isA = r => !!(r && r.alim);
  const AK = () => (NAV.ak === 'a' ? 'a' : 'r');
  /* ---------- macronutriente principal (P/C/G) ---------- */
  let MC = null;
  function macOf(r) {
    if (!MC || MC._n !== RECIPES.length) { MC = { _n: RECIPES.length }; }
    if (MC[r.id]) return MC[r.id];
    let s = [];
    try { const a = PA(); a.items().filter(it => it.id === r.id).forEach(it => a.rolesOf(a.metaOf(it)).forEach(c => { if (s.indexOf(c) < 0) s.push(c); })); } catch (e) {}
    if (!s.length) { const m = r.m || {}, k = [['P', (m.prot || 0) * 4], ['C', (m.carb || 0) * 4], ['G', (m.fat || 0) * 9]].sort((a, b) => b[1] - a[1]); s = [k[0][0]]; }
    return (MC[r.id] = s);
  }
  window.macOf = macOf;
  if (!U.sf) U.sf = { m: '', q: '' };
  const sfMatch = r => {
    const f = U.sf; if (f.m && macOf(r).indexOf(f.m) < 0) return false;
    const q = norm(f.q || '').trim(); if (!q) return true;
    const hay = norm([r.title, r.family || '', r.m.cat, (r.m.main || []).join(' '), r.m.ing || ''].join(' '));
    return q.split(/\s+/).every(t => hay.indexOf(t) >= 0);
  };
  const sfOn = () => !!(U.sf.m || (U.sf.q || '').trim());
  const TAGC = { P: '#c0392b', C: '#3fa9cf', G: '#c99a12' };
  function sfBar(ph) {
    const f = U.sf, chip = (v, l) => '<button type="button" class="chip' + (f.m === v ? ' on' : '') + '" data-a="sfm" data-v="' + v + '">' + (v ? '<i class="sfdot" style="background:' + TAGC[v] + '"></i>' : '') + l + '</button>';
    return '<div class="sfbar"><div class="chips">' + chip('', 'Todos') + chip('P', 'Proteína') + chip('C', 'Carboidrato') + chip('G', 'Gordura') + '</div>' +
      '<div class="ppsearch">' + ic('search', 'sm') + '<input id="sfq" class="inp" type="search" data-i="sfq" placeholder="' + esc(ph) + '" value="' + esc(f.q || '') + '" autocomplete="off"></div></div>';
  }
  ACT.sfm = function (b) { U.sf.m = b.dataset.v; rerender(); };
  INP.sfq = function (t) { U.sf.q = t.value; const p = t.selectionStart; rerender(); const i = $('#sfq'); if (i) { i.focus(); try { i.setSelectionRange(p, p); } catch (e) {} } };
  /* filtra RECIPES enquanto a tela original desenha */
  const withSf = fn => function () {
    if (!sfOn()) return fn.apply(this, arguments);
    const all = RECIPES.slice(); RECIPES.length = 0; all.filter(r => sfMatch(r)).forEach(r => RECIPES.push(r));
    try { return fn.apply(this, arguments); } finally { RECIPES.length = 0; all.forEach(r => RECIPES.push(r)); }
  };
  const prepOf = r => r.m.ativo || 0;
  function hitRow(r) {
    const m = macOf(r).map(c => '<i class="sfdot" style="background:' + TAGC[c] + '" title="' + c + '"></i>').join('');
    return '<button type="button" class="rrow" data-a="open" data-id="' + r.id + '"><span class="rt">' + m + ' ' + esc(r.title) + '</span><span class="rs">' + esc(r.m.cat) + ' · ' + nf0.format(r.m.kcal) + ' kcal · P ' + nf1.format(r.m.prot) + ' · C ' + nf1.format(r.m.carb) + ' · G ' + nf1.format(r.m.fat) + ' g por 100 g · preparo ' + prepOf(r) + ' min</span></button>';
  }
  /* ---------- Alimentos numa categoria: lista, foto, tabela ---------- */
  if (!U.t.acat) U.t.acat = tstate();
  function screenAlimCat() {
    const T = U.t.acat, list = RECIPES.filter(r => isA(r) && inCat(r, NAV.cat));
    const seg = (v, l, i) => '<button type="button" data-a="tview" data-ctx="acat" data-v="' + v + '" aria-pressed="' + (T.view === v) + '">' + ic(i, 'sm') + ' ' + l + '</button>';
    const rows = applyT(list, T);
    const tm = (v, l) => '<button type="button" class="chip' + (T.max === v ? ' on' : '') + '" data-a="tmax" data-ctx="acat" data-v="' + v + '" aria-pressed="' + (T.max === v) + '">' + l + '</button>';
    const fb = '<div class="fbar"><div class="chips">' + tm(0, 'Qualquer tempo') + tm(2, 'até 2 min') + tm(5, 'até 5 min') + tm(10, 'até 10 min') + '</div><p class="hint">Tempo de preparo: lavar, descascar, cortar ou cozinhar o alimento. Frutas levam 1 a 5 min.</p></div>';
    const photo = rows.length ? '<div class="pgrid">' + rows.map(r => '<button type="button" class="pcard" data-a="open" data-id="' + r.id + '"><span class="ph" style="--h:' + (r.title.charCodeAt(0) * 7 % 360) + '">' + esc(r.title.charAt(0)) + '</span><span class="rt">' + esc(r.title) + '</span><span class="rs">' + nf0.format(r.m.kcal) + ' kcal · ' + prepOf(r) + ' min</span></button>').join('') + '</div>' : '<p class="empty">Nenhum alimento com esses filtros.</p>';
    return '<button type="button" class="back" data-a="back">← Categorias</button><h2>' + esc(NAV.cat) + '</h2>' +
      '<div class="seg full">' + seg('lista', 'Lista', 'list') + seg('foto', 'Foto', 'grid') + seg('tabela', 'Tabela', 'table') + '</div>' + fb +
      (T.view === 'foto' ? photo : T.view === 'tabela' ? tableView('acat', list) : (rows.length ? '<div class="stack">' + rows.map(hitRow).join('') + '</div>' : '<p class="empty">Nenhum alimento com esses filtros.</p>'));
  }
  const _tview = ACT.tview;
  ACT.tview = function (b) { if (b.dataset.ctx === 'acat') { U.t.acat.view = b.dataset.v; rerender(); return; } return _tview.apply(this, arguments); };
  COLS.ativo.l = 'T. ativo / preparo';
  /* ---------- Receitas / Alimentos com a barra P/C/G + busca ---------- */
  let _sr = null;
  function installSR() { if (_sr) return; _sr = screenReceitas; screenReceitas = SR41; }
  const _late = window.V41 && window.V41.late;
  window.V41 = { late() { try { _late && _late(); } catch (e) {} installSR(); } };
  function SR41() {
    const a = AK() === 'a', bar = sfBar(a ? 'Buscar alimento' : 'Receita, alimento, nota… ou "mais proteicos do último mês"') + (!a && !NAV.cat && window.V45_BUSCA && !(U.sf.q || '').trim() ? '<p class="hint sfh">Entende também: <b>proteína&gt;10</b>, <b>kcal&lt;200</b>, <b>últimas 5 refeições</b>, <b>mais proteicos do último mês</b>, <b>frango comidos essa semana</b>.</p>' : '');
    if (!NAV.cat) {
      if (!a && window.V45_BUSCA && (U.sf.q || '').trim()) { /* v4.5: a Busca saiu da barra; a busca inteligente mora aqui */
        U.busca = U.sf.q; const tmp = document.createElement('div'); tmp.innerHTML = screenBusca(); const hh = tmp.querySelector('#hits');
        return bar + (hh ? hh.innerHTML : '');
      }
      if (sfOn()) {
        const hits = RECIPES.filter(r => (a ? isA(r) : true) && sfMatch(r)).sort((x, y) => (isA(x) - isA(y)) || x.title.localeCompare(y.title, 'pt-BR'));
        return bar + '<p class="hint">' + hits.length + (hits.length === 1 ? ' resultado' : ' resultados') + (a ? '' : ' (receitas primeiro, depois alimentos)') + '.</p>' +
          (hits.length ? '<div class="stack">' + hits.slice(0, 120).map(hitRow).join('') + '</div>' : '<p class="empty">Nada encontrado.</p>');
      }
      return bar + _sr.apply(this, arguments);
    }
    if (a) return bar + withSf(screenAlimCat)();
    return bar + withSf(_sr).apply(this, arguments);
  }
  /* ---------- Busca central: P/C/G + busca inteligente ---------- */
  const NK = { prot: [/proteic|proteina/], carb: [/carboidrat/], fat: [/gordur/], kcal: [/calori|kcal|energetic/], fiber: [/fibr/], na: [/sodio|salgad/] };
  const ago = n => addDays(todayIso(), -n);
  function smart(q) {
    let s = ' ' + norm(q) + ' ', out = { since: null, last: 0, sortK: null, dir: -1, eaten: false, label: [] };
    s = s.replace(/ultim[oa]s?\s+(\d+)\s+(refeic\w*|pratos?|receitas?)/, (m, n) => { out.last = Number(n); out.label.push('últimas ' + n + ' refeições'); return ' '; });
    s = s.replace(/(?:do|da|no|na|nesta|neste|nessa|desse|deste|desta|essa|esse|esta|este|ultim[oa]s?|ultima|ultimo)?\s*(ultim[oa]s?\s+(\d+)\s+dias|(?:ultim[oa]\s+|ess[ea]\s+|est[ea]\s+)?(semana|mes|ano))/, (m, w, n, u) => {
      if (n) { out.since = ago(Number(n)); out.label.push('últimos ' + n + ' dias'); }
      else if (u === 'semana') { out.since = ago(7); out.label.push('última semana'); }
      else if (u === 'mes') { out.since = ago(30); out.label.push('último mês'); }
      else { out.since = ago(365); out.label.push('último ano'); }
      out.eaten = true; return ' ';
    });
    s = s.replace(/\b(mais|menos)\s+(\w+)/, (m, w, k) => { const key = Object.keys(NK).find(x => NK[x].some(re => re.test(k))) || (/leve/.test(k) ? 'kcal' : null); if (!key) return m; out.sortK = key; out.dir = w === 'mais' ? -1 : 1; out.label.push(w + ' ' + k); return ' '; });
    s = s.replace(/\b(leves?)\b/, () => { if (!out.sortK) { out.sortK = 'kcal'; out.dir = 1; } return ' '; });
    s = s.replace(/\b(comi|comidos?|comidas?|que comemos|historico)\b/g, () => { out.eaten = true; return ' '; });
    out.rest = s.replace(/\b(de|do|da|dos|das|os|as|o|a|e|com|por|que|em|no|na|me|mostre|mostrar|quais|qual)\b/g, ' ').replace(/\s+/g, ' ').trim();
    return out;
  }
  function varNames(r) { return (r.variants || []).map(v => v.label || '').join(' '); }
  const _sh = searchHits;
  searchHits = function (q) {
    const sm = smart(q || '');
    let base;
    if (sm.rest) base = _sh(sm.rest); else base = RECIPES.slice();
    if (sm.rest) { /* variações e alimentos também */
      const toks = norm(sm.rest).split(/\s+/).filter(Boolean);
      RECIPES.forEach(r => { if (base.indexOf(r) < 0 && toks.every(t => norm(r.title + ' ' + varNames(r) + ' ' + (r.family || '') + ' ' + r.m.cat).indexOf(t) >= 0)) base.push(r); });
    }
    if (sm.eaten || sm.since) {
      const seen = {}, since = sm.since || '0000';
      Object.keys(D.cal).forEach(d => { if (d >= since && d <= todayIso()) D.cal[d].forEach(e => { seen[e.id] = (seen[e.id] || 0) + 1; }); });
      base = base.filter(r => seen[r.id]);
    }
    if (U.sf.m) base = base.filter(r => macOf(r).indexOf(U.sf.m) >= 0);
    if (sm.sortK) base.sort((a, b) => ((per100(a)[sm.sortK] || 0) - (per100(b)[sm.sortK] || 0)) * -sm.dir * -1);
    return base;
  };
  window.SMART = smart;
  function lastMeals(n) {
    const out = [], t = todayIso();
    Object.keys(D.cal).filter(d => d <= t).sort().reverse().some(d => { const es = D.cal[d].slice().reverse(); es.forEach(e => { if (out.length < n) out.push({ d, e }); }); return out.length >= n; });
    return out;
  }
  screenBusca = function () {
    const q = U.busca || '', sm = smart(q), on = q.trim() || U.sf.m;
    let res = '';
    if (sm.last) {
      const L = lastMeals(sm.last).filter(x => R(x.e.id) && (!U.sf.m || macOf(R(x.e.id)).indexOf(U.sf.m) >= 0));
      res = L.length ? '<div class="stack">' + L.map(x => { const r = R(x.e.id); return '<button type="button" class="rrow" data-a="open" data-id="' + r.id + '"><span class="rt">' + esc(r.title) + '</span><span class="rs">' + dmy(x.d) + ' · ' + esc(x.e.k || '') + ' · ' + nf0.format(r.m.kcal) + ' kcal · ' + nf1.format(r.m.prot) + ' g prot por 100 g</span></button>'; }).join('') + '</div>' : '<p class="empty">Nenhuma refeição salva no calendário.</p>';
    } else if (on) {
      const hits = q.trim() ? searchHits(q) : RECIPES.filter(r => macOf(r).indexOf(U.sf.m) >= 0);
      res = hits.length ? '<p class="hint">' + hits.length + ' resultado(s)' + (sm.label.length ? ' · entendi: ' + esc(sm.label.join(', ')) : '') + '</p><div class="stack">' + hits.slice(0, 150).map(hitRow).join('') + '</div>' : '<p class="empty">Nada encontrado.</p>';
    }
    const f = U.sf, chip = (v, l) => '<button type="button" class="chip' + (f.m === v ? ' on' : '') + '" data-a="sfm" data-v="' + v + '">' + (v ? '<i class="sfdot" style="background:' + TAGC[v] + '"></i>' : '') + l + '</button>';
    return '<div class="sfbar"><div class="chips">' + chip('', 'Todos') + chip('P', 'Proteína') + chip('C', 'Carboidrato') + chip('G', 'Gordura') + '</div></div>' +
      '<div class="sbox">' + ic('search') + '<input id="q" type="search" placeholder="Receita, alimento, categoria, nota, histórico…" value="' + esc(q) + '" data-i="busca" autocomplete="off"></div>' +
      '<p class="hint">Procura em nomes, variações, categorias, ingredientes, tags e notas. Entende também: <b>proteína&gt;10</b>, <b>kcal&lt;200</b>, <b>últimas 5 refeições</b>, <b>mais proteicos do último mês</b>, <b>menos calóricos</b>, <b>frango comidos essa semana</b>.</p>' +
      '<div id="hits">' + res + '</div>';
  };
  const _busca = INP.busca;
  INP.busca = function (t) { U.busca = t.value; const h = $('#hits'); if (!h) return _busca && _busca.apply(this, arguments); const tmp = document.createElement('div'); tmp.innerHTML = screenBusca(); const n = tmp.querySelector('#hits'); h.innerHTML = n ? n.innerHTML : ''; };

  /* ---------- Folha do ingrediente principal: botões no topo ---------- */
  const _ovh = ovHTML;
  ovHTML = function () {
    let h = _ovh.apply(this, arguments);
    const o = U.ov;
    if (o && o.k === 'tmains') {
      const m = h.match(/<div class="btnrow"><button type="button" class="btn sm" data-a="tmsel">[\s\S]*?<\/div>/);
      if (m) { h = h.replace(m[0], ''); h = h.replace(/(<div class="ppsearch">[\s\S]*?<\/div>)/, '$1' + m[0].replace('class="btnrow"', 'class="btnrow tmtop"')); }
    }
    if (o && o.k === 'funnel') h = funnelHTML(o);
    return h;
  };

  /* ---------- Tabelas: filtros tipo Excel, cadeado de ordem, arrastar colunas ---------- */
  COLS.nome = COLS.nome || { l: 'Nome', f: r => r.title, fmt: v => v };
  const TOPS = [['eq', 'é igual a'], ['ne', 'é diferente de'], ['sw', 'começa com'], ['ew', 'termina com'], ['has', 'contém'], ['nhas', 'não contém']];
  const NOPS = [['gt', '>'], ['ge', '≥'], ['lt', '<'], ['le', '≤'], ['eq', '='], ['ne', '≠']];
  const listOf = ctx => ctx === 'cat' ? RECIPES.filter(r => !isA(r) && inCat(r, NAV.cat)) : ctx === 'acat' ? RECIPES.filter(r => isA(r) && inCat(r, NAV.cat)) : RECIPES.filter(r => !isA(r));
  function opOk(c, o, r) {
    const C = COLS[c]; if (!C) return true;
    const raw = C.f(r);
    if (C.num) { const x = Number(raw) || 0, v = Number(String(o.v).replace(',', '.')); if (!isFinite(v)) return true;
      return o.op === 'gt' ? x > v : o.op === 'ge' ? x >= v : o.op === 'lt' ? x < v : o.op === 'le' ? x <= v : o.op === 'eq' ? x === v : o.op === 'ne' ? x !== v : true; }
    const s = norm(String(C.fmt(raw))), v = norm(String(o.v || ''));
    if (!v) return true;
    return o.op === 'eq' ? s === v : o.op === 'ne' ? s !== v : o.op === 'sw' ? s.startsWith(v) : o.op === 'ew' ? s.endsWith(v) : o.op === 'has' ? s.indexOf(v) >= 0 : o.op === 'nhas' ? s.indexOf(v) < 0 : true;
  }
  const val = (c, r) => c === 'nome' ? r.title : COLS[c] ? COLS[c].f(r) : '';
  const cmp = (x, y) => typeof x === 'number' && typeof y === 'number' ? x - y : String(x == null ? '' : x).localeCompare(String(y == null ? '' : y), 'pt-BR');
  const _applyT = applyT;
  applyT = function (list, T) {
    const nf = T.filt && T.filt.nome; if (nf) delete T.filt.nome;
    let out;
    try { out = _applyT(list, T); } finally { if (nf) T.filt.nome = nf; }
    if (nf) out = out.filter(r => nf.indexOf(r.title) >= 0);
    const ops = T.ops || {};
    Object.keys(ops).forEach(c => { out = out.filter(r => opOk(c, ops[c], r)); });
    if (T.lock && T.lock.col && T.lock.col !== T.sort.col) {
      const L = T.lock, S = T.sort;
      out.sort((a, b) => cmp(val(L.col, a), val(L.col, b)) * L.dir || cmp(val(S.col, a), val(S.col, b)) * S.dir);
    }
    return out;
  };
  const _distinct = distinct;
  distinct = function (list, col) { return col === 'nome' ? list.map(r => r.title).sort((a, b) => a.localeCompare(b, 'pt-BR')) : _distinct(list, col); };
  function funnelHTML(o) {
    const T = U.t[o.ctx], c = o.c, C = COLS[c], list = listOf(o.ctx), vals = distinct(list, c), set = T.filt[c], op = (T.ops || {})[c] || { op: C.num ? 'ge' : 'has', v: '' };
    const lk = T.lock && T.lock.col === c;
    const ops = (C.num ? NOPS : TOPS).map(z => '<option value="' + z[0] + '"' + (op.op === z[0] ? ' selected' : '') + '>' + z[1] + '</option>').join('');
    return sheet('Filtrar: ' + (c === 'nome' ? 'Nome' : C.l),
      '<div class="btnrow"><button type="button" class="btn sm' + (T.sort.col === c && T.sort.dir > 0 ? ' pri' : '') + '" data-a="xsort" data-d="1">' + (C.num ? 'Menor → maior' : 'A → Z') + '</button><button type="button" class="btn sm' + (T.sort.col === c && T.sort.dir < 0 ? ' pri' : '') + '" data-a="xsort" data-d="-1">' + (C.num ? 'Maior → menor' : 'Z → A') + '</button>' +
      '<button type="button" class="btn sm' + (lk ? ' pri' : '') + '" data-a="xlock">' + (lk ? '🔒 Ordem travada' : '🔓 Travar esta ordem') + '</button></div>' +
      '<p class="hint">Com a ordem travada, ordenar outra coluna só reorganiza dentro dos empates desta.</p>' +
      '<div class="xop"><select class="inp" id="xopv">' + ops + '</select><input class="inp" id="xval" ' + (C.num ? 'type="number" inputmode="decimal" step="any"' : 'type="text"') + ' placeholder="valor" value="' + esc(String(op.v || '')) + '"><button type="button" class="btn sm pri" data-a="xopset">Aplicar</button>' + ((T.ops || {})[c] ? '<button type="button" class="btn sm" data-a="xopclr">Tirar</button>' : '') + '</div>' +
      '<div class="btnrow"><button type="button" class="btn sm" data-a="fall">Selecionar todas</button><button type="button" class="btn sm" data-a="fnone">Limpar tudo</button></div><div class="stack">' +
      vals.map(v => '<label class="chk"><input type="checkbox" data-i="fchk" data-v="' + esc(v) + '"' + (!set || set.indexOf(v) >= 0 ? ' checked' : '') + '><span>' + esc(v) + '</span></label>').join('') + '</div>', true);
  }
  ACT.xsort = function (b) { const o = U.ov, T = U.t[o.ctx]; T.sort = { col: o.c, dir: Number(b.dataset.d) }; if (T.lock && T.lock.col === o.c) T.lock.dir = T.sort.dir; renderOv(); rerender(); };
  ACT.xlock = function () { const o = U.ov, T = U.t[o.ctx]; if (T.lock && T.lock.col === o.c) T.lock = null; else { T.lock = { col: o.c, dir: T.sort.col === o.c ? T.sort.dir : 1 }; } renderOv(); rerender(); };
  ACT.xopset = function () { const o = U.ov, T = U.t[o.ctx]; T.ops = T.ops || {}; const v = $('#xval').value; if (v === '') delete T.ops[o.c]; else T.ops[o.c] = { op: $('#xopv').value, v }; renderOv(); rerender(); };
  ACT.xopclr = function () { const o = U.ov, T = U.t[o.ctx]; if (T.ops) delete T.ops[o.c]; renderOv(); rerender(); };
  /* fchk / fall / fnone: a lista certa por contexto (cat de receitas, acat de alimentos) */
  const _fchk = INP.fchk;
  INP.fchk = function (t) {
    const o = U.ov, T = U.t[o.ctx], all = distinct(listOf(o.ctx), o.c);
    let set = T.filt[o.c] ? T.filt[o.c].slice() : all.slice();
    const v = t.dataset.v, i = set.indexOf(v);
    if (t.checked && i < 0) set.push(v); if (!t.checked && i >= 0) set.splice(i, 1);
    if (set.length === all.length) delete T.filt[o.c]; else T.filt[o.c] = set;
    rerender();
  };
  /* tabela: funil no Nome, cadeado e ordem visível, colunas arrastáveis */
  const _tv = tableView;
  tableView = function (ctx, list) {
    let h = _tv.apply(this, arguments);
    const T = U.t[ctx];
    h = h.replace(/(<th class="sticky"><div class="th"><button type="button" class="sortb[^"]*" data-a="tsort" data-ctx="[^"]*" data-c="nome">[\s\S]*?<\/button>)/, '$1<button type="button" class="fbtn' + ((T.filt.nome || (T.ops || {}).nome) ? ' on' : '') + '" data-a="tfunnel" data-ctx="' + ctx + '" data-c="nome" aria-label="Filtrar nome">' + ic('filter', 'sm') + '</button>');
    h = h.replace(/<th class=""><div class="th"><button type="button" class="sortb([^"]*)" data-a="tsort" data-ctx="([^"]*)" data-c="([^"]*)">/g, (m, on, cx, c) =>
      '<th class="" draggable="true" data-dc="' + c + '" data-dctx="' + cx + '"><div class="th"><span class="dgrip" aria-hidden="true">⋮⋮</span>' + (T.lock && T.lock.col === c ? '<span class="lk">🔒</span>' : '') + '<button type="button" class="sortb' + on + '" data-a="tsort" data-ctx="' + cx + '" data-c="' + c + '">');
    Object.keys(T.ops || {}).forEach(c => { h = h.replace('data-a="tfunnel" data-ctx="' + ctx + '" data-c="' + c + '"', 'data-a="tfunnel" data-ctx="' + ctx + '" data-c="' + c + '" data-on="1"').replace('class="fbtn" data-a="tfunnel" data-ctx="' + ctx + '" data-c="' + c + '" data-on="1"', 'class="fbtn on" data-a="tfunnel" data-ctx="' + ctx + '" data-c="' + c + '"'); });
    return '<div class="tscroll" aria-hidden="true"><div></div></div>' + h;
  };
  function moveCol(ctx, from, to) {
    if (from === to) return;
    D.tcols = D.tcols && typeof D.tcols === 'object' ? D.tcols : {};
    let c = D.tcols[ctx];
    if (!c || !Array.isArray(c.all)) c = { all: BASECOLS.concat(EXTRACOLS), vis: BASECOLS.concat((U.t[ctx] && U.t[ctx].cols) || []) };
    const a = c.all.slice(), i = a.indexOf(from); if (i < 0) return;
    a.splice(i, 1); const j = a.indexOf(to); a.splice(j < 0 ? a.length : j, 0, from);
    D.tcols[ctx] = { all: a, vis: c.vis.slice() }; save(); rerender();
  }
  let DRAG = null;
  document.addEventListener('dragstart', e => { const th = e.target.closest && e.target.closest('th[data-dc]'); if (!th) return; DRAG = { c: th.dataset.dc, ctx: th.dataset.dctx }; th.classList.add('dragging'); try { e.dataTransfer.setData('text/plain', DRAG.c); e.dataTransfer.effectAllowed = 'move'; } catch (x) {} });
  document.addEventListener('dragover', e => { const th = DRAG && e.target.closest && e.target.closest('th[data-dc]'); if (!th || th.dataset.dctx !== DRAG.ctx) return; e.preventDefault(); document.querySelectorAll('th.dropto').forEach(x => x.classList.remove('dropto')); th.classList.add('dropto'); });
  document.addEventListener('drop', e => { const th = DRAG && e.target.closest && e.target.closest('th[data-dc]'); if (!th) return; e.preventDefault(); const d = DRAG; DRAG = null; moveCol(d.ctx, d.c, th.dataset.dc); });
  document.addEventListener('dragend', () => { DRAG = null; document.querySelectorAll('th.dragging,th.dropto').forEach(x => x.classList.remove('dragging', 'dropto')); });
  /* toque longo no celular para arrastar a coluna */
  let TP = null;
  document.addEventListener('touchstart', e => { const th = e.target.closest && e.target.closest('th[data-dc] .dgrip'); if (!th) return; const t = th.closest('th'); TP = { c: t.dataset.dc, ctx: t.dataset.dctx }; t.classList.add('dragging'); }, { passive: true });
  document.addEventListener('touchmove', e => { if (!TP) return; e.preventDefault(); const p = e.touches[0], el = document.elementFromPoint(p.clientX, p.clientY), th = el && el.closest('th[data-dc]'); document.querySelectorAll('th.dropto').forEach(x => x.classList.remove('dropto')); if (th) { th.classList.add('dropto'); TP.to = th.dataset.dc; } }, { passive: false });
  document.addEventListener('touchend', () => { if (!TP) return; const t = TP; TP = null; document.querySelectorAll('th.dragging,th.dropto').forEach(x => x.classList.remove('dragging', 'dropto')); if (t.to) moveCol(t.ctx, t.c, t.to); });
  /* barra de rolagem horizontal fixa no topo + guardar rolagens ao redesenhar */
  function wireScroll() {
    document.querySelectorAll('.tscroll').forEach(bar => {
      const w = bar.nextElementSibling; if (!w || !w.classList.contains('table-wrap')) return;
      const tb = w.querySelector('table'); bar.firstChild.style.width = (tb ? tb.scrollWidth : w.scrollWidth) + 'px';
      bar.hidden = w.scrollWidth <= w.clientWidth + 2;
      if (bar._w) return; bar._w = 1; let lock = 0;
      bar.addEventListener('scroll', () => { if (lock) { lock = 0; return; } lock = 1; w.scrollLeft = bar.scrollLeft; });
      w.addEventListener('scroll', () => { if (lock) { lock = 0; return; } lock = 1; bar.scrollLeft = w.scrollLeft; });
    });
  }
  const _render = render;
  render = function () {
    const lay = $('#layer'), all = lay ? lay.querySelectorAll('*') : [], ls = [];
    for (let i = 0; i < all.length; i++) if (all[i].scrollTop > 0) ls.push([i, all[i].scrollTop, all[i].tagName]);
    const tw = Array.from(document.querySelectorAll('#screen .table-wrap')).map(x => [x.scrollLeft, x.scrollTop]);
    _render.apply(this, arguments);
    const all2 = lay ? lay.querySelectorAll('*') : [];
    ls.forEach(k => { const el = all2[k[0]]; if (el && el.tagName === k[2]) el.scrollTop = k[1]; });
    const tw2 = document.querySelectorAll('#screen .table-wrap');
    if (tw2.length === tw.length) tw2.forEach((x, i) => { x.scrollLeft = tw[i][0]; x.scrollTop = tw[i][1]; });
    wireScroll();
  };
  window.addEventListener('resize', wireScroll);

  /* ---------- Calendário (Registro): vistas do mês ---------- */
  if (!U.calv) U.calv = 'cal';
  const _reg = screenRegistro;
  screenRegistro = function () {
    const seg = (v, l, i) => '<button type="button" data-a="calv" data-v="' + v + '" aria-pressed="' + (U.calv === v) + '">' + ic(i, 'sm') + ' ' + l + '</button>';
    const top = '<div class="seg full calvseg">' + seg('cal', 'Calendário', 'cal') + seg('lista', 'Lista', 'list') + seg('foto', 'Foto', 'grid') + seg('tabela', 'Tabela', 'table') + '</div>';
    if (U.calv === 'cal') return top + _reg.apply(this, arguments);
    const ym = curMonth(), pre = ym.y + '-' + pad(ym.m + 1) + '-';
    const days = Object.keys(D.cal).filter(d => d.indexOf(pre) === 0 && D.cal[d].length).sort();
    const nav2 = '<div class="calh"><button type="button" class="cnav" data-a="cmonth" data-d="-1" aria-label="Mês anterior">' + ic('left') + '</button><b>' + MESES[ym.m] + ' ' + ym.y + '</b><button type="button" class="cnav" data-a="cmonth" data-d="1" aria-label="Próximo mês">' + ic('right') + '</button></div>';
    let body = '';
    if (!days.length) body = '<p class="empty">Nenhuma refeição salva neste mês.</p>';
    else if (U.calv === 'lista') body = days.map(d => '<div class="card"><h3><button type="button" class="rlink" data-a="calgo" data-d="' + d + '">' + dlong(d) + '</button></h3><div class="stack">' + D.cal[d].map(e => { const r = R(e.id); return r ? '<button type="button" class="rrow" data-a="open" data-id="' + r.id + '"><span class="rt">' + esc(r.title) + '</span><span class="rs">' + esc(e.k || '') + '</span></button>' : ''; }).join('') + '</div></div>').join('');
    else if (U.calv === 'foto') body = days.map(d => '<h3 class="calph"><button type="button" class="rlink" data-a="calgo" data-d="' + d + '">' + dlong(d) + '</button></h3><div class="pgrid">' + D.cal[d].map(e => { const r = R(e.id); return r ? '<button type="button" class="pcard" data-a="open" data-id="' + r.id + '"><span class="ph" style="--h:' + (r.title.charCodeAt(0) * 7 % 360) + '">' + esc(r.title.charAt(0)) + '</span><span class="rt">' + esc(r.title) + '</span><span class="rs">' + esc(e.k || '') + '</span></button>' : ''; }).join('') + '</div>').join('');
    else {
      const rows = []; days.forEach(d => D.cal[d].forEach(e => { const r = R(e.id); if (r) rows.push({ d, e, r }); }));
      body = '<div class="tscroll" aria-hidden="true"><div></div></div><div class="table-wrap tbl"><table><thead><tr><th class="sticky">Data</th><th>Refeição</th><th>Receita</th><th class="q">kcal/100 g</th><th class="q">P</th><th class="q">C</th><th class="q">G</th><th>Categoria</th></tr></thead><tbody>' +
        rows.map(x => '<tr><td class="sticky"><button type="button" class="rlink" data-a="calgo" data-d="' + x.d + '">' + dmy(x.d) + '</button></td><td>' + esc(x.e.k || '') + '</td><td><button type="button" class="rlink" data-a="open" data-id="' + x.r.id + '">' + esc(x.r.title) + '</button></td><td class="q">' + nf0.format(x.r.m.kcal) + '</td><td class="q">' + nf1.format(x.r.m.prot) + '</td><td class="q">' + nf1.format(x.r.m.carb) + '</td><td class="q">' + nf1.format(x.r.m.fat) + '</td><td>' + esc(x.r.m.cat) + '</td></tr>').join('') + '</tbody></table></div>';
    }
    return top + '<div class="card">' + nav2 + '</div>' + body;
  };
  ACT.calv = function (b) { U.calv = b.dataset.v; rerender(); };
  ACT.calgo = function (b) { U.sel = b.dataset.d; U.calv = 'cal'; rerender(); };

  const st = document.createElement('style');
  st.textContent = [
    '.sfbar{margin:0 0 10px}.sfbar .chips{margin-bottom:6px}.sfdot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:middle}',
    '.rrow .rt .sfdot{margin-right:2px}.tmtop{margin:6px 0 10px}',
    '.xop{display:flex;gap:6px;align-items:center;margin:6px 0 10px;flex-wrap:wrap}.xop select{flex:1 1 130px;min-width:0}.xop input{flex:1 1 90px;min-width:0}',
    'th[data-dc]{cursor:grab}th[data-dc] .dgrip{opacity:.45;font-size:.8em;letter-spacing:-2px;margin-right:3px;cursor:grab;touch-action:none;user-select:none;padding:4px 2px}',
    'th.dragging{opacity:.5}th.dropto{box-shadow:inset 3px 0 0 var(--acc,#2b6cb0)}th .lk{font-size:.75em;margin-right:2px}',
    '.tscroll{overflow-x:auto;overflow-y:hidden;height:14px;position:sticky;top:var(--hdr,56px);z-index:5;background:var(--bg,#fff)}.tscroll>div{height:1px}',
    '@media (hover:none){.tscroll{display:none}}',
    '.calvseg{margin-bottom:10px}.calph{margin:14px 0 6px}'
  ].join('\n');
  document.head.appendChild(st);
})();
