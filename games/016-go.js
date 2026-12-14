GAMES.register({
  n: 16,
  id: 'go',
  name: 'Go 9×9',
  cat: 'stol',
  icon: 'gi:yin-yang',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="go-bg" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#232a52"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><linearGradient id="go-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d49e"/><stop offset=".6" stop-color="#dcae6c"/><stop offset="1" stop-color="#b98447"/></linearGradient><pattern id="go-g" x="10" y="-30" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 0V30M0 15H30" stroke="#5b3814" stroke-opacity=".7" stroke-width="1.2" fill="none"/></pattern><radialGradient id="go-b" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#737890"/><stop offset=".5" stop-color="#22242e"/><stop offset="1" stop-color="#050608"/></radialGradient><radialGradient id="go-l" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e8e9f0"/><stop offset="1" stop-color="#a3a5b5"/></radialGradient><radialGradient id="go-bw" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#a8703a"/><stop offset="1" stop-color="#4a2a10"/></radialGradient><radialGradient id="go-lt" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff3d0" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs><rect width="320" height="200" fill="url(#go-bg)"/><g transform="rotate(-9 160 100)"><rect x="18" y="-50" width="290" height="300" rx="6" fill="#4a2a10" transform="translate(6 8)"/><rect x="18" y="-50" width="290" height="300" rx="6" fill="url(#go-w)"/><rect x="40" y="-30" width="248" height="260" fill="url(#go-g)"/><circle cx="85" cy="45" r="3.2" fill="#5b3814"/><circle cx="205" cy="45" r="3.2" fill="#5b3814"/><circle cx="145" cy="105" r="3.2" fill="#5b3814"/><circle cx="85" cy="165" r="3.2" fill="#5b3814"/><circle cx="205" cy="165" r="3.2" fill="#5b3814"/><circle cx="118" cy="79" r="13" fill="#2a1400" opacity=".35"/><circle cx="115" cy="75" r="13" fill="url(#go-b)"/><circle cx="148" cy="79" r="13" fill="#2a1400" opacity=".35"/><circle cx="145" cy="75" r="13" fill="url(#go-l)"/><circle cx="148" cy="109" r="13" fill="#2a1400" opacity=".35"/><circle cx="145" cy="105" r="13" fill="url(#go-b)"/><circle cx="178" cy="109" r="13" fill="#2a1400" opacity=".35"/><circle cx="175" cy="105" r="13" fill="url(#go-l)"/><circle cx="118" cy="109" r="13" fill="#2a1400" opacity=".35"/><circle cx="115" cy="105" r="13" fill="url(#go-b)"/><circle cx="178" cy="79" r="13" fill="#2a1400" opacity=".35"/><circle cx="175" cy="75" r="13" fill="url(#go-l)"/><circle cx="148" cy="139" r="13" fill="#2a1400" opacity=".35"/><circle cx="145" cy="135" r="13" fill="url(#go-l)"/><circle cx="118" cy="139" r="13" fill="#2a1400" opacity=".35"/><circle cx="115" cy="135" r="13" fill="url(#go-b)"/><circle cx="208" cy="109" r="13" fill="#2a1400" opacity=".35"/><circle cx="205" cy="105" r="13" fill="url(#go-b)"/><circle cx="178" cy="139" r="13" fill="#2a1400" opacity=".35"/><circle cx="175" cy="135" r="13" fill="url(#go-b)"/><circle cx="88" cy="109" r="13" fill="#2a1400" opacity=".35"/><circle cx="85" cy="105" r="13" fill="url(#go-l)"/><circle cx="175" cy="135" r="5" fill="none" stroke="#fff" stroke-width="1.6"/></g><rect width="320" height="200" fill="url(#go-lt)"/><ellipse cx="292" cy="196" rx="60" ry="38" fill="#000" opacity=".45"/><ellipse cx="286" cy="188" rx="58" ry="36" fill="url(#go-bw)"/><ellipse cx="286" cy="182" rx="44" ry="24" fill="#2a1608"/><ellipse cx="262" cy="180" rx="9" ry="7" fill="url(#go-b)"/><ellipse cx="280" cy="172" rx="9" ry="7" fill="url(#go-b)"/><ellipse cx="298" cy="178" rx="9" ry="7" fill="url(#go-b)"/><ellipse cx="272" cy="192" rx="9" ry="7" fill="url(#go-b)"/><ellipse cx="292" cy="190" rx="9" ry="7" fill="url(#go-b)"/><ellipse cx="312" cy="186" rx="9" ry="7" fill="url(#go-b)"/><ellipse cx="254" cy="194" rx="9" ry="7" fill="url(#go-b)"/></svg>`,
  desc: 'Qadimiy strategiya: hudud egallang va toshlarni qamal qiling.',
  rules: 'Toshlar 9×9 taxtaning chiziqlar kesishmasiga navbat bilan qo\'yiladi. Qora birinchi yuradi.\nBir-biriga tutash bir rangli toshlar guruh hosil qiladi. Guruhning erkin nuqtalari — unga qo\'shni bo\'sh kesishmalar.\nRaqib guruhining oxirgi erkin nuqtasini yopsangiz, u taxtadan olinadi (qo\'lga olinadi).\nO\'z joniga qasd qilish mumkin emas: erkin nuqtasiz joyga faqat raqibni olsa qo\'yish mumkin.\nKo qoidasi: raqib bitta toshingizni olgan holatni darhol takrorlab, qaytarib olish mumkin emas.\nIkkala o\'yinchi ketma-ket «Pas» desa, o\'yin tugaydi. Hisob hudud bo\'yicha: taxtadagi toshlar + faqat o\'z toshlaringiz bilan o\'ralgan bo\'sh nuqtalar. Oqqa 6,5 komi qo\'shiladi.\nSoddalashtirish: o\'lik toshlar avtomatik olib tashlanmaydi — ularni o\'yin davomida qo\'lga oling.\nBoshqaruv: kesishmani bosing yoki teging; «Pas» — navbatni o\'tkazish, «↶ Ortga» — yurishni bekor qilish.\nRejim: kompyuterga qarshi (siz qora; kompyuter boshlang\'ich daraja) yoki ikki kishi bitta qurilmada.',
  start(root, ctx) {
    const N = 9, C = 46, P = 40, W = P * 2 + C * (N - 1), KOMI = 6.5, FR = 11;
    const LET = 'ABCDEFGHJ';
    let b, turn, ko, passes, over, vsAI = true, busy = false, last = -1, caps, hover = -1, hist = [], dirty = true, gid = 0;
    const born = new Map(), dying = [];
    const tally = { 1: 0, 2: 0 };
    const NB = [];
    for (let i = 0; i < N * N; i++) { const r = Math.floor(i / N), c = i % N, o = []; if (r > 0) o.push(i - N); if (r < N - 1) o.push(i + N); if (c > 0) o.push(i - 1); if (c < N - 1) o.push(i + 1); NB.push(o); }

    // ---------- UI ----------
    const wrap = U.el('div', { class: 'g-go', style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' });
    wrap.append(U.el('style', { text: `
      .g-go canvas{background:#5b3814!important;border:1px solid #3a2410!important;border-radius:16px!important;box-shadow:var(--sh-2)!important;cursor:pointer}
      .g-go .score.p1 small i{background:radial-gradient(circle at 35% 30%,#6b6f7c,#15171f 70%);box-shadow:0 0 0 1px #6c7399}
      .g-go .score.p2 small i{background:radial-gradient(circle at 35% 30%,#fff,#c9cad4 75%)}
    ` }));
    const mode = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; tally[1] = tally[2] = 0; reset(); });
    const passBtn = U.el('button', { class: 'btn sm primary', onclick: () => { if (!over && !busy && !(vsAI && turn === 2)) pass(); } }, [U.icon('lu:flag'), ' Pas']);
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Ortga']);
    const sb = U.scoreboard();
    wrap.append(U.el('div', { class: 'toolbar' }, [mode, passBtn, undoBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    root.append(wrap);
    const { canvas, ctx: g } = U.canvas(wrap, W, W);
    const hintTx = U.el('span');
    const hint = U.el('div', { class: 'hint-text', style: 'display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap' }, [U.icon('lu:scale', { color: 'var(--muted)' }), hintTx]);
    wrap.append(hint);

    const tex = (() => {
      const o = document.createElement('canvas'), k = 2; o.width = W * k; o.height = W * k;
      const x = o.getContext('2d'); x.scale(k, k);
      const fr = x.createLinearGradient(0, 0, W, W); fr.addColorStop(0, '#8a5a2b'); fr.addColorStop(1, '#5b3814');
      x.fillStyle = fr; x.fillRect(0, 0, W, W);
      x.save(); U.roundRect(x, FR, FR, W - FR * 2, W - FR * 2, 8); x.clip();
      const gr = x.createLinearGradient(0, 0, W, W); gr.addColorStop(0, '#edcb93'); gr.addColorStop(.55, '#e0b678'); gr.addColorStop(1, '#cf9f5c');
      x.fillStyle = gr; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 70; i++) {
        const y0 = Math.random() * W, f = 30 + Math.random() * 60;
        x.strokeStyle = `rgba(${110 + (Math.random() * 40 | 0)},66,22,${.035 + Math.random() * .07})`; x.lineWidth = .5 + Math.random() * 1.8;
        x.beginPath(); for (let X = 0; X <= W; X += 8) { const y = y0 + Math.sin(X / f + i) * 3 + Math.sin(X / 170 + i * .37) * 7; X ? x.lineTo(X, y) : x.moveTo(X, y); } x.stroke();
      }
      const vg = x.createRadialGradient(W / 2, W / 2, W * .3, W / 2, W / 2, W * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,30,5,.22)');
      x.fillStyle = vg; x.fillRect(0, 0, W, W);
      x.restore();
      x.strokeStyle = 'rgba(255,230,190,.35)'; x.lineWidth = 1; U.roundRect(x, FR + .5, FR + .5, W - FR * 2 - 1, W - FR * 2 - 1, 8); x.stroke();
      x.strokeStyle = 'rgba(60,35,10,.75)'; x.lineWidth = 1.2;
      for (let i = 0; i < N; i++) {
        const p = P + i * C + .5;
        x.beginPath(); x.moveTo(P, p); x.lineTo(P + (N - 1) * C, p); x.stroke();
        x.beginPath(); x.moveTo(p, P); x.lineTo(p, P + (N - 1) * C); x.stroke();
      }
      x.lineWidth = 2.2; x.strokeRect(P, P, (N - 1) * C, (N - 1) * C);
      x.fillStyle = 'rgba(60,35,10,.9)';
      for (const [a, c] of [[2, 2], [6, 2], [4, 4], [2, 6], [6, 6]]) { x.beginPath(); x.arc(P + a * C + .5, P + c * C + .5, 4, 0, 7); x.fill(); }
      x.fillStyle = '#6b4519'; x.font = '600 12px Segoe UI, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i < N; i++) {
        x.fillText(LET[i], P + i * C, FR + 13); x.fillText(LET[i], P + i * C, W - FR - 13);
        x.fillText(String(N - i), FR + 13, P + i * C); x.fillText(String(N - i), W - FR - 13, P + i * C);
      }
      return o;
    })();

    // ---------- logic ----------
    function group(s, i) {
      const col = s[i], stones = [i], libs = new Set(), seen = new Set([i]);
      for (let k = 0; k < stones.length; k++) for (const n of NB[stones[k]]) {
        if (!s[n]) libs.add(n); else if (s[n] === col && !seen.has(n)) { seen.add(n); stones.push(n); }
      }
      return { stones, libs };
    }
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
    function territory(s) {
      const own = new Array(N * N).fill(0), seen = new Set();
      for (let i = 0; i < N * N; i++) if (!s[i] && !seen.has(i)) {
        const reg = [i], border = new Set(); seen.add(i);
        for (let k = 0; k < reg.length; k++) for (const n of NB[reg[k]]) { if (!s[n] && !seen.has(n)) { seen.add(n); reg.push(n); } else if (s[n]) border.add(s[n]); }
        if (border.size === 1) { const c = border.has(1) ? 1 : 2; for (const x of reg) own[x] = c; }
      }
      return own;
    }
    function score(s) {
      let bl = 0, wh = 0; const own = territory(s);
      for (let i = 0; i < N * N; i++) { const v = s[i] || own[i]; if (v === 1) bl++; else if (v === 2) wh++; }
      return { bl, wh: wh + KOMI };
    }
    function aiMove() {
      const col = 2, opp = 1;
      let best = -Infinity, pick = -1;
      const stonesOnBoard = b.filter(Boolean).length;
      for (let i = 0; i < N * N; i++) {
        if (b[i]) continue;
        if (NB[i].every(n => b[n] === col) && NB[i].every(n => group(b, n).libs.size > 1)) continue;
        const r = tryPlay(b, i, col, ko); if (!r) continue;
        let v = Math.random() * 2;
        v += r.captured.length * 12;
        const mine = group(r.s, i);
        if (mine.libs.size === 1 && !r.captured.length) v -= 20 + mine.stones.length * 3;
        else if (mine.libs.size === 2) v -= 2;
        for (const n of NB[i]) if (b[n] === col) { const gr = group(b, n); if (gr.libs.size === 1 && mine.libs.size >= 2) v += 10 + gr.stones.length * 4; }
        const seenG = new Set();
        for (const n of NB[i]) if (r.s[n] === opp && !seenG.has(n)) { const gr = group(r.s, n); gr.stones.forEach(x => seenG.add(x)); if (gr.libs.size === 1) v += 5 + gr.stones.length * 3; else if (gr.libs.size === 2) v += 1.5; }
        const rr = Math.floor(i / N), cc = i % N;
        const edge = Math.min(rr, cc, N - 1 - rr, N - 1 - cc);
        if (stonesOnBoard < 10) v += edge === 2 ? 3 : edge === 0 ? -4 : edge === 1 ? -1 : 1.5;
        else if (edge === 0) v -= 1.5;
        if (NB[i].some(n => b[n])) v += 1;
        if (v > best) { best = v; pick = i; }
      }
      if (pick < 0 || best < -5) return -1;
      if (passes === 1) { const sc = score(b); if (sc.wh > sc.bl) return -1; }
      return pick;
    }
    const nm = c => vsAI ? (c === 1 ? 'Siz' : 'Kompyuter') : (c === 1 ? 'Qora' : 'Oq');
    const coord = i => LET[i % N] + (N - Math.floor(i / N));
    function reset() { gid++; b = Array(N * N).fill(0); turn = 1; ko = -1; passes = 0; over = false; busy = false; last = -1; caps = [0, 0, 0]; hist = []; born.clear(); dying.length = 0; dirty = true; upd(); }
    function upd(msg) {
      sb.set([
        { label: vsAI ? 'Siz (qora)' : 'Qora', value: caps[1], cls: 'p1', active: !over && turn === 1 },
        { label: 'G\'alabalar', value: `${tally[1]} : ${tally[2]}` },
        { label: vsAI ? 'Kompyuter (oq)' : 'Oq', value: caps[2], cls: 'p2', active: !over && turn === 2 },
      ]);
      undoBtn.disabled = !hist.length || busy;
      passBtn.disabled = over || busy || (vsAI && turn === 2);
      const sc = score(b);
      hintTx.textContent = `Raqamlar — qo'lga olingan toshlar · Taxminiy hisob: qora ${sc.bl} : ${String(sc.wh).replace('.', ',')} oq (komi ${String(KOMI).replace('.', ',')})`;
      if (over) return;
      const base = vsAI && turn === 2 ? 'Kompyuter o\'ylayapti…' : vsAI ? 'Sizning navbatingiz (qora)' : 'Navbat: ' + (turn === 1 ? 'Qora' : 'Oq');
      ctx.status(msg ? msg + ' · ' + base : base);
    }
    function finish() {
      over = true; dirty = true;
      const sc = score(b);
      const txt = `Qora ${sc.bl} : ${String(sc.wh).replace('.', ',')} Oq (${hist.length} yurish)`;
      const w = sc.bl > sc.wh ? 1 : 2; tally[w]++;
      if (vsAI) w === 1 ? ctx.win(`Siz yutdingiz! ${txt}`) : ctx.lose(`Kompyuter yutdi. ${txt}`);
      else ctx.win(`${w === 1 ? 'Qora' : 'Oq'} yutdi! ${txt}`);
      upd();
    }
    function snapshot() { hist.push({ b: b.slice(), turn, ko, passes, last, caps: caps.slice() }); }
    function pass() {
      snapshot();
      passes++; const who = nm(turn); last = -1; ko = -1;
      ctx.sound('tick');
      if (passes >= 2) return finish();
      turn = 3 - turn; dirty = true;
      if (vsAI && turn === 1) ctx.toast('Kompyuter pas dedi');
      upd(who + ' pas dedi'); maybeAI();
    }
    function play(i) {
      const r = tryPlay(b, i, turn, ko); if (!r) return false;
      snapshot();
      const now = performance.now();
      for (const x of r.captured) dying.push({ i: x, col: b[x], t0: now });
      b = r.s; ko = r.ko; caps[turn] += r.captured.length; passes = 0; last = i; born.set(i, now);
      ctx.sound(r.captured.length ? 'capture' : vsAI && turn === 2 ? 'move' : 'place');
      if (r.captured.length >= 3) ctx.toast(`${nm(turn)}: ${r.captured.length} ta tosh qo'lga olindi!`);
      turn = 3 - turn; dirty = true; upd(); maybeAI();
      return true;
    }
    function maybeAI() {
      if (over || !vsAI || turn !== 2) return;
      busy = true; upd();
      const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; const m = aiMove(); if (m < 0) pass(); else play(m); }, 450);
    }
    function undo() {
      if (busy || !hist.length) return;
      if (over) { const sc = score(b); const w = sc.bl > sc.wh ? 1 : 2; tally[w] = Math.max(0, tally[w] - 1); }
      let h = hist.pop();
      if (vsAI) while (h.turn !== 1 && hist.length) h = hist.pop();
      b = h.b; turn = h.turn; ko = h.ko; passes = h.passes; last = h.last; caps = h.caps; over = false; dying.length = 0; dirty = true;
      ctx.sound('click'); upd();
    }
    function cellAt(e) {
      const p = U.pos(canvas, e, W, W);
      const c = Math.round((p.x - P) / C), r = Math.round((p.y - P) / C);
      return r < 0 || c < 0 || r >= N || c >= N ? -1 : r * N + c;
    }
    ctx.on(canvas, 'pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === 2)) return;
      const i = cellAt(e); if (i < 0 || b[i]) return;
      if (!play(i)) { ctx.sound('error'); upd(i === ko ? 'Ko: bu yerga hozir qo\'yib bo\'lmaydi' : 'Bu yurish mumkin emas (o\'z joniga qasd)'); }
    });
    ctx.on(canvas, 'pointermove', e => { if (e.pointerType === 'mouse') { const h = cellAt(e); if (h !== hover) { hover = h; dirty = true; } } });
    ctx.on(canvas, 'pointerleave', () => { hover = -1; dirty = true; });

    // ---------- drawing ----------
    function stone(i, c, s = 1, alpha = 1) {
      const x = P + (i % N) * C, y = P + Math.floor(i / N) * C, r = C * 0.47 * s;
      g.save(); g.globalAlpha = alpha;
      g.fillStyle = 'rgba(40,20,0,.38)'; g.beginPath(); g.ellipse(x + 2, y + 3, r, r * .95, 0, 0, 7); g.fill();
      const gr = g.createRadialGradient(x - r * .38, y - r * .42, r * .08, x, y, r);
      if (c === 1) { gr.addColorStop(0, '#6e7282'); gr.addColorStop(.45, '#262833'); gr.addColorStop(1, '#07080c'); }
      else { gr.addColorStop(0, '#ffffff'); gr.addColorStop(.6, '#ecedf2'); gr.addColorStop(1, '#b4b6c3'); }
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = c === 1 ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.7)';
      g.beginPath(); g.ellipse(x - r * .33, y - r * .4, r * .32, r * .18, -.6, 0, 7); g.fill();
      g.restore();
    }
    function draw(now) {
      g.drawImage(tex, 0, 0, W, W);
      let anim = false;
      if (hover >= 0 && !b[hover] && !over && !busy && !(vsAI && turn === 2)) stone(hover, turn, 1, .4);
      for (let k = dying.length - 1; k >= 0; k--) {
        const d = dying[k], t = (now - d.t0) / 380;
        if (t >= 1) { dying.splice(k, 1); continue; }
        anim = true; stone(d.i, d.col, 1 + t * .3, 1 - t);
      }
      for (let i = 0; i < N * N; i++) if (b[i]) {
        const t0 = born.get(i); let s = 1;
        if (t0 != null) { const k = Math.min(1, (now - t0) / 220); if (k < 1) { anim = true; s = 1.3 - .3 * (1 - Math.pow(1 - k, 3)); } else born.delete(i); }
        stone(i, b[i], s);
      }
      if (last >= 0 && b[last]) { g.strokeStyle = b[last] === 1 ? '#fff' : '#111'; g.lineWidth = 2; g.beginPath(); g.arc(P + (last % N) * C, P + Math.floor(last / N) * C, C * .2, 0, 7); g.stroke(); }
      if (ko >= 0 && !over) { g.strokeStyle = 'rgba(200,40,40,.8)'; g.lineWidth = 2; const x = P + (ko % N) * C, y = P + Math.floor(ko / N) * C; g.strokeRect(x - 7, y - 7, 14, 14); }
      if (over) {
        const own = territory(b);
        for (let i = 0; i < N * N; i++) if (own[i]) {
          const x = P + (i % N) * C, y = P + Math.floor(i / N) * C;
          g.fillStyle = own[i] === 1 ? 'rgba(12,13,18,.85)' : 'rgba(255,255,255,.92)';
          g.strokeStyle = own[i] === 1 ? 'rgba(255,255,255,.3)' : 'rgba(0,0,0,.35)'; g.lineWidth = 1;
          U.roundRect(g, x - 7, y - 7, 14, 14, 3); g.fill(); g.stroke();
        }
      }
      return anim;
    }
    let animating = false;
    ctx.loop(() => { if (dirty || animating) { dirty = false; animating = draw(performance.now()); } });
    reset();
  },
});
