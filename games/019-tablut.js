GAMES.register({
  n: 19,
  id: 'tablut',
  name: 'Tablut',
  cat: 'stol',
  icon: 'gi:viking-shield',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="tablut-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1630"/><stop offset="1" stop-color="#070a16"/></linearGradient>
<linearGradient id="tablut-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5ad1a6" stop-opacity="0"/><stop offset=".4" stop-color="#5ad1a6" stop-opacity=".45"/><stop offset=".7" stop-color="#6ea8ff" stop-opacity=".35"/><stop offset="1" stop-color="#b48cff" stop-opacity="0"/></linearGradient>
<pattern id="tablut-sq" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#4a2e12"/><rect x="1" y="1" width="24" height="24" rx="2" fill="#cfae7c"/></pattern>
<radialGradient id="tablut-d" cx="35%" cy="30%"><stop offset="0" stop-color="#666b80"/><stop offset=".6" stop-color="#1d2030"/><stop offset="1" stop-color="#0a0b12"/></radialGradient>
<radialGradient id="tablut-l" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#ece6d6"/><stop offset="1" stop-color="#b3a78a"/></radialGradient>
<radialGradient id="tablut-k" cx="35%" cy="30%"><stop offset="0" stop-color="#fff1c2"/><stop offset=".55" stop-color="#ffc24d"/><stop offset="1" stop-color="#b8700c"/></radialGradient>
<radialGradient id="tablut-glow"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient>
<g id="tablut-a"><circle cx="1.5" cy="2.5" r="10" fill="#000" opacity=".45"/><circle r="10" fill="url(#tablut-d)"/><circle r="5.5" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="1.5"/></g>
<g id="tablut-dd"><circle cx="1.5" cy="2.5" r="10" fill="#000" opacity=".4"/><circle r="10" fill="url(#tablut-l)"/><circle r="5.5" fill="none" stroke="#9d927a" stroke-opacity=".6" stroke-width="1.5"/></g>
</defs>
<rect width="320" height="200" fill="url(#tablut-bg)"/>
<path d="M-20 40Q80 0 170 30T340 20L340 60Q250 70 170 56T-20 80Z" fill="url(#tablut-aur)"/>
<g fill="#cfe0ff" opacity=".7"><circle cx="30" cy="20" r="1"/><circle cx="290" cy="30" r="1.2"/><circle cx="250" cy="12" r=".8"/><circle cx="70" cy="60" r=".8"/></g>
<g transform="translate(160 122) scale(.8 .44) rotate(45) translate(-143 -92)"><rect x="38" y="-17" width="244" height="244" rx="8" fill="#3a220b" transform="rotate(0)"/>
<rect x="43" y="-12" width="234" height="234" fill="url(#tablut-sq)" transform="translate(-4 -4)"/>
<rect x="134" y="83" width="26" height="26" fill="#a8783e" transform="translate(-4 -4)"/>
<use href="#tablut-dd" x="117" y="92"/><use href="#tablut-dd" x="169" y="92"/><use href="#tablut-dd" x="143" y="66"/><use href="#tablut-dd" x="143" y="118"/><use href="#tablut-dd" x="195" y="92"/>
<use href="#tablut-a" x="91" y="92"/><use href="#tablut-a" x="65" y="66"/><use href="#tablut-a" x="65" y="118"/><use href="#tablut-a" x="143" y="40"/><use href="#tablut-a" x="117" y="14"/><use href="#tablut-a" x="169" y="14"/>
<use href="#tablut-a" x="247" y="92"/><use href="#tablut-a" x="221" y="66"/><use href="#tablut-a" x="247" y="144"/><use href="#tablut-a" x="143" y="170"/><use href="#tablut-a" x="117" y="196"/><use href="#tablut-a" x="195" y="170"/>
<path d="M195 92H262" stroke="#ffcf5a" stroke-width="3" stroke-dasharray="3 6" opacity=".8"/></g><circle cx="160" cy="118" r="46" fill="url(#tablut-glow)"/><g transform="translate(160 112) scale(1.2)">
<circle cx="2" cy="3.5" r="14" fill="#000" opacity=".5"/>
<circle r="14" fill="url(#tablut-k)"/>
<path d="M-8 4L-9 -6L-4 -1L0 -9L4 -1L9 -6L8 4Z" fill="#7a4300"/>
</g>
</svg>`,
  desc: 'Shimol o\'yini: qirol chetga qochadi, hujumchilar uni qamaydi.',
  rules: '9×9 taxta. Markazdagi taxtda qirol (oltin toj belgili tosh) va 8 ta himoyachi (oq), chetlarda 16 ta hujumchi (qora). Hujumchilar birinchi yuradi.\nBarcha toshlar (qirol ham) to\'g\'ri chiziq bo\'ylab istalgancha bo\'sh katak yuradi, boshqa toshlardan sakrab o\'tolmaydi. Taxt katagiga faqat qirol to\'xtay oladi (bo\'sh taxt ustidan o\'tish mumkin).\nQisish: raqib toshini ikki tomondan (chiziq bo\'ylab) o\'z toshingiz bilan qissangiz — u olinadi. Bo\'sh taxt ham qisuvchi vazifasini bajaradi. Qirol ham qisishda qatnashadi.\nQirol taxtda yoki unga qo\'shni katakda bo\'lsa, to\'rt tomondan (hujumchilar yoki taxt bilan) o\'ralganda; boshqa joyda esa ikki hujumchi orasida qisilganda qo\'lga olinadi.\nQirol taxtaning istalgan chetiga yetsa — himoyachilar yutadi. Qirol qo\'lga olinsa — hujumchilar yutadi. Yura olmagan tomon yutqazadi. 150 yurishdan keyin — durang.\nQirol bir yurishda yeta oladigan chet kataklari oltin rangda yonib turadi — hujumchilar, ularni yoping!\nBoshqaruv: toshni bosing, so\'ng nuqtali katakni bosing.\nRejimlar: siz himoyachilar yoki hujumchilar bo\'lib kompyuterga qarshi, yoki ikki kishi.',
  start(root, ctx) {
    const N = 9, TH = 40;
    const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let b, turn, over, mode = 'def', sel = -1, busy = false, plies, last = null, lastCaps = [], gen = 0;

    root.classList.add('g-tablut');
    root.append(U.el('style', { text: `
.g-tablut{--cs:min(8.8vw,50px)}
.g-tablut .frame{position:relative;padding:calc(var(--cs)*.3);border-radius:14px;background:linear-gradient(145deg,#6e4421,#3f240c);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.22),inset 0 -2px 5px rgba(0,0,0,.5)}
.g-tablut .tb{position:relative;display:grid;grid-template-columns:repeat(9,var(--cs));grid-auto-rows:var(--cs);gap:2px;padding:2px;background:#4a2e12;border-radius:4px;box-shadow:0 0 0 2px #2e1a07,0 2px 8px rgba(0,0,0,.5)}
.g-tablut .sq{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:3px;background:linear-gradient(135deg,#d8b98a,#c8a36e)}
.g-tablut .sq.edge{background:linear-gradient(135deg,#bf9a66,#a98250)}
.g-tablut .sq.camp{background:linear-gradient(135deg,#a37543,#8c6136)}
.g-tablut .sq.throne{background:radial-gradient(circle,#e7c37a 0,#b58a45 70%);box-shadow:inset 0 0 0 2px #6e4421}
.g-tablut .sq.throne::after{content:"✦";position:absolute;color:rgba(80,45,10,.45);font-size:calc(var(--cs)*.6);line-height:1;pointer-events:none}
.g-tablut .sq::before{content:"";position:absolute;inset:0;border-radius:3px;pointer-events:none}
.g-tablut .sq.last::before{background:rgba(255,206,64,.45)}
.g-tablut .sq.sel::before{background:rgba(90,209,166,.55)}
.g-tablut .sq.esc::before{box-shadow:inset 0 0 0 2px rgba(255,200,60,.95),inset 0 0 14px rgba(255,200,60,.7);animation:pulse 1.1s ease-in-out infinite}
.g-tablut .sq.hint .dot{position:absolute;z-index:3;width:28%;height:28%;border-radius:50%;background:rgba(30,120,85,.8);box-shadow:0 0 8px rgba(90,209,166,.8);pointer-events:none;animation:pop .2s var(--ease) both}
.g-tablut .sq.hint:hover::before{background:rgba(90,209,166,.3)}
.g-tablut .sq.capx .x{position:absolute;z-index:3;color:rgba(200,30,30,.85);font-weight:900;font-size:calc(var(--cs)*.55);line-height:1;animation:pop .3s var(--ease) both;pointer-events:none}
.g-tablut .pc{position:relative;z-index:2;width:76%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;pointer-events:none;transition:transform .15s var(--ease)}
.g-tablut .pc.att{background:radial-gradient(circle at 35% 30%,#5d6275,#1d2030 60%,#0b0c12);box-shadow:0 3px 0 #05060a,0 5px 9px rgba(0,0,0,.55),inset 0 2px 3px rgba(255,255,255,.2)}
.g-tablut .pc.def{background:radial-gradient(circle at 35% 30%,#ffffff,#ece6d6 55%,#bfb398);box-shadow:0 3px 0 #9a8e72,0 5px 9px rgba(0,0,0,.5),inset 0 2px 3px #fff}
.g-tablut .pc.king{width:86%;background:radial-gradient(circle at 35% 30%,#fff0bf,#ffc24d 50%,#c47f12);box-shadow:0 3px 0 #8a5608,0 6px 12px rgba(0,0,0,.55),0 0 14px rgba(255,190,70,.5),inset 0 2px 3px rgba(255,255,255,.7)}
.g-tablut .pc::before{content:"";position:absolute;inset:20%;border-radius:50%;border:2px solid rgba(0,0,0,.15)}
.g-tablut .pc.att::before{border-color:rgba(255,255,255,.12)}
.g-tablut .pc .icon{position:relative;width:60%;height:60%;color:#7a4300;filter:drop-shadow(0 1px 0 rgba(255,255,255,.55))}
.g-tablut .pc .icon svg{width:100%;height:100%}
.g-tablut .seg .icon,.g-tablut .btn .icon{width:16px;height:16px}
.g-tablut .lbl{display:inline-flex;align-items:center;gap:4px}.g-tablut .lbl .icon{width:14px;height:14px}
.g-tablut .pc b{position:relative;font-size:calc(var(--cs)*.46);line-height:1;color:#6a3d00;text-shadow:0 1px 0 rgba(255,255,255,.5);font-family:"Segoe UI Symbol","DejaVu Sans",serif}
.g-tablut .sq.sel .pc{transform:translateY(-3px) scale(1.08);box-shadow:0 0 0 3px #5ad1a6,0 8px 14px rgba(0,0,0,.55)}
.g-tablut .sq.can:hover .pc{transform:translateY(-2px)}
.g-tablut .pc.taken{animation:pulse .5s ease-in-out infinite;box-shadow:0 0 0 4px rgba(255,107,107,.95),0 6px 12px rgba(0,0,0,.55)}
` }));

    const modeSeg = U.seg([['def', [U.icon('gi:checked-shield'), ' Himoya']], ['att', [U.icon('gi:crossed-swords'), ' Hujum']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], mode, v => { mode = v; reset(); });
    const sb = U.scoreboard();
    const boardEl = U.el('div', { class: 'tb' });
    const frame = U.el('div', { class: 'frame' }, [boardEl]);
    const hint = U.el('div', { class: 'hint-text' });
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, frame, hint);
    const CAMPS = new Set([[0, 3], [0, 4], [0, 5], [1, 4], [8, 3], [8, 4], [8, 5], [7, 4], [3, 0], [4, 0], [5, 0], [4, 1], [3, 8], [4, 8], [5, 8], [4, 7]].map(([r, c]) => r * N + c));

    const inb = (r, c) => r >= 0 && r < N && c >= 0 && c < N;
    const side = v => v === 1 ? 'att' : v ? 'def' : null;
    const aiSide = () => mode === 'def' ? 'att' : mode === 'att' ? 'def' : null;
    const isEdge = i => { const r = Math.floor(i / N), c = i % N; return r === 0 || c === 0 || r === N - 1 || c === N - 1; };
    const nearThrone = i => i === TH || i === TH - 1 || i === TH + 1 || i === TH - N || i === TH + N;

    function moves(s, sd) {
      const out = [];
      for (let i = 0; i < N * N; i++) if (side(s[i]) === sd) {
        const r = Math.floor(i / N), c = i % N;
        for (const [dr, dc] of DIRS) {
          let rr = r + dr, cc = c + dc;
          while (inb(rr, cc)) {
            const t = rr * N + cc;
            if (s[t]) break;
            if (t !== TH || s[i] === 3) out.push([i, t]);
            rr += dr; cc += dc;
          }
        }
      }
      return out;
    }
    // apply move; returns {s, caps, kingTaken}
    function apply(s, f, t) {
      const n = s.slice(), p = n[f]; n[f] = 0; n[t] = p;
      const sd = side(p), r = Math.floor(t / N), c = t % N, caps = [];
      const hostileTo = (k, victimSide) => {
        if (k === TH && !n[TH]) return true;
        if (victimSide === 'def') return n[k] === 1;
        return n[k] === 2 || n[k] === 3;
      };
      let kingTaken = false;
      for (const [dr, dc] of DIRS) {
        const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (!inb(r1, c1)) continue;
        const k1 = r1 * N + c1, v = n[k1];
        if (!v || side(v) === sd) continue;
        if (v === 3) {
          // king capture attempt (only by attackers)
          const kr = r1, kc = c1;
          const around = DIRS.map(([a, z]) => inb(kr + a, kc + z) ? (kr + a) * N + kc + z : -1);
          if (nearThrone(k1)) {
            if (around.every(k => k >= 0 && (n[k] === 1 || k === TH))) kingTaken = true;
          } else if (inb(r2, c2) && (n[r2 * N + c2] === 1 || (r2 * N + c2 === TH && !n[TH]))) kingTaken = true;
          continue;
        }
        if (!inb(r2, c2)) continue;
        if (hostileTo(r2 * N + c2, side(v))) caps.push(k1);
      }
      for (const k of caps) n[k] = 0;
      return { s: n, caps, kingTaken };
    }
    const kingPos = s => s.indexOf(3);
    function clearLines(s, k) {
      const r = Math.floor(k / N), c = k % N; let cnt = 0;
      for (const [dr, dc] of DIRS) {
        let rr = r + dr, cc = c + dc, ok = true;
        while (inb(rr, cc)) { if (s[rr * N + cc]) { ok = false; break; } rr += dr; cc += dc; }
        if (ok && !(rr - dr === r && cc - dc === c)) cnt++;
      }
      return cnt;
    }
    function evalDef(s) {
      const k = kingPos(s); if (k < 0) return -1e5; if (isEdge(k)) return 1e5;
      let att = 0, def = 0; for (const v of s) { if (v === 1) att++; else if (v === 2) def++; }
      let v = def * 14 - att * 10;
      const cl = clearLines(s, k);
      v += cl >= 2 ? 400 : cl * 60;
      const r = Math.floor(k / N), c = k % N;
      v -= Math.min(r, c, N - 1 - r, N - 1 - c) * 4;
      for (const [dr, dc] of DIRS) if (inb(r + dr, c + dc) && s[(r + dr) * N + c + dc] === 1) v -= 9;
      return v;
    }
    function terminal(res, sd) { // after a move by sd
      if (res.kingTaken) return 'att';
      const k = kingPos(res.s); if (k >= 0 && isEdge(k)) return 'def';
      return null;
    }
    function aiPick(sd) {
      const op = sd === 'att' ? 'def' : 'att', sign = sd === 'def' ? 1 : -1;
      let best = -Infinity, pick = null;
      for (const [f, t] of moves(b, sd)) {
        const r1 = apply(b, f, t);
        const term = terminal(r1, sd);
        let val;
        if (term === sd) return [f, t];
        const rep = moves(r1.s, op);
        if (!rep.length) val = 1e6;
        else {
          let worst = Infinity;
          for (const [f2, t2] of rep) {
            const r2 = apply(r1.s, f2, t2);
            const tm = terminal(r2, op);
            const v = tm === op ? -1e6 : sign * evalDef(r2.s);
            if (v < worst) worst = v;
            if (worst <= best) break;
          }
          val = worst;
        }
        val += Math.random() * 3;
        if (val > best) { best = val; pick = [f, t]; }
      }
      return pick;
    }

    function reset() {
      b = Array(N * N).fill(0);
      b[TH] = 3;
      for (const [r, c] of [[2, 4], [3, 4], [5, 4], [6, 4], [4, 2], [4, 3], [4, 5], [4, 6]]) b[r * N + c] = 2;
      for (const k of CAMPS) b[k] = 1;
      turn = 'att'; over = false; sel = -1; busy = false; plies = 0; last = null; lastCaps = []; gen++;
      render(); upd(); maybeAI();
    }
    const nm = sd => sd === 'att' ? 'Hujumchilar (qora)' : 'Himoyachilar (oq)';
    const me = () => mode === 'def' ? 'def' : mode === 'att' ? 'att' : null;
    function upd() {
      const cnt = v => b.filter(x => x === v).length;
      const who = sd => me() ? (me() === sd ? 'Siz ' : 'Kompyuter ') : (sd === 'att' ? 'Hujum ' : 'Himoya ');
      sb.set([
        { label: U.el('span', { class: 'lbl' }, [who('att'), U.icon('gi:crossed-swords')]), value: cnt(1), cls: 'p3', active: !over && turn === 'att' },
        { label: 'Yurish', value: plies },
        { label: U.el('span', { class: 'lbl' }, [who('def'), U.icon('gi:checked-shield')]), value: cnt(2), cls: 'p1', active: !over && turn === 'def' },
      ]);
      if (over) { hint.textContent = 'Yangi o\'yin uchun «Yangi o\'yin» tugmasini bosing'; return; }
      if (aiSide() === turn) { ctx.status('Kompyuter o\'ylayapti…'); hint.textContent = ''; return; }
      ctx.status((aiSide() ? 'Sizning navbatingiz — ' : 'Navbat: ') + nm(turn));
      hint.textContent = turn === 'def' ? 'Qirolni taxtaning istalgan chetiga olib chiqing' : 'Qirolni o\'rab oling va oltin rangli chiqish yo\'llarini yoping';
    }
    function end(w, why, anim) {
      over = true; sel = -1; render(anim); upd();
      if (!w) return ctx.draw('Durang! ' + why + '');
      const m = me();
      if (!m) ctx.win(nm(w) + ' yutdi! ' + why);
      else if (m === w) ctx.win('Siz yutdingiz! ' + why);
      else ctx.lose('Kompyuter yutdi. ' + why);
    }
    function doMove(f, t) {
      const prev = b;
      const r = apply(b, f, t); b = r.s; last = [f, t]; lastCaps = r.caps.slice(); sel = -1; plies++;
      const ghosts = r.caps.map(k => [k, prev[k]]);
      ctx.sound(r.caps.length || r.kingTaken ? 'capture' : aiSide() === turn ? 'move' : 'place');
      const anim = { f, t, ghosts };
      if (r.kingTaken) { anim.kingAt = kingPos(b); return end('att', '(qirol qo\'lga olindi)', anim); }
      const k = kingPos(b);
      if (isEdge(k)) return end('def', '(qirol chetga qochdi)', anim);
      turn = turn === 'att' ? 'def' : 'att';
      if (!moves(b, turn).length) return end(turn === 'att' ? 'def' : 'att', '(raqib yura olmaydi)', anim);
      if (plies >= 150) return end(null, '(150 yurish)', anim);
      render(anim); upd(); maybeAI();
    }
    function maybeAI() {
      if (over || aiSide() !== turn) return;
      busy = true; const g0 = gen;
      ctx.after(() => { if (g0 !== gen) return; busy = false; const m = aiPick(turn); doMove(m[0], m[1]); }, 480);
    }
    function click(i) {
      if (over || busy || aiSide() === turn) return;
      if (side(b[i]) === turn) { if (!moves(b, turn).some(([f]) => f === i)) { ctx.sound('error'); sel = -1; render(); return; } sel = sel === i ? -1 : i; ctx.sound('click'); render(); return; }
      if (sel >= 0 && moves(b, turn).some(([f, t]) => f === sel && t === i)) return doMove(sel, i);
      if (sel >= 0) { sel = -1; render(); }
    }
    const pieceEl = v => U.el('div', { class: 'pc ' + (v === 1 ? 'att' : v === 2 ? 'def' : 'def king') }, v === 3 ? [U.icon('gi:crown')] : []);
    function render(anim) {
      boardEl.innerHTML = '';
      const ts = sel >= 0 ? moves(b, turn).filter(([f]) => f === sel).map(m => m[1]) : [];
      const k0 = kingPos(b);
      const esc = new Set(!over && k0 >= 0 ? moves(b, 'def').filter(([f, t]) => f === k0 && isEdge(t)).map(m => m[1]) : []);
      const myTurn = !over && !busy && aiSide() !== turn;
      const cells = [];
      for (let i = 0; i < N * N; i++) {
        let cls = 'sq' + (i === TH ? ' throne' : CAMPS.has(i) ? ' camp' : isEdge(i) ? ' edge' : '');
        if (last && last.includes(i)) cls += ' last';
        if (i === sel) cls += ' sel';
        if (ts.includes(i)) cls += ' hint';
        if (esc.has(i)) cls += ' esc';
        if (myTurn && side(b[i]) === turn) cls += ' can';
        const cell = U.el('div', { class: cls, onclick: () => click(i) });
        if (b[i]) cell.append(pieceEl(b[i]));
        if (ts.includes(i)) cell.append(U.el('span', { class: 'dot' }));
        boardEl.append(cell); cells[i] = cell;
      }
      if (anim && cells[anim.t]) {
        const pc = cells[anim.t].querySelector('.pc');
        const cs = cells[0].getBoundingClientRect().width + 2;
        const dx = (anim.f % N - anim.t % N) * cs, dy = (Math.floor(anim.f / N) - Math.floor(anim.t / N)) * cs;
        if (pc && pc.animate && (dx || dy)) { cells[anim.t].style.zIndex = 4; pc.animate([{ transform: `translate(${dx}px,${dy}px) scale(1.1)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
        for (const [q, v] of anim.ghosts || []) {
          const gh = pieceEl(v); gh.style.position = 'absolute';
          cells[q].classList.add('capx'); cells[q].append(gh, U.el('span', { class: 'x', text: '✕' }));
          if (gh.animate) gh.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.3) translateY(-16px)' }], { duration: 420, delay: 200, easing: 'ease-in', fill: 'forwards' });
        }
        if (anim.kingAt != null && cells[anim.kingAt]) { const kp = cells[anim.kingAt].querySelector('.pc'); if (kp) kp.classList.add('taken'); }
      } else for (const q of lastCaps) if (cells[q] && !b[q]) { cells[q].classList.add('capx'); cells[q].append(U.el('span', { class: 'x', text: '✕' })); }
    }
    reset();
  },
});
