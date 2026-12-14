GAMES.register({
  n: 85,
  id: 'guess-number',
  name: 'Sonni top',
  cat: 'aql',
  icon: 'gi:magnifying-glass',
  players: '1 kishi',
  desc: "Kompyuter 1 dan 100 gacha son o'yladi — uni eng kam urinishda toping.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="guess-number-bg" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="#173a4a"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient>
<linearGradient id="guess-number-q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8f5df"/><stop offset="1" stop-color="#2fa37d"/></linearGradient>
<filter id="guess-number-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#guess-number-bg)"/>
<text x="160" y="112" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="104" fill="url(#guess-number-q)" filter="url(#guess-number-gl)">?</text>
<g transform="translate(30 150)">
<rect width="260" height="16" rx="8" fill="#0b0e1a" stroke="#2a3156"/>
<rect x="104" y="1" width="52" height="14" rx="7" fill="#5ad1a6" opacity=".55"/>
<path d="M104-8V24M156-8V24" stroke="#5ad1a6" stroke-width="3"/>
${[26,60,90,180,210,238].map(x=>`<path d="M${x} 3V13" stroke="#ffb547" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}
</g>
<g font-family="Arial,sans-serif" font-weight="800" font-size="16">
<g transform="translate(36 40)"><rect width="66" height="30" rx="15" fill="rgba(255,181,71,.15)" stroke="#ffb547"/><text x="12" y="21" fill="#ffb547">50 ▼</text></g>
<g transform="translate(222 64)"><rect width="66" height="30" rx="15" fill="rgba(110,168,255,.15)" stroke="#6ea8ff"/><text x="12" y="21" fill="#a9c8ff">25 ▲</text></g>
<g transform="translate(44 92)"><rect width="66" height="30" rx="15" fill="rgba(255,181,71,.15)" stroke="#ffb547" opacity=".7"/><text x="12" y="21" fill="#ffb547" opacity=".7">37 ▼</text></g>
</g>
</svg>`,
  rules: "Kompyuter 1 dan 100 gacha (yoki 1 dan 1000 gacha) bitta son o'ylaydi.\nSon kiriting — kompyuter «Kattaroq» yoki «Kichikroq» deb javob beradi.\nRang chizig'i sonning qayerda bo'lishi mumkinligini ko'rsatadi: oraliq har urinishda torayadi.\nOraliqni har doim teng ikkiga bo'lsangiz, 1–100 da 7 ta, 1–1000 da 10 ta urinish yetarli!\nKiritish: ekrandagi raqamlar yoki klaviatura, OK yoki Enter — tekshirish, ⌫ — o'chirish.\nAllaqachon chiqarib tashlangan oraliqdan tashqaridagi son ham urinish sifatida sanaladi — behuda urinishlardan saqlaning.\nEnter — tekshirish; o'yin tugagach — yangi son.\n«Taslim» — sonni ochib ko'rsatadi. Rekord — eng kam urinishlar soni (har oraliq uchun alohida).",
  start(root, ctx) {
    const CSS = `
.gn-card{gap:12px}
.gn-hint{font-size:clamp(26px,7vw,36px);font-weight:850;letter-spacing:-.01em;min-height:44px;display:flex;align-items:center;gap:10px}
.gn-hint.up{color:var(--accent)}.gn-hint.down{color:var(--info)}.gn-hint.win{color:var(--good)}.gn-hint.err{color:var(--bad);font-size:18px}
.gn-range{position:relative;width:100%;height:34px;border-radius:12px;background:var(--bg2);border:1px solid var(--line);overflow:hidden}
.gn-in{position:absolute;top:0;bottom:0;background:linear-gradient(180deg,rgba(90,209,166,.38),rgba(90,209,166,.18));border-left:2px solid var(--good);border-right:2px solid var(--good);transition:left .45s var(--ease),width .45s var(--ease)}
.gn-mark{position:absolute;top:4px;bottom:4px;width:3px;margin-left:-1.5px;border-radius:2px;background:var(--dim);opacity:.8}
.gn-mark.up{background:var(--accent)}.gn-mark.down{background:var(--info)}.gn-mark.win{background:var(--good);width:5px;box-shadow:0 0 10px var(--good)}
.gn-rt{font-size:14px;font-weight:800;color:var(--good)}
.gn-ends{display:flex;justify-content:space-between;align-items:center;width:100%;font-size:11px;color:var(--dim);margin-top:-4px}
.gn-main{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:flex-start;width:100%;max-width:760px}
.gn-left{display:flex;flex-direction:column;align-items:center;gap:10px}
.gn-hist{width:100%;max-width:300px;border-radius:16px;background:var(--panel);border:1px solid var(--line);overflow:hidden}
.gn-hist h4{margin:0;padding:9px 14px;font-size:13px;color:var(--muted);border-bottom:1px solid var(--line);display:flex;justify-content:space-between}
.gn-rows{max-height:268px;overflow:auto}
.gn-row{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:8px;padding:7px 14px;border-bottom:1px dashed rgba(255,255,255,.06);font-variant-numeric:tabular-nums;animation:qkP .3s var(--ease)}
.gn-row:first-child{background:rgba(255,255,255,.03)}
.gn-row small{color:var(--dim);font-weight:700}
.gn-row b{font-size:19px}
.gn-row span{font-size:13px;font-weight:700;padding:2px 9px;border-radius:999px}
.gn-row .up{background:rgba(255,181,71,.15);color:var(--accent)}.gn-row .down{background:rgba(110,168,255,.15);color:var(--info)}.gn-row .win{background:rgba(90,209,166,.18);color:var(--good)}
.gn-empty{padding:16px;text-align:center;color:var(--dim);font-size:13px}`;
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

    let MAX = 100, secret, lo, hi, tries, typed, over, hist, wasted;
    const sess = { 100: [], 1000: [] }; // tries of games won this session, per range
    const rangeSeg = U.seg([['100', '1 – 100'], ['1000', '1 – 1000']], '100', v => { MAX = +v; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const hintEl = U.el('div', { class: 'gn-hint' });
    const rangeIn = U.el('div', { class: 'gn-in' }), rangeTxt = U.el('div', { class: 'gn-rt' }), marks = U.el('div');
    const range = U.el('div', { class: 'gn-range' }, [rangeIn, marks]);
    const ends = U.el('div', { class: 'gn-ends' });
    const disp = U.el('div', { class: 'qk-disp on' });
    const card = K.card('gn-card', [U.el('div', { class: 'qk-lbl', text: 'Kompyuter javobi' }), hintEl, range, ends, disp]);
    const pad = K.pad(key);
    const rows = U.el('div', { class: 'gn-rows' });
    const histHead = U.el('h4');
    const histBox = U.el('div', { class: 'gn-hist' }, [histHead, rows]);
    const giveB = U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); giveUp(); } }, K.lab('lu:flag', ' Taslim'));
    root.append(U.el('div', { class: 'toolbar' }, [rangeSeg, giveB, U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi son'))]), sb,
      U.el('div', { class: 'gn-main' }, [U.el('div', { class: 'gn-left', style: 'flex:1 1 320px;max-width:420px' }, [card, pad]), histBox]));

    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); over ? reset() : key('OK'); }
    });
    const optimal = () => Math.ceil(Math.log2(MAX + 1));
    function reset() {
      secret = U.randInt(1, MAX); lo = 1; hi = MAX; tries = 0; typed = ''; over = false; hist = []; wasted = 0;
      card.className = 'qk-card gn-card';
      hintEl.className = 'gn-hint'; hintEl.textContent = "Son o'yladim!";
      giveB.disabled = false;
      draw(); ctx.status(`1 dan ${MAX} gacha son kiriting`);
    }
    function draw() {
      sb.set([
        { label: K.sl('lu:hash', ' Urinish'), value: tries },
        { label: K.sl('lu:move-horizontal', ' Oraliq'), value: over ? 1 : hi - lo + 1 },
        { label: K.sl('lu:target', ' Ideal'), value: '≤' + optimal() },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('guess-number' + (MAX === 100 ? '' : '-1000')) ?? '—', cls: 'best' },
      ]);
      rangeIn.style.left = ((lo - 1) / MAX * 100) + '%';
      rangeIn.style.width = ((hi - lo + 1) / MAX * 100) + '%';
      rangeTxt.textContent = over ? `Javob: ${secret}` : `${lo} … ${hi}`;
      ends.innerHTML = ''; ends.append(U.el('span', { text: '1' }), rangeTxt, U.el('span', { text: String(MAX) }));
      marks.innerHTML = '';
      for (const h of hist) marks.append(U.el('i', { class: 'gn-mark ' + h.r, style: `left:${((h.n - .5) / MAX * 100).toFixed(2)}%` }));
      disp.textContent = typed; disp.classList.toggle('on', !over);
      histHead.innerHTML = ''; histHead.append(U.el('span', {}, K.lab('lu:list', ' Urinishlar')), U.el('span', { text: String(hist.length) }));
      rows.innerHTML = '';
      if (!hist.length) rows.append(U.el('div', { class: 'gn-empty', text: 'Hali urinish yo\'q. Oraliq o\'rtasidan boshlang!' }));
      hist.slice().reverse().forEach((h, i) => rows.append(U.el('div', { class: 'gn-row' }, [U.el('small', { text: '#' + (hist.length - i) }), U.el('b', { text: h.n }),
        U.el('span', { class: h.r, text: h.r === 'up' ? 'Kattaroq' : h.r === 'down' ? 'Kichikroq' : 'Topildi' })])));
      pad.querySelectorAll('.key').forEach(k => { k.disabled = over; });
    }
    function key(k) {
      if (over) return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        const n = +typed; typed = '';
        if (!n || n < 1 || n > MAX) { hintEl.className = 'gn-hint err'; hintEl.textContent = `1 dan ${MAX} gacha son kiriting`; ctx.sound('error'); K.flash(disp, 'bad'); draw(); return; }
        if (hist.some(h => h.n === n)) { hintEl.className = 'gn-hint err'; hintEl.textContent = `${n} ni allaqachon sinab ko'rdingiz`; ctx.sound('error'); draw(); return; }
        tries++;
        const outside = n < lo || n > hi; // already excluded by earlier answers
        if (outside) wasted++;
        if (n === secret) {
          over = true; hist.push({ n, r: 'win' });
          const rec = K.record('guess-number' + (MAX === 100 ? '' : '-1000'), tries, false);
          const list = sess[MAX]; list.push(tries);
          const avg = (list.reduce((x, y) => x + y, 0) / list.length).toFixed(1);
          hintEl.className = 'gn-hint win'; hintEl.textContent = `${secret}!`;
          ctx.sound('coin'); K.flash(card, 'good'); K.float(card, tries <= optimal() ? 'A\'lo!' : 'Topildi!');
          giveB.disabled = true; draw();
          const verdict = (tries <= optimal() ? 'ideal strategiya darajasida' : `ideal: ${optimal()} tagacha`) + (wasted ? `, ${wasted} ta behuda` : '');
          ctx.win(`Topdingiz! ${tries} ta urinishda (${verdict})${rec.isNew ? ' — yangi rekord' : ''}${list.length > 1 ? ` · O'rtacha: ${avg}` : ''}. Enter — yangi son`);
          return;
        }
        const up = n < secret;
        hist.push({ n, r: up ? 'up' : 'down' });
        if (up) lo = Math.max(lo, n + 1); else hi = Math.min(hi, n - 1);
        hintEl.className = 'gn-hint ' + (up ? 'up' : 'down');
        hintEl.textContent = up ? `${n} dan kattaroq` : `${n} dan kichikroq`;
        ctx.sound(outside ? 'error' : 'flip'); K.flash(hintEl, 'good');
        ctx.status(outside ? `${n} oraliqdan tashqarida edi — bu urinish behuda. Son ${lo} va ${hi} oralig'ida` : `${tries}-urinish. Son ${lo} va ${hi} oralig'ida`);
      } else if (typed.length < String(MAX).length) typed = (typed + k).replace(/^0+/, '');
      draw();
    }
    function giveUp() {
      if (over) return;
      over = true; giveB.disabled = true;
      hintEl.className = 'gn-hint err'; hintEl.textContent = `Son ${secret} edi`;
      draw(); ctx.lose(`Taslim bo'ldingiz. Son: ${secret} edi${tries ? ` (${tries} ta urinishdan keyin)` : ''}. Enter — yangi son`);
    }
    reset();
  },
});
