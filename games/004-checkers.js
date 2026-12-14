GAMES.register({
  n: 4,
  id: 'checkers',
  name: 'Shashka',
  cat: 'stol',
  icon: 'gi:empty-chessboard',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="checkers-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1630"/><stop offset="1" stop-color="#0e0c1c"/></linearGradient>
<pattern id="checkers-sq" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#e8cfa0"/><rect width="40" height="40" fill="#7e4d26"/><rect x="40" y="40" width="40" height="40" fill="#7e4d26"/></pattern>
<linearGradient id="checkers-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0c1c" stop-opacity=".95"/><stop offset=".45" stop-color="#0e0c1c" stop-opacity="0"/></linearGradient>
<radialGradient id="checkers-l" cx="35%" cy="30%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#efe3c6"/><stop offset="1" stop-color="#c2ad80"/></radialGradient>
<radialGradient id="checkers-d" cx="35%" cy="30%"><stop offset="0" stop-color="#7a5a50"/><stop offset=".6" stop-color="#3a2722"/><stop offset="1" stop-color="#170e0b"/></radialGradient>
<linearGradient id="checkers-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e09a1e"/></linearGradient>
</defs>
<rect width="320" height="200" fill="url(#checkers-bg)"/>
<path d="M-40 200L70 92L250 92L360 200Z" fill="#4a2c12"/>
<g transform="matrix(1 0 -1.02 1 0 0)"><rect x="160" y="96" width="260" height="104" fill="url(#checkers-sq)" transform="translate(0 0)"/></g>
<rect y="92" width="320" height="108" fill="url(#checkers-fade)"/>
<g transform="translate(150 162)">
<ellipse cx="0" cy="10" rx="40" ry="12" fill="#000" opacity=".4"/>
<path d="M-34 0v9a34 13 0 0 0 68 0v-9Z" fill="#1a0f0c"/>
<ellipse rx="34" ry="13" fill="url(#checkers-d)" transform="rotate(-8)" opacity=".85"/>
<ellipse rx="20" ry="7" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>
</g>
<path d="M70 150Q140 20 238 140" stroke="#ffd27a" stroke-width="2.5" stroke-dasharray="3 7" fill="none" stroke-linecap="round" opacity=".8"/>
<g transform="translate(208 86) rotate(14)">
<ellipse cx="-8" cy="62" rx="34" ry="10" fill="#000" opacity=".3"/>
<path d="M-32 6v10a32 12 0 0 0 64 0v-10Z" fill="#a8946c"/>
<ellipse cy="6" rx="32" ry="12" fill="url(#checkers-l)"/>
<path d="M-32 -6v10a32 12 0 0 0 64 0v-10Z" fill="#b9a57d"/>
<ellipse cy="-6" rx="32" ry="12" fill="url(#checkers-l)"/>
<ellipse cy="-6" rx="20" ry="7" fill="none" stroke="#a48a5c" stroke-width="2"/>
<path d="M-14 -8L-16 -24L-7 -15L0 -28L7 -15L16 -24L14 -8Z" fill="url(#checkers-gold)" stroke="#9a6410" stroke-width="1"/>
<circle cy="-29" r="2.5" fill="#ffefc0"/>
</g>
<g fill="#ffd27a"><circle cx="112" cy="70" r="2"/><circle cx="262" cy="58" r="1.6"/><circle cx="240" cy="40" r="2.4" opacity=".7"/><circle cx="88" cy="104" r="1.4"/></g>
</svg>`,
  desc: 'Rus shashkasi: majburiy urish, ketma-ket urish va damka.',
  rules: '8×8 taxtaning faqat qora kataklarida o\'ynaladi. Har tomonda 12 tadan tosh, oqlar birinchi yuradi.\nOddiy tosh oldinga diagonal bo\'yicha bir katak yuradi.\nUrish majburiy: raqib toshidan sakrab o\'tib, orqasidagi bo\'sh katakka tushasiz. Oddiy tosh orqaga ham ura oladi. Urishi shart bo\'lgan toshlar yashil halqa bilan ko\'rsatiladi.\nUrishdan keyin yana urish imkoni bo\'lsa — davom etish shart (ketma-ket urish). Urilgan toshlar yurish oxirida olinadi, bitta toshni ikki marta urib bo\'lmaydi.\nOxirgi qatorga yetgan tosh damka (toj belgili tosh) bo\'ladi. Damka diagonal bo\'yicha istalgancha uzoq yuradi va uzoqdan uradi. Urish paytida oxirgi qatorga yetsangiz, damka sifatida urishni davom ettirasiz.\nRaqibni barcha toshidan yoki yurish imkonidan mahrum qilgan yutadi. Ketma-ket 30 ta urishsiz damka yurishi bo\'lsa — durang.\nBoshqaruv: toshni bosing, so\'ng nuqtali katakni bosing. Ketma-ket urishda har bir qo\'nish katagini navbat bilan bosing.\nRejimlar: kompyuterga qarshi (siz oq) yoki bitta qurilmada ikki kishi.',
  start(root, ctx) {
    const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    let bd, side, over, vsAI = true, sel = null, path = [], legal = [], quiet = 0, lastMove = null, busy = false, gen = 0, plies = 0;
    const tally = { w: 0, b: 0, d: 0 };
    const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    const own = (v, s) => v * s > 0;

    root.classList.add('g-checkers');
    root.append(U.el('style', { text: `
.g-checkers{--cs:min(10.6vw,58px)}
.g-checkers .frame{position:relative;padding:calc(var(--cs)*.18);border-radius:14px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -2px 5px rgba(0,0,0,.45)}
.g-checkers .cb{display:grid;grid-template-columns:repeat(8,var(--cs));grid-auto-rows:var(--cs);border-radius:4px;overflow:hidden;box-shadow:0 0 0 2px #3a220b,0 2px 6px rgba(0,0,0,.5)}
.g-checkers .sq{position:relative;display:flex;align-items:center;justify-content:center}
.g-checkers .sq.l{background:linear-gradient(135deg,#f1ddb8,#e4c695)}
.g-checkers .sq.d{background:linear-gradient(135deg,#9a6535,#83532a);cursor:pointer}
.g-checkers .sq::before{content:"";position:absolute;inset:0;pointer-events:none}
.g-checkers .sq.last::before{background:rgba(255,206,64,.32)}
.g-checkers .sq.trail::before{background:rgba(255,206,64,.22)}
.g-checkers .sq.sel::before{background:rgba(90,209,166,.45)}
.g-checkers .sq.hint::after{content:"";position:absolute;z-index:3;width:30%;height:30%;border-radius:50%;background:rgba(90,209,166,.9);box-shadow:0 0 12px rgba(90,209,166,.9);pointer-events:none;animation:pop .25s var(--ease) both}
.g-checkers .sq.hint:hover::before{background:rgba(90,209,166,.3)}
.g-checkers .pc{position:relative;z-index:2;width:78%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;pointer-events:none;transition:transform .15s var(--ease),opacity .2s}
.g-checkers .pc.light{background:radial-gradient(circle at 35% 30%,#fffdf6,#f0e6cf 55%,#c9b892);box-shadow:0 4px 0 #a8946c,0 6px 10px rgba(0,0,0,.55),inset 0 2px 3px #fff}
.g-checkers .pc.dark{background:radial-gradient(circle at 35% 30%,#6b5048,#3a2722 55%,#1b110e);box-shadow:0 4px 0 #120a08,0 6px 10px rgba(0,0,0,.6),inset 0 2px 3px rgba(255,255,255,.18)}
.g-checkers .pc::before{content:"";position:absolute;inset:16%;border-radius:50%;border:2px solid rgba(0,0,0,.18);box-shadow:inset 0 0 0 3px rgba(255,255,255,.08)}
.g-checkers .pc.light::before{border-color:rgba(140,115,70,.55)}
.g-checkers .pc.dark::before{border-color:rgba(255,255,255,.16)}
.g-checkers .pc .icon{position:relative;width:52%;height:52%;color:#ffbf4d;filter:drop-shadow(0 1px 0 rgba(120,60,0,.9)) drop-shadow(0 2px 2px rgba(0,0,0,.5))}
.g-checkers .pc .icon svg{width:100%;height:100%}
.g-checkers .seg .icon,.g-checkers .btn .icon{width:16px;height:16px}
.g-checkers .pc.sel{transform:translateY(-4px) scale(1.06)}
.g-checkers .sq.sel .pc{box-shadow:0 0 0 3px #5ad1a6,0 8px 14px rgba(0,0,0,.55)}
.g-checkers .pc.ghost{opacity:.35;filter:grayscale(.5)}
.g-checkers .sq.must .pc{animation:ckMust 1.1s ease-in-out infinite}
@keyframes ckMust{50%{box-shadow:0 0 0 4px rgba(90,209,166,.85),0 6px 10px rgba(0,0,0,.55)}}
.g-checkers .sq.can{cursor:pointer}
.g-checkers .sq.can:hover .pc{transform:translateY(-2px)}
.g-checkers .co{position:absolute;z-index:1;font-size:calc(var(--cs)*.19);font-weight:800;line-height:1;pointer-events:none;color:rgba(241,221,184,.75)}
.g-checkers .co.r{left:3px;top:3px}.g-checkers .co.f{right:3px;bottom:2px}
.g-checkers .sq.l .co{color:#a26d3c}
.g-checkers .boom{position:absolute;z-index:4;inset:11%;border-radius:50%;pointer-events:none}
` }));

    const mode = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; tally.w = tally.b = tally.d = 0; reset(); });
    const sb = U.scoreboard();
    const boardEl = U.el('div', { class: 'cb' });
    const frame = U.el('div', { class: 'frame' }, [boardEl]);
    const hint = U.el('div', { class: 'hint-text' });
    root.append(U.el('div', { class: 'toolbar' }, [mode, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, frame, hint);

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
      side = 1; over = false; sel = null; path = []; quiet = 0; plies = 0; lastMove = null; busy = false; gen++;
      legal = genMoves(bd, side); render(); upd();
    }
    const name = s => s === 1 ? 'Oqlar' : 'Qoralar';
    const count = s => bd.filter(v => own(v, s)).length;
    function drawScore() {
      sb.set([
        { label: vsAI ? 'Siz · oq' : 'Oqlar', value: count(1), cls: 'p1', active: !over && side === 1 },
        { label: 'Hisob', value: tally.w + ' : ' + tally.b },
        { label: vsAI ? 'Kompyuter · qora' : 'Qoralar', value: count(-1), cls: 'p2', active: !over && side === -1 },
      ]);
    }
    function upd() {
      drawScore();
      if (over) { hint.textContent = `O'yin ${Math.ceil(plies / 2)} yurishda tugadi. Yangi o'yin uchun «Yangi o'yin» tugmasini bosing`; return; }
      const must = legal.length && legal[0].caps.length;
      if (vsAI && side === -1) { ctx.status('Kompyuter o\'ylayapti…'); hint.textContent = ''; return; }
      ctx.status((vsAI ? 'Sizning navbatingiz (oq)' : 'Navbat: ' + name(side)) + (must ? ' — urish majburiy!' : ''));
      hint.textContent = (plies ? `${Math.floor(plies / 2) + 1}-yurish · ` : '') + (quiet >= 10 ? `urishsiz damka yurishlari: ${quiet}/30 · ` : '') + (path.length > 1 ? 'Ketma-ket urish: keyingi qo\'nish katagini bosing' : must ? 'Yashil halqali toshlardan biri bilan urishingiz shart' : 'Toshni tanlang, so\'ng nuqtali katakka bosing');
    }
    function commit(m, byAI) {
      const moved = bd[m.path[0]];
      const capVals = m.caps.map(c => bd[c]);
      const animPath = byAI ? m.path : m.path.slice(-2);
      bd = apply(bd, m); lastMove = m; plies++;
      if (m.caps.length || Math.abs(moved) === 1) quiet = 0; else quiet++;
      const promoted = Math.abs(moved) === 1 && Math.abs(bd[m.path[m.path.length - 1]]) === 2;
      side = -side; sel = null; path = [];
      legal = genMoves(bd, side);
      ctx.sound(m.caps.length ? 'capture' : byAI ? 'move' : 'place');
      if (promoted) ctx.after(() => ctx.sound('coin'), 260);
      render({ path: animPath, caps: m.caps, capVals, byAI });
      if (!legal.length) {
        over = true;
        const winner = -side;
        tally[winner === 1 ? 'w' : 'b']++;
        const why = count(side) ? 'raqibda yurish qolmadi' : 'raqibning barcha toshi urildi';
        const tail = ` (${why}, ${Math.ceil(plies / 2)}-yurish)`;
        if (vsAI) winner === 1 ? ctx.win('Siz yutdingiz!' + tail) : ctx.lose('Kompyuter yutdi' + tail);
        else ctx.win(name(winner) + ' yutdi!' + tail);
      } else if (quiet >= 30) { over = true; tally.d++; ctx.draw('Durang! 30 yurish davomida urish bo\'lmadi'); }
      upd();
      if (!over && vsAI && side === -1) {
        busy = true; const g0 = gen;
        ctx.after(() => { if (g0 !== gen) return; const m2 = aiPick(); busy = false; commit(m2, true); }, 300 + animPath.length * 160);
      }
    }
    const candidates = () => legal.filter(m => path.every((p, k) => m.path[k] === p));
    function click(i) {
      if (over || busy || (vsAI && side === -1)) return;
      if (sel !== null) {
        const nexts = candidates().filter(m => m.path.length > path.length).map(m => m.path[path.length]);
        if (nexts.includes(i)) {
          path.push(i);
          const done = candidates().find(m => m.path.length === path.length);
          if (done) { commit(done, false); return; }
          ctx.sound('capture'); render({ path: path.slice(-2) }); upd(); return;
        }
        if (path.length > 1) { ctx.sound('error'); return; } // mid-capture: must continue
        sel = null; path = [];
      }
      if (own(bd[i], side) && legal.some(m => m.path[0] === i)) { sel = i; path = [i]; ctx.sound('click'); }
      else if (own(bd[i], side)) { ctx.sound('error'); frame.classList.remove('shake'); void frame.offsetWidth; frame.classList.add('shake'); }
      render(); upd();
    }
    const pieceEl = v => U.el('div', { class: 'pc ' + (v > 0 ? 'light' : 'dark') }, Math.abs(v) === 2 ? [U.icon('gi:queen-crown')] : []);
    function render(anim) {
      boardEl.innerHTML = '';
      const cand = sel !== null ? candidates() : [];
      const capsSoFar = sel !== null && cand.length ? cand[0].caps.slice(0, path.length - 1) : [];
      const nexts = cand.filter(m => m.path.length > path.length).map(m => m.path[path.length]);
      const myTurn = !over && !busy && !(vsAI && side === -1);
      const froms = new Set(myTurn ? legal.map(m => m.path[0]) : []);
      const must = legal.length && legal[0].caps.length;
      const cur = sel !== null ? path[path.length - 1] : null;
      const cells = [];
      for (let i = 0; i < 64; i++) {
        const r = i >> 3, c = i & 7, dark = (r + c) % 2 === 1;
        let cls = 'sq ' + (dark ? 'd' : 'l');
        if (lastMove && sel === null && (i === lastMove.path[0] || i === lastMove.path[lastMove.path.length - 1])) cls += ' last';
        else if (lastMove && sel === null && lastMove.path.includes(i)) cls += ' trail';
        if (sel !== null && i === cur) cls += ' sel';
        if (sel !== null && path.includes(i) && i !== cur) cls += ' trail';
        if (nexts.includes(i)) cls += ' hint';
        if (sel === null && froms.has(i)) cls += ' can' + (must ? ' must' : '');
        const cell = U.el('div', { class: cls, onclick: () => click(i) });
        let v = bd[i];
        if (sel !== null && i === sel && path.length > 1) v = 0;
        if (sel !== null && i === cur && path.length > 1) {
          v = bd[sel];
          if (Math.abs(v) === 1 && path.some((p, k) => k > 0 && (p >> 3) === promoRow(Math.sign(v)))) v *= 2;
        }
        if (v) { const pe = pieceEl(v); if (capsSoFar.includes(i)) pe.classList.add('ghost'); if (sel !== null && i === cur) pe.classList.add('sel'); cell.append(pe); }
        if (c === 0) cell.append(U.el('span', { class: 'co r', text: 8 - r }));
        if (r === 7) cell.append(U.el('span', { class: 'co f', text: 'abcdefgh'[c] }));
        boardEl.append(cell); cells[i] = cell;
      }
      if (anim && anim.path && boardEl.animate) {
        const p = anim.path, end = p[p.length - 1], pc = cells[end].querySelector('.pc');
        const cs = cells[0].getBoundingClientRect().width;
        if (pc && pc.animate) {
          const hop = anim.byAI ? 230 : 200;
          const kf = p.map(q => ({ transform: `translate(${((q & 7) - (end & 7)) * cs}px,${((q >> 3) - (end >> 3)) * cs}px) scale(${q === end ? 1 : 1.12})` }));
          pc.style.zIndex = 5; cells[end].style.zIndex = 5;
          pc.animate(kf, { duration: hop * (p.length - 1), easing: 'cubic-bezier(.3,.7,.3,1)' }).onfinish = () => { cells[end].style.zIndex = ''; };
          (anim.caps || []).forEach((q, k) => {
            if (anim.capVals && anim.capVals[k]) {
              const gh = pieceEl(anim.capVals[k]); gh.style.cssText = 'position:absolute;left:11%;top:11%';
              cells[q].append(gh);
              const delay = anim.byAI ? hop * (k + 1) * .85 : 0;
              gh.animate([{ opacity: anim.byAI ? 1 : .35, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.4) rotate(40deg)' }], { duration: 320, delay, easing: 'ease-in', fill: 'forwards' });
            }
          });
        }
      }
    }
    reset();
  },
});
