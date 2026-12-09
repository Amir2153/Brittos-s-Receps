/* RECEITA: tortalimao — família Torta de limão (5 variações) · v01 · motor v06 · 2026-12-07 */
(function () {
  const cap = f => { const n = RECIPES.length; f(); return RECIPES.splice(n)[0]; };

  /* Torta de limão: base de 15 porções, forma de 27 cm de fundo removível. Cinco variações. */
  const tortaOf = kind => {
    const suspiro = kind === 'classica' || kind === 'leve', chant = kind === 'chantilly', mousse = kind === 'mousse', key = kind === 'keylime', leve = kind === 'leve';
    return dishOf({
      id: kind, per: 15,
      meta: { cat: 'Sobremesas', tipo: 'Tortas', ativo: 40, pas: 120, main: ['Limão', 'Leite condensado'], eq: 'Forma de 27 cm, liquidificador, batedeira ou fouet' },
      title: 'Torta de limão', lede: ({ classica: 'Massa de biscoito, creme de limão batido no liquidificador e suspiro dourado no forno. Base: 15 porções, forma de 27 cm.', chantilly: 'A mesma massa e o mesmo creme, cobertos com chantilly fresco no lugar do suspiro.', mousse: 'Claras em neve incorporadas ao creme: fica aerada, como mousse, e firma na geladeira.', keylime: 'Estilo Key lime: recheio de gemas, leite condensado e limão, assado rapidinho até firmar.', leve: 'Iogurte drenado no lugar do creme de leite, metade do leite condensado e menos margarina.' })[kind],
      amount: { label: 'Porções', min: 5, max: 45, step: 5, def: 15, unit: 'porções', ticks: ['5', '25', '45'], presets: [{ label: '15 · forma de 27 cm', amount: 15 }, { label: '30 · duas formas', amount: 30 }] },
      options: [optMetodo('bat')],
      servings: c => c.amount, naLimit: 400, oilCheck: false,
      ing: [
        { id: 'biscoito', name: 'Biscoito maisena', q: 200, n: NUT.biscoito, moist: 4 },
        { id: 'margarina', name: 'Margarina', q: leve ? 110 : 150, n: NUT.margarina, moist: 16 },
        { id: 'condensado', name: 'Leite condensado', q: leve ? 200 : 395, n: NUT.leitecondensado },
        (leve ? { id: 'iogurte', name: 'Iogurte drenado', q: 300, n: NUT.iogurtedrenado } : key ? null : { id: 'creme', name: 'Creme de leite', q: 200, n: NUT.cremeleite }),
        key ? { id: 'gemas', name: 'Gemas', q: 72, n: NUT.gema, h: g => H.un(g, 18, 'gema', 'gemas') } : null,
        { id: 'suco', name: 'Suco de limão (nimbu)', q: leve ? 100 : key ? 130 : 120, n: NUT.limao, h: g => H.un(g, 30, 'limão', 'limões') },
        { id: 'raspas', name: 'Raspas de limão', q: 6, n: NUT.raspas, sub: 'só a parte verde', h: g => H.un(g, 3, 'limão', 'limões') },
        (suspiro || mousse) ? { id: 'claras', name: 'Claras', q: 132, n: NUT.clara, h: g => H.un(g, 33, 'clara', 'claras') } : null,
        (suspiro || mousse) ? { id: 'acucar', name: 'Açúcar', q: mousse ? 30 : 36, n: NUT.acucar, moist: 0 } : null,
        chant ? { id: 'chantilly', name: 'Creme de leite fresco (para chantilly)', q: 200, n: NUT.cremeleite } : null,
        chant ? { id: 'acucar', name: 'Açúcar', q: 20, n: NUT.acucar, moist: 0 } : null
      ].filter(Boolean),
      tiles: c => [{ k: 'Forma', v: '≈ ' + nf0.format(27 * Math.sqrt(c.amount / 15)) + ' cm', s: c.amount > 15 ? 'ou ' + Math.ceil(c.amount / 15) + ' formas de 27 cm' : 'fundo removível' }, { k: 'Por porção', v: nf0.format(c.kcalP) + ' kcal', s: nf0.format(c.portion) + ' g · ' + nf0.format(c.n.addsugar * c.portion / 100) + ' g de açúcar adicionado' }],
      verdicts: c => [{ cls: 'warn', pill: 'Sobremesa', title: 'Fora das regras do programa', desc: 'Doce de ocasião: margarina, leite condensado e açúcar. Porções menores ajudam.' }],
      steps: c => {
        const g = c.g, bat = c.o.metodo === 'bat', s = [];
        s.push({ id: 'massa', title: 'Massa de biscoito', body: '<ul><li>Triture o biscoito (' + g('biscoito') + ') e misture com a margarina (' + g('margarina') + ') até virar farofa úmida.</li><li>Forre fundo e laterais da forma, apertando com o fundo de um copo.</li></ul>' });
        s.push({ id: 'assa', title: 'Assar a massa', body: '<ul>' + FORNO([{ f: 'Pré-aquecer', T: 180, r: 'cb', min: '10 min' }, { f: 'Assar a massa', T: 180, r: 'b', min: '10 min' }], { grade: 'do meio' }) + '<li>Forno a 180 °C por <b>10 minutos</b>. Deixe esfriar.</li></ul>', timers: [{ id: 'assa', label: 'Massa no forno', secs: 600 }] });
        if (key) {
          s.push({ id: 'recheio', title: 'Recheio assado (Key lime)', body: '<ul><li>Misture com fouet as gemas (' + g('gemas') + ') e o leite condensado (' + g('condensado') + '), depois o suco (' + g('suco') + ') e as raspas.</li><li>Na massa, forno a 160 °C por <b>15 minutos</b>: borda firme, centro ainda tremendo.</li>' + FORNO([{ f: 'Pré-aquecer', T: 160, r: 'cb', min: '10 min' }, { f: 'Assar o recheio', T: 160, r: 'b', min: '15 min' }], { grade: 'do meio', nota: 'Só a de baixo: o recheio firma sem dourar nem rachar por cima.' }) + '</ul>', timers: [{ id: 'recheio', label: 'Recheio no forno', secs: 900 }] });
          s.push({ id: 'gela', title: 'Gelar', body: '<ul><li>Esfrie e leve à geladeira por pelo menos <b>3 horas</b>. Raspas por cima.</li></ul>' });
          return s;
        }
        s.push({ id: 'recheio', title: 'Recheio', body: '<ul><li>No liquidificador: leite condensado (' + g('condensado') + '), ' + (c.q.iogurte ? 'iogurte drenado (' + g('iogurte') + ')' : 'creme de leite (' + g('creme') + ')') + ' e suco (' + g('suco') + '), até ficar liso e firme.</li><li>Raspas com colher, sem bater.</li></ul>' });
        if (mousse) {
          s.push({ id: 'claras', title: 'Claras em neve', body: '<ul><li>' + (bat ? 'Batedeira, velocidade alta, <b>3 a 4 minutos</b>' : 'Fouet, tigela fria e seca, <b>8 a 10 minutos</b> (troque de mão)') + ': claras (' + g('claras') + ') até picos moles; açúcar (' + g('acucar') + ') aos poucos até firmar.</li><li>Incorpore ao recheio em 3 vezes, com espátula, de baixo para cima.</li></ul>', timers: [{ id: 'claras', label: 'Claras', secs: bat ? 210 : 540 }] });
          s.push({ id: 'gela', title: 'Gelar', body: '<ul><li>Recheie a massa e leve à geladeira por <b>4 horas</b>, até firmar.</li></ul>' });
          return s;
        }
        s.push({ id: 'gela', title: 'Gelar', body: '<ul><li>Recheie a massa e leve à geladeira por <b>30 minutos</b>.</li></ul>', timers: [{ id: 'gela', label: 'Geladeira', secs: 1800 }] });
        if (chant) {
          s.push({ id: 'chant', title: 'Chantilly', body: '<ul><li>Creme fresco (' + g('chantilly') + ') bem gelado com o açúcar (' + g('acucar') + '). ' + (bat ? 'Batedeira em velocidade média-alta, <b>2 a 3 minutos</b>' : 'Fouet, tigela gelada, <b>6 a 8 minutos</b>') + ', até marcar picos. Não passe: vira manteiga.</li><li>Espalhe sobre a torta e decore com raspas.</li></ul>', timers: [{ id: 'chant', label: 'Chantilly', secs: bat ? 150 : 420 }] });
          return s;
        }
        s.push({ id: 'suspiro', title: 'Suspiro', body: '<ul><li>' + (bat ? 'Batedeira, velocidade alta, <b>4 minutos</b>' : 'Fouet, tigela seca, <b>10 a 12 minutos</b>') + ': claras (' + g('claras') + ') em neve e açúcar (' + g('acucar') + ') aos poucos, até picos firmes e brilhantes.</li></ul>', timers: [{ id: 'suspiro', label: 'Suspiro', secs: bat ? 240 : 660 }] });
        s.push({ id: 'doura', title: 'Cobrir e dourar', body: '<ul><li>Tire o aro, mantendo o fundo. Espalhe o suspiro e leve ao forno alto só até dourar, <b>5 a 10 minutos</b>, olhando sempre.</li>' + FORNO([{ f: 'Pré-aquecer', T: 200, r: 'cb', min: '10 min' }, { f: 'Dourar o suspiro', T: 200, r: 'c', min: '5 a 10 min' }], { grade: 'do meio', nota: 'Só a de cima: doura o suspiro sem esquentar o creme.' }) + '<li>Raspas por cima. Guarde na geladeira.</li></ul>', timers: [{ id: 'doura', label: 'Dourar', secs: 300 }] });
        return s;
      },
      eatLabel: 'Torta consumida', of: 'torta', defaultEat: 100
    });
  };
  RECIPES.push(familyOf({
    id: 'tortalimao', family: 'Torta de limão',
    meta: { cat: 'Sobremesas', tipo: 'Tortas', ativo: 40, pas: 120, main: ['Limão'], eq: 'Forma de 27 cm' },
    menuDesc: 'Clássica com suspiro, com chantilly, mousse, Key lime assada e leve com iogurte.',
    lede: 'Massa de biscoito e creme de limão, em cinco versões. Escolha a variação e se vai bater na batedeira ou à mão.',
    variantsTitle: 'Variação', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: [
      { id: 'classica', label: 'Clássica com suspiro', short: 'Clássica', desc: 'Creme de limão e suspiro dourado.', r: tortaOf('classica') },
      { id: 'chantilly', label: 'Com chantilly', short: 'Chantilly', desc: 'Sem forno no topo: chantilly fresco.', r: tortaOf('chantilly') },
      { id: 'mousse', label: 'Mousse de limão', short: 'Mousse', desc: 'Claras em neve dentro do creme.', r: tortaOf('mousse') },
      { id: 'keylime', label: 'Key lime assada', short: 'Key lime', desc: 'Recheio com gemas, assado.', r: tortaOf('keylime') },
      { id: 'leve', label: 'Leve com iogurte', short: 'Leve', desc: 'Iogurte drenado e metade do leite condensado.', r: tortaOf('leve') }
    ]
  }));

})();
