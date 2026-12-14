/* RECEITA: nv14empanado — pedido do Julio (2026-12-13, app 4.8.5): Frango frito empanado.
   Variações = parte do frango: peito em bifes, sassami (filezinho), sobrecoxa sem osso, coxa (drumstick) e asa.
   Opções comuns: empanamento (trigo; farinha de rosca; panko; duas etapas trigo + rosca; duas etapas trigo + panko),
   ovo (sem ovo = leite; inteiro; só clara; só gema), cozimento (air fryer, forno, frigideira rasa, imersão) e Quando (PL46).
   Quantidades por porção de 150 g de carne crua sem osso. Empanado: só o que gruda entra na conta (o resto do prato é descartado).
   Óleo absorvido (estimativa): air fryer 2 g, forno 3 g, rasa 8 g, imersão 12 g por porção. Sal 0,8 g por porção.
   Composição: USDA (coxa sem pele, asa com pele), panko/farinha de rosca pelo NUT.panko. Motor v06.2. noEgg46: o ovo é opção própria. */
(function () {
  const I = NV_I, S = NV_S, P = window.PL46;
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('coxa', { kcal: 121, prot: 19.7, fat: 4.1, sat: 1.04, mono: 1.24, poly: 0.93, chol: 94, na: 95, ca: 8, fe: 0.81, mg: 23, p: 186, k: 242, zn: 1.8 });
  nx('coxinhaasa', { kcal: 116, prot: 19.4, fat: 3.7, sat: 0.95, mono: 1.15, poly: 0.86, chol: 92, na: 106, ca: 11, fe: 0.8, mg: 23, p: 180, k: 244, zn: 2.5, b3: 5.3, b6: 0.4 });
  nx('asafrango', { kcal: 191, prot: 17.5, fat: 12.8, sat: 3.6, mono: 5.0, poly: 2.8, chol: 111, na: 73, ca: 11, fe: 0.9, mg: 17, p: 131, k: 156, zn: 1.2, b3: 5.1 });
  nx('rosca', { kcal: 395, carb: 72, sugar: 6.2, prot: 13.4, fat: 5.3, sat: 1.2, fiber: 4.5, na: 730, ca: 183, fe: 4.8, mg: 43, p: 165, k: 196 });

  const EMP = { id: 'emp', label: 'Empanamento', choices: [
    { id: 'trigo', label: 'Farinha de trigo comum' }, { id: 'rosca', label: 'Farinha de rosca (bread crumbs)' }, { id: 'panko', label: 'Panko' },
    { id: 'trigorosca', label: 'Duas etapas: trigo e depois rosca' }, { id: 'trigopanko', label: 'Duas etapas: trigo e depois panko' }], def: 'trigopanko' };
  const OVO = { id: 'ovo', label: 'Ovo', choices: [{ id: 'sem', label: 'Sem ovo (leite)' }, { id: 'inteiro', label: 'Ovo inteiro' }, { id: 'clara', label: 'Só clara' }, { id: 'gema', label: 'Só gema' }], def: 'inteiro' };
  const COZ = { id: 'coz', label: 'Cozimento', choices: [{ id: 'air', label: 'Air fryer' }, { id: 'forno', label: 'Forno' }, { id: 'rasa', label: 'Frigideira rasa (1 cm de óleo)' }, { id: 'imersao', label: 'Fritura de imersão' }], def: 'air' };
  const hasT = o => o.emp === 'trigo' || o.emp === 'trigorosca' || o.emp === 'trigopanko';
  const crumb = o => (o.emp === 'rosca' || o.emp === 'trigorosca' ? 'rosca' : o.emp === 'panko' || o.emp === 'trigopanko' ? 'panko' : null);
  const trigoQ = o => (o.emp === 'trigo' ? 14 : hasT(o) ? 6 : 0);
  const crumbQ = o => (crumb(o) === 'rosca' ? 14 : crumb(o) === 'panko' ? 12 : 0);
  const oilQ = o => ({ air: 2, forno: 3, rasa: 8, imersao: 12 })[o.coz] || 2;
  const CRUMBN = { rosca: 'Farinha de rosca', panko: 'Panko' };

  /* parte do frango: n = composição, f = peso com osso ÷ carne, tempos [air fryer 200 °C, forno 220 °C, rasa por lado, imersão 170 °C], temperatura interna */
  const PARTS = {
    peito: { label: 'Peito em bifes', short: 'Peito', n: 'frango', f: 1, sub: 'bifes de 1,5 cm (abra o peito ao meio)', prep: 'Abra o peito em bifes de 1,5 cm, batendo de leve para ficar com a mesma espessura.', t: ['12 a 14 min', '18 a 20 min', '3 a 4 min', '6 a 7 min'], tc: 74, desc: 'Mais magro e rápido.' },
    sassami: { label: 'Sassami (filezinho)', short: 'Sassami', n: 'frango', f: 1, sub: 'o filezinho do peito, tire o nervo branco', prep: 'Tire o nervo branco do sassami puxando com um garfo. Seque bem.', t: ['10 a 12 min', '15 min', '2 a 3 min', '4 a 5 min'], tc: 74, desc: 'Tiras prontas, boas para as crianças.' },
    sobrecoxa: { label: 'Sobrecoxa sem osso e sem pele', short: 'Sobrecoxa', n: 'coxa', f: 1, sub: 'sem osso e sem pele, aberta', prep: 'Abra a sobrecoxa sem osso, tire a pele e a gordura visível.', t: ['16 a 18 min', '25 min', '5 min', '8 a 10 min'], tc: 80, desc: 'Mais suculenta, difícil de ressecar.' },
    coxa: { label: 'Coxa (com osso, sem pele)', short: 'Coxa', n: 'coxinhaasa', f: 1.45, sub: 'com osso; a tabela é só a carne', prep: 'Tire a pele da coxa e faça 2 cortes até o osso dos dois lados, para cozinhar por igual.', t: ['22 a 25 min', '35 a 40 min', '6 a 7 min (com tampa no 1º lado)', '12 a 14 min'], tc: 80, desc: 'Com osso: mais tempo de forno.' },
    asa: { label: 'Asa (tulipa e meio da asa)', short: 'Asa', n: 'asafrango', f: 1.8, sub: 'com osso e pele; a tabela é só a parte comestível', prep: 'Separe a asa em tulipa e meio da asa (descarte a ponta). Seque muito bem com papel.', t: ['20 a 22 min', '30 a 35 min', '6 a 7 min (com tampa no 1º lado)', '10 a 12 min'], tc: 80, desc: 'Mais gordura (a pele fica).' }
  };
  const plano = c => P.step(c, {
    congelar: ['Congelar', ['Empane e congele cru: bandeja forrada, sem encostar, 2 horas no freezer; depois em saco. Até 3 meses.', 'Vai direto congelado: air fryer +4 a 6 minutos, forno +8 a 10 minutos. Não frite em imersão com gelo grudado (o óleo espirra).', 'Pronto também congela, mas perde a crocância: reaqueça na air fryer, nunca no micro-ondas.']],
    vespera: ['Adiantar na véspera', ['Tempere e empane na véspera. Deixe na geladeira, numa grade, descoberto: a casca seca e fica mais crocante.', 'No dia é só cozinhar.']]
  });
  const egg = (o, c) => o.ovo === 'sem' ? 'leite (' + c.g('leite') + ')' : o.ovo === 'clara' ? 'claras batidas (' + c.g('clara') + ')' : o.ovo === 'gema' ? 'gemas batidas com a água (' + c.g('gema') + ' + ' + c.g('agua') + ')' : 'ovo batido (' + c.g('ovo') + ')';

  function mk(pid) {
    const pt = PARTS[pid];
    return dishOf({
      id: 'emp' + pid, per: 1, noEgg46: true,
      meta: { cat: 'Brasileira', tipo: 'Frango empanado', ativo: 30, pas: 20, main: ['Frango'], eq: 'Air fryer, forno ou frigideira' },
      title: 'Frango empanado · ' + pt.short,
      lede: pt.label + ' temperado, empanado como você escolher e cozido na air fryer, no forno ou frito. Porção: 150 g de carne crua' + (pt.f > 1 ? ' (≈ ' + Math.round(150 * pt.f) + ' g com osso)' : '') + '.',
      amount: { label: 'Porções', min: 1, max: 12, step: 1, def: 5, unit: 'porções', ticks: ['1', '6', '12'], presets: [{ label: '5 porções · família', amount: 5 }, { label: '10 porções · metade congela', amount: 10 }] },
      servings: c => c.amount, totalName: 'Frango empanado pronto', naLimit: 600,
      options: [EMP, OVO, COZ, P.opt(['hoje', 'vespera', 'congelar'])],
      ing: [
        I('frango', pt.label, 150, pt.n, { loss: 0.25, sub: pt.sub, h: pt.f > 1 ? (g => '≈ ' + nf0.format(g * pt.f) + ' g com osso') : undefined }),
        NV_SAL(0.8), NV_ALHO(3, { sub: 'ralado' }), I('limao', 'Suco de limão', 5, 'limao'), I('paprica', 'Páprica doce', 1, 'paprica'), I('pimentareino', 'Pimenta-do-reino', 0.2, 'pimentareino'),
        I('trigo', 'Farinha de trigo', trigoQ, 'farinha', { when: hasT, sub: 'conta só o que gruda; ponha o dobro no prato' }),
        I('ovo', 'Ovo inteiro batido', 25, 'ovo', { when: o => o.ovo === 'inteiro', h: g => H.un(g, 50, 'ovo', 'ovos') }),
        I('clara', 'Claras batidas', 22, 'clara', { when: o => o.ovo === 'clara', h: g => H.un(g, 33, 'clara', 'claras') }),
        I('gema', 'Gemas', 10, 'gema', { when: o => o.ovo === 'gema', h: g => H.un(g, 17, 'gema', 'gemas') }),
        NV_AGUA(10, 0, { when: o => o.ovo === 'gema', sub: 'para afinar a gema' }),
        I('leite', 'Leite', 25, 'leite', { when: o => o.ovo === 'sem', sub: 'no lugar do ovo' }),
        I('crumb', 'Farinha de rosca ou panko', crumbQ, o => NUT[crumb(o) || 'panko'], { when: o => !!crumb(o), sub: c => (CRUMBN[crumb(c.o)] || '') + '; conta só o que gruda' }),
        NV_OLEO(oilQ, { sub: c => ({ air: 'spray ou pincel', forno: 'spray ou pincel por cima', rasa: 'absorvido (na frigideira vai 1 cm)', imersao: 'absorvido (na panela vai 1 litro)' })[c.o.coz] })
      ],
      steps: c => {
        const o = c.o, t = pt.t, cr = crumb(o), tw = o.emp === 'trigo';
        const est = [hasT(o) ? 'farinha de trigo (' + c.g('trigo') + (tw ? ', em duas passadas' : '') + ')' : null, egg(o, c), cr ? CRUMBN[cr].toLowerCase() + ' (' + c.g('crumb') + ')' : null].filter(Boolean);
        const coz = o.coz === 'air' ? ['Air fryer a 200 °C pré-aquecida 3 minutos. Borrife o óleo (' + c.g('oleo') + ') dos dois lados. Sem empilhar: <b>' + t[0] + '</b>, virando na metade.']
          : o.coz === 'forno' ? [(typeof FORNO === 'function' ? FORNO([{ f: 'Pré-aquecer', T: 220, r: 'cb', min: '10 min' }, { f: 'Em grade sobre assadeira, óleo borrifado por cima', T: 220, r: 'cb', min: t[1] }], { grade: 'do meio' }) : 'Forno a 220 °C, grade sobre assadeira: ' + t[1] + '.'), 'Vire na metade do tempo.']
          : o.coz === 'rasa' ? ['Frigideira com 1 cm de óleo a 170 °C (um palito de madeira faz bolhinhas em volta). Frite <b>' + t[2] + ' de cada lado</b>, sem lotar a frigideira.']
          : ['Panela funda com óleo a 170 °C (use termômetro). Frite em levas pequenas: <b>' + t[3] + '</b>, até dourar e boiar.', 'Mantenha entre 160 e 175 °C: frio demais encharca, quente demais queima por fora e fica cru por dentro.'];
        return [
          S('tempero', 'Temperar', [pt.prep, 'Tempere com sal (' + c.g('sal') + '), alho, limão, páprica e pimenta. Deixe 15 minutos (ou até 24 horas na geladeira).']),
          S('estacao', 'Montar os pratos', ['Em ordem: ' + est.join(' → ') + '.', o.ovo === 'gema' ? 'A gema sozinha é grossa: bata com a água para cobrir fino.' : o.ovo === 'clara' ? 'Bata as claras com um garfo só até espumar: cobrem fino e a casca fica mais leve.' : o.ovo === 'sem' ? 'Sem ovo, o leite faz a farinha grudar; para grudar mais, 1 colher de chá de mostarda no leite.' : 'Bata o ovo com uma pitada de água para espalhar melhor.', 'Use uma mão para o seco e a outra para o molhado: não empelota os dedos.']),
          S('empanar', 'Empanar', [(hasT(o) ? 'Passe na farinha de trigo e bata o excesso. ' : '') + 'Mergulhe no ' + (o.ovo === 'sem' ? 'leite' : 'ovo') + ' e escorra. ' + (cr ? 'Cubra com ' + CRUMBN[cr].toLowerCase() + ', apertando com a mão.' : tw ? 'Volte na farinha de trigo (segunda passada), apertando.' : ''), o.emp === 'trigorosca' || o.emp === 'trigopanko' ? 'Duas etapas: o trigo seca a superfície, o ' + (o.ovo === 'sem' ? 'leite' : 'ovo') + ' gruda e a segunda farinha faz a casca crocante.' : null, 'Descanse 10 minutos na geladeira, numa grade: a casca gruda e não solta ao cozinhar.'].filter(Boolean)),
          S('cozinhar', o.coz === 'air' ? 'Air fryer' : o.coz === 'forno' ? 'Assar' : 'Fritar', coz.concat(['Pronto com ' + pt.tc + ' °C no centro' + (pt.f > 1 ? ', perto do osso' : '') + ', ou quando o caldo sai transparente.']), 0, o.coz === 'air' ? 'Air fryer' : o.coz === 'forno' ? 'Forno' : 'Fritar'),
          S('servir', 'Escorrer e servir', ['Escorra numa grade, não no papel: por baixo continua crocante.', 'Limão espremido na hora em vez de mais sal.'])
        ].concat(plano(c));
      },
      eatLabel: 'Frango empanado consumido', of: 'frango empanado', defaultEat: 160,
      chips: c => [{ label: '1 porção · 160 g', g: 160 }, { label: '½ porção · 80 g', g: 80 }],
      notes: ['Óleo: air fryer (≈ 2 ml por porção) e forno (≈ 3 ml) ficam dentro dos 5 ml; frigideira rasa absorve ≈ 9 ml e imersão ≈ 13 ml por porção. Frito em óleo, deixe para ocasiões.',
        'Sódio: sal 0,8 g por porção. Farinha de rosca e panko já têm sal (≈ 730 mg em 100 g); por isso não vai sal na farinha.',
        'Ovo: só clara deixa a casca mais leve e com mais proteína; só gema dá cor e sabor, mas mais gordura e colesterol. Sem ovo (leite) gruda menos: aperte bem a farinha.',
        pt.f > 1 ? 'A tabela conta a carne sem osso. Para comprar, cada porção é ≈ ' + Math.round(150 * pt.f) + ' g de ' + pt.short.toLowerCase() + ' com osso.' : 'Peito e sassami ressecam fácil: tire na temperatura certa e deixe 3 minutos descansando.'],
      verse: 'Gn 9.3: tudo o que se move e vive vos será para alimento. O frango na mesa é provisão de Deus; prepará-lo com cuidado e sem excesso é mordomia do corpo (1Co 6.19–20).'
    });
  }
  const R = {}; Object.keys(PARTS).forEach(k => { R[k] = mk(k); });

  if (window.CATS_DEF) CATS_DEF.frangoempanado = ['Brasileira', 'Frango', 'Almoço', 'Janta', 'Prato principal'];
  if (typeof MX === 'object') MX.frangoempanado = { main: 'frango', lev: { frango: [0.5, 2], trigo: [0, 2], crumb: [0, 2], oleo: [0.3, 1] } };
  splitFamily({ id: 'frangoempanado', family: 'Frango empanado', meta: { cat: 'Brasileira', tipo: 'Frango empanado', ativo: 30, pas: 20, main: ['Frango'], eq: 'Air fryer, forno ou frigideira' },
    menuDesc: 'Peito, sassami, sobrecoxa, coxa ou asa; trigo, rosca, panko ou duas etapas; com ou sem ovo.',
    lede: 'Frango empanado em cinco cortes. Escolha o empanamento, o ovo e se vai na air fryer, no forno ou frito: quantidades, passos e nutrição mudam juntos.',
    variantsTitle: 'Parte do frango', variantsLede: 'O dia salvo no calendário leva o nome da parte.',
    variants: Object.keys(PARTS).map(k => ({ id: 'emp' + k, label: PARTS[k].label, short: PARTS[k].short, desc: PARTS[k].desc, r: R[k] }))
  }, [{ id: 'frangoempanado', family: 'Frango empanado', v: Object.keys(PARTS).map(k => 'emp' + k), base: ['Frango', 'Farinha', 'Ovo ou leite'], meta: { cat: 'Brasileira', tipo: 'Frango empanado', ativo: 30, pas: 20, main: ['Frango'], eq: 'Air fryer', plan: { r: 'nnnn', p: 'P' } } }]);
})();
