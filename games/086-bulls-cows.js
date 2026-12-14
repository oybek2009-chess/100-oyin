GAMES.register({
  n: 86,
  id: 'bulls-cows',
  name: 'Buqa va sigir',
  cat: 'aql',
  icon: 'gi:bull-horns',
  players: '1 kishi',
  desc: "Turli raqamlardan iborat 4 xonali sonni mantiq bilan toping.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="bulls-cows-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1a"/><stop offset=".6" stop-color="#1b1830"/><stop offset="1" stop-color="#0d1020"/></linearGradient>
<linearGradient id="bulls-cows-horn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3d6"/><stop offset="1" stop-color="#c9a36a"/></linearGradient>
<linearGradient id="bulls-cows-slot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4374"/><stop offset="1" stop-color="#1e2443"/></linearGradient>
</defs>
<rect width="320" height="200" fill="url(#bulls-cows-bg)"/>
<g transform="translate(160 62)" opacity=".95">
<path d="M-34 0C-70-6-92-30-96-58C-80-36-58-24-30-22Z" fill="url(#bulls-cows-horn)"/>
<path d="M34 0C70-6 92-30 96-58C80-36 58-24 30-22Z" fill="url(#bulls-cows-horn)"/>
<path d="M-36-14C-40 20-20 52 0 56C20 52 40 20 36-14C24-26-24-26-36-14Z" fill="#5a3a22"/>
<ellipse cx="0" cy="40" rx="20" ry="14" fill="#8a5a3a"/><circle cx="-7" cy="40" r="3" fill="#2a1a10"/><circle cx="7" cy="40" r="3" fill="#2a1a10"/>
<circle cx="-16" cy="6" r="4" fill="#fff"/><circle cx="16" cy="6" r="4" fill="#fff"/>
</g>
<g font-family="Arial,sans-serif" font-weight="900" font-size="30" text-anchor="middle">
${['4','7','1','9'].map((d,i)=>`<g transform="translate(${72+i*46} 124)"><rect width="38" height="46" rx="10" fill="url(#bulls-cows-slot)" stroke="${i===0||i===2?'#ffb547':i===3?'#6ea8ff':'#3a4374'}" stroke-width="${i===1?1:3}"/><text x="19" y="34" fill="#eef0fb">${d}</text></g>`).join('')}
</g>
<g transform="translate(116 186)"><circle r="6" fill="#ffb547"/><circle cx="16" r="6" fill="#ffb547"/><circle cx="40" r="6" fill="#6ea8ff"/><circle cx="56" r="6" fill="#2a3156"/><circle cx="72" r="6" fill="#2a3156"/></g>
</svg>`,
  rules: "Kompyuter 4 xonali (yoki 3 xonali) son o'ylaydi: barcha raqamlari har xil, 0 bilan boshlanishi ham mumkin.\nSiz har xil raqamlardan iborat taxmin kiritasiz va «Tekshirish» ni bosasiz.\nBuqa — raqam sonda bor va o'z joyida turibdi.\nSigir — raqam sonda bor, lekin boshqa joyda.\nMisol: son 1234, taxmin 1324 → 2 buqa (1 va 4), 2 sigir (3 va 2).\nHamma raqam buqa bo'lsa — g'alaba! Barcha taxminlar jadvalda saqlanadi, bir xil taxmin ikki marta sanalmaydi.\n«Variant» — barcha javoblarga mos keladigan sonlar soni. U qanchalik tez kamaysa, taxminlaringiz shunchalik yaxshi.\nKiritish: raqam tugmalari yoki klaviatura, ⌫/Backspace — o'chirish, Enter — tekshirish; o'yin tugagach — yangi son.\n«Taslim» — sonni ochadi. Rekord — eng kam urinishlar soni (har uzunlik uchun alohida).",
  start(root, ctx) {
    const CSS = `
.bc-slots{display:flex;gap:10px;justify-content:center}
.bc-slot{width:clamp(56px,16vw,68px);height:clamp(66px,19vw,80px);display:grid;place-items:center;border-radius:16px;font-size:clamp(32px,9vw,42px);font-weight:850;background:var(--bg2);border:2px solid var(--line2);box-shadow:inset 0 3px 8px rgba(0,0,0,.35);transition:border-color .15s,box-shadow .15s,transform .15s}
.bc-slot.cur{border-color:var(--accent);box-shadow:var(--sh-glow),inset 0 3px 8px rgba(0,0,0,.35)}
.bc-slot.fill{background:linear-gradient(180deg,var(--panel3),var(--panel2));animation:qkP .25s var(--ease)}
.bc-slot.win{border-color:var(--good);background:linear-gradient(180deg,#3fb98d,#2a8f6b);color:#fff}
.bc-slot.lost{border-color:var(--bad);color:#ffd0d0}
.bc-pad{max-width:420px}
.bc-pad .key{max-width:none;min-height:50px;font-size:21px;touch-action:manipulation}
.bc-pad .key:disabled{opacity:.3;cursor:default}
.bc-pad .krow:last-child .key{flex:1;font-size:16px}
.bc-pad .key.go{background:linear-gradient(180deg,#ffc56b,var(--accent));color:#241703;border-color:#c98a2a;font-size:16px}
.bc-main{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:flex-start;width:100%;max-width:820px}
.bc-left{flex:1 1 320px;max-width:430px;display:flex;flex-direction:column;align-items:center;gap:12px}
.bc-hist{flex:1 1 300px;max-width:360px;border-radius:16px;background:var(--panel);border:1px solid var(--line);overflow:hidden}
.bc-hist h4{margin:0;padding:9px 14px;font-size:13px;color:var(--muted);border-bottom:1px solid var(--line);display:grid;grid-template-columns:34px 1fr 74px 74px;gap:8px}
.bc-rows{max-height:330px;overflow:auto}
.bc-row{display:grid;grid-template-columns:34px 1fr 74px 74px;gap:8px;align-items:center;padding:7px 14px;border-bottom:1px dashed rgba(255,255,255,.06);animation:qkP .3s var(--ease)}
.bc-row:first-child{background:rgba(255,255,255,.03)}
.bc-row small{color:var(--dim);font-weight:700;font-variant-numeric:tabular-nums}
.bc-g{display:flex;gap:3px}
.bc-g i{font-style:normal;width:24px;height:28px;display:grid;place-items:center;border-radius:7px;background:var(--bg2);border:1px solid var(--line2);font-weight:800;font-size:16px}
.bc-n{display:flex;align-items:center;gap:4px;font-weight:800;font-size:16px;font-variant-numeric:tabular-nums}
.bc-n.b{color:var(--accent)}.bc-n.c{color:var(--info)}.bc-n.z{opacity:.35}
.bc-row.win{background:rgba(90,209,166,.12)}
.bc-empty{padding:16px;text-align:center;color:var(--dim);font-size:13px}`;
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

    let LEN = 4, secret, typed, tries, over, hist, cands = 0;
    const lenSeg = U.seg([['3', '3 xonali'], ['4', '4 xonali']], '4', v => { LEN = +v; reset(); });
    const giveB = U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); giveUp(); } }, K.lab('lu:flag', ' Taslim'));
    const score = (g, s) => { let b = 0, c = 0; for (let i = 0; i < g.length; i++) { if (g[i] === s[i]) b++; else if (s.includes(g[i])) c++; } return { b, c }; };
    // all numbers of LEN different digits (leading zero allowed)
    const all = n => { const out = []; const rec = p => { if (p.length === n) return out.push(p); for (let d = 0; d < 10; d++) if (!p.includes(d)) rec(p + d); }; rec(''); return out; };
    const POOL = { 3: all(3), 4: all(4) };
    // how many secrets are still consistent with every answer so far
    const countCands = () => POOL[LEN].filter(s => hist.every(h => { const r = score(h.g, s); return r.b === h.b && r.c === h.c; })).length;
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const slots = U.el('div', { class: 'bc-slots' });
    const msg = U.el('div', { class: 'qk-lbl', text: 'Sizning taxminingiz' });
    const card = K.card('', [msg, slots]);
    const pad = U.el('div', { class: 'kbd-pad bc-pad' });
    const digitBtns = [];
    const mkKey = (t, cls, fn) => U.el('button', { class: 'key ' + cls, onclick: e => { e.currentTarget.blur(); fn(); } }, t);
    for (const row of [[1, 2, 3, 4, 5], [6, 7, 8, 9, 0]]) pad.append(U.el('div', { class: 'krow' }, row.map(d => (digitBtns[d] = mkKey(String(d), '', () => key(String(d)))))));
    pad.append(U.el('div', { class: 'krow' }, [mkKey('⌫ O\'chirish', 'del', () => key('⌫')), mkKey('✓ Tekshirish', 'go', () => key('OK'))]));
    const rows = U.el('div', { class: 'bc-rows' });
    const hist$ = U.el('div', { class: 'bc-hist' }, [U.el('h4', {}, [U.el('span', { text: '#' }), U.el('span', { text: 'Taxmin' }), U.el('span', {}, K.lab('gi:bull-horns', ' Buqa')), U.el('span', {}, K.lab('gi:cow', ' Sigir'))]), rows]);
    root.append(U.el('div', { class: 'toolbar' }, [lenSeg, giveB, U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi son'))]), sb,
      U.el('div', { class: 'bc-main' }, [U.el('div', { class: 'bc-left' }, [card, pad]), hist$]));

    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); over ? reset() : key('OK'); }
    });
    const recId = () => 'bulls-cows' + (LEN === 4 ? '' : '-3');
    function reset() {
      secret = U.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, LEN).join('');
      typed = ''; tries = 0; over = false; hist = []; giveB.disabled = false; cands = POOL[LEN].length;
      card.className = 'qk-card'; msg.textContent = 'Sizning taxminingiz';
      draw(); ctx.status(`${LEN} ta har xil raqam kiriting`);
    }
    function draw() {
      const last = hist[hist.length - 1];
      sb.set([
        { label: K.sl('lu:hash', ' Urinish'), value: tries },
        { label: K.sl('gi:bull-horns', ' Buqa'), value: last ? last.b : '—' },
        { label: K.sl('gi:cow', ' Sigir'), value: last ? last.c : '—' },
        { label: K.sl('lu:list-filter', ' Variant'), value: over ? 1 : cands },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best(recId()) ?? '—', cls: 'best' },
      ]);
      slots.innerHTML = '';
      for (let i = 0; i < LEN; i++) {
        const ch = over ? secret[i] : typed[i];
        slots.append(U.el('div', { class: 'bc-slot' + (over ? (last && last.b === LEN ? ' win' : ' lost') : ch != null ? ' fill' : i === typed.length ? ' cur' : '') }, ch ?? ''));
      }
      digitBtns.forEach((b, d) => { b.disabled = over || typed.includes(String(d)); });
      rows.innerHTML = '';
      if (!hist.length) rows.append(U.el('div', { class: 'bc-empty', text: 'Taxminlar shu yerda ko\'rinadi' }));
      hist.slice().reverse().forEach((h, i) => rows.append(U.el('div', { class: 'bc-row' + (h.b === LEN ? ' win' : '') }, [
        U.el('small', { text: hist.length - i }),
        U.el('div', { class: 'bc-g' }, [...h.g].map(d => U.el('i', { text: d }))),
        U.el('span', { class: 'bc-n b' + (h.b ? '' : ' z') }, [U.icon('gi:bull-horns'), ' ' + h.b]),
        U.el('span', { class: 'bc-n c' + (h.c ? '' : ' z') }, [U.icon('gi:cow'), ' ' + h.c])])));
    }
    function key(k) {
      if (over) return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        if (typed.length < LEN) { ctx.status(`${LEN} ta raqam kiriting`); ctx.sound('error'); K.flash(card, 'bad'); return; }
        if (hist.some(h => h.g === typed)) { ctx.status(`${typed} ni allaqachon tekshirgansiz`); ctx.sound('error'); K.flash(card, 'bad'); typed = ''; draw(); return; }
        const { b, c } = score(typed, secret);
        const g = typed, before = cands;
        tries++; hist.push({ g, b, c }); typed = ''; cands = countCands();
        if (b === LEN) {
          over = true; giveB.disabled = true;
          const rec = K.record(recId(), tries, false);
          msg.textContent = 'Topdingiz!'; ctx.sound('coin'); K.flash(card, 'good');
          draw();
          ctx.win(`Topdingiz: ${secret}! ${tries} ta urinishda${rec.isNew ? ' — yangi rekord' : ''}. Enter — yangi son`);
          return;
        }
        ctx.sound(b || c ? 'flip' : 'click');
        K.flash(rows, '');
        // warn when the guess could not have been the secret (wasted information)
        const useless = before === cands;
        ctx.status(`${tries}-urinish: ${b} buqa, ${c} sigir. ${cands === 1 ? 'Endi faqat bitta variant qoldi!' : `Mumkin variantlar: ${cands}`}${useless ? ' (bu taxmin yangi ma\'lumot bermadi)' : ''}`);
      } else if (typed.length < LEN && !typed.includes(k)) { typed += k; ctx.sound('click'); }
      draw();
    }
    function giveUp() {
      if (over) return;
      over = true; giveB.disabled = true; msg.textContent = 'Yashirin son';
      draw(); ctx.lose(`Taslim bo'ldingiz. Son: ${secret}${tries ? ` (${tries} ta urinishdan keyin)` : ''}. Enter — yangi son`);
    }
    reset();
  },
});
