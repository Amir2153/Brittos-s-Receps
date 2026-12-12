/* alimentos-dados.js — banco de alimentos do app 3.8 · 2026-12-09
   Base: ALIMENTOS_BONS.csv do Julio (72 itens) + 30 alimentos comuns na Malásia.
   Composição por 100 g da PARTE COMESTÍVEL, crua (USDA FoodData Central SR Legacy e TACO, arredondado;
   peixes locais pela tabela malaia, valores de referência). O rótulo do produto que você usa manda.
   Campos: y = parte comestível do peso total (casca, caroço, osso); cz = peso pronto ÷ peso cru (arroz, feijão, carne);
   u = [gramas de 1 unidade, inteira, singular, plural]; r = refeições Café/Almoço/Janta/Lanche (p preferível, a aceita, n não entra);
   p = papel no prato (P proteína, C carboidrato, G gordura, L leguminosa, V legumes). */
window.ALIM_CATS = ['Frutas', 'Verduras e legumes', 'Proteínas', 'Leguminosas', 'Laticínios', 'Carboidratos', 'Sementes e castanhas', 'Gorduras', 'Temperos', 'Bebidas'];
window.ALIM_PREP = {
  folha: [['Separar', 'Tire as folhas amareladas e corte a base do talo.'], ['Lavar', 'Lave folha a folha em água corrente, esfregando com os dedos onde junta terra.'], ['Higienizar', 'Deixe 10 minutos de molho em 1 litro de água com 1 colher de sopa de vinagre (ou hipoclorito na dose do rótulo). Enxágue.'], ['Secar', 'Escorra bem ou use a centrífuga: folha molhada perde o tempero e estraga antes na geladeira.']],
  casca: [['Lavar', 'Lave a casca em água corrente e esfregue com uma escovinha, mesmo que vá descascar: a faca leva a sujeira de fora para dentro.']],
  grao: [['Catar', 'Espalhe numa travessa e tire pedrinhas e grãos escuros ou chochos.'], ['Lavar', 'Lave em 2 ou 3 águas, esfregando entre as mãos, até a água sair quase limpa.'], ['Molho', 'Deixe de molho no triplo de água por 8 a 12 horas, na geladeira por causa do calor. Descarte a água: tira parte dos gases.'], ['Cozinhar', 'Água limpa, o dobro do volume do grão, na pressão (veja o tempo abaixo). Deixe a pressão sair sozinha.']],
  carne: [['Higiene', 'Tábua e faca só para carne crua. Lave as mãos e tudo que encostou nela com água quente e sabão.'], ['Limpar', 'Tire nervos, pelancas e a gordura aparente com a ponta da faca.'], ['Secar', 'Seque com papel-toalha antes de temperar: superfície seca doura, molhada cozinha no vapor.']],
  peixe: [['Conferir', 'Olho brilhante, guelra vermelha, carne firme que volta ao apertar e cheiro de mar, não de amônia.'], ['Limpar', 'Tire escamas raspando do rabo para a cabeça, abra a barriga, tire as vísceras e lave por dentro em água fria.'], ['Secar', 'Seque com papel-toalha. Na Malásia, peça para o peixeiro limpar (“siang”): ele faz na hora.']],
  semente: [['Porção', 'Pese a porção do dia: sementes são densas em calorias e pouca quantidade já faz diferença.'], ['Guardar', 'Pote bem fechado, longe da luz. No calor da Malásia, na geladeira, para a gordura não rançar.']],
  pronto: [['Porção', 'Pese direto no prato ou no pote, com a balança zerada (tara).']]
};
window.ALIM = [
  /* ---------- Proteínas ---------- */
  { id: 'peitofrango', nome: 'Peito de frango', en: 'chicken breast', ms: 'isi dada ayam', cat: 'Proteínas', n: 'frango', cz: 0.72, czl: 'Grelhado', def: 150, max: 1000, r: 'nppn', p: 'P', ben: 'Proteína magra', obs: 'Base do Julio e da Raquel', freq: 'diário',
    prep: 'carne', mais: [['Ponto', 'Grelhe a 70 a 74 °C no centro (termômetro). Passou disso, resseca.']] },
  { id: 'filefrango', nome: 'Filé de frango (sassami)', en: 'chicken fillet', ms: 'isi ayam', cat: 'Proteínas', n: 'frango', cz: 0.72, czl: 'Grelhado', def: 150, max: 1000, r: 'nppn', p: 'P', ben: 'Proteína magra', obs: 'Mais barato no NSK', freq: 'diário',
    prep: 'carne', mais: [['Tendão', 'Puxe o tendão branco do sassami: segure a ponta com papel e deslize a faca rente a ele.']] },
  { id: 'coxafrango', nome: 'Coxa e sobrecoxa de frango', en: 'chicken thigh', ms: 'paha ayam', cat: 'Proteínas', n: 'coxa', y: 0.66, yl: 'Com osso e pele', cz: 0.72, czl: 'Assada', def: 300, max: 2000, u: [150, 'coxa com sobrecoxa', 'coxas com sobrecoxa'], r: 'nppn', p: 'PG', ben: 'Proteína e ferro', obs: 'Mais gordura: boa para as crianças', freq: 'semanal',
    prep: 'carne', mais: [['Pele', 'Para o programa do Julio, tire a pele antes de temperar: puxe com papel-toalha, sai inteira.'], ['Ponto', 'Coxa fica boa a 80 °C perto do osso. Abaixo de 74 °C ainda não está segura.']] },
  { id: 'ovo', nome: 'Ovo', en: 'egg', ms: 'telur', cat: 'Proteínas', n: 'ovo', y: 0.88, yl: 'Com casca', def: 114, max: 600, step: 1, u: [57, 'ovo grande', 'ovos grandes'], r: 'paap', p: 'PG', ben: 'Proteína completa e colina', obs: 'Gemas para as crianças: limite de 1 a 2 por dia cada', freq: 'diário',
    prep: [['Conferir', 'No copo d’água: ovo fresco deita no fundo; se ficar em pé, use logo; se boiar, descarte.'], ['Lavar só na hora', 'Lave a casca só antes de quebrar: lavar e guardar tira a proteção natural.'], ['Quebrar', 'Quebre numa tigelinha à parte, nunca direto na panela: um ovo ruim não estraga os outros.']] },
  { id: 'clara', nome: 'Clara de ovo', en: 'egg white', ms: 'putih telur', cat: 'Proteínas', n: 'clara', def: 99, max: 600, u: [33, 'clara', 'claras'], r: 'paap', p: 'P', ben: 'Proteína sem gordura', obs: '', freq: 'diário',
    prep: [['Separar', 'Quebre o ovo e passe a gema de uma metade da casca para a outra sobre a tigela; a clara escorre.'], ['Gema', 'Guarde a gema tampada na geladeira por até 2 dias (vai para as crianças ou para a massa).']] },
  { id: 'bufalo', nome: 'Carne de búfalo', en: 'buffalo meat', ms: 'daging kerbau', cat: 'Proteínas', n: 'bufalo', cz: 0.7, czl: 'Pronta', def: 150, max: 1500, r: 'nppn', p: 'P', ben: 'Ferro e zinco', obs: 'Importante para a Raquel (ferro)', freq: '2 a 3 vezes por semana',
    prep: 'carne', mais: [['Descongelar', 'A carabeef congelada descongela na geladeira de um dia para o outro, num prato fundo. Nunca na pia.'], ['Ferro', 'Sirva com limão ou goiaba na mesma refeição: a vitamina C ajuda o corpo a absorver o ferro.']] },
  { id: 'bufalomoido', nome: 'Carne moída de búfalo', en: 'minced buffalo meat', ms: 'daging kerbau kisar', cat: 'Proteínas', n: { kcal: 150, prot: 19.5, fat: 8, sat: 3.4, mono: 3.2, chol: 60, na: 60, ca: 10, fe: 2.2, mg: 20, p: 180, k: 270, zn: 4, b3: 5, b6: 0.35 }, cz: 0.75, czl: 'Pronta', def: 150, max: 1500, r: 'nppn', p: 'P', ben: 'Ferro e zinco', obs: '', freq: '2 a 3 vezes por semana',
    prep: [['Higiene', 'Carne moída estraga mais rápido: use no mesmo dia ou congele achatada em saco, em porções de 250 g.'], ['Dourar', 'Panela bem quente, pouca carne por vez, sem mexer nos primeiros 2 minutos. Escorra a gordura que soltar.']] },
  { id: 'kembung', nome: 'Peixe kembung (cavalinha)', en: 'Indian mackerel', ms: 'ikan kembung', cat: 'Proteínas', n: { kcal: 125, prot: 20.5, fat: 4.8, sat: 1.5, mono: 1.3, poly: 1.5, chol: 60, na: 80, ca: 40, fe: 1.3, mg: 30, p: 230, k: 330, zn: 0.6, b3: 6, b6: 0.4 }, y: 0.55, yl: 'Inteiro', cz: 0.8, czl: 'Grelhado', def: 300, max: 2000, u: [150, 'peixe médio', 'peixes médios'], r: 'nppn', p: 'P', ben: 'Ômega-3', obs: 'Barato e local', freq: '1 a 2 vezes por semana',
    prep: 'peixe', mais: [['Cortes', 'Faça 2 cortes rasos em cada lado: o tempero entra e ele assa por igual.'], ['Espinhas', 'Depois de pronto, a carne solta da espinha central em filés: puxe a espinha pelo rabo.']] },
  { id: 'salmao', nome: 'Salmão', en: 'salmon', ms: 'salmon', cat: 'Proteínas', n: 'salmao', cz: 0.8, czl: 'Grelhado', def: 150, max: 1000, r: 'nppn', p: 'PG', ben: 'Ômega-3', obs: 'Dia do japonês', freq: '1 vez por semana',
    prep: [['Espinhas', 'Passe o dedo pelo meio do filé contra o sentido da carne; as espinhas finas saem com pinça.'], ['Pele', 'Deixe a pele para grelhar (fica crocante) ou tire deslizando a faca rente a ela, segurando a ponta.'], ['Secar', 'Seque bem com papel-toalha antes do sal.']] },
  { id: 'tilapia', nome: 'Tilápia (filé)', en: 'tilapia', ms: 'ikan tilapia', cat: 'Proteínas', n: { kcal: 96, prot: 20.1, fat: 1.7, sat: 0.58, mono: 0.6, poly: 0.4, chol: 50, na: 52, ca: 10, fe: 0.56, mg: 27, p: 170, k: 302, zn: 0.33, b3: 3.9, b6: 0.16 }, cz: 0.8, czl: 'Grelhado', def: 150, max: 1000, r: 'nppn', p: 'P', ben: 'Proteína magra', obs: '', freq: '1 vez por semana',
    prep: 'peixe', mais: [['Cheiro de barro', 'Se tiver gosto de terra, deixe 10 minutos em água com suco de limão e enxágue.']] },
  { id: 'atum', nome: 'Atum em água (lata)', en: 'tuna in water', ms: 'tuna dalam air', cat: 'Proteínas', n: { kcal: 116, prot: 25.5, fat: 0.8, sat: 0.23, poly: 0.3, chol: 30, na: 250, ca: 11, fe: 1.5, mg: 27, p: 163, k: 237, zn: 0.8, b3: 13, b6: 0.35 }, y: 0.75, yl: 'Com a água da lata', def: 120, max: 600, u: [160, 'lata', 'latas'], r: 'nppa', p: 'P', ben: 'Proteína magra prática', obs: 'Escorrer e lavar', freq: '1 a 2 vezes por semana',
    prep: [['Escorrer', 'Abra, aperte a tampa contra o atum e escorra toda a água.'], ['Lavar', 'Passe numa peneira debaixo da torneira por 30 segundos: tira parte do sal (o valor de sódio do cartão já conta lavado).']] },
  { id: 'camarao', nome: 'Camarão', en: 'prawn', ms: 'udang', cat: 'Proteínas', n: { kcal: 85, prot: 20.1, fat: 0.51, chol: 161, na: 119, ca: 64, fe: 0.21, mg: 35, p: 214, k: 264, zn: 1.34, b3: 2.6 }, y: 0.55, yl: 'Com casca e cabeça', cz: 0.8, czl: 'Pronto', def: 250, max: 1500, r: 'nppn', p: 'P', ben: 'Proteína magra', obs: 'Colesterol alto: 1 vez por semana', freq: 'semanal',
    prep: [['Descascar', 'Torça a cabeça, puxe as patinhas e abra a casca pela barriga. O rabo pode ficar.'], ['Tripa', 'Faça um corte raso nas costas e puxe a tripa escura com a ponta da faca.'], ['Lavar', 'Lave em água gelada e seque. Cozinha em 2 a 3 minutos: ficou rosado e em “C”, está pronto.']] },
  { id: 'lula', nome: 'Lula', en: 'squid', ms: 'sotong', cat: 'Proteínas', n: { kcal: 92, carb: 3.1, prot: 15.6, fat: 1.4, chol: 233, na: 44, ca: 32, fe: 0.68, mg: 33, p: 221, k: 246, zn: 1.5 }, y: 0.8, yl: 'Inteira', cz: 0.75, czl: 'Pronta', def: 200, max: 1000, r: 'nppn', p: 'P', ben: 'Proteína magra', obs: '', freq: 'ocasional',
    prep: [['Limpar', 'Puxe a cabeça: as vísceras saem junto. Tire a pena transparente de dentro do corpo e a pele roxa.'], ['Cortar', 'Anéis de 1 cm. Fogo alto por 1 a 2 minutos ou cozimento longo (40 min): no meio-termo fica borracha.']] },
  { id: 'tofu', nome: 'Tofu firme', en: 'tofu', ms: 'tauhu', cat: 'Proteínas', n: 'tofu', def: 150, max: 1000, u: [300, 'bloco', 'blocos'], r: 'appn', p: 'P', ben: 'Proteína vegetal e cálcio', obs: '', freq: 'semanal',
    prep: [['Escorrer', 'Tire a água da embalagem e enrole o bloco num pano limpo.'], ['Prensar', 'Ponha um prato com peso em cima por 15 minutos: sai água e ele doura melhor.'], ['Cortar', 'Cubos de 2 cm. Guarde a sobra coberta de água limpa na geladeira, trocando a água todo dia, por até 3 dias.']] },
  { id: 'tempeh', nome: 'Tempeh', en: 'tempeh', ms: 'tempe', cat: 'Proteínas', n: { kcal: 192, carb: 7.6, prot: 20.3, fat: 10.8, sat: 2.2, mono: 3, poly: 3.8, fiber: 4.8, na: 9, ca: 111, fe: 2.7, mg: 81, p: 266, k: 412, zn: 1.1 }, def: 100, max: 600, r: 'appn', p: 'PG', ben: 'Proteína e fibra', obs: '', freq: 'semanal',
    prep: [['Vapor', 'Fatie e cozinhe no vapor por 10 minutos antes de temperar: tira o amargo e ele absorve melhor o tempero.'], ['Dourar', 'Doure na frigideira antiaderente com 1 colher de chá de óleo, 3 minutos de cada lado.']] },
  { id: 'whey', nome: 'Whey protein', en: 'whey protein', ms: 'whey protein', cat: 'Proteínas', n: { kcal: 390, carb: 8, sugar: 5, prot: 78, fat: 6, sat: 3, chol: 150, na: 300, ca: 450, mg: 80, p: 300, k: 500 }, def: 30, max: 90, u: [30, 'dose', 'doses'], r: 'pnnp', p: 'P', ben: 'Completa a proteína do dia', obs: '1 a 2 doses no máximo (Julio)', freq: 'diário (Julio)',
    prep: [['Medir', 'Pese a dose: o medidor da lata varia muito com o quanto você aperta o pó.'], ['Misturar', 'Água ou leite gelado primeiro, pó depois; agite na coqueteleira por 15 segundos.'], ['Rótulo', 'A nutrição do cartão é média. Se o seu rótulo for diferente, toque na linha e use o valor dele nas Notas.']] },
  { id: 'sardinha', nome: 'Sardinha em lata', en: 'canned sardines', ms: 'sardin dalam tin', cat: 'Proteínas', n: { kcal: 185, prot: 24.6, fat: 9.5, sat: 2, mono: 3.5, poly: 3.5, chol: 142, na: 400, ca: 382, fe: 2.9, mg: 39, p: 490, k: 397, zn: 1.3, b3: 5.2 }, y: 0.8, yl: 'Com o molho da lata', def: 100, max: 500, u: [155, 'lata pequena', 'latas pequenas'], r: 'nppa', p: 'PG', ben: 'Ômega-3 e cálcio (com a espinha)', obs: 'Sal alto: prefira em água', freq: 'ocasional',
    prep: [['Escorrer', 'Escorra o óleo ou o molho de tomate (é onde está boa parte do sal).'], ['Espinha', 'Pode comer a espinha amolecida: é o cálcio. Amasse com garfo junto da carne.']] },

  /* ---------- Leguminosas ---------- */
  { id: 'lentilha', nome: 'Lentilha (dal)', en: 'lentils', ms: 'kacang dal', cat: 'Leguminosas', n: { kcal: 352, carb: 63.4, sugar: 2, prot: 24.6, fat: 1.06, sat: 0.15, poly: 0.5, fiber: 10.7, na: 6, ca: 35, fe: 6.5, mg: 47, p: 281, k: 677, zn: 3.3, cu: 0.75, mn: 1.4, b1: 0.87, b6: 0.54, fol: 479 }, cz: 2.5, czl: 'Cozida', def: 60, max: 1000, r: 'nppn', p: 'L', ben: 'Fibra, ferro, folato e proteína', obs: 'Com fruta cítrica ajuda o ferro', freq: 'diário',
    prep: [['Catar e lavar', 'Espalhe, tire pedrinhas e lave em 3 águas até sair quase limpa.'], ['Molho', 'Masoor e moong: 30 minutos de molho bastam. Lentilha marrom inteira: 2 horas.'], ['Cozinhar', 'Pressão com o triplo de água: 2 apitos (masoor ou moong) ou 10 minutos depois de pegar pressão (inteira).']] },
  { id: 'feijaovermelho', nome: 'Feijão vermelho (rajma)', en: 'red kidney beans', ms: 'kacang merah', cat: 'Leguminosas', n: 'rajma', cz: 2.4, czl: 'Cozido', def: 60, max: 1000, r: 'nppn', p: 'L', ben: 'Fibra, potássio e ferro', obs: '', freq: 'diário',
    prep: 'grao', mais: [['Tempo', 'Pressão por 25 minutos depois do apito. Feijão vermelho cru ou mal cozido faz mal: tem que desmanchar no garfo.']] },
  { id: 'graodebico', nome: 'Grão-de-bico', en: 'chickpeas', ms: 'kacang kuda', cat: 'Leguminosas', n: 'grao', cz: 2.2, czl: 'Cozido', def: 60, max: 1000, r: 'nppa', p: 'L', ben: 'Fibra e proteína', obs: 'Homus', freq: 'semanal',
    prep: 'grao', mais: [['Tempo', 'Pressão por 20 minutos depois do apito. Para homus bem liso, cozinhe 5 minutos a mais com 1 pitada de bicarbonato.']] },

  /* ---------- Laticínios ---------- */
  { id: 'iogurte', nome: 'Iogurte natural', en: 'plain yogurt', ms: 'yogurt asli', cat: 'Laticínios', n: 'iogurte', def: 150, max: 1000, u: [170, 'pote', 'potes'], r: 'paap', p: 'P', ben: 'Proteína, cálcio e probiótico', obs: 'Caseiro, com leite em pó desnatado', freq: 'diário', prep: [['Servir', 'Sirva frio, com colher limpa e seca: colher usada leva bactéria para o pote e ele azeda antes.'], ['Guardar', 'Até 7 dias na geladeira, tampado. Separe 2 colheres como fermento da próxima leva.']] },
  { id: 'iogurtegrego', nome: 'Iogurte grego (coado)', en: 'greek yogurt', ms: 'yogurt Greek', cat: 'Laticínios', n: 'iogurtedrenado', def: 150, max: 1000, r: 'paap', p: 'P', ben: 'Mais proteína', obs: 'Coado por 3 a 4 horas', freq: 'diário', prep: [['Coar', 'Pano limpo ou filtro de café sobre a peneira, na geladeira, por 3 a 4 horas.'], ['Soro', 'Guarde o soro: vai na massa do pão, da pizza e do roti (opção “Soro do iogurte” nos cartões).']] },
  { id: 'leite', nome: 'Leite fresco', en: 'fresh milk', ms: 'susu segar', cat: 'Laticínios', n: 'leite', def: 250, max: 2000, u: [250, 'copo', 'copos'], r: 'pnnp', p: 'P', ben: 'Cálcio', obs: 'Integral para as crianças', freq: 'diário', prep: [['Medir', '1 ml de leite pesa cerca de 1,03 g: use a balança com o copo tarado.'], ['Guardar', 'Depois de aberto, até 3 dias na geladeira, na prateleira de dentro (a porta esquenta).']] },
  { id: 'leitepo', nome: 'Leite em pó desnatado', en: 'skim milk powder', ms: 'susu tepung tanpa lemak', cat: 'Laticínios', n: { kcal: 362, carb: 52, sugar: 52, prot: 36.2, fat: 0.8, sat: 0.5, chol: 20, na: 535, ca: 1257, fe: 0.3, mg: 110, p: 968, k: 1794, zn: 4.1, b2: 1.55 }, def: 30, max: 300, u: [8, 'colher de sopa', 'colheres de sopa'], r: 'pnnp', p: 'P', ben: 'Proteína extra no iogurte', obs: '', freq: 'semanal', prep: [['Dissolver', 'Misture o pó num pouco do líquido morno até virar pasta lisa e só depois junte o resto: não empelota.']] },
  { id: 'leitepointegral', nome: 'Leite em pó integral', en: 'whole milk powder', ms: 'susu tepung penuh krim', cat: 'Laticínios', n: { kcal: 496, carb: 38.4, sugar: 38.4, prot: 26.3, fat: 26.7, sat: 16.7, mono: 7.9, poly: 0.7, chol: 97, na: 371, ca: 912, fe: 0.47, mg: 85, p: 776, k: 1330, zn: 3.3, b2: 1.21 }, def: 30, max: 300, u: [8, 'colher de sopa', 'colheres de sopa'], r: 'pnnp', p: 'PG', ben: 'Leite para levar e guardar', obs: 'Tem gordura: para o iogurte, o desnatado deixa mais proteína por caloria', freq: 'semanal', prep: [['Medir', '1 colher de sopa rasa ≈ 8 g. Para 200 ml de leite: 25 g de pó em 180 ml de água.'], ['Guardar', 'Pote bem fechado, longe do calor: umidade empedra o pó.']] },
  { id: 'ricota', nome: 'Ricota caseira', en: 'ricotta', ms: 'keju ricotta', cat: 'Laticínios', n: 'ricota', def: 50, max: 500, r: 'paap', p: 'PG', ben: 'Proteína', obs: 'Até 50 g por refeição (Julio)', freq: 'diário', prep: [['Guardar', 'Até 4 dias na geladeira, em pote fechado. O soro que juntar no fundo pode ir na massa do pão.']] },
  { id: 'cottage', nome: 'Queijo cottage', en: 'cottage cheese', ms: 'keju cottage', cat: 'Laticínios', n: { kcal: 98, carb: 3.4, sugar: 2.7, prot: 11.1, fat: 4.3, sat: 1.7, chol: 17, na: 364, ca: 83, fe: 0.07, mg: 8, p: 159, k: 104, zn: 0.4 }, def: 100, max: 500, r: 'paap', p: 'P', ben: 'Proteína magra', obs: 'Se achar', freq: 'semanal', prep: 'pronto' },
  { id: 'mussarela', nome: 'Queijo muçarela', en: 'mozzarella', ms: 'keju mozzarella', cat: 'Laticínios', n: 'mussarela', def: 30, max: 300, u: [20, 'fatia', 'fatias'], r: 'paap', p: 'PG', ben: 'Cálcio', obs: 'Porção pequena', freq: 'moderado', prep: 'pronto' },
  { id: 'cheddar', nome: 'Queijo cheddar (bloco)', en: 'cheddar cheese', ms: 'keju cheddar', cat: 'Laticínios', n: { kcal: 403, carb: 1.3, sugar: 0.5, prot: 24.9, fat: 33.1, sat: 21, mono: 9.4, poly: 0.9, chol: 105, na: 621, ca: 721, fe: 0.68, mg: 28, p: 512, k: 98, zn: 3.1 }, def: 20, max: 200, u: [20, 'fatia', 'fatias'], r: 'paap', p: 'PG', ben: 'Cálcio', obs: 'Gorduroso: porção pequena', freq: 'moderado', prep: 'pronto' },
  { id: 'paneer', nome: 'Paneer caseiro', en: 'paneer', ms: 'paneer', cat: 'Laticínios', n: 'paneer', def: 50, max: 500, r: 'appn', p: 'PG', ben: 'Proteína e cálcio', obs: 'Sai do cartão Ricota (prensado)', freq: 'semanal', prep: [['Cortar', 'Cubos de 2 cm. Deixe 10 minutos em água morna antes de ir ao molho: fica macio.']] },
  { id: 'parmesao', nome: 'Queijo parmesão', en: 'parmesan', ms: 'keju parmesan', cat: 'Laticínios', n: 'parmesao', def: 10, max: 100, u: [5, 'colher de sopa ralado', 'colheres de sopa ralado'], r: 'nppn', p: 'G', ben: 'Muito sabor em pouca quantidade', obs: 'Sal alto', freq: 'moderado', prep: 'pronto' },

  /* ---------- Carboidratos ---------- */
  { id: 'basmati', nome: 'Arroz basmati', en: 'basmati rice', ms: 'beras basmati', cat: 'Carboidratos', n: 'basmati', cz: 3, czl: 'Cozido', czd: 1, def: 150, max: 1500, r: 'nppn', p: 'C', ben: 'Energia', obs: 'Pesar cozido (Julio: 150 g)', freq: 'diário',
    prep: [['Lavar', 'Lave em 3 a 4 águas até a água sair quase clara: tira o amido solto e o grão fica soltinho.'], ['Molho', '20 a 30 minutos de molho: o grão alonga e cozinha por igual.'], ['Cozinhar', '1 parte de arroz para 1,5 de água, fogo baixo e tampado por 12 minutos; descanse 5 minutos.']] },
  { id: 'arrozbranco', nome: 'Arroz branco (jasmim)', en: 'jasmine rice', ms: 'beras wangi', cat: 'Carboidratos', n: { kcal: 365, carb: 80, sugar: 0.1, prot: 7.1, fat: 0.66, sat: 0.18, fiber: 1.3, na: 5, ca: 28, fe: 0.8, mg: 25, p: 115, k: 115, zn: 1.1, mn: 1.1 }, cz: 3, czl: 'Cozido', czd: 1, def: 150, max: 1500, r: 'nppn', p: 'C', ben: 'Energia', obs: '', freq: 'diário',
    prep: [['Lavar', 'Lave em 2 a 3 águas.'], ['Cozinhar', '1 parte de arroz para 1,25 de água (jasmim pede menos água que o comum). Fogo baixo, tampado, 15 minutos.']] },
  { id: 'arrozintegral', nome: 'Arroz integral', en: 'brown rice', ms: 'beras perang', cat: 'Carboidratos', n: { kcal: 362, carb: 76.2, sugar: 0.85, prot: 7.5, fat: 2.7, sat: 0.54, fiber: 3.4, na: 4, ca: 9, fe: 1.8, mg: 143, p: 333, k: 268, zn: 2, mn: 3.7, b1: 0.4, b3: 5, b6: 0.5 }, cz: 2.6, czl: 'Cozido', czd: 1, def: 150, max: 1500, r: 'nppn', p: 'C', ben: 'Fibra e magnésio', obs: 'Misturar com o branco', freq: 'diário',
    prep: [['Molho', 'Lave e deixe de molho por 1 a 2 horas (ou da manhã para a noite, na geladeira).'], ['Cozinhar', 'Pressão: 1 parte de arroz para 2 de água, 12 minutos depois do apito. Misturado com o branco, cozinhe à parte e junte no prato.']] },
  { id: 'aveia', nome: 'Aveia em flocos', en: 'oats', ms: 'oat', cat: 'Carboidratos', n: 'aveiaflocos', def: 40, max: 300, u: [10, 'colher de sopa', 'colheres de sopa'], r: 'pnnp', p: 'C', ben: 'Fibra e saciedade', obs: '', freq: 'diário', prep: [['Porção', 'Pese seca: 40 g é a porção-padrão (4 colheres de sopa cheias).'], ['Hidratar', 'Na noite anterior, com leite ou iogurte na geladeira (overnight), ou 3 minutos no fogo com leite (cartão Aveia).']] },
  { id: 'atta', nome: 'Atta (farinha integral)', en: 'wholemeal flour', ms: 'tepung gandum penuh', cat: 'Carboidratos', n: 'atta', def: 100, max: 2000, r: 'pnnn', p: 'C', ben: 'Fibra', obs: 'Pão e roti caseiros', freq: 'diário', prep: [['Guardar', 'Pote fechado, longe do calor. Atta tem o gérmen do trigo e ranceia: no calor da Malásia, dura cerca de 2 meses aberta.'], ['Uso', 'Use nos cartões Roti e Pão (Integral).']] },
  { id: 'farinhapao', nome: 'Farinha para pão', en: 'bread flour', ms: 'tepung roti', cat: 'Carboidratos', n: 'farinha', def: 100, max: 2000, r: 'pnnn', p: 'C', ben: 'Pão caseiro', obs: 'Misturar com atta 60/40', freq: 'diário', prep: [['Uso', 'Use no cartão Pão: escolha Integral para a mistura 60/40 com atta.']] },
  { id: 'batatadoce', nome: 'Batata-doce', en: 'sweet potato', ms: 'ubi keledek', cat: 'Carboidratos', n: { kcal: 86, carb: 20.1, sugar: 4.2, prot: 1.57, fat: 0.05, fiber: 3, na: 55, ca: 30, fe: 0.61, mg: 25, p: 47, k: 337, zn: 0.3, mn: 0.26, b6: 0.21, fol: 11 }, y: 0.85, yl: 'Com casca', def: 200, max: 1500, u: [250, 'batata-doce média', 'batatas-doces médias'], r: 'appa', p: 'C', ben: 'Fibra e potássio', obs: '', freq: 'semanal',
    prep: 'casca', mais: [['Descascar ou não', 'A casca é comestível e tem fibra: se for comer com casca, escolha “Peso comestível” e escove bem.'], ['Cozinhar', 'Vapor ou água por 20 a 25 minutos em pedaços de 4 cm, ou forno a 200 °C por 40 minutos inteira (furada com garfo).']] },
  { id: 'batata', nome: 'Batata', en: 'potato', ms: 'ubi kentang', cat: 'Carboidratos', n: 'batata', y: 0.85, yl: 'Com casca', def: 200, max: 1500, u: [170, 'batata média', 'batatas médias'], r: 'nppn', p: 'C', ben: 'Potássio', obs: 'Fora da regra de saúde do Julio (sem aloo)', freq: 'ocasional',
    prep: 'casca', mais: [['Brotos', 'Tire olhos e partes verdes: a parte verde amarga e faz mal.'], ['Escurecer', 'Descascada, deixe na água fria até a hora de cozinhar.']] },
  { id: 'mandioca', nome: 'Mandioca', en: 'cassava', ms: 'ubi kayu', cat: 'Carboidratos', n: 'mandioca', y: 0.75, yl: 'Com casca', def: 200, max: 2000, r: 'nppn', p: 'C', ben: 'Energia', obs: 'Congelada já vem limpa', freq: 'ocasional',
    prep: [['Descascar', 'Corte em toras de 8 cm, faça um talho na casca até a parte branca e solte a casca grossa com a ponta da faca, como quem tira uma luva.'], ['Fio', 'Abra ao meio e tire o fio duro do centro.'], ['Cozinhar', 'Pressão por 15 minutos depois do apito, até desmanchar no garfo.']] },
  { id: 'milho', nome: 'Milho verde', en: 'sweet corn', ms: 'jagung manis', cat: 'Carboidratos', n: 'milho', y: 0.4, yl: 'Na espiga', def: 300, max: 1500, u: [300, 'espiga', 'espigas'], r: 'nppa', p: 'C', ben: 'Fibra', obs: '', freq: 'semanal',
    prep: [['Limpar', 'Tire a palha e os cabelos; esfregue com um pano úmido os que grudarem.'], ['Cozinhar', 'Água fervente sem sal (o sal endurece o grão) por 10 a 15 minutos, ou vapor.'], ['Debulhar', 'Espiga em pé sobre um prato fundo, faca rente ao sabugo de cima para baixo.']] },
  { id: 'macarraointegral', nome: 'Macarrão integral', en: 'wholemeal pasta', ms: 'pasta gandum penuh', cat: 'Carboidratos', n: { kcal: 352, carb: 75, sugar: 2.7, prot: 13.9, fat: 2.5, sat: 0.45, fiber: 9.2, na: 6, ca: 40, fe: 3.6, mg: 143, p: 258, k: 215, zn: 2.4, mn: 3.1, b1: 0.49, b3: 5.1 }, cz: 2.4, czl: 'Cozido', def: 80, max: 1000, r: 'nppn', p: 'C', ben: 'Fibra', obs: 'Pesar seco', freq: '2 vezes por semana',
    prep: [['Água', '1 litro de água por 100 g de massa, fervendo forte antes de pôr a massa.'], ['Ponto', 'Prove 2 minutos antes do tempo da embalagem: al dente sobe menos a glicose.']] },
  { id: 'paointegral', nome: 'Pão integral com sementes', en: 'wholegrain seed bread', ms: 'roti bijirin', cat: 'Carboidratos', n: { kcal: 265, carb: 43, sugar: 5, prot: 11, fat: 5.5, sat: 0.9, fiber: 7, na: 450, ca: 100, fe: 2.5, mg: 75, p: 200, k: 250, zn: 1.6 }, def: 80, max: 800, u: [40, 'fatia', 'fatias'], r: 'pnap', p: 'C', ben: 'Fibra', obs: 'Caseiro é melhor e mais barato (cartão Pão)', freq: 'diário', prep: [['Fatiar', 'Pão caseiro fatia melhor frio: espere esfriar 1 hora antes de cortar.'], ['Congelar', 'Fatie e congele em saco: tire só as fatias do dia e torre direto.']] },

  /* ---------- Verduras e legumes ---------- */
  { id: 'brocolis', nome: 'Brócolis', en: 'broccoli', ms: 'brokoli', cat: 'Verduras e legumes', n: 'brocolis', y: 0.75, yl: 'Com talo', def: 150, max: 1000, u: [350, 'maço', 'maços'], r: 'nppn', p: 'V', ben: 'Fibra, potássio, folato e vitamina C', obs: 'Barato na Mydin', freq: 'diário',
    prep: [['Floretes', 'Corte os floretes rente ao talo grosso. Descasque o talo com o descascador e fatie: é comestível e doce.'], ['Lavar', 'Molho de 10 minutos em água com 1 colher de sopa de sal ou vinagre: saem os bichinhos de dentro dos floretes. Enxágue.'], ['Cozinhar', 'Vapor por 4 a 5 minutos, até ficar verde-vivo e ainda firme.']] },
  { id: 'espinafre', nome: 'Espinafre', en: 'spinach', ms: 'bayam', cat: 'Verduras e legumes', n: 'palak', y: 0.8, yl: 'Maço com talos', def: 150, max: 1000, u: [250, 'maço', 'maços'], r: 'nppn', p: 'V', ben: 'Ferro, folato e magnésio', obs: '', freq: 'diário',
    prep: 'folha', mais: [['Murchar', 'Encolhe muito: 250 g crus viram cerca de 1 xícara cozido. Refogue por 2 minutos ou branqueie 1 minuto.']] },
  { id: 'couveflor', nome: 'Couve-flor', en: 'cauliflower', ms: 'kubis bunga', cat: 'Verduras e legumes', n: { kcal: 25, carb: 4.97, sugar: 1.9, prot: 1.92, fat: 0.28, fiber: 2, na: 30, ca: 22, fe: 0.42, mg: 15, p: 44, k: 299, zn: 0.27, b6: 0.18, fol: 57 }, y: 0.6, yl: 'Cabeça inteira', def: 150, max: 1500, u: [600, 'cabeça', 'cabeças'], r: 'nppn', p: 'V', ben: 'Fibra', obs: '', freq: 'semanal',
    prep: [['Folhas e talo', 'Tire as folhas de fora e corte o talo central em cone; os floretes se soltam.'], ['Lavar', 'Molho de 10 minutos em água com sal e enxágue.'], ['Cozinhar', 'Vapor por 6 a 8 minutos ou forno a 220 °C por 20 minutos.']] },
  { id: 'cenoura', nome: 'Cenoura', en: 'carrot', ms: 'lobak merah', cat: 'Verduras e legumes', n: 'cenoura', y: 0.9, yl: 'Com casca e pontas', def: 100, max: 1000, u: [80, 'cenoura média', 'cenouras médias'], r: 'appa', p: 'V', ben: 'Vitamina A e fibra', obs: '', freq: 'diário',
    prep: 'casca', mais: [['Descascar', 'Raspe com o descascador e corte as duas pontas. Nova e bem escovada, pode ir com casca.'], ['Cortar', 'Palitos para lanche, rodelas finas para refogado, ralada para salada.']] },
  { id: 'quiabo', nome: 'Quiabo', en: 'okra', ms: 'bendi', cat: 'Verduras e legumes', n: { kcal: 33, carb: 7.45, sugar: 1.48, prot: 1.93, fat: 0.19, fiber: 3.2, na: 7, ca: 82, fe: 0.62, mg: 57, p: 61, k: 299, zn: 0.58, fol: 60 }, y: 0.9, yl: 'Com as pontas', def: 150, max: 1000, r: 'nppn', p: 'V', ben: 'Fibra', obs: '', freq: 'semanal',
    prep: [['Lavar e secar', 'Lave inteiro e seque muito bem ANTES de cortar: quiabo molhado e cortado solta a baba.'], ['Cortar', 'Tire o cabinho e a pontinha; rodelas de 1 cm.'], ['Sem baba', 'Refogue em fogo alto sem tampa, ou junte 1 colher de chá de limão.']] },
  { id: 'kacangpanjang', nome: 'Vagem comprida (feijão-de-corda)', en: 'long beans', ms: 'kacang panjang', cat: 'Verduras e legumes', n: { kcal: 47, carb: 8.35, sugar: 1.5, prot: 2.8, fat: 0.4, fiber: 2.5, na: 4, ca: 50, fe: 0.47, mg: 44, p: 59, k: 240, zn: 0.37, fol: 62 }, y: 0.95, yl: 'Com as pontas', def: 150, max: 1000, u: [250, 'maço', 'maços'], r: 'nppn', p: 'V', ben: 'Fibra', obs: '', freq: 'semanal',
    prep: [['Pontas', 'Junte o maço, alinhe e corte as duas pontas de uma vez.'], ['Cortar', 'Pedaços de 4 cm. Lave depois de cortar e escorra.'], ['Cozinhar', 'Refogado em fogo alto por 4 a 5 minutos: fica verde e crocante.']] },
  { id: 'tomate', nome: 'Tomate', en: 'tomato', ms: 'tomato', cat: 'Verduras e legumes', n: 'tomate', y: 0.95, yl: 'Com o cabinho', def: 100, max: 1000, u: [120, 'tomate médio', 'tomates médios'], r: 'appn', p: 'V', ben: 'Potássio e vitamina C', obs: '', freq: 'diário',
    prep: 'casca', mais: [['Cabinho', 'Tire o miolo duro do cabinho com a ponta da faca em cone.'], ['Sem pele', 'Para molho: corte um X no fundo, 30 segundos em água fervendo, depois água gelada; a pele sai com a mão.'], ['Sementes', 'Para salada sem água: corte em 4 e passe o dedo para tirar as sementes.']] },
  { id: 'pepino', nome: 'Pepino', en: 'cucumber', ms: 'timun', cat: 'Verduras e legumes', n: 'pepino', y: 0.9, yl: 'Inteiro', def: 100, max: 1000, u: [250, 'pepino', 'pepinos'], r: 'appa', p: 'V', ben: 'Hidratação', obs: '', freq: 'diário',
    prep: 'casca', mais: [['Pontas', 'Corte as pontas. Se amargar, esfregue a ponta cortada no pepino em círculos até sair uma espuma branca e descarte.'], ['Casca', 'Pode comer com casca (fibra). Se for encerado, descasque em listras.']] },
  { id: 'alface', nome: 'Alface', en: 'lettuce', ms: 'daun salad', cat: 'Verduras e legumes', n: 'alface', y: 0.85, yl: 'Pé inteiro', def: 50, max: 500, u: [300, 'pé', 'pés'], r: 'appn', p: 'V', ben: 'Volume com poucas calorias', obs: '', freq: 'diário', prep: 'folha' },
  { id: 'bokchoy', nome: 'Couve chinesa (bok choy)', en: 'bok choy', ms: 'sawi', cat: 'Verduras e legumes', n: { kcal: 13, carb: 2.18, sugar: 1.18, prot: 1.5, fat: 0.2, fiber: 1, na: 65, ca: 105, fe: 0.8, mg: 19, p: 37, k: 252, zn: 0.19, fol: 66 }, y: 0.9, yl: 'Com a base', def: 150, max: 1000, u: [250, 'maço', 'maços'], r: 'nppn', p: 'V', ben: 'Cálcio e folato', obs: '', freq: 'semanal',
    prep: [['Abrir', 'Corte a base e separe as folhas: a terra fica presa entre elas, perto do talo.'], ['Lavar', 'Molho em água fria por 5 minutos, mexendo, e enxágue folha a folha.'], ['Cozinhar', 'Talos 1 minuto antes das folhas; tudo em 3 minutos no alho.']] },
  { id: 'kailan', nome: 'Kailan (brócolis chinês)', en: 'Chinese kale', ms: 'kailan', cat: 'Verduras e legumes', n: { kcal: 22, carb: 3.8, sugar: 0.8, prot: 1.1, fat: 0.7, fiber: 2.5, na: 7, ca: 100, fe: 0.6, mg: 18, p: 41, k: 261, fol: 99 }, y: 0.85, yl: 'Com os talos grossos', def: 150, max: 1000, u: [250, 'maço', 'maços'], r: 'nppn', p: 'V', ben: 'Cálcio e vitamina C', obs: '', freq: 'semanal',
    prep: [['Talo', 'Descasque a parte grossa do talo com o descascador; corte em diagonal.'], ['Lavar', 'Lave folha a folha.'], ['Cozinhar', 'Branqueie 1 minuto em água fervendo e passe no alho e no shoyu (pouco).']] },
  { id: 'kangkung', nome: 'Kangkung (espinafre-d’água)', en: 'water spinach', ms: 'kangkung', cat: 'Verduras e legumes', n: { kcal: 19, carb: 3.14, prot: 2.6, fat: 0.2, fiber: 2.1, na: 113, ca: 77, fe: 1.67, mg: 71, p: 39, k: 312, zn: 0.18, fol: 57 }, y: 0.7, yl: 'Maço com talos duros', def: 150, max: 1000, u: [300, 'maço', 'maços'], r: 'nppn', p: 'V', ben: 'Ferro e potássio', obs: '', freq: 'semanal',
    prep: [['Quebrar', 'Quebre com a mão em pedaços de 6 cm: onde não quebra fácil (a base), descarte.'], ['Lavar', 'Molho de 10 minutos e enxágue: cresce na água e traz lama.'], ['Cozinhar', 'Fogo bem alto, 2 minutos. Talos primeiro.']] },
  { id: 'pimentao', nome: 'Pimentão', en: 'bell pepper', ms: 'lada benggala', cat: 'Verduras e legumes', n: 'pimentao', y: 0.82, yl: 'Inteiro', def: 100, max: 1000, u: [160, 'pimentão', 'pimentões'], r: 'appn', p: 'V', ben: 'Vitamina C', obs: '', freq: 'semanal',
    prep: 'casca', mais: [['Sementes', 'Corte a tampa com o cabo, abra ao meio e tire as sementes e as nervuras brancas (amargam).'], ['Pele', 'Para tirar a pele: forno a 230 °C até tostar, 10 minutos num pote tampado, e ela sai com os dedos.']] },
  { id: 'abobrinha', nome: 'Abobrinha', en: 'zucchini', ms: 'zucchini', cat: 'Verduras e legumes', n: 'abobrinha', y: 0.95, yl: 'Com as pontas', def: 150, max: 1000, u: [200, 'abobrinha média', 'abobrinhas médias'], r: 'nppn', p: 'V', ben: 'Poucas calorias', obs: '', freq: 'semanal', prep: 'casca', mais: [['Cortar', 'Pontas fora; casca fica. Meia-lua de 1 cm. Sal só no fim: ela solta água.']] },
  { id: 'berinjela', nome: 'Berinjela', en: 'eggplant', ms: 'terung', cat: 'Verduras e legumes', n: 'berinjela', y: 0.9, yl: 'Com o cabo', def: 150, max: 1000, u: [250, 'berinjela', 'berinjelas'], r: 'nppn', p: 'V', ben: 'Fibra', obs: '', freq: 'semanal', prep: 'casca', mais: [['Escurecer', 'Corte só na hora: escurece rápido. Se for demorar, água com limão.'], ['Óleo', 'Berinjela bebe óleo: asse no forno ou na air fryer, pincelando, em vez de fritar.']] },
  { id: 'repolho', nome: 'Repolho', en: 'cabbage', ms: 'kubis', cat: 'Verduras e legumes', n: 'repolho', y: 0.85, yl: 'Cabeça inteira', def: 100, max: 1500, u: [900, 'cabeça', 'cabeças'], r: 'nppn', p: 'V', ben: 'Fibra e vitamina C', obs: '', freq: 'semanal', prep: [['Folhas de fora', 'Tire as 2 primeiras folhas e corte em 4, tirando o miolo duro.'], ['Fatiar', 'Fatie bem fino com faca afiada; lave depois de fatiar e escorra.']] },
  { id: 'beterraba', nome: 'Beterraba', en: 'beetroot', ms: 'ubi bit', cat: 'Verduras e legumes', n: { kcal: 43, carb: 9.56, sugar: 6.76, prot: 1.61, fat: 0.17, fiber: 2.8, na: 78, ca: 16, fe: 0.8, mg: 23, p: 40, k: 325, zn: 0.35, mn: 0.33, fol: 109 }, y: 0.8, yl: 'Com casca e folhas', def: 100, max: 1000, u: [150, 'beterraba média', 'beterrabas médias'], r: 'nppn', p: 'V', ben: 'Folato e potássio', obs: '', freq: 'semanal',
    prep: [['Cozinhar com casca', 'Cozinhe inteira e com casca (pressão 15 minutos): não perde cor nem sabor.'], ['Descascar', 'Depois de cozida, a casca sai esfregando com papel-toalha. Use luva: mancha as mãos.']] },
  { id: 'abobora', nome: 'Abóbora', en: 'pumpkin', ms: 'labu', cat: 'Verduras e legumes', n: { kcal: 26, carb: 6.5, sugar: 2.76, prot: 1, fat: 0.1, fiber: 0.5, na: 1, ca: 21, fe: 0.8, mg: 12, p: 44, k: 340, zn: 0.32, fol: 16 }, y: 0.7, yl: 'Com casca e sementes', def: 150, max: 1500, r: 'nppn', p: 'V', ben: 'Vitamina A', obs: '', freq: 'semanal',
    prep: [['Sementes', 'Abra ao meio e raspe as sementes e os fiapos com uma colher. As sementes lavadas e torradas viram semente de abóbora.'], ['Casca', 'Fatias em meia-lua e descasque cada fatia deitada na tábua: é mais seguro.'], ['Cozinhar', 'Vapor por 12 minutos ou forno a 200 °C por 25 minutos.']] },
  { id: 'ervilha', nome: 'Ervilha (congelada)', en: 'green peas', ms: 'kacang pis', cat: 'Verduras e legumes', n: 'ervilha', def: 80, max: 1000, r: 'nppn', p: 'VC', ben: 'Fibra e proteína', obs: '', freq: 'semanal', prep: [['Congelada', 'Não precisa descongelar: vai direto ao refogado nos últimos 4 minutos.']] },
  { id: 'cogumelo', nome: 'Cogumelo', en: 'mushroom', ms: 'cendawan', cat: 'Verduras e legumes', n: 'cogumelo', y: 0.97, yl: 'Com o pé', def: 100, max: 1000, u: [200, 'bandeja', 'bandejas'], r: 'appn', p: 'V', ben: 'Sabor com poucas calorias', obs: '', freq: 'semanal',
    prep: [['Limpar', 'Não deixe de molho (encharca). Limpe com papel-toalha úmido ou passe rápido na água e seque na hora.'], ['Pé', 'Corte a pontinha seca do pé. Shiitake: o pé é duro, tire inteiro.'], ['Dourar', 'Frigideira quente, sem mexer por 3 minutos, sal só no fim.']] },
  { id: 'lobak', nome: 'Rabanete branco (lobak)', en: 'daikon', ms: 'lobak putih', cat: 'Verduras e legumes', n: { kcal: 18, carb: 4.1, sugar: 2.5, prot: 0.6, fat: 0.1, fiber: 1.6, na: 21, ca: 27, fe: 0.4, mg: 16, p: 23, k: 227, fol: 28 }, y: 0.85, yl: 'Com casca', def: 100, max: 1000, r: 'nppn', p: 'V', ben: 'Poucas calorias', obs: '', freq: 'ocasional', prep: 'casca', mais: [['Descascar', 'Descasque com o descascador; rodelas na sopa ou ralado no tempero.']] },

  /* ---------- Frutas ---------- */
  { id: 'banana', nome: 'Banana', en: 'banana', ms: 'pisang', cat: 'Frutas', n: { kcal: 89, carb: 22.8, sugar: 12.2, prot: 1.09, fat: 0.33, sat: 0.11, fiber: 2.6, na: 1, ca: 5, fe: 0.26, mg: 27, p: 22, k: 358, zn: 0.15, mn: 0.27, b6: 0.37, fol: 20 }, y: 0.64, yl: 'Com casca', def: 120, max: 1000, u: [120, 'banana média', 'bananas médias'], r: 'pnnp', p: 'C', ben: 'Potássio', obs: '', freq: 'diário',
    prep: [['Descascar', 'Quebre a ponta do cabo e puxe a casca em tiras. Tire os fios grudados (são comestíveis, mas incomodam).'], ['Ponto', 'Casca com pintinhas: mais doce. Verde-amarela: menos açúcar e mais amido resistente.']] },
  { id: 'goiaba', nome: 'Goiaba', en: 'guava', ms: 'jambu batu', cat: 'Frutas', n: { kcal: 68, carb: 14.3, sugar: 8.9, prot: 2.55, fat: 0.95, sat: 0.27, fiber: 5.4, na: 2, ca: 18, fe: 0.26, mg: 22, p: 40, k: 417, zn: 0.23, mn: 0.15, b6: 0.11, fol: 49 }, y: 0.9, yl: 'Inteira', def: 150, max: 1000, u: [250, 'goiaba', 'goiabas'], r: 'pnap', p: 'C', ben: 'Vitamina C e fibra', obs: 'Ótima para absorver ferro', freq: 'diário',
    prep: 'casca', mais: [['Pontas', 'Corte a coroa e o cabinho. A casca é comestível.'], ['Sementes', 'As sementes são comestíveis. Para tirar: corte em 4 e raspe o miolo com colher (sai uns 10% do peso).'], ['Ferro', 'Coma junto da refeição com feijão, dal ou carne: a vitamina C ajuda a absorver o ferro.']] },
  { id: 'mamao', nome: 'Mamão', en: 'papaya', ms: 'betik', cat: 'Frutas', n: { kcal: 43, carb: 10.8, sugar: 7.8, prot: 0.47, fat: 0.26, fiber: 1.7, na: 8, ca: 20, fe: 0.25, mg: 21, p: 10, k: 182, zn: 0.08, fol: 37 }, y: 0.67, yl: 'Com casca e sementes', def: 200, max: 2000, u: [1000, 'mamão médio', 'mamões médios'], r: 'pnnp', p: 'C', ben: 'Fibra e vitamina C', obs: '', freq: 'diário',
    prep: 'casca', mais: [['Sementes', 'Corte ao meio no comprido e raspe as sementes pretas com uma colher.'], ['Casca', 'Corte em fatias e passe a faca entre a polpa e a casca, ou coma de colher direto da metade.'], ['Ponto', 'Cede um pouco ao apertar e tem a casca mais amarela que verde.']] },
  { id: 'uva', nome: 'Uva', en: 'grape', ms: 'anggur', cat: 'Frutas', n: { kcal: 69, carb: 18.1, sugar: 15.5, prot: 0.72, fat: 0.16, fiber: 0.9, na: 2, ca: 10, fe: 0.36, mg: 7, p: 20, k: 191, zn: 0.07 }, y: 0.97, yl: 'No cacho', def: 100, max: 1000, r: 'pnnp', p: 'C', ben: 'Antioxidantes', obs: 'Porção de cerca de 100 g', freq: 'semanal',
    prep: [['Lavar', 'Lave no cacho só na hora de comer, 5 minutos de molho em água com 1 colher de bicarbonato e enxágue.'], ['Crianças', 'Para os pequenos, corte as uvas ao meio no comprido: uva inteira pode engasgar.']] },
  { id: 'maca', nome: 'Maçã', en: 'apple', ms: 'epal', cat: 'Frutas', n: { kcal: 52, carb: 13.8, sugar: 10.4, prot: 0.26, fat: 0.17, fiber: 2.4, na: 1, ca: 6, fe: 0.12, mg: 5, p: 11, k: 107, zn: 0.04 }, y: 0.9, yl: 'Inteira (com o miolo)', def: 150, max: 1000, u: [180, 'maçã média', 'maçãs médias'], r: 'pnnp', p: 'C', ben: 'Fibra', obs: '', freq: 'semanal',
    prep: 'casca', mais: [['Miolo', 'Corte em 4 de cima para baixo e tire o miolo com as sementes num corte em V. A casca fica: é onde está a fibra.'], ['Escurecer', 'Fatiada para levar: pingue limão.']] },
  { id: 'pera', nome: 'Pera', en: 'pear', ms: 'pear', cat: 'Frutas', n: { kcal: 57, carb: 15.2, sugar: 9.8, prot: 0.36, fat: 0.14, fiber: 3.1, na: 1, ca: 9, fe: 0.18, mg: 7, p: 12, k: 116, zn: 0.1 }, y: 0.9, yl: 'Inteira (com o miolo)', def: 150, max: 1000, u: [180, 'pera média', 'peras médias'], r: 'pnnp', p: 'C', ben: 'Fibra', obs: '', freq: 'semanal', prep: 'casca', mais: [['Miolo', 'Corte ao meio, tire o miolo com a ponta de uma colher de chá e o fio duro até o cabo.']] },
  { id: 'laranja', nome: 'Laranja', en: 'orange', ms: 'oren', cat: 'Frutas', n: { kcal: 47, carb: 11.8, sugar: 9.4, prot: 0.94, fat: 0.12, fiber: 2.4, na: 0, ca: 40, fe: 0.1, mg: 10, p: 14, k: 181, zn: 0.07, fol: 30 }, y: 0.73, yl: 'Com casca', def: 150, max: 1000, u: [200, 'laranja', 'laranjas'], r: 'pnap', p: 'C', ben: 'Vitamina C', obs: 'Fruta inteira, não suco', freq: 'semanal',
    prep: 'casca', mais: [['Descascar', 'Corte as duas tampas e tire a casca de cima para baixo com a faca, levando a parte branca.'], ['Gomos', 'Coma os gomos com a película: é ela que tem a fibra que o suco perde.']] },
  { id: 'tangerina', nome: 'Tangerina', en: 'mandarin', ms: 'limau mandarin', cat: 'Frutas', n: { kcal: 53, carb: 13.3, sugar: 10.6, prot: 0.81, fat: 0.31, fiber: 1.8, na: 2, ca: 37, fe: 0.15, mg: 12, p: 20, k: 166, fol: 16 }, y: 0.74, yl: 'Com casca', def: 100, max: 1000, u: [120, 'tangerina', 'tangerinas'], r: 'pnnp', p: 'C', ben: 'Vitamina C', obs: 'Muita no Ano Novo Chinês', freq: 'semanal', prep: [['Descascar', 'Com a mão, a partir do cabinho. Tire as sementes ao comer.']] },
  { id: 'pitaya', nome: 'Pitaya', en: 'dragon fruit', ms: 'buah naga', cat: 'Frutas', n: { kcal: 60, carb: 13, sugar: 8, prot: 1.2, fat: 0.4, fiber: 3, na: 0, ca: 18, fe: 0.74, mg: 40, p: 22, k: 268 }, y: 0.68, yl: 'Com casca', def: 150, max: 1000, u: [400, 'pitaya', 'pitayas'], r: 'pnnp', p: 'C', ben: 'Fibra e magnésio', obs: '', freq: 'semanal',
    prep: [['Abrir', 'Corte ao meio no comprido. Coma de colher ou passe a faca rente à casca e vire a polpa inteira.'], ['Sementes', 'As sementinhas pretas são comestíveis.'], ['Aviso', 'A vermelha deixa a urina e as fezes avermelhadas por um dia: é normal, não é sangue.']] },
  { id: 'melancia', nome: 'Melancia', en: 'watermelon', ms: 'tembikai', cat: 'Frutas', n: { kcal: 30, carb: 7.55, sugar: 6.2, prot: 0.61, fat: 0.15, fiber: 0.4, na: 1, ca: 7, fe: 0.24, mg: 10, p: 11, k: 112, zn: 0.1 }, y: 0.55, yl: 'Com casca', def: 250, max: 3000, u: [1000, 'fatia grande', 'fatias grandes'], r: 'pnnp', p: 'C', ben: 'Hidratação', obs: '', freq: 'semanal',
    prep: 'casca', mais: [['Cortar', 'Corte as duas pontas, deixe em pé e tire a casca verde e a parte branca em faixas de cima para baixo. Depois, cubos.'], ['Guardar', 'Cortada, até 3 dias na geladeira em pote fechado.']] },
  { id: 'abacaxi', nome: 'Abacaxi', en: 'pineapple', ms: 'nanas', cat: 'Frutas', n: { kcal: 50, carb: 13.1, sugar: 9.9, prot: 0.54, fat: 0.12, fiber: 1.4, na: 1, ca: 13, fe: 0.29, mg: 12, p: 8, k: 109, mn: 0.93, fol: 18 }, y: 0.5, yl: 'Com casca e coroa', def: 150, max: 2000, u: [1200, 'abacaxi', 'abacaxis'], r: 'pnap', p: 'C', ben: 'Vitamina C e manganês', obs: '', freq: 'semanal',
    prep: [['Casca', 'Corte a coroa e a base, deixe em pé e tire a casca em faixas. Os “olhos” que sobrarem saem num corte em V em espiral.'], ['Miolo', 'Corte em 4 no comprido e tire o miolo duro do centro.']] },
  { id: 'manga', nome: 'Manga', en: 'mango', ms: 'mangga', cat: 'Frutas', n: { kcal: 60, carb: 15, sugar: 13.7, prot: 0.82, fat: 0.38, fiber: 1.6, na: 1, ca: 11, fe: 0.16, mg: 10, p: 14, k: 168, zn: 0.09, fol: 43 }, y: 0.68, yl: 'Com casca e caroço', def: 150, max: 1000, u: [300, 'manga', 'mangas'], r: 'pnnp', p: 'C', ben: 'Vitamina A e C', obs: '', freq: 'semanal',
    prep: [['Bochechas', 'Corte as duas “bochechas” rente ao caroço achatado.'], ['Ouriço', 'Risque a polpa em quadradinhos até a casca, sem furar, e vire do avesso: os cubos saltam.']] },
  { id: 'melao', nome: 'Melão', en: 'rockmelon', ms: 'tembikai susu', cat: 'Frutas', n: { kcal: 34, carb: 8.16, sugar: 7.86, prot: 0.84, fat: 0.19, fiber: 0.9, na: 16, ca: 9, fe: 0.21, mg: 12, p: 15, k: 267, fol: 21 }, y: 0.52, yl: 'Com casca e sementes', def: 200, max: 2000, u: [1500, 'melão', 'melões'], r: 'pnnp', p: 'C', ben: 'Potássio e hidratação', obs: '', freq: 'semanal',
    prep: 'casca', mais: [['Sementes', 'Corte ao meio e raspe as sementes com a colher.'], ['Casca', 'Fatias em meia-lua e passe a faca rente à casca.']] },
  { id: 'kiwi', nome: 'Kiwi', en: 'kiwi', ms: 'kiwi', cat: 'Frutas', n: { kcal: 61, carb: 14.7, sugar: 9, prot: 1.14, fat: 0.52, fiber: 3, na: 3, ca: 34, fe: 0.31, mg: 17, p: 34, k: 312, zn: 0.14, fol: 25 }, y: 0.86, yl: 'Com casca', def: 75, max: 600, u: [75, 'kiwi', 'kiwis'], r: 'pnnp', p: 'C', ben: 'Vitamina C e fibra', obs: '', freq: 'semanal', prep: [['Colher', 'Corte ao meio e coma de colher, ou tire as tampas e passe uma colher entre a casca e a polpa, girando.']] },
  { id: 'morango', nome: 'Morango', en: 'strawberry', ms: 'strawberi', cat: 'Frutas', n: { kcal: 32, carb: 7.68, sugar: 4.89, prot: 0.67, fat: 0.3, fiber: 2, na: 1, ca: 16, fe: 0.41, mg: 13, p: 24, k: 153, mn: 0.39, fol: 24 }, y: 0.94, yl: 'Com as folhinhas', def: 150, max: 1000, u: [250, 'caixinha', 'caixinhas'], r: 'pnnp', p: 'C', ben: 'Vitamina C', obs: 'Os de Cameron Highlands são locais', freq: 'ocasional',
    prep: [['Lavar com as folhas', 'Lave antes de tirar as folhinhas (senão entra água e ele fica aguado): 5 minutos em água com vinagre, enxágue.'], ['Folhas', 'Tire as folhas com a ponta da faca girando, só na hora de comer.']] },
  { id: 'rambutan', nome: 'Rambutan', en: 'rambutan', ms: 'rambutan', cat: 'Frutas', n: { kcal: 82, carb: 20.9, sugar: 15, prot: 0.65, fat: 0.21, fiber: 0.9, na: 11, ca: 22, fe: 0.35, mg: 7, p: 9, k: 42, mn: 0.34 }, y: 0.45, yl: 'Com casca e caroço', def: 150, max: 1000, u: [35, 'rambutan', 'rambutans'], r: 'pnnp', p: 'C', ben: 'Fruta da estação', obs: '', freq: 'ocasional',
    prep: [['Abrir', 'Risque a casca pelo meio com a unha ou a faca e torça: a fruta sai inteira.'], ['Caroço', 'Morda em volta do caroço e descarte-o com a película dura que gruda nele.']] },
  { id: 'jaca', nome: 'Jaca (bagos)', en: 'jackfruit', ms: 'nangka', cat: 'Frutas', n: { kcal: 95, carb: 23.2, sugar: 19.1, prot: 1.72, fat: 0.64, fiber: 1.5, na: 2, ca: 24, fe: 0.23, mg: 29, p: 21, k: 448, b6: 0.33, fol: 24 }, y: 0.7, yl: 'Bagos com caroço', def: 100, max: 1000, u: [25, 'bago', 'bagos'], r: 'pnnp', p: 'C', ben: 'Potássio', obs: 'Compre os bagos limpos na bandeja', freq: 'ocasional', prep: [['Caroço', 'Abra o bago com os dedos e tire o caroço. O caroço cozido na pressão por 15 minutos também se come.']] },
  { id: 'tamara', nome: 'Tâmara', en: 'dates', ms: 'kurma', cat: 'Frutas', n: { kcal: 277, carb: 75, sugar: 66.5, prot: 1.81, fat: 0.15, fiber: 6.7, na: 1, ca: 64, fe: 0.9, mg: 54, p: 62, k: 696, cu: 0.36, b6: 0.25 }, y: 0.9, yl: 'Com caroço', def: 30, max: 300, u: [15, 'tâmara', 'tâmaras'], r: 'pnnp', p: 'C', ben: 'Potássio e fibra', obs: 'Muito doce: 1 a 2 por vez', freq: 'ocasional', prep: [['Caroço', 'Abra no comprido com a ponta da faca e tire o caroço. Confira se não tem bichinho dentro.']] },
  { id: 'coco', nome: 'Coco fresco (polpa)', en: 'coconut flesh', ms: 'isi kelapa', cat: 'Frutas', n: { kcal: 354, carb: 15.2, sugar: 6.2, prot: 3.33, fat: 33.5, sat: 29.7, fiber: 9, na: 20, ca: 14, fe: 2.4, mg: 32, p: 113, k: 356, zn: 1.1, mn: 1.5 }, def: 30, max: 300, r: 'pnnp', p: 'G', ben: 'Fibra', obs: 'Gordura saturada: pouco', freq: 'ocasional', prep: [['Polpa', 'Na Malásia o coco já vem aberto: solte a polpa com uma colher de ponta.']] },

  /* ---------- Gorduras ---------- */
  { id: 'abacate', nome: 'Abacate', en: 'avocado', ms: 'avokado', cat: 'Gorduras', n: 'abacate', y: 0.7, yl: 'Com casca e caroço', def: 50, max: 600, u: [200, 'abacate', 'abacates'], r: 'paap', p: 'G', ben: 'Potássio e gordura boa', obs: 'Porção pequena', freq: 'semanal',
    prep: [['Abrir', 'Corte até o caroço em volta, torça as metades e tire o caroço com a colher.'], ['Escurecer', 'Guarde a metade que sobra COM o caroço, pingada de limão e embrulhada rente.'], ['Ponto', 'Cede um pouco ao apertar perto do cabo.']] },
  { id: 'azeite', nome: 'Azeite de oliva', en: 'olive oil', ms: 'minyak zaitun', cat: 'Gorduras', n: 'azeite', def: 5, max: 60, step: 1, u: [4.6, 'colher de chá (5 ml)', 'colheres de chá (5 ml)'], r: 'nppn', p: 'G', ben: 'Gordura boa', obs: '1 colher de chá por porção (Julio)', freq: 'diário', prep: [['Medir', 'Pese ou use colher-medida: “um fio” passa fácil de 15 ml.'], ['Uso', 'No prato pronto, cru, aproveita mais o sabor com menos quantidade.']] },
  { id: 'ghee', nome: 'Ghee', en: 'ghee', ms: 'minyak sapi', cat: 'Gorduras', n: 'ghee', def: 5, max: 60, step: 1, u: [4.5, 'colher de chá', 'colheres de chá'], r: 'appn', p: 'G', ben: 'Sabor', obs: 'Pouco', freq: 'moderado', prep: 'pronto' },
  { id: 'santan', nome: 'Leite de coco', en: 'coconut milk', ms: 'santan', cat: 'Gorduras', n: 'santan', def: 30, max: 400, u: [200, 'caixinha', 'caixinhas'], r: 'nppn', p: 'G', ben: 'Sabor (curry)', obs: 'Gordura saturada: pouco', freq: 'moderado', prep: [['Agitar', 'Agite a caixinha antes: a gordura sobe.'], ['Leve', 'Use metade de santan e metade de água: o curry fica cremoso com metade da gordura.']] },

  /* ---------- Sementes e castanhas ---------- */
  { id: 'linhaca', nome: 'Linhaça dourada', en: 'golden flaxseed', ms: 'biji rami emas', cat: 'Sementes e castanhas', n: { kcal: 534, carb: 28.9, sugar: 1.55, prot: 18.3, fat: 42.2, sat: 3.66, mono: 7.5, poly: 28.7, fiber: 27.3, na: 30, ca: 255, fe: 5.73, mg: 392, p: 642, k: 813, zn: 4.34, mn: 2.5, b1: 1.64 }, def: 10, max: 100, step: 1, u: [10, 'colher de sopa', 'colheres de sopa'], r: 'pnap', p: 'G', ben: 'Ômega-3 e fibra', obs: 'Moer antes de usar', freq: 'diário',
    prep: 'semente', mais: [['Moer', 'Moa no moedor de café ou liquidificador só o da semana: inteira, ela passa pelo intestino sem ser aproveitada.'], ['Água', 'Beba água junto: muita fibra sem água prende o intestino.']] },
  { id: 'chia', nome: 'Chia', en: 'chia seeds', ms: 'biji chia', cat: 'Sementes e castanhas', n: { kcal: 486, carb: 42.1, prot: 16.5, fat: 30.7, sat: 3.3, mono: 2.3, poly: 23.7, fiber: 34.4, na: 16, ca: 631, fe: 7.7, mg: 335, p: 860, k: 407, zn: 4.6 }, def: 10, max: 100, step: 1, u: [10, 'colher de sopa', 'colheres de sopa'], r: 'pnap', p: 'G', ben: 'Fibra e ômega-3', obs: '', freq: 'diário',
    prep: 'semente', mais: [['Hidratar', '1 colher de chia para 6 colheres de líquido, 15 minutos: vira gel. Seca, engolida com pouca água, pode entalar.']] },
  { id: 'abobora_sem', nome: 'Semente de abóbora', en: 'pumpkin seeds', ms: 'biji labu', cat: 'Sementes e castanhas', n: { kcal: 559, carb: 10.7, sugar: 1.4, prot: 30.2, fat: 49, sat: 8.7, mono: 16.2, poly: 21, fiber: 6, na: 7, ca: 46, fe: 8.8, mg: 592, p: 1233, k: 809, zn: 7.8, cu: 1.3, mn: 4.5 }, def: 15, max: 100, step: 1, u: [10, 'colher de sopa', 'colheres de sopa'], r: 'pnap', p: 'G', ben: 'Magnésio e zinco', obs: '', freq: 'diário', prep: 'semente', mais: [['Torrar', 'Frigideira seca, fogo médio, mexendo por 3 minutos, até estalar.']] },
  { id: 'gergelimpreto', nome: 'Gergelim preto', en: 'black sesame', ms: 'bijan hitam', cat: 'Sementes e castanhas', n: 'gergelim', def: 10, max: 100, step: 1, u: [9, 'colher de sopa', 'colheres de sopa'], r: 'pnap', p: 'G', ben: 'Cálcio', obs: '', freq: 'diário', prep: 'semente', mais: [['Torrar', 'Frigideira seca, 2 minutos, mexendo: o perfume sobe. Amassado no pilão, o corpo aproveita mais o cálcio.']] },
  { id: 'amendoim', nome: 'Amendoim', en: 'peanuts', ms: 'kacang tanah', cat: 'Sementes e castanhas', n: 'amendoim', y: 0.7, yl: 'Com casca', def: 25, max: 300, r: 'pnap', p: 'GP', ben: 'Proteína e gordura boa', obs: 'Porção de 20 a 30 g', freq: 'moderado', prep: 'semente', mais: [['Torrar', 'Forno a 180 °C por 12 minutos ou frigideira seca por 6, mexendo. Sem sal.'], ['Mofo', 'Grão escuro, murcho ou com cheiro de mofo vai fora: pode ter aflatoxina.']] },
  { id: 'pastaamendoim', nome: 'Pasta de amendoim integral', en: 'natural peanut butter', ms: 'mentega kacang asli', cat: 'Sementes e castanhas', n: { kcal: 588, carb: 20, sugar: 9, prot: 25, fat: 50, sat: 10, mono: 24, poly: 13, fiber: 6, na: 17, ca: 49, fe: 1.9, mg: 168, p: 335, k: 558, zn: 2.5, b3: 13 }, def: 16, max: 200, step: 1, u: [16, 'colher de sopa', 'colheres de sopa'], r: 'pnnp', p: 'GP', ben: 'Gordura boa', obs: 'Sem açúcar; crianças', freq: 'moderado', prep: [['Misturar', 'O óleo sobe: misture bem e guarde na geladeira de cabeça para baixo.'], ['Medir', 'Pese: uma “colher bem servida” passa fácil de 30 g.']] },
  { id: 'caju', nome: 'Castanha de caju', en: 'cashew nuts', ms: 'gajus', cat: 'Sementes e castanhas', n: { kcal: 553, carb: 30.2, sugar: 5.9, prot: 18.2, fat: 43.8, sat: 7.8, mono: 23.8, poly: 7.8, fiber: 3.3, na: 12, ca: 37, fe: 6.7, mg: 292, p: 593, k: 660, zn: 5.8, cu: 2.2 }, def: 20, max: 200, step: 1, r: 'pnnp', p: 'GP', ben: 'Magnésio e zinco', obs: 'Prefira sem sal', freq: 'moderado', prep: 'semente' },
  { id: 'amendoa', nome: 'Amêndoa', en: 'almonds', ms: 'badam', cat: 'Sementes e castanhas', n: { kcal: 579, carb: 21.6, sugar: 4.35, prot: 21.2, fat: 49.9, sat: 3.8, mono: 31.6, poly: 12.3, fiber: 12.5, na: 1, ca: 269, fe: 3.7, mg: 270, p: 481, k: 733, zn: 3.1 }, def: 20, max: 200, step: 1, u: [1.2, 'amêndoa', 'amêndoas'], r: 'pnnp', p: 'GP', ben: 'Vitamina E e fibra', obs: '', freq: 'moderado', prep: 'semente', mais: [['De molho', 'De molho na água por 8 horas e sem a pele: tradição indiana, fica mais fácil de digerir.']] },

  /* ---------- Temperos ---------- */
  { id: 'cebola', nome: 'Cebola', en: 'onion', ms: 'bawang besar', cat: 'Temperos', n: 'cebola', y: 0.9, yl: 'Com casca', def: 100, max: 1000, u: [150, 'cebola média', 'cebolas médias'], r: 'aaaa', p: '', ben: 'Sabor', obs: '', freq: 'diário', prep: [['Descascar', 'Corte as pontas, abra ao meio pela raiz e tire a casca e a primeira camada se estiver seca.'], ['Sem chorar', 'Faca bem afiada e cebola gelada: solta menos o gás que arde.']] },
  { id: 'alho', nome: 'Alho', en: 'garlic', ms: 'bawang putih', cat: 'Temperos', n: 'alho', y: 0.87, yl: 'Com casca', def: 10, max: 300, step: 1, u: [5, 'dente', 'dentes'], r: 'aaaa', p: '', ben: 'Sabor', obs: 'Comprar descascado no NSK', freq: 'diário', prep: [['Descascar', 'Amasse o dente com a lateral da faca: a casca solta sozinha.'], ['Guardar descascado', 'Descascado em pote seco na geladeira, até 1 semana. Em óleo, nunca fora da geladeira.']] },
  { id: 'gengibre', nome: 'Gengibre', en: 'ginger', ms: 'halia', cat: 'Temperos', n: 'gengibre', y: 0.85, yl: 'Com casca', def: 10, max: 300, step: 1, r: 'aaaa', p: '', ben: 'Digestão', obs: '', freq: 'diário', prep: [['Descascar', 'Raspe a casca com a borda de uma colher: sai fina e contorna os nós.'], ['Ralar', 'Congele em pedaços: rala congelado sem fiapos.']] },
  { id: 'limao', nome: 'Limão', en: 'lime', ms: 'limau', cat: 'Temperos', n: 'limao', y: 0.45, yl: 'Inteiro (rende suco)', def: 30, max: 500, u: [60, 'limão', 'limões'], r: 'aaaa', p: '', ben: 'Vitamina C', obs: 'Ajuda a absorver ferro', freq: 'diário', prep: [['Mais suco', 'Role o limão na bancada apertando com a mão antes de cortar.'], ['Cortar', 'Corte no comprido, ao lado do miolo: sai mais suco e menos semente.']] },
  { id: 'curcuma', nome: 'Cúrcuma (em pó)', en: 'turmeric', ms: 'kunyit', cat: 'Temperos', n: 'haldi', def: 2, max: 50, step: 1, u: [3, 'colher de chá', 'colheres de chá'], r: 'aaaa', p: '', ben: 'Sabor e cor', obs: 'Com pimenta-do-reino é melhor aproveitada', freq: 'diário', prep: [['Uso', 'Vai no óleo quente por 10 segundos, antes do líquido: no seco, queima e amarga.'], ['Mancha', 'Mancha tábua e unha: limpe com limão.']] },
  { id: 'vinagre', nome: 'Vinagre', en: 'vinegar', ms: 'cuka', cat: 'Temperos', n: 'vinagre', def: 15, max: 200, u: [15, 'colher de sopa', 'colheres de sopa'], r: 'aaaa', p: '', ben: 'Sabor sem calorias', obs: '', freq: 'livre', prep: [['Higienizar', '1 colher de sopa em 1 litro de água também serve para o molho de higienizar folhas.']] },

  /* ---------- Bebidas ---------- */
  { id: 'agua', nome: 'Água', en: 'water', ms: 'air', cat: 'Bebidas', n: {}, def: 500, max: 5000, step: 50, u: [250, 'copo', 'copos'], r: 'pppp', p: '', ben: 'Hidratação', obs: 'Julio 4 a 5 L por dia; Raquel 3 L', freq: 'diário', prep: [['Meta', 'Uma garrafa de 1 L marcada com horários ajuda a chegar na meta sem contar copos.'], ['Calor', 'No calor da Malásia, beba antes de sentir sede.']] },
  { id: 'cha', nome: 'Chá sem açúcar', en: 'unsweetened tea', ms: 'teh tanpa gula', cat: 'Bebidas', n: { kcal: 1, carb: 0.3, na: 3, k: 37, mg: 3, mn: 0.22 }, def: 250, max: 2000, step: 50, u: [250, 'xícara', 'xícaras'], r: 'pppp', p: '', ben: 'Hidratação', obs: 'Cafeína até as 16 h', freq: 'livre', prep: [['Pedir', 'Na mamak: “teh O kosong” (sem leite e sem açúcar).']] },
  { id: 'cafe', nome: 'Café sem açúcar', en: 'black coffee', ms: 'kopi O kosong', cat: 'Bebidas', n: { kcal: 2, carb: 0, prot: 0.12, fat: 0.02, na: 2, k: 49, mg: 3 }, def: 200, max: 1000, step: 50, u: [200, 'xícara', 'xícaras'], r: 'pnnp', p: '', ben: 'Ânimo', obs: 'Cafeína até as 16 h', freq: 'moderado', prep: [['Pedir', 'Na mamak: “kopi O kosong”. O kopi comum já vem com leite condensado.']] },
  { id: 'aguacoco', nome: 'Água de coco', en: 'coconut water', ms: 'air kelapa', cat: 'Bebidas', n: { kcal: 19, carb: 3.71, sugar: 2.61, prot: 0.72, fat: 0.2, fiber: 1.1, na: 105, ca: 24, mg: 25, p: 20, k: 250, mn: 0.14 }, def: 250, max: 1000, step: 50, u: [300, 'coco', 'cocos'], r: 'pnnp', p: 'C', ben: 'Potássio e hidratação', obs: '', freq: 'ocasional', prep: [['Natural', 'Prefira a do coco aberto na hora: a de caixinha costuma ter açúcar.']] }
];

