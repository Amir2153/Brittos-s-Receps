/* v4.6: em toda receita de ovos (motor dishOf), variação Inteiros / Metade só claras / Só claras.
   v4.6.2: só a clara do mesmo ovo (≈ 33 g dos 50 g); a gema sai. Carregado primeiro em recipes.json. */
(function () {
  if (window.__EGG46) return; window.__EGG46 = 1;
  const orig = dishOf;
  const EGGY = /ovo|omelete|fritada|frittata|egg|tamago|quiche|muffin|shakshuka|tortilla/i;
  const isEgg = sp => { const m = sp.meta || {}; return /ovo/i.test(m.tipo || '') || (m.main || []).some(x => /ovo/i.test(x)) || EGGY.test(sp.title || '') || EGGY.test(sp.id || ''); };
  const mult = { inteiro: [1, 0], misto: [0.5, 0.33], claras: [0, 0.66] };
  window.EGG46_OPT = { id: 'claras', label: 'Ovos', choices: [{ id: 'inteiro', label: 'Inteiros' }, { id: 'misto', label: 'Metade só claras' }, { id: 'claras', label: 'Só claras' }], def: 'inteiro' };
  dishOf = function (sp) {
    try {
      if (sp && Array.isArray(sp.ing) && !sp.noEgg46 && !(sp.options || []).some(o => o.id === 'claras') && sp.ing.some(it => it.n === NUT.ovo) && !sp.ing.some(it => it.n === NUT.clara) && isEgg(sp)) {
        const ing = [];
        sp.ing.forEach(it => {
          if (it.n !== NUT.ovo) { ing.push(it); return; }
          const qOf = (o, st) => typeof it.q === 'function' ? it.q(o, st) : it.q;
          const md = o => mult[o.claras] || mult.inteiro;
          ing.push(Object.assign({}, it, { q: (o, st) => qOf(o, st) * md(o)[0] }));
          ing.push({ id: it.id + '_cl', name: 'Claras', sub: 'só a clara de cada ovo (≈ 33 g); guarde as gemas para outra receita', when: it.when, key: it.key, loss: it.loss,
            q: (o, st) => qOf(o, st) * md(o)[1], n: NUT.clara, moist: 88, h: g => H.un(g, 33, 'clara', 'claras') });
        });
        const steps = sp.steps, serv = sp.servings, eggIds = sp.ing.filter(it => it.n === NUT.ovo).map(it => it.id);
        const eq = c => { const q = Object.assign({}, c.q); eggIds.forEach(id => { q[id] = (q[id] || 0) + (q[id + '_cl'] || 0) / (q[id] ? mult.misto[1] / mult.misto[0] : mult.claras[1]); }); return q; };
        sp = Object.assign({}, sp, { ing, servings: serv ? (c => serv(Object.assign(Object.create(c), { q: eq(c), g: id => gfmt(eq(c)[id] || 0) + ' g' }))) : serv, options: (sp.options || []).concat([window.EGG46_OPT]),
          steps: c => {
            const s = steps(c) || [];
            const m = c.o.claras || 'inteiro';
            if (m === 'inteiro') return s;
            return [{ id: 'claras46', title: 'Separar as claras', body: '<ul><li>' + (m === 'claras' ? 'Use só claras: ' : 'Metade dos ovos vira claras: ') + 'de cada ovo trocado, use só a clara (≈ 33 g). Na receita, onde diz “ovos”, use os ovos e as claras da tabela.</li>' +
              '<li>Separe a gema passando de uma metade da casca para a outra, ou com a mão limpa. Guarde as gemas tampadas na geladeira por até 2 dias.</li>' +
              (m === 'claras' ? '<li>Só claras cozinham mais rápido e secam fácil: fogo mais baixo e alguns minutos a menos.</li>' : '') + '</ul>' }].concat(s);
          } });
      }
    } catch (e) { console.warn('egg46', e); }
    return orig(sp);
  };
})();
