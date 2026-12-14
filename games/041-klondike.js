// Kosinka — Klondike solitaire (draw 1 or 3)
GAMES.register({
  n: 41, id: 'klondike', name: 'Kosinka', cat: 'karta', icon: 'gi:card-pickup', players: '1 kishi',
  desc: 'Klassik pasyans: barcha kartalarni masti bo\'yicha uylarga yig\'ing.',
  cover: (() => {
    const P = 'klondike-';
    const card = (x, y, r, s, red) => `<g><use href="#${P}c" x="${x}" y="${y}"/><text x="${x + 4}" y="${y + 12}" font-size="10" font-weight="800" font-family="Arial" fill="${red ? '#d42a3c' : '#1a1d29'}">${r}</text><text x="${x + 17}" y="${y + 34}" font-size="17" text-anchor="middle" font-family="Arial" fill="${red ? '#d42a3c' : '#1a1d29'}">${s}</text></g>`;
    const back = (x, y) => `<use href="#${P}k" x="${x}" y="${y}"/>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}f" cx=".5" cy=".25" r=".95"><stop offset="0" stop-color="#2a8a62"/><stop offset=".6" stop-color="#145238"/><stop offset="1" stop-color="#0a2a1d"/></radialGradient><linearGradient id="${P}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5468d8"/><stop offset="1" stop-color="#24318a"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4e6ef"/></linearGradient><filter id="${P}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-opacity=".5"/></filter><rect id="${P}c" width="34" height="48" rx="4" fill="url(#${P}w)" filter="url(#${P}s)"/><rect id="${P}k" width="34" height="48" rx="4" fill="url(#${P}b)" stroke="#f4f5fb" stroke-width="2" filter="url(#${P}s)"/></defs><rect width="320" height="200" fill="url(#${P}f)"/>`;
    s += back(20, 10) + back(23, 8) + card(64, 10, '7', '♣');
    [['A', '♠'], ['A', '♥', 1], ['2', '♦', 1], ['A', '♣']].forEach(([r, su, red], i) => { s += card(150 + i * 41, 10, r, su, red); });
    const tops = [['K', '♠'], ['Q', '♥', 1], ['J', '♣'], ['10', '♦', 1], ['9', '♠'], ['8', '♥', 1], ['7', '♣']];
    for (let i = 0; i < 7; i++) { const x = 20 + i * 41; for (let j = 0; j < i; j++) s += back(x, 68 + j * 9); s += card(x, 68 + i * 9, ...tops[i]); }
    return s + `<ellipse cx="160" cy="0" rx="200" ry="60" fill="#fff" opacity=".05"/></svg>`;
  })(),
  rules: 'Maqsad: 52 kartani to\'rtta uyga (yuqori o\'ngda) mast bo\'yicha A dan K gacha yig\'ish.\n' +
    'Ustunlarda kartalar kamayish tartibida, rangi almashib (qizil–qora) teriladi. Ochiq kartalar ketma-ketligini birga ko\'chirish mumkin.\n' +
    'Bo\'sh ustunga faqat K (qirol) yoki K bilan boshlanadigan ketma-ketlik qo\'yiladi.\n' +
    'Dastani bosing — undan 1 ta (yoki «3 tadan» rejimida 3 ta) karta ochiladi. Dasta tugasa, uni bosib qayta aylantirasiz (cheklovsiz).\n' +
    'Kartani bir marta bosing — u o\'zi mos joyga o\'tadi (imkon bo\'lsa avval uyga, aks holda ustunga). Ikki marta bosing — faqat uyga yuboradi.\n' +
    'Aniq joy tanlash uchun kartani sudrab olib boring (sichqoncha yoki barmoq).\n' +
    '«Maslahat» mumkin bo\'lgan yurishni ko\'rsatadi, «↶ Bekor» oxirgi yurishni qaytaradi, «Uyga» mumkin bo\'lgan kartalarni uylarga chiqaradi.\n' +
    'Dasta tugab, barcha kartalar ochilgach, qolgan kartalar avtomatik uylarga chiqadi.\n' +
    'Klaviatura: Probel — dastadan karta olish, H — maslahat, U — uyga, Ctrl+Z (yoki Z) — bekor qilish.\n' +
    'Rekord — eng kam yurishlar soni (har bir rejim uchun alohida).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.kl{--cw:min(74px,calc((100vw - 82px)/7));--gap:min(8px,1.2vw);display:flex;flex-direction:column;gap:10px;align-items:stretch;touch-action:manipulation;padding:12px min(14px,2vw) 18px;width:max-content;max-width:100%;box-sizing:border-box}
.kl .pcard.up{touch-action:none}
.kl .slot{border-color:rgba(255,255,255,.28);color:rgba(255,255,255,.4);background:rgba(0,0,0,.14);font-weight:800;font-size:calc(var(--cw)*.36);cursor:pointer}
.kl .g7{display:grid;grid-template-columns:repeat(7,var(--cw));gap:var(--gap);justify-content:center}
.kl .lbls{display:grid;grid-template-columns:repeat(7,var(--cw));gap:var(--gap);justify-content:center;margin-bottom:-4px}
.kl .zl{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.62);white-space:nowrap;text-align:center}
.kl .col{display:flex;flex-direction:column;min-height:calc(var(--cw)*2.2)}
.kl .pile{position:relative;width:var(--cw);height:calc(var(--cw)*1.42)}
.kl .pile>.pcard,.kl .pile>.slot{position:absolute;left:0;top:0}
.kl .stk .pcard:nth-child(2){top:-2px;left:-2px}.kl .stk .pcard:nth-child(3){top:-4px;left:-4px}
.kl .cnt{position:absolute;right:-6px;bottom:-6px;z-index:3;min-width:22px;padding:2px 6px;border-radius:999px;background:#0e1226;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:11px;font-weight:800;text-align:center;pointer-events:none}
.kl .waste{position:relative;width:var(--cw);height:calc(var(--cw)*1.42)}
.kl .waste .pcard{position:absolute;top:0}
.kl .hid{visibility:hidden}
.kl .col .pcard:not(:last-child) span:nth-child(2){visibility:hidden}
.kl .found .slot{font-size:calc(var(--cw)*.42)}
.kl .found .slot.r{color:rgba(255,140,150,.5)}
.kl .pcard.flipin{animation:klflip .3s var(--ease) both}
@keyframes klflip{from{transform:rotateY(90deg)}}
.kl .pcard.hint{box-shadow:0 0 0 3px var(--accent),0 0 18px rgba(255,181,71,.7);animation:pulse .9s ease-in-out infinite}
.kl .pcard.done{animation:klwin 1.2s ease-in-out infinite}
@keyframes klwin{50%{transform:translateY(-6px)}}
.kl-ghost{position:fixed;z-index:1000;pointer-events:none;display:flex;flex-direction:column;opacity:.95;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))}
@media (max-width:640px){.kl-sb{gap:6px}.kl-sb .score{min-width:70px;padding:6px 8px}.kl-sb .score b{font-size:20px}.kl{padding:10px 6px 14px;border-radius:16px}.kl .zl{font-size:9px;letter-spacing:.04em}}
` }));
    let drawN = 1;
    const modeSeg = U.seg([[1, '1 tadan'], [3, '3 tadan']], 1, v => { drawN = v; deal(); });
    const tb = U.el('div', { class: 'toolbar' }, [
      modeSeg,
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); deal(); } }, [U.icon('lu:rotate-ccw'), ' Yangi']),
      U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Bekor']),
      U.el('button', { class: 'btn sm', onclick: hint }, [U.icon('lu:lightbulb'), ' Maslahat']),
      U.el('button', { class: 'btn sm', onclick: autoAll }, [U.icon('lu:arrow-up-to-line'), ' Uyga']),
    ]);
    const sb = U.scoreboard(); sb.classList.add('kl-sb');
    const wrap = U.el('div', { class: 'kl felt' });
    const lbls = U.el('div', { class: 'lbls' }, [
      U.el('div', { class: 'zl' }, 'Dasta'), U.el('div', { class: 'zl' }, 'Ochiq'), U.el('div'),
      U.el('div', { class: 'zl', style: 'grid-column:span 4' }, 'Uylar  ·  A → K'),
    ]);
    const topEl = U.el('div', { class: 'g7' }), tabEl = U.el('div', { class: 'g7', style: 'margin-top:6px' });
    wrap.append(lbls, topEl, tabEl);
    const hintLine = U.el('div', { class: 'hint-text' }, 'Bosing — karta o\'zi joyiga o\'tadi · Sudrab aniq joyga qo\'ying · Probel — dasta, H — maslahat, Z — bekor');
    root.append(tb, sb, wrap, hintLine);

    let gen = 0, autoMsg = false, st, hist, moves, secs, timerOn, won, pending = null, drag = null, busy = false, fresh = false, flipped = null, hintSel = null;
    ctx.every(() => { if (timerOn && !won) { secs++; info(); } }, 1000);
    const bestKey = () => drawN === 3 ? 'klondike3' : 'klondike';

    const fits = (c, f) => f.length ? (f[f.length - 1].suit === c.suit && c.rank === f[f.length - 1].rank + 1) : c.rank === 1;
    const fitsTab = (c, col) => {
      if (!col.length) return c.rank === 13;
      const t = col[col.length - 1];
      return t.up && U.isRed(t) !== U.isRed(c) && t.rank === c.rank + 1;
    };

    function deal() {
      const d = U.shuffle(U.deck()).map(c => ({ rank: c.rank, suit: c.suit, up: false }));
      st = { stock: [], waste: [], found: [[], [], [], []], tab: [[], [], [], [], [], [], []] };
      for (let i = 0; i < 7; i++) for (let j = i; j < 7; j++) { const c = d.pop(); if (i === j) c.up = true; st.tab[j].push(c); }
      st.stock = d; hist = []; moves = 0; secs = 0; timerOn = false; won = false; busy = false; hintSel = null; gen++; autoMsg = false;
      if (pending) { clearTimeout(pending.id); pending = null; }
      if (drag) { if (drag.ghost) drag.ghost.remove(); drag = null; }
      fresh = true; ctx.sound('flip'); render(); fresh = false;
      ctx.status(drawN === 3 ? 'Dastadan 3 tadan karta ochiladi. Omad!' : 'Kartalar tarqatildi. Omad!');
    }
    const save = () => { hist.push(JSON.stringify(st)); if (hist.length > 500) hist.shift(); };
    function undo() {
      if (!hist.length || won || busy) { ctx.sound('error'); return; }
      st = JSON.parse(hist.pop()); moves++; hintSel = null; ctx.sound('move'); render();
      ctx.status(`Yurish bekor qilindi (bekor qilish ham yurish hisoblanadi) · ${moves} yurish`);
    }
    function clickStock() {
      if (won || busy) return;
      if (!st.stock.length && !st.waste.length) return;
      save();
      if (st.stock.length) {
        for (let k = 0; k < drawN && st.stock.length; k++) { const c = st.stock.pop(); c.up = true; st.waste.push(c); }
        ctx.sound('flip'); flipped = 'w';
      } else {
        st.stock = st.waste.reverse().map(c => ({ rank: c.rank, suit: c.suit, up: false })); st.waste = []; ctx.sound('move');
        // a whole pass through the stock without any other move → nothing new can happen
        st.idle = st.moved ? 0 : (st.idle || 0) + 1; st.moved = false;
        if (st.idle >= 1) ctx.status('Dastadan butun aylanishda hech qanday yurish bo\'lmadi — yurish qolmagan bo\'lishi mumkin. «Bekor» yoki «Yangi».');
      }
      moves++; timerOn = true; render(); flipped = null;
    }
    function cardsAt(src) {
      if (src.t === 'w') return st.waste.length ? [st.waste[st.waste.length - 1]] : [];
      if (src.t === 'f') { const f = st.found[src.i]; return f.length ? [f[f.length - 1]] : []; }
      if (src.t === 't') return st.tab[src.i].slice(src.idx);
      return [];
    }
    function legal(src, dest) {
      const cards = cardsAt(src);
      if (!cards.length || !cards[0].up) return false;
      if (dest.t === src.t && dest.i === src.i) return false;
      if (dest.t === 'f') return cards.length === 1 && fits(cards[0], st.found[dest.i]);
      if (dest.t === 't') return fitsTab(cards[0], st.tab[dest.i]);
      return false;
    }
    function doMove(src, dest) {
      save();
      let cards;
      if (src.t === 'w') cards = [st.waste.pop()];
      else if (src.t === 'f') cards = [st.found[src.i].pop()];
      else {
        cards = st.tab[src.i].splice(src.idx);
        const col = st.tab[src.i];
        if (col.length && !col[col.length - 1].up) { col[col.length - 1].up = true; flipped = 't' + src.i; }
      }
      (dest.t === 'f' ? st.found[dest.i] : st.tab[dest.i]).push(...cards);
      st.moved = true; st.idle = 0;
      ctx.sound(dest.t === 'f' ? 'pop' : 'place'); if (flipped && flipped[0] === 't') ctx.after(() => ctx.sound('flip'), 90);
      moves++; timerOn = true; hintSel = null; render(); flipped = null; checkWin();
      if (!won && !busy && !st.stock.length && !st.waste.length && st.tab.every(col => col.every(c => c.up))) {
        if (!autoMsg) { autoMsg = true; ctx.toast('Hamma kartalar ochiq — avtomatik yakunlash', 1600, 'lu:sparkles'); }
        const my = gen; ctx.after(() => { if (my === gen && !busy && !won) autoAll(); }, 250);
      }
    }
    function findDest(src, foundOnly) {
      const cards = cardsAt(src);
      if (!cards.length || !cards[0].up) return null;
      const toF = () => { if (src.t === 'f') return null; for (let i = 0; i < 4; i++) if (legal(src, { t: 'f', i })) return { t: 'f', i }; return null; };
      const toT = () => {
        let empty = null;
        for (let k = 1; k <= 7; k++) {
          const i = ((src.t === 't' ? src.i : -1) + k + 7) % 7;
          if (src.t === 't' && i === src.i) continue;
          if (!legal(src, { t: 't', i })) continue;
          if (st.tab[i].length) return { t: 't', i };
          if (!(src.t === 't' && src.idx === 0) && empty === null) empty = { t: 't', i };
        }
        return empty;
      };
      if (foundOnly) return toF();
      if (cards[0].rank === 1) return toF();
      // single card: prefer the foundation (otherwise a tap could shuttle a card between columns forever)
      return (cards.length === 1 && toF()) || toT();
    }
    function tryAuto(src, foundOnly) {
      if (won || busy) return;
      const d = findDest(src, foundOnly);
      if (d) doMove(src, d);
      else {
        render(); ctx.sound('error');
        const el = wrap.querySelector(`[data-src='${JSON.stringify(src)}']`); if (el) el.classList.add('shake');
      }
    }
    function tap(src) {
      const key = JSON.stringify(src), now = Date.now();
      if (pending && pending.key === key && now - pending.t < 380) {
        clearTimeout(pending.id); pending = null; tryAuto(src, true); return;
      }
      if (pending) { clearTimeout(pending.id); const f = pending.fn; pending = null; f(); }
      const fn = () => tryAuto(src, false);
      pending = { key, t: now, fn, id: ctx.after(() => { pending = null; fn(); }, 240) };
    }
    // Finds a useful move: to foundation, waste → tableau, or tableau move that reveals a card / frees a column.
    function findHint() {
      const srcs = [];
      if (st.waste.length) srcs.push({ t: 'w' });
      st.tab.forEach((col, i) => col.forEach((c, idx) => { if (c.up) srcs.push({ t: 't', i, idx }); }));
      for (const s of srcs) {
        const cards = cardsAt(s);
        if (cards.length === 1) for (let i = 0; i < 4; i++) if (legal(s, { t: 'f', i })) return { src: s, dest: { t: 'f', i } };
      }
      for (const s of srcs) {
        for (let i = 0; i < 7; i++) {
          const dest = { t: 't', i };
          if (!legal(s, dest)) continue;
          if (s.t === 'w') return { src: s, dest };
          const under = st.tab[s.i][s.idx - 1];
          if (s.idx === 0 && !st.tab[i].length) continue; // K from empty to empty — pointless
          if (s.idx === 0 || (under && !under.up)) return { src: s, dest };
          // moving the run exposes a card that can go to a foundation
          if (under && under.up && st.found.some(f => fits(under, f))) return { src: s, dest };
        }
      }
      if ((st.stock.length || st.waste.length > 1) && !(st.idle >= 1 && !st.moved)) return { stock: true };
      return null;
    }
    function hint() {
      if (won || busy) return;
      const h = findHint(); ctx.sound('click');
      if (!h) { hintSel = null; ctx.status('Foydali yurish topilmadi. Yangi o\'yin boshlashni o\'ylab ko\'ring.'); render(); return; }
      hintSel = h; render();
      ctx.status(h.stock ? 'Maslahat: dastadan karta oching' : 'Maslahat: belgilangan kartani ko\'chiring');
      ctx.after(() => { if (hintSel === h) { hintSel = null; render(); } }, 2200);
    }
    function autoAll() {
      if (won || busy) return;
      const my = gen;
      const step = () => {
        if (my !== gen) return;
        const srcs = [{ t: 'w' }];
        for (let i = 0; i < 7; i++) if (st.tab[i].length) srcs.push({ t: 't', i, idx: st.tab[i].length - 1 });
        for (const s of srcs) {
          const d = findDest(s, true);
          if (d) { busy = false; doMove(s, d); if (!won) { busy = true; ctx.after(step, 110); } return; }
        }
        busy = false;
      };
      step();
    }
    function checkWin() {
      if (st.found.every(f => f.length === 13)) {
        won = true; busy = false; timerOn = false;
        const old = U.best(bestKey()), b = U.best(bestKey(), moves, false);
        render();
        wrap.querySelectorAll('.found .pcard').forEach((e, i) => { e.classList.add('done'); e.style.animationDelay = (i * .15) + 's'; });
        if (old != null && moves < old) ctx.toast('Yangi rekord!');
        ctx.win(`Pasyans yig'ildi! ${moves} yurish, ${U.fmtTime(secs)}` + (old != null && moves < old ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
      }
    }
    function info() {
      const inF = st.found.reduce((a, f) => a + f.length, 0), b = U.best(bestKey());
      sb.set([
        { label: 'Yurishlar', value: moves, cls: 'p1', active: !won },
        { label: 'Vaqt', value: U.fmtTime(secs) },
        { label: 'Uylarda', value: inF + '/52', cls: 'p2' },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
    }

    const isHint = src => hintSel && hintSel.src && JSON.stringify(hintSel.src) === JSON.stringify(src);
    let dealIdx = 0;
    function cardNode(c, src, extra = {}) {
      const el = U.cardEl(c, c.up, Object.assign({ 'data-src': src ? JSON.stringify(src) : null }, extra));
      if (c.up && src) {
        el.classList.add('up');
        el.addEventListener('pointerdown', e => startDrag(e, src, el));
        if (isHint(src)) el.classList.add('hint');
      }
      if (fresh) { el.classList.add('deal'); el.style.animationDelay = (dealIdx++ * 22) + 'ms'; }
      return el;
    }
    function render() {
      dealIdx = 0;
      topEl.innerHTML = ''; tabEl.innerHTML = '';
      // stock
      const stock = U.el('div', { class: 'pile stk', onclick: clickStock, style: 'cursor:pointer' });
      if (st.stock.length) {
        const n = Math.min(3, Math.ceil(st.stock.length / 8));
        for (let k = n - 1; k >= 0; k--) stock.append(U.cardEl(null, false, { style: `top:${-k * 2}px;left:${-k * 2}px` }));
        if (hintSel && hintSel.stock) stock.lastChild.classList.add('hint');
        stock.append(U.el('span', { class: 'cnt' }, st.stock.length));
      } else stock.append(U.el('div', { class: 'slot' + (hintSel && hintSel.stock ? ' hint' : '') }, U.icon(st.waste.length ? 'lu:rotate-ccw' : 'lu:x', { size: 26 })));
      topEl.append(stock);
      // waste (fanned top 3 in draw-3 mode)
      const waste = U.el('div', { class: 'waste' });
      const show = st.waste.slice(-(drawN === 3 ? 3 : 2));
      if (!show.length) waste.append(U.el('div', { class: 'slot', style: 'border-color:rgba(255,255,255,.12);position:absolute' }));
      show.forEach((c, k) => {
        const top = k === show.length - 1;
        const el = top ? cardNode(c, { t: 'w' }) : U.cardEl(c, true);
        el.style.left = drawN === 3 ? `calc(var(--cw)*${(.26 * k).toFixed(2)})` : '0px';
        if (top && flipped === 'w') el.classList.add('flipin');
        if (!top) el.style.pointerEvents = 'none';
        waste.append(el);
      });
      topEl.append(waste);
      topEl.append(U.el('div'));
      st.found.forEach((f, i) => {
        const box = U.el('div', { class: 'pile found', 'data-pile': JSON.stringify({ t: 'f', i }) });
        box.append(f.length ? cardNode(f[f.length - 1], { t: 'f', i }) : U.el('div', { class: 'slot' + (hintSel && hintSel.dest && hintSel.dest.t === 'f' && hintSel.dest.i === i ? ' hint' : '') }, 'A'));
        topEl.append(box);
      });
      st.tab.forEach((col, i) => {
        const ce = U.el('div', { class: 'col', 'data-pile': JSON.stringify({ t: 't', i }) });
        if (!col.length) ce.append(U.el('div', { class: 'slot' }, 'K'));
        const tight = col.length > 13 ? -1.16 : -1.06;
        col.forEach((c, idx) => {
          const prev = col[idx - 1];
          const m = idx === 0 ? 0 : (prev.up ? tight : -1.26);
          const el = cardNode(c, c.up ? { t: 't', i, idx } : null, { style: idx ? `margin-top:calc(var(--cw)*${m})` : null });
          if (flipped === 't' + i && idx === col.length - 1) el.classList.add('flipin');
          ce.append(el);
        });
        tabEl.append(ce);
      });
      info();
    }

    // ---- drag & tap ----
    function startDrag(e, src, el) {
      if (won || busy || (e.button !== undefined && e.button > 0)) return;
      e.preventDefault();
      drag = { src, el, x: e.clientX, y: e.clientY, started: false, ghost: null, els: [] };
    }
    ctx.on(window, 'pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.started) {
        if (Math.hypot(dx, dy) < 7) return;
        drag.started = true;
        const els = [drag.el];
        if (drag.src.t === 't') { let n = drag.el.nextElementSibling; while (n) { els.push(n); n = n.nextElementSibling; } }
        const r = drag.el.getBoundingClientRect();
        drag.ox = drag.x - r.left; drag.oy = drag.y - r.top;
        const g = U.el('div', { class: 'kl-ghost', style: `--cw:${r.width}px` });
        els.forEach(x => { const cl = x.cloneNode(true); cl.classList.remove('deal', 'hint', 'flipin'); cl.style.position = 'static'; cl.style.left = ''; g.append(cl); x.classList.add('hid'); });
        g.firstChild.style.marginTop = '0';
        drag.ghost = g; drag.els = els; (document.fullscreenElement || document.querySelector('.pseudo-fs') || document.body).append(g);
      }
      drag.ghost.style.left = (e.clientX - drag.ox) + 'px';
      drag.ghost.style.top = (e.clientY - drag.oy) + 'px';
    });
    const endDrag = e => {
      if (!drag) return;
      const d = drag; drag = null;
      if (!d.started) { tap(d.src); return; }
      d.ghost.remove();
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const p = t && t.closest('[data-pile]');
      if (p) {
        const dest = JSON.parse(p.getAttribute('data-pile'));
        if (legal(d.src, dest)) { doMove(d.src, dest); return; }
      }
      ctx.sound('error'); render();
    };
    ctx.on(window, 'pointerup', endDrag);
    ctx.on(window, 'keydown', e => {
      if (e.altKey || e.metaKey) return;
      const k = e.key.toLowerCase();
      if (e.ctrlKey) { if (k === 'z') { e.preventDefault(); undo(); } return; }
      if (k === ' ') { e.preventDefault(); clickStock(); }
      else if (k === 'z') undo();
      else if (k === 'h') hint();
      else if (k === 'u') autoAll();
    });
    ctx.on(window, 'pointercancel', () => { if (drag) { if (drag.ghost) drag.ghost.remove(); drag = null; render(); } });

    deal();
    return () => { document.querySelectorAll('.kl-ghost').forEach(g => g.remove()); };
  },
});
