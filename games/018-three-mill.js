GAMES.register({
  n: 18,
  id: 'three-mill',
  name: 'Uch tosh',
  cat: 'stol',
  icon: '🔘',
  players: '1–2 kishi',
  desc: 'Uchta tosh bilan bir chiziq: avval qo\'ying, keyin suring.',
  rules: '3×3 nuqtali taxta, nuqtalar gorizontal va vertikal chiziqlar bilan tutashgan (diagonal yo\'q). Har bir o\'yinchida 3 ta tosh.\n1) Navbat bilan toshlarni bo\'sh nuqtalarga qo\'yasiz.\n2) Hammasi qo\'yilgach, navbat bilan o\'z toshingizni chiziq bo\'ylab qo\'shni bo\'sh nuqtaga surasiz.\nUchta toshini bir chiziqqa (gorizontal yoki vertikal) birinchi tizgan yutadi. Yura olmagan o\'yinchi yutqazadi. 60 yurishdan keyin — durang.\nBoshqaruv: nuqtani bosing; surishda avval toshni, keyin yashil nuqtani bosing.\nRejim: kompyuter (oson / qiyin) yoki ikki kishi.',
  start(root, ctx) {
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8]];
    const ADJ = [[1, 3], [0, 2, 4], [1, 5], [0, 6, 4], [1, 3, 5, 7], [2, 8, 4], [3, 7], [6, 8, 4], [5, 7]];
    const SP = 120, M = 60, W = M * 2 + SP * 2;
    let b, turn, placed, over, mode = 'hard', sel = -1, busy = false, plies, winLine = null, last = [];
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'hard', text: 'Kompyuter (qiyin)' }), U.el('option', { value: 'easy', text: 'Kompyuter (oson)' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);
    const vsAI = () => mode !== 'pvp';

    const winOf = s => LINES.find(l => s[l[0]] && s[l[0]] === s[l[1]] && s[l[0]] === s[l[2]]) || null;
    function moves(s, p, pl) {
      const out = [];
      if (pl < 6) { for (let i = 0; i < 9; i++) if (!s[i]) out.push([-1, i]); return out; }
      for (let i = 0; i < 9; i++) if (s[i] === p) for (const t of ADJ[i]) if (!s[t]) out.push([i, t]);
      return out;
    }
    function applyM(s, m, p) { const n = s.slice(); if (m[0] >= 0) n[m[0]] = 0; n[m[1]] = p; return n; }
    const memo = new Map();
    function nega(s, p, pl, d) {
      const key = s.join('') + p + Math.min(pl, 6) + d;
      if (memo.has(key)) return memo.get(key);
      const ms = moves(s, p, pl);
      let best;
      if (!ms.length) best = -100 + (20 - d);
      else if (d === 0) best = 0;
      else {
        best = -Infinity;
        for (const m of ms) {
          const n = applyM(s, m, p);
          const v = winOf(n) ? 100 - (20 - d) : -nega(n, 3 - p, pl + 1, d - 1);
          if (v > best) best = v;
          if (best >= 100 - (20 - d)) break;
        }
      }
      memo.set(key, best);
      return best;
    }
    function aiPick(p) {
      const ms = moves(b, p, placed);
      if (mode === 'easy') {
        for (const m of ms) if (winOf(applyM(b, m, p))) return m;
        const o = 3 - p; // try to block if possible
        if (Math.random() < 0.6) for (const m of ms) { const n = b.slice(); if (m[0] >= 0) n[m[0]] = 0; n[m[1]] = o; if (winOf(n) && (placed < 6 || moves(b, o, placed).some(x => x[1] === m[1]))) return m; }
        return U.pick(ms);
      }
      let best = -Infinity, picks = [];
      for (const m of ms) {
        const n = applyM(b, m, p);
        const v = winOf(n) ? 1000 : -nega(n, 3 - p, placed + 1, 11);
        if (v > best) { best = v; picks = [m]; } else if (v === best) picks.push(m);
      }
      return U.pick(picks);
    }
    function reset() { b = Array(9).fill(0); turn = 1; placed = 0; over = false; sel = -1; busy = false; plies = 0; winLine = null; last = []; draw(); upd(); }
    const nm = p => vsAI() ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Oq' : 'Qizil');
    function upd() {
      if (over) return;
      const what = placed < 6 ? 'tosh qo\'ying' : 'tosh suring';
      ctx.status(vsAI() ? (turn === 1 ? 'Sizning navbatingiz — ' + what : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn) + ' — ' + what);
    }
    function end(w, why) {
      over = true; sel = -1; draw();
      if (!w) return ctx.status('Durang! ' + why);
      ctx.status((vsAI() ? (w === 1 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz') : nm(w) + ' yutdi! 🎉') + (why ? ' ' + why : ''));
    }
    function doMove(m) {
      b = applyM(b, m, turn); placed++; plies++; sel = -1; last = m.filter(x => x >= 0);
      const w = winOf(b);
      if (w) { winLine = w; return end(turn, ''); }
      turn = 3 - turn;
      if (!moves(b, turn, placed).length) return end(3 - turn, '(raqib yura olmaydi)');
      if (plies >= 60) return end(0, '(60 yurish)');
      draw(); upd();
      if (vsAI() && turn === 2) { busy = true; ctx.after(() => { busy = false; doMove(aiPick(2)); }, 450); }
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI() && turn === 2)) return;
      const p = U.pos(canvas, e, W, W);
      let i = -1; for (let k = 0; k < 9; k++) if (Math.hypot(p.x - (M + (k % 3) * SP), p.y - (M + Math.floor(k / 3) * SP)) < 45) i = k;
      if (i < 0) return;
      if (placed < 6) { if (!b[i]) doMove([-1, i]); return; }
      if (b[i] === turn) { sel = moves(b, turn, placed).some(m => m[0] === i) ? (sel === i ? -1 : i) : -1; draw(); return; }
      if (sel >= 0 && !b[i] && ADJ[sel].includes(i)) doMove([sel, i]);
    });
    function draw() {
      g.fillStyle = '#20263f'; g.fillRect(0, 0, W, W);
      const X = k => M + (k % 3) * SP, Y = k => M + Math.floor(k / 3) * SP;
      g.strokeStyle = '#5b648f'; g.lineWidth = 5; g.lineCap = 'round';
      for (const [a, , c] of LINES) { g.beginPath(); g.moveTo(X(a), Y(a)); g.lineTo(X(c), Y(c)); g.stroke(); }
      if (winLine) { g.strokeStyle = '#ffb547'; g.lineWidth = 10; g.beginPath(); g.moveTo(X(winLine[0]), Y(winLine[0])); g.lineTo(X(winLine[2]), Y(winLine[2])); g.stroke(); }
      const ts = sel >= 0 ? ADJ[sel].filter(t => !b[t]) : [];
      for (let k = 0; k < 9; k++) {
        const x = X(k), y = Y(k);
        if (!b[k]) {
          g.fillStyle = ts.includes(k) ? '#5ad1a6' : '#5b648f'; g.beginPath(); g.arc(x, y, ts.includes(k) ? 14 : 9, 0, 7); g.fill();
          continue;
        }
        if (last.includes(k)) { g.fillStyle = 'rgba(255,181,71,.35)'; g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.arc(x + 2, y + 4, 34, 0, 7); g.fill();
        g.fillStyle = b[k] === 1 ? '#f2efe6' : '#ff6b6b'; g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill();
        if (k === sel) { g.strokeStyle = '#ffb547'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 38, 0, 7); g.stroke(); }
      }
      g.fillStyle = '#9aa0c3'; g.font = '13px system-ui'; g.textAlign = 'center';
      if (placed < 6) g.fillText(`Qo'lda: oq ${3 - Math.ceil(placed / 2)}, qizil ${3 - Math.floor(placed / 2)}`, W / 2, W - 12);
    }
    reset();
  },
});
