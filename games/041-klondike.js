// Kosinka — Klondike solitaire (draw 1)
GAMES.register({
  n: 41, id: 'klondike', name: 'Kosinka', cat: 'karta', icon: '🃏', players: '1 kishi',
  desc: 'Klassik pasyans: barcha kartalarni masti bo\'yicha uylarga yig\'ing.',
  rules: 'Maqsad: 52 kartani to\'rtta uyga (yuqori o\'ngda) mast bo\'yicha A dan K gacha yig\'ish.\n' +
    'Ustunlarda kartalar kamayish tartibida, rangi almashib (qizil-qora) teriladi. Bo\'sh ustunga faqat K (qirol) qo\'yiladi.\n' +
    'Dastadan (yuqori chap) bosib bittadan karta ochiladi. Dasta tugasa, uni bosib qayta aylantirasiz (cheklovsiz).\n' +
    'Boshqaruv: kartani bir marta bosing — u o\'zi mos joyga o\'tadi (avval ustunga, A esa uyga). Ikki marta bosing — uyga yuboradi.\n' +
    'Aniq joy tanlash uchun kartani sudrab olib boring (sichqoncha yoki barmoq).\n' +
    '"Bekor qilish" — oxirgi yurishni qaytaradi. "Hammasini uyga" — mumkin bo\'lgan barcha kartalarni uylarga chiqaradi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.kl{--cw:min(64px,calc((100vw - 56px)/7 - 5px));display:flex;flex-direction:column;gap:12px;align-items:center;touch-action:manipulation}
.kl .pcard,.kl .slot{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.26);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);border-radius:calc(var(--cw)*.12);transition:transform .15s,opacity .15s}
.kl .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.kl .pcard.back{border-width:calc(var(--cw)*.04)}
.kl .pcard.up{touch-action:none}
.kl .slot{border:2px dashed #3a4170;display:flex;align-items:center;justify-content:center;color:#4a5288;font-size:calc(var(--cw)*.38);cursor:pointer;flex:none}
.kl .g7{display:grid;grid-template-columns:repeat(7,var(--cw));gap:5px;justify-content:center}
.kl .col{display:flex;flex-direction:column;min-height:calc(var(--cw)*2.2)}
.kl .hid{visibility:hidden}
.kl .flash{animation:klf .3s}
@keyframes klf{50%{transform:translateX(4px)}}
.kl-ghost{position:fixed;z-index:1000;pointer-events:none;display:flex;flex-direction:column;opacity:.92}
` }));
    const wrap = U.el('div', { class: 'kl' });
    const topEl = U.el('div', { class: 'g7' }), tabEl = U.el('div', { class: 'g7' });
    const bar = U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: deal }, 'Yangi o\'yin'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Bekor qilish'),
      U.el('button', { class: 'btn', onclick: autoAll }, '⬆ Hammasini uyga'),
    ]);
    wrap.append(topEl, tabEl);
    root.append(bar, wrap);

    let st, hist, moves, secs, timerOn, won, pending = null, drag = null, busy = false;
    ctx.every(() => { if (timerOn && !won) { secs++; info(); } }, 1000);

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
      st.stock = d; hist = []; moves = 0; secs = 0; timerOn = false; won = false; busy = false;
      render();
    }
    const save = () => { hist.push(JSON.stringify(st)); if (hist.length > 500) hist.shift(); };
    function undo() {
      if (!hist.length || won || busy) return;
      st = JSON.parse(hist.pop()); moves++; render();
    }
    function clickStock() {
      if (won || busy) return;
      if (!st.stock.length && !st.waste.length) return;
      save();
      if (st.stock.length) { const c = st.stock.pop(); c.up = true; st.waste.push(c); }
      else { st.stock = st.waste.reverse().map(c => ({ rank: c.rank, suit: c.suit, up: false })); st.waste = []; }
      moves++; timerOn = true; render();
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
        if (col.length && !col[col.length - 1].up) col[col.length - 1].up = true;
      }
      (dest.t === 'f' ? st.found[dest.i] : st.tab[dest.i]).push(...cards);
      moves++; timerOn = true; render(); checkWin();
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
      return toT() || toF();
    }
    function tryAuto(src, foundOnly) {
      if (won || busy) return;
      const d = findDest(src, foundOnly);
      if (d) doMove(src, d);
      else { render(); const el = wrap.querySelector(`[data-src='${JSON.stringify(src)}']`); if (el) el.classList.add('flash'); }
    }
    function tap(src) {
      const key = JSON.stringify(src), now = Date.now();
      if (pending && pending.key === key && now - pending.t < 380) {
        clearTimeout(pending.id); pending = null; tryAuto(src, true); return;
      }
      if (pending) { clearTimeout(pending.id); const f = pending.fn; pending = null; f(); }
      const fn = () => tryAuto(src, false);
      pending = { key, t: now, fn, id: ctx.after(() => { pending = null; fn(); }, 260) };
    }
    function autoAll() {
      if (won || busy) return;
      const step = () => {
        const srcs = [{ t: 'w' }];
        for (let i = 0; i < 7; i++) if (st.tab[i].length) srcs.push({ t: 't', i, idx: st.tab[i].length - 1 });
        for (const s of srcs) {
          const d = findDest(s, true);
          if (d) { busy = false; doMove(s, d); if (!won) { busy = true; ctx.after(step, 90); } return; }
        }
        busy = false;
      };
      step();
    }
    function checkWin() {
      if (st.found.every(f => f.length === 13)) {
        won = true; busy = false;
        const b = U.best('klondike', moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurish, ${fmt(secs)}. Eng yaxshi: ${b} yurish`);
      }
    }
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    function info() { if (!won) ctx.status(`Yurishlar: ${moves} · Vaqt: ${fmt(secs)} · Uyda: ${st.found.reduce((a, f) => a + f.length, 0)}/52`); }

    function cardNode(c, src, extra = {}) {
      const el = U.cardEl(c, c.up, Object.assign({ 'data-src': src ? JSON.stringify(src) : null }, extra));
      if (c.up && src) {
        el.classList.add('up');
        el.addEventListener('pointerdown', e => startDrag(e, src, el));
      }
      return el;
    }
    function render() {
      topEl.innerHTML = ''; tabEl.innerHTML = '';
      topEl.append(st.stock.length ? U.cardEl(null, false, { onclick: clickStock }) : U.el('div', { class: 'slot', onclick: clickStock }, st.waste.length ? '↻' : ''));
      const w = st.waste[st.waste.length - 1];
      topEl.append(w ? cardNode(w, { t: 'w' }) : U.el('div', { class: 'slot', style: 'border-color:transparent' }));
      topEl.append(U.el('div'));
      st.found.forEach((f, i) => {
        const box = U.el('div', { 'data-pile': JSON.stringify({ t: 'f', i }) });
        box.append(f.length ? cardNode(f[f.length - 1], { t: 'f', i }) : U.el('div', { class: 'slot' }, 'A'));
        topEl.append(box);
      });
      st.tab.forEach((col, i) => {
        const ce = U.el('div', { class: 'col', 'data-pile': JSON.stringify({ t: 't', i }) });
        if (!col.length) ce.append(U.el('div', { class: 'slot' }, 'K'));
        col.forEach((c, idx) => {
          const prev = col[idx - 1];
          const m = idx === 0 ? 0 : (prev.up ? -1.06 : -1.24);
          ce.append(cardNode(c, c.up ? { t: 't', i, idx } : null, { style: idx ? `margin-top:calc(var(--cw)*${m})` : null }));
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
        const g = U.el('div', { class: 'kl-ghost' });
        els.forEach(x => { g.append(x.cloneNode(true)); x.classList.add('hid'); });
        g.firstChild.style.marginTop = '0';
        drag.ghost = g; drag.els = els; wrap.append(g);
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
      render();
    };
    ctx.on(window, 'pointerup', endDrag);
    ctx.on(window, 'pointercancel', () => { if (drag) { if (drag.ghost) drag.ghost.remove(); drag = null; render(); } });

    deal();
  },
});
