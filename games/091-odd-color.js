GAMES.register({
  n: 91,
  id: 'odd-color',
  name: 'Boshqa rang',
  cat: 'aql',
  icon: 'gi:prism',
  players: '1 kishi',
  desc: "Bir xil rangdagi kataklar orasidan biroz farq qiluvchisini toping.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="odd-color-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1636"/><stop offset="1" stop-color="#0a0c18"/></linearGradient>
<radialGradient id="odd-color-lens" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="320" height="200" fill="url(#odd-color-bg)"/>
<g transform="translate(160 100) rotate(-8)">
${Array.from({length:30},(_,i)=>{const x=(i%6-3)*34,y=(Math.floor(i/6)-2.5)*34;return `<rect x="${x+2}" y="${y+2}" width="30" height="30" rx="7" fill="hsl(${200+ (i%6)*22},70%,${i===15?64:52}%)"/>`}).join('')}
</g>
<g transform="translate(176 106)"><circle r="30" fill="url(#odd-color-lens)" stroke="#fff" stroke-width="5"/><path d="M21 21L46 46" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M21 21L46 46" stroke="#ffb547" stroke-width="5" stroke-linecap="round"/></g>
</svg>`,
  rules: "Barcha kataklar bir xil rangda, faqat bittasi biroz boshqacha (ochroq yoki to'qroq).\nO'sha katakni bosing! Har bir topilgan katak — 1 ball.\nHar 3 ballda panjara kattalashadi (2×2 dan 8×8 gacha), farq esa asta-sekin kichrayadi.\nVaqt: 60 soniya. Noto'g'ri bosish vaqtdan 3 soniya oladi.\nKetma-ket 5 ta xatosiz topsangiz — seriya bonusi: +2 soniya.\nVaqt tugaganda to'g'ri katak ko'rsatiladi, so'ng natijalar: o'rtacha va eng tez topish vaqti, eng uzun seriya, aniqlik.\nEnter — boshlash / qayta boshlash.\nRekord — eng ko'p ball. Yangi rekord bo'lsa, kubok beriladi.",
  start(root, ctx) {
    const TIME = 60;
    const CSS = `
.oc-board{display:grid;gap:5px;width:min(92vw,440px);aspect-ratio:1;padding:7px;border-radius:20px;background:linear-gradient(145deg,#2a3158,#1b2140);border:1px solid var(--line2);box-shadow:var(--sh-2);transition:box-shadow .2s}
.oc-board.good{box-shadow:0 0 0 3px rgba(90,209,166,.4),var(--sh-2)}
.oc-board.bad{box-shadow:0 0 0 3px rgba(255,107,107,.4),var(--sh-2)}
.oc-c{cursor:pointer;transition:transform .08s,filter .15s;box-shadow:inset 0 -3px 6px rgba(0,0,0,.18),inset 0 2px 3px rgba(255,255,255,.18);animation:ocIn .25s var(--ease) both;touch-action:manipulation}
.oc-c:hover{filter:brightness(1.06)}
.oc-c:active{transform:scale(.93)}
.oc-c.miss{animation:shake .3s;outline:3px solid var(--bad);outline-offset:-3px}
.oc-c.show{outline:4px solid #fff;outline-offset:-4px;box-shadow:0 0 0 4px var(--accent),0 0 24px rgba(255,181,71,.8);z-index:1;animation:pulse 1s infinite}
@keyframes ocIn{from{transform:scale(.6);opacity:0}}
.oc-wrap{position:relative}
.oc-wrap>.qk-card{position:absolute;inset:0;max-width:none;z-index:3;background:rgba(18,23,49,.93);backdrop-filter:blur(4px);overflow:auto;gap:8px}
.oc-lvl{font-size:13px;color:var(--muted);font-weight:700}`;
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

    let score = 0, left = TIME, running = false, odd = -1, n = 3, errors = 0, tickAt, diffNow = 0;
    let endAt = 0, streak = 0, bestStreak = 0, times = [], roundAt = 0, gen = 0;
    const now = () => performance.now();
    const syncLeft = () => { left = Math.max(0, (endAt - now()) / 1000); };
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const board = U.el('div', { class: 'oc-board' });
    const over = K.card();
    const wrap = U.el('div', { class: 'oc-wrap' }, [board, over]);
    const lvl = U.el('div', { class: 'oc-lvl' });
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px' }, K.lab('lu:timer', ' 60 soniya')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, bar, lvl, wrap);
    ctx.on(window, 'keydown', e => { if (e.key === 'Enter' && !running && !over.querySelector('.qk-cd')) { e.preventDefault(); begin(); } });

    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:grid-3x3', ' Panjara'), value: `${n}×${n}` },
        { label: K.sl('lu:timer', ' Vaqt'), value: Math.ceil(left), cls: running && left <= 10 ? 'p4' : '', active: running && left <= 10 },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('odd-color') ?? 0, cls: 'best' },
      ]);
      bar.set(left / TIME);
      if (running) {
        const toNext = n < 8 ? 3 - (score % 3) : 0;
        lvl.replaceChildren(
          U.el('span', { class: 'qk-sl' }, [U.icon('lu:contrast'), ` Farq: ${diffNow.toFixed(0)}%`]), ' · ',
          U.el('span', { class: 'qk-sl', style: streak >= 3 ? 'color:var(--accent)' : '' }, [U.icon('lu:flame'), ` Seriya: ${streak}`]), ' · ',
          U.el('span', { class: 'qk-sl', style: errors ? 'color:var(--bad)' : '' }, [U.icon('lu:x'), ` Xato: ${errors}`]),
          toNext ? ' · ' : '', toNext ? U.el('span', { class: 'qk-sl' }, [U.icon('lu:grid-3x3'), ` ${n + 1}×${n + 1} gacha: ${toNext}`]) : '');
      } else lvl.textContent = '';
    }
    function demo() {
      n = 3; board.style.gridTemplateColumns = board.style.gridTemplateRows = 'repeat(3,1fr)'; board.innerHTML = '';
      const h = U.rand(360);
      for (let i = 0; i < 9; i++) board.append(U.el('div', { class: 'oc-c', style: `border-radius:12px;background:hsl(${h},60%,${i === 4 ? 58 : 48}%)` }));
    }
    function intro() {
      K.cancel(); gen++; running = false; score = 0; left = TIME; errors = 0; streak = 0; bestStreak = 0; times = [];
      demo(); drawScore(); over.style.display = '';
      K.intro(over, { icon: 'gi:palette', text: 'Bir katak boshqalardan biroz farq qiladi — uni toping! 60 soniya, har xato −3 soniya.', onStart: begin });
      ctx.status('Tayyormisiz? «Boshlash» ni bosing');
    }
    function begin() {
      K.cancel(); const g = ++gen; running = false; score = 0; left = TIME; errors = 0; tickAt = 6; streak = 0; bestStreak = 0; times = [];
      demo(); drawScore(); over.style.display = ''; ctx.status('Diqqat…');
      K.countdown(over, () => { if (g !== gen) return; over.style.display = 'none'; endAt = now() + TIME * 1000; running = true; level(); ctx.status('Boshqacha katakni toping!'); });
    }
    function level() {
      n = Math.min(8, 2 + Math.floor(score / 3));
      diffNow = Math.max(4, 26 - score * 0.9);
      const h = U.rand(360), s = U.randInt(45, 80), l = U.randInt(38, 58);
      const lOdd = Math.max(12, Math.min(88, l + (Math.random() < 0.5 ? diffNow : -diffNow)));
      odd = U.rand(n * n);
      const grew = board.dataset.n && +board.dataset.n !== n; board.dataset.n = n;
      board.style.gridTemplateColumns = board.style.gridTemplateRows = `repeat(${n},1fr)`;
      board.innerHTML = ''; roundAt = now();
      if (grew) { board.classList.remove('qk-pop'); void board.offsetWidth; board.classList.add('qk-pop'); }
      for (let i = 0; i < n * n; i++) {
        const c = U.el('div', { class: 'oc-c', style: `border-radius:${n > 6 ? 6 : n > 4 ? 9 : 13}px;background:hsl(${h},${s}%,${i === odd ? lOdd : l}%);animation-delay:${(i % n + Math.floor(i / n)) * 12}ms` });
        c.addEventListener('pointerdown', e => { e.preventDefault(); hit(i, c); });
        board.append(c);
      }
      drawScore();
    }
    function hit(i, c) {
      if (!running) return;
      if (i === odd) {
        score++; streak++; bestStreak = Math.max(bestStreak, streak); times.push(now() - roundAt);
        ctx.sound('coin'); K.flash(board, 'good'); ctx.after(() => board.classList.remove('good'), 350);
        if (streak % 5 === 0) { endAt += 2000; syncLeft(); K.float(wrap, `Seriya ${streak}! +2 s`); ctx.toast(`Seriya: ${streak} ta xatosiz — +2 soniya`, 1400, 'lu:flame'); }
        else K.float(wrap, '+1');
        if (score % 3 === 0 && n < 8) ctx.status(`Daraja oshdi: ${Math.min(8, 2 + Math.floor(score / 3))}×${Math.min(8, 2 + Math.floor(score / 3))}`);
        level();
      } else {
        errors++; streak = 0; endAt -= 3000; syncLeft();
        ctx.sound('error'); K.float(wrap, '−3 s', true);
        c.classList.remove('miss'); void c.offsetWidth; c.classList.add('miss');
        drawScore();
      }
    }
    ctx.every(() => {
      if (!running) return;
      syncLeft();
      if (left <= tickAt && left > 0) { ctx.sound('tick'); tickAt = Math.ceil(left) - 1; }
      if (left <= 0) { left = 0; finish(); return; }
      drawScore();
    }, 100);
    function finish() {
      running = false; const g = gen;
      const rec = K.record('odd-color', score);
      const avg = times.length ? times.reduce((a, b) => a + b, 0) / times.length / 1000 : 0;
      const fast = times.length ? Math.min(...times) / 1000 : 0;
      const acc = score + errors ? Math.round(score / (score + errors) * 100) : 0;
      if (board.children[odd]) board.children[odd].classList.add('show');
      drawScore();
      ctx.status('Vaqt tugadi! To\'g\'ri katak belgilandi');
      K.later(() => {
        if (g !== gen) return;
        if (board.children[odd]) board.children[odd].classList.remove('show');
        over.style.display = '';
        K.summary(over, {
          icon: rec.isNew ? 'lu:trophy' : score >= 20 ? 'gi:eagle-emblem' : score >= 10 ? 'lu:thumbs-up' : 'gi:palette',
          title: rec.isNew ? 'Yangi rekord!' : 'Vaqt tugadi!',
          text: rec.isNew ? (rec.old != null ? `Oldingi rekord: ${rec.old} ball` : 'Birinchi natijangiz saqlandi!') : (score >= rec.best - 2 && score > 0 ? `Rekordga juda yaqin! Rekord: ${rec.best} ball` : `Rekord: ${rec.best} ball`),
          stats: [['Ball', score, 'acc'], ['Panjara', `${n}×${n}`], ['Xatolar', errors, errors ? 'bad' : 'good'], ['Aniqlik', acc + '%', acc >= 90 ? 'good' : acc < 60 ? 'bad' : ''],
            ["O'rtacha vaqt", times.length ? avg.toFixed(2) + ' s' : '—'], ['Eng tez', times.length ? fast.toFixed(2) + ' s' : '—', 'good'], ['Eng uzun seriya', bestStreak], ['Eng kichik farq', diffNow.toFixed(0) + '%']],
          again: begin,
        });
      }, 1400);
      if (rec.isNew) ctx.win(`Yangi rekord: ${score} ball!`);
      else ctx.done(`Vaqt tugadi! ${score} ball` + (score >= 20 ? ' — zo\'r natija!' : ''), 'lu:timer');
    }
    intro();
  },
});
