GAMES.register({
  n: 17,
  id: 'hasami',
  name: 'Hasami shogi',
  cat: 'stol',
  icon: '🀄',
  players: '1–2 kishi',
  desc: 'Toshlarni ikki tomondan qisib, raqibni qo\'lga oling.',
  rules: '9×9 taxta, har bir o\'yinchida o\'z chetidagi qatorda 9 ta tosh. Pastdagi (qizil) o\'yinchi birinchi yuradi.\nTosh to\'g\'ri chiziq bo\'ylab (vertikal yoki gorizontal) istalgancha bo\'sh katak yuradi — boshqa toshlardan sakrab o\'tolmaydi.\nQisish: yurishingizdan so\'ng raqibning bir yoki bir nechta toshi bir chiziqda sizning ikki toshingiz orasida qolsa — ular olinadi.\nBurchakdagi raqib toshi uning ikki qo\'shni katagini egallasangiz olinadi.\nO\'zingiz ikki raqib toshi orasiga yursangiz — olinmaysiz.\nRaqibning 5 ta toshini birinchi olgan (yoki raqibni yurishsiz qoldirgan) yutadi. 200 yurishdan so\'ng — ko\'p tosh olgan yutadi yoki durang.\nBoshqaruv: toshni bosing, so\'ng yashil nuqtani.',
  start(root, ctx) {
    const N = 9, S = 50, W = N * S, GOAL = 5;
    const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let b, turn, over, vsAI = true, sel = -1, busy = false, caps, plies, last = null, lastCaps = [];
    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);
    const inb = (r, c) => r >= 0 && r < N && c >= 0 && c < N;

    function moves(s, p) {
      const out = [];
      for (let i = 0; i < N * N; i++) if (s[i] === p) {
        const r = Math.floor(i / N), c = i % N;
        for (const [dr, dc] of DIRS) { let rr = r + dr, cc = c + dc; while (inb(rr, cc) && !s[rr * N + cc]) { out.push([i, rr * N + cc]); rr += dr; cc += dc; } }
      }
      return out;
    }
    function apply(s, f, t) {
      const n = s.slice(), p = n[f], o = 3 - p; n[f] = 0; n[t] = p;
      const r = Math.floor(t / N), c = t % N, cap = [];
      for (const [dr, dc] of DIRS) {
        const line = []; let rr = r + dr, cc = c + dc;
        while (inb(rr, cc) && n[rr * N + cc] === o) { line.push(rr * N + cc); rr += dr; cc += dc; }
        if (line.length && inb(rr, cc) && n[rr * N + cc] === p) cap.push(...line);
      }
      // corners
      for (const [cr, ccn] of [[0, 0], [0, N - 1], [N - 1, 0], [N - 1, N - 1]]) {
        const k = cr * N + ccn; if (n[k] !== o) continue;
        const a = (cr === 0 ? 1 : N - 2) * N + ccn, z = cr * N + (ccn === 0 ? 1 : N - 2);
        if (n[a] === p && n[z] === p && (t === a || t === z)) cap.push(k);
      }
      for (const k of cap) n[k] = 0;
      return { s: n, cap: [...new Set(cap)] };
    }
    const count = (s, p) => s.filter(v => v === p).length;
    function evalS(s, p) { // from p's view
      const o = 3 - p;
      let v = (count(s, p) - count(s, o)) * 100;
      // vulnerability: pieces with an enemy on one side and empty on the other (along a line)
      for (let i = 0; i < N * N; i++) if (s[i]) {
        const r = Math.floor(i / N), c = i % N, me = s[i];
        for (const [dr, dc] of [[1, 0], [0, 1]]) {
          const a = inb(r + dr, c + dc) ? s[(r + dr) * N + c + dc] : -1, z = inb(r - dr, c - dc) ? s[(r - dr) * N + c - dc] : -1;
          if ((a === 3 - me && z === 0) || (z === 3 - me && a === 0)) v += me === p ? -6 : 6;
        }
      }
      return v;
    }
    function aiPick(p) {
      const o = 3 - p; let best = -Infinity, pick = null;
      const ms = moves(b, p);
      for (const [f, t] of ms) {
        const r1 = apply(b, f, t);
        if (caps[p] + r1.cap.length >= GOAL) return [f, t];
        let worst = Infinity;
        const rep = moves(r1.s, o);
        if (!rep.length) worst = 1e5;
        for (const [f2, t2] of rep) {
          const r2 = apply(r1.s, f2, t2);
          if (caps[o] + r2.cap.length >= GOAL) { worst = -1e5; break; }
          const v = evalS(r2.s, p);
          if (v < worst) worst = v;
        }
        const v = worst + Math.random() * 3;
        if (v > best) { best = v; pick = [f, t]; }
      }
      return pick;
    }
    function reset() {
      b = Array(N * N).fill(0); for (let c = 0; c < N; c++) { b[c] = 2; b[(N - 1) * N + c] = 1; }
      turn = 1; over = false; sel = -1; busy = false; caps = [0, 0, 0]; plies = 0; last = null; lastCaps = [];
      draw(); upd();
    }
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Qizil' : 'Qora');
    function upd() {
      if (over) return;
      const sc = ` (olingan: siz ${caps[1]}/${GOAL}, raqib ${caps[2]}/${GOAL})`.replace('siz', vsAI ? 'siz' : 'qizil').replace('raqib', vsAI ? 'kompyuter' : 'qora');
      ctx.status((vsAI ? (turn === 1 ? 'Sizning navbatingiz' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn)) + sc);
    }
    function end(w, why) {
      over = true; sel = -1; draw();
      if (w === 0) { ctx.status('Durang! ' + why); return; }
      ctx.status((vsAI ? (w === 1 ? 'Siz yutdingiz! 🎉 ' : 'Yutqazdingiz. ') : nm(w) + ' yutdi! 🎉 ') + why);
    }
    function doMove(f, t) {
      const r = apply(b, f, t); b = r.s; caps[turn] += r.cap.length; last = [f, t]; lastCaps = r.cap; sel = -1; plies++;
      if (caps[turn] >= GOAL) return end(turn, `(${caps[turn]} ta tosh olindi)`);
      turn = 3 - turn;
      if (!moves(b, turn).length) return end(3 - turn, '(raqib yura olmaydi)');
      if (plies >= 200) return end(caps[1] === caps[2] ? 0 : caps[1] > caps[2] ? 1 : 2, '(200 yurish)');
      draw(); upd();
      if (vsAI && turn === 2) { busy = true; ctx.after(() => { busy = false; const m = aiPick(2); doMove(m[0], m[1]); }, 400); }
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === 2)) return;
      const p = U.pos(canvas, e, W, W), r = Math.floor(p.y / S), c = Math.floor(p.x / S);
      if (!inb(r, c)) return; const i = r * N + c;
      if (b[i] === turn) { sel = sel === i ? -1 : i; draw(); return; }
      if (sel >= 0 && moves(b, turn).some(([f, t]) => f === sel && t === i)) doMove(sel, i);
    });
    function draw() {
      g.fillStyle = '#e3c27f'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#7a5a2a'; g.lineWidth = 1;
      for (let k = 0; k <= N; k++) { g.beginPath(); g.moveTo(k * S, 0); g.lineTo(k * S, W); g.stroke(); g.beginPath(); g.moveTo(0, k * S); g.lineTo(W, k * S); g.stroke(); }
      if (last) { g.fillStyle = 'rgba(255,181,71,.45)'; for (const k of last) g.fillRect((k % N) * S + 1, Math.floor(k / N) * S + 1, S - 2, S - 2); }
      for (const k of lastCaps) { g.strokeStyle = 'rgba(200,40,40,.7)'; g.lineWidth = 3; const x = (k % N) * S, y = Math.floor(k / N) * S; g.beginPath(); g.moveTo(x + 12, y + 12); g.lineTo(x + S - 12, y + S - 12); g.moveTo(x + S - 12, y + 12); g.lineTo(x + 12, y + S - 12); g.stroke(); }
      const ts = sel >= 0 ? moves(b, turn).filter(([f]) => f === sel).map(m => m[1]) : [];
      for (let i = 0; i < N * N; i++) {
        const x = (i % N) * S + S / 2, y = Math.floor(i / N) * S + S / 2;
        if (b[i]) {
          g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x + 2, y + 3, S * 0.38, 0, 7); g.fill();
          g.fillStyle = b[i] === 1 ? '#c0392b' : '#1d1d1d'; g.beginPath(); g.arc(x, y, S * 0.38, 0, 7); g.fill();
          g.strokeStyle = b[i] === 1 ? '#ff9b8a' : '#666'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, S * 0.27, 0, 7); g.stroke();
          if (i === sel) { g.strokeStyle = '#5ad1a6'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, S * 0.44, 0, 7); g.stroke(); }
        } else if (ts.includes(i)) { g.fillStyle = 'rgba(30,140,100,.8)'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
      }
    }
    reset();
  },
});
