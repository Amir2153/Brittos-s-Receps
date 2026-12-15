/* RECEITA: nv15pipoca — pedido do Julio (2026-12-14, app 4.9.1): Pipoca.
   Variações: salgada no óleo, salgada na manteiga, sem nada (air fryer, pipoqueira de ar ou micro-ondas no saco de papel),
   doce com açúcar e corante (a de festa) e doce com leite em pó.
   Opções comuns, para combinar: gordura (óleo, manteiga, nada), sal (sem, pitada, normal), açúcar (sem, pouco, doce),
   corante, leite em pó por cima e um extra (canela ou parmesão). Assim dá doce e salgada, salgada com leite em pó etc.
   Por porção: 25 g de milho de pipoca (≈ 3 xícaras estourada). Composição do milho: USDA (pipoca, grão), ajustada à umidade do grão.
   Leite em pó integral: USDA (dry whole milk). Corante: sem nutrição. Motor v06.2. */
(function () {
  const I = NV_I, S = NV_S;
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('milhopipoca', { kcal: 364, carb: 73, sugar: 0.6, prot: 12, fat: 4.2, sat: 0.6, mono: 1.1, poly: 2, fiber: 13, na: 7, ca: 7, fe: 3, mg: 135, p: 335, k: 310, zn: 2.9, b3: 2.1 });
  nx('leitepointegral', { kcal: 496, carb: 38.4, sugar: 38.4, prot: 26.3, fat: 26.7, sat: 16.7, mono: 7.9, poly: 0.7, chol: 97, na: 371, ca: 912, fe: 0.47, mg: 85, p: 776, k: 1330, zn: 3.3, b2: 1.21 });

  const GORD = { id: 'gord', label: 'Gordura', choices: [{ id: 'oleo', label: 'Óleo' }, { id: 'manteiga', label: 'Manteiga (com um fio de óleo para estourar)' }, { id: 'nada', label: 'Sem nada (ar quente ou micro-ondas)' }], def: 'oleo' };
  const SAL = { id: 'sal', label: 'Sal', choices: [{ id: 'sem', label: 'Sem sal' }, { id: 'pouco', label: 'Uma pitada' }, { id: 'normal', label: 'Salgada' }], def: 'normal' };
  const ACU = { id: 'acu', label: 'Açúcar', choices: [{ id: 'sem', label: 'Sem açúcar' }, { id: 'pouco', label: 'Pouco (doce e salgada)' }, { id: 'doce', label: 'Doce' }], def: 'sem' };
  const COR = { id: 'cor', label: 'Corante', choices: [{ id: 'nao', label: 'Sem corante' }, { id: 'sim', label: 'Com corante (rosa ou vermelho)' }], def: 'nao' };
  const LPO = { id: 'lpo', label: 'Leite em pó', choices: [{ id: 'nao', label: 'Sem leite em pó' }, { id: 'sim', label: 'Com leite em pó por cima' }], def: 'nao' };
  const EXT = { id: 'ext', label: 'Extra', choices: [{ id: 'nada', label: 'Nada' }, { id: 'canela', label: 'Canela' }, { id: 'parmesao', label: 'Parmesão ralado' }], def: 'nada' };

  /* variação = combinação de partida; tudo pode ser trocado nas opções */
  const VARS = {
    oleo: { label: 'Salgada no óleo', short: 'No óleo', desc: 'A clássica de panela.', o: { gord: 'oleo', sal: 'normal', acu: 'sem', cor: 'nao', lpo: 'nao', ext: 'nada' } },
    manteiga: { label: 'Salgada na manteiga', short: 'Na manteiga', desc: 'Estoura com um fio de óleo e leva manteiga derretida no fim.', o: { gord: 'manteiga', sal: 'normal', acu: 'sem', cor: 'nao', lpo: 'nao', ext: 'nada' } },
    seca: { label: 'Sem nada (ar ou micro-ondas)', short: 'Sem nada', desc: 'Sem gordura: a mais leve.', o: { gord: 'nada', sal: 'pouco', acu: 'sem', cor: 'nao', lpo: 'nao', ext: 'nada' } },
    doce: { label: 'Doce com açúcar e corante', short: 'Doce', desc: 'A rosinha de festa: açúcar caramelizado na panela.', o: { gord: 'oleo', sal: 'sem', acu: 'doce', cor: 'sim', lpo: 'nao', ext: 'nada' } },
    leite: { label: 'Doce com leite em pó', short: 'Leite em pó', desc: 'Pouco açúcar na panela e leite em pó por cima.', o: { gord: 'oleo', sal: 'sem', acu: 'pouco', cor: 'nao', lpo: 'sim', ext: 'nada' } }
  };
  const oilQ = o => (o.gord === 'oleo' ? (o.acu === 'doce' ? 6 : 4.5) : o.gord === 'manteiga' ? 2 : 0);
  const salQ = o => ({ sem: 0, pouco: 0.25, normal: 0.5 })[o.sal] || 0;
  const acuQ = o => ({ sem: 0, pouco: 6, doce: 15 })[o.acu] || 0;
  const pan = o => o.gord !== 'nada' || o.acu !== 'sem';

  function mk(vid) {
    const V = VARS[vid], d = V.o;
    const opt = (x, def) => Object.assign({}, x, { def });
    return dishOf({
      id: 'pipoca' + vid, per: 1,
      meta: { cat: 'Lanche', tipo: 'Pipoca', ativo: 8, pas: 0, main: ['Milho de pipoca'], eq: 'Panela grande com tampa, air fryer ou micro-ondas' },
      title: 'Pipoca · ' + V.short,
      lede: V.desc + ' Porção: 25 g de milho (≈ 3 xícaras de pipoca estourada). Mude gordura, sal, açúcar, corante e leite em pó para combinar do seu jeito.',
      amount: { label: 'Porções', min: 1, max: 10, step: 1, def: 4, unit: 'porções', ticks: ['1', '4', '10'], presets: [{ label: '4 porções · família', amount: 4 }, { label: '2 porções', amount: 2 }] },
      servings: c => c.amount, totalName: 'Pipoca pronta',
      options: [opt(GORD, d.gord), opt(SAL, d.sal), opt(ACU, d.acu), opt(COR, d.cor), opt(LPO, d.lpo), opt(EXT, d.ext)],
      ing: [
        I('milho', 'Milho de pipoca', 25, 'milhopipoca', { loss: 0.06, sub: 'grão cru', h: g => H.un(g, 25, 'porção de 25 g (≈ 2 colheres de sopa cheias)', 'porções de 25 g') }),
        NV_OLEO(oilQ, { when: o => o.gord !== 'nada', sub: c => c.o.gord === 'manteiga' ? 'um fio, só para estourar' : 'para estourar' }),
        I('manteiga', 'Manteiga', 7, 'manteiga', { when: o => o.gord === 'manteiga', sub: 'derretida, por cima no fim' }),
        I('acucar', 'Açúcar', acuQ, 'acucar', { when: o => o.acu !== 'sem' }),
        I('corante', 'Corante alimentício (rosa ou vermelho)', 0.05, {}, { when: o => o.cor === 'sim', noMass: true, noNutri: true, sub: '2 a 3 gotas no açúcar', h: () => '2 a 3 gotas' }),
        NV_SAL(salQ, { when: o => o.sal !== 'sem' }),
        I('leitepo', 'Leite em pó integral', 8, 'leitepointegral', { when: o => o.lpo === 'sim', sub: 'por cima, com a pipoca ainda morna', h: g => H.un(g, 8, 'colher de sopa', 'colheres de sopa') }),
        I('canela', 'Canela em pó', 0.3, 'canela', { when: o => o.ext === 'canela' }),
        I('parmesao', 'Parmesão ralado', 4, 'parmesao', { when: o => o.ext === 'parmesao' })
      ],
      tiles: c => [{ k: 'Por porção', v: nf0.format(c.n.kcal * c.cooked / 100 / c.amount) + ' kcal', s: nf1.format(c.n.fiber * c.cooked / 100 / c.amount) + ' g de fibra' }],
      steps: c => {
        const o = c.o, ar = !pan(o), acu = o.acu !== 'sem';
        const s = [];
        if (ar) s.push(S('estourar', 'Estourar sem gordura', [
          'Air fryer ou pipoqueira de ar: siga o aparelho (air fryer a 200 °C, cesto forrado com papel-manteiga furado, 8 a 10 minutos, chacoalhando).',
          'Micro-ondas: milho (' + c.g('milho') + ', no máximo 2 porções por vez) num saco de papel pardo dobrado duas vezes na boca. Potência alta, 2 a 3 minutos: pare quando passar 2 segundos entre um estouro e outro.'
        ], 150, 'Micro-ondas'));
        else {
          s.push(S('panela', 'Panela', ['Panela grande e funda, com tampa. Fogo médio-alto. Ponha o óleo (' + c.g('oleo') + ') e 3 grãos de teste; tampe.' + (acu ? ' Junte o açúcar (' + c.g('acucar') + ')' + (o.cor === 'sim' ? ' e o corante (2 a 3 gotas)' : '') + ' com o resto do milho, no passo seguinte.' : '')]));
          s.push(S('estourar', 'Estourar', [
            'Quando os 3 grãos estourarem, junte o resto do milho (' + c.g('milho') + ')' + (acu ? ', o açúcar' + (o.cor === 'sim' ? ' e o corante' : '') + ', e mexa uma vez para cobrir' : '') + '. Tampe com uma fresta para sair o vapor (pipoca mais sequinha).',
            acu ? 'Chacoalhe a panela sem parar: o açúcar queima rápido. Quando o estouro diminuir, desligue e despeje logo numa assadeira, separando com uma colher.' : 'Chacoalhe de vez em quando. Desligue quando passar 2 segundos entre um estouro e outro.'
          ], 180, 'Estourar'));
        }
        const fin = [];
        if (o.gord === 'manteiga') fin.push('Derreta a manteiga (' + c.g('manteiga') + ') e regue por cima, mexendo. Manteiga direto na panela quente queima e amarga.');
        if (o.sal !== 'sem') fin.push('Sal (' + c.g('sal') + ') por cima' + (ar ? ': borrife um pouco de água antes para grudar' : '') + '. Sal bem fino gruda melhor.');
        if (o.lpo === 'sim') fin.push('Polvilhe o leite em pó (' + c.g('leitepo') + ') com a pipoca ainda morna e chacoalhe numa tigela com tampa.');
        if (o.ext === 'canela') fin.push('Canela (' + c.g('canela') + ') por cima.');
        if (o.ext === 'parmesao') fin.push('Parmesão (' + c.g('parmesao') + ') por cima, ainda quente.');
        if (fin.length) s.push(S('temperar', 'Temperar', fin));
        s.push(S('servir', 'Servir e guardar', ['Tire os grãos que não estouraram (piruá). Sirva logo.' + (acu ? ' Doce: espere esfriar para ficar crocante.' : ''), 'Guarda até 3 dias em pote bem fechado' + (acu ? '' : '; murchou, 3 minutos no forno a 150 °C') + '.']));
        return s;
      },
      eatLabel: 'Pipoca consumida', of: 'pipoca pronta', defaultEat: 30,
      chips: c => [{ label: '1 tigela · 30 g', g: 30 }, { label: '½ tigela · 15 g', g: 15 }],
      notes: [
        'Pipoca é grão integral: 25 g de milho dão ≈ 3 g de fibra e ≈ 90 kcal sem nada. O que muda a conta é a gordura e o açúcar.',
        'Óleo: ≈ 5 ml por porção na salgada (1 colher de sopa para 3 porções). A doce leva um pouco mais para o açúcar não grudar.',
        'Açúcar: a doce tem ≈ 15 g de açúcar por porção (açúcar de adição). Para criança, metade (opção Pouco) já fica doce.',
        'Combinações: doce e salgada = açúcar Pouco + sal Pitada; salgada com leite em pó = sal Salgada + leite em pó; leve = Sem nada + pitada de sal + canela.',
        'Criança menor de 4 anos não deve comer pipoca: risco de engasgo.'
      ],
      verse: 'Ec 9.7: vai, come com alegria o teu pão. A pipoca da noite em família é presente de Deus para ser recebido com gratidão (1Tm 4.4).'
    });
  }
  const RV = {}; Object.keys(VARS).forEach(k => { RV[k] = mk(k); });

  if (window.CATS_DEF) CATS_DEF.pipoca = ['Lanche'];
  if (typeof MX === 'object') MX.pipoca = { main: 'milho', lev: { milho: [0.5, 2], oleo: [0, 1.5], acucar: [0, 1.5], leitepo: [0, 2] } };
  splitFamily({ id: 'pipoca', family: 'Pipoca', meta: { cat: 'Lanche', tipo: 'Pipoca', ativo: 8, pas: 0, main: ['Milho de pipoca'], eq: 'Panela com tampa, air fryer ou micro-ondas' },
    menuDesc: 'Salgada no óleo, na manteiga ou sem nada; doce com açúcar e corante; doce com leite em pó. Combine sal, açúcar e leite em pó.',
    lede: 'Pipoca de panela, de ar ou de micro-ondas. Escolha a gordura, o sal, o açúcar, o corante e o leite em pó: quantidades, passos e nutrição mudam juntos.',
    variantsTitle: 'Pipoca', variantsLede: 'O dia salvo no calendário leva o nome da variação.',
    variants: Object.keys(VARS).map(k => ({ id: 'pipoca' + k, label: VARS[k].label, short: VARS[k].short, desc: VARS[k].desc, r: RV[k] }))
  }, [{ id: 'pipoca', family: 'Pipoca', v: Object.keys(VARS).map(k => 'pipoca' + k), base: ['Milho de pipoca'], meta: { cat: 'Lanche', tipo: 'Pipoca', ativo: 8, pas: 0, main: ['Milho de pipoca'], eq: 'Panela com tampa', plan: { r: 'nnna', p: 'C' } } }]);
})();
