/* App 4.2: aba Sono (estilo Mi Fitness), Consolidado no topo (Sono, Ingeridas, Queimadas e coach),
   exercícios do relógio por CSV (vários arquivos), sugestões de exercício.
   Dados: D.sono[pid][data] = [{ t: 'noite'|'soneca', i, f, dur, dp, lv, rem, unk, wk, aw, sc, av, ef, hr, br, src }]
          p.sono = { bed, wake, hrs, napAt, napMin } (configuração de cada pessoa) */
(function () {
  Object.assign(IC, {
    cons: '<path d="M3 21h18M6 17V9M11 17V4M16 17v-6M21 17V7"/>',
    bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3M7 11.5a1.5 1.5 0 1 0 0-.01"/>'
  });
  const T0 = () => todayIso();
  const pctf = (a, b) => (b > 0 ? a / b * 100 : 0);
  const band = p => (p >= 90 && p <= 110 ? 'g' : p >= 75 && p <= 125 ? 'y' : 'r');
  const worst = a => (a.indexOf('r') >= 0 ? 'r' : a.indexOf('y') >= 0 ? 'y' : 'g');
  const toMin = s => { const m = String(s == null ? '' : s).trim().match(/^(\d{1,2})[:h](\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  const nightM = m => (m == null ? null : m < 720 ? m + 1440 : m); /* minutos desde o meio-dia anterior */
  const hmL = m => { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
  const hmS = m => { m = Math.round(m || 0); return Math.floor(m / 60) + 'h' + pad(m % 60); };
  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : null; };
  const durMin = s => { const a = String(s || '').trim().split(':').map(Number); if (a.some(isNaN) || !a[0] && a.length < 2) return num(s); return a.length === 3 ? a[0] * 60 + a[1] + a[2] / 60 : a.length === 2 ? a[0] + a[1] / 60 : a[0]; };
  function csv(text) {
    text = String(text || '').replace(/^﻿/, '');
    const first = text.split(/\r?\n/)[0] || '', sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; continue; }
      if (c === '"') q = true; else if (c === sep) { row.push(cur); cur = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    const hd = (rows.shift() || []).map(h => norm(h).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''));
    return rows.filter(r => r.some(x => String(x).trim())).map(r => { const o = {}; hd.forEach((h, i) => { o[h] = (r[i] || '').trim(); }); return o; });
  }
  const isoD = s => { s = String(s || '').trim(); let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]); m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); if (m) return m[3] + '-' + pad(+m[2]) + '-' + pad(+m[1]); return ''; };
  const personFor = (o) => { const n = norm(o.membro || o.pessoa || o.nome || ''); return (n && (D.people || []).find(p => norm(p.name) === n || norm(p.name).split(' ')[0] === n.split(' ')[0])) || selP(); };
  const readFiles = (files, cb) => { const fs = Array.from(files || []); let left = fs.length; const out = []; if (!left) return; fs.forEach(f => { const r = new FileReader(); r.onload = () => { out.push({ name: f.name, text: r.result }); if (!--left) cb(out); }; r.readAsText(f); }); };

  /* ---------- dados do sono ---------- */
  function cfgOf(p) { const c = Object.assign({ bed: '23:00', wake: '07:00', hrs: 8, napAt: '', napMin: 0 }, p.sono || {}); c.hrs = Number(c.hrs) || 8; c.napMin = Number(c.napMin) || 0; return c; }
  const planMin = p => { const c = cfgOf(p); return c.hrs * 60 + c.napMin; };
  function SD(p) { if (!D.sono || typeof D.sono !== 'object') D.sono = {}; return D.sono[p.id] || (D.sono[p.id] = {}); }
  function sDay(p, d) {
    const l = ((D.sono && D.sono[p.id]) || {})[d] || [];
    const n = l.filter(s => s.t !== 'soneca').sort((a, b) => b.dur - a.dur)[0] || null, naps = l.filter(s => s !== n);
    const sum = k => l.reduce((s, x) => s + (Number(x[k]) || 0), 0);
    return { l, n, naps, tot: sum('dur'), dp: sum('dp'), lv: sum('lv'), rem: sum('rem'), unk: sum('unk'), wk: sum('wk'), has: l.length > 0 };
  }
  window.sonoDay = sDay;
  function sleepRow(o) {
    const s = { t: /son|nap/.test(norm(o.tipo || '')) ? 'soneca' : 'noite', i: o.inicio || o.dormiu || '', f: o.fim || o.acordou || '',
      dur: num(o.duracao_min), dp: num(o.profundo_min) || 0, lv: num(o.leve_min) || 0, rem: num(o.rem_min) || 0, unk: num(o.sono_sem_fase_min) || 0,
      wk: num(o.despertares), aw: num(o.acordado_min), sc: num(o.pontuacao), av: o.avaliacao || '', ef: num(o.eficiencia_pct), hr: num(o.fc_media_sono), br: num(o.pontuacao_respiracao), src: o.fonte || '' };
    if (!(s.dur > 0)) s.dur = s.dp + s.lv + s.rem + s.unk;
    if (!(s.dur > 0) && toMin(s.i) != null && toMin(s.f) != null) s.dur = ((toMin(s.f) - toMin(s.i)) + 1440) % 1440;
    Object.keys(s).forEach(k => { if (s[k] === null || s[k] === '') delete s[k]; });
    return s;
  }
  INP.sonofile = function (t, e) {
    if (e && e.type !== 'change') return;
    readFiles(t.files, fl => {
      let n = 0, days = {}, who = {};
      fl.forEach(f => csv(f.text).forEach(o => {
        const d = isoD(o.data); if (!d) return; const p = personFor(o); if (!p) return; const s = sleepRow(o); if (!(s.dur > 0)) return;
        const m = SD(p), k = p.id + '|' + d; if (!days[k]) { days[k] = 1; m[d] = []; } m[d].push(s); n++; who[p.name] = 1;
        const r = D.ex && D.ex[k]; if (r) r.sleep = m[d].reduce((a, x) => a + x.dur, 0);
      }));
      t.value = ''; save(); rerender();
      toast(n ? n + ' registros de sono de ' + Object.keys(days).length + ' dias (' + Object.keys(who).join(', ') + ').' : 'Nenhuma linha de sono reconhecida. Confira o cabeçalho (data, tipo, inicio, fim, duracao_min…).');
      try { if (n) v40Act('Sono importado: ' + Object.keys(days).length + ' dias'); } catch (x) {}
    });
  };

  /* ---------- gráficos SVG ---------- */
  const SC = { dp: '#2a35b8', lv: '#3b86f6', rem: '#5cc6f5', unk: '#1d9bd1', wk: '#f2763a', pu: '#8b6cf0' };
  function bars(cols, o) {
    o = o || {}; const W = 340, H = o.h || 170, L = 6, R = 30, B = 20, Tp = 8, iw = W - L - R, ih = H - Tp - B, n = cols.length || 1, bw = Math.max(3, Math.min(26, iw / n * 0.62)), mx = o.max || 1;
    const y = v => Tp + ih - v / mx * ih;
    let s = '<svg class="sch" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label || 'Gráfico') + '">';
    (o.ticks || []).forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '" class="sgl"/><text x="' + (W - R + 4) + '" y="' + (y(t) + 3) + '" class="stx">' + (o.tf ? o.tf(t) : t) + '</text>'; });
    cols.forEach((c, i) => {
      const x = L + (i + 0.5) * iw / n - bw / 2; let acc = 0;
      (c.segs || []).forEach(sg => { if (!(sg.v > 0)) return; const h = sg.v / mx * ih; s += '<rect x="' + x.toFixed(1) + '" y="' + (y(acc) - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(0.5, h - 0.6).toFixed(1) + '" fill="' + sg.c + '"' + (acc === 0 ? ' rx="2"' : '') + '><title>' + esc(c.tip || '') + '</title></rect>'; acc += sg.v; });
      if (c.lab && (n <= 8 || i % Math.ceil(n / 6) === 0 || i === n - 1)) s += '<text x="' + (L + (i + 0.5) * iw / n) + '" y="' + (H - 5) + '" class="stx" text-anchor="middle">' + c.lab + '</text>';
    });
    if (o.goal) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(o.goal) + '" y2="' + y(o.goal) + '" class="sgo"/>';
    return s + '</svg>';
  }
  function line(pts, o) {
    const W = 340, H = o.h || 170, L = 6, R = 38, B = 20, Tp = 8, iw = W - L - R, ih = H - Tp - B, n = pts.length || 1, a = o.min, b = o.max;
    const y = v => Tp + ih - (v - a) / (b - a) * ih, x = i => L + (i + 0.5) * iw / n;
    let s = '<svg class="sch" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label || 'Gráfico') + '">';
    (o.ticks || []).forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '" class="sgl"/><text x="' + (W - R + 4) + '" y="' + (y(t) + 3) + '" class="stx">' + o.tf(t) + '</text>'; });
    if (o.goal != null) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(o.goal) + '" y2="' + y(o.goal) + '" class="sgo"/>';
    let path = '', prev = false;
    pts.forEach((p, i) => { if (p.v == null) { prev = false; return; } path += (prev ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1); prev = true; });
    s += '<path d="' + path + '" fill="none" stroke="' + SC.pu + '" stroke-width="2" stroke-linejoin="round"/>';
    pts.forEach((p, i) => { if (p.v != null) s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.v).toFixed(1) + '" r="3.2" class="sdot"><title>' + esc(p.tip || '') + '</title></circle>'; if (p.lab && (n <= 8 || i % Math.ceil(n / 6) === 0 || i === n - 1)) s += '<text x="' + x(i) + '" y="' + (H - 5) + '" class="stx" text-anchor="middle">' + p.lab + '</text>'; });
    return s + '</svg>';
  }
  const timeAxis = (vals, plan) => { const v = vals.filter(x => x != null).concat(plan != null ? [plan] : [1380]); let a = Math.min.apply(null, v), b = Math.max.apply(null, v); a = Math.floor((a - 30) / 60) * 60; b = Math.ceil((b + 30) / 60) * 60; if (b - a < 180) b = a + 180; const st = (b - a) > 600 ? 180 : (b - a) > 300 ? 120 : 60, t = []; for (let k = a; k <= b; k += st) t.push(k); return { min: a, max: b, ticks: t, tf: m => hhmm(m) }; };
  const legend = () => '<div class="sleg"><span><i style="background:' + SC.dp + '"></i>Profundo</span><span><i style="background:' + SC.lv + '"></i>Leve</span><span><i style="background:' + SC.rem + '"></i>REM</span><span><i style="background:' + SC.unk + '"></i>Sono (sem fase)</span></div>';

  /* ---------- análises ---------- */
  function regular(vals) { const v = vals.filter(x => x != null); if (v.length < 3) return { l: '—', c: '' }; const m = v.reduce((a, b) => a + b, 0) / v.length, sd = Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / v.length); return sd <= 30 ? { l: 'Regular', c: 'g', sd } : sd <= 60 ? { l: 'Levemente irregular', c: 'y', sd } : { l: 'Irregular', c: 'r', sd }; }
  const avg = v => { v = v.filter(x => x != null && isFinite(x)); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const scoreLab = s => (s == null ? '' : s >= 90 ? 'Excelente' : s >= 80 ? 'Bom' : s >= 60 ? 'Razoável' : 'Ruim');
  const tag = (t, c) => '<em class="stag ' + c + '">' + t + '</em>';
  function rangeDays(m, d) {
    if (m === 'S') { const s = addDays(d, -fromIso(d).getDay()); return Array.from({ length: 7 }, (_, i) => addDays(s, i)); }
    const y = +d.slice(0, 4), mo = +d.slice(5, 7), n = new Date(y, mo, 0).getDate(); return Array.from({ length: n }, (_, i) => d.slice(0, 8) + pad(i + 1));
  }
  function lastDataDay(p) { const k = Object.keys(SD(p)).filter(d => d <= T0() && SD(p)[d].length).sort(); return k[k.length - 1] || T0(); }

  /* ---------- tela Sono ---------- */
  function screenSono() {
    const p = selP(); if (!p) return famForm();
    const sv = U.sv || (U.sv = { m: 'D', d: lastDataDay(p) }), c = cfgOf(p), m = sv.m, d = sv.d;
    const seg = (v, l) => '<button type="button" data-a="svm" data-v="' + v + '" aria-pressed="' + (m === v) + '">' + l + '</button>';
    const days = m === 'D' ? [d] : rangeDays(m, d);
    const lab = m === 'D' ? dlong(d) : m === 'S' ? dmy(days[0]) + ' – ' + dmy(days[6]) : MESES[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
    let h = '<div class="seg full">' + seg('D', 'Dia') + seg('S', 'Semana') + seg('M', 'Mês') + '</div>' +
      '<div class="calh"><button type="button" class="cnav" data-a="svstep" data-d="-1" aria-label="Anterior">' + ic('left') + '</button><b>' + esc(lab) + ' · ' + esc(p.name) + '</b><button type="button" class="cnav" data-a="svstep" data-d="1" aria-label="Próximo">' + ic('right') + '</button></div>';
    const any = Object.keys(SD(p)).length;
    if (!any) h += '<section class="card"><h3>' + ic('moon', 'sm') + ' Nenhum sono importado de ' + esc(p.name) + '</h3><p class="hint">Exporte os dados do relógio para um CSV no formato do <b>sono.csv</b> (data, tipo, inicio, fim, duracao_min, profundo_min, leve_min, rem_min…) e toque em Importar arquivos lá embaixo. Pode subir vários de uma vez.</p></section>';
    h += m === 'D' ? dayView(p, d, c) : rangeView(p, days, m, c);
    h += '<div class="btnrow sbtm"><label class="btn pri">' + ic('up', 'sm') + ' Importar arquivos (CSV)<input type="file" accept=".csv,text/csv,text/plain" multiple data-i="sonofile" hidden></label>' +
      '<button type="button" class="btn" data-a="sonocfg">' + ic('gear', 'sm') + ' Configuração</button></div>' +
      '<p class="hint">Meta de ' + esc(p.name) + ': deitar às <b>' + c.bed + '</b>, acordar às <b>' + c.wake + '</b>, <b>' + hmL(c.hrs * 60) + '</b> de sono' + (c.napMin ? ' + soneca de ' + c.napMin + ' min' + (c.napAt ? ' às ' + c.napAt : '') : '') + '. Verde = 90 a 110% da meta, amarelo = 75 a 90% ou 110 a 125%, vermelho = fora disso.</p>';
    return h;
  }
  function dayView(p, d, c) {
    const s = sDay(p, d), none = !s.has ? '<p class="empty">Sem sono registrado neste dia. Os quadros ficam vazios até importar o arquivo.</p>' : '';
    const n = s.n || s.l[0], cls = s.dp + s.lv + s.rem, pdp = cls ? s.dp / cls * 100 : null, plan = planMin(p), pt = pctf(s.tot, plan);
    const bedN = n && toMin(n.i) != null ? nightM(toMin(n.i)) : null, bedP = nightM(toMin(c.bed)), late = bedN != null ? bedN - bedP : null;
    const prev = Array.from({ length: 7 }, (_, i) => addDays(d, i - 7)).map(x => { const z = sDay(p, x).n; return z && toMin(z.i) != null ? nightM(toMin(z.i)) : null; }), pav = avg(prev);
    const sc = n && n.sc != null ? n.sc : null;
    const ring = sc != null ? '<div class="sring" style="--v:' + sc + '"><b>' + sc + '</b></div>' : '';
    const cell = (v, l, t) => '<div class="sci"><b>' + v + '</b>' + (t || '') + '<small>' + l + '</small></div>';
    let h = none + '<section class="card sk"><div class="skh"><div><h3>' + (sc != null ? scoreLab(sc) : 'Noite de ' + dmy(d)) + '</h3><p class="hint">' + (sc != null ? 'Pontuação do relógio' : 'Sem pontuação no arquivo') + '</p></div>' + ring + '</div><div class="sgrid">' +
      cell(hmL(s.tot), 'Tempo', tag(pt < 90 ? 'Pouco' : pt > 110 ? 'Muito' : 'Na meta', band(pt))) +
      cell(n && n.i ? n.i : '—', 'Adormeceu', late == null ? '' : late > 60 ? tag('Muito tarde', 'r') : late > 15 ? tag('Tarde', 'y') : late < -60 ? tag('Muito cedo', 'y') : tag('No horário', 'g')) +
      cell(pdp == null ? '—' : nf0.format(pdp) + '%', 'Sono profundo', pdp == null ? '' : pdp < 20 ? tag('Baixo', 'y') : '') +
      cell(s.wk ? s.wk + '×' : '—', 'Despertares', s.wk > 2 ? tag('Alto', 'y') : '') +
      cell(n && n.ef ? n.ef + '%' : '—', 'Eficiência', '') +
      cell(bedN != null && pav != null ? (Math.abs(bedN - pav) < 5 ? 'igual' : nf0.format(Math.abs(bedN - pav)) + ' min ' + (bedN > pav ? 'mais tarde' : 'mais cedo')) : '—', 'Regularidade (vs média de 7 dias)', bedN != null && pav != null ? (Math.abs(bedN - pav) > 60 ? tag('Irregular', 'r') : Math.abs(bedN - pav) > 30 ? tag('Levemente irregular', 'y') : tag('Regular', 'g')) : '') +
      '</div></section>';
    /* linha do tempo das sessões */
    const dk = m => (m >= 1080 ? m - 1080 : m + 360), ss = s.l.filter(x => toMin(x.i) != null && toMin(x.f) != null).map(x => { const a = dk(toMin(x.i)); let b = dk(toMin(x.f)); if (b <= a) b += 1440; return { x, a, b }; }).sort((u, v) => u.a - v.a);
    h += '<section class="card"><h3>' + ic('bed', 'sm') + ' Sono · ' + hmL(s.tot) + '</h3>' + (s.n && s.n.src ? '<p class="hint">Fonte: ' + esc(s.n.src) + '</p>' : '') + legend();
    if (!ss.length) h += '<div class="stl"></div><div class="stlx"><span>— → —</span></div>';
    if (ss.length) {
      const A = ss[0].a, Bm = ss[ss.length - 1].b, span = Math.max(60, Bm - A);
      h += '<div class="stl">' + ss.map(z => { const t = z.x.dp + z.x.lv + z.x.rem + z.x.unk || z.x.dur; const pc = k => (z.x[k] || 0) / t * 100;
        return '<div class="stls" style="left:' + ((z.a - A) / span * 100) + '%;width:' + ((z.b - z.a) / span * 100) + '%" title="' + z.x.i + '–' + z.x.f + '">' +
          [['dp', SC.dp], ['lv', SC.lv], ['rem', SC.rem], ['unk', SC.unk]].map(k => pc(k[0]) > 0 ? '<i style="width:' + pc(k[0]) + '%;background:' + k[1] + '"></i>' : '').join('') + '</div>'; }).join('') + '</div>' +
        '<div class="stlx">' + ss.map(z => '<span>' + esc(z.x.i) + ' → ' + esc(z.x.f) + (z.x.t === 'soneca' ? ' (soneca)' : '') + ' · ' + hmL(z.x.dur) + '</span>').join('') + '</div>' +
        '<p class="hint">As fases aparecem somadas em cada período (o arquivo traz os minutos de cada fase, não a hora de cada uma).</p>';
    }
    h += '</section>';
    /* detalhes por fase */
    const ref = (l, v, mn, lo, hi, col, mins) => { const pv = v; return '<div class="sref"><div class="srh"><b>' + l + ' ' + (pv == null ? '—' : nf0.format(pv) + (l === 'Despertares' ? '×' : '%')) + '</b>' + (pv != null && pv > hi ? tag('Alto', 'y') : pv != null && pv < lo ? tag('Baixo', 'y') : '') + '<span>' + (mins != null ? hmL(mins) : '') + '</span></div>' +
      '<div class="srb"><i class="srr" style="left:' + lo / mn * 100 + '%;width:' + (hi - lo) / mn * 100 + '%"></i><i class="srv" style="width:' + Math.min(100, (pv || 0) / mn * 100) + '%;background:' + col + '"></i></div><small>Referência: ' + lo + (l === 'Despertares' ? '–' + hi + ' vezes' : '–' + hi + '%') + '</small></div>'; };
    const cq = cls || 1, nz = v => (cls ? v / cq * 100 : null);
    h += '<section class="card"><h3>' + ic('moon', 'sm') + ' Detalhes do sono</h3>' + ref('Despertares', s.has ? s.wk || 0 : null, 6, 0, 2, SC.wk, null) +
      ref('REM', nz(s.rem), 100, 10, 30, SC.rem, cls ? s.rem : null) + ref('Leve', nz(s.lv), 100, 20, 60, SC.lv, cls ? s.lv : null) + ref('Profundo', nz(s.dp), 100, 20, 40, SC.dp, cls ? s.dp : null) + '</section>';
    /* regularidade */
    const wk = Array.from({ length: 7 }, (_, i) => addDays(d, i - 6)), bv = wk.map(x => { const z = sDay(p, x).n; return z && toMin(z.i) != null ? nightM(toMin(z.i)) : null; });
    { const ax = timeAxis(bv, bedP), av = avg(bv);
      h += '<section class="card"><h3>' + ic('cal', 'sm') + ' Regularidade</h3><div class="s2"><div><b>' + (bedN != null && av != null ? nf0.format(Math.abs(bedN - av)) + ' min ' + (bedN >= av ? 'mais tarde' : 'mais cedo') : '—') + '</b><small>comparado à média da hora de dormir</small></div><div><b>' + (av != null ? hhmm(av) : '—') + '</b><small>média da hora de dormir</small></div></div>' +
        line(wk.map((x, i) => ({ v: bv[i], lab: dmy(x), tip: dmy(x) + ': ' + (bv[i] != null ? hhmm(bv[i]) : '—') })), Object.assign({ goal: bedP, label: 'Hora de dormir' }, ax)) + '<p class="hint">Linha tracejada: sua hora planejada (' + c.bed + ').</p></section>'; }
    h += '<section class="card"><h3>' + ic('target', 'sm') + ' Indicadores</h3><div class="s2"><div><b>' + (n && n.hr ? n.hr + ' bpm' : '—') + '</b><small>FC média dormindo</small></div><div><b>' + (n && n.br || '—') + '</b><small>Pontuação da respiração</small></div></div></section>';
    return h;
  }
  function rangeView(p, days, m, c) {
    const t = T0(), dd = days.map(d => ({ d, s: sDay(p, d) })), has = dd.filter(x => x.s.has && x.d <= t);
    const none = !has.length ? '<p class="empty">Sem sono registrado neste período. Os quadros ficam vazios até importar o arquivo.</p>' : '';
    const lab = x => m === 'S' ? DSEM[fromIso(x.d).getDay()] : String(+x.d.slice(8)), prevDays = days.map(d => addDays(d, m === 'S' ? -7 : -days.length));
    const scs = dd.map(x => x.s.n && x.s.n.sc != null ? x.s.n.sc : null), asc = avg(scs), psc = avg(prevDays.map(d => { const z = sDay(p, d).n; return z && z.sc != null ? z.sc : null; }));
    const per = m === 'S' ? 'da semana passada' : 'do mês passado';
    let h = none;
    h += '<section class="card"><h3>' + ic('star', 'sm') + ' Pontuação do sono</h3><div class="sbig">Média <b>' + (asc != null ? nf0.format(asc) : '—') + '</b> <span>' + scoreLab(asc) + '</span></div>' +
      (psc != null && asc != null ? '<p class="shlt">' + (asc >= psc ? '↑ ' : '↓ ') + nf0.format(Math.abs(asc - psc)) + ' ponto(s) ' + (asc >= psc ? 'acima' : 'abaixo') + ' da média ' + per + '</p>' : '') +
      bars(dd.map((x, i) => ({ lab: lab(x), segs: [{ v: scs[i] || 0, c: SC.pu }], tip: dmy(x.d) + ': ' + (scs[i] != null ? scs[i] : '—') })), { max: 100, ticks: [0, 20, 40, 60, 80, 100], label: 'Pontuação por dia' }) + '</section>';
    const bed = dd.map(x => x.s.n && toMin(x.s.n.i) != null ? nightM(toMin(x.s.n.i)) : null), wak = dd.map(x => x.s.n && toMin(x.s.n.f) != null ? nightM(toMin(x.s.n.f)) : null);
    const rb = regular(bed), rw = regular(wak), bedP = nightM(toMin(c.bed)), wakP = nightM(toMin(c.wake));
    const bi = bed.reduce((b, v, i) => v != null && (b < 0 || v > bed[b]) ? i : b, -1), wi = wak.reduce((b, v, i) => v != null && (b < 0 || v < wak[b]) ? i : b, -1);
    h += '<section class="card"><h3>' + ic('cal', 'sm') + ' Horário do sono</h3><div class="s2"><div><b>' + (avg(bed) != null ? hhmm(avg(bed)) : '—') + '</b><small>média da hora de adormecer</small></div><div><b class="' + rb.c + '">' + rb.l + '</b><small>regularidade do sono</small></div></div>' +
      (bi >= 0 ? '<p class="shlt">Mais tarde que adormeceu ' + (m === 'S' ? 'nesta semana' : 'neste mês') + ': ' + hhmm(bed[bi]) + ' (' + dmy(days[bi]) + ')</p>' : '') +
      line(dd.map((x, i) => ({ v: bed[i], lab: lab(x), tip: dmy(x.d) + ': ' + (bed[i] != null ? hhmm(bed[i]) : '—') })), Object.assign({ goal: bedP, label: 'Hora de adormecer' }, timeAxis(bed, bedP))) +
      '<div class="s2 sgap"><div><b>' + (avg(wak) != null ? hhmm(avg(wak)) : '—') + '</b><small>média da hora de acordar</small></div><div><b class="' + rw.c + '">' + rw.l + '</b><small>regularidade do despertar</small></div></div>' +
      (wi >= 0 ? '<p class="shlt">Mais cedo que acordou: ' + hhmm(wak[wi]) + ' (' + dmy(days[wi]) + ')</p>' : '') +
      line(dd.map((x, i) => ({ v: wak[i], lab: lab(x), tip: dmy(x.d) + ': ' + (wak[i] != null ? hhmm(wak[i]) : '—') })), Object.assign({ goal: wakP, label: 'Hora de acordar' }, timeAxis(wak, wakP))) +
      '<p class="hint">Tracejado: horários planejados (' + c.bed + ' e ' + c.wake + '). Regular = variação de até 30 min; levemente irregular até 60 min.</p></section>';
    const tots = dd.map(x => x.s.has ? x.s.tot : null), at = avg(tots), pt = avg(prevDays.map(d => { const z = sDay(p, d); return z.has ? z.tot : null; })), mx = Math.max(10, Math.ceil(Math.max.apply(null, tots.map(v => (v || 0) / 60).concat([planMin(p) / 60])) / 2) * 2);
    h += '<section class="card"><h3>' + ic('bed', 'sm') + ' Duração do sono</h3><div class="sbig">Média <b>' + (at != null ? hmL(at) : '—') + '</b>' + (at != null ? ' <span class="' + band(pctf(at, planMin(p))) + '">' + nf0.format(pctf(at, planMin(p))) + '% da meta</span>' : '') + '</div>' +
      (pt != null && at != null ? '<p class="shlt">' + (at >= pt ? '↑ ' : '↓ ') + hmL(Math.abs(at - pt)) + ' ' + (at >= pt ? 'acima' : 'abaixo') + ' da média ' + per + '</p>' : '') + legend() +
      bars(dd.map(x => ({ lab: lab(x), segs: [{ v: x.s.dp / 60, c: SC.dp }, { v: x.s.lv / 60, c: SC.lv }, { v: x.s.rem / 60, c: SC.rem }, { v: (x.s.unk + Math.max(0, x.s.tot - x.s.dp - x.s.lv - x.s.rem - x.s.unk)) / 60, c: SC.unk }], tip: dmy(x.d) + ': ' + (x.s.has ? hmL(x.s.tot) : '—') })), { max: mx, goal: planMin(p) / 60, ticks: [0, 2, 4, 6, 8, 10, 12].filter(v => v <= mx), tf: v => v + ' h', label: 'Horas de sono por dia' }) +
      '<p class="hint">Tracejado: meta de ' + hmL(planMin(p)) + ' por dia.</p></section>';
    return h;
  }
  ACT.svm = function (b) { U.sv.m = b.dataset.v; rerender(); };
  ACT.svstep = function (b) { const k = +b.dataset.d, v = U.sv; if (v.m === 'D') v.d = addDays(v.d, k); else if (v.m === 'S') v.d = addDays(v.d, 7 * k); else { const y = +v.d.slice(0, 4), m = +v.d.slice(5, 7) - 1 + k, dt = new Date(y, m, 1); v.d = dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-01'; } rerender(); };
  ACT.sonocfg = function () { setOv({ k: 'sonocfg' }); };
  ACT.sonocfgok = function () {
    const p = selP(); if (!p) return; const g = id => ($('#' + id) || {}).value || '';
    const bed = g('scbed') || '23:00', wake = g('scwake') || '07:00'; let hrs = (num(g('schrs')) || 0) + (num(g('schmin')) || 0) / 60;
    if (!(hrs > 0)) hrs = Math.round(((toMin(wake) - toMin(bed) + 1440) % 1440) / 60 * 4) / 4;
    p.sono = { bed, wake, hrs, napAt: g('scnap'), napMin: Math.max(0, Math.round(num(g('scnapm')) || 0)) };
    save(); U.ov = null; rerender(); toast('Configuração do sono de ' + p.name + ' salva.');
  };
  INP.sctime = function () { const b = toMin(($('#scbed') || {}).value), w = toMin(($('#scwake') || {}).value), h = $('#schrs'), hm2 = $('#schmin'); if (b != null && w != null && h) { const m = (w - b + 1440) % 1440; h.value = Math.floor(m / 60); if (hm2) hm2.value = m % 60; } };
  function cfgSheet() {
    const p = selP(), c = cfgOf(p);
    const f = (id, l, v, ty, extra) => '<label class="lab" for="' + id + '">' + l + '</label><input id="' + id + '" class="inp" type="' + ty + '" value="' + esc(String(v)) + '"' + (extra || '') + '>';
    return sheet('Configuração do sono · ' + p.name, f('scbed', 'Hora programada de dormir', c.bed, 'time', ' data-i="sctime"') + f('scwake', 'Hora programada de acordar', c.wake, 'time', ' data-i="sctime"') +
      '<label class="lab" for="schrs">Tempo de sono (calculado pelos horários; pode mudar)</label><div class="hmin"><input id="schrs" class="inp" type="number" inputmode="numeric" min="0" max="16" step="1" value="' + Math.floor(c.hrs) + '"><span>h</span><input id="schmin" class="inp" type="number" inputmode="numeric" min="0" max="59" step="1" value="' + Math.round((c.hrs % 1) * 60) + '"><span>min</span></div>' + f('scnap', 'Hora da soneca (se houver)', c.napAt || '', 'time') + f('scnapm', 'Duração da soneca (min)', c.napMin || '', 'number', ' inputmode="numeric" min="0" max="180"') +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="sonocfgok">Salvar</button></div><p class="hint">A meta de sono do dia é a soma das horas da noite com a soneca. Ela define as cores do Consolidado e as sugestões do coach.</p>', true);
  }

  /* ---------- Exercícios do relógio (CSV) ---------- */
  const isLoss = p => { const g = (p.objs || [])[0]; return !!g && /perda|gordura|recomp/.test(g.t); };
  function bioOf(p, d) { const l = (p.bio || []).filter(b => !d || b.d <= d).sort((a, b) => (a.d < b.d ? 1 : -1)); return l[0] || (p.bio || [])[0] || null; }
  function ageOf(p, d, b) { if (p.nasc) { const a = fromIso(d || T0()), n = fromIso(p.nasc); let y = a.getFullYear() - n.getFullYear(); if (a.getMonth() < n.getMonth() || (a.getMonth() === n.getMonth() && a.getDate() < n.getDate())) y--; return y; } return b && b.idade ? b.idade : null; }
  /* calorias = fórmula de Keytel (2005) pela frequência cardíaca média, com peso, idade e sexo da bioimpedância daquela semana;
     abaixo de 95 bpm a fórmula subestima, então vale a média dela com o total do relógio; sem FC ou sem bioimpedância, o total do relógio */
  function watchKcal(p, d, x) {
    const b = bioOf(p, d), w = b && b.peso, a = ageOf(p, d, b), F = ((b && b.sexo) || p.sexo) === 'F', hr = x.hr, min = x.min, tot = x.tot || x.act || 0;
    if (!(hr > 0 && w > 0 && a > 0 && min > 0)) return { k: Math.round(tot), how: 'total do relógio' };
    const kpm = F ? (-20.4022 + 0.4472 * hr - 0.1263 * w + 0.074 * a) / 4.184 : (-55.0969 + 0.6309 * hr + 0.1988 * w + 0.2017 * a) / 4.184;
    const k = Math.max(0, kpm * min);
    if (hr < 95 && tot > 0) return { k: Math.round((k + tot) / 2), how: 'média entre a frequência cardíaca (' + Math.round(k) + ') e o relógio (' + Math.round(tot) + ')' };
    return { k: Math.round(k), how: 'frequência cardíaca média ' + hr + ' bpm, ' + nf1.format(w) + ' kg, ' + a + ' anos (relógio: ' + Math.round(tot) + ')' };
  }
  INP.exfile = function (t, e) {
    if (e && e.type !== 'change') return;
    readFiles(t.files, fl => {
      let n = 0; const ds = {};
      fl.forEach(f => csv(f.text).forEach(o => {
        const d = isoD(o.data) || U.exd || T0(), p = personFor(o); if (!p) return;
        const x = { id: 'w' + Date.now().toString(36) + n, t: 'csv', n: (o.tipo || o.exercicio || 'Exercício') + ' (relógio)', at: o.hora_inicio || o.hora || '', min: Math.round((durMin(o.duracao) || num(o.duracao_min) || 0) * 10) / 10, km: num(o.distancia_km) || 0,
          act: num(o.kcal_ativas) || 0, tot: num(o.kcal_total) || 0, hr: num(o.fc_media) || 0, hrmax: num(o.fc_max) || 0, steps: num(o.passos) || 0, pace: o.ritmo_medio || '', vit: num(o.efeito_vitalidade), zones: [o.zona_leve, o.zona_intensiva, o.zona_aerobica, o.zona_anaerobica, o.zona_vo2max].map(durMin), src: o.fonte || '' };
        if (!(x.min > 0)) return;
        const wk = watchKcal(p, d, x); x.kcal = wk.k; x.how = wk.how;
        if (!D.ex || typeof D.ex !== 'object') D.ex = {};
        const k = p.id + '|' + d, sd = sDay(p, d);
        const r = D.ex[k] || (D.ex[k] = { items: [], sleep: sd.has ? sd.tot : p.sleepDef != null ? p.sleepDef : 480 });
        r.items = r.items.filter(y => !(y.t === 'csv' && y.n === x.n && y.at === x.at)); r.items.push(x); n++; ds[d] = 1;
      }));
      t.value = ''; save(); rerender();
      toast(n ? n + ' treino(s) importado(s) em ' + Object.keys(ds).map(dmy).join(', ') + '.' : 'Nenhum treino reconhecido. Confira o cabeçalho (data, hora_inicio, tipo, duracao, kcal_total, fc_media…).');
      try { if (n) v40Act('Treinos importados: ' + n); } catch (x) {}
    });
  };
  function exHist(p, d, days) {
    const out = []; for (let i = 1; i <= days; i++) { const x = addDays(d, -i), r = D.ex && D.ex[p.id + '|' + x]; if (r) (r.items || []).forEach(it => out.push(Object.assign({ d: x }, it))); }
    return out;
  }
  function exSuggest(p, d, needK) {
    const h = exHist(p, d, 28); if (!h.length) return { c: needK > 150 ? 'y' : 'g', tips: [needK > 50 ? 'Ainda não há treinos registrados. Comece com caminhada de 30 min em dia alternado e aumente 5 min por semana.' : 'Sem treinos registrados ainda.'] };
    const by = {}; h.forEach(x => { const k = x.n.replace(/ \(relógio\)$/, ''); const o = by[k] || (by[k] = { n: k, c: 0, min: 0, kcal: 0 }); o.c++; o.min += x.min || 0; o.kcal += x.kcal || 0; });
    const top = Object.keys(by).map(k => by[k]).sort((a, b) => b.c - a.c || b.kcal - a.kcal), per = h.reduce((s, x) => s + (x.kcal || 0), 0) / 28 * 7, tips = [];
    top.slice(0, 2).forEach(o => { const am = o.min / o.c, ak = o.kcal / o.c, kpm = am > 0 ? ak / am : 0, add = needK > 0 && kpm > 0 ? Math.min(20, Math.max(5, Math.round(needK / 2 / kpm / 5) * 5)) : 5;
      tips.push(o.n + ': você fez ' + o.c + '× em 4 semanas, média de ' + Math.round(am) + ' min e ' + nf0.format(ak) + ' kcal. ' + (needK > 50 ? 'Faça ' + Math.round(am + add) + ' min (+' + add + ') ou uma sessão a mais na semana (+' + nf0.format(ak) + ' kcal).' : 'Mantenha essa rotina.')); });
    if (needK > 50) tips.push('Faltam cerca de ' + nf0.format(needK) + ' kcal por dia de gasto para o déficit da meta (média atual dos treinos: ' + nf0.format(per / 7) + ' kcal por dia).');
    return { c: needK > 300 ? 'r' : needK > 80 ? 'y' : 'g', tips };
  }

  /* ---------- Consolidado ---------- */
  function planCtx(p) {
    const t = T0(), g0 = (p.objs || [])[0], gc = g0 && window.goalCalc ? goalCalc(p, g0) : null, kt = Number(p.goal && p.goal.kcal) || 0, bm0 = burnedDay(p, t, true);
    const def = gc && gc.def ? gc.def : 0, base = bm0 ? bm0.total : 0, exT = Math.max(0, def - (base - kt));
    return { g0, gc, kt, def, base, exT, burnPlan: base + exT, sleepPlan: planMin(p) };
  }
  function cubes(pc, c) { const f = Math.round(Math.min(100, Math.max(0, pc)) / 100 * 42); let s = '<span class="cub ' + c + '" aria-hidden="true">'; for (let r = 0; r < 7; r++) for (let k = 0; k < 6; k++) s += '<i' + ((6 - r) * 6 + k < f ? ' class="on"' : '') + '></i>'; return s + '</span>'; }
  function coach(p, ctx) {
    const t = T0(), W = ctx.g0 ? 14 : 7, back = Array.from({ length: W }, (_, i) => addDays(t, -1 - i));
    /* alimentação e gasto */
    let bal = 0, nF = 0, sumF = 0, sumP = 0, sumE = 0, nE = 0;
    back.forEach(d => { const fi = dayIn(p, d); if (!(fi.kcal > 0)) return; const bu = burnedDay(p, d) || burnedDay(p, d, true); nF++; sumF += fi.kcal; sumP += fi.prot || 0; const bt = bu ? bu.total : ctx.base; bal += bt - fi.kcal - ctx.def; if (bu && bu.exK) { sumE += bu.exK; nE++; } });
    const left = ctx.g0 && ctx.g0.until && ctx.g0.until > t ? Math.round((fromIso(ctx.g0.until) - fromIso(t)) / 864e5) : 0, spread = Math.max(3, Math.min(7, left || 7));
    const fix = nF ? Math.max(-400, Math.min(400, bal / spread)) : 0; /* positivo = sobrou déficit (pode comer mais) */
    const eatT = Math.round((ctx.kt + fix) / 10) * 10, food = [], fc = Math.abs(fix) < 80 ? 'g' : Math.abs(fix) < 250 ? 'y' : 'r';
    if (!nF) food.push('Sem registros nos últimos ' + W + ' dias: coma a meta de ' + nf0.format(ctx.kt) + ' kcal.');
    else if (fc === 'g') food.push('Mantenha o padrão: cerca de ' + nf0.format(ctx.kt) + ' kcal hoje.');
    else if (fix < 0) food.push('Coma cerca de ' + nf0.format(eatT) + ' kcal hoje (' + nf0.format(-fix) + ' a menos que a meta). Nos últimos ' + W + ' dias você ficou ' + nf0.format(-bal) + ' kcal acima do plano; dividi o ajuste em ' + spread + ' dias para não pesar.');
    else food.push('Pode comer até ' + nf0.format(eatT) + ' kcal hoje (' + nf0.format(fix) + ' a mais). O déficit dos últimos ' + W + ' dias passou do plano em ' + nf0.format(bal) + ' kcal; déficit grande demais custa massa magra.');
    const pg = Number(p.goal && p.goal.prot) || 0, ap = nF ? sumP / nF : 0;
    if (nF && pg && ap < pg * 0.9) food.push('Proteína: média de ' + nf0.format(ap) + ' g contra ' + nf0.format(pg) + ' g da meta. Acrescente ' + Math.round((pg - ap) / 5) * 5 + ' g (ex.: ' + Math.round((pg - ap) / 0.31 / 10) * 10 + ' g de peito de frango).');
    if (ctx.def && nF) { const real = (bal / nF) + ctx.def; if (ctx.g0 && ctx.g0.until && left > 0 && real > 0) { const proj = addDays(t, Math.round(left * ctx.def / real)); food.push('No ritmo dos últimos ' + W + ' dias (déficit real de ' + nf0.format(real) + ' kcal por dia, pedido ' + nf0.format(ctx.def) + '), a meta chega por volta de ' + dlong(proj) + (proj > ctx.g0.until ? ', depois da data marcada.' : ', antes da data marcada.')); } }
    /* exercício */
    const avgE = nE ? sumE / W : 0, needE = Math.max(0, ctx.exT - avgE), ex = isLoss(p) || ctx.exT > 0 ? exSuggest(p, t, needE) : { c: 'g', tips: ['Mantenha a rotina de treinos.'] };
    /* sono */
    const c = cfgOf(p), plan = planMin(p), nights = Array.from({ length: 7 }, (_, i) => sDay(p, addDays(t, -i))).filter(s => s.has), sl = [];
    let sc = 'g';
    if (!nights.length) sl.push('Sem sono importado nos últimos 7 dias. Suba o CSV do relógio na aba Sono.');
    else {
      const at = avg(nights.map(s => s.tot)), pt = pctf(at, plan), bed = nights.map(s => s.n && toMin(s.n.i) != null ? nightM(toMin(s.n.i)) : null), wak = nights.map(s => s.n && toMin(s.n.f) != null ? nightM(toMin(s.n.f)) : null);
      const ab = avg(bed), aw = avg(wak), bp = nightM(toMin(c.bed)), wp = nightM(toMin(c.wake)), rg = regular(bed);
      sc = worst([band(pt), rg.c || 'g']);
      if (pt < 90) { const short = plan - at, go = ab != null ? Math.min(ab, bp) - Math.round(short / 15) * 15 : bp; sl.push('Você dormiu em média ' + hmL(at) + ' (' + nf0.format(pt) + '% da meta). Vá para a cama às ' + hhmm(Math.max(go, bp - 90)) + ' para dormir ' + hmL(c.hrs * 60) + '.'); }
      else if (pt > 110) sl.push('Média de ' + hmL(at) + ', acima da meta. Acorde no horário (' + c.wake + ') mesmo depois de noite curta, para não dormir demais.');
      else sl.push('Duração boa: média de ' + hmL(at) + '.');
      if (ab != null && ab - bp > 30) sl.push('Hora média de dormir ' + hhmm(ab) + ', ' + Math.round(ab - bp) + ' min depois do planejado. Desligue telas às ' + hhmm(bp - 45) + ' e deite às ' + c.bed + '.');
      if (aw != null && aw - wp > 20) sl.push('Tente acordar 15 min mais cedo por semana até chegar em ' + c.wake + ' (média atual ' + hhmm(aw) + ').');
      if (rg.c && rg.c !== 'g') sl.push('Horário ' + rg.l.toLowerCase() + ' (variação de ' + Math.round(rg.sd) + ' min). Deitar e acordar na mesma hora todos os dias, inclusive no fim de semana.');
      if (pt < 90 && ctx.def) sl.push('Dormir pouco aumenta a fome e faz o corpo perder mais massa magra no déficit.');
    }
    const LV = { g: 'padrão', y: 'ajuste', r: 'atenção' };
    const box = (ico, l, cc, tips) => '<div class="cobx ' + cc + '"><b>' + ic(ico, 'sm') + ' ' + l + '<span class="lv">' + LV[cc] + '</span></b><ul>' + tips.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
    return '<div class="cr co3"><div class="cotit"><span>Sugestões para hoje · ' + dmy(t) + '</span><small>últimos ' + W + ' dias' + (ctx.g0 && ctx.g0.until ? ' e meta de ' + dmy(ctx.g0.until) : '') + '</small></div>' +
      '<span></span>' + box('moon', 'Sono', sc, sl) + box('fork', 'Alimentação', fc, food) + box('run', 'Exercício', ex.c, ex.tips) +
      '<p class="hint cohint">Verde: siga o padrão. Amarelo: ajuste pequeno. Vermelho: precisa de atenção.</p></div>';
  }
  function pageConsol() {
    const p = selP(); if (!p) return famForm();
    const m = U.dm || (U.dm = { y: new Date().getFullYear(), m: new Date().getMonth() }), t = T0(), n = new Date(m.y, m.m + 1, 0).getDate(), ym = m.y + '-' + pad(m.m + 1);
    const endD = ym + '-' + pad(n) < t ? n : t.slice(0, 7) === ym ? +t.slice(8) : 0, ctx = planCtx(p);
    let rows = '', sF = 0, nF = 0, sE = 0, nE = 0, sS = 0, nS = 0;
    for (let i = endD; i >= 1; i--) {
      const d = ym + '-' + pad(i), fi = dayIn(p, d), bu = burnedDay(p, d), sd = sDay(p, d), dow = DSEM[fromIso(d).getDay()];
      if (fi.kcal > 0) { sF += fi.kcal; nF++; } if (bu) { sE += bu.total; nE++; } if (sd.has) { sS += sd.tot; nS++; }
      const ps = pctf(sd.tot, ctx.sleepPlan), pf = pctf(fi.kcal, ctx.kt), pb = pctf(bu ? bu.total : 0, ctx.burnPlan), net = bu && fi.kcal > 0 ? fi.kcal - bu.total : null;
      rows += '<div class="cr' + (fromIso(d).getDay() === 0 ? ' sun' : '') + (d === t ? ' tod' : '') + '"><div class="mrd"><b>' + i + '</b><span>' + dow + '</span></div>' +
        '<button type="button" class="crc" data-a="sgo" data-d="' + d + '">' + ic('moon', 'sm') + (sd.has ? '<span class="crv"><b class="' + band(ps) + '">' + hmS(sd.tot) + '</b><small>(' + nf0.format(ps) + '%)</small></span>' : '<span class="crp">' + ic('plus', 'sm') + '</span>') + '</button>' +
        '<button type="button" class="crc" data-a="dfood" data-d="' + d + '">' + ic('fork', 'sm') + (fi.kcal > 0 ? '<span class="crv"><b>' + nf0.format(fi.kcal) + '</b><small class="' + band(pf) + '">(' + nf0.format(pf) + '%)</small></span>' + cubes(pf, band(pf)) : '<span class="crp">' + ic('plus', 'sm') + '</span>') + '</button>' +
        '<button type="button" class="crc" data-a="exgo" data-d="' + d + '">' + ic('run', 'sm') + (bu ? '<span class="crv"><b class="' + band(pb) + '">' + nf0.format(bu.total) + '</b>' + (net != null ? '<small>(' + (net > 0 ? '+' : '−') + nf0.format(Math.abs(net)) + ' net)</small>' : '<small>(' + nf0.format(pb) + '%)</small>') + '</span>' + (net != null ? '<span class="car ' + (net < 0 ? 'dn' : 'up') + '">' + (net < 0 ? '↓' : '↑') + '</span>' : '') : '<span class="crp">' + ic('plus', 'sm') + '</span>') + '</button></div>';
      if (d === t) rows = rows; /* hoje fica logo abaixo do quadro do coach */
    }
    const head = '<div class="cr ch"><span></span><span>' + ic('moon', 'sm') + ' Sono</span><span>' + ic('fork', 'sm') + ' Ingeridas</span><span>' + ic('run', 'sm') + ' Queimadas</span></div>';
    const showCoach = endD && t.slice(0, 7) === ym;
    return '<div class="calh"><button type="button" class="cnav" data-a="dmon" data-d="-1" aria-label="Mês anterior">' + ic('left') + '</button><b>' + MESES[m.m] + ' ' + m.y + ' · ' + esc(p.name) + '</b><button type="button" class="cnav" data-a="dmon" data-d="1" aria-label="Próximo mês">' + ic('right') + '</button></div>' +
      '<p class="hint">Metas do dia: sono ' + hmL(ctx.sleepPlan) + ' · comer ' + nf0.format(ctx.kt) + ' kcal · queimar ' + nf0.format(ctx.burnPlan) + ' kcal' + (ctx.def ? ' (déficit da meta: ' + nf0.format(ctx.def) + ' kcal/dia)' : '') + '. Cores: verde 90–110%, amarelo 75–90% ou 110–125%, vermelho fora disso.</p>' +
      head + (showCoach ? coach(p, ctx) : '') + (rows || '<p class="empty">Este mês ainda não começou.</p>') +
      '<section class="card msum"><h3>Resumo do mês</h3><div class="cr ch"><span></span><span>Sono</span><span>Ingeridas</span><span>Queimadas</span></div>' +
      '<div class="cr"><div class="mrd"><b>Média</b></div><div class="crv">' + (nS ? hmS(sS / nS) : '—') + '</div><div class="crv">' + (nF ? nf0.format(sF / nF) : '—') + '</div><div class="crv">' + (nE ? nf0.format(sE / nE) : '—') + '</div></div>' +
      (nF && nE ? '<div class="dr msal"><span>Saldo médio por dia (ingerida − queimada)</span><b class="' + (sF / nF - sE / nE > 0 ? 'red' : '') + '">' + nf0.format(sF / nF - sE / nE) + ' kcal</b></div>' : '') + '</section>';
  }
  ACT.sgo = function (b) { U.sv = { m: 'D', d: b.dataset.d }; nav({ tab: 'outros', page: null, rid: null, alvo: null }, true); };
  ACT.gocons = function () { U.ov = null; nav({ page: 'consol', rid: null, alvo: null, cat: null }, NAV.page !== 'consol'); };

  /* ---------- Registro › exercícios: upload e sugestões ---------- */
  function exExtras(p, d) {
    const ctx = planCtx(p), bu = burnedDay(p, d, true), needK = Math.max(0, ctx.burnPlan - (bu ? bu.total : 0));
    let h = '<section class="card exup"><div class="btnrow"><label class="btn">' + ic('up', 'sm') + ' Subir arquivo(s) do relógio (CSV)<input type="file" accept=".csv,text/csv,text/plain" multiple data-i="exfile" hidden></label></div>' +
      '<p class="hint">Pode subir vários arquivos (esteira de manhã, musculação à noite). Cada linha vira um exercício no dia da coluna <b>data</b>. Calorias: fórmula da frequência cardíaca com o peso, a idade e o sexo da bioimpedância daquela semana.</p></section>';
    if (isLoss(p) || ctx.exT > 0) { const s = exSuggest(p, d, d === T0() ? needK : ctx.exT);
      h += '<section class="cobox ' + s.c + '"><h3>' + ic('run', 'sm') + ' Sugestões de exercício</h3><ul>' + s.tips.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' + (ctx.burnPlan ? '<p class="hint">Gasto planejado para o dia: ' + nf0.format(ctx.burnPlan) + ' kcal.</p>' : '') + '</section>'; }
    return h;
  }

  /* ---------- instalação ---------- */
  PAGES.consol = 'Consolidado';
  const _ph = pageHTML;
  pageHTML = function (pg) {
    if (pg === 'consol') return pageConsol();
    let h = _ph.apply(this, arguments);
    if (pg === 'exdia') { const p = selP(); if (p) { const i = h.indexOf('<section class="dmeal">'); const x = exExtras(p, U.exd || T0()); h = i >= 0 ? h.slice(0, i) + x + h.slice(i) : h + x; }
      h = h.replace(/<b>([^<]*) \(relógio\)<\/b>/g, '<b>$1 <small class="watch">relógio</small></b>'); }
    return h;
  };
  const _ov = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 'sonocfg') return cfgSheet(); return _ov.apply(this, arguments); };
  window.V42 = {
    late() {
      TTL.outros = 'Sono'; TABS[4] = ['outros', 'moon', 'Sono'];
      screenOutros = screenSono;
      const _bs = buildShell;
      buildShell = function () {
        _bs.apply(this, arguments);
        const hb = $('#top .hbtns'); if (!hb) return;
        const pes = $('.hpes', hb), met = $('[data-a="gometas"]', hb), reg = $('[data-a="alvo"]', hb);
        hb.insertAdjacentHTML('beforeend', '<button type="button" class="hcons" data-a="gocons" aria-label="Consolidado: sono, ingeridas e queimadas do mês" title="Consolidado">' + ic('cons') + '</button>');
        const con = $('[data-a="gocons"]', hb);
        [pes, met, reg, con].forEach(x => { if (x) hb.appendChild(x); });
      };
    }
  };
  const st = document.createElement('style');
  st.textContent = [
    '.hcons{width:40px;height:40px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);display:grid;place-items:center;cursor:pointer}.hcons svg{width:20px;height:20px}',
    '.sch{width:100%;height:auto;display:block;margin:6px 0}.sgl{stroke:var(--line);stroke-dasharray:2 3}.sgo{stroke:#8b6cf0;stroke-dasharray:5 4;stroke-width:1.4}.stx{font-size:9px;fill:var(--muted)}.sdot{fill:var(--surface);stroke:#8b6cf0;stroke-width:2}',
    '.sleg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.78rem;color:var(--muted);margin:4px 0}.sleg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}',
    '.sk .skh{display:flex;justify-content:space-between;align-items:center;gap:10px}.sk h3{margin:0}.sring{--v:0;width:76px;height:76px;border-radius:50%;background:conic-gradient(#5b8def calc(var(--v)*1%),var(--line) 0);display:grid;place-items:center;flex:none}.sring b{width:60px;height:60px;border-radius:50%;background:var(--surface);display:grid;place-items:center;font-size:1.5rem}',
    '.sgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 10px;margin-top:10px;padding:12px;border-radius:12px;background:var(--soft,#f1f3f2)}.sci{display:flex;flex-direction:column;gap:2px;min-width:0}.sci b{font-size:1.05rem}.sci small{color:var(--muted);font-size:.74rem}',
    '.stag{font-style:normal;font-size:.7rem;font-weight:700;padding:1px 6px;border-radius:6px;align-self:flex-start}.stag.g{background:var(--good-bg);color:var(--good)}.stag.y{background:var(--warn-bg);color:var(--warn)}.stag.r{background:var(--crit-bg);color:var(--crit)}',
    '.stl{position:relative;height:46px;margin:8px 0 4px;background:var(--soft,#f1f3f2);border-radius:8px}.stls{position:absolute;top:6px;bottom:6px;display:flex;border-radius:5px;overflow:hidden}.stls i{display:block;height:100%}.stlx{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:.8rem;color:var(--muted)}',
    '.sref{margin:10px 0}.srh{display:flex;align-items:center;gap:6px}.srh span{margin-left:auto;font-weight:700}.srb{position:relative;height:10px;border-radius:6px;background:var(--soft,#eef0ef);margin:5px 0 2px;overflow:hidden}.srb .srr{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,rgba(0,0,0,.08) 0 3px,transparent 3px 6px)}.srb .srv{position:absolute;left:0;top:0;bottom:0;border-radius:6px}.sref small{color:var(--muted);font-size:.74rem}',
    '.s2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.s2>div{display:flex;flex-direction:column}.s2 b{font-size:1.25rem}.s2 small{color:var(--muted)}.s2 b.g{color:var(--good)}.s2 b.y{color:var(--warn)}.s2 b.r{color:var(--crit)}.sgap{margin-top:14px}',
    '.sbig{font-size:.95rem}.sbig b{font-size:2rem;margin:0 4px}.sbig span.g{color:var(--good)}.sbig span.y{color:var(--warn)}.sbig span.r{color:var(--crit)}.shlt{background:color-mix(in srgb,#8b6cf0 16%,var(--surface));color:var(--ink);border-radius:8px;padding:4px 10px;font-size:.84rem;margin:6px 0}',
    '.sbtm{margin-top:14px}',
    '.cr{display:grid;grid-template-columns:44px 1fr 1fr 1fr;gap:6px;align-items:stretch;margin:6px 0}.cr.ch{font-size:.8rem;color:var(--muted);font-weight:700;margin-top:12px}.cr.ch span{display:flex;gap:4px;align-items:center}.cr .mrd{display:flex;flex-direction:column;justify-content:center}.cr .mrd b{font-size:1.25rem;line-height:1}.cr .mrd span{font-size:.75rem;color:var(--muted)}.cr.sun .mrd b{color:#c53030}',
    '.crc{display:flex;align-items:center;gap:6px;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;min-height:58px;text-align:right}.crc>svg{flex:none;opacity:.6}.crv{display:flex;flex-direction:column;align-items:flex-end;margin-left:auto;line-height:1.15}.crv b{font-size:1.05rem}.crv small{font-size:.72rem;color:var(--muted)}.crp{margin:auto;opacity:.6}',
    '.cr.tod .crc{border-color:var(--acc,#2c7a6b);border-width:2px}.crv .g,.crv b.g{color:var(--good)}.crv .y,.crv b.y{color:var(--warn)}.crv .r,.crv b.r{color:var(--crit)}.car{font-weight:700}.car.dn{color:var(--good)}.car.up{color:var(--crit)}',
    '.cub{display:grid;grid-template-columns:repeat(6,3px);gap:1px;flex:none}.cub i{width:3px;height:3px;background:currentColor;opacity:.18}.cub i.on{opacity:1}.cub.g{color:var(--good)}.cub.y{color:var(--warn)}.cub.r{color:var(--crit)}',
    '.cobox{border-radius:12px;padding:10px 12px;margin:8px 0 10px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}.cobox.g{border-left:5px solid var(--good)}.cobox.y{border-left:5px solid var(--warn)}.cobox.r{border-left:5px solid var(--crit)}.cobox h3{margin:0 0 6px}.cobox ul{margin:4px 0 8px 18px;padding:0}.cobox li{margin:3px 0}.cobox.g li{color:var(--good)}.cobox.y li{color:var(--warn)}.cobox.r li{color:var(--crit)}.cotit{grid-column:1/-1;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:7px 12px;font-weight:700;display:flex;justify-content:space-between;gap:8px}.cotit small{font-weight:400;color:var(--muted)}.cr.co3{align-items:stretch}.cobx{border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:8px;font-size:.82rem;line-height:1.35;min-width:0}.cobx b{display:flex;align-items:center;gap:4px;font-size:.8rem;margin-bottom:4px;color:var(--ink)}.cobx ul{margin:0;padding:0 0 0 14px}.cobx li{margin:2px 0}.cobx.g li{color:var(--good)}.cobx.y li{color:var(--warn)}.cobx.r li{color:var(--crit)}.cobx .lv{margin-left:auto;font-size:.68rem;padding:0 6px;border-radius:6px}.cobx.g .lv{background:var(--good-bg);color:var(--good)}.cobx.y .lv{background:var(--warn-bg);color:var(--warn)}.cobx.r .lv{background:var(--crit-bg);color:var(--crit)}.cohint{grid-column:1/-1;margin:0}',
    '.cosec b{display:flex;align-items:center;gap:6px}.cod{width:10px;height:10px;border-radius:50%;display:inline-block}.cod.g{background:var(--good)}.cod.y{background:var(--warn)}.cod.r{background:var(--crit)}',
    'small.watch{font-size:.68rem;font-weight:600;background:var(--soft,#eef0ef);padding:1px 6px;border-radius:6px;margin-left:4px}',
    '@media(max-width:420px){.cr{grid-template-columns:30px 1fr 1fr 1fr;gap:4px}.cobx{padding:6px 5px;font-size:.74rem}.cobx ul{padding-left:11px}.cobx .lv{display:none}.crc{padding:6px 5px;gap:3px}.crc>svg{display:none}.crv b{font-size:.95rem}.sgrid{grid-template-columns:repeat(2,1fr)}}'
  ].join('\n');
  document.head.appendChild(st);
})();
