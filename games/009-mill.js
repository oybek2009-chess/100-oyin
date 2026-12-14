GAMES.register({
  n: 9,
  id: 'mill',
  name: 'Tegirmon',
  cat: 'stol',
  icon: 'gi:windmill',
  players: '1–2 kishi',
  desc: 'To\'qqiz tosh: tegirmon yasab, raqib toshlarini oling.',
  rules: 'Har bir o\'yinchida 9 ta tosh. Oqlar birinchi yuradi.\nQo\'yish bosqichi: navbat bilan toshlarni bo\'sh nuqtalarga qo\'yasiz.\nYurish bosqichi: barcha toshlar qo\'yilgach, o\'z toshingizni chiziq bo\'ylab qo\'shni bo\'sh nuqtaga surasiz.\nUchish: faqat 3 ta toshingiz qolsa, istalgan bo\'sh nuqtaga o\'tkaza olasiz.\nBir chiziqda 3 ta o\'z toshingizni tizsangiz (tegirmon) — raqibning bitta toshini olasiz. Iloji bo\'lsa, tegirmonda turmagan toshni olish kerak.\nRaqibda 2 ta tosh qolsa yoki u yura olmasa — siz yutasiz. 200 yurishdan keyin — durang.\nBoshqaruv: nuqtani bosing yoki teging. Surishda avval toshni tanlang (sariq halqa), keyin yashil nuqtani bosing. Olishda qizil halqali raqib toshini bosing.\nTaxta tepasi va pastidagi tokchalarda qo\'ldagi toshlar ko\'rinadi.',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="mill-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a0c"/><stop offset="1" stop-color="#0d0805"/></linearGradient><linearGradient id="mill-wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecc993"/><stop offset="1" stop-color="#c28d4f"/></linearGradient><radialGradient id="mill-w" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#e6e8f2"/><stop offset="1" stop-color="#9da2b8"/></radialGradient><radialGradient id="mill-b" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#6b7088"/><stop offset=".6" stop-color="#1d2030"/><stop offset="1" stop-color="#07080c"/></radialGradient><radialGradient id="mill-gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb547" stop-opacity=".7"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient></defs><rect width="320" height="200" fill="url(#mill-bg)"/><g transform="translate(160 112) scale(1 .62) rotate(45)"><rect x="-104" y="-104" width="208" height="208" rx="10" fill="#000" opacity=".5" transform="translate(8 8)"/><rect x="-104" y="-104" width="208" height="208" rx="10" fill="#6b4220"/><rect x="-96" y="-96" width="192" height="192" rx="6" fill="url(#mill-wd)"/><g fill="none" stroke="#4a2b10" stroke-width="4"><rect x="-80" y="-80" width="160" height="160"/><rect x="-54" y="-54" width="108" height="108"/><rect x="-28" y="-28" width="56" height="56"/><path d="M0 -80V-28M0 28V80M-80 0H-28M28 0H80"/></g><path d="M-80 -80H80" stroke="#ffb547" stroke-width="7" opacity=".85"/></g><ellipse cx="217" cy="74" rx="80" ry="34" fill="url(#mill-gl)"/><g><ellipse cx="162" cy="47" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="160" cy="39" r="12" fill="url(#mill-w)"/><ellipse cx="219" cy="82" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="217" cy="74" r="12" fill="url(#mill-w)"/><ellipse cx="275" cy="117" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="273" cy="109" r="12" fill="url(#mill-w)"/><ellipse cx="105" cy="82" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="103" cy="74" r="12" fill="url(#mill-w)"/><ellipse cx="182" cy="105" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="180" cy="97" r="12" fill="url(#mill-b)"/><ellipse cx="124" cy="93" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="122" cy="85" r="12" fill="url(#mill-b)"/><ellipse cx="182" cy="129" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="180" cy="121" r="12" fill="url(#mill-b)"/><ellipse cx="105" cy="152" rx="12" ry="6" fill="#000" opacity=".4"/><circle cx="103" cy="144" r="12" fill="url(#mill-b)"/></g><g transform="translate(276 40)"><ellipse cx="2" cy="24" rx="16" ry="5" fill="#000" opacity=".5"/><circle r="14" cy="10" fill="url(#mill-b)" opacity=".55"/><path d="M-20 -6L20 26M20 -6L-20 26" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round" opacity=".85"/></g></svg>',
  start(root, ctx) {
    const PTS = [[0, 0], [3, 0], [6, 0], [1, 1], [3, 1], [5, 1], [2, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [1, 5], [3, 5], [5, 5], [0, 6], [3, 6], [6, 6]];
    const MILLS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20], [21, 22, 23], [0, 9, 21], [3, 10, 18], [6, 11, 15], [1, 4, 7], [16, 19, 22], [8, 12, 17], [5, 13, 20], [2, 14, 23]];
    const ADJ = PTS.map(() => []);
    for (const [a, b, c] of MILLS) { ADJ[a].push(b); ADJ[b].push(a, c); ADJ[c].push(b); }
    const pct = v => (7 + v * 86 / 6) + '%';
    let lastFrom = -1, removedAt = -1, pos, hand, turn, over, vsAI = true, sel = -1, removing = false, plies = 0, busy = false, last = -1, millLine = null, anim = null, gid = 0;
    const wins = [0, 0, 0];

    const css = U.el('style', { text: `
.g-mill{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.g-mill .frame{padding:clamp(8px,2.4vw,14px);border-radius:20px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 2px 0 rgba(255,220,170,.25),inset 0 -3px 8px rgba(0,0,0,.4)}
.g-mill .surf{position:relative;width:min(84vw,400px);aspect-ratio:1;border-radius:10px;overflow:visible;
  background:radial-gradient(120% 80% at 30% 20%,rgba(255,255,255,.22),transparent 60%),repeating-linear-gradient(97deg,rgba(120,70,20,.07) 0 2px,transparent 2px 7px),linear-gradient(135deg,#e8c48c,#d3a463);box-shadow:inset 0 0 0 1px rgba(60,35,10,.4),inset 0 4px 14px rgba(0,0,0,.25)}
.g-mill .surf svg{position:absolute;inset:0;width:100%;height:100%}
.g-mill .pt{position:absolute;width:12.5%;aspect-ratio:1;transform:translate(-50%,-50%);display:grid;place-items:center;cursor:pointer;border-radius:50%;-webkit-tap-highlight-color:transparent}
.g-mill .pt::before{content:"";position:absolute;width:22%;height:22%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a2410,#1e1206);box-shadow:0 1px 0 rgba(255,235,200,.6)}
.g-mill .pt.hint::after{content:"";position:absolute;width:42%;height:42%;border-radius:50%;background:rgba(90,209,166,.8);box-shadow:0 0 12px rgba(90,209,166,.9);animation:millPulse 1.1s ease-in-out infinite}
.g-mill .pt.canplace:hover::before{width:60%;height:60%;background:rgba(255,255,255,.25);box-shadow:none}
.g-mill .pt.from::before{width:46%;height:46%;background:none;border:2px dashed rgba(60,35,10,.55);box-shadow:none}
.g-mill .piece{position:relative;width:86%;z-index:1}
.g-mill .pt.sel .piece{transform:translateY(-4px) scale(1.06);box-shadow:0 0 0 3px var(--accent),0 8px 14px rgba(0,0,0,.55),inset 0 -3px 6px rgba(0,0,0,.35),inset 0 3px 6px rgba(255,255,255,.35)}
.g-mill .pt.movable .piece{box-shadow:0 0 0 2px rgba(255,181,71,.55),0 3px 6px rgba(0,0,0,.5),inset 0 -3px 6px rgba(0,0,0,.35),inset 0 3px 6px rgba(255,255,255,.35)}
.g-mill .pt.rem .piece{box-shadow:0 0 0 3px var(--bad),0 0 16px rgba(255,107,107,.8),inset 0 -3px 6px rgba(0,0,0,.35);animation:millPulse .9s ease-in-out infinite}
.g-mill .pt.last .piece::after{content:"";position:absolute;inset:34%;border-radius:50%;border:2px solid rgba(110,168,255,.9)}
.g-mill .pt.inmill .piece{box-shadow:0 0 0 3px rgba(255,181,71,.9),0 0 18px rgba(255,181,71,.8),inset 0 -3px 6px rgba(0,0,0,.35)}
.g-mill .ghost{position:absolute;width:86%;animation:millGone .6s ease-in forwards;pointer-events:none}
.g-mill.dis .pt{cursor:default}
.g-mill .tray{display:flex;align-items:center;gap:8px;min-height:30px;padding:5px 12px;border-radius:999px;background:rgba(0,0,0,.25);border:1px solid var(--line);font-size:12px;color:var(--muted);max-width:100%}
.g-mill .tray .st{display:flex;gap:0}
.g-mill .tray .piece{width:18px;margin-left:-5px;box-shadow:0 2px 3px rgba(0,0,0,.5),inset 0 -2px 3px rgba(0,0,0,.3),inset 0 2px 3px rgba(255,255,255,.3)}
.g-mill .tray .piece:first-child{margin-left:0}
.g-mill .tray b{color:var(--text);font-size:13px}
.g-mill .ml{stroke:#ffb547;stroke-width:2.2;stroke-linecap:round;filter:drop-shadow(0 0 2px #ffb547);stroke-dasharray:100;animation:millLine .5s var(--ease) both}
@keyframes millPulse{50%{filter:brightness(1.3);transform:scale(1.08)}}
@keyframes millGone{to{transform:scale(.3) translateY(-30px);opacity:0}}
@keyframes millLine{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
` });
    const wrap = U.el('div', { class: 'g-mill' });
    const modeSeg = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; wins[1] = wins[2] = 0; reset(); });
    const sb = U.scoreboard();
    const trayTop = U.el('div', { class: 'tray' }), trayBot = U.el('div', { class: 'tray' });
    const surf = U.el('div', { class: 'surf' });
    const hint = U.el('div', { class: 'hint-text' });
    wrap.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, trayTop, U.el('div', { class: 'frame' }, surf), trayBot, hint);
    root.append(css, wrap);
    // static board lines (carved: light offset + dark groove)
    const L = MILLS.map(([a, , c]) => [7 + PTS[a][0] * 86 / 6, 7 + PTS[a][1] * 86 / 6, 7 + PTS[c][0] * 86 / 6, 7 + PTS[c][1] * 86 / 6]);
    const lineSvg = (col, w, off) => L.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1 + off}" x2="${x2}" y2="${y2 + off}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
    const svgWrap = U.el('div', { html: `<svg viewBox="0 0 100 100">${lineSvg('rgba(255,236,200,.55)', 1.3, .45)}${lineSvg('rgba(60,35,10,.8)', 1.1, 0)}<g class="mls"></g></svg>` });
    const svg = svgWrap.firstChild; surf.append(svg);
    const ptEls = PTS.map(([x, y], i) => { const e = U.el('div', { class: 'pt', style: `left:${pct(x)};top:${pct(y)}`, onclick: () => click(i) }); surf.append(e); return e; });

    const onBoard = (s, p) => s.filter(v => v === p).length;
    const inMill = (s, i) => MILLS.some(m => m.includes(i) && m.every(k => s[k] === s[i]));
    const formsMill = (s, i, p) => MILLS.some(m => m.includes(i) && m.every(k => k === i || s[k] === p));
    function removable(s, p) {
      const all = []; for (let i = 0; i < 24; i++) if (s[i] === p) all.push(i);
      const free = all.filter(i => !inMill(s, i));
      return free.length ? free : all;
    }
    const phase = (s, h, p) => h[p] > 0 ? 'place' : onBoard(s, p) <= 3 ? 'fly' : 'move';
    function moves(s, h, p) {
      const ph = phase(s, h, p), out = [];
      if (ph === 'place') { for (let i = 0; i < 24; i++) if (!s[i]) out.push({ f: -1, t: i }); return out; }
      for (let i = 0; i < 24; i++) if (s[i] === p) {
        const ts = ph === 'fly' ? PTS.map((_, k) => k).filter(k => !s[k]) : ADJ[i].filter(k => !s[k]);
        for (const t of ts) out.push({ f: i, t });
      }
      return out;
    }
    function apply(s, m, p) { const n = s.slice(); if (m.f >= 0) n[m.f] = 0; n[m.t] = p; return n; }
    const lifted = (s, f) => { if (f < 0) return s; const q = s.slice(); q[f] = 0; return q; };
    function threats(s, h, p) { let c = 0; for (const m of moves(s, h, p)) if (formsMill(lifted(s, m.f), m.t, p)) c++; return c; }
    function aiChoose(p) {
      const o = 3 - p, ms = moves(pos, hand, p);
      const h2 = hand.slice(); if (h2[p] > 0) h2[p]--;
      let best = -Infinity, pick = ms[0];
      for (const m of ms) {
        const n = apply(pos, m, p);
        let v = Math.random() * 3;
        if (formsMill(lifted(pos, m.f), m.t, p)) v += 100;
        if (formsMill(pos, m.t, o)) v += 45;
        v -= threats(n, h2, o) * 35;
        for (const ml of MILLS) { const own = ml.filter(k => n[k] === p).length, emp = ml.filter(k => !n[k]).length; if (own === 2 && emp === 1) v += 8; }
        v += ADJ[m.t].filter(k => !n[k]).length * 1.5;
        if (moves(n, h2, o).length === 0 && h2[o] === 0) v += 500;
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    function aiRemove(p) {
      const o = 3 - p; let best = -Infinity, pick = -1;
      for (const i of removable(pos, o)) {
        let v = Math.random() * 2;
        for (const ml of MILLS) if (ml.includes(i)) { const c = ml.filter(k => pos[k] === o).length, e = ml.filter(k => !pos[k]).length; if (c === 2 && e === 1) v += 30; }
        v += ADJ[i].filter(k => !pos[k]).length * 2;
        if (v > best) { best = v; pick = i; }
      }
      return pick;
    }

    function reset() { gid++; pos = Array(24).fill(0); hand = [0, 9, 9]; turn = 1; over = false; sel = -1; removing = false; plies = 0; busy = false; last = -1; lastFrom = -1; removedAt = -1; millLine = null; anim = null; draw(); upd(); }
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Oqlar' : 'Qoralar');
    const human = () => !over && !busy && !(vsAI && turn === 2);
    function upd() {
      sb.set([
        { label: nm(1) + (vsAI ? ' (oq)' : ''), value: hand[1] + onBoard(pos, 1), cls: 'p1', active: !over && turn === 1 },
        { label: 'Yurish', value: plies },
        { label: nm(2) + (vsAI ? ' (qora)' : ''), value: hand[2] + onBoard(pos, 2), cls: 'p2', active: !over && turn === 2 },
      ]);
      const tray = (el, p) => {
        el.innerHTML = '';
        const st = U.el('div', { class: 'st' });
        for (let k = 0; k < hand[p]; k++) st.append(U.el('div', { class: 'piece ' + (p === 1 ? 'light' : 'dark') }));
        el.append(U.el('span', {}, [U.icon(vsAI && p === 2 ? 'lu:cpu' : 'lu:user'), ' ' + nm(p) + ':']), hand[p] ? st : U.el('span', {}, phase(pos, hand, p) === 'fly' ? [U.icon('lu:feather'), ' uchish'] : 'hammasi taxtada'), U.el('b', { text: hand[p] ? '×' + hand[p] : '' }));
      };
      tray(trayTop, 2); tray(trayBot, 1);
      hint.replaceChildren(U.icon('lu:trophy'), ` Seriya: ${nm(1)} ${wins[1]} — ${wins[2]} ${nm(2)}` + (over ? '' : ' · Toshlar soni = qo\'lda + taxtada'));
      wrap.classList.toggle('dis', !human());
      if (over) return;
      const ph = phase(pos, hand, turn);
      const what = removing ? 'tegirmon! Raqib toshini oling' : ph === 'place' ? 'tosh qo\'ying' : ph === 'fly' ? 'uching — istalgan bo\'sh nuqtaga' : 'toshni qo\'shni nuqtaga suring';
      if (vsAI && turn === 2) ctx.status(removing ? 'Kompyuter tegirmon yasadi!' : 'Kompyuter o\'ylayapti…');
      else ctx.status((vsAI ? 'Siz' : nm(turn)) + ': ' + what);
    }
    function endWith(winner, why) {
      over = true; sel = -1; wins[winner]++; draw(); upd();
      const t = why;
      if (vsAI) winner === 1 ? ctx.win('Siz yutdingiz! ' + t) : ctx.lose('Kompyuter yutdi. ' + t);
      else ctx.win(nm(winner) + ' yutdi! ' + t);
    }
    function doMove(m) {
      const mill = formsMill(lifted(pos, m.f), m.t, turn);
      if (m.f < 0) hand[turn]--;
      pos = apply(pos, m, turn); last = m.t; lastFrom = m.f; removedAt = -1; sel = -1; plies++;
      anim = m;
      millLine = mill ? MILLS.find(ml => ml.includes(m.t) && ml.every(k => pos[k] === turn)) : null;
      ctx.sound(m.f < 0 ? 'place' : 'move');
      if (mill && onBoard(pos, 3 - turn) > 0) {
        removing = true; draw(); upd();
        ctx.after(() => ctx.sound('pop'), 160);
        if (vsAI && turn === 2) { busy = true; const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; doRemove(aiRemove(2)); }, 800); }
        return;
      }
      nextTurn();
    }
    function doRemove(i) {
      const ghost = pos[i];
      pos[i] = 0; removing = false; removedAt = i; ctx.sound('capture');
      nextTurn();
      const g = U.el('div', { class: 'piece ghost ' + (ghost === 1 ? 'light' : 'dark') });
      ptEls[i].append(g); ctx.after(() => g.remove(), 650);
    }
    function nextTurn() {
      const o = 3 - turn;
      if (hand[o] === 0 && onBoard(pos, o) < 3) return endWith(turn, '(raqibda 2 ta tosh qoldi)');
      turn = o;
      if (!moves(pos, hand, turn).length) return endWith(3 - turn, '(raqib yura olmaydi)');
      if (plies >= 200) { over = true; draw(); upd(); ctx.draw('Durang! (200 yurish)'); return; }
      draw(); upd();
      if (vsAI && turn === 2) { busy = true; upd(); const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; doMove(aiChoose(2)); }, 550); }
    }
    function click(i) {
      if (!human()) return;
      if (removing) { if (removable(pos, 3 - turn).includes(i)) doRemove(i); else ctx.sound('error'); return; }
      const ms = moves(pos, hand, turn);
      if (phase(pos, hand, turn) === 'place') { if (!pos[i]) doMove({ f: -1, t: i }); else ctx.sound('error'); return; }
      if (pos[i] === turn) {
        if (ms.some(m => m.f === i)) { sel = sel === i ? -1 : i; ctx.sound('click'); } else { sel = -1; ctx.sound('error'); }
        draw(); return;
      }
      if (sel >= 0 && ms.some(m => m.f === sel && m.t === i)) doMove({ f: sel, t: i });
      else if (sel >= 0) ctx.sound('error');
    }
    function draw() {
      const ms = human() && sel >= 0 ? moves(pos, hand, turn).filter(m => m.f === sel).map(m => m.t) : [];
      const movable = human() && !removing && phase(pos, hand, turn) !== 'place' && sel < 0 ? new Set(moves(pos, hand, turn).map(m => m.f)) : new Set();
      const rem = removing && human() ? removable(pos, 3 - turn) : [];
      const canPlace = human() && !removing && phase(pos, hand, turn) === 'place';
      const millSet = new Set(millLine || []);
      ptEls.forEach((e, i) => {
        e.className = 'pt' + (i === sel ? ' sel' : '') + (ms.includes(i) ? ' hint' : '') + (rem.includes(i) ? ' rem' : '') + (i === last && pos[i] ? ' last' : '') +
          (movable.has(i) ? ' movable' : '') + (canPlace && !pos[i] ? ' canplace' : '') + (millSet.has(i) && pos[i] ? ' inmill' : '') + (!pos[i] && i === lastFrom ? ' from' : '');
        e.setAttribute('aria-label', pos[i] ? (pos[i] === 1 ? 'oq tosh' : 'qora tosh') : 'bo\'sh nuqta');
        const cur = e.querySelector('.piece:not(.ghost)');
        const want = pos[i] ? (pos[i] === 1 ? 'light' : 'dark') : null;
        if (!want) { if (cur) cur.remove(); return; }
        if (cur && cur.classList.contains(want)) return;
        if (cur) cur.remove();
        const p = U.el('div', { class: 'piece ' + want });
        e.append(p);
        if (anim && anim.t === i) {
          if (anim.f < 0) p.classList.add('drop');
          else {
            const a = ptEls[anim.f], dx = a.offsetLeft - e.offsetLeft, dy = a.offsetTop - e.offsetTop;
            p.animate([{ transform: `translate(${dx}px,${dy}px) scale(1.12)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
          }
        }
      });
      anim = null;
      const g = svg.querySelector('.mls'); g.innerHTML = '';
      if (millLine) { const [a, , c] = millLine; g.innerHTML = `<line class="ml" pathLength="100" x1="${7 + PTS[a][0] * 86 / 6}" y1="${7 + PTS[a][1] * 86 / 6}" x2="${7 + PTS[c][0] * 86 / 6}" y2="${7 + PTS[c][1] * 86 / 6}"/>`; }
    }
    reset();
  },
});
