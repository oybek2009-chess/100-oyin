GAMES.register({
  n: 4,
  id: 'checkers',
  name: 'Shashka',
  cat: 'stol',
  icon: '⛀',
  players: '1–2 kishi',
  desc: 'Rus shashkasi: majburiy urish, ketma-ket urish va damka.',
  rules: '8×8 taxtaning qora kataklarida o\'ynaladi. Oqlar birinchi yuradi.\nOddiy tosh oldinga diagonal bo\'yicha bir katak yuradi. Urish majburiy: raqib toshidan sakrab o\'tib, orqasidagi bo\'sh katakka tushasiz. Oddiy tosh orqaga ham ura oladi.\nUrishdan keyin yana urish imkoni bo\'lsa — davom etish shart (ketma-ket urish). Urilgan toshlar yurish oxirida olinadi, bitta toshni ikki marta urib bo\'lmaydi.\nOxirgi qatorga yetgan tosh damka (👑) bo\'ladi. Damka diagonal bo\'yicha istalgancha uzoq yuradi va uzoqdan uradi. Agar urish paytida oxirgi qatorga yetsangiz, damka sifatida urishni davom ettirasiz.\nRaqibni barcha toshidan yoki yurish imkonidan mahrum qilgan yutadi. Ketma-ket 30 ta faqat damka yurishi (urishsiz) bo\'lsa — durang.\nBoshqaruv: toshni bosing, keyin yashil nuqtali katakni bosing. Ketma-ket urishda har bir qo\'nish katagini navbat bilan bosing.',
  start(root, ctx) {
    const S = 60, W = S * 8;
    const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    let bd, side, over, vsAI = true, sel = null, path = [], legal = [], quiet = 0, lastMove = null, busy = false;
    const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    const own = (v, s) => v * s > 0;

    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);

    // capture options from pos: [{cap, lands:[]}]
    function capOptions(b, pos, king, s, caps) {
      const r = pos >> 3, c = pos & 7, out = [];
      for (const [dr, dc] of DIAG) {
        if (!king) {
          const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
          if (!inb(r2, c2)) continue;
          const i1 = r1 * 8 + c1, i2 = r2 * 8 + c2;
          if (own(b[i1], -s) && !caps.includes(i1) && b[i2] === 0) out.push({ cap: i1, lands: [i2] });
        } else {
          let k = 1;
          while (inb(r + dr * k, c + dc * k) && b[(r + dr * k) * 8 + c + dc * k] === 0) k++;
          if (!inb(r + dr * k, c + dc * k)) continue;
          const i1 = (r + dr * k) * 8 + c + dc * k;
          if (!own(b[i1], -s) || caps.includes(i1)) continue;
          const lands = []; k++;
          while (inb(r + dr * k, c + dc * k) && b[(r + dr * k) * 8 + c + dc * k] === 0) { lands.push((r + dr * k) * 8 + c + dc * k); k++; }
          if (lands.length) out.push({ cap: i1, lands });
        }
      }
      return out;
    }
    const promoRow = s => s === 1 ? 0 : 7;
    function seqs(b, pos, king, s, caps, pth, out) {
      const opts = capOptions(b, pos, king, s, caps);
      if (!opts.length) { if (caps.length) out.push({ path: pth, caps }); return; }
      for (const { cap, lands } of opts) {
        const nc = caps.concat(cap);
        const kOf = l => king || (l >> 3) === promoRow(s);
        const cont = lands.filter(l => capOptions(b, l, kOf(l), s, nc).length);
        for (const l of (cont.length ? cont : lands)) seqs(b, l, kOf(l), s, nc, pth.concat(l), out);
      }
    }
    function genMoves(b, s) {
      const caps = [];
      for (let i = 0; i < 64; i++) if (own(b[i], s)) {
        const v = b[i]; b[i] = 0;
        seqs(b, i, Math.abs(v) === 2, s, [], [i], caps);
        b[i] = v;
      }
      if (caps.length) return caps;
      const mv = [];
      for (let i = 0; i < 64; i++) if (own(b[i], s)) {
        const r = i >> 3, c = i & 7, king = Math.abs(b[i]) === 2;
        for (const [dr, dc] of DIAG) {
          if (!king) {
            if (dr !== -s) continue;
            if (inb(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === 0) mv.push({ path: [i, (r + dr) * 8 + c + dc], caps: [] });
          } else {
            let k = 1;
            while (inb(r + dr * k, c + dc * k) && b[(r + dr * k) * 8 + c + dc * k] === 0) { mv.push({ path: [i, (r + dr * k) * 8 + c + dc * k], caps: [] }); k++; }
          }
        }
      }
      return mv;
    }
    function apply(b, m) {
      const nb = b.slice(); const from = m.path[0], to = m.path[m.path.length - 1];
      let v = nb[from]; const s = Math.sign(v);
      nb[from] = 0;
      for (const c of m.caps) nb[c] = 0;
      if (Math.abs(v) === 1 && m.path.some((p, k) => k > 0 && (p >> 3) === promoRow(s))) v = 2 * s;
      nb[to] = v;
      return nb;
    }
    function evalB(b) {
      let sc = 0;
      for (let i = 0; i < 64; i++) {
        const v = b[i]; if (!v) continue;
        const r = i >> 3, c = i & 7;
        let val = Math.abs(v) === 2 ? 320 : 100 + (v > 0 ? (7 - r) : r) * 4;
        if (c === 0 || c === 7) val += 3;
        if (Math.abs(v) === 1 && ((v > 0 && r === 7) || (v < 0 && r === 0))) val += 6; // back rank guard
        sc += v > 0 ? val : -val;
      }
      return sc; // from white's view
    }
    function search(b, s, d, a, be) {
      const ms = genMoves(b, s);
      if (!ms.length) return -100000 - d;
      if (d === 0) return s * evalB(b) ;
      let best = -Infinity;
      ms.sort((x, y) => y.caps.length - x.caps.length);
      for (const m of ms) {
        const v = -search(apply(b, m), -s, d - 1, -be, -a);
        if (v > best) best = v; if (v > a) a = v; if (a >= be) break;
      }
      return best;
    }
    function aiPick() {
      const ms = genMoves(bd, side);
      if (ms.length === 1) return ms[0];
      let best = -Infinity, bests = [];
      for (const m of ms) {
        const v = -search(apply(bd, m), -side, 4, -Infinity, Infinity) + Math.random() * 3;
        if (v > best) { best = v; bests = [m]; }
      }
      return bests[0];
    }

    function reset() {
      bd = new Array(64).fill(0);
      for (let i = 0; i < 64; i++) { const r = i >> 3, c = i & 7; if ((r + c) % 2 === 1) { if (r < 3) bd[i] = -1; else if (r > 4) bd[i] = 1; } }
      side = 1; over = false; sel = null; path = []; quiet = 0; lastMove = null; busy = false;
      legal = genMoves(bd, side); draw(); upd();
    }
    const name = s => s === 1 ? 'Oqlar' : 'Qoralar';
    function upd() {
      if (over) return;
      const must = legal.length && legal[0].caps.length ? ' — urish majburiy!' : '';
      if (vsAI) ctx.status(side === 1 ? 'Sizning navbatingiz (oq)' + must : 'Kompyuter o\'ylayapti…');
      else ctx.status('Navbat: ' + name(side) + must);
    }
    function commit(m) {
      const moved = bd[m.path[0]];
      bd = apply(bd, m); lastMove = m;
      if (m.caps.length || Math.abs(moved) === 1) quiet = 0; else quiet++;
      side = -side; sel = null; path = [];
      legal = genMoves(bd, side);
      if (!legal.length) {
        over = true;
        const winner = -side;
        ctx.status(vsAI ? (winner === 1 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — kompyuter yutdi') : name(winner) + ' yutdi! 🎉');
      } else if (quiet >= 30) { over = true; ctx.status('Durang! (30 yurish davomida urish bo\'lmadi)'); }
      draw(); upd();
      if (!over && vsAI && side === -1) { busy = true; ctx.after(() => { const m2 = aiPick(); animate(m2); }, 350); }
    }
    function animate(m) {
      // show the AI path step by step
      let k = 1; sel = m.path[0]; path = [m.path[0]];
      const step = () => {
        path.push(m.path[k]); k++; draw(m);
        if (k < m.path.length) ctx.after(step, 300); else ctx.after(() => { busy = false; commit(m); }, 250);
      };
      ctx.after(step, 150);
    }
    const candidates = () => legal.filter(m => path.every((p, k) => m.path[k] === p));
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && side === -1)) return;
      const p = U.pos(canvas, e, W, W); const r = Math.floor(p.y / S), c = Math.floor(p.x / S);
      if (!inb(r, c)) return; const i = r * 8 + c;
      if (sel !== null) {
        const cand = candidates();
        const nexts = cand.filter(m => m.path.length > path.length).map(m => m.path[path.length]);
        if (nexts.includes(i)) {
          path.push(i);
          const done = candidates().find(m => m.path.length === path.length);
          if (done) { commit(done); return; }
          draw(); return;
        }
        if (path.length > 1) return; // mid-capture: must continue
        sel = null; path = [];
      }
      if (own(bd[i], side) && legal.some(m => m.path[0] === i)) { sel = i; path = [i]; }
      draw();
    });

    function draw(aiMove) {
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        g.fillStyle = (r + c) % 2 ? '#7a5230' : '#e8d3a8'; g.fillRect(c * S, r * S, S, S);
      }
      if (lastMove && !sel) {
        g.fillStyle = 'rgba(255,181,71,.28)';
        for (const p of [lastMove.path[0], lastMove.path[lastMove.path.length - 1]]) g.fillRect((p & 7) * S, (p >> 3) * S, S, S);
      }
      let capsSoFar = [];
      const cand = sel !== null ? (aiMove ? [aiMove] : candidates()) : [];
      if (sel !== null && cand.length) capsSoFar = cand[0].caps.slice(0, path.length - 1);
      // movable hints
      if (sel === null && !over && !(vsAI && side === -1)) {
        const froms = new Set(legal.map(m => m.path[0]));
        g.strokeStyle = 'rgba(90,209,166,.8)'; g.lineWidth = 3;
        if (legal.length && legal[0].caps.length) for (const f of froms) g.strokeRect((f & 7) * S + 2, (f >> 3) * S + 2, S - 4, S - 4);
      }
      for (let i = 0; i < 64; i++) {
        let v = bd[i]; if (!v) continue;
        if (sel !== null && i === sel) continue;
        piece(i, v, capsSoFar.includes(i) ? 0.35 : 1);
      }
      if (sel !== null) {
        const cur = path[path.length - 1];
        g.fillStyle = 'rgba(255,181,71,.35)'; g.fillRect((sel & 7) * S, (sel >> 3) * S, S, S);
        let v = bd[sel];
        if (Math.abs(v) === 1 && path.some((p, k) => k > 0 && (p >> 3) === promoRow(Math.sign(v)))) v *= 2;
        piece(cur, v, 1);
        g.strokeStyle = '#ffb547'; g.lineWidth = 3; g.beginPath(); g.arc((cur & 7) * S + S / 2, (cur >> 3) * S + S / 2, S * 0.42, 0, 7); g.stroke();
        if (!aiMove) {
          const nexts = cand.filter(m => m.path.length > path.length).map(m => m.path[path.length]);
          g.fillStyle = '#5ad1a6';
          for (const n of nexts) { g.beginPath(); g.arc((n & 7) * S + S / 2, (n >> 3) * S + S / 2, 9, 0, 7); g.fill(); }
        }
      }
    }
    function piece(i, v, alpha) {
      const x = (i & 7) * S + S / 2, y = (i >> 3) * S + S / 2;
      g.globalAlpha = alpha;
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(x + 2, y + 3, S * 0.38, 0, 7); g.fill();
      g.fillStyle = v > 0 ? '#f4efe2' : '#262626'; g.beginPath(); g.arc(x, y, S * 0.38, 0, 7); g.fill();
      g.strokeStyle = v > 0 ? '#b9ae96' : '#555'; g.lineWidth = 2;
      g.beginPath(); g.arc(x, y, S * 0.28, 0, 7); g.stroke();
      if (Math.abs(v) === 2) { g.fillStyle = '#ffb547'; g.font = 'bold 24px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♛', x, y + 1); }
      g.globalAlpha = 1;
    }
    reset();
  },
});
