/* RECEITA: nv10simples — preparos simples que saíram de Alimentos pela regra do Julio (2026-12-12):
   Alimento = só abrir, limpar e comer. Mudou o estado ou juntou outra coisa (sal, azeite, fogo, água quente) = receita.
   Ovo frito (novo), Café coado e Chá (antes em Alimentos › Bebidas). Motor v06.2 · app 4.5. */
(function () {
  const I = NV_I, S = NV_S;
  const CAFEP = { kcal: 2, carb: 0, prot: 0.12, fat: 0.02, na: 2, k: 49, mg: 3 }; /* bebida pronta, por 100 ml (USDA) */
  const CHAP = { kcal: 1, carb: 0.3, na: 3, k: 37, mg: 3, mn: 0.22 };

  const OVOFRITO = dishOf({
    id: 'ovofrito', per: 1,
    meta: { cat: 'Café da manhã', tipo: 'Ovos', ativo: 5, pas: 0, main: ['Ovo'], eq: 'Frigideira antiaderente' },
    title: 'Ovo frito',
    lede: 'Ovo na frigideira com um fio de azeite e uma pitada de sal: clara firme, gema no ponto que você escolher. 1 colher de chá de azeite serve até 2 ovos.',
    amount: { label: 'Ovos', min: 1, max: 8, step: 1, def: 2, unit: 'ovos', ticks: ['1', '4', '8'], presets: [{ label: '1 ovo', amount: 1 }, { label: '2 ovos', amount: 2 }, { label: '4 ovos', amount: 4 }] },
    options: [
      { id: 'gord', label: 'Gordura', choices: [{ id: 'azeite', label: 'Azeite' }, { id: 'manteiga', label: 'Manteiga' }, { id: 'sem', label: 'Sem gordura (antiaderente boa)' }], def: 'azeite' },
      { id: 'gema', label: 'Gema', choices: [{ id: 'mole', label: 'Mole' }, { id: 'firme', label: 'Firme (virado)' }], def: 'mole' }
    ],
    servings: c => Math.max(1, Math.round(c.amount / 2)),
    ing: [
      I('ovo', 'Ovos grandes (anda)', 50, 'ovo', { sub: 'sem casca, cerca de 50 g cada', h: g => H.un(g, 50, 'ovo', 'ovos') }),
      I('azeite', 'Azeite de oliva', 2.5, 'azeite', { when: o => o.gord === 'azeite', oil: true, sub: '½ colher de chá por ovo', h: g => H.ml(g, OIL_DENS) }),
      I('manteiga', 'Manteiga', 2.5, 'manteiga', { when: o => o.gord === 'manteiga', sub: '½ colher de chá por ovo' }),
      NV_SAL(0.4, { sub: 'uma pitada por ovo' })
    ],
    steps: c => [
      S('aquece', 'Aquecer', ['Frigideira em fogo médio por 1 minuto. ' + (c.o.gord === 'sem' ? 'Sem gordura: só funciona em antiaderente boa.' : 'Gordura (' + c.g(c.o.gord) + ') e espalhe com a espátula.')]),
      S('quebra', 'Quebrar', ['Quebre cada ovo numa xícara antes (casca não cai na frigideira) e deslize na frigideira.', 'Fogo médio-baixo: borda sem renda queimada.']),
      S('ponto', c.o.gema === 'firme' ? 'Virar' : 'Ponto', [c.o.gema === 'firme' ? 'Quando a clara firmar (2 minutos), vire e conte mais 1 minuto.' : 'Tampe por 1 a 2 minutos: o vapor firma a clara de cima e a gema fica mole.', 'Sal (' + c.g('sal') + ') por cima na hora de servir.'], c.o.gema === 'firme' ? 180 : 150, 'Ovo')
    ],
    eatLabel: 'Ovo frito consumido', of: 'ovo pronto', defaultEat: 100,
    chips: c => [{ label: '1 ovo · 52 g', g: 52 }, { label: '2 ovos · 104 g', g: 104 }, { label: '3 ovos · 156 g', g: 156 }],
    naCheck: false,
    notes: ['Com ½ colher de chá de azeite por ovo, a gordura a mais é de 2,5 g (22 kcal).', 'Ovo cozido continua no cartão Ovos cozidos (agora com sal e azeite depois de pronto).'],
    verse: '1Tm 4.4,5: tudo o que Deus criou é bom, recebido com ações de graças. Até o ovo do café da manhã.'
  });

  const CAFE = dishOf({
    id: 'cafecoado', per: 1,
    meta: { cat: 'Bebidas', tipo: 'Bebida', ativo: 5, pas: 0, main: ['Café'], eq: 'Coador ou cafeteira' },
    title: 'Café coado sem açúcar',
    lede: 'Café passado na hora, sem açúcar. Medida: 1 colher de sopa cheia de pó (8 g) para cada 120 ml de água a 92–96 °C (logo depois de ferver).',
    amount: { label: 'Café pronto', min: 50, max: 2000, step: 50, def: 400, unit: 'ml', ticks: ['50 ml', '1 L', '2 L'], presets: [{ label: '1 xícara · 200 ml', amount: 200 }, { label: 'Garrafa · 1 L', amount: 1000 }] },
    options: [{ id: 'forca', label: 'Força', choices: [{ id: 'fraco', label: 'Fraco · 6 g por 120 ml' }, { id: 'medio', label: 'Médio · 8 g por 120 ml' }, { id: 'forte', label: 'Forte · 10 g por 120 ml' }], def: 'medio' }],
    servings: c => Math.max(1, Math.round(c.amount / 200)), totalName: 'Café pronto',
    ing: [
      I('agua', 'Café pronto (água que passou pelo pó)', 1, CAFEP, { sub: 'a água vira café; o pó fica no filtro', h: g => nf0.format(g) + ' ml' }),
      I('po', 'Café em pó', o => ({ fraco: 0.05, medio: 0.067, forte: 0.083 })[o.forca], {}, { noMass: true, noNutri: true, sub: 'fica no filtro', h: g => H.csopa ? H.csopa(g, 8) : nf0.format(g / 8) + ' colheres de sopa' })
    ],
    steps: c => [
      S('agua', 'Água', ['Ferva e espere 30 segundos (92–96 °C). Água fervendo amarga o café.']),
      S('passa', 'Passar', ['Pó (' + c.g('po') + ') no filtro. Molhe só o pó e espere 30 segundos (ele “respira”).', 'Despeje o resto da água devagar, em círculos.'], 30, 'Pré-infusão')
    ],
    eatLabel: 'Café tomado', of: 'café pronto', defaultEat: 200,
    chips: c => [{ label: '1 xícara · 200 ml', g: 200 }, { label: 'Cafezinho · 60 ml', g: 60 }],
    naCheck: false, oilCheck: false,
    notes: ['Cafeína até as 16 h (Julio).', 'Na mamak: “kopi O kosong” é o café preto sem açúcar; o kopi comum já vem com leite condensado.'],
    verse: 'Ec 9.7: vai, come com alegria o teu pão e bebe gostosamente o teu vinho, pois Deus já se agrada das tuas obras.'
  });

  const CHA = dishOf({
    id: 'chasemacucar', per: 1,
    meta: { cat: 'Bebidas', tipo: 'Bebida', ativo: 2, pas: 5, main: ['Chá'], eq: 'Chaleira' },
    title: 'Chá sem açúcar',
    lede: 'Chá em saquinho ou folha, sem açúcar: 1 saquinho (2 g) para 250 ml de água quente.',
    amount: { label: 'Chá pronto', min: 50, max: 2000, step: 50, def: 250, unit: 'ml', ticks: ['50 ml', '1 L', '2 L'], presets: [{ label: '1 xícara · 250 ml', amount: 250 }, { label: 'Jarra · 1 L', amount: 1000 }] },
    options: [{ id: 'tipo', label: 'Chá', choices: [{ id: 'preto', label: 'Preto · 95 °C, 3–4 min' }, { id: 'verde', label: 'Verde · 80 °C, 2–3 min' }, { id: 'ervas', label: 'Ervas · 100 °C, 5–7 min' }], def: 'preto' }],
    servings: c => Math.max(1, Math.round(c.amount / 250)), totalName: 'Chá pronto',
    ing: [
      I('agua', 'Chá pronto', 1, CHAP, { h: g => nf0.format(g) + ' ml' }),
      I('sach', 'Saquinho de chá (2 g)', 0.008, {}, { noMass: true, noNutri: true, sub: 'sai antes de beber', h: g => H.un ? H.un(g, 2, 'saquinho', 'saquinhos') : nf0.format(g / 2) + ' saquinhos' })
    ],
    steps: c => { const t = ({ preto: [95, 210], verde: [80, 150], ervas: [100, 360] })[c.o.tipo]; return [S('infusao', 'Infusão', ['Água a ' + t[0] + ' °C sobre o saquinho (' + c.g('sach') + ').', 'Tire na hora certa: passou, amarga.'], t[1], 'Chá')]; },
    eatLabel: 'Chá tomado', of: 'chá pronto', defaultEat: 250,
    chips: c => [{ label: '1 xícara · 250 ml', g: 250 }],
    naCheck: false, oilCheck: false,
    notes: ['Cafeína até as 16 h (preto e verde têm).', 'Na mamak: “teh O kosong” (sem leite e sem açúcar).'],
    verse: 'Sl 23.5: o meu cálice transborda. Bebida simples, recebida com gratidão.'
  });

  NV({ id: 'nv10simples', family: 'Preparos simples', meta: { cat: 'Café da manhã', tipo: 'Simples', ativo: 5, pas: 0, main: ['Ovo'], eq: '' } }, [
    { d: OVOFRITO, desc: 'Ovo na frigideira com um fio de azeite e sal.', base: ['Ovo', 'Azeite', 'Sal'], cats: ['Ovos', 'Café da manhã', 'Lanche', 'Rápida'], plan: { r: 'pnap', p: 'PG' }, mx: { main: 'ovo', macro: false } },
    { d: CAFE, desc: 'Café passado na hora, sem açúcar.', base: ['Café em pó', 'Água'], cats: ['Bebidas', 'Café da manhã', 'Lanche'], plan: { r: 'pnnp', p: '' }, mx: { main: 'agua', macro: false } },
    { d: CHA, desc: 'Chá em saquinho, sem açúcar.', base: ['Chá', 'Água'], cats: ['Bebidas', 'Café da manhã', 'Lanche'], plan: { r: 'pppp', p: '' }, mx: { main: 'agua', macro: false } }
  ]);
})();
