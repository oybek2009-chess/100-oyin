GAMES.register({
  n: 89,
  id: 'digit-memory',
  name: 'Raqamlar xotirasi',
  cat: 'aql',
  icon: 'gi:think',
  players: '1 kishi',
  desc: "Qisqa vaqt ko'rsatilgan sonni eslab qoling va yozing.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="digit-memory-bg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#30245c"/><stop offset="1" stop-color="#0c0b1c"/></radialGradient>
<linearGradient id="digit-memory-fade" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#ffd58c"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></linearGradient>
<filter id="digit-memory-bl"><feGaussianBlur stdDeviation="2.5"/></filter>
</defs>
<rect width="320" height="200" fill="url(#digit-memory-bg)"/>
<g fill="none" stroke="#b48cff" stroke-width="2" opacity=".35"><path d="M160 30c-40-20-90 0-96 40c-30 6-36 50-10 64c-4 30 30 50 60 38c20 20 56 20 70 0"/><path d="M160 30c40-20 90 0 96 40c30 6 36 50 10 64c4 30-30 50-60 38"/><path d="M160 30V172"/></g>
<text x="34" y="116" font-family="Arial,sans-serif" font-weight="900" font-size="46" letter-spacing="4" fill="url(#digit-memory-fade)">482 917</text>
<text x="190" y="116" font-family="Arial,sans-serif" font-weight="900" font-size="46" letter-spacing="4" fill="#ffb547" opacity=".35" filter="url(#digit-memory-bl)">35</text>
<g transform="translate(70 142)">${Array.from({length:8},(_,i)=>`<circle cx="${i*24}" cy="0" r="7" fill="${i<5?'#ffb547':'#141833'}" stroke="#3a4374" stroke-width="2"/>`).join('')}</g>
<g transform="translate(256 46)"><path d="M0-18C12-18 20-8 20 4C20 14 12 20 4 22V30H-4V22C-12 20-20 14-20 4C-20-8-12-18 0-18Z" fill="#ffd166"/><rect x="-6" y="32" width="12" height="6" rx="2" fill="#99a0c7"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-30 0H-36M30 0H36M0-26V-32M-22-20L-26-24M22-20L26-24"/></g></g>
</svg>`,
  rules: "Ekranda son qisqa vaqt ko'rsatiladi — qolgan vaqt chiziq bilan ko'rsatiladi. Keyin son yashiriladi.\nUni xotiradan yozing: ekrandagi raqamlar yoki klaviatura, ⌫/Backspace — o'chirish, OK/Enter — tekshirish.\nTo'g'ri bo'lsa, keyingi son bitta raqamga uzunroq bo'ladi. Boshlanishi — 3 xonali.\n3 ta jon bor: xato qilsangiz, bitta jon ketadi va shu uzunlikdagi yangi son beriladi.\nMaslahat: raqamlarni 2–3 tadan guruhlab eslang (masalan, 482 917).\n«Teskari» rejimda sonni oxiridan boshlab yozasiz (482 → 284) — bu ancha qiyin.\nKo'rsatish vaqti son uzunligiga qarab oshib boradi.\nEnter — boshlash yoki qayta o'ynash.\nRekord — to'g'ri yozilgan eng uzun son (raqamlar soni), har bir rejim uchun alohida.",
  start(root, ctx) {
    const CSS = `
.dm-card{min-height:210px;gap:12px}
.dm-num{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 2px;font-size:clamp(34px,9vw,52px);font-weight:900;letter-spacing:.02em;font-variant-numeric:tabular-nums;line-height:1.1;max-width:100%}
.dm-num span{display:inline-block;animation:dmIn .3s var(--ease) both}
.dm-num span.gap{width:.35em}
@keyframes dmIn{from{opacity:0;transform:translateY(10px) scale(.8)}}
.dm-dots{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;min-height:20px}
.dm-dots i{width:16px;height:16px;border-radius:50%;background:var(--bg2);border:2px solid var(--line2);transition:all .15s}
.dm-dots i.on{background:var(--accent);border-color:var(--accent);box-shadow:0 0 8px rgba(255,181,71,.5)}
.dm-cmp{display:flex;flex-direction:column;gap:4px;font-variant-numeric:tabular-nums;font-size:clamp(22px,6vw,30px);font-weight:800;letter-spacing:.06em}
.dm-cmp .ok{color:var(--good)}.dm-cmp .no{color:var(--bad);text-decoration:underline wavy}
.dm-cmp small{font-size:11px;letter-spacing:.1em;color:var(--muted);font-weight:700}
.dm-card .qk-disp{min-width:200px;letter-spacing:.08em}
.dm-card .qk-stats{grid-template-columns:repeat(4,minmax(0,1fr))}`;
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

    let len, lives, phase = 'idle', num, typed, bestLen, rounds, miss, rev = false, want;
    const recId = () => 'digit-memory' + (rev ? '-rev' : '');
    const modeSeg = U.seg([['n', K.lab('lu:arrow-right', ' Oddiy')], ['r', K.lab('lu:arrow-left', ' Teskari')]], 'n', v => { rev = v === 'r'; intro(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const card = K.card('dm-card');
    const pad = K.pad(key);
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px;color:#ff8a9a' }, K.lab('lu:heart', ' 3 ta jon')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, bar, card, pad);

    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); if (phase === 'input') key('OK'); else if ((phase === 'idle' && card.querySelector('.btn.primary')) || phase === 'over') begin(); }
    });
    function drawScore() {
      sb.set([
        { label: K.sl('lu:ruler', ' Uzunlik'), value: len },
        { label: K.sl('lu:heart', ' Jonlar'), value: lives + ' / 3' },
        { label: K.sl('lu:star', ' Eng uzun'), value: bestLen },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best(recId()) ?? 0, cls: 'best' },
      ]);
    }
    function setPad(on) { pad.querySelectorAll('.key').forEach(k => { k.disabled = !on; }); }
    const grouped = s => { const out = []; [...s].forEach((d, i) => { if (i && i % 3 === 0) out.push(null); out.push(d); }); return out; };
    function intro() {
      K.cancel(); phase = 'idle'; len = 3; lives = 3; bestLen = 0;
      setPad(false); bar.style.visibility = 'hidden'; drawScore();
      K.intro(card, { icon: 'gi:brain', text: rev ? 'Teskari rejim: sonni eslab qoling va raqamlarini oxiridan boshlab yozing (482 → 284).' : 'Son bir necha soniya ko\'rinadi. Uni eslab qoling va yozing — har safar son uzunlashadi!', onStart: begin });
      ctx.status(`Tayyormisiz? Rekord (${rev ? 'teskari' : 'oddiy'}): ${U.best(recId()) ?? 0} ta raqam`);
    }
    function begin() {
      K.cancel(); phase = 'count'; len = 3; lives = 3; bestLen = 0; rounds = 0; miss = [];
      setPad(false); bar.style.visibility = 'hidden'; drawScore(); ctx.status('Diqqat…');
      K.countdown(card, round);
    }
    function round() {
      num = String(U.randInt(1, 9)); while (num.length < len) num += U.rand(10);
      want = rev ? [...num].reverse().join('') : num;
      typed = ''; phase = 'show'; setPad(false); drawScore();
      card.className = 'qk-card dm-card'; card.innerHTML = '';
      const n = U.el('div', { class: 'dm-num' });
      grouped(num).forEach((d, i) => n.append(d == null ? U.el('span', { class: 'gap' }) : U.el('span', { text: d, style: `animation-delay:${i * 30}ms` })));
      card.append(U.el('div', { class: 'qk-lbl', text: `Eslab qoling · ${len} ta raqam` }), n);
      const ms = 900 + len * 450;
      bar.style.visibility = ''; bar.firstChild.style.transition = 'none'; bar.set(1);
      K.later(() => { bar.firstChild.style.transition = `width ${ms - 60}ms linear`; bar.set(0); }, 40);
      ctx.status(`Eslab qoling! (${len} ta raqam, ${(ms / 1000).toFixed(1)} s)`);
      K.later(input, ms);
    }
    function input() {
      phase = 'input'; setPad(true); bar.style.visibility = 'hidden';
      card.innerHTML = '';
      const dots = U.el('div', { class: 'dm-dots' });
      for (let i = 0; i < len; i++) dots.append(U.el('i'));
      card.append(U.el('div', { class: 'qk-lbl', text: rev ? 'Endi teskari tartibda yozing' : 'Endi yozing' }), dots, U.el('div', { class: 'qk-disp on' }));
      ctx.sound('pop'); ctx.status(rev ? 'Sonni oxiridan boshlab yozing' : 'Sonni xotiradan yozing');
    }
    function key(k) {
      if (phase !== 'input') return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') { if (typed.length) check(); else K.flash(card.querySelector('.qk-disp'), 'bad'); return; }
      else if (typed.length < len + 2) typed += k;
      card.querySelector('.qk-disp').textContent = typed;
      card.querySelectorAll('.dm-dots i').forEach((d, i) => d.classList.toggle('on', i < typed.length));
    }
    function check() {
      phase = 'wait'; setPad(false); rounds++;
      const ok = typed === want;
      card.innerHTML = '';
      // show the expected answer and the typed digits; missing digits appear as "_"
      const shown = typed.padEnd(want.length, '_');
      const cmp = U.el('div', { class: 'dm-cmp' }, [U.el('small', { text: rev ? 'TESKARI SON' : 'SON' }), U.el('div', { text: want }), U.el('small', { text: 'SIZ' }),
        U.el('div', {}, [...shown].map((d, i) => U.el('span', { class: d === want[i] ? 'ok' : 'no', text: d })))]);
      card.append(U.el('div', { class: 'qk-lbl', text: ok ? 'To\'g\'ri!' : 'Xato' }), cmp);
      if (ok) {
        bestLen = len;
        ctx.sound('coin'); K.flash(card, 'good'); K.float(card, `${len}`);
        ctx.status(`To'g'ri! Keyingisi: ${len + 1} ta raqam`);
        len++; drawScore(); K.later(round, 1100);
      } else {
        lives--; miss.push([`${len} xonali son${rev ? ' (teskari)' : ''}`, typed, want]);
        ctx.sound('error'); K.flash(card, 'bad');
        drawScore();
        if (lives <= 0) K.later(finish, 1300);
        else { ctx.status(`Xato! Jon qoldi: ${lives}`); K.later(round, 1800); }
      }
    }
    function finish() {
      phase = 'over';
      const rec = K.record(recId(), bestLen);
      K.summary(card, {
        icon: rec.isNew ? 'lu:trophy' : bestLen >= 8 ? 'gi:brain' : bestLen >= 6 ? 'lu:thumbs-up' : 'lu:smile',
        title: bestLen >= 8 ? 'Ajoyib xotira!' : 'O\'yin tugadi',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ta raqam (o'rtacha odam 7 ± 2 raqam eslaydi)`,
        stats: [['Eng uzun son', bestLen, 'acc'], ['Raundlar', rounds], ['To\'g\'ri', rounds - miss.length, 'good'], ['Xato', miss.length, 'bad']],
        miss, missTitle: 'Xatolar: siz yozgan / to\'g\'risi', again: begin,
      });
      drawScore();
      if (rec.isNew) ctx.win(`Yangi rekord! Eng uzun eslab qolingan son: ${bestLen} ta raqam`);
      else ctx.done(`O'yin tugadi. Eng uzun son: ${bestLen} ta raqam (rekord: ${rec.best})`, bestLen >= 7 ? 'gi:brain' : 'lu:flag');
    }
    intro();
  },
});
