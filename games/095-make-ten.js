GAMES.register({
  n: 95,
  id: 'make-ten',
  name: "10 ni yig'",
  cat: 'aql',
  icon: 'gi:convergence-target',
  players: '1 kishi',
  desc: "Qo'shni raqamlarni zanjir qilib tanlang — yig'indisi 10 bo'lsa, ular yo'qoladi.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="make-ten-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f2348"/><stop offset="1" stop-color="#0b0d1c"/></linearGradient>
<linearGradient id="make-ten-on" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd58c"/><stop offset="1" stop-color="#ffb547"/></linearGradient>
<filter id="make-ten-gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#make-ten-bg)"/>
<g transform="translate(160 100) rotate(-10) translate(-132 -88)" font-family="Arial,sans-serif" font-weight="900" font-size="22" text-anchor="middle">
${(()=>{const g=[[5,2,8,1,6,3,9],[7,3,4,6,2,8,1],[1,9,2,1,5,4,7],[6,2,7,3,8,1,5]],on={'1-1':1,'1-2':1,'2-2':1,'2-3':1},cols=['','#ff9ec0','#ffb547','#ffe066','#5ad1a6','#6fd3ff','#8fb3ff','#c39bff','#ff8a65','#eef0fb'];let s='';g.forEach((r,y)=>r.forEach((v,x)=>{const k=y+'-'+x,o=on[k];s+=`<g transform="translate(${x*38} ${y*44})"><rect width="34" height="40" rx="8" fill="${o?'url(#make-ten-on)':'#262d55'}" ${o?'filter="url(#make-ten-gl)"':''}/><text x="17" y="28" fill="${o?'#241703':cols[v]}">${v}</text></g>`}));return s})()}
</g>
<g transform="translate(266 36)"><circle r="26" fill="#5ad1a6"/><text y="10" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="#06261b">10</text></g>
</svg>`,
  rules: "6×6 panjarada 1 dan 9 gacha raqamlar bor.\nRaqamlarni zanjir qilib bosing: har bir keyingi katak oldingisiga yonma-yon (yuqori, past, chap yoki o'ng) bo'lishi kerak. Yonma-yon bo'lmagan katakni bossangiz, yangi zanjir boshlanadi.\nYig'indi aynan 10 bo'lsa — kataklar yo'qoladi, yuqoridagilar pastga tushadi, bo'sh joylar yangi raqamlar bilan to'ladi.\nBall: zanjir uzunligining kvadrati — 2 katak = 4, 3 katak = 9, 4 katak = 16 … Uzun zanjirlar ancha foydali!\nYig'indi 10 dan oshsa, tanlov bekor bo'ladi. Zanjirdagi katakni yana bossangiz — shu joygacha qisqaradi.\n«Maslahat» (yoki H) bitta mos zanjirni ko'rsatadi, lekin vaqtdan 5 soniya oladi. Esc — tanlovni bekor qilish.\nVaqt: 90 soniya. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const N = 6, TIME = 90;
    const CSS = `
.mt-wrap{position:relative;width:min(92vw,420px)}
.mt-board{width:100%;aspect-ratio:1;gap:5px;padding:7px;grid-template-columns:repeat(${N},1fr)}
.mt-board .cell{font-size:clamp(22px,7vw,32px);font-weight:900;border-radius:12px;touch-action:manipulation;text-shadow:0 2px 6px rgba(0,0,0,.35)}
.mt-board .cell.in{background:linear-gradient(180deg,#ffc56b,var(--accent));color:#241703!important;text-shadow:none;transform:scale(.94)}
.mt-board .cell.head{box-shadow:0 0 0 3px #fff inset}
.mt-board .cell.mt-hint{box-shadow:0 0 0 3px var(--p3) inset,0 0 16px rgba(110,168,255,.55);animation:mtHint .9s ease-in-out infinite alternate}
@keyframes mtHint{to{box-shadow:0 0 0 3px #b9d3ff inset,0 0 4px rgba(110,168,255,.2)}}
.mt-board .cell.new{animation:drop .35s cubic-bezier(.3,1.4,.6,1) both}
.mt-board .cell.gone{animation:mtGone .3s ease both}
@keyframes mtGone{to{transform:scale(0) rotate(45deg);opacity:0}}
.mt-sum{display:flex;align-items:center;gap:10px;font-weight:700;color:var(--muted);min-height:44px}
.mt-sum .meter{display:flex;gap:3px}
.mt-sum .meter i{width:16px;height:22px;border-radius:5px;background:var(--bg2);border:1px solid var(--line2);transition:background .15s}
.mt-sum .meter i.on{background:linear-gradient(180deg,#ffc56b,var(--accent));border-color:#c98a2a}
.mt-sum .meter.full i.on{background:linear-gradient(180deg,#71e0b8,var(--good));border-color:#2a8f6b}
.mt-sum b{font-size:24px;color:var(--text);font-variant-numeric:tabular-nums;min-width:58px;text-align:right}
.mt-ov{position:absolute;inset:0;z-index:4;display:flex}
.mt-ov .qk-card{max-width:none;height:100%;background:rgba(18,23,49,.94);backdrop-filter:blur(4px);overflow:auto;gap:8px}
@media (max-width:640px){.mt-sum .meter i{width:12px;height:18px}}`;
    // ---- UI kit (local to this game): cards, start screen, countdown, feedback, summary ----
    const K = (css => {
      root.append(U.el('style', { text: `
.qk-card{position:relative;width:100%;max-width:520px;padding:20px 18px;border-radius:22px;background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.05),transparent 60%),linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;transition:border-color .2s,box-shadow .2s}
.qk-card.good{border-color:var(--good);box-shadow:0 0 0 3px rgba(90,209,166,.22),var(--sh-2)}
.qk-card.bad{border-color:var(--bad);box-shadow:0 0 0 3px rgba(255,107,107,.22),var(--sh-2)}
.qk-lbl{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.qk-ic{font-size:54px;line-height:1;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45));color:var(--accent);display:grid;place-items:center;width:84px;height:84px;border-radius:26px;background:radial-gradient(circle at 35% 30%,rgba(255,181,71,.22),rgba(255,181,71,.05) 70%);border:1px solid rgba(255,181,71,.25)}
.qk-ic.good{color:var(--good);background:radial-gradient(circle at 35% 30%,rgba(90,209,166,.25),rgba(90,209,166,.05) 70%);border-color:rgba(90,209,166,.3)}
.qk-ic.bad{color:var(--bad);background:radial-gradient(circle at 35% 30%,rgba(255,107,107,.22),rgba(255,107,107,.05) 70%);border-color:rgba(255,107,107,.3)}
.qk-ic .icon{width:52px;height:52px}
.btn .icon,.key .icon,.choice .icon{vertical-align:-.15em}
.qk-sl{display:inline-flex;align-items:center;gap:4px}.qk-sl .icon{opacity:.75;font-size:1.05em}
.qk-h{margin:0;font-size:clamp(22px,4vw,28px);letter-spacing:-.02em;line-height:1.2}
.qk-p{margin:0;color:var(--muted);max-width:400px;font-size:15px;line-height:1.5}
.qk-kb{font-size:12px;color:var(--dim)}
.qk-kb kbd{font:600 11px var(--mono);padding:1px 6px;border-radius:5px;border:1px solid var(--line2);border-bottom-width:2px;background:var(--bg2);color:var(--muted)}
.qk-float{position:absolute;left:50%;top:28%;z-index:3;font-size:30px;font-weight:850;color:var(--good);pointer-events:none;white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.6);animation:qkF .9s var(--ease) forwards}
.qk-float.bad{color:var(--bad)}
@keyframes qkF{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}25%{opacity:1;transform:translate(-50%,-8px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-56px) scale(1)}}
.qk-cd{font-size:110px;font-weight:850;line-height:1;color:var(--accent);text-shadow:0 8px 30px rgba(255,181,71,.35);animation:qkC .75s var(--ease) both;font-variant-numeric:tabular-nums}
@keyframes qkC{0%{opacity:0;transform:scale(1.9)}35%{opacity:1;transform:scale(1)}100%{opacity:.2;transform:scale(.85)}}
.qk-pop{animation:qkP .32s var(--ease)}
@keyframes qkP{40%{transform:scale(1.07)}}
.qk-dots{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;align-items:center;min-height:14px}
.qk-dots i{width:11px;height:11px;border-radius:50%;background:var(--bg2);border:1.5px solid var(--line2);transition:all .25s var(--ease)}
.qk-dots i.cur{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,181,71,.25);transform:scale(1.25)}
.qk-dots i.ok{background:var(--good);border-color:var(--good)}
.qk-dots i.no{background:var(--bad);border-color:var(--bad)}
.qk-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px;width:100%}
.qk-stat{padding:10px 6px;border-radius:14px;background:var(--bg2);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:2px}
.qk-stat b{font-size:24px;line-height:1.1;font-variant-numeric:tabular-nums}
.qk-stat small{font-size:12px;color:var(--muted);font-weight:600}
.qk-stat.good b{color:var(--good)}.qk-stat.acc b{color:var(--accent)}.qk-stat.bad b{color:var(--bad)}
.qk-miss{width:100%;display:flex;flex-direction:column;gap:6px;text-align:left;max-height:240px;overflow:auto}
.qk-miss h4{margin:4px 0 0;font-size:13px;color:var(--muted);font-weight:700}
.qk-miss div{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;padding:8px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--line);font-size:14px}
.qk-miss .q{flex:1 1 150px;font-weight:600}
.qk-miss s{color:#ff9a9a}.qk-miss em{font-style:normal;color:var(--good);font-weight:700}
.qk-ch .choice{position:relative;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.25;-webkit-tap-highlight-color:transparent}
.qk-ch .choice .qk-k{position:absolute;left:9px;top:6px;font-size:11px;font-weight:700;color:var(--dim)}
.qk-ch .choice.good .qk-k,.qk-ch .choice.bad .qk-k{color:rgba(255,255,255,.7)}
.qk-ch .choice:disabled{cursor:default}
.qk-ch .choice:disabled:hover{transform:none}
.qk-ch .choice:disabled:not(.good):not(.bad){opacity:.5;border-color:var(--line)}
.qk-disp{min-width:180px;max-width:100%;min-height:60px;padding:6px 18px;border-radius:16px;background:var(--bg2);border:2px solid var(--line2);font-size:34px;font-weight:800;letter-spacing:.04em;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums;transition:border-color .15s,box-shadow .15s;word-break:break-all}
.qk-disp.on{border-color:var(--accent);box-shadow:var(--sh-glow)}
.qk-disp.good{border-color:var(--good);box-shadow:0 0 0 3px rgba(90,209,166,.25)}
.qk-disp.bad{border-color:var(--bad);box-shadow:0 0 0 3px rgba(255,107,107,.25)}
.qk-disp.on::after{content:"";width:3px;height:.9em;margin-left:3px;border-radius:2px;background:var(--accent);animation:qkB 1s steps(1) infinite}
@keyframes qkB{50%{opacity:0}}
.qk-pad{max-width:290px}
.qk-pad .key{max-width:none;min-height:54px;font-size:22px;touch-action:manipulation}
.qk-pad .key.ok{background:linear-gradient(180deg,#ffc56b,var(--accent));color:#241703;border-color:#c98a2a;font-size:18px}
.qk-pad .key.del{font-size:20px;color:var(--muted)}
.qk-pad .key:disabled{opacity:.35;cursor:default}
.qk-sb .score{min-width:84px}
@media (hover:none){.qk-ch .choice .qk-k,.qk-kb{display:none}}
@media (max-width:640px){.qk-sb{gap:6px;width:100%;flex-wrap:nowrap}.qk-sb .score{min-width:0;flex:1 1 0;padding:6px 2px;border-radius:12px}.qk-sb .score b{font-size:19px}.qk-sb .score small{font-size:11px;gap:4px;white-space:nowrap}.qk-card{padding:16px 12px;border-radius:20px}.qk-cd{font-size:92px}.qk-pad .key{min-height:48px}}
` + css }));
      let epoch = 0;
      const k = {
        cancel() { epoch++; },
        // run fn after ms unless K.cancel() was called in between
        later(fn, ms) { const e = epoch; return ctx.after(() => { if (e === epoch) fn(); }, ms); },
        // icon name ('gi:..'/'lu:..') or plain text -> node
        ic(name, o = {}) { return typeof name === 'string' && /^(gi|lu):/.test(name) ? U.icon(name, o) : document.createTextNode(name == null ? '' : String(name)); },
        // label with leading icon: K.lab('lu:play', ' Boshlash')
        lab(name, text, o) { return [k.ic(name, o), text]; },
        // scoreboard label with icon
        sl(name, text) { return U.el('span', { class: 'qk-sl' }, [U.icon(name), text]); },
        card(cls = '', kids = []) { return U.el('div', { class: 'qk-card ' + cls }, kids); },
        float(parent, text, bad) { const f = U.el('div', { class: 'qk-float' + (bad ? ' bad' : ''), text }); parent.append(f); ctx.after(() => f.remove(), 950); },
        flash(el, cls) { el.classList.remove('good', 'bad', 'shake', 'qk-pop'); void el.offsetWidth; if (cls) el.classList.add(cls, cls === 'bad' ? 'shake' : 'qk-pop'); },
        dots(n) { const d = U.el('div', { class: 'qk-dots' }); d.set = (res, cur) => { d.innerHTML = ''; for (let i = 0; i < n; i++) d.append(U.el('i', { class: res[i] === true ? 'ok' : res[i] === false ? 'no' : i === cur ? 'cur' : '' })); }; d.set([], -1); return d; },
        bar() { const b = U.el('div', { class: 'bar' }, [U.el('i')]); b.set = f => { f = Math.max(0, Math.min(1, f)); b.firstChild.style.width = f * 100 + '%'; b.classList.toggle('warn', f < .25); }; b.set(1); return b; },
        intro(box, o) {
          box.className = 'qk-card ' + (o.cls || ''); box.innerHTML = '';
          box.append(U.el('div', { class: 'qk-ic ' + (o.iconCls || '') }, [k.ic(o.icon || 'lu:target')]), U.el('h2', { class: 'qk-h', text: o.title || 'Tayyormisiz?' }), o.text ? U.el('p', { class: 'qk-p', text: o.text }) : '',
            U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); o.onStart(); } }, o.button || k.lab('lu:play', ' Boshlash')),
            U.el('div', { class: 'qk-kb', html: o.kb || '<kbd>Enter</kbd> — boshlash' }));
        },
        countdown(box, done) {
          const e = epoch; let n = 3;
          const step = () => { if (e !== epoch) return; if (!n) return done(); box.innerHTML = ''; box.append(U.el('div', { class: 'qk-cd', text: n })); ctx.sound('tick'); n--; ctx.after(step, 700); };
          box.className = 'qk-card ' + (box.dataset.cls || ''); step();
        },
        summary(box, o) {
          box.className = 'qk-card qk-sum ' + (o.cls || ''); box.innerHTML = '';
          box.append(U.el('div', { class: 'qk-ic pop ' + (o.iconCls || '') }, [k.ic(o.icon)]), U.el('h2', { class: 'qk-h', text: o.title }), o.text ? U.el('p', { class: 'qk-p', text: o.text }) : '');
          if (o.stats) box.append(U.el('div', { class: 'qk-stats' }, o.stats.map(([l, v, c]) => U.el('div', { class: 'qk-stat ' + (c || '') }, [U.el('b', { text: v }), U.el('small', { text: l })]))));
          if (o.miss && o.miss.length) box.append(U.el('div', { class: 'qk-miss' }, [U.el('h4', { text: o.missTitle || 'Xatolar ustida ishlash' }),
            ...o.miss.map(([q, y, r]) => U.el('div', {}, [U.el('span', { class: 'q' }, [q]), y != null ? U.el('s', { text: y }) : '', U.el('em', { text: '✓ ' + r })]))]));
          if (o.again) box.append(U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); o.again(); } }, o.againText || k.lab('lu:rotate-ccw', ' Qayta o\'ynash')), U.el('div', { class: 'qk-kb', html: '<kbd>Enter</kbd> — qayta o\'ynash' }));
        },
        // U.best wrapper: returns {best, isNew} and toasts on a new record
        record(id, score, higher = true) {
          const old = U.best(id); const best = U.best(id, score, higher);
          const isNew = old == null ? (higher ? score > 0 : true) : (higher ? score > old : score < old);
          if (isNew) ctx.toast('Yangi rekord!');
          return { best, isNew, old };
        },
        choices(list, pick, cls = '') {
          const c = U.el('div', { class: 'choices qk-ch ' + cls });
          list.forEach((t, i) => c.append(U.el('button', { class: 'choice', onclick: e => { e.currentTarget.blur(); pick(i, e.currentTarget); } }, [U.el('span', { class: 'qk-k', text: i + 1 }), U.el('span', { class: 'qk-t', text: t })])));
          return c;
        },
        reveal(c, right, picked) { [...c.children].forEach((b, i) => { b.disabled = true; if (i === right) k.flash(b, 'good'); else if (i === picked) k.flash(b, 'bad'); }); },
        pad(onKey) {
          const p = U.el('div', { class: 'kbd-pad qk-pad' });
          [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['⌫', '0', 'OK']].forEach(r => p.append(U.el('div', { class: 'krow' }, r.map(x =>
            U.el('button', { class: 'key' + (x === 'OK' ? ' ok' : x === '⌫' ? ' del' : ''), 'aria-label': x === '⌫' ? 'O\'chirish' : x, onclick: e => { e.currentTarget.blur(); onKey(x); } }, x === 'OK' ? k.lab('lu:check', ' OK') : x === '⌫' ? [U.icon('lu:delete')] : x)))));
          return p;
        },
      };
      return k;
    })(CSS);

    const COLORS = ['', '#ff9ec0', '#ffb547', '#ffe066', '#5ad1a6', '#6fd3ff', '#8fb3ff', '#c39bff', '#ff8a65', '#eef0fb'];
    let grid, sel = [], score = 0, left = TIME, running = false, playing = false, endAt = 0, chains = 0, longest = 0, cleared = 0, hints = 0, hintSet = new Set(), tickAt, fresh = new Set();
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const meter = U.el('div', { class: 'meter' });
    const sumB = U.el('b');
    const sumEl = U.el('div', { class: 'mt-sum' }, ["Yig'indi", meter, sumB]);
    for (let i = 0; i < 10; i++) meter.append(U.el('i'));
    const board = U.el('div', { class: 'board mt-board' });
    const ovCard = K.card();
    const ov = U.el('div', { class: 'mt-ov' }, [ovCard]);
    const wrap = U.el('div', { class: 'mt-wrap' }, [board, ov]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); if (running) { sel = []; draw(); } } }, K.lab('lu:x', ' Bekor qilish')), U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); hint(); } }, K.lab('lu:lightbulb', ' Maslahat (−5 s)')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', " Yangi o'yin"))]), sb, bar, sumEl, wrap);
    ctx.on(window, 'keydown', e => {
      if (e.key === 'Enter' && !running && !ovCard.querySelector('.qk-cd')) { e.preventDefault(); begin(); }
      else if (e.key === 'Escape' && running) { sel = []; draw(); }
      else if ((e.key === 'h' || e.key === 'H') && running) hint();
    });
    const rnd = () => U.randInt(1, 9);
    const adj = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
    // Returns one chain (list of cell keys) whose sum is exactly 10, or null.
    function findChain() {
      const seen = new Set(), path = [];
      function dfs(r, c, s) {
        if (s === 10) return true;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= N || nc >= N) continue;
          const k = nr * N + nc; if (seen.has(k) || s + grid[nr][nc] > 10) continue;
          seen.add(k); path.push(k); if (dfs(nr, nc, s + grid[nr][nc])) return true; seen.delete(k); path.pop();
        }
        return false;
      }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { seen.clear(); seen.add(r * N + c); path.length = 0; path.push(r * N + c); if (dfs(r, c, grid[r][c])) return path.slice(); }
      return null;
    }
    const hasMove = () => !!findChain();
    function hint() {
      if (!running) return;
      const ch = findChain(); if (!ch) return;
      hints++; endAt -= 5000; sel = []; hintSet = new Set(ch);
      ctx.sound('pop'); K.float(wrap, '−5 s', true);
      ctx.status(`Maslahat: ${ch.map(k => grid[Math.floor(k / N)][k % N]).join(' + ')} = 10`);
      draw();
    }
    function fill() { do grid = Array.from({ length: N }, () => Array.from({ length: N }, rnd)); while (!hasMove()); }
    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:link', ' Zanjirlar'), value: chains },
        { label: K.sl('lu:timer', ' Vaqt'), value: Math.ceil(left), cls: running && left <= 10 ? 'p4' : '', active: running && left <= 10 },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('make-ten') ?? 0, cls: 'best' },
      ]);
      bar.set(left / TIME);
    }
    function draw() {
      board.innerHTML = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const i = sel.findIndex(p => p.r === r && p.c === c);
        const v = grid[r][c];
        const cell = U.el('div', { class: 'cell' + (i >= 0 ? ' in' : '') + (hintSet.has(r * N + c) ? ' mt-hint' : '') + (i >= 0 && i === sel.length - 1 ? ' head' : '') + (fresh.has(r * N + c) ? ' new' : ''), style: `color:${COLORS[v]}` }, String(v));
        cell.addEventListener('pointerdown', e => { e.preventDefault(); tap(r, c); });
        board.append(cell);
      }
      fresh.clear();
      const s = sel.reduce((a, p) => a + grid[p.r][p.c], 0);
      [...meter.children].forEach((m, k) => m.classList.toggle('on', k < s));
      meter.classList.toggle('full', s === 10);
      sumB.textContent = `${s}/10`;
      drawScore();
    }
    function tap(r, c) {
      if (!running) return;
      hintSet.clear();
      const i = sel.findIndex(p => p.r === r && p.c === c);
      if (i >= 0) { sel = sel.slice(0, i === sel.length - 1 ? i : i + 1); ctx.sound('click'); draw(); return; }
      const p = { r, c };
      if (sel.length && !adj(sel[sel.length - 1], p)) sel = [p]; else sel.push(p);
      const s = sel.reduce((a, q) => a + grid[q.r][q.c], 0);
      if (s === 10) return clearChain();
      if (s > 10) { sel = []; ctx.sound('error'); K.flash(board, 'bad'); ctx.status("10 dan oshib ketdi — qaytadan tanlang"); }
      else { ctx.sound('click'); ctx.status(`Yana ${10 - s} kerak`); }
      draw();
    }
    function clearChain() {
      const n = sel.length, pts = n * n;
      score += pts; chains++; cleared += n; longest = Math.max(longest, n);
      const gone = new Set(sel.map(q => q.r * N + q.c));
      sel = []; running = false;
      // vanish animation first, then gravity
      [...board.children].forEach((el, k) => { if (gone.has(k)) el.classList.add('gone'); });
      ctx.sound(n >= 4 ? 'win' : 'coin'); K.float(wrap, `+${pts}`);
      ctx.status(n >= 4 ? `Zo'r! ${n} katakli zanjir: +${pts}` : `+${pts} ball!`);
      K.later(() => {
        for (let col = 0; col < N; col++) {
          const keep = [];
          for (let row = N - 1; row >= 0; row--) if (!gone.has(row * N + col)) keep.push(grid[row][col]);
          const born = N - keep.length;
          for (let row = N - 1, k = 0; row >= 0; row--, k++) { grid[row][col] = k < keep.length ? keep[k] : rnd(); if (row < born) fresh.add(row * N + col); }
        }
        let guard = 0;
        while (!hasMove() && guard++ < 100) grid[U.rand(N)][U.rand(N)] = rnd();
        if (!hasMove()) fill();
        if (playing) running = true;
        draw();
      }, 260);
    }
    function intro() {
      K.cancel(); running = false; playing = false; score = 0; left = TIME; chains = 0; sel = []; hintSet.clear();
      fill(); draw(); ov.style.display = '';
      K.intro(ovCard, { icon: 'gi:convergence-target', text: 'Yonma-yon raqamlardan yig\'indisi 10 bo\'lgan zanjir tuzing. Uzun zanjir — katta ball! 90 soniya.', onStart: begin });
      ctx.status('Tayyormisiz? «Boshlash» ni bosing');
    }
    function begin() {
      K.cancel(); running = false; playing = false; score = 0; left = TIME; chains = 0; longest = 0; cleared = 0; hints = 0; sel = []; hintSet.clear(); tickAt = 6;
      fill(); draw(); ov.style.display = ''; ctx.status('Diqqat…');
      K.countdown(ovCard, () => { ov.style.display = 'none'; running = true; playing = true; endAt = performance.now() + TIME * 1000; fresh = new Set([...Array(N * N).keys()]); draw(); ctx.status("Yig'indisi 10 bo'lgan zanjir tuzing"); });
    }
    ctx.every(() => {
      if (!playing) return;
      // real elapsed time, so the clock is exact even if timers are throttled
      left = Math.max(0, (endAt - performance.now()) / 1000);
      if (left <= tickAt && left > 0) { ctx.sound('tick'); tickAt = Math.ceil(left) - 1; }
      if (left <= 0) { left = 0; finish(); return; }
      drawScore();
    }, 100);
    function finish() {
      K.cancel(); running = false; playing = false; sel = []; hintSet.clear(); draw();
      const rec = K.record('make-ten', score);
      ov.style.display = '';
      K.summary(ovCard, {
        icon: rec.isNew ? 'lu:trophy' : score >= 120 ? 'lu:flame' : score >= 60 ? 'lu:thumbs-up' : 'lu:alarm-clock',
        title: 'Vaqt tugadi!',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`,
        stats: [['Ball', score, 'acc'], ['Zanjirlar', chains, 'good'], ['Eng uzun', longest + ' katak'], ['O\'rtacha', (chains ? cleared / chains : 0).toFixed(1) + ' katak'], ['Maslahat', hints]],
        again: begin,
      });
      // time-over is a neutral ending; the trophy is only for a new record
      if (rec.isNew) ctx.win(`Yangi rekord: ${score} ball!`);
      else ctx.done(`Vaqt tugadi: ${score} ball, ${chains} ta zanjir. Rekord: ${rec.best}`, 'lu:alarm-clock');
    }
    intro();
  },
});
