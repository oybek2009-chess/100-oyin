GAMES.register({
  n: 17,
  id: 'hasami',
  name: 'Hasami shogi',
  cat: 'stol',
  icon: 'gi:pagoda',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="hasami-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1424"/><stop offset=".6" stop-color="#1c1430"/><stop offset="1" stop-color="#0c0d1c"/></linearGradient>
<radialGradient id="hasami-sun" cx="50%" cy="50%"><stop offset="0" stop-color="#ff6b5a"/><stop offset=".7" stop-color="#d9352b"/><stop offset="1" stop-color="#d9352b" stop-opacity="0"/></radialGradient>
<linearGradient id="hasami-kaya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c47e"/><stop offset="1" stop-color="#c99a52"/></linearGradient>
<linearGradient id="hasami-k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0cc"/><stop offset=".6" stop-color="#e8c58b"/><stop offset="1" stop-color="#b98a4a"/></linearGradient>
<g id="hasami-koma"><path d="M0 -30L20 -20L26 30L-26 30L-20 -20Z" fill="#000" opacity=".35" transform="translate(4 5)"/><path d="M0 -30L20 -20L26 30L-26 30L-20 -20Z" fill="url(#hasami-k)" stroke="#8a6232" stroke-width="1.2"/><path d="M0 -30L-20 -20L-26 30L-20 30L-15 -17Z" fill="#fff" opacity=".35"/></g>
</defs>
<rect width="320" height="200" fill="url(#hasami-bg)"/>
<circle cx="250" cy="52" r="42" fill="url(#hasami-sun)" opacity=".85"/>
<path d="M0 120L320 104L320 200L0 200Z" fill="#7a4f22"/>
<path d="M0 112L320 96L320 106L0 124Z" fill="#a8763c"/>
<path d="M0 114L320 98L320 200L0 200Z" fill="url(#hasami-kaya)" opacity=".95"/>
<g stroke="#5b3a16" stroke-width="1.3" opacity=".7">
<path d="M0 136L320 120M0 162L320 146M0 190L320 174"/>
<path d="M40 112L20 200M100 109L92 200M160 106L160 200M220 103L228 200M280 100L300 200"/>
</g>
<g transform="translate(70 120) scale(.75)"><use href="#hasami-koma"/><path d="M-10 -6h20M0 -14v28M-10 10h20" stroke="#b8231a" stroke-width="4" stroke-linecap="round"/></g>
<g transform="translate(240 114) scale(.72) rotate(180)"><use href="#hasami-koma"/><path d="M-10 -6q14 -8 18 4q-6 14 -18 10" stroke="#1b1612" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<g transform="translate(160 150) rotate(-6)"><use href="#hasami-koma"/><path d="M-12 -8h24M0 -18v34M-12 12h24M-8 2h16" stroke="#b8231a" stroke-width="4.5" stroke-linecap="round"/></g>
<g transform="translate(118 158) scale(.9) rotate(180)"><use href="#hasami-koma"/><path d="M-10 -6q14 -8 18 4q-6 14 -18 10" stroke="#1b1612" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<g transform="translate(204 158) scale(.9) rotate(180)"><use href="#hasami-koma"/><path d="M-10 -6q14 -8 18 4q-6 14 -18 10" stroke="#1b1612" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<path d="M140 120Q118 96 100 120M180 120Q202 96 220 120" stroke="#ffb547" stroke-width="2.5" fill="none" stroke-dasharray="3 5" opacity=".85"/>
</svg>`,
  desc: 'Toshlarni ikki tomondan qisib, raqibni qo\'lga oling.',
  rules: '9×9 taxta, har bir o\'yinchida o\'z chetidagi qatorda 9 ta tosh. Pastdagi qizil (歩) o\'yinchi birinchi yuradi.\nTosh to\'g\'ri chiziq bo\'ylab (vertikal yoki gorizontal) istalgancha bo\'sh katak yuradi — boshqa toshlardan sakrab o\'tolmaydi.\nQisish: yurishingizdan so\'ng raqibning bir yoki bir nechta toshi bir chiziqda sizning ikki toshingiz orasida qolsa — ular olinadi.\nBurchakdagi raqib toshi uning ikki qo\'shni katagini egallasangiz olinadi.\nO\'zingiz ikki raqib toshi orasiga yursangiz — olinmaysiz.\nRaqibning 5 ta toshini birinchi olgan (yoki raqibni yurishsiz qoldirgan) yutadi. 200 yurishdan so\'ng ko\'p tosh olgan yutadi yoki durang.\nBoshqaruv: toshni bosing — borishi mumkin bo\'lgan kataklar nuqta bilan ko\'rsatiladi, so\'ng nuqtali katakni bosing.\nRejimlar: kompyuterga qarshi (siz qizil) yoki bitta qurilmada ikki kishi.',
  start(root, ctx) {
    const N = 9, GOAL = 5;
    const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let b, turn, over, vsAI = true, sel = -1, busy = false, caps, plies, last = null, lastCaps = [], gen = 0;
    const inb = (r, c) => r >= 0 && r < N && c >= 0 && c < N;

    root.classList.add('g-hasami');
    root.append(U.el('style', { text: `
.g-hasami{--cs:min(8.9vw,50px)}
.g-hasami .frame{position:relative;padding:calc(var(--cs)*.32);border-radius:14px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -2px 5px rgba(0,0,0,.45)}
.g-hasami .hb{position:relative;display:grid;grid-template-columns:repeat(9,var(--cs));grid-auto-rows:var(--cs);gap:1px;padding:1px;background:#4b2f12;box-shadow:0 0 0 2px #3a220b,0 2px 8px rgba(0,0,0,.5)}
.g-hasami .sq{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;background:linear-gradient(135deg,#f0cf8c,#e2b96f)}
.g-hasami .sq::before{content:"";position:absolute;inset:0;pointer-events:none}
.g-hasami .sq.last::before{background:rgba(255,206,64,.42)}
.g-hasami .sq.sel::before{background:rgba(90,209,166,.5)}
.g-hasami .sq.hint::after{content:"";position:absolute;z-index:3;width:28%;height:28%;border-radius:50%;background:rgba(30,120,85,.75);box-shadow:0 0 8px rgba(90,209,166,.8);pointer-events:none;animation:pop .2s var(--ease) both}
.g-hasami .sq.hint:hover::before{background:rgba(90,209,166,.3)}
.g-hasami .sq.capx::after{content:"✕";position:absolute;z-index:3;color:rgba(200,30,30,.85);font-weight:900;font-size:calc(var(--cs)*.55);line-height:1;animation:pop .3s var(--ease) both;pointer-events:none}
.g-hasami .seg .icon,.g-hasami .btn .icon{width:16px;height:16px}
.g-hasami .star{position:absolute;z-index:2;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:#4b2f12;pointer-events:none}
.g-hasami .koma{position:relative;z-index:2;width:78%;height:86%;display:grid;place-items:center;pointer-events:none;filter:drop-shadow(0 3px 2px rgba(0,0,0,.45))}
.g-hasami .koma::before{content:"";position:absolute;inset:0;clip-path:polygon(50% 0,86% 16%,100% 100%,0 100%,14% 16%);background:linear-gradient(180deg,#fbe7bd,#e6c48a 60%,#c99f5e)}
.g-hasami .koma b{position:relative;margin-top:16%;font-size:calc(var(--cs)*.42);line-height:1;font-weight:900;font-family:"Yu Mincho","MS Mincho","Noto Serif CJK JP",serif}
.g-hasami .koma.p1 b{color:#b8231a}
.g-hasami .koma.p2{transform:rotate(180deg)}
.g-hasami .koma.p2 b{color:#1b1612}
.g-hasami .koma.p2::after{content:"";position:absolute;left:14%;right:14%;bottom:6%;height:7%;border-radius:2px;background:#1b1612;opacity:.75}
.g-hasami .koma.p1::after{content:"";position:absolute;left:14%;right:14%;bottom:6%;height:7%;border-radius:2px;background:#b8231a;opacity:.85}
.g-hasami .sq.sel .koma{transform:translateY(-3px) scale(1.08)}
.g-hasami .sq.sel .koma.p2{transform:rotate(180deg) translateY(3px) scale(1.08)}
.g-hasami .sq.can:hover .koma.p1{transform:translateY(-2px)}
` }));

    const mode = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; reset(); });
    const sb = U.scoreboard();
    const boardEl = U.el('div', { class: 'hb' });
    const frame = U.el('div', { class: 'frame' }, [boardEl]);
    const hint = U.el('div', { class: 'hint-text' });
    root.append(U.el('div', { class: 'toolbar' }, [mode, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, frame, hint);

    function moves(s, p) {
      const out = [];
      for (let i = 0; i < N * N; i++) if (s[i] === p) {
        const r = Math.floor(i / N), c = i % N;
        for (const [dr, dc] of DIRS) { let rr = r + dr, cc = c + dc; while (inb(rr, cc) && !s[rr * N + cc]) { out.push([i, rr * N + cc]); rr += dr; cc += dc; } }
      }
      return out;
    }
    function apply(s, f, t) {
      const n = s.slice(), p = n[f], o = 3 - p; n[f] = 0; n[t] = p;
      const r = Math.floor(t / N), c = t % N, cap = [];
      for (const [dr, dc] of DIRS) {
        const line = []; let rr = r + dr, cc = c + dc;
        while (inb(rr, cc) && n[rr * N + cc] === o) { line.push(rr * N + cc); rr += dr; cc += dc; }
        if (line.length && inb(rr, cc) && n[rr * N + cc] === p) cap.push(...line);
      }
      // corners
      for (const [cr, ccn] of [[0, 0], [0, N - 1], [N - 1, 0], [N - 1, N - 1]]) {
        const k = cr * N + ccn; if (n[k] !== o) continue;
        const a = (cr === 0 ? 1 : N - 2) * N + ccn, z = cr * N + (ccn === 0 ? 1 : N - 2);
        if (n[a] === p && n[z] === p && (t === a || t === z)) cap.push(k);
      }
      for (const k of cap) n[k] = 0;
      return { s: n, cap: [...new Set(cap)] };
    }
    const count = (s, p) => s.filter(v => v === p).length;
    function evalS(s, p) { // from p's view
      const o = 3 - p;
      let v = (count(s, p) - count(s, o)) * 100;
      // vulnerability: pieces with an enemy on one side and empty on the other (along a line)
      for (let i = 0; i < N * N; i++) if (s[i]) {
        const r = Math.floor(i / N), c = i % N, me = s[i];
        for (const [dr, dc] of [[1, 0], [0, 1]]) {
          const a = inb(r + dr, c + dc) ? s[(r + dr) * N + c + dc] : -1, z = inb(r - dr, c - dc) ? s[(r - dr) * N + c - dc] : -1;
          if ((a === 3 - me && z === 0) || (z === 3 - me && a === 0)) v += me === p ? -6 : 6;
        }
      }
      return v;
    }
    function aiPick(p) {
      const o = 3 - p; let best = -Infinity, pick = null;
      const ms = moves(b, p);
      for (const [f, t] of ms) {
        const r1 = apply(b, f, t);
        if (caps[p] + r1.cap.length >= GOAL) return [f, t];
        let worst = Infinity;
        const rep = moves(r1.s, o);
        if (!rep.length) worst = 1e5;
        for (const [f2, t2] of rep) {
          const r2 = apply(r1.s, f2, t2);
          if (caps[o] + r2.cap.length >= GOAL) { worst = -1e5; break; }
          const v = evalS(r2.s, p);
          if (v < worst) worst = v;
        }
        const v = worst + Math.random() * 3;
        if (v > best) { best = v; pick = [f, t]; }
      }
      return pick;
    }

    function reset() {
      b = Array(N * N).fill(0); for (let c = 0; c < N; c++) { b[c] = 2; b[(N - 1) * N + c] = 1; }
      turn = 1; over = false; sel = -1; busy = false; caps = [0, 0, 0]; plies = 0; last = null; lastCaps = []; gen++;
      render(); upd();
    }
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Qizil' : 'Qora');
    function upd() {
      sb.set([
        { label: (vsAI ? 'Siz' : 'Qizil') + ' · 歩', value: `${caps[1]}/${GOAL}`, cls: 'p4', active: !over && turn === 1 },
        { label: 'Yurish', value: plies },
        { label: (vsAI ? 'Kompyuter' : 'Qora') + ' · と', value: `${caps[2]}/${GOAL}`, cls: 'p3', active: !over && turn === 2 },
      ]);
      if (over) { hint.textContent = 'Yangi o\'yin uchun «Yangi o\'yin» tugmasini bosing'; return; }
      ctx.status(vsAI ? (turn === 1 ? 'Sizning navbatingiz (qizil 歩)' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn) + (turn === 1 ? ' 歩' : ' と'));
      hint.textContent = sel >= 0 ? 'Nuqtali katakni bosing. Raqib toshini ikki tomondan qising!' : 'Toshni tanlang. Raqibning 5 ta toshini birinchi bo\'lib oling.';
    }
    function end(w, why) {
      over = true; sel = -1; render(); upd();
      if (w === 0) { ctx.draw('Durang! ' + why + ''); return; }
      if (!vsAI) ctx.win(nm(w) + ' yutdi! ' + why);
      else if (w === 1) ctx.win('Siz yutdingiz! ' + why);
      else ctx.lose('Kompyuter yutdi. ' + why);
    }
    function doMove(f, t) {
      const prev = b;
      const r = apply(b, f, t); b = r.s; caps[turn] += r.cap.length; last = [f, t]; lastCaps = r.cap; sel = -1; plies++;
      ctx.sound(r.cap.length ? 'capture' : turn === 1 ? 'place' : 'move');
      render({ f, t, ghosts: r.cap.map(k => [k, prev[k]]) });
      if (r.cap.length) ctx.toast((turn === 1 ? (vsAI ? 'Siz' : 'Qizil') : nm(2)) + ': +' + r.cap.length + ' tosh olindi!');
      if (caps[turn] >= GOAL) return end(turn, `(${caps[turn]} ta tosh olindi)`);
      turn = 3 - turn;
      if (!moves(b, turn).length) return end(3 - turn, '(raqib yura olmaydi)');
      if (plies >= 200) return end(caps[1] === caps[2] ? 0 : caps[1] > caps[2] ? 1 : 2, '(200 yurish)');
      upd();
      if (vsAI && turn === 2) {
        busy = true; const g0 = gen;
        ctx.after(() => { if (g0 !== gen) return; busy = false; const m = aiPick(2); doMove(m[0], m[1]); }, 520);
      }
    }
    function click(i) {
      if (over || busy || (vsAI && turn === 2)) return;
      if (b[i] === turn) { if (!moves(b, turn).some(([f]) => f === i)) { ctx.sound('error'); return; } sel = sel === i ? -1 : i; ctx.sound('click'); render(); upd(); return; }
      if (sel >= 0 && moves(b, turn).some(([f, t]) => f === sel && t === i)) return doMove(sel, i);
      if (sel >= 0) { sel = -1; render(); upd(); }
    }
    function render(anim) {
      boardEl.innerHTML = '';
      const ts = sel >= 0 ? moves(b, turn).filter(([f]) => f === sel).map(m => m[1]) : [];
      const myTurn = !over && !busy && !(vsAI && turn === 2);
      const cells = [];
      for (let i = 0; i < N * N; i++) {
        let cls = 'sq';
        if (last && last.includes(i)) cls += ' last';
        if (i === sel) cls += ' sel';
        if (ts.includes(i)) cls += ' hint';
        if (myTurn && b[i] === turn) cls += ' can';
        const cell = U.el('div', { class: cls, onclick: () => click(i) });
        if (b[i]) cell.append(U.el('div', { class: 'koma p' + b[i] }, [U.el('b', { text: b[i] === 1 ? '歩' : 'と' })]));
        boardEl.append(cell); cells[i] = cell;
      }
      // star points at the 3/6 line intersections
      for (const [y, x] of [[3, 3], [3, 6], [6, 3], [6, 6]]) boardEl.append(U.el('span', { class: 'star', style: `left:calc(1px + ${x} * (var(--cs) + 1px) - .5px);top:calc(1px + ${y} * (var(--cs) + 1px) - .5px)` }));
      if (anim && cells[anim.t]) {
        const k = cells[anim.t].querySelector('.koma');
        const cs = cells[0].getBoundingClientRect().width + 1;
        const dx = (anim.f % N - anim.t % N) * cs, dy = (Math.floor(anim.f / N) - Math.floor(anim.t / N)) * cs;
        const rot = b[anim.t] === 2 ? ' rotate(180deg)' : '';
        if (k && k.animate) {
          cells[anim.t].style.zIndex = 4;
          k.animate([{ transform: `translate(${dx}px,${dy}px) scale(1.12)${rot}` }, { transform: rot ? 'rotate(180deg)' : 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
        }
        for (const [q, v] of anim.ghosts) {
          const gh = U.el('div', { class: 'koma p' + v, style: 'position:absolute' }, [U.el('b', { text: v === 1 ? '歩' : 'と' })]);
          cells[q].classList.add('capx'); cells[q].append(gh);
          if (gh.animate) gh.animate([{ opacity: 1, transform: (v === 2 ? 'rotate(180deg) ' : '') + 'scale(1)' }, { opacity: 0, transform: (v === 2 ? 'rotate(180deg) ' : '') + 'scale(.3) translateY(-20px)' }], { duration: 420, delay: 200, easing: 'ease-in', fill: 'forwards' });
        }
      } else for (const q of lastCaps) if (cells[q]) cells[q].classList.add('capx');
    }
    reset();
  },
});
