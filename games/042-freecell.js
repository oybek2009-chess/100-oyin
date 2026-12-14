// Erkin kataklar — FreeCell solitaire
GAMES.register({
  n: 42, id: 'freecell', name: 'Erkin kataklar', cat: 'karta', icon: 'gi:card-exchange', players: '1 kishi',
  desc: 'Barcha kartalar ochiq: 4 ta bo\'sh katak yordamida hammasini uylarga yig\'ing.',
  cover: (() => {
    const P = 'freecell-';
    const card = (x, y, r, s, red, rot, part) => `<g${rot ? ` transform="rotate(${rot} ${x + 15} ${y + 21})"` : ''} fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial"><use href="#${P}c" x="${x}" y="${y}"/><text x="${x + 3}" y="${y + 10}" font-size="9" font-weight="800">${r}${s}</text>${part ? '' : `<text x="${x + 15}" y="${y + 31}" font-size="15" text-anchor="middle">${s}</text>`}</g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}f" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#2c5fa0"/><stop offset=".6" stop-color="#163261"/><stop offset="1" stop-color="#0b1834"/></radialGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><filter id="${P}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dy="2" stdDeviation="1.5" flood-opacity=".5"/></filter><filter id="${P}g" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dy="6" stdDeviation="5" flood-color="#ffb547" flood-opacity=".8"/></filter><rect id="${P}c" width="30" height="42" rx="4" fill="url(#${P}w)" filter="url(#${P}s)"/></defs><rect width="320" height="200" fill="url(#${P}f)"/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${14 + i * 35}" y="10" width="30" height="42" rx="4" fill="#0a1530" fill-opacity=".45" stroke="#8fb3ff" stroke-opacity=".45" stroke-dasharray="3 3"/>`;
    s += card(49, 10, 'Q', '♦', 1);
    [['A', '♠'], ['2', '♥', 1], ['A', '♦', 1], ['3', '♣']].forEach(([r, su, red], i) => { s += card(172 + i * 35, 10, r, su, red); });
    const R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], S = ['♠', '♥', '♦', '♣'];
    for (let c = 0; c < 8; c++) { const n = c === 6 ? 1 : 2 + (c * 5) % 3; for (let j = 0; j < n; j++) { const k = (c * 7 + j * 5) % 52; s += card(14 + c * 37, 64 + j * 15, R[k % 13], S[k % 4], (k % 4) % 3 !== 0, 0, j < n - 1); } }
    s += `<g filter="url(#${P}g)">${card(236, 108, 'J', '♠', 0, 14)}</g>`;
    return s + `</svg>`;
  })(),
  rules: 'Maqsad: 52 kartani to\'rtta uyga (yuqori o\'ngda) mast bo\'yicha A dan K gacha yig\'ish.\n' +
    'Ustunlarda karta kamayish tartibida va rangi almashib (qizil–qora) qo\'yiladi. Bo\'sh ustunga istalgan karta qo\'yiladi.\n' +
    'Yuqori chapdagi 4 ta erkin katakka bittadan istalgan kartani vaqtincha qo\'yish mumkin.\n' +
    'Bir yo\'la bir nechta kartani ko\'chirish mumkin, lekin soni cheklangan: (bo\'sh kataklar + 1) × 2^(bo\'sh ustunlar). Hozirgi chegara hisoblagichda ko\'rinadi.\n' +
    'Boshqaruv: kartani bosib tanlang (u bilan pastdagi kartalar ham tanlanadi), so\'ng borish joyini bosing — mos joylar yashil ramka bilan ko\'rsatiladi.\n' +
    'Tanlangan kartani yana bir bor bosish — avtomatik joyga yuboradi (uy → ustun → bo\'sh katak).\n' +
    'Xavfsiz kartalar (boshqa kartalarga endi kerak bo\'lmaganlari) uylarga o\'zi chiqadi. «Bekor» oxirgi yurishni qaytaradi, «Maslahat» foydali yurishni ko\'rsatadi.\n' +
    'Yurish qolmasa, bu holat yuqorida yoziladi — orqaga qayting yoki yangi o\'yin boshlang.\n' +
    'Klaviatura: H — maslahat, Ctrl+Z (yoki Z) — bekor qilish.\n' +
    'Rekord — eng kam yurishlar soni.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.fc{--cw:min(70px,calc((100vw - 92px)/8));--gap:min(8px,1vw);display:flex;flex-direction:column;gap:8px;align-items:stretch;padding:12px min(14px,2vw) 18px;width:max-content;max-width:100%;box-sizing:border-box}
.fc .slot{border-color:rgba(255,255,255,.28);color:rgba(255,255,255,.4);background:rgba(0,0,0,.14);font-weight:800;font-size:calc(var(--cw)*.36);cursor:pointer}
.fc .slot.cell{border-style:solid;border-color:rgba(255,255,255,.18);background:rgba(0,0,0,.25)}
.fc .g8{display:grid;grid-template-columns:repeat(8,var(--cw));gap:var(--gap);justify-content:center}
.fc .zl{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.62);text-align:center;white-space:nowrap}
.fc .col{display:flex;flex-direction:column;min-height:calc(var(--cw)*3);cursor:pointer;border-radius:calc(var(--cw)*.12)}
.fc .col .pcard:not(:last-child) span:nth-child(2){visibility:hidden}
.fc .pcard.sel{transform:translateY(calc(var(--cw)*-.1));outline:3px solid var(--accent);outline-offset:0}
.fc .tgt{box-shadow:0 0 0 3px var(--accent2),0 0 14px rgba(90,209,166,.6)!important}
.fc .col.tgt{box-shadow:none!important}
.fc .col.tgt>:last-child{box-shadow:0 0 0 3px var(--accent2),0 0 14px rgba(90,209,166,.6)}
.fc .pcard.done{animation:fcwin 1.2s ease-in-out infinite}
@keyframes fcwin{50%{transform:translateY(-6px)}}
.fc-sb .score b{font-variant-numeric:tabular-nums}
@media (max-width:640px){.fc-sb{gap:6px}.fc-sb .score{min-width:70px;padding:6px 8px}.fc-sb .score b{font-size:20px}.fc{padding:10px 5px 14px;border-radius:16px}.fc .zl{font-size:9px;letter-spacing:.04em}}
` }));
    const sb = U.scoreboard(); sb.classList.add('fc-sb');
    const wrap = U.el('div', { class: 'fc felt' });
    const lbl = U.el('div', { class: 'g8' }, [U.el('div', { class: 'zl', style: 'grid-column:span 4' }, 'Erkin kataklar'), U.el('div', { class: 'zl', style: 'grid-column:span 4' }, 'Uylar · A → K')]);
    const topEl = U.el('div', { class: 'g8' }), tabEl = U.el('div', { class: 'g8', style: 'margin-top:8px' });
    root.append(U.el('div', { class: 'toolbar' }, [
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); deal(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']),
      U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Bekor']),
      U.el('button', { class: 'btn sm', onclick: hint }, [U.icon('lu:lightbulb'), ' Maslahat']),
    ]), sb, wrap, U.el('div', { class: 'hint-text' }, 'Kartani bosing → yashil joyni bosing · Ikki marta bosish — avtomatik ko\'chirish'));
    wrap.append(lbl, topEl, tabEl);

    let st, hist, moves, sel, won, secs, timerOn, fresh = false, hintMv = null;
    ctx.every(() => { if (timerOn && !won) { secs++; info(); } }, 1000);
    const fits = (c, f) => f.length ? (f[f.length - 1].suit === c.suit && c.rank === f[f.length - 1].rank + 1) : c.rank === 1;
    const onTop = (c, t) => U.isRed(t) !== U.isRed(c) && t.rank === c.rank + 1;

    function deal() {
      const d = U.shuffle(U.deck());
      st = { cells: [null, null, null, null], found: [[], [], [], []], tab: [[], [], [], [], [], [], [], []] };
      d.forEach((c, i) => st.tab[i % 8].push(c));
      hist = []; moves = 0; sel = null; won = false; secs = 0; timerOn = false; hintMv = null;
      autoSafe();
      fresh = true; ctx.sound('flip'); render(); fresh = false;
      ctx.status('Kartalar tarqatildi. Omad!');
    }
    function undo() { if (!hist.length || won) { ctx.sound('error'); return; } st = JSON.parse(hist.pop()); sel = null; hintMv = null; moves++; ctx.sound('move'); render(); ctx.status(`Yurish bekor qilindi (bu ham yurish hisoblanadi) · ${moves} yurish`); }
    const freeCells = () => st.cells.filter(c => !c).length;
    const emptyCols = () => st.tab.filter(c => !c.length).length;
    const maxMove = destEmpty => (freeCells() + 1) * Math.pow(2, Math.max(0, emptyCols() - (destEmpty ? 1 : 0)));
    function cardsAt(src) {
      if (src.t === 'c') return st.cells[src.i] ? [st.cells[src.i]] : [];
      if (src.t === 't') return st.tab[src.i].slice(src.idx);
      return [];
    }
    function isSeq(cards) { for (let k = 1; k < cards.length; k++) if (!onTop(cards[k], cards[k - 1])) return false; return cards.length > 0; }
    function legal(src, dest) {
      const cards = cardsAt(src);
      if (!isSeq(cards)) return false;
      if (dest.t === src.t && dest.i === src.i) return false;
      if (dest.t === 'f') return cards.length === 1 && fits(cards[0], st.found[dest.i]);
      if (dest.t === 'c') return cards.length === 1 && !st.cells[dest.i];
      const col = st.tab[dest.i];
      if (cards.length > maxMove(!col.length)) return false;
      return !col.length || onTop(cards[0], col[col.length - 1]);
    }
    function take(src) {
      if (src.t === 'c') { const c = st.cells[src.i]; st.cells[src.i] = null; return [c]; }
      if (src.t === 'f') return [st.found[src.i].pop()];
      return st.tab[src.i].splice(src.idx);
    }
    function put(dest, cards) {
      if (dest.t === 'c') st.cells[dest.i] = cards[0];
      else if (dest.t === 'f') st.found[dest.i].push(cards[0]);
      else st.tab[dest.i].push(...cards);
    }
    function doMove(src, dest) {
      hist.push(JSON.stringify(st)); if (hist.length > 500) hist.shift();
      put(dest, take(src)); moves++; timerOn = true; sel = null; hintMv = null;
      ctx.sound(dest.t === 'f' ? 'pop' : 'place');
      if (autoSafe()) ctx.after(() => ctx.sound('pop'), 120);
      render(); checkWin();
      if (!won) {
        if (!findHint(false)) ctx.status('Yurish qolmadi! «Bekor» bilan orqaga qayting yoki yangi o\'yin boshlang');
        else { const inF = st.found.reduce((a, f) => a + f.length, 0); ctx.status(`Yurish: ${moves} · Uylarda: ${inF}/52 · Bo'sh kataklar: ${freeCells()}`); }
      }
    }
    function safe(c) {
      if (!fits(c, st.found.find(f => f.length && f[0].suit === c.suit) || [])) return false;
      if (c.rank <= 2) return true;
      const reds = U.isRed(c);
      const opp = [0, 1, 2, 3].filter(s => (s === 1 || s === 2) !== reds);
      return opp.every(s => { const f = st.found.find(f => f.length && f[0].suit === s); return f && f.length >= c.rank - 1; });
    }
    function autoSafe() {
      let moved = true, any = false;
      while (moved) {
        moved = false;
        const srcs = [];
        st.cells.forEach((c, i) => c && srcs.push({ t: 'c', i }));
        st.tab.forEach((col, i) => col.length && srcs.push({ t: 't', i, idx: col.length - 1 }));
        for (const s of srcs) {
          const c = cardsAt(s)[0];
          if (!safe(c)) continue;
          const fi = st.found.findIndex(f => fits(c, f));
          if (fi < 0) continue;
          put({ t: 'f', i: fi }, take(s)); moved = any = true; break;
        }
      }
      return any;
    }
    function autoDest(src) {
      const cards = cardsAt(src);
      if (cards.length === 1) for (let i = 0; i < 4; i++) if (legal(src, { t: 'f', i })) return { t: 'f', i };
      let empty = null;
      for (let i = 0; i < 8; i++) {
        if (!legal(src, { t: 't', i })) continue;
        if (st.tab[i].length) return { t: 't', i };
        if (empty === null && !(src.t === 't' && src.idx === 0)) empty = { t: 't', i };
      }
      if (empty) return empty;
      if (cards.length === 1 && src.t !== 'c') { const ci = st.cells.findIndex(c => !c); if (ci >= 0) return { t: 'c', i: ci }; }
      return null;
    }
    function flash(msg) { ctx.sound('error'); ctx.status(msg); }
    function clickCard(src) {
      if (won) return;
      if (sel) {
        if (JSON.stringify(sel) === JSON.stringify(src)) {
          const d = autoDest(src);
          if (d) doMove(src, d); else { sel = null; render(); flash('Bu karta uchun joy yo\'q'); }
          return;
        }
        const dest = src.t === 'c' ? { t: 'c', i: src.i } : { t: 't', i: src.i };
        if (legal(sel, dest)) { doMove(sel, dest); return; }
      }
      const cards = cardsAt(src);
      if (!isSeq(cards)) { sel = null; render(); flash('Bu kartalar ketma-ket emas — pastrog\'ini tanlang'); return; }
      sel = src; ctx.sound('click'); render();
      const n = cards.length;
      if (src.t === 't' && n > 1 && n > maxMove(false)) ctx.status(`Hozir ko'pi bilan ${maxMove(false)} ta karta ko'chirish mumkin`);
      else ctx.status(n > 1 ? `${n} ta karta tanlandi — yashil joyni bosing` : `${U.cardLabel(cards[0])} tanlandi — yashil joyni bosing`);
    }
    function clickPile(dest) {
      if (won || !sel) return;
      if (legal(sel, dest)) doMove(sel, dest);
      else { const n = cardsAt(sel).length; sel = null; render(); flash(n > 1 && dest.t === 't' ? `Bu yerga ${n} ta karta sig'maydi yoki mos emas` : 'Bu yurish mumkin emas'); }
    }
    // Scores every legal move and returns the most useful one. avoid=true skips moves that lead back to a
    // position already seen (prevents hint ping-pong).
    function findHint(avoid = true) {
      const seen = avoid ? new Set(hist) : null;
      const ok = (s, d) => {
        if (!avoid) return true;
        const save = JSON.stringify(st); put(d, take(s)); const k = JSON.stringify(st); st = JSON.parse(save);
        return !seen.has(k);
      };
      const fLen = suit => { const f = st.found.find(f => f.length && f[0].suit === suit); return f ? f.length : 0; };
      const low = c => c.rank <= fLen(c.suit) + 2; // needed soon by a foundation
      const depthLow = col => { for (let k = col.length - 1; k >= 0; k--) if (low(col[k])) return col.length - 1 - k; return 99; };
      const srcs = [];
      st.cells.forEach((c, i) => c && srcs.push({ t: 'c', i }));
      st.tab.forEach((col, i) => { for (let idx = col.length - 1; idx >= 0 && isSeq(col.slice(idx)); idx--) srcs.push({ t: 't', i, idx }); });
      let best = null;
      const consider = (s, d, sc) => { if ((!best || sc > best.sc) && ok(s, d)) best = { s, d, sc }; };
      for (const s of srcs) {
        const cards = cardsAt(s), col = s.t === 't' ? st.tab[s.i] : null;
        const under = col && s.idx > 0 ? col[s.idx - 1] : null;
        // tableau → tableau: moving a run that already sits on its correct parent is pointless
        const sitsWell = under && onTop(cards[0], under);
        let srcGain = 0;
        if (col) { if (!under) srcGain += 60; else if (st.found.some(f => fits(under, f))) srcGain += 120; else srcGain += 40 - Math.min(40, depthLow(col.slice(0, s.idx)) * 8); }
        if (s.t === 'c') srcGain += 50;
        for (let i = 0; i < 4; i++) if (legal(s, { t: 'f', i })) consider(s, { t: 'f', i }, 1000);
        for (let i = 0; i < 8; i++) {
          const d = { t: 't', i };
          if (!legal(s, d)) continue;
          if (st.tab[i].length) { if (sitsWell) continue; consider(s, d, 100 + srcGain + cards.length * 3 - (depthLow(st.tab[i]) < 99 ? 30 : 0)); }
          else if (col && s.idx > 0 && !sitsWell) consider(s, d, 20 + srcGain);
        }
      }
      if (!best || best.sc < 100) {
        const ci = st.cells.findIndex(c => !c);
        // only park cards in cells when that can actually dig out a soon-needed card
        if (ci >= 0) st.tab.forEach((col, i) => { if (col.length) { const dl = depthLow(col); if (!avoid || dl <= freeCells()) consider({ t: 't', i, idx: col.length - 1 }, { t: 'c', i: ci }, 90 - dl * 10); } });
      }
      return best && { s: best.s, d: best.d };
    }
    function hint() {
      if (won) return;
      const h = findHint(); ctx.sound('click');
      if (!h) { ctx.status(findHint(false) ? 'Aniq foydali yurish topilmadi — o\'zingiz o\'ylab ko\'ring yoki «Bekor» bilan qayting' : 'Yurish qolmadi — «Bekor» bilan orqaga qayting yoki yangi o\'yin boshlang'); return; }
      hintMv = h; sel = null; render(); ctx.status('Maslahat: belgilangan kartani yashil joyga ko\'chiring');
      ctx.after(() => { if (hintMv === h) { hintMv = null; render(); } }, 2200);
    }
    function checkWin() {
      if (st.found.every(f => f.length === 13)) {
        won = true; timerOn = false;
        const old = U.best('freecell'); const b = U.best('freecell', moves, false);
        render();
        wrap.querySelectorAll('.pcard').forEach((e, i) => { e.classList.add('done'); e.style.animationDelay = (i * .15) + 's'; });
        if (old != null && moves < old) ctx.toast('Yangi rekord!');
        ctx.win(`Pasyans yig'ildi! ${moves} yurish, ${U.fmtTime(secs)}` + (old != null && moves < old ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
      }
    }
    function info() {
      const b = U.best('freecell');
      sb.set([
        { label: 'Yurishlar', value: moves, cls: 'p1', active: !won },
        { label: 'Vaqt', value: U.fmtTime(secs) },
        { label: 'Bir yo\'la', value: maxMove(false) + ' ta', cls: 'p2' },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
    }
    const same = (a, b) => a && b && JSON.stringify(a) === JSON.stringify(b);
    const isTgt = dest => sel ? legal(sel, dest) : (hintMv && same(hintMv.d, dest));
    function render() {
      let di = 0;
      const mk = (c, attrs) => { const e = U.cardEl(c, true, attrs); if (fresh) { e.classList.add('deal'); e.style.animationDelay = (di++ * 14) + 'ms'; } return e; };
      topEl.innerHTML = ''; tabEl.innerHTML = '';
      st.cells.forEach((c, i) => {
        const src = { t: 'c', i };
        const e = c ? mk(c, { onclick: () => clickCard(src) }) : U.el('div', { class: 'slot cell', onclick: () => clickPile(src) }, '');
        if (c && (same(sel, src) || (hintMv && same(hintMv.s, src)))) e.classList.add('sel');
        if (!c && isTgt(src)) e.classList.add('tgt');
        topEl.append(e);
      });
      st.found.forEach((f, i) => {
        const dest = { t: 'f', i };
        const e = f.length ? mk(f[f.length - 1], { onclick: () => clickPile(dest) }) : U.el('div', { class: 'slot', onclick: () => clickPile(dest) }, 'A');
        if (isTgt(dest)) e.classList.add('tgt');
        if (won) e.classList.add('done');
        topEl.append(e);
      });
      st.tab.forEach((col, i) => {
        const ce = U.el('div', { class: 'col' + (isTgt({ t: 't', i }) ? ' tgt' : '') });
        ce.addEventListener('click', e => { if (e.target === ce) clickPile({ t: 't', i }); });
        if (!col.length) ce.append(U.el('div', { class: 'slot', onclick: () => clickPile({ t: 't', i }) }));
        const selIdx = sel && sel.t === 't' && sel.i === i ? sel.idx : hintMv && hintMv.s.t === 't' && hintMv.s.i === i ? hintMv.s.idx : 99;
        const ov = col.length > 12 ? -1.18 : col.length > 9 ? -1.12 : -1.04;
        col.forEach((c, idx) => {
          const e = mk(c, { style: idx ? `margin-top:calc(var(--cw)*${ov})` : null, onclick: ev => { ev.stopPropagation(); clickCard({ t: 't', i, idx }); } });
          if (idx >= selIdx) e.classList.add('sel');
          ce.append(e);
        });
        tabEl.append(ce);
      });
      info();
    }
    ctx.on(window, 'keydown', e => {
      if (e.altKey || e.metaKey) return;
      const k = e.key.toLowerCase();
      if (e.ctrlKey) { if (k === 'z') { e.preventDefault(); undo(); } return; }
      if (k === 'z') undo(); else if (k === 'h') hint();
    });
    deal();
  },
});
