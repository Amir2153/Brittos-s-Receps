/* recipe-nv0comum.js — base das 50 receitas novas (app 3.8 · 2026-12-09). Carrega antes de recipe-nv1… a recipe-nv9….
   Composição extra por 100 g cru (USDA FoodData Central SR Legacy e TACO, arredondado). Só entra se o motor ainda não tiver. */
(function () {
  const nx = (k, v) => { if (!NUT[k]) NUT[k] = v; return NUT[k]; };
  nx('lentilha', { kcal: 352, carb: 63.4, sugar: 2, prot: 24.6, fat: 1.06, sat: 0.15, poly: 0.5, fiber: 10.7, na: 6, ca: 35, fe: 6.5, mg: 47, p: 281, k: 677, zn: 3.3, cu: 0.75, mn: 1.4, b1: 0.87, b6: 0.54, fol: 479 });
  nx('toordal', { kcal: 343, carb: 62.8, sugar: 2, prot: 21.7, fat: 1.49, sat: 0.33, fiber: 15, na: 17, ca: 130, fe: 5.2, mg: 183, p: 367, k: 1392, zn: 2.8, fol: 456 });
  nx('fradinho', { kcal: 336, carb: 60, sugar: 6.9, prot: 23.5, fat: 1.26, sat: 0.33, fiber: 10.6, na: 16, ca: 110, fe: 8.3, mg: 184, p: 424, k: 1112, zn: 3.4, fol: 633 });
  nx('flocao', { kcal: 365, carb: 79, sugar: 0.6, prot: 7.2, fat: 1.9, sat: 0.3, fiber: 5.5, na: 1, ca: 2, fe: 1.1, mg: 30, p: 95, k: 140, zn: 0.6 });
  nx('polvilho', { kcal: 358, carb: 88.7, sugar: 3.4, prot: 0.19, fat: 0.02, fiber: 0.9, na: 1, ca: 20, fe: 1.6, mg: 1, p: 7, k: 11 });
  nx('tortilhamilho', { kcal: 218, carb: 44.6, sugar: 0.9, prot: 5.7, fat: 2.85, sat: 0.4, fiber: 6.3, na: 45, ca: 81, fe: 1.2, mg: 72, p: 314, k: 186, zn: 1.3 });
  nx('napa', { kcal: 16, carb: 3.23, sugar: 1.41, prot: 1.2, fat: 0.2, fiber: 1.2, na: 9, ca: 77, fe: 0.31, mg: 13, p: 29, k: 238, fol: 79 });
  nx('gochugaru', { kcal: 282, carb: 49.7, sugar: 7.2, prot: 13.5, fat: 14.3, fiber: 34.8, na: 30, ca: 148, fe: 7.8, mg: 152, k: 2014 });
  nx('feta', { kcal: 264, carb: 4.09, sugar: 4.09, prot: 14.2, fat: 21.3, sat: 14.9, chol: 89, na: 917, ca: 493, fe: 0.65, mg: 19, p: 337, k: 62, zn: 2.9 });
  nx('panko', { kcal: 395, carb: 72, sugar: 6, prot: 13, fat: 5.3, sat: 1.2, fiber: 4.5, na: 730, ca: 180, fe: 4.8, mg: 40, k: 195 });
  nx('miojo', { kcal: 300, carb: 58, sugar: 1, prot: 10, fat: 2, fiber: 2.5, na: 400, ca: 20, fe: 1.5, k: 90 });
  nx('dangmyeon', { kcal: 351, carb: 86, prot: 0.2, fat: 0.1, fiber: 2, na: 15, ca: 30, fe: 1.8, k: 10 });
  nx('belacan', { kcal: 200, carb: 15, prot: 30, fat: 2, na: 7000, ca: 1500, fe: 10, k: 400 });
  nx('cabai', { kcal: 314, carb: 69.9, sugar: 41, prot: 10.6, fat: 5.8, fiber: 28.7, na: 91, ca: 45, fe: 6, mg: 88, k: 1870 });
  nx('sumac', { kcal: 239, carb: 47, prot: 4, fat: 14, fiber: 29, na: 20, ca: 150, fe: 5, k: 800 });
  nx('pita', { kcal: 275, carb: 55.7, sugar: 1.3, prot: 9.1, fat: 1.2, sat: 0.16, fiber: 2.2, na: 400, ca: 86, fe: 2.6, mg: 26, p: 97, k: 120 });
  nx('pimentaseca', NUT.pimentapo);
  nx('kerisik', NUT.cocoralado || { kcal: 660, carb: 23.7, prot: 6.88, fat: 64.5, sat: 57.2, fiber: 16.3, na: 37, k: 543 });
  nx('batatadoce', { kcal: 86, carb: 20.1, sugar: 4.2, prot: 1.57, fat: 0.05, fiber: 3, na: 55, ca: 30, fe: 0.61, mg: 25, p: 47, k: 337 });
  nx('couveflor', { kcal: 25, carb: 4.97, sugar: 1.9, prot: 1.92, fat: 0.28, fiber: 2, na: 30, ca: 22, fe: 0.42, mg: 15, p: 44, k: 299, fol: 57 });
  nx('kangkung', { kcal: 19, carb: 3.14, prot: 2.6, fat: 0.2, fiber: 2.1, na: 113, ca: 77, fe: 1.67, mg: 71, p: 39, k: 312, fol: 57 });
  nx('quiabo', { kcal: 33, carb: 7.45, sugar: 1.48, prot: 1.93, fat: 0.19, fiber: 3.2, na: 7, ca: 82, fe: 0.62, mg: 57, p: 61, k: 299 });
  nx('abobora', { kcal: 26, carb: 6.5, sugar: 2.76, prot: 1, fat: 0.1, fiber: 0.5, na: 1, ca: 21, fe: 0.8, mg: 12, p: 44, k: 340 });
  nx('arrozbranco', { kcal: 365, carb: 80, sugar: 0.1, prot: 7.1, fat: 0.66, sat: 0.18, fiber: 1.3, na: 5, ca: 28, fe: 0.8, mg: 25, p: 115, k: 115, zn: 1.1 });
  nx('pao', { kcal: 265, carb: 49, sugar: 5, prot: 9, fat: 3.2, sat: 0.7, fiber: 2.7, na: 490, ca: 150, fe: 3.6, mg: 25, k: 115 });
  nx('tilapia', { kcal: 96, prot: 20.1, fat: 1.7, sat: 0.58, chol: 50, na: 52, ca: 10, fe: 0.56, mg: 27, p: 170, k: 302 });
  nx('kembung', { kcal: 125, prot: 20.5, fat: 4.8, sat: 1.5, chol: 60, na: 80, ca: 40, fe: 1.3, mg: 30, p: 230, k: 330 });
  nx('bufalomoido', { kcal: 150, prot: 19.5, fat: 8, sat: 3.4, chol: 60, na: 60, ca: 10, fe: 2.2, mg: 20, p: 180, k: 270, zn: 4 });
  nx('ketchupsem', { kcal: 100, carb: 25, sugar: 21, addsugar: 18, prot: 1.2, fat: 0.1, na: 900, k: 280 });
  nx('mel', { kcal: 304, carb: 82.4, sugar: 82.1, addsugar: 82.1, prot: 0.3, na: 4, ca: 6, k: 52 });
  nx('pastaamendoim', { kcal: 588, carb: 20, sugar: 9, prot: 25, fat: 50, sat: 10, fiber: 6, na: 17, ca: 49, fe: 1.9, mg: 168, p: 335, k: 558 });
  nx('kecap', { kcal: 230, carb: 52, sugar: 48, addsugar: 45, prot: 4, na: 3500, k: 150 });
  nx('oystersauce', { kcal: 51, carb: 11, sugar: 0, prot: 1.35, fat: 0.25, na: 2733, k: 54 });
  nx('mostarda', { kcal: 60, carb: 5.8, sugar: 0.9, prot: 3.7, fat: 3.3, fiber: 4, na: 1100, ca: 58, k: 150 });
  nx('maca', { kcal: 52, carb: 13.8, sugar: 10.4, prot: 0.26, fat: 0.17, fiber: 2.4, na: 1, ca: 6, k: 107 });
  nx('pepinoconserva', { kcal: 12, carb: 2.3, prot: 0.6, fat: 0.2, fiber: 1, na: 800, k: 100 });
  nx('wakame', { kcal: 45, carb: 9.1, prot: 3, fat: 0.6, fiber: 0.5, na: 872, ca: 150, fe: 2.2, mg: 107, k: 50, fol: 196 });
  nx('lengkuas', { kcal: 71, carb: 15, prot: 1.2, fat: 0.6, fiber: 2, na: 5, k: 300 });
  nx('doubanjiang', { kcal: 180, carb: 20, prot: 8, fat: 8, na: 5000, k: 300 });

  /* atalhos para escrever as receitas */
  const nn = n => typeof n === 'string' ? (NUT[n] || {}) : (n || {});
  window.NV_I = function (id, name, q, n, x) { return Object.assign({ id, name, q, n: nn(n) }, x || {}); };
  window.NV_SAL = (q, x) => Object.assign({ id: 'sal', name: 'Sal', q, n: NUT.sal, moist: 0, key: true, h: g => H.ccha(g, 6) }, x || {});
  window.NV_OLEO = (q, x) => Object.assign({ id: 'oleo', name: 'Óleo', q, n: NUT.oleo, oil: true, sub: 'até 5 ml por porção', h: g => H.ml(g, OIL_DENS) }, x || {});
  window.NV_AZ = (q, x) => Object.assign({ id: 'azeite', name: 'Azeite de oliva', q, n: NUT.azeite, oil: true, sub: 'até 5 ml por porção', h: g => H.ml(g, OIL_DENS) }, x || {});
  window.NV_CEB = (q, x) => Object.assign({ id: 'cebola', name: 'Cebola', q, loss: 0.5, n: NUT.cebola, h: g => H.un(g, 150, 'cebola média', 'cebolas médias') }, x || {});
  window.NV_ALHO = (q, x) => Object.assign({ id: 'alho', name: 'Alho', q, n: NUT.alho, h: g => H.un(g, 5, 'dente', 'dentes') }, x || {});
  window.NV_AGUA = (q, loss, x) => Object.assign({ id: 'agua', name: 'Água', q, loss: loss == null ? 0.3 : loss, moist: 100, n: {} }, x || {});
  window.NV_S = function (id, title, lis, secs, tl) {
    return { id, title, body: '<ul>' + lis.map(x => /^<li/.test(x) ? x : '<li>' + x + '</li>').join('') + '</ul>', timers: secs ? [{ id, label: tl || title, secs }] : undefined };
  };
  /* uma família de país com vários pratos, cada prato vira cartão próprio (um cartão = um prato) */
  window.NV = function (spec, list) {
    MX[spec.id] = MX[spec.id] || {};
    list.forEach(x => { if (x.mx) MX[spec.id][x.d.id] = x.mx; if (window.CATS_DEF) CATS_DEF[x.d.id] = x.cats; });
    splitFamily({ id: spec.id, family: spec.family, meta: spec.meta, lede: spec.lede || '',
      variants: list.map(x => ({ id: x.d.id, label: x.d.title, short: x.d.title, desc: x.desc || '', r: x.d })) },
      list.map(x => ({ id: x.d.id, family: x.d.title, v: [x.d.id], base: x.base, meta: Object.assign({}, x.d.meta, { plan: x.plan }) })));
  };
})();
