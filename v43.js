/* App 4.3: correções da revisão do Julio (backup com tabela, ordem dos nomes, topo compacto no celular) */
(function () {
  /* ---------- ordem dos nomes em todo o app ---------- */
  const ORD = ['julio', 'raquel', 'lucas', 'aurora', 'ana luisa'];
  const rank = p => { const n = norm(p.name || ''), i = ORD.findIndex(x => n === x || n.indexOf(x) === 0); return i < 0 ? 99 : i; };
  function orderPeople() {
    const a = D.people; if (!Array.isArray(a) || a.length < 2) return;
    const s = a.map((p, i) => ({ p, i })).sort((x, y) => rank(x.p) - rank(y.p) || x.i - y.i).map(x => x.p);
    if (s.some((p, i) => p !== a[i])) { a.length = 0; s.forEach(p => a.push(p)); }
  }
  window.orderPeople = orderPeople;

  /* ---------- backup: guarda as últimas cópias no aparelho e mostra a tabela para baixar ---------- */
  const BK = 'rcpbk.files'; /* fora de "receitas." de propósito: não vai para o Espelho */
  const bkList = () => { try { return JSON.parse(localStorage.getItem(BK) || '[]'); } catch (e) { return []; } };
  const bkSize = n => (n >= 1048576 ? nf1.format(n / 1048576) + ' MB' : nf0.format(Math.max(1, n / 1024)) + ' KB');
  function bkStore(at, payload) {
    let l = bkList().filter(x => x.at !== at); l.unshift({ at, size: payload.length, data: payload });
    while (l.length) { try { localStorage.setItem(BK, JSON.stringify(l.slice(0, 3))); return true; } catch (e) { l = l.slice(0, Math.max(0, Math.min(3, l.length) - 1)); if (!l.length) break; } }
    try { localStorage.setItem(BK, JSON.stringify([{ at, size: payload.length, data: null }])); } catch (e) {}
    return false;
  }
  function bkName(at) { const d = new Date(at); return 'receitas-backup-' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '-' + pad(d.getHours()) + 'h' + pad(d.getMinutes()) + '.json'; }
  function bkDownload(x) {
    const file = new File([x.data], bkName(x.at), { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  doBackup = function () {
    const at = new Date().toISOString(), payload = JSON.stringify({ app: 'receitas', versao: VERSION, exportado: at, dados: D });
    D.bk = todayIso(); save();
    const ok = bkStore(at, payload);
    bkDownload({ at, data: payload });
    rerender();
    toast(ok ? 'Backup feito. Ele está na tabela abaixo e foi baixado para Downloads.' : 'Backup baixado para Downloads (grande demais para guardar uma cópia no app).');
  };
  ACT.bkget = function (b) { const x = bkList().find(y => y.at === b.dataset.v); if (x && x.data) bkDownload(x); else toast('Esta cópia não está mais no aparelho.'); };
  ACT.bkshare = function (b) {
    const x = bkList().find(y => y.at === b.dataset.v); if (!x || !x.data) return;
    const file = new File([x.data], bkName(x.at), { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'Backup Receitas' }).catch(() => {}); else bkDownload(x);
  };
  ACT.bkdel = function (b) { localStorage.setItem(BK, JSON.stringify(bkList().filter(y => y.at !== b.dataset.v))); rerender(); };
  const _pb = pageBackup;
  pageBackup = function () {
    const l = bkList();
    return _pb.apply(this, arguments) + '<section class="card"><h3>' + ic('save', 'sm') + ' Backups feitos neste aparelho</h3>' +
      (l.length ? '<div class="table-wrap"><table class="rtab"><thead><tr><th>Data</th><th class="q">Tamanho</th><th></th></tr></thead><tbody>' +
        l.map(x => { const d = new Date(x.at); return '<tr><td>' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + String(d.getFullYear()).slice(2) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</td><td class="q">' + bkSize(x.size) + '</td><td class="bkb">' +
          (x.data ? '<button type="button" class="btn sm pri" data-a="bkget" data-v="' + x.at + '">' + ic('down', 'sm') + ' Baixar</button><button type="button" class="btn sm" data-a="bkshare" data-v="' + x.at + '">Compartilhar</button>' : '<small class="hint">só baixado</small>') +
          '<button type="button" class="iconb sm" data-a="bkdel" data-v="' + x.at + '" aria-label="Apagar esta cópia">' + ic('trash', 'sm') + '</button></td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="hint">O app guarda as 3 últimas cópias. Baixar salva o arquivo .json em Downloads; Compartilhar abre o menu do Android (Google Drive, WhatsApp…).</p>'
        : '<p class="empty">Nenhum backup feito neste aparelho ainda.</p>') + '</section>';
  };

  window.V43 = {
    late() {
      orderPeople();
      const _r = render; render = function () { orderPeople(); return _r.apply(this, arguments); };
    }
  };
  const st = document.createElement('style');
  st.textContent = [
    '.bkb{display:flex;gap:6px;align-items:center;justify-content:flex-end;flex-wrap:wrap}',
    '#top{gap:8px}#ttl{min-width:0;flex:1 1 auto;overflow:hidden}#ttl .rk{gap:2px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}#ttl .rk::-webkit-scrollbar{display:none}#ttl .rk button{white-space:nowrap;flex:none}',
    '@media(max-width:560px){#ttl .rk button{font-size:.72rem;padding:3px 4px}#ttl .rk .ra{margin-left:0}#top .hbtns{gap:4px}#top .hpes{padding:0 6px;font-size:.78rem}#top .hpes svg{display:none}#top .hbtns>button:not(.hpes){width:34px!important;height:34px!important;min-width:34px!important;padding:0!important}#top .hbtns>button:not(.hpes) svg{width:18px;height:18px}#top{padding-left:10px;padding-right:10px}}',
    '.sfbar .chips,.ppf{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}.sfbar .chip,.ppf .chip{flex:none;white-space:nowrap}',
    '@media(max-width:560px){.sfbar .chip,.ppf .chip{padding:5px 9px;font-size:.82rem}.sfdot{width:8px;height:8px;margin-right:3px}}'
  ].join('\n');
  document.head.appendChild(st);
})();
