GAMES.register({
  n: 10,
  id: 'hex',
  name: 'Olti burchak',
  cat: 'stol',
  icon: 'gi:nested-hexagons',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="hex-bg" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#232a52"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><linearGradient id="hex-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#353d6c"/><stop offset="1" stop-color="#222846"/></linearGradient><polygon id="hex-x" points="0,-12.6 10.9,-6.3 10.9,6.3 0,12.6 -10.9,6.3 -10.9,-6.3" fill="url(#hex-c)" stroke="#0c0f1f" stroke-width="1.6"/><radialGradient id="hex-r" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffb0b0"/><stop offset=".55" stop-color="#ff5a5f"/><stop offset="1" stop-color="#a3222b"/></radialGradient><radialGradient id="hex-u" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#cfe0ff"/><stop offset=".55" stop-color="#5b9bff"/><stop offset="1" stop-color="#2450b0"/></radialGradient><filter id="hex-f"><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="320" height="200" fill="url(#hex-bg)"/><g filter="url(#hex-f)" opacity=".7"><polygon points="43,23 208,23 159,98.5" fill="#ff5a5f"/><polygon points="111,174 275,174 159,98.5" fill="#ff5a5f"/><polygon points="43,23 111,174 159,98.5" fill="#5b9bff"/><polygon points="208,23 275,174 159,98.5" fill="#5b9bff"/></g><polygon points="43,23 208,23 159,98.5" fill="#ff5a5f"/><polygon points="111,174 275,174 159,98.5" fill="#ff5a5f"/><polygon points="43,23 111,174 159,98.5" fill="#5b9bff"/><polygon points="208,23 275,174 159,98.5" fill="#5b9bff"/><use href="#hex-x" x="58" y="40"/><use href="#hex-x" x="81" y="40"/><use href="#hex-x" x="103" y="40"/><use href="#hex-x" x="126" y="40"/><use href="#hex-x" x="148" y="40"/><use href="#hex-x" x="171" y="40"/><use href="#hex-x" x="193" y="40"/><use href="#hex-x" x="69" y="60"/><use href="#hex-x" x="92" y="60"/><use href="#hex-x" x="114" y="60"/><use href="#hex-x" x="137" y="60"/><use href="#hex-x" x="159" y="60"/><use href="#hex-x" x="182" y="60"/><use href="#hex-x" x="204" y="60"/><use href="#hex-x" x="81" y="79"/><use href="#hex-x" x="103" y="79"/><use href="#hex-x" x="126" y="79"/><use href="#hex-x" x="148" y="79"/><use href="#hex-x" x="171" y="79"/><use href="#hex-x" x="193" y="79"/><use href="#hex-x" x="216" y="79"/><use href="#hex-x" x="92" y="99"/><use href="#hex-x" x="114" y="99"/><use href="#hex-x" x="137" y="99"/><use href="#hex-x" x="159" y="99"/><use href="#hex-x" x="182" y="99"/><use href="#hex-x" x="204" y="99"/><use href="#hex-x" x="227" y="99"/><use href="#hex-x" x="103" y="118"/><use href="#hex-x" x="126" y="118"/><use href="#hex-x" x="148" y="118"/><use href="#hex-x" x="171" y="118"/><use href="#hex-x" x="193" y="118"/><use href="#hex-x" x="216" y="118"/><use href="#hex-x" x="238" y="118"/><use href="#hex-x" x="114" y="138"/><use href="#hex-x" x="137" y="138"/><use href="#hex-x" x="159" y="138"/><use href="#hex-x" x="182" y="138"/><use href="#hex-x" x="204" y="138"/><use href="#hex-x" x="227" y="138"/><use href="#hex-x" x="249" y="138"/><use href="#hex-x" x="126" y="157"/><use href="#hex-x" x="148" y="157"/><use href="#hex-x" x="171" y="157"/><use href="#hex-x" x="193" y="157"/><use href="#hex-x" x="216" y="157"/><use href="#hex-x" x="238" y="157"/><use href="#hex-x" x="261" y="157"/><circle cx="93" cy="62" r="8.5" fill="#000" opacity=".4"/><circle cx="92" cy="60" r="8.5" fill="url(#hex-u)"/><circle cx="172" cy="81" r="8.5" fill="#000" opacity=".4"/><circle cx="171" cy="79" r="8.5" fill="url(#hex-u)"/><circle cx="160" cy="101" r="8.5" fill="#000" opacity=".4"/><circle cx="159" cy="99" r="8.5" fill="url(#hex-u)"/><circle cx="172" cy="120" r="8.5" fill="#000" opacity=".4"/><circle cx="171" cy="118" r="8.5" fill="url(#hex-u)"/><circle cx="205" cy="140" r="8.5" fill="#000" opacity=".4"/><circle cx="204" cy="138" r="8.5" fill="url(#hex-u)"/><circle cx="82" cy="81" r="8.5" fill="#000" opacity=".4"/><circle cx="81" cy="79" r="8.5" fill="url(#hex-u)"/><circle cx="183" cy="62" r="8.5" fill="#000" opacity=".4"/><circle cx="182" cy="60" r="8.5" fill="url(#hex-u)"/><polyline points="126,40 137,60 126,79 137,99 126,118 137,138 126,157" fill="none" stroke="#ffd56b" stroke-width="7" filter="url(#hex-f)"/><circle cx="127" cy="42" r="8.5" fill="#000" opacity=".4"/><circle cx="126" cy="40" r="8.5" fill="url(#hex-r)"/><circle cx="138" cy="62" r="8.5" fill="#000" opacity=".4"/><circle cx="137" cy="60" r="8.5" fill="url(#hex-r)"/><circle cx="127" cy="81" r="8.5" fill="#000" opacity=".4"/><circle cx="126" cy="79" r="8.5" fill="url(#hex-r)"/><circle cx="138" cy="101" r="8.5" fill="#000" opacity=".4"/><circle cx="137" cy="99" r="8.5" fill="url(#hex-r)"/><circle cx="127" cy="120" r="8.5" fill="#000" opacity=".4"/><circle cx="126" cy="118" r="8.5" fill="url(#hex-r)"/><circle cx="138" cy="140" r="8.5" fill="#000" opacity=".4"/><circle cx="137" cy="138" r="8.5" fill="url(#hex-r)"/><circle cx="127" cy="159" r="8.5" fill="#000" opacity=".4"/><circle cx="126" cy="157" r="8.5" fill="url(#hex-r)"/><polyline points="126,40 137,60 126,79 137,99 126,118 137,138 126,157" fill="none" stroke="#ffd56b" stroke-width="2" stroke-linejoin="round"/></svg>`,
  desc: '11×11 olti burchakli taxtada o\'z tomonlaringizni tutashtiring.',
  rules: 'Taxta — romb shaklida joylashgan 11×11 olti burchakli kataklar.\nQizil o\'yinchi yuqori va pastki (qizil) chetlarni, ko\'k o\'yinchi chap va o\'ng (ko\'k) chetlarni uzluksiz zanjir bilan tutashtirishga harakat qiladi.\nNavbat bilan istalgan bo\'sh katakka tosh qo\'yiladi; toshlar surilmaydi va olinmaydi. Qizil birinchi yuradi.\nBu o\'yinda durang bo\'lmaydi — kimdir albatta yutadi.\nSoddalashtirish: «almashtirish» (swap) qoidasi yo\'q.\nBoshqaruv: katakni bosing yoki teging. «↶ Ortga» oxirgi yurishni bekor qiladi.\nRejim: kompyuterga qarshi (siz qizil yoki ko\'k tomonni tanlaysiz) yoki ikki kishi bitta qurilmada.',
  start(root, ctx) {
    const N = 11, R = 19, SQ = Math.sqrt(3), X0 = 44, Y0 = 46;
    const W = Math.ceil(X0 * 2 + SQ * R * (N - 1) * 1.5), H = Math.ceil(Y0 * 2 + 1.5 * R * (N - 1));
    const COL = { 1: ['#ffb0b0', '#ff5a5f', '#a3222b'], 2: ['#cfe0ff', '#5b9bff', '#2450b0'] };
    const EDGE = { 1: '#ff5a5f', 2: '#5b9bff' };
    let b, turn, over, vsAI = true, me = 1, busy = false, last = -1, winPath = null, hover = -1, hist = [], dirty = true, winT = 0, gid = 0;
    const born = new Map();
    const tally = { 1: 0, 2: 0 };

    // ---------- UI ----------
    const wrap = U.el('div', { class: 'g-hex', style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' });
    wrap.append(U.el('style', { text: `
      .g-hex canvas{background:radial-gradient(ellipse at 50% 40%,#1c2348,#0e1228)!important;border-radius:18px!important;cursor:pointer}
      .g-hex .score.p1{--pc:#ff5a5f}.g-hex .score.p2{--pc:#5b9bff}
    ` }));
    const modeSeg = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; sideSeg.style.display = vsAI ? '' : 'none'; tally[1] = tally[2] = 0; reset(); });
    const sideSeg = U.seg([[1, [U.icon('lu:circle', { color: '#ff5a5f' }), ' Qizil']], [2, [U.icon('lu:circle', { color: '#5b9bff' }), ' Ko\'k']]], 1, v => { me = v; tally[1] = tally[2] = 0; reset(); });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Ortga']);
    const sb = U.scoreboard();
    wrap.append(U.el('div', { class: 'toolbar' }, [modeSeg, sideSeg, undoBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    root.append(wrap);
    const { canvas, ctx: g } = U.canvas(wrap, W, H);
    const hintTx = U.el('span', { text: 'Qizil: yuqori va pastki chet · Ko\'k: chap va o\'ng chet' });
    const hint = U.el('div', { class: 'hint-text', style: 'display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap' }, [U.icon('lu:route', { color: 'var(--muted)' }), hintTx]);
    wrap.append(hint);
    const aiSide = () => vsAI ? 3 - me : 0;

    // ---------- geometry ----------
    const cx = i => X0 + SQ * R * ((i % N) + Math.floor(i / N) / 2);
    const cy = i => Y0 + 1.5 * R * Math.floor(i / N);
    const NB = [];
    for (let i = 0; i < N * N; i++) {
      const r = Math.floor(i / N), c = i % N, out = [];
      for (const [dr, dc] of [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, -1]]) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push(rr * N + cc); }
      NB.push(out);
    }
    const isStart = (p, i) => p === 1 ? i < N : i % N === 0;
    const isEnd = (p, i) => p === 1 ? i >= N * (N - 1) : i % N === N - 1;
    function dist(s, p) {
      const d = new Array(N * N).fill(Infinity), dq = [];
      for (let i = 0; i < N * N; i++) if (isStart(p, i) && s[i] !== 3 - p) { d[i] = s[i] === p ? 0 : 1; dq.push(i); }
      dq.sort((a, z) => d[a] - d[z]);
      let best = Infinity;
      while (dq.length) {
        const i = dq.shift();
        if (isEnd(p, i)) best = Math.min(best, d[i]);
        for (const n of NB[i]) {
          if (s[n] === 3 - p) continue;
          const w = s[n] === p ? 0 : 1, nd = d[i] + w;
          if (nd < d[n]) { d[n] = nd; if (w === 0) dq.unshift(n); else dq.push(n); }
        }
      }
      return best;
    }
    function winner(s, p) {
      const seen = new Map(), q = [];
      for (let i = 0; i < N * N; i++) if (isStart(p, i) && s[i] === p) { seen.set(i, -1); q.push(i); }
      while (q.length) {
        const i = q.shift();
        if (isEnd(p, i)) { const path = []; let k = i; while (k !== -1) { path.push(k); k = seen.get(k); } return path; }
        for (const n of NB[i]) if (s[n] === p && !seen.has(n)) { seen.set(n, i); q.push(n); }
      }
      return null;
    }
    function aiMove(p) {
      const empties = []; for (let i = 0; i < N * N; i++) if (!b[i]) empties.push(i);
      if (empties.length >= N * N - 1) { const c = 60; return b[c] ? 61 : c; }
      let best = -Infinity, pick = empties[0];
      for (const i of empties) {
        b[i] = p;
        const v = (dist(b, 3 - p) - dist(b, p)) * 10 - Math.hypot(cx(i) - cx(60), cy(i) - cy(60)) / 60 + Math.random() * 2;
        b[i] = 0;
        const adj = NB[i].some(n => b[n]) ? 1.5 : 0;
        if (v + adj > best) { best = v + adj; pick = i; }
      }
      return pick;
    }
    const nm = p => p === 1 ? 'Qizil' : 'Ko\'k';
    const lbl = p => vsAI ? (p === me ? 'Siz' : 'Kompyuter') : nm(p);
    const coord = i => 'abcdefghijk'[i % N] + (Math.floor(i / N) + 1);
    function reset() { gid++; b = new Array(N * N).fill(0); turn = 1; over = false; busy = false; last = -1; winPath = null; hist = []; born.clear(); dirty = true; upd(); maybeAI(); }
    function upd() {
      sb.set([
        { label: lbl(1), value: tally[1], cls: 'p1', active: !over && turn === 1 },
        { label: 'Yurish', value: hist.length },
        { label: lbl(2), value: tally[2], cls: 'p2', active: !over && turn === 2 },
      ]);
      undoBtn.disabled = !hist.length || busy || (vsAI && !hist.some(h => h.turn === me));
      hintTx.textContent = last >= 0 && b[last] ? `Oxirgi yurish: ${nm(b[last])} ${coord(last)}` : 'Qizil: yuqori va pastki chet · Ko\'k: chap va o\'ng chet';
      if (over) return;
      if (aiSide() === turn) ctx.status('Kompyuter o\'ylayapti…');
      else ctx.status((vsAI ? 'Sizning navbatingiz' : 'Navbat') + ': ' + nm(turn) + (turn === 1 ? ' (yuqori va pastki chet)' : ' (chap va o\'ng chet)'));
    }
    function place(i) {
      hist.push({ b: b.slice(), turn, last });
      b[i] = turn; last = i; born.set(i, performance.now());
      ctx.sound(aiSide() === turn ? 'move' : 'place');
      const w = winner(b, turn);
      const mover = turn;
      turn = 3 - turn;
      if (w) {
        winPath = w; over = true; winT = performance.now(); tally[mover]++;
        if (vsAI) mover === me ? ctx.win(`Siz yutdingiz! Chetlar ${hist.length} yurishda tutashdi!`) : ctx.lose('Kompyuter chetlarni tutashtirdi. Yana urinib ko\'ring!');
        else ctx.win(`${nm(mover)} yutdi!`);
      }
      dirty = true; upd(); maybeAI();
    }
    function maybeAI() {
      if (!over && aiSide() === turn && !busy) { busy = true; upd(); const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; place(aiMove(turn)); }, 380); }
    }
    function undo() {
      if (busy || !hist.length) return;
      if (over && winPath) { const w = b[winPath[0]]; tally[w] = Math.max(0, tally[w] - 1); }
      let h = hist.pop();
      if (vsAI) while (h.turn !== me && hist.length) h = hist.pop();
      b = h.b; turn = h.turn; last = h.last; over = false; winPath = null; dirty = true;
      ctx.sound('click'); upd(); maybeAI();
    }
    function cellAt(e) {
      const p = U.pos(canvas, e, W, H); let best = R, pick = -1;
      for (let i = 0; i < N * N; i++) { const d = Math.hypot(p.x - cx(i), p.y - cy(i)); if (d < best) { best = d; pick = i; } }
      return pick;
    }
    ctx.on(canvas, 'pointerdown', e => {
      e.preventDefault();
      if (over || busy || aiSide() === turn) return;
      const i = cellAt(e); if (i < 0) return;
      if (b[i]) { ctx.sound('error'); return; }
      place(i);
    });
    ctx.on(canvas, 'pointermove', e => { if (e.pointerType === 'mouse') { const h = cellAt(e); if (h !== hover) { hover = h; dirty = true; } } });
    ctx.on(canvas, 'pointerleave', () => { hover = -1; dirty = true; });

    // ---------- drawing ----------
    const vx = (i, k, r = R) => cx(i) + r * Math.cos((60 * k - 30) * Math.PI / 180);
    const vy = (i, k, r = R) => cy(i) + r * Math.sin((60 * k - 30) * Math.PI / 180);
    function hexPath(i, rad) {
      g.beginPath();
      for (let k = 0; k < 6; k++) { const x = vx(i, k, rad), y = vy(i, k, rad); k ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath();
    }
    function edge(i, k1, k2, col) { g.beginPath(); g.moveTo(vx(i, k1, R + 3), vy(i, k1, R + 3)); g.lineTo(vx(i, k2, R + 3), vy(i, k2, R + 3)); g.stroke(); }
    function edges() {
      g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 7;
      for (const p of [1, 2]) {
        g.strokeStyle = EDGE[p]; g.shadowColor = EDGE[p]; g.shadowBlur = 10;
        if (p === 1) for (let c = 0; c < N; c++) { edge(c, 4, 5); edge(c, 5, 0); const j = (N - 1) * N + c; edge(j, 1, 2); edge(j, 2, 3); }
        else for (let r = 0; r < N; r++) { const i = r * N; edge(i, 3, 4); edge(i, 2, 3); const j = r * N + N - 1; edge(j, 0, 1); edge(j, 5, 0); }
      }
      g.restore();
    }
    function stone(i, p, s = 1, alpha = 1) {
      const x = cx(i), y = cy(i), r = R * .7 * s; const [hi, mid, lo] = COL[p];
      g.save(); g.globalAlpha = alpha;
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.arc(x + 1.5, y + 2.5, r, 0, 7); g.fill();
      const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
      gr.addColorStop(0, hi); gr.addColorStop(.55, mid); gr.addColorStop(1, lo);
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(x - r * .32, y - r * .42, r * .3, r * .15, -.5, 0, 7); g.fill();
      g.restore();
    }
    function draw(now) {
      g.clearRect(0, 0, W, H);
      edges();
      const canPlay = !over && !busy && aiSide() !== turn;
      for (let i = 0; i < N * N; i++) {
        hexPath(i, R - .8);
        const gr = g.createLinearGradient(cx(i), cy(i) - R, cx(i), cy(i) + R);
        if (i === hover && canPlay && !b[i]) { gr.addColorStop(0, turn === 1 ? '#5a3a4e' : '#38507e'); gr.addColorStop(1, turn === 1 ? '#3e2838' : '#26385c'); }
        else { gr.addColorStop(0, '#323a66'); gr.addColorStop(1, '#232947'); }
        g.fillStyle = gr; g.fill();
        g.strokeStyle = '#0c0f1f'; g.lineWidth = 1.6; g.stroke();
        hexPath(i, R - 2.6); g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1; g.stroke();
      }
      // coordinates
      g.fillStyle = '#6c7399'; g.font = '600 11px Segoe UI, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let k = 0; k < N; k++) { g.fillText('abcdefghijk'[k], cx(k), cy(k) - R - 14); g.fillText(String(k + 1), cx(k * N) - R - 14, cy(k * N)); }
      let anim = false;
      if (winPath) {
        anim = true;
        const pulse = .5 + .5 * Math.sin((now - winT) / 180), col = EDGE[b[winPath[0]]];
        g.save(); g.shadowColor = col; g.shadowBlur = 16 + 8 * pulse;
        for (const i of winPath) { hexPath(i, R - 1); g.fillStyle = `rgba(255,213,107,${.25 + .25 * pulse})`; g.fill(); }
        g.restore();
      }
      for (let i = 0; i < N * N; i++) {
        if (b[i]) {
          const t0 = born.get(i); let s = 1;
          if (t0 != null) { const k = Math.min(1, (now - t0) / 220); if (k < 1) { anim = true; s = 1.35 - .35 * (1 - Math.pow(1 - k, 3)); } else born.delete(i); }
          stone(i, b[i], s);
        } else if (i === hover && canPlay) stone(i, turn, 1, .4);
      }
      if (winPath) {
        const k = Math.min(1, (now - winT) / 600), n = Math.max(1, Math.ceil(winPath.length * k));
        g.save(); g.strokeStyle = '#ffd56b'; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = '#ffb547'; g.shadowBlur = 10;
        g.beginPath(); winPath.slice(0, n).forEach((i, j) => j ? g.lineTo(cx(i), cy(i)) : g.moveTo(cx(i), cy(i))); g.stroke(); g.restore();
      } else if (last >= 0) { g.fillStyle = '#fff'; g.beginPath(); g.arc(cx(last), cy(last), 3.6, 0, 7); g.fill(); }
      return anim;
    }
    let animating = false;
    ctx.loop(() => { if (dirty || animating) { dirty = false; animating = draw(performance.now()); } });
    reset();
  },
});
