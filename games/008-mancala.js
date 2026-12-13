GAMES.register({
  n: 8,
  id: 'mancala',
  name: 'Mankala',
  cat: 'stol',
  icon: '🥜',
  players: '1–2 kishi',
  desc: 'Kalah: donlarni chuqurchalarga tarqatib, omboringizni to\'ldiring.',
  rules: 'Har bir o\'yinchida 6 ta chuqurcha (har birida 4 ta don) va o\'ng tomonida ombor bor. Sizning chuqurchalaringiz — pastki qator.\nYurish: o\'z chuqurchangizni tanlaysiz, undagi barcha donlar soat miliga teskari yo\'nalishda bittadan tarqatiladi (o\'z omboringizga ham, raqib omboriga emas).\nOxirgi don omboringizga tushsa — yana yurasiz.\nOxirgi don o\'zingizning bo\'sh chuqurchangizga tushsa va qarshisidagi raqib chuqurchasida don bo\'lsa — ikkalasi ham omboringizga o\'tadi.\nBir tomonning chuqurchalari bo\'shab qolganda o\'yin tugaydi, qolgan donlar egasining omboriga o\'tadi. Ko\'p donli yutadi.\nBoshqaruv: chuqurchani bosing.',
  start(root, ctx) {
    // pits 0..5 player A (bottom, left->right), 6 = A store, 7..12 player B (top, right->left), 13 = B store
    let b, turn, over, mode = 'ai', busy = false, lastPit = -1, msg = '';
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const boardEl = U.el('div', { style: 'display:flex;gap:8px;align-items:stretch;background:#5b3a1e;padding:10px;border-radius:40px;box-shadow:inset 0 0 20px rgba(0,0,0,.5);max-width:100%' });
    root.append(boardEl);
    const vsAI = () => mode === 'ai';
    const store = p => p === 0 ? 6 : 13;
    const ownPit = (p, i) => p === 0 ? (i >= 0 && i <= 5) : (i >= 7 && i <= 12);

    function sow(s, i, p) {
      // returns {s, again}
      s = s.slice(); let n = s[i]; s[i] = 0; let k = i;
      while (n > 0) { k = (k + 1) % 14; if (k === store(1 - p)) continue; s[k]++; n--; }
      let again = k === store(p);
      if (!again && ownPit(p, k) && s[k] === 1 && s[12 - k] > 0) { s[store(p)] += s[12 - k] + 1; s[12 - k] = 0; s[k] = 0; }
      let ended = false;
      const sa = s.slice(0, 6).reduce((a, v) => a + v, 0), sb = s.slice(7, 13).reduce((a, v) => a + v, 0);
      if (sa === 0 || sb === 0) {
        s[6] += sa; s[13] += sb; for (let j = 0; j < 13; j++) if (j !== 6) s[j] = 0; ended = true; again = false;
      }
      return { s, again, ended, last: k };
    }
    const legal = (s, p) => { const r = []; for (let j = 0; j < 6; j++) { const i = p === 0 ? j : 7 + j; if (s[i]) r.push(i); } return r; };
    function search(s, p, d, a, be) {
      // value from player 1 (AI) perspective
      if (d === 0) return s[13] - s[6];
      const ms = legal(s, p);
      if (!ms.length) return s[13] - s[6];
      if (p === 1) {
        let best = -Infinity;
        for (const m of ms) { const r = sow(s, m, p); const v = r.ended ? (r.s[13] - r.s[6]) * 100 : search(r.s, r.again ? p : 1 - p, d - 1, a, be); if (v > best) best = v; if (v > a) a = v; if (a >= be) break; }
        return best;
      } else {
        let best = Infinity;
        for (const m of ms) { const r = sow(s, m, p); const v = r.ended ? (r.s[13] - r.s[6]) * 100 : search(r.s, r.again ? p : 1 - p, d - 1, a, be); if (v < best) best = v; if (v < be) be = v; if (a >= be) break; }
        return best;
      }
    }
    function aiPick() {
      let best = -Infinity, pick = null;
      for (const m of legal(b, 1)) {
        const r = sow(b, m, 1);
        const v = (r.ended ? (r.s[13] - r.s[6]) * 100 : search(r.s, r.again ? 1 : 0, 6, -Infinity, Infinity)) + Math.random() * 0.5;
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    function reset() { b = Array(14).fill(4); b[6] = b[13] = 0; turn = 0; over = false; busy = false; lastPit = -1; msg = ''; render(); upd(); }
    const nm = p => vsAI() ? (p === 0 ? 'Siz' : 'Kompyuter') : (p === 0 ? 'Pastki o\'yinchi' : 'Yuqori o\'yinchi');
    function upd() {
      const sc = ` (${b[6]} : ${b[13]})`;
      if (over) {
        const res = b[6] === b[13] ? 'Durang!' : vsAI() ? (b[6] > b[13] ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz') : nm(b[6] > b[13] ? 0 : 1) + ' yutdi! 🎉';
        ctx.status(res + sc);
      } else ctx.status((msg ? msg + ' ' : '') + (vsAI() ? (turn === 0 ? 'Sizning navbatingiz' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn)) + sc);
    }
    function move(i) {
      const r = sow(b, i, turn);
      // animate sowing quickly: show final state with highlight
      b = r.s; lastPit = r.last;
      msg = r.again ? nm(turn) + ' yana yuradi!' : '';
      if (r.ended) over = true; else if (!r.again) turn = 1 - turn;
      render(); upd();
      if (!over && vsAI() && turn === 1) { busy = true; ctx.after(() => { busy = false; move(aiPick()); }, 700); }
    }
    function seeds(n) {
      const wrap = U.el('div', { style: 'display:flex;flex-wrap:wrap;gap:2px;justify-content:center;max-width:80%;max-height:34px;overflow:hidden' });
      for (let k = 0; k < Math.min(n, 15); k++) wrap.append(U.el('span', { style: `width:7px;height:7px;border-radius:50%;background:hsl(${(k * 47) % 360},60%,70%)` }));
      return wrap;
    }
    function pitEl(i) {
      const canClick = !over && !busy && b[i] > 0 && ownPit(turn, i) && !(vsAI() && turn === 1);
      return U.el('div', {
        style: `width:min(9.5vw,62px);height:min(9.5vw,62px);border-radius:50%;background:${canClick ? '#3d2410' : '#2f1c0c'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:${canClick ? 'pointer' : 'default'};box-shadow:inset 0 3px 8px rgba(0,0,0,.6);${i === lastPit ? 'outline:3px solid #ffb547;' : ''}${canClick ? 'border:2px solid #5ad1a6;' : 'border:2px solid transparent;'}`,
        onclick: () => { if (canClick) move(i); },
      }, [U.el('div', { style: 'font-weight:700;font-size:15px;color:#ffe3b3', text: b[i] }), seeds(b[i])]);
    }
    function storeEl(i, label) {
      return U.el('div', { style: `width:min(9.5vw,62px);border-radius:30px;background:#2f1c0c;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:inset 0 3px 8px rgba(0,0,0,.6);${i === lastPit ? 'outline:3px solid #ffb547;' : ''}` },
        [U.el('div', { style: 'font-size:11px;color:#c9a57a', text: label }), U.el('div', { style: 'font-weight:800;font-size:24px;color:#ffb547', text: b[i] })]);
    }
    function render() {
      boardEl.innerHTML = '';
      const mid = U.el('div', { style: 'display:grid;grid-template-columns:repeat(6,auto);gap:6px' });
      for (let j = 12; j >= 7; j--) mid.append(pitEl(j));
      for (let j = 0; j <= 5; j++) mid.append(pitEl(j));
      boardEl.append(storeEl(13, vsAI() ? 'Komp.' : 'Yuqori'), mid, storeEl(6, vsAI() ? 'Siz' : 'Pastki'));
    }
    reset();
  },
});
