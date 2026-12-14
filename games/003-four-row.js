GAMES.register({
  n: 3,
  id: 'four-row',
  name: 'To\'rtta qator',
  cat: 'stol',
  icon: 'gi:token',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="four-row-bg" cx=".5" cy=".2" r="1"><stop offset="0" stop-color="#232a52"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><linearGradient id="four-row-rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8cff"/><stop offset="1" stop-color="#1f3d9c"/></linearGradient><radialGradient id="four-row-r" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffb3b3"/><stop offset=".55" stop-color="#f0434d"/><stop offset="1" stop-color="#8f1520"/></radialGradient><radialGradient id="four-row-y" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff2b0"/><stop offset=".55" stop-color="#ffcc33"/><stop offset="1" stop-color="#b07a00"/></radialGradient><pattern id="four-row-h" x="72.5" y="56" width="25" height="24" patternUnits="userSpaceOnUse"><circle cx="12.5" cy="12" r="9.5" fill="#0a0f26" stroke="#173079" stroke-width="2"/></pattern><linearGradient id="four-row-tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0434d" stop-opacity="0"/><stop offset="1" stop-color="#f0434d" stop-opacity=".55"/></linearGradient></defs><rect width="320" height="200" fill="url(#four-row-bg)"/><rect x="64" y="50" width="192" height="170" rx="12" fill="#0a1236" opacity=".6" transform="translate(6 8)"/><rect x="64" y="50" width="192" height="170" rx="12" fill="url(#four-row-rk)"/><rect x="72.5" y="56" width="175" height="144" fill="url(#four-row-h)"/><rect x="65" y="51" width="190" height="2" rx="1" fill="#fff" opacity=".35"/><circle cx="85" cy="188" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="110" cy="188" r="9.5" fill="url(#four-row-y)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="135" cy="188" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="160" cy="188" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="185" cy="188" r="9.5" fill="url(#four-row-y)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="210" cy="188" r="9.5" fill="url(#four-row-y)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="135" cy="164" r="9.5" fill="url(#four-row-y)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="160" cy="164" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="185" cy="164" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="160" cy="140" r="9.5" fill="url(#four-row-y)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="185" cy="140" r="9.5" fill="url(#four-row-y)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="210" cy="164" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="185" cy="116" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="235" cy="188" r="9.5" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><rect x="149" y="-4" width="22" height="34" rx="11" fill="url(#four-row-tr)"/><circle cx="160" cy="30" r="11" fill="url(#four-row-r)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><circle cx="160" cy="30" r="6.5" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/><path d="M154 50l6 7 6-7" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  desc: 'Toshlarni ustunlarga tashlab, to\'rttasini bir qatorga tering.',
  rules: 'Taxta tik turadi: 7 ustun va 6 qator. Qizil birinchi yuradi.\nNavbatingizda ustunni tanlaysiz — tosh o\'sha ustundagi eng pastki bo\'sh katakka tushadi.\nGorizontal, vertikal yoki diagonal bo\'yicha 4 ta toshni birinchi bo\'lib tergan yutadi.\nTaxta to\'lib, hech kim tera olmasa — durang.\nBoshqaruv: ustunni bosing yoki teging; klaviaturada 1–7 raqamlari yoki ← → bilan ustunni tanlab, Enter / Probel bilan tashlang.\n«↶ Ortga» oxirgi yurishni bekor qiladi (kompyuter rejimida — ikkala yurishni).\nRejim: kompyuterga qarshi (Oson yoki Qiyin; siz qizil) yoki ikki kishi bitta qurilmada. Hisob seriya davomida saqlanadi.',
  start(root, ctx) {
    const C = 7, R = 6, S = 64, BP = 12, TOP = 62, LAB = 26;
    const W = C * S + BP * 2, H = TOP + R * S + BP * 2 + LAB;
    const BX = 0, BY = TOP; // top-left of the hole grid
    const COL = { 1: ['#ffb3b3', '#f0434d', '#8f1520'], 2: ['#fff2b0', '#ffcc33', '#b07a00'] };
    let b, turn, over, mode = 'ai', level = 'hard', winCells = null, anim = null, hoverCol = -1, kbCol = 3, busy = false, lastCell = null, hist = [], winT = 0, gid = 0, moves = 0;
    const tally = { 1: 0, 2: 0, D: 0 };
    const vsAI = () => mode === 'ai';

    // ---------- UI ----------
    const wrap = U.el('div', { class: 'g-four', style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' });
    wrap.append(U.el('style', { text: `
      .g-four canvas{background:transparent!important;border:0!important;box-shadow:none!important;cursor:pointer;filter:drop-shadow(0 14px 24px rgba(0,0,0,.45))}
      .g-four .score.p1{--pc:#ff5a64}.g-four .score.p2{--pc:#ffcc33}
    ` }));
    const modeSeg = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { mode = v; levelSeg.style.display = v === 'ai' ? '' : 'none'; tally[1] = tally[2] = tally.D = 0; reset(); });
    const levelSeg = U.seg([['easy', [U.icon('lu:feather'), ' Oson']], ['hard', [U.icon('lu:brain'), ' Qiyin']]], 'hard', v => { level = v; tally[1] = tally[2] = tally.D = 0; reset(); });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Ortga']);
    const sb = U.scoreboard();
    wrap.append(U.el('div', { class: 'toolbar' }, [modeSeg, levelSeg, undoBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    root.append(wrap);
    const { canvas, ctx: g } = U.canvas(wrap, W, H);
    const hintTx = U.el('span', { text: 'Ustunni bosing yoki 1–7 tugmalarini bosing.' });
    const hint = U.el('div', { class: 'hint-text', style: 'display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap' }, [U.icon('lu:mouse-pointer-click', { color: 'var(--muted)' }), hintTx]);
    wrap.append(hint);

    // ---------- logic ----------
    const idx = (c, r) => r * C + c;
    function dropRow(s, c) { for (let r = R - 1; r >= 0; r--) if (!s[idx(c, r)]) return r; return -1; }
    function findWin(s) {
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const p = s[idx(c, r)]; if (!p) continue;
        for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
          const cells = [];
          for (let k = 0; k < 4; k++) { const cc = c + dc * k, rr = r + dr * k; if (cc < 0 || cc >= C || rr < 0 || rr >= R || s[idx(cc, rr)] !== p) break; cells.push([cc, rr]); }
          if (cells.length === 4) {
            // extend to include 5+ in a row
            let k = 4; while (true) { const cc = c + dc * k, rr = r + dr * k; if (cc < 0 || cc >= C || rr < 0 || rr >= R || s[idx(cc, rr)] !== p) break; cells.push([cc, rr]); k++; }
            k = 1; while (true) { const cc = c - dc * k, rr = r - dr * k; if (cc < 0 || cc >= C || rr < 0 || rr >= R || s[idx(cc, rr)] !== p) break; cells.unshift([cc, rr]); k++; }
            return { p, cells };
          }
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
      if (level === 'easy') {
        for (const c of legal) { const r = dropRow(s, c); s[idx(c, r)] = p; const w = findWin(s); s[idx(c, r)] = 0; if (w) return c; }
        for (const c of legal) { const r = dropRow(s, c); s[idx(c, r)] = 3 - p; const w = findWin(s); s[idx(c, r)] = 0; if (w && Math.random() < 0.7) return c; }
        return U.pick(legal);
      }
      let best = -Infinity, bestCols = [];
      for (const c of legal) {
        const r = dropRow(s, c); s[idx(c, r)] = p;
        const v = winAt(s, c, r, p) ? 1e6 : -negamax(s, 5, -Infinity, Infinity, 3 - p);
        s[idx(c, r)] = 0;
        if (v > best) { best = v; bestCols = [c]; } else if (v === best) bestCols.push(c);
      }
      return bestCols[0];
    }

    const nm = p => vsAI() ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Qizil' : 'Sariq');
    function reset() { gid++; moves = 0; b = new Array(C * R).fill(0); turn = 1; over = false; winCells = null; anim = null; busy = false; lastCell = null; hist = []; upd(); }
    function upd() {
      sb.set([
        { label: vsAI() ? 'Siz' : 'Qizil', value: tally[1], cls: 'p1', active: !over && turn === 1 },
        { label: 'Durang', value: tally.D },
        { label: vsAI() ? 'Kompyuter' : 'Sariq', value: tally[2], cls: 'p2', active: !over && turn === 2 },
      ]);
      undoBtn.disabled = !hist.length || busy || !!anim;
      hintTx.textContent = lastCell ? `Yurishlar: ${moves} · Oxirgi: ${lastCell[0] + 1}-ustun · Bo'sh joy: ${C * R - moves}` : 'Ustunni bosing yoki 1–7 tugmalarini bosing (← → va Enter ham ishlaydi).';
      if (over) return;
      if (vsAI()) ctx.status(turn === 1 ? 'Sizning navbatingiz (qizil)' : 'Kompyuter o\'ylayapti…');
      else ctx.status('Navbat: ' + (turn === 1 ? 'Qizil' : 'Sariq'));
    }
    function drop(c) {
      const r = dropRow(b, c); if (r < 0) { ctx.sound('error'); return false; }
      busy = true;
      anim = { c, r, p: turn, y: TOP - S / 2 - 4, v: 0, ty: BY + BP + r * S + S / 2, bounced: 0 };
      upd();
      return true;
    }
    function landed() {
      const { c, r, p } = anim; anim = null;
      hist.push({ b: b.slice(), turn, lastCell, moves });
      b[idx(c, r)] = p; lastCell = [c, r]; moves++;
      const w = findWin(b);
      if (w) { winCells = w.cells; over = true; winT = performance.now(); }
      else if (b.every(Boolean)) over = true;
      turn = 3 - turn; busy = false;
      if (over) {
        if (w) {
          tally[p]++;
          if (vsAI()) p === 1 ? ctx.win('Siz yutdingiz! To\'rttasi bir qatorda!') : ctx.lose('Kompyuter to\'rttasini terdi. Yana urinib ko\'ring!');
          else ctx.win(`${nm(p)} yutdi!`);
        } else { tally.D++; ctx.draw('Taxta to\'ldi — durang!'); }
      }
      upd();
      if (!over && vsAI() && turn === 2) {
        busy = true; upd();
        const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; drop(aiMove()); }, 380);
      }
    }
    function undo() {
      if (busy || anim || !hist.length) return;
      if (winCells) { const w = b[idx(winCells[0][0], winCells[0][1])]; tally[w] = Math.max(0, tally[w] - 1); }
      else if (over) tally.D = Math.max(0, tally.D - 1);
      let h = hist.pop();
      if (vsAI()) while (h.turn !== 1 && hist.length) h = hist.pop();
      b = h.b; turn = h.turn; lastCell = h.lastCell; moves = h.moves; over = false; winCells = null;
      ctx.sound('click'); upd();
    }
    function human(c) {
      if (over || busy || anim || (vsAI() && turn === 2)) return;
      kbCol = c; drop(c);
    }
    const colAt = e => { const p = U.pos(canvas, e, W, H); if (p.x < BX || p.x > BX + C * S + BP * 2) return -1; return Math.max(0, Math.min(C - 1, Math.floor((p.x - BX - BP) / S))); };
    ctx.on(canvas, 'pointerdown', e => { e.preventDefault(); const c = colAt(e); if (c >= 0) human(c); });
    ctx.on(canvas, 'pointermove', e => { if (e.pointerType === 'mouse') hoverCol = colAt(e); });
    ctx.on(canvas, 'pointerleave', () => { hoverCol = -1; });
    ctx.on(window, 'keydown', e => {
      const n = +e.key;
      if (n >= 1 && n <= 7) { human(n - 1); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); kbCol = (kbCol + C - 1) % C; hoverCol = kbCol; }
      else if (e.key === 'ArrowRight') { e.preventDefault(); kbCol = (kbCol + 1) % C; hoverCol = kbCol; }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); human(hoverCol >= 0 ? hoverCol : kbCol); }
    });

    // ---------- drawing ----------
    const cxOf = c => BX + BP + c * S + S / 2, cyOf = r => BY + BP + r * S + S / 2, RAD = S * 0.4;
    function disc(x, y, p, alpha = 1) {
      const [hi, mid, lo] = COL[p]; const r = RAD;
      g.save(); g.globalAlpha = alpha;
      const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
      gr.addColorStop(0, hi); gr.addColorStop(.55, mid); gr.addColorStop(1, lo);
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.lineWidth = 3; g.strokeStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.arc(x, y, r * .68, 0, 7); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r * .68, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - r * .35, y - r * .45, r * .28, r * .14, -.5, 0, 7); g.fill();
      g.restore();
    }
    ctx.loop(dt => {
      const now = performance.now();
      if (anim) {
        anim.v += 2800 * dt; anim.y += anim.v * dt;
        if (anim.y >= anim.ty) {
          anim.y = anim.ty;
          if (!anim.bounced) ctx.sound('place');
          if (anim.v > 420 && anim.bounced < 2) { anim.v = -anim.v * 0.28; anim.bounced++; }
          else landed();
        }
      }
      g.clearRect(0, 0, W, H);
      const canPlay = !over && !anim && !busy && !(vsAI() && turn === 2);
      // column highlight + ghost disc
      const gc = hoverCol >= 0 ? hoverCol : kbCol;
      if (canPlay && gc >= 0 && gc < C) {
        const ok = dropRow(b, gc) >= 0;
        const gl = g.createLinearGradient(0, 0, 0, TOP);
        gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(1, ok ? 'rgba(255,255,255,.07)' : 'rgba(255,107,107,.08)');
        g.fillStyle = gl; g.fillRect(cxOf(gc) - S / 2, 0, S, TOP);
        if (ok) {
          disc(cxOf(gc), TOP / 2 - 2, turn, .9);
          g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(cxOf(gc) - 7, TOP - 9); g.lineTo(cxOf(gc) + 7, TOP - 9); g.lineTo(cxOf(gc), TOP - 2); g.fill();
        }
      }
      // recess behind holes
      g.fillStyle = '#0a0f26'; U.roundRect(g, BX + 4, BY + 4, C * S + BP * 2 - 8, R * S + BP * 2 - 8, 16); g.fill();
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const p = b[idx(c, r)]; if (p) disc(cxOf(c), cyOf(r), p); }
      if (anim) disc(cxOf(anim.c), anim.y, anim.p);
      // board face with holes
      g.save();
      const bg = g.createLinearGradient(0, BY, 0, BY + R * S + BP * 2);
      bg.addColorStop(0, '#4b7cf0'); bg.addColorStop(.5, '#2f5bd0'); bg.addColorStop(1, '#2142a3');
      g.fillStyle = bg;
      g.beginPath(); U.roundRect(g, BX, BY, C * S + BP * 2, R * S + BP * 2, 18);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { g.moveTo(cxOf(c) + RAD + 2, cyOf(r)); g.arc(cxOf(c), cyOf(r), RAD + 2, 0, Math.PI * 2, true); }
      g.fill('evenodd');
      g.restore();
      // rim highlight on board
      g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; U.roundRect(g, BX + .75, BY + .75, C * S + BP * 2 - 1.5, R * S + BP * 2 - 1.5, 18); g.stroke();
      // hole bevels
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const x = cxOf(c), y = cyOf(r);
        g.lineWidth = 2.5;
        g.strokeStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(x, y, RAD + 2.5, Math.PI * .9, Math.PI * 1.9); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.arc(x, y, RAD + 2.5, Math.PI * -.1, Math.PI * .9); g.stroke();
      }
      // last move marker
      if (lastCell && !winCells) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(cxOf(lastCell[0]), cyOf(lastCell[1]), 4, 0, 7); g.fill(); }
      // winning cells
      if (winCells) {
        const pulse = .5 + .5 * Math.sin((now - winT) / 170);
        g.save(); g.shadowColor = '#fff'; g.shadowBlur = 10 + 10 * pulse;
        g.strokeStyle = `rgba(255,255,255,${.7 + .3 * pulse})`; g.lineWidth = 4;
        for (const [c, r] of winCells) { g.beginPath(); g.arc(cxOf(c), cyOf(r), RAD - 1, 0, 7); g.stroke(); }
        const a = winCells[0], z = winCells[winCells.length - 1], k = Math.min(1, (now - winT) / 400);
        g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,.9)';
        g.beginPath(); g.moveTo(cxOf(a[0]), cyOf(a[1])); g.lineTo(cxOf(a[0]) + (cxOf(z[0]) - cxOf(a[0])) * k, cyOf(a[1]) + (cyOf(z[1]) - cyOf(a[1])) * k); g.stroke();
        g.restore();
      }
      // column numbers
      g.font = '700 13px Segoe UI, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let c = 0; c < C; c++) { g.fillStyle = c === (hoverCol >= 0 ? hoverCol : kbCol) && canPlay ? '#ffb547' : '#6c7399'; g.fillText(String(c + 1), cxOf(c), H - LAB / 2); }
    });
    reset();
  },
});
