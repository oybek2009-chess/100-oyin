// Golf solitari — Golf solitaire
GAMES.register({
  n: 48, id: 'golf', name: 'Golf solitari', cat: 'karta', icon: 'gi:golf-flag', players: '1 kishi',
  desc: 'Bir pog\'ona katta yoki kichik kartani tashlab, ustunlarni tozalang.',
  cover: (() => {
    const P = 'golf-';
    const card = (x, y, rot, r, s, red) => `<g transform="rotate(${rot} ${x + 20} ${y + 28})" fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="800"><rect x="${x}" y="${y}" width="40" height="56" rx="5" fill="url(#${P}w)" filter="url(#${P}s)"/><text x="${x + 4}" y="${y + 13}" font-size="11">${r}</text><text x="${x + 20}" y="${y + 40}" font-size="20" text-anchor="middle">${s}</text></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2f6b"/><stop offset="1" stop-color="#5a7fc9"/></linearGradient><linearGradient id="${P}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fbf72"/><stop offset="1" stop-color="#11552e"/></linearGradient><linearGradient id="${P}g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8f55"/><stop offset="1" stop-color="#0b3a20"/></linearGradient><radialGradient id="${P}ball" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9ccd9"/></radialGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="3" stdDeviation="2.5" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#${P}sky)"/>`;
    s += `<circle cx="262" cy="40" r="18" fill="#ffe08a" opacity=".9"/><circle cx="262" cy="40" r="30" fill="#ffe08a" opacity=".15"/>`;
    s += `<path d="M0 120 Q80 86 170 112 T320 100 V200 H0Z" fill="url(#${P}g2)"/><path d="M0 150 Q100 118 200 140 T320 134 V200 H0Z" fill="url(#${P}g)"/>`;
    s += `<ellipse cx="208" cy="136" rx="16" ry="4" fill="#062a14"/><line x1="208" y1="136" x2="208" y2="70" stroke="#eee" stroke-width="2.5"/><path d="M208 70 L240 79 L208 89Z" fill="#ff6b6b"/>`;
    s += card(30, 118, -14, '6', '♥', 1) + card(62, 112, -4, '7', '♠') + card(96, 114, 8, '8', '♦', 1);
    s += `<path d="M138 132 Q170 86 200 128" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/><circle cx="186" cy="114" r="6" fill="url(#${P}ball)" filter="url(#${P}s)"/>`;
    return s + `</svg>`;
  })(),
  rules: 'Stolda 7 ustun, har birida 5 tadan ochiq karta. Qolgan kartalar — koloda, bittasi pastga ochib qo\'yilgan.\n' +
    'Istalgan ustunning eng pastki kartasini ochiq karta ustiga qo\'yish mumkin, agar u bir pog\'ona katta yoki kichik bo\'lsa (masti ahamiyatsiz). Masalan, 7 ustiga 6 yoki 8.\n' +
    'A faqat 2 bilan, K faqat Q bilan bog\'lanadi (aylanma yo\'q). Klassik qoida: K (qirol) ustiga hech narsa qo\'yilmaydi.\n' +
    'Yurish qolmasa, kolodadan yangi karta oching. Ketma-ket olingan kartalar — «seriya».\n' +
    'Hisob: stolda qolgan kartalar soni (qancha kam — shuncha yaxshi). Hammasini tozalasangiz — g\'alaba, kolodada qolgan kartalar minus ochko bo\'ladi.\n' +
    'Stol tozalanmasa natija oddiy hisob sifatida yakunlanadi; rekordni yangilasangiz — g\'alaba.\n' +
    'Boshqaruv: yashil ramkali kartani yoki kolodani bosing. «Bekor» — orqaga.\n' +
    'Klaviatura: 1–7 — ustunning pastki kartasi, Probel yoki Enter — kolodadan ochish, Z yoki Backspace — bekor qilish.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.gf{--cw:min(72px,calc((100vw - 82px)/7));--gap:min(8px,1.2vw);display:flex;flex-direction:column;gap:12px;align-items:center;padding:14px min(14px,2vw) 16px;width:max-content;max-width:100%;box-sizing:border-box}
.gf .g7{display:grid;grid-template-columns:repeat(7,var(--cw));gap:var(--gap)}
.gf .col{display:flex;flex-direction:column;min-height:calc(var(--cw)*1.42)}
.gf .col .pcard+.pcard{margin-top:calc(var(--cw)*-1.0)}
.gf .col .pcard:not(:last-child){cursor:default}
.gf .col .pcard:not(:last-child) span:nth-child(2){visibility:hidden}
.gf .slot{border-color:rgba(255,255,255,.18)}
.gf .pcard.can{box-shadow:0 0 0 3px var(--accent2),0 0 14px rgba(90,209,166,.55)}
.gf .pcard.can:hover{transform:translateY(-4px)}
.gf .pcard.out{animation:gfo .25s ease-in both}
.gf .bot{display:flex;gap:min(28px,6vw);align-items:flex-end;justify-content:center;padding-top:10px;border-top:1px dashed rgba(255,255,255,.15);width:100%}
.gf .zone{display:flex;flex-direction:column;align-items:center;gap:6px}
.gf .zl{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.65)}
.gf .pile{position:relative;width:var(--cw);height:calc(var(--cw)*1.42);cursor:pointer}
.gf .pile>.pcard,.gf .pile>.slot{position:absolute;left:0;top:0}
.gf .pile.glow .pcard:last-of-type{box-shadow:0 0 0 3px var(--accent),0 0 18px rgba(255,181,71,.7);animation:pulse 1s infinite}
.gf .cnt{position:absolute;right:-6px;bottom:-6px;z-index:3;min-width:22px;padding:2px 6px;border-radius:999px;background:#0e1226;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:11px;font-weight:800;text-align:center}
.gf .waste{position:relative;width:calc(var(--cw)*1.5);height:calc(var(--cw)*1.42)}
.gf .waste .pcard{position:absolute;top:0;cursor:default}
.gf .waste .pcard.top{animation:gfin .3s var(--ease) both}
.gf .waste .pcard.k{box-shadow:0 0 0 3px var(--bad),0 5px 12px rgba(0,0,0,.45)}
@keyframes gfin{from{transform:translateY(-50px) rotate(-10deg);opacity:0}}
@media (max-width:640px){.gf-sb{gap:6px}.gf-sb .score{min-width:70px;padding:6px 8px}.gf-sb .score b{font-size:20px}.gf{padding:12px 6px 14px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('gf-sb');
    const wrap = U.el('div', { class: 'gf felt' });
    const tabEl = U.el('div', { class: 'g7' });
    const botEl = U.el('div', { class: 'bot' });
    root.append(U.el('div', { class: 'toolbar' }, [
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); deal(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']),
      U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Bekor'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Ochiq kartadan ±1 farq qiladigan pastki kartani bosing · K ustiga hech narsa qo\'yilmaydi'));
    wrap.append(tabEl, botEl);
    let st, hist, over, fresh = false;
    const can = c => { const w = st.waste[st.waste.length - 1]; return w.rank !== 13 && Math.abs(c.rank - w.rank) === 1; };
    function deal() {
      const d = U.shuffle(U.deck());
      st = { tab: Array.from({ length: 7 }, () => d.splice(0, 5)), waste: [d.pop()], stock: d, streak: 0, bestStreak: 0, moves: 0 };
      hist = []; over = false; fresh = true; ctx.sound('flip'); render(); fresh = false;
    }
    const save = () => hist.push(JSON.stringify(st));
    function undo() { if (!hist.length || over) { ctx.sound('error'); return; } st = JSON.parse(hist.pop()); ctx.sound('move'); render(); }
    function playCol(i) {
      if (over) return;
      const col = st.tab[i]; if (!col.length) return;
      const c = col[col.length - 1];
      if (!can(c)) { ctx.sound('error'); ctx.status(st.waste[st.waste.length - 1].rank === 13 ? 'K ustiga hech narsa qo\'yilmaydi — kolodadan oching.' : 'Bu karta mos emas (±1 bo\'lishi kerak).'); return; }
      save(); st.waste.push(col.pop()); st.streak++; st.moves++; st.bestStreak = Math.max(st.bestStreak, st.streak);
      ctx.sound(st.streak >= 5 ? 'coin' : 'place');
      if (st.streak === 5 || st.streak === 10) ctx.toast(`Seriya ×${st.streak}!`);
      render();
    }
    function flip() {
      if (over || !st.stock.length) return;
      save(); st.waste.push(st.stock.pop()); st.streak = 0; ctx.sound('flip'); render();
    }
    function left() { return st.tab.reduce((a, c) => a + c.length, 0); }
    function render() {
      tabEl.innerHTML = ''; botEl.innerHTML = '';
      let di = 0;
      st.tab.forEach((col, i) => {
        const ce = U.el('div', { class: 'col' });
        if (!col.length) ce.append(U.el('div', { class: 'slot' }, U.icon('lu:check', { size: 22 })));
        col.forEach((c, k) => {
          const isTop = k === col.length - 1;
          const e = U.cardEl(c, true, isTop ? { onclick: () => playCol(i) } : {});
          if (isTop && can(c) && !over) e.classList.add('can');
          if (fresh) { e.classList.add('deal'); e.style.animationDelay = (k * 7 + i) * 22 + 'ms'; }
          ce.append(e);
        });
        tabEl.append(ce);
      });
      const n = left();
      const movable = st.tab.some(c => c.length && can(c[c.length - 1]));
      const stock = U.el('div', { class: 'pile' + (!movable && st.stock.length && !over ? ' glow' : ''), onclick: flip });
      if (st.stock.length) for (let i = Math.min(3, Math.ceil(st.stock.length / 6)) - 1; i >= 0; i--) stock.append(U.cardEl(null, false, { style: `top:${-i * 2}px;left:${-i * 2}px` }));
      else stock.append(U.el('div', { class: 'slot' }, '∅'));
      stock.append(U.el('span', { class: 'cnt' }, st.stock.length));
      const waste = U.el('div', { class: 'waste' });
      st.waste.slice(-3).forEach((c, k, arr) => {
        const top = k === arr.length - 1;
        const e = U.cardEl(c, true, { style: `left:calc(var(--cw)*${(k * .25 + (3 - arr.length) * .25).toFixed(2)})` });
        if (top) { e.classList.add('top'); if (c.rank === 13) e.classList.add('k'); } else e.style.filter = 'brightness(.85)';
        waste.append(e);
      });
      botEl.append(U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Koloda'), stock]),
        U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Ochiq karta'), waste]));
      const b = U.best('golf');
      sb.set([
        { label: 'Stolda', value: n, cls: 'p1', active: !over },
        { label: 'Seriya', value: st.streak, cls: 'p2', active: st.streak >= 3 },
        { label: 'Yurish', value: st.moves },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
      if (over) return;
      if (n === 0) {
        over = true; const score = -st.stock.length;
        const old = U.best('golf'), bb = U.best('golf', score, false);
        if (old != null && score < old) ctx.toast('Yangi rekord!');
        ctx.win(`Stol toza! Hisob: ${score} (kolodada ${st.stock.length} karta qoldi). ${st.moves} yurish, eng uzun seriya: ${st.bestStreak}. Rekord: ${bb}`);
        render();
      } else if (!st.stock.length && !movable) {
        over = true;
        const old = U.best('golf'), bb = U.best('golf', n, false);
        const summary = `${st.moves} yurish, eng uzun seriya: ${st.bestStreak}`;
        // not cleared: only beating the record counts as a win, otherwise it is a neutral score
        if (old != null && n < old) ctx.win(`Yangi rekord! Stolda atigi ${n} ta karta qoldi (oldingi: ${old}). ${summary}.`);
        else ctx.done(`Koloda tugadi. Hisob: ${n} (stolda qolgan kartalar). ${summary}. Rekord: ${bb}`);
        render();
      } else ctx.status(movable ? `Stolda ${n} karta · yashil kartalarni oling` : 'Yurish yo\'q — kolodani bosing (Probel)');
    }
    // keyboard: 1–7 — ustun, Probel/Enter — kolodadan ochish, Z/Backspace — bekor
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key >= '1' && e.key <= '7') { e.preventDefault(); playCol(+e.key - 1); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); flip(); }
      else if (e.key === 'z' || e.key === 'Z' || e.key === 'Backspace') { e.preventDefault(); undo(); }
    });
    deal();
  },
});
