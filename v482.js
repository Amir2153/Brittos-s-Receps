/* App 4.8.2: ordem da lista de compras (pedido do Julio, 13/12/2026).
   - Três ordens, nas duas listas (aberta e compra fechada): Por corredor (categorias na ordem aproximada do mercado),
     A–Z e Mais importante (proteínas e base primeiro; temperos, molhos e extras por último). Escolha em D.shop.sort.
   - window.SHCAT.cat(nome) → índice da categoria; SHCAT.tier(nome) → 0..3; SHGRP(lista, nomeFn, receitasFn, linhaFn) → html com títulos. */
(function () {
  const CATS = ['Frutas', 'Verduras, legumes e ervas', 'Padaria', 'Carnes e aves', 'Peixes e frutos do mar', 'Ovos', 'Laticínios, frios e tofu', 'Congelados',
    'Arroz, grãos e massas', 'Farinhas e confeitaria', 'Óleos e vinagres', 'Molhos e condimentos', 'Temperos e especiarias', 'Enlatados e conservas', 'Castanhas e sementes', 'Bebidas', 'Outros'];
  /* a primeira regra que bate vale: as mais específicas vêm antes */
  const RULES = [
    [/leite de coco|creme de coco|lata|enlatad|conserva|em calda|pelado|azeitona|palmito|picles|alcaparra|grao[- ]de[- ]bico cozido|milho verde em/, 13],
    [/congelad|frozen|ervilha congel|polpa de fruta/, 7],
    [/molho|shoyu|soja light|soy|ketchup|mostarda|maionese|extrato de tomate|passata|vinagrete pronto|tahine|tahini|pasta de|missô|miso|oyster|ostra|hoisin|sriracha|gochujang|tamarindo|kecap|sambal|caldo|tabasco|mel\b|melado|geleia|pasta de amendoim/, 11],
    [/oleo|azeite|vinagre|ghee|banha/, 10],
    [/farinha|fuba|polvilho|amido|maisena|fermento|bicarbonato|acucar|adocante|stevia|eritritol|cacau|chocolate|baunilha|gelatina|coco ralado|leite em po|aveia em flocos finos/, 9],
    [/\bsal\b|pimenta do reino|pimenta-do-reino|pimenta calabresa|calabresa seca|cominho|curry|paprica|pimentao doce em po|garam|masala|curcuma|acafrao|canela|cravo|noz[- ]moscada|oregano|louro|tomilho seco|alecrim seco|ervas finas|chimichurri|coentro em po|coentro em grao|semente de mostarda|feno-grego|hing|assafetida|cardamomo|anis|erva-doce|gengibre em po|alho em po|cebola em po|glutamato|ajinomoto|tempero|pimenta em po|chili em po|chilli em po|zaatar|sumac|sumagre/, 12],
    [/amendoim|castanha|nozes|noz\b|amendoa|avela|pistache|gergelim|chia|linhaca|semente|girassol|abobora seca|uva passa|passas|tamara|damasco seco/, 14],
    [/cafe|cha\b|cha preto|cha verde|suco|refrigerante|agua de coco|kombucha/, 15],
    [/pao|tortilha|wrap|pita|naan|chapati|roti|torrada|bisnaga|brioche/, 2],
    [/frango|galinha|peito de peru|peru\b|carne|patinho|alcatra|acem|musculo|costela|fraldinha|maminha|lombo|porco|bacon|linguica|calabresa|salsicha|moida|bife|cordeiro|carneiro|cabrito|file mignon/, 3],
    [/peixe|salmao|atum|tilapia|bacalhau|sardinha|camarao|lula|polvo|mexilhao|marisco|anchova|pescada|merluza|cavala|ikan|saba/, 4],
    [/\bovo|ovos|clara/, 5],
    [/leite|iogurte|queijo|requeijao|ricota|cottage|creme de leite|nata|manteiga|mucarela|mussarela|parmesao|paneer|tofu|presunto|peito de peru fatiado|kefir|coalhada|cream cheese|labneh/, 6],
    [/arroz|macarrao|espaguete|penne|lasanha|massa\b|noodle|lamen|ramen|yakisoba|bifum|quinoa|cuscuz|cuscus|aveia|granola|feijao|lentilha|grao[- ]de[- ]bico|ervilha seca|dal\b|moong|chana|urad|toor|masoor|trigo|bulgur|cevada|milho de pipoca|pipoca|sagu|tapioca/, 8],
    [/banana|maca\b|maca |laranja|limao|lima\b|mamao|manga|abacaxi|melancia|melao|uva|morango|kiwi|pera\b|pessego|ameixa|goiaba|maracuja|abacate|coco\b|coco verde|frutas|fruta|mirtilo|framboesa|amora|romã|roma\b|tangerina|mexerica|carambola|pitaya|lichia|rambutan|jambo|durian|cereja/, 0],
    [/alface|rucula|agriao|espinafre|couve|repolho|acelga|brocolis|couve-flor|couve flor|cenoura|beterraba|batata|mandioca|aipim|inhame|cara\b|abobora|abobrinha|berinjela|pepino|tomate|cebola|alho|gengibre|pimentao|pimenta|chuchu|quiabo|vagem|ervilha|milho|cogumelo|shimeji|shiitake|champignon|salsa|salsinha|cebolinha|coentro|cheiro-verde|cheiro verde|hortela|manjericao|alecrim|tomilho|aipo|salsao|alho-poro|alho poro|rabanete|nabo|broto|moyashi|bok choy|pak choi|kangkung|okra|jilo|maxixe|folha|limao kaffir|capim-limao|capim limao|lemongrass|curry leaves|folha de curry|cenoura/, 1]
  ];
  const memo = {};
  function cat(name) {
    const n = norm(name); if (n in memo) return memo[n];
    let c = CATS.length - 1; for (const [re, i] of RULES) if (re.test(n)) { c = i; break; }
    return (memo[n] = c);
  }
  /* importância: 0 proteínas, 1 base das refeições, 2 verduras/frutas/laticínios/óleo, 3 temperos, molhos e extras */
  const TIERS = ['Essenciais: proteínas', 'Base das refeições', 'Verduras, frutas e laticínios', 'Temperos, molhos e extras'];
  function tier(name) {
    const n = norm(name), c = cat(name);
    if (c === 3 || c === 4 || c === 5 || /tofu|paneer|feijao|lentilha|grao[- ]de[- ]bico|dal\b|chana|moong/.test(n)) return 0;
    if (c === 8 || c === 2 || /^leite\b|iogurte|farinha|batata|mandioca|aveia/.test(n)) return 1;
    if (c === 0 || c === 1 || c === 6 || c === 10 || c === 7) return 2;
    return 3;
  }
  const MODES = [['cat', 'Por corredor'], ['alfa', 'A–Z'], ['imp', 'Mais importante']];
  const mode = () => { const m = D.shop && D.shop.sort; return m === 'alfa' || m === 'imp' ? m : 'cat'; };
  const cmpN = (a, b) => a.localeCompare(b, 'pt-BR');
  /* ordena e põe títulos de grupo; nf(x) = nome, ff(x) = receitas que usam (para desempatar em Mais importante) */
  function SHGRP(list, nf, ff, rowFn, noHead) {
    const m = mode(), L = list.map(x => ({ x, n: String(nf(x) || ''), r: ff ? (ff(x) || []).length : 0 }));
    L.forEach(o => { o.c = cat(o.n); o.t = tier(o.n); });
    if (m === 'alfa') L.sort((a, b) => cmpN(a.n, b.n));
    else if (m === 'imp') L.sort((a, b) => a.t - b.t || b.r - a.r || a.c - b.c || cmpN(a.n, b.n));
    else L.sort((a, b) => a.c - b.c || cmpN(a.n, b.n));
    let last = null;
    return L.map(o => { let h = ''; const g = m === 'cat' ? CATS[o.c] : m === 'imp' ? TIERS[o.t] : null;
      if (g && !noHead && g !== last) { h = '<div class="shcat">' + esc(g) + '</div>'; last = g; } return h + rowFn(o.x); }).join('');
  }
  function sortSeg() {
    const m = mode();
    return '<div class="prow shsort"><span>Ordem</span><div class="seg mini">' + MODES.map(([v, l]) => '<button type="button" data-a="shsort" data-v="' + v + '" aria-pressed="' + (m === v) + '">' + l + '</button>').join('') + '</div></div>';
  }
  ACT.shsort = function (b) { D.shop.sort = b.dataset.v; save(); rerender(); };
  window.SHCAT = { cat, tier, CATS, TIERS, mode, sortSeg };
  window.SHGRP = SHGRP;

  /* a barra fixa da compra fechada fica logo abaixo do topo do app */
  const _r = render;
  render = function () { const x = _r.apply(this, arguments); try { const t = document.getElementById('top'); if (t) document.documentElement.style.setProperty('--toph', t.offsetHeight + 'px'); } catch (e) {} return x; };
  const css = document.createElement('style');
  css.textContent = '.shcat{font-size:.75rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--muted);margin:12px 0 2px;padding-bottom:3px;border-bottom:1px solid var(--line)}.shcat:first-child{margin-top:2px}.shsort{margin:0 0 10px}';
  document.head.appendChild(css);
})();