/* alimentos-motor.js — cartão de alimento e aba Alimentos (app 3.8 · 2026-12-09)
   Cada alimento vira um cartão do motor v06 (dishOf + familyOf), com r.alim = true. Assim ele ganha de graça:
   régua de gramas, Renomear, Favorito, Notas, Categoria, Sugestão de quantidade, Planejamento (refeições e papel),
   tabela nutricional por gramas e Salvar no dia. Aqui ficam só o que é próprio do alimento:
   peso total × peso comestível, cru × pronto, preparo passo a passo, e a aba Receitas | Alimentos. */
(function () {
  const ALIM = window.ALIM || [], PREP = window.ALIM_PREP || {};
  const nutOf = f => typeof f.n === 'string' ? (NUT[f.n] || {}) : (f.n || {});
  const scale = (n, k) => { const o = {}; Object.keys(n).forEach(x => { o[x] = n[x] * k; }); return o; };
  const VERSO = {
    'Frutas': 'Gn 1.29: Deus deu ao homem toda árvore que dá fruto, para mantimento. Cada fruta é presente dele, recebido com ações de graças (1Tm 4.4,5).',
    'Verduras e legumes': 'Sl 104.14: ele faz crescer a erva para o serviço do homem, para que tire da terra o alimento.',
    'Proteínas': 'At 10.13-15 e 1Tm 4.4: tudo o que Deus criou é bom, e nada é recusável se é recebido com ações de graças.',
    'Leguminosas': 'Dn 1.12-16: Daniel e os amigos pediram legumes e água, e Deus os sustentou. A mesa simples também é cuidado dele.',
    'Laticínios': 'Pv 27.27: haverá leite de cabras para o teu sustento e para o sustento da tua casa.',
    'Carboidratos': 'Mt 6.11: o pão nosso de cada dia dá-nos hoje. O sustento diário vem da mão do Pai.',
    'Sementes e castanhas': 'Gn 1.11,12: a terra produziu erva que dá semente segundo a sua espécie, e viu Deus que isso era bom.',
    'Gorduras': 'Sl 104.15: o azeite que faz reluzir o rosto. Dom bom, usado com medida (Pv 25.16).',
    'Temperos': 'Cl 4.6: a vossa palavra seja sempre agradável, temperada com sal. Tempero dá graça ao que já é bom.',
    'Bebidas': 'Jo 4.13,14: quem beber da água que eu lhe der nunca mais terá sede. A água do corpo aponta para a água da vida.'
  };
  const PSETS = { V: ['Legumes e verduras'], L: ['Leguminosas'] };

  function steps(f) {
    const base = typeof f.prep === 'string' ? (PREP[f.prep] || []) : (f.prep || []);
    return base.concat(f.mais || []);
  }
  function unitTxt(f, g) { if (!f.u) return ''; const n = g / f.u[0]; return '≈ ' + spoon(n, f.u[1], f.u[2]); }

  function build(f) {
    const N = nutOf(f), y = f.y && f.y < 1 ? f.y : 0, cz = f.cz || 0;
    const opts = [];
    if (y) opts.push({ id: 'pesar', label: 'Como você pesou', choices: [{ id: 'tot', label: 'Peso total' + (f.yl ? ' (' + f.yl.toLowerCase() + ')' : '') }, { id: 'com', label: 'Peso comestível' }], def: 'tot' });
    if (cz && false) opts.push({ id: 'estado', label: 'Pesou como', choices: [{ id: 'cru', label: 'Cru' }, { id: 'pronto', label: f.czl || 'Pronto' }], def: f.czd ? 'pronto' : 'cru' });
    const nfor = o => cz && o.estado === 'pronto' ? scale(N, 1 / cz) : N;
    const lab = o => f.nome + (cz && o.estado === 'pronto' ? ' (' + (f.czl || 'pronto').toLowerCase() + ')' : '');
    const step = f.step || (f.max <= 100 ? 1 : 5);
    const presets = [];
    if (f.u) [1, 2, 3].forEach(k => { const g = Math.round(f.u[0] * k * 10) / 10; if (g <= f.max && g >= step) presets.push({ label: k + ' ' + (k === 1 ? f.u[1] : f.u[2]) + ' · ' + nf0.format(g) + ' g', amount: g }); });
    const fid = 'al_' + f.id; /* prefixo: alguns alimentos têm o mesmo id de receita (iogurte, ricota, aveia, salmão) */
    const dish = dishOf({
      id: fid, per: 1,
      meta: { cat: f.cat, tipo: 'Alimento', ativo: Math.min(10, steps(f).length * 2), pas: 0, main: [f.nome], eq: '', plan: { r: f.r || 'aaaa', p: f.p || '' } },
      title: f.nome,
      lede: [f.ben, f.obs].filter(Boolean).join('. ') + '.' + (f.en ? ' <span class="fine">Inglês: ' + f.en + (f.ms ? ' · Malaio: ' + f.ms : '') + '</span>' : ''),
      amount: { label: 'Peso', min: step, max: f.max, step: step, def: f.def, unit: 'g', ticks: [step + ' g', nf0.format(f.max) + ' g'], presets },
      options: opts,
      servings: () => 1,
      ing: [
        { id: 'tot', name: f.nome, label: f.nome + ', peso total', q: 1, when: o => o.pesar === 'tot', eaten: y || 1, loss: y ? 1 - y : 0, n: nfor,
          sub: c => 'comestível ≈ ' + gfmt(c.q.tot * y) + ' g · descarte ≈ ' + gfmt(c.q.tot * (1 - y)) + ' g', h: (g) => unitTxt(f, g) },
        { id: 'com', name: f.nome, label: f.nome + ', parte comestível', q: 1, when: o => o.pesar !== 'tot', n: nfor,
          sub: c => lab(c.o) !== f.nome ? lab(c.o).toLowerCase() : (y ? 'já sem ' + (f.yl || 'casca').toLowerCase().replace(/^com /, '') : ''), h: (g) => y ? '' : unitTxt(f, g) }
      ],
      totalName: 'Peso na balança',
      tiles: c => {
        const ed = c.cooked, n = c.n, k = ed / 100;
        const t = [{ k: 'Comestível', v: '≈ ' + gfmt(ed) + ' g', s: c.o.pesar === 'tot' ? 'descarte ≈ ' + gfmt(c.raw - ed) + ' g (' + (f.yl || 'casca').toLowerCase().replace(/^com /, '').replace(/^inteir[ao]$/, 'casca e caroço') + ')' : 'o que vai para o prato' },
          { k: 'Nesta quantidade', v: nf0.format(n.kcal * k) + ' kcal', s: 'P ' + nf0.format(n.prot * k) + ' g · C ' + nf0.format(n.carb * k) + ' g · G ' + nf0.format(n.fat * k) + ' g' }];
        if (cz) t.push({ k: c.o.estado === 'pronto' ? 'Equivale cru a' : 'Fica pronto ≈', v: nf0.format(c.o.estado === 'pronto' ? ed / cz : ed * cz) + ' g', s: c.o.estado === 'pronto' ? 'para comprar e cozinhar' : 'depois de ' + (f.czl || 'pronto').toLowerCase() });
        return t;
      },
      naCheck: false, oilCheck: false,
      verdicts: c => {
        const v = [];
        if (f.obs && /(sal|sódio|gordur|colesterol|limite|máximo|pouco|porção|fora da regra)/i.test(f.obs)) v.push({ cls: 'warn', pill: 'Atenção', title: f.obs, desc: '' });
        const naT = c.n.na * c.cooked / 100;
        if (naT > 400) v.push({ cls: 'warn', pill: 'Sódio', title: '≈ ' + nf0.format(naT) + ' mg de sódio nesta quantidade', desc: 'Meta do programa: até 400 mg por refeição.' });
        return v;
      },
      tableNote: c => c.o.pesar === 'tot' ? 'Peso na balança, com ' + (f.yl || 'casca').toLowerCase().replace(/^com /, '') + '. A nutrição conta só a parte comestível.' : 'Peso da parte que você come.',
      steps: c => {
        const s = [];
        s.push({ id: 'pesar', title: 'Pesar', body: '<ul><li>' + (c.o.pesar === 'tot' ? 'Pese ' + (f.yl ? f.yl.toLowerCase() : 'inteiro') + ' e digite o peso no número de cima. O cartão desconta o que vai fora: dos ' + gfmt(c.raw) + ' g, você come ≈ <b>' + gfmt(c.cooked) + ' g</b>.' : 'Pese só o que vai para o prato (balança zerada com o prato em cima).') +
          (y && c.o.pesar !== 'tot' ? ' Se pesar ' + (f.yl || 'inteiro').toLowerCase() + ', escolha “Peso total” acima.' : '') + '</li>' +
          (cz ? '<li>' + (c.o.estado === 'pronto' ? 'Pesou ' + (f.czl || 'pronto').toLowerCase() + ': para cozinhar essa porção você precisa de ≈ ' + nf0.format(c.cooked / cz) + ' g cru.' : 'Pesou cru: depois de ' + (f.czl || 'pronto').toLowerCase() + ' fica com ≈ ' + nf0.format(c.cooked * cz) + ' g.') + '</li>' : '') +
          (f.u ? '<li>Referência: 1 ' + f.u[1] + ' ≈ ' + gfmt(f.u[0]) + ' g' + (y ? ' (peso total)' : '') + '.</li>' : '') + '</ul>' });
        steps(f).forEach((p, i) => s.push({ id: 'p' + i, title: p[0], body: '<ul><li>' + p[1] + '</li></ul>' }));
        return s;
      },
      eatLabel: 'Quanto você comeu', of: 'parte comestível' + (cz ? ', no estado escolhido' : ''),
      intro: 'Informe as gramas da parte comestível que você comeu.',
      defaultEat: Math.round(f.def * (y || 1)),
      chips: c => { const ed = Math.round(c.cooked); const out = [{ label: 'Tudo · ' + nf0.format(ed) + ' g', g: ed }]; if (ed >= 20) out.push({ label: 'Metade · ' + nf0.format(ed / 2) + ' g', g: Math.round(ed / 2) }); return out; },
      notes: [f.ben ? 'Por que é bom: ' + f.ben.toLowerCase() + '.' : '', f.obs ? 'Observação: ' + f.obs + '.' : '', f.freq ? 'Frequência sugerida: ' + f.freq + '.' : '', (f.en && f.ms ? 'Nomes: ' + f.en + ' (inglês) · ' + f.ms + ' (malaio).' : '')].filter(Boolean),
      verse: VERSO[f.cat] || ''
    });
    const fam = familyOf({ id: fid, family: f.nome, meta: dish.meta, menuDesc: f.ben || '', lede: dish.lede, variantsTitle: 'Variação', variantsLede: '',
      variants: [{ id: 'base', label: f.nome, short: f.nome, desc: f.ben || '', r: dish }] });
    fam.solo = true; fam.alim = true; fam.acat = f.cat;
    MX[fid] = { base: { main: f.y && f.y < 1 ? 'tot' : 'com', macro: false } };
    if (window.CATS_DEF) CATS_DEF[fid] = [f.cat];
    return fam;
  }
  /* v4.5 (regra do Julio): alimento = só abrir, limpar e comer. O que é caseiro ou preparado virou receita; os registros antigos abrem o cartão da receita. */
  const PREPARADOS = { iogurte: 'iogurte', iogurtegrego: 'iogurte', ricota: 'ricota', paneer: 'ricota', cha: 'chasemacucar', cafe: 'cafecoado' };
  Object.keys(PREPARADOS).forEach(k => { ALIAS['al_' + k] = PREPARADOS[k]; });
  for (let i = ALIM.length - 1; i >= 0; i--) if (PREPARADOS[ALIM[i].id]) ALIM.splice(i, 1);
  window.ALIM_BUILD = build;
  window.ALIM_VERSO = VERSO;
  window.ALIM_IDS = [];
  ALIM.forEach(f => { try { const r = build(f); RECIPES.push(r); ALIM_IDS.push(r.id); } catch (e) { console.warn('alimento ' + f.id, e); (window.__alimErr = window.__alimErr || []).push(f.id + ': ' + e.message); } });
  if (window.CATS_ORDER) ALIM_CATS.forEach(c => { if (CATS_ORDER.indexOf(c) < 0) CATS_ORDER.push(c); });

  /* ---------- Interface: Receitas | Alimentos ---------- */
  const isA = r => !!(r && r.alim);
  window.isAlim = isA;
  try { TABS[1][2] = 'Receitas e Alimentos'; } catch (e) {}
  const st = document.createElement('style');
  st.textContent = '#ttl .rk{display:flex;align-items:center;gap:6px;width:100%}#ttl .rk button{font:inherit;font-size:.95em;background:none;border:0;padding:4px 10px;border-radius:999px;color:inherit;opacity:.55;cursor:pointer}' +
    '#ttl .rk button[aria-pressed="true"]{opacity:1;background:color-mix(in srgb,currentColor 12%,transparent);font-weight:700}#ttl .rk .ra{margin-left:auto}' +
    '#tabs button[data-t="receitas"] span{font-size:.72em;line-height:1.1;text-align:center}.ppkind{display:flex;gap:6px;margin:0 0 8px}.ppkind .chip{flex:1;justify-content:center}';
  document.head.appendChild(st);
  const AK = () => (NAV.ak === 'a' ? 'a' : 'r');
  const onlyRecipes = fn => function () {
    const all = RECIPES.slice(), keep = all.filter(r => !isA(r));
    RECIPES.length = 0; keep.forEach(r => RECIPES.push(r));
    try { return fn.apply(this, arguments); } finally { RECIPES.length = 0; all.forEach(r => RECIPES.push(r)); }
  };
  const _sr = screenReceitas;
  const srOnly = onlyRecipes(_sr);
  function screenAlimentos() {
    const foods = RECIPES.filter(isA);
    if (!NAV.cat) {
      const cn = catNames(), cats = ALIM_CATS.filter(c => cn.indexOf(c) >= 0).concat(cn.filter(c => ALIM_CATS.indexOf(c) < 0)).filter(c => foods.some(r => inCat(r, c)));
      return '<div class="cgrid">' + cats.map(c => { const n = foods.filter(r => inCat(r, c)).length;
        return '<button type="button" class="ccard" data-a="cat" data-c="' + esc(c) + '"><span class="ct">' + esc(c) + '</span><span class="cs">' + n + (n === 1 ? ' alimento' : ' alimentos') + '</span></button>'; }).join('') + '</div>' +
        '<p class="hint">Alimentos são coisas que você come sem receita: fruta, legume, ovo, castanha. Cada um tem peso total ou comestível, preparo, Sugestão de quantidade e nutrição. Para mudar a categoria de um alimento, use o botão de categoria dentro dele.</p>';
    }
    const list = foods.filter(r => inCat(r, NAV.cat)).sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
    return '<button type="button" class="back" data-a="back">← Categorias</button><h2>' + esc(NAV.cat) + '</h2>' +
      (list.length ? '<div class="stack">' + list.map(r => '<button type="button" class="rrow" data-a="open" data-id="' + r.id + '"><span class="rt">' + esc(r.title) + '</span><span class="rs">' + esc(r.menuDesc || '') + ' · ' + nf0.format(r.m.kcal) + ' kcal e ' + nf1.format(r.m.prot) + ' g de proteína por 100 g</span></button>').join('') + '</div>' : '<p class="empty">Nenhum alimento nesta categoria.</p>');
  }
  screenReceitas = function () {
    if (AK() === 'a') return screenAlimentos();
    let h = srOnly.apply(this, arguments);
    if (!NAV.cat) {
      /* categorias só de alimentos não aparecem do lado das receitas */
      const fo = ALIM_CATS.filter(c => !RECIPES.some(r => !isA(r) && inCat(r, c)));
      fo.forEach(c => { h = h.replace(new RegExp('<button type="button" class="ccard" data-a="cat" data-c="' + esc(c).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '">.*?</button>'), ''); });
    }
    return h;
  };
  if (typeof screenAgora === 'function') screenAgora = onlyRecipes(screenAgora);
  ACT.rk = function (b) { nav({ ak: b.dataset.v, cat: null }, false); };
  const _render = render;
  render = function () {
    _render.apply(this, arguments);
    if (NAV.tab === 'receitas' && !NAV.rid && !NAV.alvo && !NAV.page) {
      const k = AK();
      $('#ttl').innerHTML = '<span class="rk"><button type="button" data-a="rk" data-v="r" aria-pressed="' + (k === 'r') + '">Receitas</button><button type="button" class="ra" data-a="rk" data-v="a" aria-pressed="' + (k === 'a') + '">Alimentos</button></span>';
    } else if (NAV.rid && isA(R(NAV.rid))) $('#ttl').textContent = 'Alimento';
  };
  /* cartão do alimento: botões e títulos próprios */
  const _rr = renderRecipe;
  renderRecipe = function (r) {
    _rr(r);
    if (!isA(r)) return;
    const el = views[r.id]; if (!el) return;
    const sv = $('[data-role="rsave"]', el); if (sv) sv.textContent = 'Salvar quantidade no dia';
    const it = $('[data-role="ritems"]', el); if (it) it.hidden = true;
    el.querySelectorAll('h2').forEach(h => { if (h.textContent === 'Ingredientes') h.textContent = 'Pesagem'; });
    ['[data-x="basis"]', '[data-x="cu"]', '[data-x="mx"]'].forEach(q => { const n = $(q, el); if (n) { n.hidden = true; n.style.display = 'none'; } });
  };

  /* ---------- Quantidade salva como base da próxima sugestão (por alimento e refeição) ---------- */
  const MI = k => { const s = norm(k || ''); return /^cafe/.test(s) ? 0 : /^almoco/.test(s) ? 1 : /^janta/.test(s) ? 2 : 3; };
  window.alimQty = function (key, mi) { const q = D.plan && D.plan.aq; return q ? q[key + '@' + mi] || null : null; };
  const _rs = ACT.rstipo;
  ACT.rstipo = function (b) {
    const o = U.ov, r = R(o && o.rid), d = o && o.date, n0 = d ? (D.cal[d] || []).length : 0;
    let ed = 0;
    if (isA(r)) { try { ed = r.compute(stateOf(r)).cooked; } catch (e) {} }
    _rs.apply(this, arguments);
    if (!isA(r) || !(ed > 0)) return;
    const e = (D.cal[d] || [])[n0]; if (!e) return;
    e.ge = Math.round(ed);
    if (!D.plan || typeof D.plan !== 'object') D.plan = {};
    D.plan.aq = D.plan.aq || {};
    D.plan.aq[r.id + '/base@' + MI(e.k)] = { g: Math.round(ed), n: 1, at: d };
    save();
  };
})();
