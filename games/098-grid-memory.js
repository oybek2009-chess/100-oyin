GAMES.register({
  n: 98,
  id: 'grid-memory',
  name: 'Panjara xotirasi',
  cat: 'aql',
  icon: 'gi:thought-bubble',
  players: '1 kishi',
  desc: "Yonib o'chgan kataklarni eslab qoling va ularni qayta bosing.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="grid-memory-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2a2a"/><stop offset="1" stop-color="#0a0c18"/></linearGradient>
<radialGradient id="grid-memory-lit" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff1c9"/><stop offset=".6" stop-color="#ffb547"/><stop offset="1" stop-color="#d48a1c"/></radialGradient>
<radialGradient id="grid-memory-ok" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#d8fff0"/><stop offset=".6" stop-color="#5ad1a6"/><stop offset="1" stop-color="#24896a"/></radialGradient>
<filter id="grid-memory-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#grid-memory-bg)"/>
<g transform="translate(160 112) scale(1 .58) rotate(45)">
${Array.from({length:25},(_,i)=>{const x=(i%5-2.5)*38,y=(Math.floor(i/5)-2.5)*38,lit=[1,7,13,17,21].includes(i),ok=[8,12].includes(i);return `<rect x="${x+3}" y="${y+3}" width="32" height="32" rx="7" fill="${lit?'url(#grid-memory-lit)':ok?'url(#grid-memory-ok)':'#1f2a4a'}" ${lit||ok?'filter="url(#grid-memory-gl)"':'stroke="#2f3a66"'}/>`}).join('')}
</g>
<g fill="#ffd58c" opacity=".7">${Array.from({length:10},(_,i)=>`<circle cx="${30+i*29}" cy="${20+(i*53)%40}" r="${1+(i%3)}"/>`).join('')}</g>
</svg>`,
  rules: "Panjarada bir nechta katak qisqa vaqt yonadi, so'ng o'chadi.\nYongan kataklarni xotiradan bosing — tartib muhim emas. Nechta katak qolgani yuqorida ko'rsatiladi.\nHammasini topsangiz — keyingi daraja: kataklar soni ortadi, panjara 3×3 dan 6×6 gacha kattalashadi.\nNoto'g'ri katak bosilsa — bitta jon ketadi, to'g'ri kataklar ko'rsatiladi va daraja qaytadan boshlanadi. 3 ta jon bor.\nMaslahat: yongan kataklarni shakl (harf, chiziq, uchburchak) sifatida eslang.\nOxirida o'tilgan darajalar, eng ko'p eslab qolingan kataklar va bosishlar aniqligi ko'rsatiladi. Enter — boshlash.\nRekord — erishilgan eng yuqori daraja.",
  start(root, ctx) {
    const CSS = `
.gm-wrap{position:relative;width:min(92vw,420px)}
.gm-board{display:grid;gap:7px;width:100%;aspect-ratio:1;padding:9px;border-radius:22px;background:linear-gradient(145deg,#2a3158,#1b2140);border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.06)}
.gm-c{border-radius:12px;background:linear-gradient(180deg,#232a4e,#1c2240);box-shadow:inset 0 -3px 6px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.05);cursor:pointer;transition:background .18s,transform .12s,box-shadow .18s;touch-action:manipulation}
.gm-c:active{transform:scale(.94)}
.gm-c.lit{background:radial-gradient(circle at 40% 35%,#ffe2a8,var(--accent) 60%,#d48a1c);box-shadow:0 0 18px rgba(255,181,71,.65),inset 0 -3px 6px rgba(0,0,0,.2);animation:qkP .3s var(--ease)}
.gm-c.ok{background:radial-gradient(circle at 40% 35%,#b8f5df,var(--good) 60%,#24896a);box-shadow:0 0 14px rgba(90,209,166,.55);animation:qkP .25s var(--ease)}
.gm-c.miss{background:radial-gradient(circle at 40% 35%,#ffb3b3,var(--bad) 60%,#a83a3a);animation:shake .35s}
.gm-c.was{box-shadow:inset 0 0 0 3px var(--accent);background:rgba(255,181,71,.18)}
.gm-board.locked .gm-c{cursor:default}
.gm-left{display:flex;align-items:center;gap:8px;min-height:30px;font-weight:700;color:var(--muted)}
.gm-left i{width:12px;height:12px;border-radius:4px;background:var(--bg2);border:1px solid var(--line2);transition:all .2s}
.gm-left i.on{background:var(--good);border-color:var(--good)}
.gm-ov{position:absolute;inset:0;z-index:4;display:flex}
.gm-ov .qk-card{max-width:none;height:100%;background:rgba(18,23,49,.94);backdrop-filter:blur(4px);overflow:auto;gap:8px}`;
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

    let level = 1, lives = 3, size = 3, targets = new Set(), found = new Set(), phase = 'idle', best = 0, mistakes = 0, hits = 0, maxCells = 0;
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const leftEl = U.el('div', { class: 'gm-left' });
    const board = U.el('div', { class: 'gm-board locked' });
    const ovCard = K.card();
    const ov = U.el('div', { class: 'gm-ov' }, [ovCard]);
    const wrap = U.el('div', { class: 'gm-wrap' }, [board, ov]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px;color:#ff8a9a' }, K.lab('lu:heart', ' 3 ta jon')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', " Yangi o'yin"))]), sb, leftEl, wrap);
    ctx.on(window, 'keydown', e => { if (e.key === 'Enter' && (phase === 'idle' || phase === 'over')) { e.preventDefault(); begin(); } });
    const cells = [];
    function drawScore() {
      sb.set([
        { label: K.sl('lu:layers', ' Daraja'), value: level },
        { label: K.sl('lu:heart', ' Jonlar'), value: lives + ' / 3' },
        { label: K.sl('lu:grid-2x2', ' Kataklar'), value: targets.size || '—' },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('grid-memory') ?? 0, cls: 'best' },
      ]);
    }
    function drawLeft() {
      leftEl.innerHTML = '';
      if (phase === 'input' || phase === 'wait') { leftEl.append('Topildi:'); for (let i = 0; i < targets.size; i++) leftEl.append(U.el('i', { class: i < found.size ? 'on' : '' })); }
      else if (phase === 'show') leftEl.append(...K.lab('lu:eye', ' Eslab qoling…'));
    }
    function build() {
      size = level <= 2 ? 3 : level <= 5 ? 4 : level <= 9 ? 5 : 6;
      board.style.gridTemplateColumns = board.style.gridTemplateRows = `repeat(${size},1fr)`;
      board.style.gap = size >= 6 ? '5px' : '7px';
      board.innerHTML = ''; cells.length = 0;
      for (let i = 0; i < size * size; i++) {
        const c = U.el('div', { class: 'gm-c' });
        c.addEventListener('pointerdown', e => { e.preventDefault(); tap(i); });
        cells.push(c); board.append(c);
      }
    }
    function intro() {
      K.cancel(); phase = 'idle'; level = 1; lives = 3; targets = new Set();
      build(); drawScore(); drawLeft(); ov.style.display = '';
      K.intro(ovCard, { icon: 'lu:grid-3x3', text: 'Kataklar bir lahza yonadi. Ularni eslab qoling va qayta bosing. Har daraja qiyinroq!', onStart: begin });
      ctx.status('Tayyormisiz? «Boshlash» ni bosing');
    }
    function begin() { K.cancel(); level = 1; lives = 3; best = 0; mistakes = 0; hits = 0; maxCells = 0; ov.style.display = 'none'; round(); }
    function round() {
      build();
      const count = Math.min(size * size - 2, level + 2);
      targets = new Set(U.shuffle([...Array(size * size).keys()]).slice(0, count));
      found = new Set(); phase = 'show'; board.classList.add('locked');
      drawScore(); drawLeft();
      ctx.status(`${level}-daraja: ${count} ta katakni eslab qoling`);
      K.later(() => { targets.forEach(i => cells[i].classList.add('lit')); ctx.sound('flip'); }, 450);
      K.later(() => {
        targets.forEach(i => cells[i].classList.remove('lit'));
        phase = 'input'; board.classList.remove('locked'); drawLeft();
        ctx.status(`Endi bosing! (${count} ta)`);
      }, 450 + 900 + count * 120);
    }
    function tap(i) {
      if (phase !== 'input' || found.has(i)) return;
      if (targets.has(i)) {
        found.add(i); hits++; cells[i].classList.add('ok'); ctx.sound('pop'); drawLeft();
        if (found.size === targets.size) {
          phase = 'wait'; best = level; maxCells = Math.max(maxCells, targets.size); board.classList.add('locked');
          ctx.sound('coin'); K.float(wrap, `${level}-daraja o'tildi`);
          ctx.status(`Barakalla! ${level}-daraja o'tildi`);
          level++; K.later(round, 900);
        }
      } else {
        phase = 'wait'; lives--; mistakes++; board.classList.add('locked');
        cells[i].classList.add('miss'); ctx.sound('error');
        targets.forEach(t => { if (!found.has(t)) cells[t].classList.add('was'); });
        drawScore();
        if (lives <= 0) { K.later(finish, 1300); ctx.status('Jonlar tugadi…'); }
        else { ctx.status(`Xato! Jon qoldi: ${lives}`); K.later(round, 1500); }
      }
    }
    function finish() {
      phase = 'over';
      const rec = K.record('grid-memory', best);
      ov.style.display = '';
      K.summary(ovCard, {
        icon: rec.isNew ? 'lu:trophy' : best >= 8 ? 'gi:brain' : best >= 4 ? 'lu:thumbs-up' : 'lu:grid-3x3',
        title: best >= 8 ? 'Ajoyib xotira!' : 'O\'yin tugadi',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best}-daraja`,
        stats: [['O\'tilgan daraja', best, 'acc'], ['Eng ko\'p katak', maxCells || '—', 'good'], ['Aniqlik', (hits + mistakes ? Math.round(hits / (hits + mistakes) * 100) : 0) + '%'], ['Xatolar', mistakes, 'bad']],
        again: begin,
      });
      drawScore(); drawLeft();
      // endless game: running out of lives is the normal ending, so it is neutral unless a record was set
      if (rec.isNew) ctx.win(`Yangi rekord: ${best} ta daraja o'tildi!`);
      else ctx.done(`Jonlar tugadi. O'tilgan darajalar: ${best}. Rekord: ${rec.best}`, 'lu:heart-crack');
    }
    intro();
  },
});
