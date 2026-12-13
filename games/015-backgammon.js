GAMES.register({
  n: 15,
  id: 'backgammon',
  name: 'Nardi',
  cat: 'stol',
  icon: '🎲',
  players: '1–2 kishi',
  desc: 'Qisqa nardi (backgammon): toshlarni uyga olib kelib, taxtadan chiqaring.',
  rules: 'Har bir o\'yinchida 15 ta tosh. Siz — oq toshlar: 24-punktdan 1-punktga qarab (soat miliga teskari) yurasiz, uyingiz — pastki o\'ng chorak (1–6).\nZar tashlanadi, har bir zar soni alohida yurish. Juft tushsa (masalan 4-4), to\'rt marta yuriladi.\nRaqibning 2 va undan ortiq toshi turgan punktga tushib bo\'lmaydi. Raqibning yolg\'iz toshi turgan punktga tushsangiz, uni urasiz — u o\'rtadagi "bar"ga chiqadi.\nBarda toshingiz bo\'lsa, avval uni raqib uyiga kiritishingiz shart.\nBarcha toshlaringiz uyda bo\'lsa, ularni taxtadan chiqarasiz (o\'ngdagi lotokka). 15 ta toshni birinchi chiqargan yutadi.\nImkon qadar ikkala zarni ham ishlatish shart; faqat bittasini ishlatish mumkin bo\'lsa — kattasini.\nSoddalashtirish: dubl kubigi yo\'q, "mars" hisoblanmaydi, birinchi bo\'lib doim oq yuradi.\nBoshqaruv: "Zar tashlash", so\'ng toshni (yoki barni) bosing va yashil belgili joyni tanlang.',
  start(root, ctx) {
    const W = 600, H = 440, PW = 40, R = 18, MIDY = 220;
    let pts, bar, off, turn, dice, phase, over, busy, sel = null, mode = 'ai', msg = '', lastTo = [];
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const rollBtn = U.el('button', { class: 'btn primary', onclick: () => humanRoll() }, 'Zar tashlash');
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin'), rollBtn]));
    const { canvas, ctx: g } = U.canvas(root, W, H);
    const vsAI = () => mode === 'ai';
    const isAI = s => vsAI() && s === 1;

    // side 0: positive counts, moves 24 -> 1, bar code 25, off code 0
    // side 1: negative counts, moves 1 -> 24, bar code 0, off code 25
    const mine = (st, s, p) => s === 0 ? st.pts[p] > 0 : st.pts[p] < 0;
    const cnt = (st, p) => Math.abs(st.pts[p]);
    const openFor = (st, s, p) => s === 0 ? st.pts[p] >= -1 : st.pts[p] <= 1;
    function allHome(st, s) {
      if (st.bar[s]) return false;
      for (let p = 1; p <= 24; p++) if (mine(st, s, p) && (s === 0 ? p > 6 : p < 19)) return false;
      return true;
    }
    function singles(st, s, d) {
      const out = [];
      if (st.bar[s]) {
        const t = s === 0 ? 25 - d : d;
        if (openFor(st, s, t)) out.push({ from: s === 0 ? 25 : 0, to: t, d });
        return out;
      }
      const home = allHome(st, s);
      for (let p = 1; p <= 24; p++) {
        if (!mine(st, s, p)) continue;
        const t = s === 0 ? p - d : p + d;
        if (t >= 1 && t <= 24) { if (openFor(st, s, t)) out.push({ from: p, to: t, d }); continue; }
        if (!home) continue;
        const exact = s === 0 ? t === 0 : t === 25;
        let farthest = true;
        if (!exact) for (let q = 1; q <= 24; q++) if (mine(st, s, q) && (s === 0 ? q > p : q < p)) { farthest = false; break; }
        if (exact || farthest) out.push({ from: p, to: s === 0 ? 0 : 25, d });
      }
      return out;
    }
    function apply(st, s, m) {
      const n = { pts: st.pts.slice(), bar: st.bar.slice(), off: st.off.slice() };
      const sg = s === 0 ? 1 : -1;
      if ((s === 0 && m.from === 25) || (s === 1 && m.from === 0)) n.bar[s]--; else n.pts[m.from] -= sg;
      if ((s === 0 && m.to === 0) || (s === 1 && m.to === 25)) n.off[s]++;
      else {
        if (n.pts[m.to] === -sg) { n.pts[m.to] = 0; n.bar[1 - s]++; m.hit = true; }
        n.pts[m.to] += sg;
      }
      return n;
    }
    function sequences(st, s, ds) {
      const out = [];
      const rec = (cur, rem, seq) => {
        let any = false;
        const tried = new Set();
        rem.forEach((d, i) => {
          if (tried.has(d)) return; tried.add(d);
          for (const m of singles(cur, s, d)) {
            any = true;
            const mm = Object.assign({}, m);
            const n = apply(cur, s, mm);
            rec(n, rem.slice(0, i).concat(rem.slice(i + 1)), seq.concat(mm));
          }
        });
        if (!any) out.push({ seq, st: cur });
      };
      rec(st, ds, []);
      const max = Math.max(...out.map(o => o.seq.length));
      let res = out.filter(o => o.seq.length === max);
      if (max === 1 && ds.length === 2 && ds[0] !== ds[1]) {
        const big = Math.max(...ds), withBig = res.filter(o => o.seq[0].d === big);
        if (withBig.length) res = withBig;
      }
      return max === 0 ? [] : res;
    }
    function pip(st, s) {
      let t = st.bar[s] * 25;
      for (let p = 1; p <= 24; p++) if (mine(st, s, p)) t += cnt(st, p) * (s === 0 ? p : 25 - p);
      return t;
    }
    function evalFor(st, s) {
      const o = 1 - s;
      let v = (pip(st, o) - pip(st, s)) * 1.0 + st.off[s] * 8 + st.bar[o] * 12;
      for (let p = 1; p <= 24; p++) {
        if (!mine(st, s, p)) continue;
        const c = cnt(st, p), homeP = s === 0 ? p <= 6 : p >= 19;
        if (c >= 2) v += homeP ? 7 : 4;
        if (c === 1) {
          // threat: opponent checkers that can reach p (or on bar)
          let threat = 0;
          for (let q = 1; q <= 24; q++) if (mine(st, o, q)) { const dist = o === 0 ? q - p : p - q; if (dist > 0 && dist <= 12) threat += dist <= 6 ? 2 : 1; }
          if (st.bar[o]) threat += 2;
          const adv = s === 0 ? 25 - p : p;
          if (threat) v -= 3 + adv * 0.35 + threat;
        }
      }
      return v;
    }
    function reset() {
      pts = Array(25).fill(0);
      pts[24] = 2; pts[13] = 5; pts[8] = 3; pts[6] = 5;
      pts[1] = -2; pts[12] = -5; pts[17] = -3; pts[19] = -5;
      bar = [0, 0]; off = [0, 0]; turn = 0; dice = []; phase = 'roll'; over = false; busy = false; sel = null; msg = ''; lastTo = [];
      draw(); upd();
    }
    const S = () => ({ pts, bar, off });
    const nm = s => vsAI() ? (s === 0 ? 'Siz' : 'Kompyuter') : (s === 0 ? 'Oq' : 'Qora');
    function upd() {
      rollBtn.disabled = over || busy || phase !== 'roll' || isAI(turn); rollBtn.style.opacity = rollBtn.disabled ? '.5' : '1';
      if (over) return;
      const t = phase === 'roll' ? 'zar tashlang' : 'yuring (' + dice.join(', ') + ')';
      if (isAI(turn)) ctx.status((msg ? msg + ' · ' : '') + 'Kompyuter o\'ynayapti…');
      else ctx.status((msg ? msg + ' · ' : '') + (vsAI() ? 'Sizning navbatingiz — ' : 'Navbat: ' + nm(turn) + ' — ') + t);
    }
    function rollDice() {
      const a = U.randInt(1, 6), b = U.randInt(1, 6);
      dice = a === b ? [a, a, a, a] : [a, b];
      phase = 'move'; sel = null; lastTo = [];
    }
    function humanRoll() {
      if (over || busy || phase !== 'roll' || isAI(turn)) return;
      rollDice(); msg = '';
      if (!sequences(S(), turn, dice).length) { msg = nm(turn) + ': ' + dice.join('-') + ' — yurish imkoni yo\'q'; busy = true; draw(); upd(); ctx.after(() => { busy = false; endTurn(); }, 1300); return; }
      draw(); upd();
    }
    let lfKey = '', lfVal = [];
    function legalFirst() {
      const k = pts.join(',') + '|' + bar + '|' + off + '|' + dice + '|' + turn;
      if (k !== lfKey) { lfKey = k; lfVal = sequences(S(), turn, dice).map(o => o.seq[0]); }
      return lfVal;
    }
    function makeMove(m) {
      const n = apply(S(), turn, m); pts = n.pts; bar = n.bar; off = n.off;
      dice.splice(dice.indexOf(m.d), 1); lastTo.push(m.to); sel = null;
      if (off[turn] === 15) {
        over = true; draw(); upd();
        ctx.status(vsAI() ? (turn === 0 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — kompyuter hamma toshlarini chiqardi') : nm(turn) + ' yutdi! 🎉');
        return true;
      }
      return false;
    }
    function endTurn() {
      turn = 1 - turn; phase = 'roll'; dice = []; sel = null; draw(); upd();
      if (isAI(turn)) aiTurn();
    }
    function aiTurn() {
      busy = true; upd();
      ctx.after(() => {
        rollDice(); msg = 'Kompyuter: ' + dice.join('-'); draw(); upd();
        const seqs = sequences(S(), 1, dice);
        if (!seqs.length) { msg += ' — yurish yo\'q'; upd(); ctx.after(() => { busy = false; endTurn(); }, 1200); return; }
        let best = -Infinity, pick = seqs[0];
        const seen = new Set();
        for (const o of seqs) {
          const key = o.st.pts.join(',') + '|' + o.st.bar + '|' + o.st.off;
          if (seen.has(key)) continue; seen.add(key);
          const v = evalFor(o.st, 1) + Math.random() * 0.5;
          if (v > best) { best = v; pick = o; }
        }
        let k = 0;
        const step = () => {
          const m = Object.assign({}, pick.seq[k]); k++;
          if (makeMove(m)) { busy = false; return; }
          draw();
          if (k < pick.seq.length) ctx.after(step, 550); else ctx.after(() => { busy = false; endTurn(); }, 700);
        };
        ctx.after(step, 700);
      }, 600);
    }
    // geometry
    const colOf = p => p <= 12 ? 12 - p : p - 13;
    const colX = c => c < 6 ? 10 + c * PW : 290 + (c - 6) * PW;
    const isTop = p => p >= 13;
    function hitTest(e) {
      const { x, y } = U.pos(canvas, e, W, H);
      if (x >= 250 && x < 290) return { bar: true };
      if (x >= 535) return { off: true };
      let col = -1;
      if (x >= 10 && x < 250) col = Math.floor((x - 10) / PW); else if (x >= 290 && x < 530) col = 6 + Math.floor((x - 290) / PW);
      if (col < 0) return null;
      const p = y < MIDY ? 13 + col : 12 - col;
      return { p };
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || isAI(turn)) return;
      if (phase === 'roll') { humanRoll(); return; }
      const h = hitTest(e); if (!h) return;
      const firsts = legalFirst();
      const barCode = turn === 0 ? 25 : 0, offCode = turn === 0 ? 0 : 25;
      const src = h.bar ? barCode : h.p;
      if (sel !== null) {
        const dst = h.off ? offCode : h.p;
        const cands = firsts.filter(m => m.from === sel && m.to === dst).sort((a, z) => a.d - z.d);
        if (dst !== undefined && cands.length) {
          if (makeMove(cands[0])) return;
          if (!dice.length || !sequences(S(), turn, dice).length) { busy = true; draw(); upd(); ctx.after(() => { busy = false; endTurn(); }, 500); return; }
          draw(); upd(); return;
        }
      }
      if (src !== undefined && firsts.some(m => m.from === src)) sel = sel === src ? null : src; else sel = null;
      draw();
    });

    function checker(x, y, s, hl) {
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.arc(x + 1.5, y + 2, R, 0, 7); g.fill();
      g.fillStyle = s === 0 ? '#f2efe6' : '#2b2b2b'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
      g.strokeStyle = s === 0 ? '#b5ab95' : '#c0392b'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, R - 4, 0, 7); g.stroke();
      if (hl) { g.strokeStyle = '#ffb547'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, R + 1, 0, 7); g.stroke(); }
    }
    function dieFace(x, y, v, used) {
      g.globalAlpha = used ? 0.3 : 1;
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect ? g.roundRect(x, y, 34, 34, 6) : g.rect(x, y, 34, 34); g.fill();
      g.fillStyle = '#111';
      const P = { 1: [[17, 17]], 2: [[9, 9], [25, 25]], 3: [[9, 9], [17, 17], [25, 25]], 4: [[9, 9], [25, 9], [9, 25], [25, 25]], 5: [[9, 9], [25, 9], [17, 17], [9, 25], [25, 25]], 6: [[9, 8], [25, 8], [9, 17], [25, 17], [9, 26], [25, 26]] }[v];
      for (const [a, b] of P) { g.beginPath(); g.arc(x + a, y + b, 3.2, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    }
    function draw() {
      g.fillStyle = '#4a2f1a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#2d6b4f'; g.fillRect(10, 10, 240, 420); g.fillRect(290, 10, 240, 420);
      g.fillStyle = '#3a2413'; g.fillRect(250, 10, 40, 420); g.fillRect(535, 10, 55, 420);
      const firsts = phase === 'move' && !isAI(turn) && !over ? legalFirst() : [];
      const dests = sel !== null ? firsts.filter(m => m.from === sel).map(m => m.to) : [];
      const offCode = turn === 0 ? 0 : 25;
      for (let p = 1; p <= 24; p++) {
        const c = colOf(p), x = colX(c), top = isTop(p);
        g.fillStyle = (c % 2 === 0) !== top ? '#e8d3a8' : '#b0412e';
        g.beginPath();
        if (top) { g.moveTo(x + 1, 10); g.lineTo(x + PW - 1, 10); g.lineTo(x + PW / 2, 190); }
        else { g.moveTo(x + 1, 430); g.lineTo(x + PW - 1, 430); g.lineTo(x + PW / 2, 250); }
        g.fill();
        if (dests.includes(p)) { g.fillStyle = 'rgba(90,209,166,.55)'; g.fill(); }
        g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '10px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(p, x + PW / 2, top ? 4 + 1 : 436);
        const n = cnt(S(), p); if (!n) continue;
        const s = pts[p] > 0 ? 0 : 1;
        const canSrc = sel === null && firsts.some(m => m.from === p);
        for (let i = 0; i < Math.min(n, 5); i++) {
          const y = top ? 10 + R + i * 2 * R : 430 - R - i * 2 * R;
          checker(x + PW / 2, y, s, (sel === p && i === Math.min(n, 5) - 1) || (canSrc && i === Math.min(n, 5) - 1));
        }
        if (n > 5) { g.fillStyle = s === 0 ? '#111' : '#fff'; g.font = 'bold 15px system-ui'; g.fillText(n, x + PW / 2, top ? 10 + R + 8 * R : 430 - R - 8 * R); }
        if (lastTo.includes(p)) { g.fillStyle = '#ffb547'; g.beginPath(); g.arc(x + PW / 2, top ? 196 : 244, 3, 0, 7); g.fill(); }
      }
      // bar
      for (let s = 0; s < 2; s++) for (let i = 0; i < bar[s]; i++) {
        const y = s === 0 ? 270 + i * 14 : 170 - i * 14;
        const barCode = s === 0 ? 25 : 0;
        checker(270, y, s, s === turn && (sel === barCode || (sel === null && firsts.some(m => m.from === barCode))) && i === bar[s] - 1);
      }
      // off trays
      for (let s = 0; s < 2; s++) for (let i = 0; i < off[s]; i++) {
        g.fillStyle = s === 0 ? '#f2efe6' : '#2b2b2b'; g.strokeStyle = s === 0 ? '#b5ab95' : '#c0392b'; g.lineWidth = 1;
        const y = s === 0 ? 424 - i * 11 : 16 + i * 11;
        g.fillRect(542, y - 4, 42, 9); g.strokeRect(542, y - 4, 42, 9);
      }
      if (dests.includes(offCode)) { g.strokeStyle = '#5ad1a6'; g.lineWidth = 4; g.strokeRect(537, turn === 0 ? 250 : 12, 51, 178); }
      g.fillStyle = '#c9a57a'; g.font = '11px system-ui'; g.textAlign = 'center'; g.fillText(off[0] + '/15', 562, 240); g.fillText(off[1] + '/15', 562, 200);
      // dice
      if (phase === 'move' || isAI(turn)) {
        const dx = turn === 0 ? 350 : 90;
        dice.forEach((v, i) => dieFace(dx + i * 40, MIDY - 17, v, false));
      }
    }
    reset();
  },
});
