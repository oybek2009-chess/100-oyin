GAMES.register({
  n: 93,
  id: 'true-false',
  name: "To'g'rimi?",
  cat: 'aql',
  icon: 'gi:check-mark',
  players: '1 kishi',
  desc: "Tenglik to'g'rimi yoki noto'g'ri? 60 soniyada tez javob bering.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="true-false-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#145a44"/><stop offset="1" stop-color="#0b1f1a"/></linearGradient>
<linearGradient id="true-false-r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a1a26"/><stop offset="1" stop-color="#1d0b12"/></linearGradient>
<filter id="true-false-gl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<path d="M0 0H190L130 200H0Z" fill="url(#true-false-l)"/>
<path d="M190 0H320V200H130Z" fill="url(#true-false-r)"/>
<path d="M190 0L130 200" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
<g filter="url(#true-false-gl)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="16">
<path d="M48 92L76 120L126 62" stroke="#5ad1a6"/>
<path d="M214 64L270 120M270 64L214 120" stroke="#ff6b6b"/>
</g>
<g transform="translate(160 160)"><rect x="-96" y="-20" width="192" height="40" rx="20" fill="#0b0e1a" opacity=".75" stroke="#3a4374"/><text y="9" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="24" fill="#eef0fb">7 × 8 = 54</text></g>
</svg>`,
  rules: "Ekranda misol va javob chiqadi, masalan: 7 × 8 = 54.\nTenglik to'g'ri bo'lsa «To'g'ri», xato bo'lsa «Noto'g'ri» tugmasini bosing.\nKlaviatura: ← yoki T — to'g'ri, → yoki N — noto'g'ri. Enter — boshlash.\nVaqt: 60 soniya. To'g'ri javob +1 ball, ketma-ket 5 ta to'g'ri javobdan keyin har biri +2 ball (×2).\nXato javob vaqtdan 3 soniya oladi va seriyani uzadi.\nMisollar asta-sekin qiyinlashadi: avval +, −, keyin ×, oxirida ÷.\nOxirida natija, aniqlik, eng uzun seriya, o'rtacha javob vaqti va oxirgi xatolaringiz ko'rsatiladi. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const TIME = 60;
    const CSS = `
.tf-card{min-height:170px}
.tf-eq{font-size:clamp(40px,11vw,64px);font-weight:850;letter-spacing:-.02em;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}
.tf-eq .op{color:var(--accent)}.tf-eq .eq{color:var(--dim)}
.tf-mult{position:absolute;top:12px;right:14px;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:800;background:linear-gradient(180deg,#ff9a4d,#ff6b3d);color:#2a0d00;box-shadow:0 4px 12px rgba(255,107,61,.35)}
.tf-btns{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:520px}
.tf-btn{min-height:76px;border-radius:18px;font-size:21px;font-weight:800;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:transform .08s,filter .15s;touch-action:manipulation;color:#fff}
.tf-btn small{font-size:11px;font-weight:600;opacity:.7}
.tf-btn:active{transform:scale(.97)}
.tf-btn:hover{filter:brightness(1.1)}
.tf-yes{background:linear-gradient(180deg,#3fb98d,#2a8f6b);border:1px solid #5ad1a6;box-shadow:0 6px 18px rgba(63,185,141,.3),inset 0 1px 0 rgba(255,255,255,.25)}
.tf-no{background:linear-gradient(180deg,#d65454,#a83a3a);border:1px solid #ff6b6b;box-shadow:0 6px 18px rgba(214,84,84,.3),inset 0 1px 0 rgba(255,255,255,.2)}
@media (hover:none){.tf-btn small{display:none}}`;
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

    let score, left, running = false, eq, streak, bestStreak, count, right, miss, tickAt, endAt = 0, lastAt = 0, times = [];
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const card = K.card('tf-card');
    const yes = U.el('button', { class: 'tf-btn tf-yes', onclick: e => { e.currentTarget.blur(); answer(true); } }, [U.el('span', {}, K.lab('lu:check', ' To\'g\'ri')), U.el('small', { text: '← yoki T' })]);
    const no = U.el('button', { class: 'tf-btn tf-no', onclick: e => { e.currentTarget.blur(); answer(false); } }, [U.el('span', {}, K.lab('lu:x', ' Noto\'g\'ri')), U.el('small', { text: '→ yoki N' })]);
    const btns = U.el('div', { class: 'tf-btns' }, [yes, no]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px' }, K.lab('lu:timer', ' 60 soniya')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, bar, card, btns);

    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 't') { e.preventDefault(); answer(true); }
      else if (k === 'arrowright' || k === 'n') { e.preventDefault(); answer(false); }
      else if (k === 'enter' && !running && !card.querySelector('.qk-cd')) { e.preventDefault(); begin(); }
    });
    const R = U.randInt;
    function gen() {
      const lvl = Math.min(3, Math.floor(count / 6));
      const op = U.pick(lvl === 0 ? ['+', '−'] : lvl === 1 ? ['+', '−', '×'] : ['+', '−', '×', '÷']);
      const m = [10, 20, 50, 99][lvl];
      let a, b, c;
      if (op === '+') { a = R(1, m); b = R(1, m); c = a + b; }
      else if (op === '−') { a = R(2, m + 10); b = R(1, a); c = a - b; }
      else if (op === '×') { a = R(2, lvl >= 3 ? 15 : 10); b = R(2, 10); c = a * b; }
      else { b = R(2, 10); c = R(2, 10); a = b * c; }
      const truth = Math.random() < 0.5;
      let shown = c;
      if (!truth) {
        const v = [c + 1, c - 1, c + 2, c - 2, c + 10, c - 10];
        if (op === '×') v.push(a * (b + 1), a * (b - 1));
        if (c >= 10) { const s = String(c), r = [...s].reverse().join(''); if (r !== s && r[0] !== '0') v.push(+r); }
        shown = U.pick(v.filter(x => x >= 0 && x !== c));
      }
      eq = { a, op, b, shown, c, truth };
      card.className = 'qk-card tf-card'; card.innerHTML = '';
      card.append(U.el('div', { class: 'qk-lbl', text: `${count + 1}-misol` }), U.el('div', { class: 'tf-eq pop', html: `${a} <span class="op">${op}</span> ${b} <span class="eq">=</span> ${shown}` }));
      if (streak >= 5) card.append(U.el('div', { class: 'tf-mult', }, K.lab('lu:flame', ' ×2')));
    }
    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:timer', ' Vaqt'), value: Math.ceil(left), cls: left <= 10 && running ? 'p4' : '', active: left <= 10 && running },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('true-false') ?? 0, cls: 'best' },
      ]);
      bar.set(left / TIME);
    }
    function intro() {
      K.cancel(); running = false; score = 0; left = TIME; streak = 0; count = 0;
      btns.style.display = 'none'; drawScore();
      K.intro(card, { icon: 'lu:scale', text: '60 soniya ichida tengliklar to\'g\'ri yoki noto\'g\'ri ekanini aniqlang. Xato javob 3 soniya oladi!', kb: '<kbd>Enter</kbd> — boshlash · <kbd>←</kbd> to\'g\'ri · <kbd>→</kbd> noto\'g\'ri', onStart: begin });
      ctx.status('Tayyormisiz? «Boshlash» ni bosing');
    }
    function begin() {
      K.cancel(); running = false; score = 0; left = TIME; streak = 0; bestStreak = 0; count = 0; right = 0; miss = []; times = []; tickAt = 6;
      btns.style.display = 'none'; drawScore(); ctx.status('Diqqat…');
      K.countdown(card, () => { running = true; lastAt = performance.now(); endAt = lastAt + TIME * 1000; btns.style.display = ''; gen(); drawScore(); ctx.status('Tez javob bering!'); });
    }
    function answer(v) {
      if (!running) return;
      count++;
      const now = performance.now(); times.push(now - lastAt); lastAt = now;
      if (v === eq.truth) {
        right++; streak++; bestStreak = Math.max(bestStreak, streak);
        const pts = streak > 5 ? 2 : 1; score += pts;
        gen(); ctx.sound('coin'); K.float(card, '+' + pts); K.flash(card, 'good');
        K.flash(v ? yes : no, 'good');
        ctx.status(streak === 5 ? 'Seriya! Endi har javob ×2' : "To'g'ri");
      } else {
        streak = 0; endAt -= 3000; left = Math.max(0, (endAt - now) / 1000);
        miss.push([`${eq.a} ${eq.op} ${eq.b} = ${eq.shown}`, null, eq.truth ? "to'g'ri edi" : `noto'g'ri, ${eq.c} bo'ladi`]);
        ctx.status(`Xato! ${eq.a} ${eq.op} ${eq.b} = ${eq.c}`);
        gen(); ctx.sound('error'); K.float(card, '−3 s', true); K.flash(card, 'bad');
      }
      drawScore();
    }
    ctx.every(() => {
      if (!running) return;
      // real elapsed time (setInterval ticks drift and stall in background tabs)
      left = Math.max(0, (endAt - performance.now()) / 1000);
      if (left <= tickAt && left > 0) { ctx.sound('tick'); tickAt = Math.ceil(left) - 1; }
      if (left <= 0) { left = 0; finish(); return; }
      drawScore();
    }, 100);
    function finish() {
      running = false; btns.style.display = 'none';
      const rec = K.record('true-false', score);
      const acc = count ? Math.round(right / count * 100) : 0;
      const avg = times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) : '0';
      K.summary(card, {
        icon: rec.isNew ? 'lu:trophy' : score >= 25 ? 'lu:zap' : score >= 12 ? 'lu:thumbs-up' : 'lu:alarm-clock',
        title: 'Vaqt tugadi!',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`,
        stats: [['Ball', score, 'acc'], ['Javoblar', `${right}/${count}`, 'good'], ['Aniqlik', acc + '%'], ['Eng uzun seriya', bestStreak], ['Javob vaqti', avg + ' s']],
        miss: miss.slice(-8), again: begin,
      });
      drawScore();
      // time-over is a neutral ending; the trophy is only for a new record
      if (rec.isNew) ctx.win(`Yangi rekord: ${score} ball! Aniqlik ${acc}%`);
      else ctx.done(`Vaqt tugadi: ${score} ball, aniqlik ${acc}%. Rekord: ${rec.best}`, 'lu:alarm-clock');
    }
    intro();
  },
});
