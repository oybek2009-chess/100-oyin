GAMES.register({
  n: 5,
  id: 'reversi',
  name: 'Reversi',
  cat: 'stol',
  icon: 'gi:coinflip',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="reversi-bg" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#232a52"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><radialGradient id="reversi-fe" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#2fa36a"/><stop offset="1" stop-color="#135536"/></radialGradient><pattern id="reversi-g" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 0H28M0 0V28" stroke="#06281a" stroke-opacity=".8" stroke-width="1.5" fill="none"/></pattern><radialGradient id="reversi-b" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#737890"/><stop offset=".5" stop-color="#22242e"/><stop offset="1" stop-color="#050608"/></radialGradient><radialGradient id="reversi-l" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e8e9f0"/><stop offset="1" stop-color="#a3a5b5"/></radialGradient><filter id="reversi-f"><feGaussianBlur stdDeviation="2.5"/></filter></defs><rect width="320" height="200" fill="url(#reversi-bg)"/><g transform="translate(-78 -36) scale(1.2)"><g transform="matrix(.95 0 -.35 .5 130 62)"><rect x="-14" y="-14" width="252" height="252" rx="6" fill="#6b4220" stroke="#8a5a2b" stroke-width="4"/><rect width="224" height="224" fill="url(#reversi-fe)"/><rect width="224" height="224" fill="url(#reversi-g)"/></g><ellipse cx="142.6" cy="139" rx="4" ry="2.4" fill="#ffd36b" opacity=".85"/><ellipse cx="251.79999999999995" cy="97" rx="4" ry="2.4" fill="#ffd36b" opacity=".85"/><ellipse cx="189.8" cy="115" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="188.8" cy="113" rx="11" ry="6" fill="#8f91a3"/><ellipse cx="188.8" cy="111" rx="11" ry="6" fill="url(#reversi-l)"/><ellipse cx="216.39999999999998" cy="115" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="215.39999999999998" cy="113" rx="11" ry="6" fill="#05060a"/><ellipse cx="215.39999999999998" cy="111" rx="11" ry="6" fill="url(#reversi-b)"/><ellipse cx="180" cy="129" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="179" cy="127" rx="11" ry="6" fill="#05060a"/><ellipse cx="179" cy="125" rx="11" ry="6" fill="url(#reversi-b)"/><ellipse cx="206.6" cy="129" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="205.6" cy="127" rx="11" ry="6" fill="#05060a"/><ellipse cx="205.6" cy="125" rx="11" ry="6" fill="url(#reversi-b)"/><ellipse cx="242.99999999999994" cy="115" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="241.99999999999994" cy="113" rx="11" ry="6" fill="#8f91a3"/><ellipse cx="241.99999999999994" cy="111" rx="11" ry="6" fill="url(#reversi-l)"/><ellipse cx="153.4" cy="129" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="152.4" cy="127" rx="11" ry="6" fill="#8f91a3"/><ellipse cx="152.4" cy="125" rx="11" ry="6" fill="url(#reversi-l)"/><ellipse cx="196.79999999999998" cy="143" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="195.79999999999998" cy="141" rx="11" ry="6" fill="#05060a"/><ellipse cx="195.79999999999998" cy="139" rx="11" ry="6" fill="url(#reversi-b)"/><ellipse cx="223.39999999999995" cy="143" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="222.39999999999995" cy="141" rx="11" ry="6" fill="#8f91a3"/><ellipse cx="222.39999999999995" cy="139" rx="11" ry="6" fill="url(#reversi-l)"/><ellipse cx="199.6" cy="101" rx="11" ry="6" fill="#000" opacity=".35"/><ellipse cx="198.6" cy="99" rx="11" ry="6" fill="#05060a"/><ellipse cx="198.6" cy="97" rx="11" ry="6" fill="url(#reversi-b)"/><ellipse cx="232.19999999999996" cy="126" rx="10" ry="5" fill="#000" opacity=".3" filter="url(#reversi-f)"/><g transform="translate(232.19999999999996 101) rotate(-18)"><ellipse rx="5" ry="12" fill="#e9eaf2"/><path d="M0 -12A5 12 0 0 1 0 12Z" fill="#111318"/><ellipse rx="5" ry="12" fill="none" stroke="#ffb547" stroke-opacity=".7"/></g><path d="M216.19999999999996 95a14 14 0 0 1 10 -10M246.19999999999996 111a14 14 0 0 1 -6 10" fill="none" stroke="#ffd36b" stroke-width="1.8" stroke-linecap="round" opacity=".8"/></g></svg>`,
  desc: 'Raqib toshlarini o\'rab, o\'z rangingizga aylantiring.',
  rules: 'O\'yin 8×8 taxtada boshlanadi: markazda 2 ta qora va 2 ta oq tosh turadi. Qora birinchi yuradi.\nTosh shunday qo\'yiladiki, u bilan sizning boshqa toshingiz orasida (gorizontal, vertikal yoki diagonal) bir qator raqib toshlari qolsin — ularning hammasi sizning rangingizga aylanadi.\nFaqat kamida bitta toshni aylantiradigan yurish mumkin; bunday kataklar nuqta bilan ko\'rsatiladi.\nYurish imkoni bo\'lmasa, navbat raqibga o\'tadi (pas). Ikkalasi ham yura olmasa, o\'yin tugaydi.\nOxirida taxtada ko\'proq toshi bor tomon yutadi; teng bo\'lsa — durang.\nBoshqaruv: nuqtali katakni bosing yoki teging. «↶ Ortga» oxirgi yurishni bekor qiladi.\nRejim: kompyuterga qarshi (siz qora) yoki ikki kishi bitta qurilmada. Burchaklarni egallash — eng kuchli strategiya!',
  start(root, ctx) {
    const S = 56, M = 26, W = S * 8 + M * 2;
    const WEIGHT = [
      100, -20, 10, 5, 5, 10, -20, 100,
      -20, -50, -2, -2, -2, -2, -50, -20,
      10, -2, 1, 1, 1, 1, -2, 10,
      5, -2, 1, 0, 0, 1, -2, 5,
      5, -2, 1, 0, 0, 1, -2, 5,
      10, -2, 1, 1, 1, 1, -2, 10,
      -20, -50, -2, -2, -2, -2, -50, -20,
      100, -20, 10, 5, 5, 10, -20, 100];
    const DIRS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    let b, turn, over, vsAI = true, last = -1, busy = false, hover = -1, hist = [], dirty = true, gid = 0;
    const anims = new Map(); // idx -> {from,to,t0,pop}
    const tally = { 1: 0, '-1': 0, D: 0 };

    // ---------- UI ----------
    const wrap = U.el('div', { class: 'g-reversi', style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' });
    wrap.append(U.el('style', { text: `
      .g-reversi canvas{background:#5b3814!important;border:1px solid #3a2410!important;border-radius:16px!important;box-shadow:var(--sh-2)!important;cursor:pointer}
      .g-reversi .score.p1 small i{background:radial-gradient(circle at 35% 30%,#6b6f7c,#15171f 70%);box-shadow:0 0 0 1px #6c7399}
      .g-reversi .score.p2 small i{background:radial-gradient(circle at 35% 30%,#fff,#c9cad4 75%)}
    ` }));
    const mode = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; tally[1] = tally[-1] = tally.D = 0; reset(); });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Ortga']);
    const sb = U.scoreboard();
    wrap.append(U.el('div', { class: 'toolbar' }, [mode, undoBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    root.append(wrap);
    const { canvas, ctx: g } = U.canvas(wrap, W, W);
    const hintTx = U.el('span');
    const hint = U.el('div', { class: 'hint-text', style: 'display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap' }, [U.icon('lu:repeat', { color: 'var(--muted)' }), hintTx]);
    wrap.append(hint);

    // board texture: wood frame + felt
    const tex = (() => {
      const o = document.createElement('canvas'), k = 2; o.width = W * k; o.height = W * k;
      const x = o.getContext('2d'); x.scale(k, k);
      const fr = x.createLinearGradient(0, 0, W, W); fr.addColorStop(0, '#8a5a2b'); fr.addColorStop(1, '#5b3814'); x.fillStyle = fr; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 40; i++) { const y0 = Math.random() * W; x.strokeStyle = `rgba(40,20,5,${.08 + Math.random() * .1})`; x.lineWidth = .6 + Math.random() * 1.4; x.beginPath(); for (let X = 0; X <= W; X += 8) { const y = y0 + Math.sin(X / 50 + i) * 2.5; X ? x.lineTo(X, y) : x.moveTo(X, y); } x.stroke(); }
      const fe = x.createRadialGradient(W / 2, W * .4, 20, W / 2, W / 2, W * .7); fe.addColorStop(0, '#2c9a63'); fe.addColorStop(.7, '#1d7a4b'); fe.addColorStop(1, '#145a37');
      x.fillStyle = fe; x.fillRect(M, M, S * 8, S * 8);
      // felt noise
      for (let i = 0; i < 2600; i++) { x.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.04)'; x.fillRect(M + Math.random() * S * 8, M + Math.random() * S * 8, 1.2, 1.2); }
      x.strokeStyle = 'rgba(6,40,22,.75)'; x.lineWidth = 1.5;
      for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(M + i * S, M); x.lineTo(M + i * S, M + S * 8); x.stroke(); x.beginPath(); x.moveTo(M, M + i * S); x.lineTo(M + S * 8, M + i * S); x.stroke(); }
      x.fillStyle = 'rgba(6,40,22,.9)';
      for (const [a, c] of [[2, 2], [6, 2], [2, 6], [6, 6]]) { x.beginPath(); x.arc(M + a * S, M + c * S, 4, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 2; x.strokeRect(M - 1, M - 1, S * 8 + 2, S * 8 + 2);
      x.strokeStyle = 'rgba(255,220,170,.25)'; x.lineWidth = 1; x.strokeRect(M - 3.5, M - 3.5, S * 8 + 7, S * 8 + 7);
      x.fillStyle = '#f3dcb4'; x.font = '600 12px Segoe UI, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i < 8; i++) {
        x.fillText('abcdefgh'[i], M + i * S + S / 2, M / 2); x.fillText('abcdefgh'[i], M + i * S + S / 2, W - M / 2);
        x.fillText(String(i + 1), M / 2, M + i * S + S / 2); x.fillText(String(i + 1), W - M / 2, M + i * S + S / 2);
      }
      return o;
    })();

    // ---------- logic ----------
    function flips(s, i, p) {
      if (s[i]) return [];
      const r = i >> 3, c = i & 7, out = [];
      for (const [dr, dc] of DIRS) {
        const line = []; let rr = r + dr, cc = c + dc;
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && s[rr * 8 + cc] === -p) { line.push(rr * 8 + cc); rr += dr; cc += dc; }
        if (line.length && rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && s[rr * 8 + cc] === p) out.push(...line);
      }
      return out;
    }
    const movesOf = (s, p) => { const m = []; for (let i = 0; i < 64; i++) if (!s[i] && flips(s, i, p).length) m.push(i); return m; };
    function play(s, i, p) { const n = s.slice(); n[i] = p; for (const f of flips(s, i, p)) n[f] = p; return n; }
    function score(s, p) {
      let v = 0; for (let i = 0; i < 64; i++) if (s[i]) v += s[i] === p ? WEIGHT[i] : -WEIGHT[i];
      return v + (movesOf(s, p).length - movesOf(s, -p).length) * 4;
    }
    function aiMove(p) {
      const ms = movesOf(b, p); let best = -Infinity, pick = ms[0];
      for (const m of ms) {
        const n = play(b, m, p);
        const rep = movesOf(n, -p);
        let worst = Infinity;
        if (!rep.length) worst = score(n, p) + 30;
        for (const r of rep) worst = Math.min(worst, score(play(n, r, -p), p));
        const v = worst + Math.random();
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    const count = p => b.filter(v => v === p).length;
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Qora' : 'Oq');
    const sq = i => 'abcdefgh'[i & 7] + ((i >> 3) + 1);
    function reset() {
      gid++; b = new Array(64).fill(0); b[27] = b[36] = -1; b[28] = b[35] = 1;
      turn = 1; over = false; last = -1; busy = false; hist = []; anims.clear(); dirty = true; upd();
      ctx.status(vsAI ? 'Sizning navbatingiz (qora)' : 'Navbat: Qora');
    }
    function upd(note) {
      sb.set([
        { label: vsAI ? 'Siz (qora)' : 'Qora', value: count(1), cls: 'p1', active: !over && turn === 1 },
        { label: 'G\'alabalar', value: `${tally[1]} : ${tally[-1]}` },
        { label: vsAI ? 'Kompyuter (oq)' : 'Oq', value: count(-1), cls: 'p2', active: !over && turn === -1 },
      ]);
      undoBtn.disabled = !hist.length || busy;
      hintTx.textContent = (last >= 0 ? `Oxirgi yurish: ${sq(last)} · ` : '') + `Bo'sh kataklar: ${64 - count(1) - count(-1)}` + (!over && !busy ? ` · Mumkin yurishlar: ${movesOf(b, turn).length}` : '') + (tally.D ? ` · Durang: ${tally.D}` : '');
      if (over) return;
      const base = vsAI ? (turn === 1 ? 'Sizning navbatingiz (qora)' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + (turn === 1 ? 'Qora' : 'Oq');
      ctx.status(note ? note + ' · ' + base : base);
    }
    function endGame() {
      over = true;
      const a = count(1), z = count(-1), sc = `${a} : ${z}`;
      if (a === z) { tally.D++; ctx.draw(`Durang! ${sc}`); }
      else {
        const w = a > z ? 1 : -1; tally[w]++;
        if (vsAI) w === 1 ? ctx.win(`Siz yutdingiz! ${sc}`) : ctx.lose(`Kompyuter yutdi: ${sc}. Yana urinib ko'ring!`);
        else ctx.win(`${nm(w)} yutdi! ${sc}`);
      }
      upd();
    }
    function afterMove() {
      let note = '';
      if (!movesOf(b, turn).length) {
        if (!movesOf(b, -turn).length) { dirty = true; endGame(); return; }
        note = nm(turn) + ' yura olmaydi — pas';
        ctx.toast(note);
        turn = -turn;
      }
      dirty = true; upd(note);
      if (vsAI && turn === -1) { busy = true; upd(note); const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; move(aiMove(-1)); }, 520); }
    }
    function move(i) {
      hist.push({ b: b.slice(), turn, last });
      const fl = flips(b, i, turn), now = performance.now();
      const r0 = i >> 3, c0 = i & 7;
      anims.set(i, { pop: true, t0: now });
      for (const f of fl) anims.set(f, { from: -turn, to: turn, t0: now + 60 + Math.max(Math.abs((f >> 3) - r0), Math.abs((f & 7) - c0)) * 70 });
      b = play(b, i, turn); last = i;
      ctx.sound('place'); ctx.after(() => ctx.sound('flip'), 120);
      turn = -turn; afterMove();
    }
    function undo() {
      if (busy || !hist.length) return;
      if (over) { const a = count(1), z = count(-1); if (a === z) tally.D = Math.max(0, tally.D - 1); else { const w = a > z ? 1 : -1; tally[w] = Math.max(0, tally[w] - 1); } }
      let h = hist.pop();
      if (vsAI) while (h.turn !== 1 && hist.length) h = hist.pop();
      b = h.b; turn = h.turn; last = h.last; over = false; anims.clear(); dirty = true;
      ctx.sound('click'); upd();
    }
    const cellAt = e => { const p = U.pos(canvas, e, W, W); const r = Math.floor((p.y - M) / S), c = Math.floor((p.x - M) / S); return r < 0 || r > 7 || c < 0 || c > 7 ? -1 : r * 8 + c; };
    ctx.on(canvas, 'pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === -1)) return;
      const i = cellAt(e); if (i < 0) return;
      if (flips(b, i, turn).length) move(i); else ctx.sound('error');
    });
    ctx.on(canvas, 'pointermove', e => { if (e.pointerType !== 'mouse') return; const h = cellAt(e); if (h !== hover) { hover = h; dirty = true; } });
    ctx.on(canvas, 'pointerleave', () => { hover = -1; dirty = true; });

    // ---------- drawing ----------
    function disc(x, y, p, sx = 1, sc = 1, alpha = 1) {
      const r = S * 0.41 * sc;
      g.save(); g.globalAlpha = alpha;
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x + 2, y + 3, r * Math.max(sx, .15), r, 0, 0, 7); g.fill();
      // edge (thickness)
      g.fillStyle = p === 1 ? '#05060a' : '#9a9cab'; g.beginPath(); g.ellipse(x, y + 2, r * Math.max(sx, .08), r, 0, 0, 7); g.fill();
      const gr = g.createRadialGradient(x - r * .35 * sx, y - r * .4, r * .1, x, y, r);
      if (p === 1) { gr.addColorStop(0, '#6e7282'); gr.addColorStop(.5, '#25272f'); gr.addColorStop(1, '#0a0b10'); }
      else { gr.addColorStop(0, '#ffffff'); gr.addColorStop(.6, '#eef0f6'); gr.addColorStop(1, '#c4c6d2'); }
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r * Math.max(sx, .08), r, 0, 0, 7); g.fill();
      g.fillStyle = p === 1 ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.75)';
      g.beginPath(); g.ellipse(x - r * .3 * sx, y - r * .4, r * .3 * sx, r * .16, -.5, 0, 7); g.fill();
      g.restore();
    }
    function draw(now) {
      g.drawImage(tex, 0, 0, W, W);
      let anim = false;
      const showMoves = !over && !busy && !(vsAI && turn === -1);
      const legal = showMoves ? movesOf(b, turn) : [];
      if (last >= 0) { g.fillStyle = 'rgba(255,181,71,.16)'; g.fillRect(M + (last & 7) * S + 1, M + (last >> 3) * S + 1, S - 2, S - 2); }
      for (let i = 0; i < 64; i++) {
        const x = M + (i & 7) * S + S / 2, y = M + (i >> 3) * S + S / 2;
        if (!b[i]) continue;
        const a = anims.get(i);
        if (a) {
          const k = (now - a.t0) / (a.pop ? 220 : 320);
          if (k >= 1) { anims.delete(i); disc(x, y, b[i]); continue; }
          anim = true;
          if (a.pop) { const e = Math.max(0, k); disc(x, y, b[i], 1, 1.3 - .3 * (1 - Math.pow(1 - e, 3)), .6 + .4 * e); }
          else if (k < 0) disc(x, y, a.from);
          else { const sx = Math.abs(Math.cos(Math.PI * k)); disc(x, y - Math.sin(Math.PI * k) * 6, k < .5 ? a.from : a.to, sx, 1 + Math.sin(Math.PI * k) * .08); }
        } else disc(x, y, b[i]);
      }
      if (last >= 0 && b[last]) { g.fillStyle = '#ff6b6b'; g.beginPath(); g.arc(M + (last & 7) * S + S / 2, M + (last >> 3) * S + S / 2, 4.5, 0, 7); g.fill(); }
      for (const m of legal) {
        const x = M + (m & 7) * S + S / 2, y = M + (m >> 3) * S + S / 2;
        if (m === hover) { disc(x, y, turn, 1, 1, .45); g.fillStyle = '#ffd36b'; g.font = '700 12px Segoe UI, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('+' + flips(b, m, turn).length, x, y + (turn === 1 ? 0 : 0)); }
        else { g.fillStyle = turn === 1 ? 'rgba(10,12,20,.45)' : 'rgba(255,255,255,.45)'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,181,71,.7)'; g.lineWidth = 1.5; g.stroke(); }
      }
      return anim;
    }
    let animating = false;
    ctx.loop(() => { if (dirty || animating) { dirty = false; animating = draw(performance.now()); } });
    reset();
  },
});
