GAMES.register({
  n: 16,
  id: 'go',
  name: 'Go 9×9',
  cat: 'stol',
  icon: '⚫',
  players: '1–2 kishi',
  desc: 'Qadimiy strategiya: hudud egallang va toshlarni qamal qiling.',
  rules: '9×9 taxtaning kesishmalariga navbat bilan tosh qo\'yiladi. Qora birinchi yuradi.\nToshlar guruhining barcha erkin nuqtalari (qo\'shni bo\'sh kesishmalar) yopilsa, guruh taxtadan olinadi.\nO\'z joniga qasd (erkinliksiz joyga qo\'yish, agar u raqibni olmasa) mumkin emas.\nKo qoidasi: raqib bitta toshingizni olgan joyda darhol qaytarib olish mumkin emas.\nIkkala o\'yinchi ketma-ket "Pas" desa, o\'yin tugaydi. Hisob — hudud bo\'yicha: taxtadagi toshlar + faqat o\'z toshlaringiz bilan o\'ralgan bo\'sh nuqtalar. Oqqa 6.5 komi qo\'shiladi.\nSoddalashtirish: o\'lik toshlar avtomatik olib tashlanmaydi — o\'yin oxirigacha ularni qo\'lga oling.\nBoshqaruv: kesishmani bosing. Rejim: kompyuterga qarshi (siz qora, kompyuter kuchsiz) yoki ikki kishi.',
  start(root, ctx) {
    const N = 9, C = 48, P = 33, W = P * 2 + C * (N - 1), KOMI = 6.5;
    let b, turn, ko, passes, over, vsAI = true, busy = false, last = -1, caps, hover = -1, msg = '';
    const NB = [];
    for (let i = 0; i < N * N; i++) { const r = Math.floor(i / N), c = i % N, o = []; if (r > 0) o.push(i - N); if (r < N - 1) o.push(i + N); if (c > 0) o.push(i - 1); if (c < N - 1) o.push(i + 1); NB.push(o); }

    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const passBtn = U.el('button', { class: 'btn primary', onclick: () => { if (!over && !busy && !(vsAI && turn === 2)) pass(); } }, 'Pas');
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin'), passBtn]));
    const { canvas, ctx: g } = U.canvas(root, W, W);

    function group(s, i) {
      const col = s[i], stones = [i], libs = new Set(), seen = new Set([i]);
      for (let k = 0; k < stones.length; k++) for (const n of NB[stones[k]]) {
        if (!s[n]) libs.add(n); else if (s[n] === col && !seen.has(n)) { seen.add(n); stones.push(n); }
      }
      return { stones, libs };
    }
    // returns {s, captured:[...], ko} or null if illegal
    function tryPlay(s, i, col, koPt) {
      if (s[i] || i === koPt) return null;
      const n = s.slice(); n[i] = col;
      const captured = [];
      for (const k of NB[i]) if (n[k] === 3 - col) { const gr = group(n, k); if (!gr.libs.size) for (const x of gr.stones) { n[x] = 0; captured.push(x); } }
      const mine = group(n, i);
      if (!mine.libs.size) return null;
      const newKo = captured.length === 1 && mine.stones.length === 1 && mine.libs.size === 1 ? captured[0] : -1;
      return { s: n, captured, ko: newKo };
    }
    function score(s) {
      let bl = 0, wh = 0; const seen = new Set();
      for (let i = 0; i < N * N; i++) {
        if (s[i] === 1) bl++; else if (s[i] === 2) wh++;
        else if (!seen.has(i)) {
          const reg = [i], border = new Set(); seen.add(i);
          for (let k = 0; k < reg.length; k++) for (const n of NB[reg[k]]) { if (!s[n] && !seen.has(n)) { seen.add(n); reg.push(n); } else if (s[n]) border.add(s[n]); }
          if (border.size === 1) { if (border.has(1)) bl += reg.length; else wh += reg.length; }
        }
      }
      return { bl, wh: wh + KOMI };
    }
    function aiMove() {
      const col = 2, opp = 1;
      let best = -Infinity, pick = -1;
      const stonesOnBoard = b.filter(Boolean).length;
      for (let i = 0; i < N * N; i++) {
        if (b[i]) continue;
        // skip filling own eyes
        if (NB[i].every(n => b[n] === col) && NB[i].every(n => group(b, n).libs.size > 1)) continue;
        const r = tryPlay(b, i, col, ko); if (!r) continue;
        let v = Math.random() * 2;
        v += r.captured.length * 12;
        const mine = group(r.s, i);
        if (mine.libs.size === 1 && !r.captured.length) v -= 20 + mine.stones.length * 3;
        else if (mine.libs.size === 2) v -= 2;
        // save own groups in atari
        for (const n of NB[i]) if (b[n] === col) { const gr = group(b, n); if (gr.libs.size === 1 && mine.libs.size >= 2) v += 10 + gr.stones.length * 4; }
        // attack
        const seenG = new Set();
        for (const n of NB[i]) if (r.s[n] === opp && !seenG.has(n)) { const gr = group(r.s, n); gr.stones.forEach(x => seenG.add(x)); if (gr.libs.size === 1) v += 5 + gr.stones.length * 3; else if (gr.libs.size === 2) v += 1.5; }
        const rr = Math.floor(i / N), cc = i % N;
        const edge = Math.min(rr, cc, N - 1 - rr, N - 1 - cc);
        if (stonesOnBoard < 10) v += edge === 2 ? 3 : edge === 0 ? -4 : edge === 1 ? -1 : 1.5;
        else if (edge === 0) v -= 1.5;
        if (NB[i].some(n => b[n])) v += 1;
        if (v > best) { best = v; pick = i; }
      }
      // pass when nothing useful or when the opponent passed and we are ahead
      if (pick < 0 || best < -5) return -1;
      if (passes === 1) { const sc = score(b); if (sc.wh > sc.bl) return -1; }
      return pick;
    }
    function reset() { b = Array(N * N).fill(0); turn = 1; ko = -1; passes = 0; over = false; busy = false; last = -1; caps = [0, 0, 0]; msg = ''; draw(); upd(); }
    const nm = c => vsAI ? (c === 1 ? 'Siz' : 'Kompyuter') : (c === 1 ? 'Qora' : 'Oq');
    function upd() {
      if (over) return;
      const cap = ` · Olingan: ⚫${caps[1]} ⚪${caps[2]}`;
      if (vsAI && turn === 2) ctx.status('Kompyuter o\'ylayapti…' + cap);
      else ctx.status((msg ? msg + ' · ' : '') + (vsAI ? 'Sizning navbatingiz (qora)' : 'Navbat: ' + nm(turn)) + cap);
    }
    function finish() {
      over = true; draw();
      const sc = score(b);
      const txt = `Qora ${sc.bl} : ${sc.wh} Oq (komi ${KOMI})`;
      const blackWins = sc.bl > sc.wh;
      ctx.status((vsAI ? (blackWins ? 'Siz yutdingiz! 🎉 ' : 'Yutqazdingiz. ') : (blackWins ? 'Qora yutdi! 🎉 ' : 'Oq yutdi! 🎉 ')) + txt);
    }
    function pass() {
      passes++; msg = nm(turn) + ' pas dedi'; last = -1; ko = -1;
      if (passes >= 2) return finish();
      turn = 3 - turn; draw(); upd(); maybeAI();
    }
    function play(i) {
      const r = tryPlay(b, i, turn, ko); if (!r) return false;
      b = r.s; ko = r.ko; caps[turn] += r.captured.length; passes = 0; last = i; msg = '';
      turn = 3 - turn; draw(); upd(); maybeAI();
      return true;
    }
    function maybeAI() {
      if (over || !vsAI || turn !== 2) return;
      busy = true;
      ctx.after(() => { busy = false; const m = aiMove(); if (m < 0) pass(); else play(m); }, 400);
    }
    function cellAt(e) {
      const p = U.pos(canvas, e, W, W);
      const c = Math.round((p.x - P) / C), r = Math.round((p.y - P) / C);
      return r < 0 || c < 0 || r >= N || c >= N ? -1 : r * N + c;
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === 2)) return;
      const i = cellAt(e); if (i < 0) return;
      if (!play(i) && !b[i]) { msg = i === ko ? 'Ko: bu yerga hozir qo\'yib bo\'lmaydi' : 'Bu yurish mumkin emas (o\'z joniga qasd)'; upd(); }
    });
    canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const h = cellAt(e); if (h !== hover) { hover = h; draw(); } } });
    canvas.addEventListener('pointerleave', () => { hover = -1; draw(); });
    function draw() {
      g.fillStyle = '#dcb36c'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#4a3418'; g.lineWidth = 1.2;
      for (let k = 0; k < N; k++) {
        g.beginPath(); g.moveTo(P, P + k * C); g.lineTo(P + (N - 1) * C, P + k * C); g.stroke();
        g.beginPath(); g.moveTo(P + k * C, P); g.lineTo(P + k * C, P + (N - 1) * C); g.stroke();
      }
      g.fillStyle = '#4a3418';
      for (const [x, y] of [[2, 2], [6, 2], [4, 4], [2, 6], [6, 6]]) { g.beginPath(); g.arc(P + x * C, P + y * C, 4, 0, 7); g.fill(); }
      if (hover >= 0 && !b[hover] && !over && !(vsAI && turn === 2)) { g.globalAlpha = 0.4; stone(hover, turn); g.globalAlpha = 1; }
      for (let i = 0; i < N * N; i++) if (b[i]) stone(i, b[i]);
      if (last >= 0) { g.strokeStyle = b[last] === 1 ? '#fff' : '#000'; g.lineWidth = 2; g.beginPath(); g.arc(P + (last % N) * C, P + Math.floor(last / N) * C, 8, 0, 7); g.stroke(); }
      if (over) { // territory markers
        const seen = new Set();
        for (let i = 0; i < N * N; i++) if (!b[i] && !seen.has(i)) {
          const reg = [i], border = new Set(); seen.add(i);
          for (let k = 0; k < reg.length; k++) for (const n of NB[reg[k]]) { if (!b[n] && !seen.has(n)) { seen.add(n); reg.push(n); } else if (b[n]) border.add(b[n]); }
          if (border.size === 1) { const col = border.has(1) ? '#111' : '#fff'; g.fillStyle = col; for (const x of reg) g.fillRect(P + (x % N) * C - 6, P + Math.floor(x / N) * C - 6, 12, 12); }
        }
      }
    }
    function stone(i, c) {
      const x = P + (i % N) * C, y = P + Math.floor(i / N) * C, r = C * 0.46;
      const gr = g.createRadialGradient(x - r / 3, y - r / 3, 2, x, y, r);
      if (c === 1) { gr.addColorStop(0, '#666'); gr.addColorStop(1, '#0d0d0d'); } else { gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#bdbdbd'); }
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    reset();
  },
});
