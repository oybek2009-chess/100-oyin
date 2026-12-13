GAMES.register({
  n: 11,
  id: 'fox-geese',
  name: 'Tulki va g\'ozlar',
  cat: 'stol',
  icon: '🦊',
  players: '1–2 kishi',
  desc: 'Bitta tulki 13 ta g\'ozga qarshi: tutib oling yoki qochib qoling.',
  rules: 'Xoch shaklidagi taxtada 1 ta tulki va 13 ta g\'oz. G\'ozlar birinchi yuradi.\nG\'ozlar chiziq bo\'ylab bir qadam pastga, chapga yoki o\'ngga yuradi (orqaga — yuqoriga yurolmaydi).\nTulki istalgan tomonga (to\'g\'ri chiziq bo\'ylab) bir qadam yuradi yoki qo\'shni g\'ozdan sakrab, orqasidagi bo\'sh nuqtaga tushib, uni yeydi. Sakrashlar ketma-ket davom etishi mumkin (ixtiyoriy).\nG\'ozlar tulkini yurolmaydigan qilib qamasa — g\'ozlar yutadi. Tulki 7 ta g\'ozni yesa yoki g\'ozlar yura olmay qolsa — tulki yutadi.\nSoddalashtirish: faqat to\'g\'ri chiziqlar (diagonal yo\'q). 50 yurish davomida g\'oz yeyilmasa va g\'ozlar pastga siljimasa — durang.\nBoshqaruv: o\'z donangizni bosing, so\'ng yashil nuqtani. Tulki ketma-ket sakrayotganda to\'xtash uchun "Yurishni tugatish" tugmasini yoki tulkining o\'zini bosing.',
  start(root, ctx) {
    const S = 60, M = 30, W = M * 2 + S * 6;
    const valid = (r, c) => r >= 0 && r < 7 && c >= 0 && c < 7 && !((r < 2 || r > 4) && (c < 2 || c > 4));
    const ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const GOAL = 7;
    let idle = 0, capMark = 0, geese, fox, turn, over, mode = 'geese', sel = null, chain = false, captured = 0, busy = false, lastFox = null;
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'geese', text: 'Siz — g\'ozlar' }), U.el('option', { value: 'fox', text: 'Siz — tulki' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const endBtn = U.el('button', { class: 'btn', style: 'display:none', onclick: () => { if (chain && !aiTurn()) endChain(); } }, 'Yurishni tugatish');
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin'), endBtn]));
    const { canvas, ctx: g } = U.canvas(root, W, W);
    const key = (r, c) => r * 7 + c;
    const aiSide = () => mode === 'geese' ? 'fox' : mode === 'fox' ? 'geese' : null;
    const aiTurn = () => aiSide() === turn;

    // state: geese Set of keys, fox key
    function foxSteps(gs, f) {
      const r = Math.floor(f / 7), c = f % 7, out = [];
      for (const [dr, dc] of ORTH) { const rr = r + dr, cc = c + dc; if (valid(rr, cc) && !gs.has(key(rr, cc))) out.push(key(rr, cc)); }
      return out;
    }
    function foxJumps(gs, f) {
      const r = Math.floor(f / 7), c = f % 7, out = [];
      for (const [dr, dc] of ORTH) {
        const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (valid(r2, c2) && gs.has(key(r1, c1)) && !gs.has(key(r2, c2))) out.push({ to: key(r2, c2), cap: key(r1, c1) });
      }
      return out;
    }
    function maxChain(gs, f) {
      let best = 0;
      for (const j of foxJumps(gs, f)) { gs.delete(j.cap); best = Math.max(best, 1 + maxChain(gs, j.to)); gs.add(j.cap); }
      return best;
    }
    function goosemoves(gs, f) {
      const out = [];
      for (const k of gs) {
        const r = Math.floor(k / 7), c = k % 7;
        for (const [dr, dc] of [[1, 0], [0, -1], [0, 1]]) { const rr = r + dr, cc = c + dc; const t = key(rr, cc); if (valid(rr, cc) && !gs.has(t) && t !== f) out.push({ from: k, to: t }); }
      }
      return out;
    }
    function region(gs, f) { // empty points the fox can reach by walking
      const seen = new Set([f]), q = [f];
      while (q.length) { const k = q.pop(); for (const t of foxSteps(gs, k)) if (!seen.has(t)) { seen.add(t); q.push(t); } }
      return seen.size;
    }
    const foxMob = (gs, f) => foxSteps(gs, f).length + foxJumps(gs, f).length;
    // all fox full moves: [{path:[...], caps:[...]}] (simple steps + maximal jump chains)
    function foxMoves(gs, f) {
      const out = foxSteps(gs, f).map(t => ({ path: [t], caps: [] }));
      const rec = (pos, path, caps) => {
        const js = foxJumps(gs, pos);
        if (!js.length) { if (caps.length) out.push({ path: path.slice(), caps: caps.slice() }); return; }
        for (const j of js) { gs.delete(j.cap); path.push(j.to); caps.push(j.cap); rec(j.to, path, caps); path.pop(); caps.pop(); gs.add(j.cap); }
      };
      rec(f, [], []);
      return out;
    }
    function aiFox() {
      let best = -Infinity, pick = null;
      for (const m of foxMoves(geese, fox)) {
        const gs = new Set(geese); m.caps.forEach(c => gs.delete(c));
        const f = m.path[m.path.length - 1];
        let v = m.caps.length * 100 + Math.random();
        if (captured + m.caps.length >= GOAL) v += 1e5;
        let worst = Infinity;
        const gm = goosemoves(gs, f);
        if (!gm.length) worst = 5000;
        for (const g2 of gm) {
          gs.delete(g2.from); gs.add(g2.to);
          const mob = foxMob(gs, f);
          const val = mob === 0 ? -1e4 : maxChain(gs, f) * 60 + mob * 4;
          gs.delete(g2.to); gs.add(g2.from);
          if (val < worst) worst = val;
        }
        v += worst;
        // like open space / center rows
        v -= Math.abs(Math.floor(f / 7) - 3) + Math.abs(f % 7 - 3);
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    function aiGeese() {
      let best = -Infinity, pick = null;
      for (const m of goosemoves(geese, fox)) {
        const gs = new Set(geese); gs.delete(m.from); gs.add(m.to);
        const mob = foxMob(gs, fox);
        let v;
        if (mob === 0) v = 1e6;
        else {
          const cap = maxChain(gs, fox);
          v = -cap * 120 - mob * 4 - region(gs, fox) * 3;
          if (!goosemoves(gs, fox).length) v -= 5000;
          // cohesion: geese supported from behind or side
          for (const k of gs) {
            const r = Math.floor(k / 7), c = k % 7; let sup = 0;
            for (const [dr, dc] of ORTH) if (gs.has(key(r + dr, c + dc)) || !valid(r + dr, c + dc)) sup++;
            v += sup * 0.8;
          }
          v += (Math.floor(m.to / 7) - Math.floor(m.from / 7)) * 1.5; // advance slowly
          v += Math.random() * 0.5;
        }
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }

    function reset() {
      geese = new Set(); for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) if (valid(r, c)) geese.add(key(r, c));
      fox = key(4, 3); turn = 'geese'; over = false; sel = null; chain = false; captured = 0; busy = false; lastFox = null; idle = 0; capMark = 0;
      draw(); upd(); maybeAI();
    }
    function upd() {
      endBtn.style.display = chain && !aiTurn() ? '' : 'none';
      if (over) return;
      const sc = ` (yeyilgan g'ozlar: ${captured}/${GOAL})`;
      if (aiTurn()) ctx.status('Kompyuter o\'ylayapti…' + sc);
      else ctx.status((aiSide() ? 'Sizning navbatingiz: ' : 'Navbat: ') + (turn === 'fox' ? 'tulki 🦊' + (chain ? ' — yana sakrash mumkin' : '') : 'g\'ozlar') + sc);
    }
    function finish(winner, why) {
      over = true; chain = false; sel = null; draw(); upd();
      const me = mode === 'geese' ? 'geese' : mode === 'fox' ? 'fox' : null;
      const w = winner === 'fox' ? 'Tulki' : 'G\'ozlar';
      ctx.status((me ? (me === winner ? 'Siz yutdingiz! 🎉 ' : 'Yutqazdingiz. ') : w + ' yutdi! 🎉 ') + why);
    }
    function checkAfterFox() {
      if (captured >= GOAL) return finish('fox', `(tulki ${GOAL} ta g'ozni yedi)`), true;
      if (!goosemoves(geese, fox).length) return finish('fox', '(g\'ozlar yura olmaydi)'), true;
      if (captured > capMark) { capMark = captured; idle = 0; } else idle++;
      if (idle >= 50) { over = true; chain = false; sel = null; draw(); upd(); ctx.status('Durang! (50 yurish davomida hech narsa o\'zgarmadi)'); return true; }
      return false;
    }
    function endChain() { chain = false; sel = null; turn = 'geese'; if (checkAfterFox()) return; draw(); upd(); maybeAI(); }
    function foxStep(to) {
      lastFox = fox; fox = to; turn = 'geese'; sel = null;
      if (checkAfterFox()) return; draw(); upd(); maybeAI();
    }
    function foxJump(j) {
      lastFox = fox; geese.delete(j.cap); fox = j.to; captured++;
      if (captured >= GOAL || !foxJumps(geese, fox).length) { chain = false; endChain(); return; }
      chain = true; sel = fox; draw(); upd();
    }
    function gooseMove(m) {
      geese.delete(m.from); geese.add(m.to); sel = null; turn = 'fox';
      if (m.to - m.from === 7) idle = 0; else idle++;
      if (!foxMob(geese, fox)) return finish('geese', '(tulki qamaldi)');
      draw(); upd(); maybeAI();
    }
    function maybeAI() {
      if (over || !aiTurn()) return;
      busy = true;
      ctx.after(() => {
        if (turn === 'geese') { busy = false; gooseMove(aiGeese()); return; }
        const m = aiFox();
        if (!m.caps.length) { busy = false; foxStep(m.path[0]); return; }
        let k = 0;
        const step = () => {
          lastFox = fox; geese.delete(m.caps[k]); fox = m.path[k]; captured++; k++; draw(); upd();
          if (k < m.path.length) ctx.after(step, 350); else { busy = false; turn = 'geese'; if (!checkAfterFox()) { draw(); upd(); } }
        };
        step();
      }, 500);
    }
    function targets() {
      if (turn === 'fox') {
        if (sel !== fox) return [];
        const js = foxJumps(geese, fox).map(j => j.to);
        return chain ? js : foxSteps(geese, fox).concat(js);
      }
      if (sel == null) return [];
      return goosemoves(geese, fox).filter(m => m.from === sel).map(m => m.to);
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || aiTurn()) return;
      const p = U.pos(canvas, e, W, W);
      const c = Math.round((p.x - M) / S), r = Math.round((p.y - M) / S);
      if (!valid(r, c) || Math.hypot(p.x - (M + c * S), p.y - (M + r * S)) > 28) return;
      const k = key(r, c);
      if (turn === 'fox') {
        if (k === fox) { if (chain) endChain(); else { sel = sel === fox ? null : fox; draw(); } return; }
        if (sel !== fox) { sel = fox; }
        const j = foxJumps(geese, fox).find(x => x.to === k);
        if (j) return foxJump(j);
        if (!chain && foxSteps(geese, fox).includes(k)) return foxStep(k);
        draw(); return;
      }
      if (geese.has(k)) { sel = goosemoves(geese, fox).some(m => m.from === k) ? k : null; draw(); return; }
      if (sel != null) { const m = goosemoves(geese, fox).find(m2 => m2.from === sel && m2.to === k); if (m) gooseMove(m); }
    });
    function draw() {
      g.fillStyle = '#1d3a2a'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#7fb08f'; g.lineWidth = 3;
      for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (valid(r, c)) {
        if (valid(r, c + 1)) { g.beginPath(); g.moveTo(M + c * S, M + r * S); g.lineTo(M + (c + 1) * S, M + r * S); g.stroke(); }
        if (valid(r + 1, c)) { g.beginPath(); g.moveTo(M + c * S, M + r * S); g.lineTo(M + c * S, M + (r + 1) * S); g.stroke(); }
      }
      const ts = over || aiTurn() ? [] : targets();
      for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (valid(r, c)) {
        const k = key(r, c), x = M + c * S, y = M + r * S;
        if (k === lastFox && k !== fox) { g.strokeStyle = 'rgba(255,181,71,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 12, 0, 7); g.stroke(); }
        if (geese.has(k)) {
          g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x + 2, y + 3, 20, 0, 7); g.fill();
          g.fillStyle = '#f4f4f4'; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill();
          g.fillStyle = '#ff9d2e'; g.beginPath(); g.moveTo(x - 4, y + 3); g.lineTo(x + 4, y + 3); g.lineTo(x, y + 10); g.fill();
          g.fillStyle = '#222'; g.beginPath(); g.arc(x - 6, y - 4, 2.5, 0, 7); g.arc(x + 6, y - 4, 2.5, 0, 7); g.fill();
        } else if (k === fox) {
          g.fillStyle = '#e8762b'; g.beginPath(); g.arc(x, y, 23, 0, 7); g.fill();
          g.font = '28px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🦊', x, y + 2);
        } else { g.fillStyle = '#7fb08f'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
        if (k === sel) { g.strokeStyle = '#ffb547'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 25, 0, 7); g.stroke(); }
        if (ts.includes(k)) { g.fillStyle = '#5ad1a6'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); }
      }
    }
    reset();
  },
});
