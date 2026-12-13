GAMES.register({
  n: 19,
  id: 'tablut',
  name: 'Tablut',
  cat: 'stol',
  icon: '👑',
  players: '1–2 kishi',
  desc: 'Shimol o\'yini: qirol chetga qochadi, hujumchilar uni qamaydi.',
  rules: '9×9 taxta. Markazdagi taxtda qirol (👑) va 8 ta himoyachi (oq), chetlarda 16 ta hujumchi (qora). Hujumchilar birinchi yuradi.\nBarcha toshlar (qirol ham) to\'g\'ri chiziq bo\'ylab istalgancha bo\'sh katak yuradi, boshqa toshlardan sakrab o\'tolmaydi. Taxt katagiga faqat qirol to\'xtay oladi (bo\'sh taxt ustidan o\'tish mumkin).\nQisish: raqib toshini ikki tomondan (chiziq bo\'ylab) o\'z toshingiz bilan qissangiz — u olinadi. Bo\'sh taxt ham qisuvchi vazifasini bajaradi. Qirol ham qisishda qatnashadi.\nQirol taxtda yoki unga qo\'shni katakda bo\'lsa, to\'rt tomondan (hujumchilar yoki taxt bilan) o\'ralganda; boshqa joyda esa ikki hujumchi orasida qisilganda qo\'lga olinadi.\nQirol taxtaning istalgan chetiga yetsa — himoyachilar yutadi. Qirol qo\'lga olinsa — hujumchilar yutadi. Yura olmagan tomon yutqazadi. 150 yurishdan keyin — durang.\nBoshqaruv: toshni bosing, so\'ng yashil nuqtani.',
  start(root, ctx) {
    const N = 9, S = 50, W = N * S, TH = 40;
    const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let b, turn, over, mode = 'def', sel = -1, busy = false, plies, last = null, lastCaps = [];
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'def', text: 'Siz — himoyachilar (oq)' }), U.el('option', { value: 'att', text: 'Siz — hujumchilar (qora)' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);
    const inb = (r, c) => r >= 0 && r < N && c >= 0 && c < N;
    const side = v => v === 1 ? 'att' : v ? 'def' : null;
    const aiSide = () => mode === 'def' ? 'att' : mode === 'att' ? 'def' : null;
    const isEdge = i => { const r = Math.floor(i / N), c = i % N; return r === 0 || c === 0 || r === N - 1 || c === N - 1; };
    const nearThrone = i => i === TH || i === TH - 1 || i === TH + 1 || i === TH - N || i === TH + N;

    function moves(s, sd) {
      const out = [];
      for (let i = 0; i < N * N; i++) if (side(s[i]) === sd) {
        const r = Math.floor(i / N), c = i % N;
        for (const [dr, dc] of DIRS) {
          let rr = r + dr, cc = c + dc;
          while (inb(rr, cc)) {
            const t = rr * N + cc;
            if (s[t]) break;
            if (t !== TH || s[i] === 3) out.push([i, t]);
            rr += dr; cc += dc;
          }
        }
      }
      return out;
    }
    // apply move; returns {s, caps, kingTaken}
    function apply(s, f, t) {
      const n = s.slice(), p = n[f]; n[f] = 0; n[t] = p;
      const sd = side(p), r = Math.floor(t / N), c = t % N, caps = [];
      const hostileTo = (k, victimSide) => {
        if (k === TH && !n[TH]) return true;
        if (victimSide === 'def') return n[k] === 1;
        return n[k] === 2 || n[k] === 3;
      };
      let kingTaken = false;
      for (const [dr, dc] of DIRS) {
        const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (!inb(r1, c1)) continue;
        const k1 = r1 * N + c1, v = n[k1];
        if (!v || side(v) === sd) continue;
        if (v === 3) {
          // king capture attempt (only by attackers)
          const kr = r1, kc = c1;
          const around = DIRS.map(([a, z]) => inb(kr + a, kc + z) ? (kr + a) * N + kc + z : -1);
          if (nearThrone(k1)) {
            if (around.every(k => k >= 0 && (n[k] === 1 || k === TH))) kingTaken = true;
          } else if (inb(r2, c2) && (n[r2 * N + c2] === 1 || (r2 * N + c2 === TH && !n[TH]))) kingTaken = true;
          continue;
        }
        if (!inb(r2, c2)) continue;
        if (hostileTo(r2 * N + c2, side(v))) caps.push(k1);
      }
      for (const k of caps) n[k] = 0;
      return { s: n, caps, kingTaken };
    }
    const kingPos = s => s.indexOf(3);
    function clearLines(s, k) {
      const r = Math.floor(k / N), c = k % N; let cnt = 0;
      for (const [dr, dc] of DIRS) {
        let rr = r + dr, cc = c + dc, ok = true;
        while (inb(rr, cc)) { if (s[rr * N + cc]) { ok = false; break; } rr += dr; cc += dc; }
        if (ok && !(rr - dr === r && cc - dc === c)) cnt++;
      }
      return cnt;
    }
    function evalDef(s) {
      const k = kingPos(s); if (k < 0) return -1e5; if (isEdge(k)) return 1e5;
      let att = 0, def = 0; for (const v of s) { if (v === 1) att++; else if (v === 2) def++; }
      let v = def * 14 - att * 10;
      const cl = clearLines(s, k);
      v += cl >= 2 ? 400 : cl * 60;
      const r = Math.floor(k / N), c = k % N;
      v -= Math.min(r, c, N - 1 - r, N - 1 - c) * 4;
      for (const [dr, dc] of DIRS) if (inb(r + dr, c + dc) && s[(r + dr) * N + c + dc] === 1) v -= 9;
      return v;
    }
    function terminal(res, sd) { // after a move by sd
      if (res.kingTaken) return 'att';
      const k = kingPos(res.s); if (k >= 0 && isEdge(k)) return 'def';
      return null;
    }
    function aiPick(sd) {
      const op = sd === 'att' ? 'def' : 'att', sign = sd === 'def' ? 1 : -1;
      let best = -Infinity, pick = null;
      for (const [f, t] of moves(b, sd)) {
        const r1 = apply(b, f, t);
        const term = terminal(r1, sd);
        let val;
        if (term === sd) return [f, t];
        const rep = moves(r1.s, op);
        if (!rep.length) val = 1e6;
        else {
          let worst = Infinity;
          for (const [f2, t2] of rep) {
            const r2 = apply(r1.s, f2, t2);
            const tm = terminal(r2, op);
            const v = tm === op ? -1e6 : sign * evalDef(r2.s);
            if (v < worst) worst = v;
            if (worst <= best) break;
          }
          val = worst;
        }
        val += Math.random() * 3;
        if (val > best) { best = val; pick = [f, t]; }
      }
      return pick;
    }
    function reset() {
      b = Array(N * N).fill(0);
      b[TH] = 3;
      for (const [r, c] of [[2, 4], [3, 4], [5, 4], [6, 4], [4, 2], [4, 3], [4, 5], [4, 6]]) b[r * N + c] = 2;
      for (const [r, c] of [[0, 3], [0, 4], [0, 5], [1, 4], [8, 3], [8, 4], [8, 5], [7, 4], [3, 0], [4, 0], [5, 0], [4, 1], [3, 8], [4, 8], [5, 8], [4, 7]]) b[r * N + c] = 1;
      turn = 'att'; over = false; sel = -1; busy = false; plies = 0; last = null; lastCaps = [];
      draw(); upd(); maybeAI();
    }
    const nm = sd => sd === 'att' ? 'Hujumchilar (qora)' : 'Himoyachilar (oq)';
    function upd() {
      if (over) return;
      if (aiSide() === turn) ctx.status('Kompyuter o\'ylayapti…');
      else ctx.status((aiSide() ? 'Sizning navbatingiz — ' : 'Navbat: ') + nm(turn));
    }
    function end(w, why) {
      over = true; sel = -1; draw();
      if (!w) return ctx.status('Durang! ' + why);
      const me = mode === 'def' ? 'def' : mode === 'att' ? 'att' : null;
      ctx.status((me ? (me === w ? 'Siz yutdingiz! 🎉 ' : 'Yutqazdingiz. ') : nm(w) + ' yutdi! 🎉 ') + why);
    }
    function doMove(f, t) {
      const r = apply(b, f, t); b = r.s; last = [f, t]; lastCaps = r.caps.slice(); sel = -1; plies++;
      if (r.kingTaken) { const k = kingPos(b); lastCaps.push(k); b[k] = 0; return end('att', '(qirol qo\'lga olindi)'); }
      const k = kingPos(b);
      if (isEdge(k)) return end('def', '(qirol chetga qochdi)');
      turn = turn === 'att' ? 'def' : 'att';
      if (!moves(b, turn).length) return end(turn === 'att' ? 'def' : 'att', '(raqib yura olmaydi)');
      if (plies >= 150) return end(null, '(150 yurish)');
      draw(); upd(); maybeAI();
    }
    function maybeAI() {
      if (over || aiSide() !== turn) return;
      busy = true;
      ctx.after(() => { busy = false; const m = aiPick(turn); doMove(m[0], m[1]); }, 400);
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || aiSide() === turn) return;
      const p = U.pos(canvas, e, W, W), r = Math.floor(p.y / S), c = Math.floor(p.x / S);
      if (!inb(r, c)) return; const i = r * N + c;
      if (side(b[i]) === turn) { sel = sel === i ? -1 : i; draw(); return; }
      if (sel >= 0 && moves(b, turn).some(([f, t]) => f === sel && t === i)) doMove(sel, i);
    });
    function draw() {
      g.fillStyle = '#cfb48a'; g.fillRect(0, 0, W, W);
      for (let i = 0; i < N * N; i++) if (isEdge(i)) { g.fillStyle = '#bfa274'; g.fillRect((i % N) * S, Math.floor(i / N) * S, S, S); }
      g.fillStyle = '#9c7b4b'; g.fillRect((TH % N) * S, Math.floor(TH / N) * S, S, S);
      g.strokeStyle = '#7a5a2a'; g.lineWidth = 1;
      for (let k = 0; k <= N; k++) { g.beginPath(); g.moveTo(k * S, 0); g.lineTo(k * S, W); g.stroke(); g.beginPath(); g.moveTo(0, k * S); g.lineTo(W, k * S); g.stroke(); }
      if (last) { g.fillStyle = 'rgba(255,181,71,.45)'; for (const k of last) g.fillRect((k % N) * S + 1, Math.floor(k / N) * S + 1, S - 2, S - 2); }
      for (const k of lastCaps) { g.strokeStyle = 'rgba(200,40,40,.75)'; g.lineWidth = 3; const x = (k % N) * S, y = Math.floor(k / N) * S; g.beginPath(); g.moveTo(x + 12, y + 12); g.lineTo(x + S - 12, y + S - 12); g.moveTo(x + S - 12, y + 12); g.lineTo(x + 12, y + S - 12); g.stroke(); }
      const ts = sel >= 0 ? moves(b, turn).filter(([f]) => f === sel).map(m => m[1]) : [];
      for (let i = 0; i < N * N; i++) {
        const x = (i % N) * S + S / 2, y = Math.floor(i / N) * S + S / 2, v = b[i];
        if (v) {
          g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x + 2, y + 3, S * 0.38, 0, 7); g.fill();
          g.fillStyle = v === 1 ? '#202020' : v === 2 ? '#f4f1e8' : '#ffb547'; g.beginPath(); g.arc(x, y, S * 0.38, 0, 7); g.fill();
          g.strokeStyle = v === 1 ? '#666' : '#9d927a'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, S * 0.27, 0, 7); g.stroke();
          if (v === 3) { g.fillStyle = '#5a3a00'; g.font = 'bold 22px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♚', x, y + 1); }
          if (i === sel) { g.strokeStyle = '#5ad1a6'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, S * 0.45, 0, 7); g.stroke(); }
        } else if (ts.includes(i)) { g.fillStyle = 'rgba(30,140,100,.85)'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
      }
    }
    reset();
  },
});
