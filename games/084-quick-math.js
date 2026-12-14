GAMES.register({
  n: 84,
  id: 'quick-math',
  name: 'Tez hisob',
  cat: 'aql',
  icon: 'gi:calculator',
  players: '1 kishi',
  desc: 'Bir daqiqada imkon qadar ko\'p misol yeching.',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="quick-math-bg" cx="60%" cy="30%" r="80%"><stop offset="0" stop-color="#21305e"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient>
<linearGradient id="quick-math-op" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd38a"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
<linearGradient id="quick-math-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0fb"/><stop offset="1" stop-color="#99a0c7"/></linearGradient>
<filter id="quick-math-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#quick-math-bg)"/>
<g stroke="#fff" opacity=".05">${Array.from({length:16},(_,i)=>`<path d="M${i*20} 0V200M0 ${i*20}H320"/>`).join('')}</g>
<g font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" filter="url(#quick-math-gl)">
<text x="80" y="98" font-size="58" fill="url(#quick-math-w)">7</text>
<text x="128" y="94" font-size="44" fill="url(#quick-math-op)">×</text>
<text x="176" y="98" font-size="58" fill="url(#quick-math-w)">8</text>
<text x="128" y="158" font-size="40" fill="#5ad1a6">= 56</text>
<text x="40" y="40" font-size="26" fill="#6ea8ff" opacity=".6">+</text>
<text x="222" y="170" font-size="30" fill="#ff6b9a" opacity=".6">÷</text>
<text x="30" y="176" font-size="30" fill="#b48cff" opacity=".5">−</text>
</g>
<g transform="translate(252 82)">
<circle r="44" fill="#161b33" stroke="#3a4374" stroke-width="4"/>
<rect x="-7" y="-56" width="14" height="9" rx="3" fill="#99a0c7"/>
<path d="M0 0L0-38A38 38 0 1 1-30 23Z" fill="#ffb547" opacity=".85"/>
<circle r="5" fill="#fff"/>
<path d="M0 0L18-26" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
</g>
</svg>`,
  rules: "Darajani tanlang: Oson (+ va − 20 gacha), O'rta (+, −, ×), Qiyin (+, −, ×, ÷ katta sonlar bilan).\n«Boshlash» ni bosing — 3, 2, 1 dan keyin 60 soniya boshlanadi.\nJavobni ekrandagi raqamlar yoki klaviatura bilan yozing. To'g'ri javob yozilishi bilan keyingi misol chiqadi.\n⌫ yoki Backspace — oxirgi raqamni o'chirish. OK yoki Enter — javobni yuborish: noto'g'ri bo'lsa, misol o'tkaziladi va xato sanaladi.\nHar to'g'ri javob +1 ball. Ketma-ket to'g'ri javoblar seriya bo'lib sanaladi.\nOxirida natija, aniqlik, eng uzun seriya, o'rtacha javob vaqti va barcha xatolaringiz ko'rsatiladi.\nEnter — boshlash yoki qayta o'ynash.\nHar bir daraja uchun alohida rekord saqlanadi.",
  start(root, ctx) {
    const TIME = 60;
    const LV = { oson: 'Oson', orta: "O'rta", qiyin: 'Qiyin' };
    const CSS = `
.qm-card{min-height:200px}
.qm-eq{font-size:clamp(44px,12vw,68px);font-weight:850;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}
.qm-eq .op{color:var(--accent)}.qm-eq .eq{color:var(--dim)}
.qm-card .qk-disp{min-width:150px}
.qm-card .qk-stats{grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:640px){.qm-card{min-height:0;gap:8px}}`;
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

    let level = 'oson', a, b, op, ans, typed = '', score, wrong, left, running = false, miss, tickAt, disp, endAt = 0, streak = 0, maxStreak = 0, qAt = 0, times = [], lastQ = '';
    const lvlSeg = U.seg(Object.entries(LV), level, v => { level = v; intro(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const card = K.card('qm-card');
    const pad = K.pad(key);
    root.append(U.el('div', { class: 'toolbar' }, [lvlSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, bar, card, pad);

    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); if (running) key('OK'); else if (!card.querySelector('.qk-cd')) begin(); }
    });
    const R = U.randInt;
    function gen() {
      op = U.pick(level === 'oson' ? ['+', '−'] : level === 'orta' ? ['+', '−', '×'] : ['+', '−', '×', '÷']);
      const big = level === 'qiyin';
      if (op === '+') { a = R(1, level === 'oson' ? 10 : big ? 99 : 50); b = R(1, level === 'oson' ? 10 : big ? 99 : 50); ans = a + b; }
      else if (op === '−') { a = R(2, level === 'oson' ? 20 : big ? 150 : 60); b = R(1, a); ans = a - b; }
      else if (op === '×') { a = R(2, big ? 15 : 10); b = R(2, big ? 12 : 10); ans = a * b; }
      else { b = R(2, 12); ans = R(2, 12); a = b * ans; }
      // never show the exact same problem twice in a row
      if (lastQ === `${a}${op}${b}`) return gen();
      lastQ = `${a}${op}${b}`;
      typed = ''; qAt = performance.now();
      card.className = 'qk-card qm-card'; card.innerHTML = '';
      disp = U.el('div', { class: 'qk-disp on' });
      card.append(U.el('div', { class: 'qk-lbl', text: `${score + wrong + 1}-misol` }), U.el('div', { class: 'qm-eq pop', html: `${a} <span class="op">${op}</span> ${b} <span class="eq">=</span>` }), disp);
    }
    function drawScore() {
      sb.set([
        { label: K.sl('lu:circle-check', ' To\'g\'ri'), value: score ?? 0 },
        { label: K.sl('lu:circle-x', ' Xato'), value: wrong ?? 0 },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:timer', ' Vaqt'), value: Math.ceil(left), cls: running && left <= 10 ? 'p4' : '', active: running && left <= 10 },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('quick-math-' + level) ?? 0, cls: 'best' },
      ]);
      bar.set(left / TIME);
    }
    function setPad(on) { pad.querySelectorAll('.key').forEach(k => { k.disabled = !on; }); }
    function intro() {
      K.cancel(); running = false; score = 0; wrong = 0; left = TIME; streak = 0;
      setPad(false); drawScore();
      K.intro(card, { icon: 'gi:abacus', text: `${LV[level]} daraja: 60 soniyada iloji boricha ko'p misol yeching.`, onStart: begin });
      ctx.status(`Tayyormisiz? Rekord (${LV[level]}): ${U.best('quick-math-' + level) ?? 0}`);
    }
    function begin() {
      K.cancel(); running = false; score = 0; wrong = 0; left = TIME; miss = []; tickAt = 5; streak = 0; maxStreak = 0; times = []; lastQ = '';
      setPad(false); drawScore(); ctx.status('Diqqat…');
      K.countdown(card, () => { running = true; endAt = performance.now() + TIME * 1000; setPad(true); gen(); drawScore(); ctx.status('Yeching!'); });
    }
    function key(k) {
      if (!running) return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        if (!typed) { K.flash(disp, 'bad'); disp.classList.add('on'); return; }
        if (+typed === ans) return correct();
        wrong++; streak = 0; miss.push([`${a} ${op} ${b}`, typed, String(ans)]);
        ctx.status(`Xato! ${a} ${op} ${b} = ${ans}`);
        gen(); drawScore(); ctx.sound('error'); K.flash(card, 'bad'); K.float(card, '✘', true); return;
      } else if (typed.length < 4) typed += k;
      disp.textContent = typed;
      if (typed && +typed === ans) correct();
    }
    function correct() {
      score++; streak++; maxStreak = Math.max(maxStreak, streak); times.push((performance.now() - qAt) / 1000);
      ctx.status(streak >= 5 && streak % 5 === 0 ? `Zo'r! Ketma-ket ${streak} ta to'g'ri` : "To'g'ri!");
      gen(); drawScore(); ctx.sound('coin'); K.flash(card, 'good'); K.float(card, streak >= 3 ? `+1 ×${streak}` : '+1');
    }
    ctx.every(() => {
      if (!running) return;
      // real elapsed time (setInterval drifts and is throttled in background tabs)
      left = Math.max(0, (endAt - performance.now()) / 1000);
      if (left <= tickAt && left > 0) { ctx.sound('tick'); tickAt = Math.ceil(left) - 1; }
      if (left <= 0) { left = 0; finish(); return; }
      drawScore();
    }, 100);
    function finish() {
      running = false; setPad(false);
      const rec = K.record('quick-math-' + level, score);
      const tot = score + wrong, acc = tot ? Math.round(score / tot * 100) : 0;
      const goal = { oson: 25, orta: 18, qiyin: 12 }[level];
      K.summary(card, {
        icon: rec.isNew ? 'lu:trophy' : score >= goal ? 'lu:zap' : score >= goal / 2 ? 'lu:thumbs-up' : 'lu:alarm-clock',
        title: 'Vaqt tugadi!',
        text: (rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best}`) + ` · ${LV[level]} daraja`,
        stats: [['To\'g\'ri', score, 'good'], ['Xato', wrong, wrong ? 'bad' : ''], ['Aniqlik', acc + '%', 'acc'], ['Eng uzun seriya', maxStreak],
          ['O\'rtacha javob', times.length ? (times.reduce((x, y) => x + y, 0) / times.length).toFixed(1) + ' s' : '—'], ['Eng tez', times.length ? Math.min(...times).toFixed(1) + ' s' : '—']],
        miss, missTitle: `Xatolar ustida ishlash (${miss.length})`, again: begin,
      });
      drawScore();
      if (rec.isNew) ctx.win(`Yangi rekord! ${score} ta to'g'ri, aniqlik ${acc}%`);
      else if (score >= goal) ctx.done(`Vaqt tugadi! ${score} ta to'g'ri, aniqlik ${acc}%. Ajoyib natija!`, 'lu:zap');
      else ctx.done(`Vaqt tugadi! ${score} ta to'g'ri, aniqlik ${acc}%. Maqsad: ${goal} ta`, 'lu:alarm-clock');
    }
    intro();
  },
});
