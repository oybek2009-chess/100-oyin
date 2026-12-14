GAMES.register({
  n: 2,
  id: 'gomoku',
  name: 'Besh qator',
  cat: 'stol',
  icon: 'gi:abacus',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="gomoku-bg" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#232a52"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><linearGradient id="gomoku-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2d29a"/><stop offset="1" stop-color="#c38f52"/></linearGradient><pattern id="gomoku-g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M10 0V20M0 10H20" stroke="#5b3814" stroke-opacity=".75" fill="none"/></pattern><radialGradient id="gomoku-b" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#737890"/><stop offset=".5" stop-color="#22242e"/><stop offset="1" stop-color="#050608"/></radialGradient><radialGradient id="gomoku-l" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e8e9f0"/><stop offset="1" stop-color="#a3a5b5"/></radialGradient><filter id="gomoku-f"><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="320" height="200" fill="url(#gomoku-bg)"/><g transform="translate(-72 -58) scale(1.42)"><path d="M115 71L349 71L237 211L3 211Z" fill="#5b3814"/><g transform="matrix(.9 0 -.4 .5 120 70)"><rect x="-10" y="-10" width="260" height="280" fill="url(#gomoku-w)" stroke="#7a4b20" stroke-width="6"/><rect x="0" y="0" width="240" height="260" fill="url(#gomoku-g)"/></g><ellipse cx="167" cy="119" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="165" cy="115" rx="9" ry="6.6" fill="url(#gomoku-l)"/><ellipse cx="187" cy="139" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="185" cy="135" rx="9" ry="6.6" fill="url(#gomoku-l)"/><ellipse cx="239" cy="119" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="237" cy="115" rx="9" ry="6.6" fill="url(#gomoku-l)"/><ellipse cx="115" cy="139" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="113" cy="135" rx="9" ry="6.6" fill="url(#gomoku-l)"/><ellipse cx="233" cy="149" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="231" cy="145" rx="9" ry="6.6" fill="url(#gomoku-l)"/><ellipse cx="161" cy="149" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="159" cy="145" rx="9" ry="6.6" fill="url(#gomoku-l)"/><ellipse cx="193" cy="109" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="191" cy="105" rx="9" ry="6.6" fill="url(#gomoku-b)"/><ellipse cx="189" cy="159" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="187" cy="155" rx="9" ry="6.6" fill="url(#gomoku-b)"/><ellipse cx="267" cy="129" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="265" cy="125" rx="9" ry="6.6" fill="url(#gomoku-b)"/><line x1="133" y1="125" x2="217" y2="125" stroke="#ffb547" stroke-width="10" filter="url(#gomoku-f)" opacity=".9"/><ellipse cx="141" cy="129" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="139" cy="125" rx="9" ry="6.6" fill="url(#gomoku-b)"/><ellipse cx="159" cy="129" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="157" cy="125" rx="9" ry="6.6" fill="url(#gomoku-b)"/><ellipse cx="177" cy="129" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="175" cy="125" rx="9" ry="6.6" fill="url(#gomoku-b)"/><ellipse cx="195" cy="129" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="193" cy="125" rx="9" ry="6.6" fill="url(#gomoku-b)"/><ellipse cx="213" cy="129" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="211" cy="125" rx="9" ry="6.6" fill="url(#gomoku-b)"/><line x1="139" y1="125" x2="211" y2="125" stroke="#ffd27a" stroke-width="2.2" stroke-linecap="round"/></g></svg>`,
  desc: '15×15 taxtada beshta toshni bir qatorga tering.',
  rules: 'O\'yin 15×15 chiziqli taxtada o\'ynaladi; toshlar kataklarga emas, chiziqlar kesishmasiga qo\'yiladi.\nQora birinchi yuradi, keyin navbatma-navbat bittadan tosh qo\'yiladi. Qo\'yilgan tosh surilmaydi va olinmaydi.\nGorizontal, vertikal yoki diagonal bo\'yicha 5 ta (yoki undan ko\'p) toshni ketma-ket birinchi bo\'lib tergan yutadi.\nTaxta to\'lib, hech kim tera olmasa — durang.\nBoshqaruv: kesishmani sichqoncha bilan bosing yoki barmoq bilan teging. Kompyuterda sichqoncha ostida tosh soyasi ko\'rinadi.\n«↶ Ortga» oxirgi yurishni (kompyuter rejimida — sizning va kompyuterning yurishini) bekor qiladi.\n«Kompyuter» rejimida siz qora bilan o\'ynaysiz; «Ikki kishi» rejimida bitta qurilmada navbat bilan o\'ynaysiz. Hisob seriya davomida saqlanadi.',
  start(root, ctx) {
    const N = 15, CELL = 34, PAD = 44, W = PAD * 2 + CELL * (N - 1), FR = 12;
    const LET = 'ABCDEFGHJKLMNOP';
    let b, turn, over, vsAI = true, last = null, winLine = null, moves = 0, hover = null, busy = false, hist = [];
    let dirty = true, winT = 0, gid = 0;
    const born = new Map(); // idx -> time placed (for drop animation)
    const tally = { 1: 0, 2: 0, D: 0 };
    const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
    const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? -1 : b[y * N + x];

    // ---------- UI ----------
    const wrap = U.el('div', { class: 'g-gomoku', style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' });
    wrap.append(U.el('style', { text: `
      .g-gomoku canvas{background:#5b3814!important;border:1px solid #3a2410!important;border-radius:16px!important;box-shadow:var(--sh-2),0 0 0 1px rgba(255,255,255,.04)!important;cursor:pointer}
      .g-gomoku .score.p1 small i{background:radial-gradient(circle at 35% 30%,#6b6f7c,#15171f 70%);box-shadow:0 0 0 1px #6c7399}
      .g-gomoku .score.p2 small i{background:radial-gradient(circle at 35% 30%,#fff,#c9cad4 75%)}
    ` }));
    const mode = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; tally[1] = tally[2] = tally.D = 0; reset(); });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo, title: 'Oxirgi yurishni bekor qilish' }, [U.icon('lu:undo-2'), ' Ortga']);
    const sb = U.scoreboard();
    const hintTx = U.el('span');
    const hint = U.el('div', { class: 'hint-text', style: 'display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap' }, [U.icon('lu:crosshair', { color: 'var(--muted)' }), hintTx]);
    wrap.append(U.el('div', { class: 'toolbar' }, [mode, undoBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    root.append(wrap);
    const { canvas, ctx: g } = U.canvas(wrap, W, W);
    wrap.append(hint);

    // wood texture (rendered once)
    const tex = (() => {
      const o = document.createElement('canvas'), k = 2; o.width = W * k; o.height = W * k;
      const x = o.getContext('2d'); x.scale(k, k);
      const fr = x.createLinearGradient(0, 0, W, W); fr.addColorStop(0, '#8a5a2b'); fr.addColorStop(1, '#5b3814');
      x.fillStyle = fr; x.fillRect(0, 0, W, W);
      const gr = x.createLinearGradient(0, 0, W, W); gr.addColorStop(0, '#edcb93'); gr.addColorStop(.55, '#dfb474'); gr.addColorStop(1, '#cf9f5c');
      x.save(); U.roundRect(x, FR, FR, W - FR * 2, W - FR * 2, 8); x.clip();
      x.fillStyle = gr; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 80; i++) {
        const y0 = Math.random() * W, f = 30 + Math.random() * 60;
        x.strokeStyle = `rgba(${110 + (Math.random() * 40 | 0)},66,22,${.035 + Math.random() * .07})`; x.lineWidth = .5 + Math.random() * 1.8;
        x.beginPath(); for (let X = 0; X <= W; X += 8) { const y = y0 + Math.sin(X / f + i) * 3 + Math.sin(X / 190 + i * .37) * 7; X ? x.lineTo(X, y) : x.moveTo(X, y); } x.stroke();
      }
      const vg = x.createRadialGradient(W / 2, W / 2, W * .3, W / 2, W / 2, W * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,30,5,.22)');
      x.fillStyle = vg; x.fillRect(0, 0, W, W);
      x.restore();
      x.strokeStyle = 'rgba(255,230,190,.35)'; x.lineWidth = 1; U.roundRect(x, FR + .5, FR + .5, W - FR * 2 - 1, W - FR * 2 - 1, 8); x.stroke();
      x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 1; U.roundRect(x, FR - .5, FR - .5, W - FR * 2 + 1, W - FR * 2 + 1, 9); x.stroke();
      // grid
      x.strokeStyle = 'rgba(60,35,10,.75)'; x.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        const p = PAD + i * CELL + .5;
        x.beginPath(); x.moveTo(PAD, p); x.lineTo(PAD + (N - 1) * CELL, p); x.stroke();
        x.beginPath(); x.moveTo(p, PAD); x.lineTo(p, PAD + (N - 1) * CELL); x.stroke();
      }
      x.lineWidth = 2; x.strokeRect(PAD, PAD, (N - 1) * CELL, (N - 1) * CELL);
      x.fillStyle = 'rgba(60,35,10,.85)';
      for (const [a, c] of [[3, 3], [11, 3], [7, 7], [3, 11], [11, 11]]) { x.beginPath(); x.arc(PAD + a * CELL + .5, PAD + c * CELL + .5, 3.6, 0, 7); x.fill(); }
      x.fillStyle = '#6b4519'; x.font = '600 11px Segoe UI, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i < N; i++) {
        x.fillText(LET[i], PAD + i * CELL, FR + 13); x.fillText(LET[i], PAD + i * CELL, W - FR - 13);
        x.fillText(String(N - i), FR + 14, PAD + i * CELL); x.fillText(String(N - i), W - FR - 14, PAD + i * CELL);
      }
      return o;
    })();

    // ---------- logic ----------
    function lineAt(x, y, p) {
      for (const [dx, dy] of DIRS) {
        const cells = [[x, y]];
        let i = 1; while (at(x + dx * i, y + dy * i) === p) { cells.push([x + dx * i, y + dy * i]); i++; }
        i = 1; while (at(x - dx * i, y - dy * i) === p) { cells.unshift([x - dx * i, y - dy * i]); i++; }
        if (cells.length >= 5) return cells;
      }
      return null;
    }
    function pointScore(x, y, p) {
      let total = 0;
      for (const [dx, dy] of DIRS) {
        let cnt = 1, open = 0, i = 1;
        while (at(x + dx * i, y + dy * i) === p) { cnt++; i++; }
        if (at(x + dx * i, y + dy * i) === 0) { open++; if (at(x + dx * (i + 1), y + dy * (i + 1)) === p) cnt += 0.5; }
        i = 1;
        while (at(x - dx * i, y - dy * i) === p) { cnt++; i++; }
        if (at(x - dx * i, y - dy * i) === 0) { open++; if (at(x - dx * (i + 1), y - dy * (i + 1)) === p) cnt += 0.5; }
        const c = Math.floor(cnt);
        if (c >= 5) total += 1e6;
        else if (c === 4) total += open === 2 ? 1e5 : open === 1 ? 1e4 : 0;
        else if (c === 3) total += open === 2 ? (cnt > c ? 8000 : 5000) : open === 1 ? 500 : 0;
        else if (c === 2) total += open === 2 ? (cnt > c ? 600 : 300) : open === 1 ? 40 : 0;
        else total += open === 2 ? 10 : open === 1 ? 2 : 0;
      }
      return total;
    }
    function aiMove(p) {
      if (moves === 0) return [7, 7];
      const o = p === 1 ? 2 : 1;
      let best = -1, list = [];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (b[y * N + x]) continue;
        let near = false;
        for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) { const v = at(x + dx, y + dy); if (v > 0) { near = true; break; } }
        if (!near) continue;
        const s = pointScore(x, y, p) * 1.1 + pointScore(x, y, o) + (7 - Math.max(Math.abs(x - 7), Math.abs(y - 7))) * 0.5;
        if (s > best + 1e-9) { best = s; list = [[x, y]]; } else if (Math.abs(s - best) < 1e-9) list.push([x, y]);
      }
      return U.pick(list);
    }
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Qora' : 'Oq');
    function reset() { gid++; b = new Array(N * N).fill(0); turn = 1; over = false; last = null; winLine = null; moves = 0; busy = false; hist = []; born.clear(); dirty = true; upd(); }
    function upd() {
      sb.set([
        { label: vsAI ? 'Siz (qora)' : 'Qora', value: tally[1], cls: 'p1', active: !over && turn === 1 },
        { label: 'Durang', value: tally.D },
        { label: vsAI ? 'Kompyuter (oq)' : 'Oq', value: tally[2], cls: 'p2', active: !over && turn === 2 },
      ]);
      undoBtn.disabled = !hist.length || busy;
      hintTx.textContent = last ? `Yurishlar: ${moves} · Oxirgi: ${LET[last[0]]}${N - last[1]}` : 'Markazdan boshlash — eng kuchli ochilish.';
      if (over) return;
      if (vsAI) ctx.status(turn === 1 ? 'Sizning navbatingiz (qora)' : 'Kompyuter o\'ylayapti…');
      else ctx.status('Navbat: ' + (turn === 1 ? 'Qora' : 'Oq'));
    }
    function place(x, y) {
      hist.push({ b: b.slice(), turn, last, moves });
      const i = y * N + x;
      b[i] = turn; last = [x, y]; moves++; born.set(i, performance.now());
      ctx.sound(vsAI && turn === 2 ? 'move' : 'place');
      const l = lineAt(x, y, turn);
      if (l) { winLine = l; over = true; winT = performance.now(); }
      else if (moves === N * N) over = true;
      const mover = turn;
      turn = turn === 1 ? 2 : 1;
      dirty = true;
      if (over) {
        if (winLine) {
          tally[mover]++;
          if (vsAI) mover === 1 ? ctx.win('Siz yutdingiz! Beshta bir qatorda!') : ctx.lose('Kompyuter beshtasini terdi. Yana urinib ko\'ring!');
          else ctx.win(`${nm(mover)} yutdi!`);
        } else { tally.D++; ctx.draw('Taxta to\'ldi — durang!'); }
      }
      upd();
      if (!over && vsAI && turn === 2) {
        busy = true; upd();
        const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; const m = aiMove(2); place(m[0], m[1]); }, 420);
      }
    }
    function undo() {
      if (busy || !hist.length) return;
      let h = hist.pop();
      if (vsAI) while (h.turn !== 1 && hist.length) h = hist.pop();
      if (winLine) { const w = b[winLine[0][1] * N + winLine[0][0]]; tally[w] = Math.max(0, tally[w] - 1); }
      else if (over) tally.D = Math.max(0, tally.D - 1);
      b = h.b; turn = h.turn; last = h.last; moves = h.moves; over = false; winLine = null; dirty = true;
      ctx.sound('click'); upd();
    }
    function cellFrom(e) {
      const p = U.pos(canvas, e, W, W);
      const x = Math.round((p.x - PAD) / CELL), y = Math.round((p.y - PAD) / CELL);
      return (x < 0 || y < 0 || x >= N || y >= N) ? null : [x, y];
    }
    ctx.on(canvas, 'pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === 2)) return;
      const c = cellFrom(e); if (!c) return;
      if (b[c[1] * N + c[0]]) { ctx.sound('error'); return; }
      place(c[0], c[1]);
    });
    ctx.on(canvas, 'pointermove', e => { if (e.pointerType !== 'mouse') return; const h = cellFrom(e); if (String(h) !== String(hover)) { hover = h; dirty = true; } });
    ctx.on(canvas, 'pointerleave', () => { hover = null; dirty = true; });

    // ---------- drawing ----------
    function stone(cx, cy, p, s = 1, alpha = 1) {
      const r = CELL * 0.45 * s;
      g.save(); g.globalAlpha = alpha;
      g.fillStyle = 'rgba(40,20,0,.38)'; g.beginPath(); g.ellipse(cx + 2, cy + 3, r, r * .95, 0, 0, 7); g.fill();
      const gr = g.createRadialGradient(cx - r * .38, cy - r * .42, r * .08, cx, cy, r);
      if (p === 1) { gr.addColorStop(0, '#6e7282'); gr.addColorStop(.45, '#262833'); gr.addColorStop(1, '#07080c'); }
      else { gr.addColorStop(0, '#ffffff'); gr.addColorStop(.6, '#ecedf2'); gr.addColorStop(1, '#b4b6c3'); }
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
      g.fillStyle = p === 1 ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.7)';
      g.beginPath(); g.ellipse(cx - r * .33, cy - r * .4, r * .32, r * .18, -.6, 0, 7); g.fill();
      g.restore();
    }
    function draw(now) {
      g.drawImage(tex, 0, 0, W, W);
      if (hover && !over && !busy && !b[hover[1] * N + hover[0]] && !(vsAI && turn === 2)) stone(PAD + hover[0] * CELL, PAD + hover[1] * CELL, turn, 1, .4);
      let anim = false;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x; if (!b[i]) continue;
        const t0 = born.get(i); let s = 1;
        if (t0 != null) { const k = Math.min(1, (now - t0) / 220); if (k < 1) { anim = true; s = 1.35 - .35 * (1 - Math.pow(1 - k, 3)); } else born.delete(i); }
        stone(PAD + x * CELL, PAD + y * CELL, b[i], s, s > 1 ? .75 + (1.35 - s) : 1);
      }
      if (last && !winLine) {
        const cx = PAD + last[0] * CELL, cy = PAD + last[1] * CELL;
        g.strokeStyle = '#ff6b6b'; g.lineWidth = 2.2; g.beginPath(); g.arc(cx, cy, 5.5, 0, 7); g.stroke();
      }
      if (winLine) {
        anim = true;
        const pulse = .55 + .45 * Math.sin((now - winT) / 180);
        for (const [x, y] of winLine) {
          g.strokeStyle = `rgba(255,181,71,${.6 + .4 * pulse})`; g.lineWidth = 3;
          g.beginPath(); g.arc(PAD + x * CELL, PAD + y * CELL, CELL * .5, 0, 7); g.stroke();
        }
        const a = winLine[0], z = winLine[winLine.length - 1];
        const k = Math.min(1, (now - winT) / 450);
        g.save(); g.shadowColor = '#ffb547'; g.shadowBlur = 14 * pulse;
        g.strokeStyle = '#ffb547'; g.lineWidth = 5; g.lineCap = 'round';
        g.beginPath(); g.moveTo(PAD + a[0] * CELL, PAD + a[1] * CELL);
        g.lineTo(PAD + (a[0] + (z[0] - a[0]) * k) * CELL, PAD + (a[1] + (z[1] - a[1]) * k) * CELL); g.stroke(); g.restore();
      }
      return anim;
    }
    let animating = false;
    ctx.loop(() => { if (dirty || animating) { dirty = false; animating = draw(performance.now()); } });
    reset();
  },
});
