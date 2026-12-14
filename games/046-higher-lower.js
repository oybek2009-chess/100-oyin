// Katta yoki kichik — guess whether the next card is higher or lower
GAMES.register({
  n: 46, id: 'higher-lower', name: 'Katta yoki kichik', cat: 'karta', icon: 'gi:up-card', players: '1 kishi',
  desc: 'Keyingi karta kattami yoki kichik? Ketma-ket to\'g\'ri toping.',
  cover: (() => {
    const P = 'higher-lower-';
    const card = (x, y, r, s, red, sc) => `<g transform="translate(${x} ${y}) scale(${sc})" fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="800"><rect width="56" height="80" rx="7" fill="url(#${P}w)" filter="url(#${P}s)"/><text x="6" y="17" font-size="15">${r}</text><text x="28" y="56" font-size="30" text-anchor="middle">${s}</text></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0d1a3a"/><stop offset="1" stop-color="#16485a"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><linearGradient id="${P}u" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5ad1a6" stop-opacity=".1"/><stop offset="1" stop-color="#5ad1a6"/></linearGradient><linearGradient id="${P}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b6b" stop-opacity=".1"/><stop offset="1" stop-color="#ff6b6b"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g opacity=".25" stroke="#8fd3ff">${[40, 80, 120, 160].map(y => `<line x1="0" y1="${y}" x2="320" y2="${y}"/>`).join('')}</g>`;
    s += `<path d="M30 160 L80 120 L120 140 L170 80 L210 100 L270 40" fill="none" stroke="#ffd27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += [[80, 120], [120, 140], [170, 80], [210, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffd27a"/>`).join('');
    s += `<path d="M255 30 L275 52 L266 52 L266 78 L244 78 L244 52 L235 52Z" fill="url(#${P}u)"/><path d="M285 120 L305 142 L296 142 L296 168 L274 168 L274 142 L265 142Z" transform="rotate(180 285 144)" fill="url(#${P}d)"/>`;
    s += card(52, 48, '7', '♣', 0, .95) + card(132, 36, 'Q', '♥', 1, 1.15);
    return s + `</svg>`;
  })(),
  rules: 'Stolda bitta ochiq karta turadi. Keyingi karta undan katta yoki kichik bo\'lishini taxmin qiling.\n' +
    'Tartib: 2 < 3 < … < 10 < J < Q < K < A (mast ahamiyatsiz).\n' +
    'To\'g\'ri topsangiz seriya +1. Xato qilsangiz seriya tugaydi va yangisi boshlanadi. Teng chiqsa — seriya saqlanadi (bu yurish hisobga olinmaydi).\n' +
    'Seriya rekordni yangilasa — g\'alaba; oddiy seriya shunchaki yakunlanadi. «Jami to\'g\'ri» — to\'g\'ri taxminlar / teng bo\'lmagan taxminlar.\n' +
    'Tugmalardagi foiz — dastada qolgan kartalarga ko\'ra ehtimollik. Kartalarni sanab, aqlli taxmin qiling!\n' +
    'Dasta tugasa, yangisi aralashtiriladi. Eng uzun seriya rekord sifatida saqlanadi.\n' +
    'Boshqaruv: tugmalar yoki klaviatura (↑ yoki W — katta, ↓ yoki S — kichik).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.hl{--cw:min(110px,26vw);display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:560px;box-sizing:border-box;padding:16px 12px}
.hl .tbl{display:flex;gap:min(22px,4vw);align-items:flex-end;justify-content:center}
.hl .zone{display:flex;flex-direction:column;align-items:center;gap:6px}
.hl .zl{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.65)}
.hl .sm{--cw:min(62px,15vw)}
.hl .pile{position:relative;width:var(--cw);height:calc(var(--cw)*1.42)}
.hl .pile .pcard{position:absolute;left:0;top:0;cursor:default}
.hl .cnt{position:absolute;right:-6px;bottom:-6px;z-index:3;min-width:24px;padding:2px 6px;border-radius:999px;background:#0e1226;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:11px;font-weight:800;text-align:center}
.hl .cur .pcard{cursor:default}
.hl .cur .pcard.flipin{animation:hlf .4s var(--ease) both}
@keyframes hlf{from{transform:rotateY(90deg) translateX(-40px)}}
.hl .cur .pcard.ok{box-shadow:0 0 0 4px var(--accent2),0 0 22px rgba(90,209,166,.7)}
.hl .cur .pcard.no{box-shadow:0 0 0 4px var(--bad),0 0 22px rgba(255,107,107,.7)}
.hl .prev .pcard{cursor:default;filter:brightness(.85)}
.hl .hist{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;min-height:44px;--cw:28px}
.hl .hist .pcard{cursor:default;font-size:9px;padding:2px 3px}
.hl .hist .pcard span:nth-child(2){font-size:13px!important}
.hl .hist .pcard.ok{box-shadow:0 0 0 2px var(--accent2)}
.hl .hist .pcard.no{box-shadow:0 0 0 2px var(--bad)}
.hl-btns{display:flex;gap:12px;justify-content:center;width:100%;max-width:420px}
.hl-btns .btn{flex:1;flex-direction:column;gap:2px;padding:10px 12px;font-size:18px;font-weight:800}
.hl-btns .btn small{font-size:12px;font-weight:600;opacity:.8}
.hl-btns .up{background:linear-gradient(180deg,#3fb98d,#2a8f6b);border-color:#5ad1a6;color:#fff}
.hl-btns .dn{background:linear-gradient(180deg,#d65454,#a83a3a);border-color:#ff6b6b;color:#fff}
@media (max-width:640px){.hl-sb{gap:6px}.hl-sb .score{min-width:70px;padding:6px 8px}.hl-sb .score b{font-size:20px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('hl-sb');
    const felt = U.el('div', { class: 'hl felt' });
    const deckEl = U.el('div', { class: 'pile' }), prevEl = U.el('div', { class: 'prev' }), curEl = U.el('div', { class: 'cur' });
    const hist = U.el('div', { class: 'hist' });
    felt.append(U.el('div', { class: 'tbl' }, [
      U.el('div', { class: 'zone sm' }, [U.el('div', { class: 'zl' }, 'Koloda'), deckEl]),
      U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Ochiq karta'), curEl]),
      U.el('div', { class: 'zone sm' }, [U.el('div', { class: 'zl' }, 'Oldingi'), prevEl]),
    ]), U.el('div', { class: 'zl' }, 'Oxirgi kartalar'), hist);
    const upB = U.el('button', { class: 'btn up', onclick: () => guess(1) }), dnB = U.el('button', { class: 'btn dn', onclick: () => guess(-1) });
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]),
      sb, felt, U.el('div', { class: 'hl-btns' }, [upB, dnB]), U.el('div', { class: 'hint-text' }, 'Klaviatura: ↑ — katta, ↓ — kichik'));
    const v = c => c.rank === 1 ? 14 : c.rank;
    let deck, cur, prev, streak, total, guesses, ties, rounds, bestRun, recAtStart, lock = false, gameNo = 0;
    function newDeck() { deck = U.shuffle(U.deck()); }
    function newGame() {
      gameNo++; lock = false;
      newDeck(); cur = deck.pop(); prev = null; streak = 0; total = 0; guesses = 0; ties = 0; rounds = 0; bestRun = 0;
      recAtStart = U.best('higher-lower');
      hist.innerHTML = ''; show(null); ctx.status('Keyingi karta kattami yoki kichikmi?');
    }
    function show(res) {
      curEl.innerHTML = ''; const e = U.cardEl(cur); if (res) e.classList.add('flipin', res); curEl.append(e);
      prevEl.innerHTML = ''; prevEl.append(prev ? U.cardEl(prev) : U.el('div', { class: 'slot', style: 'border-color:rgba(255,255,255,.2)' }));
      deckEl.innerHTML = '';
      for (let i = Math.min(3, Math.ceil(deck.length / 12)) - 1; i >= 0; i--) deckEl.append(U.cardEl(null, false, { style: `top:${-i * 2}px;left:${-i * 2}px` }));
      deckEl.append(U.el('span', { class: 'cnt' }, deck.length));
      const hi = deck.filter(c => v(c) > v(cur)).length, lo = deck.filter(c => v(c) < v(cur)).length, n = deck.length || 1;
      upB.innerHTML = ''; upB.append(U.icon('lu:arrow-big-up'), ' Katta', U.el('small', {}, Math.round(hi / n * 100) + '%'));
      dnB.innerHTML = ''; dnB.append(U.icon('lu:arrow-big-down'), ' Kichik', U.el('small', {}, Math.round(lo / n * 100) + '%'));
      const b = U.best('higher-lower');
      sb.set([
        { label: 'Seriya', value: streak, cls: 'p1', active: true },
        { label: 'Jami to\'g\'ri', value: guesses ? `${total}/${guesses - ties}` : '0', cls: 'p2' },
        { label: 'Eng uzun', value: bestRun },
        { label: 'Rekord', value: b == null ? 0 : b, cls: 'best' },
      ]);
    }
    function guess(dir) {
      if (lock) return;
      if (!deck.length) { newDeck(); deck = deck.filter(c => c !== cur && !(c.rank === cur.rank && c.suit === cur.suit)); ctx.toast('Yangi dasta aralashtirildi', 1600, 'lu:shuffle'); }
      prev = cur; cur = deck.pop(); guesses++;
      const d = Math.sign(v(cur) - v(prev));
      let res = null;
      if (d === 0) { ties++; ctx.sound('flip'); ctx.status(`Teng: ${U.cardLabel(prev)} → ${U.cardLabel(cur)}. Seriya saqlandi (${streak}).`); }
      else if (d === dir) {
        streak++; total++; res = 'ok'; ctx.sound('coin'); bestRun = Math.max(bestRun, streak);
        U.best('higher-lower', streak, true);
        if (recAtStart != null && recAtStart > 0 && streak === recAtStart + 1) ctx.toast('Yangi rekord!');
        ctx.status(`To'g'ri! ${U.cardLabel(prev)} → ${U.cardLabel(cur)} · seriya ${streak}`);
      } else {
        res = 'no'; rounds++;
        const txt = `${U.cardLabel(prev)} → ${U.cardLabel(cur)}`;
        // a streak ending is a neutral round end; only beating the record counts as a win
        if (recAtStart != null && recAtStart > 0 && streak > recAtStart) {
          recAtStart = streak;
          ctx.win(`Xato: ${txt}. Seriya ${streak} — yangi rekord! Yangi seriya boshlandi.`);
        } else if (streak === 0) { ctx.sound('error'); ctx.status(`Xato: ${txt}. Seriya hali boshlanmagan — yana urinib ko'ring.`); }
        else { if (recAtStart == null || streak > recAtStart) recAtStart = streak; ctx.done(`Xato: ${txt}. Seriya tugadi: ${streak} (rekord: ${U.best('higher-lower')}). Yangisi boshlandi!`); }
        streak = 0;
      }
      const m = U.cardEl(cur); if (res) m.classList.add(res); m.classList.add('pop');
      hist.prepend(m); while (hist.children.length > 12) hist.lastChild.remove();
      if (res !== 'ok') ctx.sound('flip');
      lock = true; ctx.after(() => { lock = false; }, 250);
      show(res);
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); guess(1); }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); guess(-1); }
    });
    newGame();
  },
});
