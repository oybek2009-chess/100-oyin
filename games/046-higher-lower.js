// Katta yoki kichik — guess whether the next card is higher or lower
GAMES.register({
  n: 46, id: 'higher-lower', name: 'Katta yoki kichik', cat: 'karta', icon: '⬆️', players: '1 kishi',
  desc: 'Keyingi karta kattami yoki kichik? Ketma-ket to\'g\'ri toping.',
  rules: 'Stolda bitta ochiq karta turadi. Keyingi karta undan katta yoki kichik bo\'lishini taxmin qiling.\n' +
    'Tartib: 2 < 3 < ... < 10 < J < Q < K < A (mast ahamiyatsiz).\n' +
    'To\'g\'ri topsangiz seriya +1. Xato qilsangiz seriya tugaydi. Teng chiqsa — hisob o\'zgarmaydi.\n' +
    'Dasta tugasa, yangi aralashtiriladi. Eng uzun seriya saqlanadi.\n' +
    'Boshqaruv: tugmalar yoki klaviatura (↑ — katta, ↓ — kichik).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.hl{display:flex;flex-direction:column;align-items:center;gap:14px}
.hl .tbl{display:flex;gap:18px;align-items:center}
.hl .big .pcard{transform:scale(1.35);margin:16px 12px;cursor:default}
.hl .pcard.deal{animation:hld .3s ease-out}
@keyframes hld{from{transform:scale(1.35) rotateY(90deg)}}
.hl .hist{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:420px;min-height:30px}
.hl .hist span{padding:2px 6px;border-radius:6px;background:var(--panel2);font-size:13px}
.hl .hist span.r{color:#ff8080}
.hl .streak{font-size:22px}
.hl .btn{font-size:17px;padding:10px 20px}
` }));
    const wrap = U.el('div', { class: 'hl' });
    const big = U.el('div', { class: 'big tbl' });
    const streakEl = U.el('div', { class: 'streak' });
    const hist = U.el('div', { class: 'hist' });
    const left = U.el('div', { class: 'muted' });
    wrap.append(streakEl, big, left,
      U.el('div', { class: 'row' }, [
        U.el('button', { class: 'btn primary', onclick: () => guess(1) }, '⬆ Katta'),
        U.el('button', { class: 'btn primary', onclick: () => guess(-1) }, '⬇ Kichik')]),
      hist);
    root.append(wrap);
    const v = c => c.rank === 1 ? 14 : c.rank;
    let deck, cur, streak = 0, lock = false;
    function newDeck() { deck = U.shuffle(U.deck()); }
    function show(anim) {
      big.innerHTML = '';
      const e = U.cardEl(cur); if (anim) e.classList.add('deal'); big.append(e);
      streakEl.innerHTML = '';
      streakEl.append('Seriya: ', U.el('b', { style: 'color:var(--accent)', text: String(streak) }), U.el('span', { class: 'muted', text: `  ·  Rekord: ${U.best('higher-lower') ?? 0}` }));
      left.textContent = `Dastada qoldi: ${deck.length}`;
    }
    function guess(dir) {
      if (lock) return;
      if (!deck.length) { newDeck(); ctx.status('Dasta yangilandi.'); }
      const prev = cur; cur = deck.pop();
      const d = Math.sign(v(cur) - v(prev));
      const lab = U.el('span', { class: U.isRed(cur) ? 'r' : '', text: U.cardLabel(cur) });
      hist.prepend(lab); while (hist.children.length > 20) hist.lastChild.remove();
      if (d === 0) ctx.status(`Teng (${U.cardLabel(prev)} → ${U.cardLabel(cur)}). Seriya saqlandi.`);
      else if (d === dir) { streak++; U.best('higher-lower', streak, true); ctx.status(`To'g'ri! ✅ ${U.cardLabel(prev)} → ${U.cardLabel(cur)}`); }
      else {
        ctx.status(`Xato ❌ ${U.cardLabel(prev)} → ${U.cardLabel(cur)}. Seriya tugadi: ${streak}. Yangi seriya boshlandi.`);
        streak = 0;
      }
      show(true);
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === 'ArrowUp') { e.preventDefault(); guess(1); }
      if (e.key === 'ArrowDown') { e.preventDefault(); guess(-1); }
    });
    newDeck(); cur = deck.pop(); show(false);
    ctx.status('Keyingi karta kattami yoki kichikmi?');
  },
});
