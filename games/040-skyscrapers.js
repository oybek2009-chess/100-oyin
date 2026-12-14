GAMES.register({
  n: 40,
  id: 'skyscrapers',
  name: `Osmono'parlar`,
  cat: 'boshqotirma',
  icon: 'gi:modern-city',
  players: '1 kishi',
  desc: `Har bir katakka bino balandligini qo'ying — chetdagi raqamlar nechta bino ko'rinishini aytadi.`,
  rules: `N×N jadvalning har bir katagida 1 dan N gacha balandlikdagi bino bor. Har bir qator va ustunda balandliklar takrorlanmaydi.
Chetdagi raqam shu tomondan qaraganda nechta bino ko'rinishini bildiradi: baland bino o'zidan keyingi pastroq binolarni to'sadi.
Katakni tanlang va raqam tugmasini bosing (yoki klaviaturadan kiriting). 0 / Backspace — o'chirish, strelkalar — tanlash.
To'ldirilgan chiziq ko'rsatmaga mos bo'lsa yashil, mos bo'lmasa qizil bo'ladi. Takrorlangan balandliklar qizil bilan belgilanadi.
Yordam tanlangan katakka to'g'ri balandlikni qo'yadi, «Bekor» — oxirgi o'zgarishni qaytaradi.
Har bir jumboqning yechimi yagona. Rekord — eng tez vaqt (yordamsiz).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="skyscrapers-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a5a"/><stop offset="1" stop-color="#3a2a5a"/></linearGradient><linearGradient id="skyscrapers-b0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7ad8"/><stop offset="1" stop-color="#2a3170"/></linearGradient><linearGradient id="skyscrapers-b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6ad8"/><stop offset="1" stop-color="#352a70"/></linearGradient><linearGradient id="skyscrapers-b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a9ad8"/><stop offset="1" stop-color="#243f70"/></linearGradient><radialGradient id="skyscrapers-m" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#ffd166"/></radialGradient></defs><pattern id="skyscrapers-win" width="7" height="10" patternUnits="userSpaceOnUse"><rect x="1" y="2" width="3" height="5" fill="#ffe7a0" opacity=".85"/></pattern><rect width="320" height="200" fill="url(#skyscrapers-bg)"/> <circle cx="250" cy="38" r="16" fill="url(#skyscrapers-m)"/><circle cx="250" cy="38" r="30" fill="#ffd166" opacity=".12"/><circle cx="30" cy="20" r="1.3" fill="#fff" opacity=".7"/><circle cx="90" cy="40" r="1.3" fill="#fff" opacity=".7"/><circle cx="150" cy="16" r="1.3" fill="#fff" opacity=".7"/><circle cx="200" cy="50" r="1.3" fill="#fff" opacity=".7"/><circle cx="300" cy="24" r="1.3" fill="#fff" opacity=".7"/><circle cx="120" cy="70" r="1.3" fill="#fff" opacity=".7"/> <rect x="20" y="120" width="34" height="60" fill="url(#skyscrapers-b0)"/><rect x="46" y="120" width="8" height="60" fill="#000" opacity=".25"/><rect x="24" y="126" width="20" height="50" fill="url(#skyscrapers-win)"/><rect x="60" y="70" width="30" height="110" fill="url(#skyscrapers-b1)"/><rect x="82" y="70" width="8" height="110" fill="#000" opacity=".25"/><rect x="64" y="76" width="16" height="100" fill="url(#skyscrapers-win)"/><rect x="96" y="100" width="36" height="80" fill="url(#skyscrapers-b2)"/><rect x="124" y="100" width="8" height="80" fill="#000" opacity=".25"/><rect x="100" y="106" width="22" height="70" fill="url(#skyscrapers-win)"/><rect x="138" y="30" width="32" height="150" fill="url(#skyscrapers-b0)"/><rect x="162" y="30" width="8" height="150" fill="#000" opacity=".25"/><rect x="142" y="36" width="18" height="140" fill="url(#skyscrapers-win)"/><rect x="176" y="80" width="30" height="100" fill="url(#skyscrapers-b1)"/><rect x="198" y="80" width="8" height="100" fill="#000" opacity=".25"/><rect x="180" y="86" width="16" height="90" fill="url(#skyscrapers-win)"/><rect x="212" y="50" width="38" height="130" fill="url(#skyscrapers-b2)"/><rect x="242" y="50" width="8" height="130" fill="#000" opacity=".25"/><rect x="216" y="56" width="24" height="120" fill="url(#skyscrapers-win)"/><rect x="256" y="110" width="30" height="70" fill="url(#skyscrapers-b0)"/><rect x="278" y="110" width="8" height="70" fill="#000" opacity=".25"/><rect x="260" y="116" width="16" height="60" fill="url(#skyscrapers-win)"/><rect x="290" y="85" width="28" height="95" fill="url(#skyscrapers-b1)"/><rect x="310" y="85" width="8" height="95" fill="#000" opacity=".25"/><rect x="294" y="91" width="14" height="85" fill="url(#skyscrapers-win)"/><rect y="178" width="320" height="22" fill="#0b0e1a"/></svg>`,
  start(root, ctx) {
    let moves = 0, N = 4, hard = false, sol, val, given, clues, sel, done = true, secs, started, hist = [], hints = 0, hinted = new Set(), gen = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p3 .sbl .icon{color:var(--p3)}.score.best .sbl .icon{color:#ffd166}
      .sk{--cs:64px;display:grid;gap:5px;padding:10px;border-radius:18px;background:radial-gradient(ellipse at 50% 0%,#36407a,#151a38 70%);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:manipulation}
      .sk-c{position:relative;width:var(--cs);height:var(--cs);border-radius:10px;cursor:pointer;background:linear-gradient(180deg,#1d2350,#12163a);box-shadow:inset 0 2px 6px rgba(0,0,0,.55);overflow:hidden;transition:box-shadow .15s}
      .sk-c::before{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:#0a0d22}
      .sk-c .b{position:absolute;left:14%;right:34%;bottom:5px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,var(--b1),var(--b2) 55%,var(--b3));transition:height .3s var(--ease);
        box-shadow:0 0 10px rgba(0,0,0,.4)}
      .sk-c .b::after{content:"";position:absolute;inset:5px 18% 4px;background:repeating-linear-gradient(180deg,rgba(255,236,170,.85) 0 3px,transparent 3px 8px),linear-gradient(90deg,transparent 45%,rgba(0,0,0,.35) 45% 55%,transparent 55%);opacity:.75;-webkit-mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 4px 7px);mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 4px 7px)}
      .sk-c span{position:absolute;top:3px;right:6px;font-weight:900;font-size:calc(var(--cs)*.3);color:#ffc56b;text-shadow:0 1px 3px #000;z-index:2}
      .sk-c.g span{color:#fff}
      .sk-c.g{background:linear-gradient(180deg,#2a3166,#1a1f48)}
      .sk-c.hinted span{color:#7fe0bb}
      .sk-c.same{box-shadow:inset 0 0 0 2px rgba(110,168,255,.55)}
      .sk-c.sel{box-shadow:0 0 0 3px var(--accent),0 0 16px rgba(255,181,71,.4)}
      .sk-c.bad span{color:#ff7b7b}.sk-c.bad{background:linear-gradient(180deg,#4a1f36,#2a1226)}
      .sk-c.win .b{animation:skWin .7s ease both}
      @keyframes skWin{50%{filter:brightness(1.6) drop-shadow(0 0 8px #ffd166)}}
      .sk-q{display:flex;align-items:center;justify-content:center}
      .sk-q b{min-width:28px;height:28px;padding:0 6px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;background:var(--bg2);border:1px solid var(--line2);color:#e8eaf6;transition:all .2s}
      .sk-q b.ok{background:#5ad1a6;border-color:#5ad1a6;color:#0b3326}
      .sk-q b.bad{background:#d65454;border-color:#ff6b6b;color:#fff}
      .sk-pad{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
      .sk-k{position:relative;width:50px;height:58px;border-radius:12px;border:1px solid var(--line2);border-bottom-width:3px;background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:4px 0;gap:2px}
      .sk-k i{display:block;width:12px;border-radius:2px 2px 0 0;background:linear-gradient(90deg,#6ea8ff,#3f6fd0)}
      .sk-k b{font-size:15px;line-height:1}
      .sk-k:active{transform:translateY(2px);border-bottom-width:1px}
      .sk-k.full{opacity:.35}
      @media (max-width:520px){.sk-sb{gap:6px}.sk-sb .score{min-width:0;flex:1;padding:6px 8px}.sk-sb .score b{font-size:20px}.sk-tb .lbl{display:none}.sk-tb{gap:5px;padding:6px}.sk-tb .sep{display:none}.sk-tb .seg button{padding:6px 9px}.sk{padding:6px;gap:4px}.sk-k{width:44px}}
    ` }));
    const lbl = (i, t) => [U.icon(i), U.el('span', { class: 'lbl', text: ' ' + t })];
    const sizeSeg = U.seg([[4, '4×4'], [5, '5×5']], N, v => { N = v; newGame(); });
    const diffSeg = U.seg([['o', 'Oson'], ['q', 'Qiyin']], 'o', v => { hard = v === 'q'; newGame(); });
    root.append(U.el('div', { class: 'toolbar sk-tb' }, [sizeSeg, diffSeg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl('lu:undo-2', 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam' }, lbl('lu:lightbulb', 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); }, title: 'Yangi' }, lbl('lu:refresh-cw', 'Yangi'))]));
    const sb = U.scoreboard(); sb.classList.add('sk-sb'); root.append(sb);
    const board = U.el('div', { class: 'sk' });
    const pad = U.el('div', { class: 'sk-pad' });
    root.append(board, pad, U.el('div', { class: 'hint-text', text: 'Baland bino orqasidagi pastroq binolar ko\'rinmaydi' }));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);
    const HUE = ['#8fb8ff', '#6ea8ff', '#9a8cff', '#c08aff', '#ff9ad0'];

    const vis = line => { let m = 0, k = 0; for (const v of line) if (v > m) { m = v; k++; } return k; };
    const rowOf = (g, r) => g.slice(r * N, r * N + N), colOf = (g, c) => [...Array(N).keys()].map(r => g[r * N + c]);
    function lineOk(line, a, b) { // a: clue from start, b: clue from end
      return (!a || vis(line) === a) && (!b || vis(line.slice().reverse()) === b);
    }
    // a prefix can't show more than the clue; once the tallest (N) is placed the count is final
    function prefixBad(pre, clue) { const v = vis(pre); return v > clue || (pre.includes(N) && v !== clue); }
    function count(g, cl, limit) {
      let cnt = 0;
      (function rec(i) {
        if (cnt >= limit) return;
        while (i < N * N && g[i]) i++;
        if (i === N * N) {
          for (let k = 0; k < N; k++) if (!lineOk(rowOf(g, k), cl.left[k], cl.right[k]) || !lineOk(colOf(g, k), cl.top[k], cl.bottom[k])) return;
          cnt++; return;
        }
        const r = i / N | 0, c = i % N;
        for (let v = 1; v <= N; v++) {
          let ok = true;
          for (let k = 0; k < N; k++) if ((k !== c && g[r * N + k] === v) || (k !== r && g[k * N + c] === v)) { ok = false; break; }
          if (!ok) continue;
          g[i] = v;
          // prune: completed row / column must match its clues; partial visibility from start can't exceed clue
          const row = rowOf(g, r), col = colOf(g, c);
          if (row.every(Boolean) && !lineOk(row, cl.left[r], cl.right[r])) ok = false;
          else if (col.every(Boolean) && !lineOk(col, cl.top[c], cl.bottom[c])) ok = false;
          else if (cl.left[r] && prefixBad(row.slice(0, c + 1), cl.left[r])) ok = false;
          else if (cl.top[c] && prefixBad(col.slice(0, r + 1), cl.top[c])) ok = false;
          if (ok) rec(i + 1);
          g[i] = 0; if (cnt >= limit) return;
        }
      })(0);
      return cnt;
    }
    function latin() {
      const g = Array(N * N).fill(0);
      (function rec(i) {
        if (i === N * N) return true;
        const r = i / N | 0, c = i % N;
        for (const v of U.shuffle([...Array(N).keys()].map(x => x + 1))) {
          let ok = true; for (let k = 0; k < c; k++) if (g[r * N + k] === v) ok = false; for (let k = 0; k < r; k++) if (g[k * N + c] === v) ok = false;
          if (!ok) continue; g[i] = v; if (rec(i + 1)) return true; g[i] = 0;
        }
        return false;
      })(0);
      return g;
    }
    function makePuzzle() {
      const sol = latin();
      const clues = { top: [], bottom: [], left: [], right: [] };
      for (let k = 0; k < N; k++) {
        clues.left[k] = vis(rowOf(sol, k)); clues.right[k] = vis(rowOf(sol, k).reverse());
        clues.top[k] = vis(colOf(sol, k)); clues.bottom[k] = vis(colOf(sol, k).reverse());
      }
      const g = Array(N * N).fill(0);
      const order = U.shuffle([...Array(N * N).keys()]);
      while (count(g.slice(), clues, 2) !== 1) { const i = order.pop(); g[i] = sol[i]; }
      for (const i of U.shuffle([...Array(N * N).keys()].filter(i => g[i]))) { g[i] = 0; if (count(g.slice(), clues, 2) !== 1) g[i] = sol[i]; }
      const items = U.shuffle([].concat(...['top', 'bottom', 'left', 'right'].map(s => [...Array(N).keys()].map(k => [s, k]))));
      let total = 4 * N; const target = hard ? 0 : Math.ceil(4 * N * 0.7);
      for (const [s, k] of items) {
        if (total <= target) break;
        const keep = clues[s][k]; clues[s][k] = 0;
        if (count(g.slice(), clues, 2) !== 1) clues[s][k] = keep; else total--;
      }
      return { sol, clues, g };
    }
    function newGame() {
      done = true; board.style.opacity = '.4'; ctx.status('Jumboq tayyorlanmoqda…');
      const my = ++gen;
      ctx.after(() => {
        if (my !== gen) return;
        const p = makePuzzle();
        sol = p.sol; clues = p.clues; val = p.g.slice(); given = p.g.map(Boolean);
        sel = given.indexOf(false); done = false; secs = 0; started = false; hist = []; hints = 0; moves = 0; hinted = new Set();
        board.style.opacity = '';
        const avail = Math.min((root.clientWidth || innerWidth - 30), 480) - 20;
        const cs = Math.min(72, Math.floor((avail - 5 * (N + 1) - 2 * 32) / N));
        board.style.setProperty('--cs', cs + 'px');
        board.style.gridTemplateColumns = `32px repeat(${N},var(--cs)) 32px`;
        board.style.gridTemplateRows = `32px repeat(${N},var(--cs)) 32px`;
        draw();
        ctx.status('Chetdagi raqam — shu tomondan nechta bino ko\'rinadi');
      }, 30);
    }
    function drawScore() {
      const b = U.best(`sky-${N}${hard ? 'q' : 'o'}`);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:building-2'), ' Bo\'sh']), value: val ? val.filter(v => !v).length : '–', cls: 'p3' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function clueEl(v, line, fromEnd) {
      let cls = '';
      if (v && line.every(Boolean)) cls = vis(fromEnd ? line.slice().reverse() : line) === v ? 'ok' : 'bad';
      return U.el('div', { class: 'sk-q' }, v ? U.el('b', { class: cls, text: v }) : '');
    }
    function draw(popAt = -1) {
      board.innerHTML = '';
      const bad = new Set();
      for (let i = 0; i < N * N; i++) if (val[i]) { const r = i / N | 0, c = i % N; for (let k = 0; k < N; k++) if ((k !== c && val[r * N + k] === val[i]) || (k !== r && val[k * N + c] === val[i])) bad.add(i); }
      const sv = sel >= 0 ? val[sel] : 0;
      board.append(U.el('div'));
      for (let c = 0; c < N; c++) board.append(clueEl(clues.top[c], colOf(val, c), false));
      board.append(U.el('div'));
      for (let r = 0; r < N; r++) {
        board.append(clueEl(clues.left[r], rowOf(val, r), false));
        for (let c = 0; c < N; c++) {
          const i = r * N + c, v = val[i];
          let cls = 'sk-c' + (given[i] ? ' g' : '') + (hinted.has(i) ? ' hinted' : '') + (bad.has(i) ? ' bad' : '');
          if (i === sel && !done) cls += ' sel'; else if (sv && v === sv) cls += ' same';
          const el = U.el('div', { class: cls, onclick: () => { if (!given[i] && !done) { sel = i; ctx.sound('tick'); draw(); } } });
          if (v) {
            const h = U.el('div', { class: 'b' });
            const col = HUE[v - 1] || HUE[4];
            h.style.cssText = `--b1:${col};--b2:#3a4ea0;--b3:#20285a;height:${i === popAt ? 0 : 14 + (v / N) * 62}%`;
            el.append(h, U.el('span', { text: v }));
            if (i === popAt) ctx.after(() => { h.style.height = (14 + (v / N) * 62) + '%'; }, 20);
          }
          if (done) { el.classList.add('win'); if (el.firstChild) el.firstChild.style.animationDelay = (r + c) * 70 + 'ms'; }
          board.append(el);
        }
        board.append(clueEl(clues.right[r], rowOf(val, r), true));
      }
      board.append(U.el('div'));
      for (let c = 0; c < N; c++) board.append(clueEl(clues.bottom[c], colOf(val, c), true));
      board.append(U.el('div'));
      pad.innerHTML = '';
      for (let d = 1; d <= N; d++) {
        const left = N - val.filter(x => x === d).length;
        pad.append(U.el('button', { class: 'sk-k' + (left <= 0 ? ' full' : ''), onclick: () => input(d) }, [U.el('i', { style: `height:${6 + d * 5}px;background:linear-gradient(90deg,${HUE[d - 1]},#3a4ea0)` }), U.el('b', { text: d })]));
      }
      pad.append(U.el('button', { class: 'sk-k', onclick: () => input(0), 'aria-label': 'O\'chirish' }, [U.icon('lu:delete', { size: 20 }), U.el('b', { text: ' ' })]));
      drawScore();
      return bad.size;
    }
    function input(d) {
      if (done || sel < 0 || given[sel] || val[sel] === d) return;
      hist.push({ i: sel, v: val[sel] }); moves++;
      val[sel] = d; started = true; hinted.delete(sel);
      const errs = draw(d ? sel : -1);
      ctx.sound(!d ? 'click' : errs ? 'error' : 'place');
      check(errs);
    }
    function check(errs) {
      if (val.every((v, i) => v === sol[i])) {
        done = true; draw();
        const k = `sky-${N}${hard ? 'q' : 'o'}`, old = U.best(k), b = hints ? old : U.best(k, secs, false);
        const my = gen;
        ctx.after(() => {
          if (my !== gen) return;
          drawScore();
          ctx.win(`Shahar qurildi! Vaqt: ${U.fmtTime(secs)} · ${moves} yurish` + (hints ? ` · ${hints} ta yordam (rekord hisoblanmaydi)` : old != null && secs < old ? ' · Yangi rekord!' : ''));
          if (!hints && old != null && secs < old) ctx.toast('Yangi rekord!');
        }, 600);
      } else if (errs) ctx.status('Takrorlangan balandliklar bor (qizil)');
      else if (val.every(Boolean)) ctx.status('Jadval to\'ldi, lekin ba\'zi ko\'rsatmalar mos emas');
      else ctx.status(`Bo'sh kataklar: ${val.filter(v => !v).length}`);
    }
    function undo() {
      if (done || !hist.length) return;
      const h = hist.pop(); val[h.i] = h.v; sel = h.i; ctx.sound('move'); check(draw());
    }
    function hint() {
      if (done || !val) return;
      let i = sel;
      if (i < 0 || given[i] || val[i] === sol[i]) { const pool = [...Array(N * N).keys()].filter(j => val[j] !== sol[j]); if (!pool.length) return; i = U.pick(pool); }
      hist.push({ i, v: val[i] });
      val[i] = sol[i]; hints++; hinted.add(i); sel = i; started = true;
      ctx.sound('coin'); check(draw(i));
    }
    ctx.on(window, 'keydown', e => {
      if (done || !val) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (e.key >= '1' && e.key <= String(N)) input(+e.key);
      else if (e.key === '0' || e.key === 'Backspace' || e.key === 'Delete') input(0);
      else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        let r = Math.max(0, sel) / N | 0, c = Math.max(0, sel) % N;
        for (let t = 0; t < N * N; t++) {
          if (e.key === 'ArrowUp') r = (r + N - 1) % N; if (e.key === 'ArrowDown') r = (r + 1) % N;
          if (e.key === 'ArrowLeft') c = (c + N - 1) % N; if (e.key === 'ArrowRight') c = (c + 1) % N;
          if (!given[r * N + c]) break;
        }
        sel = r * N + c; draw();
      }
    });
    newGame();
  },
});
