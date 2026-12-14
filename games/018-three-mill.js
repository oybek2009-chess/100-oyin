GAMES.register({
  n: 18,
  id: 'three-mill',
  name: 'Uch tosh',
  cat: 'stol',
  icon: 'gi:paper-windmill',
  players: '1–2 kishi',
  desc: 'Uchta tosh bilan bir chiziq: avval qo\'ying, keyin suring.',
  rules: '3×3 nuqtali tosh taxta; nuqtalar gorizontal va vertikal chiziqlar bilan tutashgan (diagonal yo\'q). Har bir o\'yinchida 3 ta tosh.\nQo\'yish: navbat bilan toshlarni bo\'sh nuqtalarga qo\'yasiz. Oq birinchi yuradi.\nSurish: hammasi qo\'yilgach, navbat bilan o\'z toshingizni chiziq bo\'ylab qo\'shni bo\'sh nuqtaga surasiz.\nUchta toshini bir chiziqqa (gorizontal yoki vertikal) birinchi tizgan yutadi.\nYura olmagan o\'yinchi yutqazadi. 60 yurishdan keyin — durang.\nBoshqaruv: nuqtani bosing yoki teging. Surishda avval toshni (sariq halqa), keyin yashil nuqtani bosing.\nRejim: kompyuter (oson / qiyin — qiyin kompyuter oldinga hisoblaydi) yoki ikki kishi. Seriya hisobi saqlanadi.',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="three-mill-bg" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#2b3358"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><linearGradient id="three-mill-sl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d667f"/><stop offset=".5" stop-color="#434a60"/><stop offset="1" stop-color="#2b3042"/></linearGradient><radialGradient id="three-mill-w" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#e6e8f2"/><stop offset="1" stop-color="#9da2b8"/></radialGradient><radialGradient id="three-mill-r" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffc0c0"/><stop offset=".55" stop-color="#e84848"/><stop offset="1" stop-color="#7a1414"/></radialGradient><radialGradient id="three-mill-gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb547" stop-opacity=".55"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient></defs><rect width="320" height="200" fill="url(#three-mill-bg)"/><g transform="translate(160 104) scale(1 .56) rotate(45)"><rect x="-96" y="-96" width="192" height="192" rx="18" fill="#000" opacity=".55" transform="translate(10 10)"/><rect x="-96" y="-96" width="192" height="192" rx="18" fill="url(#three-mill-sl)"/><rect x="-90" y="-90" width="180" height="180" rx="14" fill="none" stroke="#8a93ad" stroke-opacity=".35" stroke-width="2"/><g stroke="#1a1e2c" stroke-width="7" stroke-linecap="round"><path d="M-62 -62H62M-62 0H62M-62 62H62M-62 -62V62M0 -62V62M62 -62V62"/></g><g stroke="#8a93ad" stroke-opacity=".35" stroke-width="2" stroke-linecap="round" transform="translate(2 3)"><path d="M-62 -62H62M-62 0H62M-62 62H62M-62 -62V62M0 -62V62M62 -62V62"/></g><path d="M-62 62H62" stroke="#ffb547" stroke-width="9" stroke-linecap="round" opacity=".9"/></g><ellipse cx="160" cy="139" rx="120" ry="30" fill="url(#three-mill-gl)"/><g><ellipse cx="111" cy="142" rx="20" ry="8" fill="#000" opacity=".45"/><circle cx="111" cy="126" r="19" fill="url(#three-mill-w)"/><ellipse cx="160" cy="176" rx="20" ry="8" fill="#000" opacity=".45"/><circle cx="160" cy="160" r="19" fill="url(#three-mill-w)"/><ellipse cx="209" cy="114" rx="20" ry="8" fill="#000" opacity=".45"/><circle cx="209" cy="98" r="19" fill="url(#three-mill-w)"/><ellipse cx="160" cy="80" rx="20" ry="8" fill="#000" opacity=".45"/><circle cx="160" cy="64" r="19" fill="url(#three-mill-r)"/><ellipse cx="209" cy="44" rx="20" ry="8" fill="#000" opacity=".45"/><circle cx="209" cy="28" r="19" fill="url(#three-mill-r)"/><ellipse cx="258" cy="80" rx="20" ry="8" fill="#000" opacity=".45"/><circle cx="258" cy="64" r="19" fill="url(#three-mill-r)"/></g></svg>',
  start(root, ctx) {
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8]];
    const ADJ = [[1, 3], [0, 2, 4], [1, 5], [0, 6, 4], [1, 3, 5, 7], [2, 8, 4], [3, 7], [6, 8, 4], [5, 7]];
    const C = k => [16 + (k % 3) * 34, 16 + Math.floor(k / 3) * 34]; // percent coordinates
    let b, turn, placed, over, mode = 'hard', sel = -1, busy = false, plies, winLine = null, last = -1, lastFrom = -1, anim = null, gid = 0;
    const wins = [0, 0, 0];
    const css = U.el('style', { text: `
.g-3m{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.g-3m .frame{padding:clamp(10px,3vw,16px);border-radius:26px;background:linear-gradient(145deg,#4a5168,#262b3c);box-shadow:var(--sh-2),inset 0 2px 0 rgba(255,255,255,.14),inset 0 -4px 10px rgba(0,0,0,.45)}
.g-3m .surf{position:relative;width:min(80vw,360px);aspect-ratio:1;border-radius:16px;
  background:radial-gradient(90% 70% at 30% 20%,rgba(255,255,255,.12),transparent 60%),radial-gradient(circle at 70% 80%,rgba(0,0,0,.18),transparent 50%),
  repeating-radial-gradient(circle at 20% 30%,rgba(255,255,255,.025) 0 2px,transparent 2px 5px),linear-gradient(135deg,#5d667f,#434a60 55%,#353b4f);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 6px 18px rgba(0,0,0,.35)}
.g-3m .surf svg{position:absolute;inset:0;width:100%;height:100%}
.g-3m .pt{position:absolute;width:25%;aspect-ratio:1;transform:translate(-50%,-50%);display:grid;place-items:center;cursor:pointer;border-radius:50%}
.g-3m .pt::before{content:"";position:absolute;width:20%;height:20%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#0e1018,#20242f);box-shadow:0 1px 0 rgba(255,255,255,.25)}
.g-3m .pt.canplace:hover::before{width:56%;height:56%;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
.g-3m .pt.hint::after{content:"";position:absolute;width:34%;height:34%;border-radius:50%;background:rgba(90,209,166,.85);box-shadow:0 0 14px rgba(90,209,166,.9);animation:tmPulse 1.1s ease-in-out infinite}
.g-3m .pt.from::before{width:40%;height:40%;background:none;border:2px dashed rgba(255,255,255,.3);box-shadow:none}
.g-3m .piece{position:relative;width:78%;z-index:1}
.g-3m .pt.movable .piece{box-shadow:0 0 0 3px rgba(255,181,71,.5),0 4px 8px rgba(0,0,0,.5),inset 0 -3px 6px rgba(0,0,0,.35),inset 0 3px 6px rgba(255,255,255,.35)}
.g-3m .pt.sel .piece{transform:translateY(-5px) scale(1.06);box-shadow:0 0 0 4px var(--accent),0 10px 16px rgba(0,0,0,.55),inset 0 -3px 6px rgba(0,0,0,.35),inset 0 3px 6px rgba(255,255,255,.35)}
.g-3m .pt.last .piece::after{content:"";position:absolute;inset:36%;border-radius:50%;border:2px solid rgba(110,168,255,.9)}
.g-3m .pt.win .piece{animation:tmWin 1s ease-in-out infinite;box-shadow:0 0 0 4px #ffb547,0 0 26px rgba(255,181,71,.85),inset 0 -3px 6px rgba(0,0,0,.35)}
.g-3m.dis .pt{cursor:default}
.g-3m .wl{stroke:#ffb547;stroke-width:3.2;stroke-linecap:round;filter:drop-shadow(0 0 3px #ffb547);stroke-dasharray:100;animation:tmLine .6s var(--ease) both}
.g-3m .tray{display:flex;align-items:center;gap:8px;min-height:30px;padding:5px 12px;border-radius:999px;background:rgba(0,0,0,.25);border:1px solid var(--line);font-size:12px;color:var(--muted)}
.g-3m .tray .piece{width:20px;box-shadow:0 2px 3px rgba(0,0,0,.5),inset 0 -2px 3px rgba(0,0,0,.3),inset 0 2px 3px rgba(255,255,255,.3)}
.g-3m .tray .st{display:flex;gap:4px}
@keyframes tmPulse{50%{transform:scale(1.2);opacity:.7}}
@keyframes tmWin{50%{transform:scale(1.08)}}
@keyframes tmLine{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
` });
    const wrap = U.el('div', { class: 'g-3m' });
    const modeSeg = U.seg([['hard', [U.icon('lu:cpu'), ' Qiyin']], ['easy', [U.icon('lu:bot'), ' Oson']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], mode, v => { mode = v; wins[1] = wins[2] = 0; reset(); });
    const sb = U.scoreboard();
    const trayTop = U.el('div', { class: 'tray' }), trayBot = U.el('div', { class: 'tray' });
    const surf = U.el('div', { class: 'surf' });
    const hint = U.el('div', { class: 'hint-text' });
    wrap.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, trayTop, U.el('div', { class: 'frame' }, surf), trayBot, hint);
    root.append(css, wrap);
    const lns = LINES.map(([a, , c]) => [...C(a), ...C(c)]);
    const ls = (col, w, off) => lns.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1 + off}" x2="${x2}" y2="${y2 + off}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
    surf.append(U.el('div', { html: `<svg viewBox="0 0 100 100">${ls('rgba(255,255,255,.16)', 2.6, .7)}${ls('#161a26', 2.4, 0)}<g class="wls"></g></svg>` }).firstChild);
    const svg = surf.querySelector('svg');
    const ptEls = Array.from({ length: 9 }, (_, k) => { const [x, y] = C(k); const e = U.el('div', { class: 'pt', style: `left:${x}%;top:${y}%`, onclick: () => click(k) }); surf.append(e); return e; });
    const vsAI = () => mode !== 'pvp';

    const winOf = s => LINES.find(l => s[l[0]] && s[l[0]] === s[l[1]] && s[l[0]] === s[l[2]]) || null;
    function moves(s, p, pl) {
      const out = [];
      if (pl < 6) { for (let i = 0; i < 9; i++) if (!s[i]) out.push([-1, i]); return out; }
      for (let i = 0; i < 9; i++) if (s[i] === p) for (const t of ADJ[i]) if (!s[t]) out.push([i, t]);
      return out;
    }
    function applyM(s, m, p) { const n = s.slice(); if (m[0] >= 0) n[m[0]] = 0; n[m[1]] = p; return n; }
    const memo = new Map();
    function nega(s, p, pl, d) {
      const key = s.join('') + p + Math.min(pl, 6) + d;
      if (memo.has(key)) return memo.get(key);
      const ms = moves(s, p, pl);
      let best;
      if (!ms.length) best = -100 + (20 - d);
      else if (d === 0) best = 0;
      else {
        best = -Infinity;
        for (const m of ms) {
          const n = applyM(s, m, p);
          const v = winOf(n) ? 100 - (20 - d) : -nega(n, 3 - p, pl + 1, d - 1);
          if (v > best) best = v;
          if (best >= 100 - (20 - d)) break;
        }
      }
      memo.set(key, best);
      return best;
    }
    function aiPick(p) {
      const ms = moves(b, p, placed);
      if (mode === 'easy') {
        for (const m of ms) if (winOf(applyM(b, m, p))) return m;
        const o = 3 - p;
        if (Math.random() < 0.6) for (const m of ms) { const n = b.slice(); if (m[0] >= 0) n[m[0]] = 0; n[m[1]] = o; if (winOf(n) && (placed < 6 || moves(b, o, placed).some(x => x[1] === m[1]))) return m; }
        return U.pick(ms);
      }
      let best = -Infinity, picks = [];
      for (const m of ms) {
        const n = applyM(b, m, p);
        const v = winOf(n) ? 1000 : -nega(n, 3 - p, placed + 1, 11);
        if (v > best) { best = v; picks = [m]; } else if (v === best) picks.push(m);
      }
      return U.pick(picks);
    }
    function reset() { gid++; b = Array(9).fill(0); turn = 1; placed = 0; over = false; sel = -1; busy = false; plies = 0; winLine = null; last = -1; lastFrom = -1; anim = null; draw(); upd(); }
    const nm = p => vsAI() ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Oq' : 'Qizil');
    const human = () => !over && !busy && !(vsAI() && turn === 2);
    const inHand = p => p === 1 ? 3 - Math.ceil(placed / 2) : 3 - Math.floor(placed / 2);
    function upd() {
      sb.set([
        { label: nm(1) + (vsAI() ? ' (oq)' : ''), value: wins[1], cls: 'p1', active: !over && turn === 1 },
        { label: 'Yurish', value: plies },
        { label: nm(2) + (vsAI() ? ' (qizil)' : ''), value: wins[2], cls: 'p4', active: !over && turn === 2 },
      ]);
      const tray = (el, p) => {
        el.innerHTML = ''; const n = inHand(p), st = U.el('div', { class: 'st' });
        for (let k = 0; k < n; k++) st.append(U.el('div', { class: 'piece ' + (p === 1 ? 'light' : 'red') }));
        el.append(U.el('span', {}, [U.icon(vsAI() && p === 2 ? 'lu:cpu' : 'lu:user'), ' ' + nm(p) + ' qo\'lida:']), n ? st : U.el('span', {}, '—'));
      };
      tray(trayTop, 2); tray(trayBot, 1);
      hint.replaceChildren(U.icon('lu:lightbulb'), ' ' + (placed < 6 ? 'Qo\'yish bosqichi: toshlarni bo\'sh nuqtalarga qo\'ying' : 'Surish bosqichi: tosh faqat chiziq bo\'ylab qo\'shni nuqtaga yuradi'));
      wrap.classList.toggle('dis', !human());
      if (over) return;
      const what = placed < 6 ? 'tosh qo\'ying' : 'tosh suring';
      ctx.status(vsAI() ? (turn === 1 ? 'Sizning navbatingiz — ' + what : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn) + ' — ' + what);
    }
    function end(w, why) {
      over = true; sel = -1; if (w) wins[w]++; draw(); upd();
      if (!w) return ctx.draw('Durang! ' + why);
      const t = why ? ' ' + why : '';
      if (vsAI()) w === 1 ? ctx.win('Siz yutdingiz!' + t) : ctx.lose('Kompyuter yutdi.' + t);
      else ctx.win(nm(w) + ' yutdi!' + t);
    }
    function doMove(m) {
      b = applyM(b, m, turn); placed++; plies++; sel = -1; last = m[1]; lastFrom = m[0]; anim = m;
      ctx.sound(m[0] < 0 ? 'place' : 'move');
      const w = winOf(b);
      if (w) { winLine = w; return end(turn, `(${plies}-yurishda)`); }
      turn = 3 - turn;
      if (!moves(b, turn, placed).length) return end(3 - turn, '(raqib yura olmaydi)');
      if (plies >= 60) return end(0, '(60 yurish)');
      draw(); upd();
      if (vsAI() && turn === 2) { busy = true; upd(); const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; doMove(aiPick(2)); }, 480); }
    }
    function click(i) {
      if (!human()) return;
      if (placed < 6) { if (!b[i]) doMove([-1, i]); else ctx.sound('error'); return; }
      if (b[i] === turn) {
        if (moves(b, turn, placed).some(m => m[0] === i)) { sel = sel === i ? -1 : i; ctx.sound('click'); } else { sel = -1; ctx.sound('error'); }
        draw(); return;
      }
      if (sel >= 0 && !b[i] && ADJ[sel].includes(i)) doMove([sel, i]);
      else if (sel >= 0) ctx.sound('error');
    }
    function draw() {
      const ts = human() && sel >= 0 ? ADJ[sel].filter(t => !b[t]) : [];
      const movable = human() && placed >= 6 && sel < 0 ? new Set(moves(b, turn, placed).map(m => m[0])) : new Set();
      const wl = new Set(winLine || []);
      ptEls.forEach((e, i) => {
        e.className = 'pt' + (i === sel ? ' sel' : '') + (ts.includes(i) ? ' hint' : '') + (i === last && b[i] && !wl.size ? ' last' : '') + (movable.has(i) ? ' movable' : '') +
          (human() && placed < 6 && !b[i] ? ' canplace' : '') + (wl.has(i) ? ' win' : '') + (!b[i] && i === lastFrom ? ' from' : '');
        const cur = e.querySelector('.piece');
        const want = b[i] ? (b[i] === 1 ? 'light' : 'red') : null;
        if (!want) { if (cur) cur.remove(); return; }
        if (cur && cur.classList.contains(want)) return;
        if (cur) cur.remove();
        const p = U.el('div', { class: 'piece ' + want }); e.append(p);
        if (anim && anim[1] === i) {
          if (anim[0] < 0) p.classList.add('drop');
          else { const a = ptEls[anim[0]]; p.animate([{ transform: `translate(${a.offsetLeft - e.offsetLeft}px,${a.offsetTop - e.offsetTop}px) scale(1.1)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
        }
      });
      anim = null;
      const g = svg.querySelector('.wls');
      g.innerHTML = winLine ? (() => { const [x1, y1] = C(winLine[0]), [x2, y2] = C(winLine[2]); return `<line class="wl" pathLength="100" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; })() : '';
    }
    reset();
  },
});
