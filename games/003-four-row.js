GAMES.register({
  n: 3,
  id: 'four-row',
  name: 'To\'rtta qator',
  cat: 'stol',
  icon: '🔴',
  players: '1–2 kishi',
  desc: 'Toshlarni ustunlarga tashlab, to\'rttasini bir qatorga tering.',
  rules: '7 ustun × 6 qatorli tik taxta. Navbatma-navbat ustunni tanlaysiz — tosh eng pastdagi bo\'sh katakka tushadi.\nGorizontal, vertikal yoki diagonal bo\'yicha 4 ta toshni birinchi bo\'lib tergan yutadi. Taxta to\'lsa — durang.\nBoshqaruv: ustunni bosing / teging yoki 1–7 tugmalari.\nRejim: kompyuterga qarshi (oson / qiyin) yoki ikki kishi.',
  start(root, ctx) {
    const C = 7, R = 6, S = 70, TOP = 70, W = C * S, H = TOP + R * S;
    const COL = ['', '#ff6b6b', '#ffd34d'];
    let b, turn, over, mode = 'ai', depth = 6, winCells = null, anim = null, hoverCol = -1, busy = false;

    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuter (qiyin)' }), U.el('option', { value: 'ai-easy', text: 'Kompyuter (oson)' }),
      U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, H);
    const vsAI = () => mode !== 'pvp';

    const idx = (c, r) => r * C + c;
    function dropRow(s, c) { for (let r = R - 1; r >= 0; r--) if (!s[idx(c, r)]) return r; return -1; }
    function findWin(s) {
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const p = s[idx(c, r)]; if (!p) continue;
        for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
          const cells = [];
          for (let k = 0; k < 4; k++) { const cc = c + dc * k, rr = r + dr * k; if (cc < 0 || cc >= C || rr < 0 || rr >= R || s[idx(cc, rr)] !== p) break; cells.push([cc, rr]); }
          if (cells.length === 4) return { p, cells };
        }
      }
      return null;
    }
    function evalWin(a, p) {
      const o = 3 - p, cp = a.filter(v => v === p).length, co = a.filter(v => v === o).length, ce = 4 - cp - co;
      if (cp === 4) return 1000; if (co === 4) return -1000;
      if (cp === 3 && ce === 1) return 5; if (cp === 2 && ce === 2) return 2;
      if (co === 3 && ce === 1) return -4; if (co === 2 && ce === 2) return -1;
      return 0;
    }
    function heur(s, p) {
      let sc = 0;
      for (let r = 0; r < R; r++) if (s[idx(3, r)] === p) sc += 3; else if (s[idx(3, r)] === 3 - p) sc -= 3;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        const ec = c + dc * 3, er = r + dr * 3; if (ec < 0 || ec >= C || er < 0 || er >= R) continue;
        const a = []; for (let k = 0; k < 4; k++) a.push(s[idx(c + dc * k, r + dr * k)]);
        sc += evalWin(a, p);
      }
      return sc;
    }
    const ORDER = [3, 2, 4, 1, 5, 0, 6];
    function winAt(s, c, r, p) {
      for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        let n = 1;
        for (let k = 1; k < 4; k++) { const cc = c + dc * k, rr = r + dr * k; if (cc < 0 || cc >= C || rr < 0 || rr >= R || s[idx(cc, rr)] !== p) break; n++; }
        for (let k = 1; k < 4; k++) { const cc = c - dc * k, rr = r - dr * k; if (cc < 0 || cc >= C || rr < 0 || rr >= R || s[idx(cc, rr)] !== p) break; n++; }
        if (n >= 4) return true;
      }
      return false;
    }
    // p = side to move; score from p's point of view
    function negamax(s, d, alpha, beta, p) {
      if (d === 0) return heur(s, p);
      let best = -Infinity, any = false;
      for (const c of ORDER) {
        const r = dropRow(s, c); if (r < 0) continue;
        any = true;
        s[idx(c, r)] = p;
        const v = winAt(s, c, r, p) ? 100000 + d : -negamax(s, d - 1, -beta, -alpha, 3 - p);
        s[idx(c, r)] = 0;
        if (v > best) best = v; if (v > alpha) alpha = v; if (alpha >= beta) break;
      }
      return any ? best : 0;
    }
    function aiMove() {
      const s = b.slice(); const p = turn;
      const legal = ORDER.filter(c => dropRow(s, c) >= 0);
      if (mode === 'ai-easy') {
        // win if possible, block if obvious, otherwise random-ish
        for (const c of legal) { const r = dropRow(s, c); s[idx(c, r)] = p; const w = findWin(s); s[idx(c, r)] = 0; if (w) return c; }
        for (const c of legal) { const r = dropRow(s, c); s[idx(c, r)] = 3 - p; const w = findWin(s); s[idx(c, r)] = 0; if (w && Math.random() < 0.7) return c; }
        return U.pick(legal);
      }
      let best = -Infinity, bestCols = [];
      for (const c of legal) {
        const r = dropRow(s, c); s[idx(c, r)] = p;
        const v = winAt(s, c, r, p) ? 1e6 : -negamax(s, depth - 1, -Infinity, Infinity, 3 - p);
        s[idx(c, r)] = 0;
        if (v > best) { best = v; bestCols = [c]; } else if (v === best) bestCols.push(c);
      }
      return bestCols[0];
    }

    function reset() { b = new Array(C * R).fill(0); turn = 1; over = false; winCells = null; anim = null; busy = false; upd(); }
    function upd() {
      if (winCells) {
        const p = b[idx(winCells[0][0], winCells[0][1])];
        ctx.status(vsAI() ? (p === 1 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — kompyuter yutdi') : (p === 1 ? 'Qizil yutdi! 🎉' : 'Sariq yutdi! 🎉'));
      } else if (over) ctx.status('Durang!');
      else if (vsAI()) ctx.status(turn === 1 ? 'Sizning navbatingiz (qizil 🔴)' : 'Kompyuter o\'ylayapti…');
      else ctx.status('Navbat: ' + (turn === 1 ? 'Qizil 🔴' : 'Sariq 🟡'));
    }
    function drop(c) {
      const r = dropRow(b, c); if (r < 0) return false;
      busy = true;
      anim = { c, r, p: turn, y: TOP - S / 2, v: 0, ty: TOP + r * S + S / 2 };
      return true;
    }
    function landed() {
      const { c, r, p } = anim; anim = null;
      b[idx(c, r)] = p;
      const w = findWin(b);
      if (w) { winCells = w.cells; over = true; }
      else if (b.every(Boolean)) over = true;
      turn = 3 - turn; busy = false; upd();
      if (!over && vsAI() && turn === 2) {
        busy = true;
        ctx.after(() => { busy = false; drop(aiMove()); }, 80);
      }
    }
    function human(c) {
      if (over || busy || anim || (vsAI() && turn === 2)) return;
      drop(c);
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      const p = U.pos(canvas, e, W, H); const c = Math.floor(p.x / S);
      if (c >= 0 && c < C) human(c);
    });
    canvas.addEventListener('pointermove', e => { const p = U.pos(canvas, e, W, H); hoverCol = Math.floor(p.x / S); });
    canvas.addEventListener('pointerleave', () => { hoverCol = -1; });
    ctx.on(window, 'keydown', e => { const n = +e.key; if (n >= 1 && n <= 7) human(n - 1); });

    function disc(x, y, p, rad) {
      g.fillStyle = COL[p]; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, rad * 0.7, 0, 7); g.stroke();
    }
    ctx.loop(dt => {
      if (anim) {
        anim.v += 2600 * dt; anim.y += anim.v * dt;
        if (anim.y >= anim.ty) { anim.y = anim.ty; landed(); }
      }
      g.clearRect(0, 0, W, H);
      const canPlay = !over && !anim && !busy && !(vsAI() && turn === 2);
      if (canPlay && hoverCol >= 0 && hoverCol < C && dropRow(b, hoverCol) >= 0) {
        g.globalAlpha = 0.6; disc(hoverCol * S + S / 2, TOP / 2, turn, S * 0.4); g.globalAlpha = 1;
      }
      if (anim) disc(anim.c * S + S / 2, anim.y, anim.p, S * 0.4);
      // board with holes
      g.save();
      g.fillStyle = '#2b4cb3'; g.beginPath(); g.rect(0, TOP, W, R * S);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { g.moveTo(c * S + S / 2 + S * 0.4, TOP + r * S + S / 2); g.arc(c * S + S / 2, TOP + r * S + S / 2, S * 0.4, 0, Math.PI * 2, true); }
      g.fill('evenodd'); g.restore();
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const p = b[idx(c, r)]; if (p) disc(c * S + S / 2, TOP + r * S + S / 2, p, S * 0.4);
      }
      if (winCells) {
        g.strokeStyle = '#fff'; g.lineWidth = 4;
        for (const [c, r] of winCells) { g.beginPath(); g.arc(c * S + S / 2, TOP + r * S + S / 2, S * 0.42, 0, 7); g.stroke(); }
      }
    });
    reset();
  },
});
