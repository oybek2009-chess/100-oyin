GAMES.register({
  n: 94,
  id: 'race-100',
  name: '100 ga poyga',
  cat: 'aql',
  icon: 'gi:finish-line',
  players: '1–2 kishi',
  desc: "Navbatma-navbat 1 dan 10 gacha son qo'shing — 100 ga birinchi yetgan yutadi.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="race-100-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1a45"/><stop offset="1" stop-color="#0c0b1a"/></linearGradient>
<linearGradient id="race-100-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3156"/><stop offset="1" stop-color="#161b33"/></linearGradient>
<linearGradient id="race-100-num" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a8"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
<pattern id="race-100-chk" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><rect width="5" height="5" fill="#111"/><rect x="5" y="5" width="5" height="5" fill="#111"/></pattern>
</defs>
<rect width="320" height="200" fill="url(#race-100-bg)"/>
<path d="M-10 200L120 96H200L330 200Z" fill="url(#race-100-road)"/>
<path d="M160 100V200" stroke="#ffd166" stroke-width="4" stroke-dasharray="12 12" opacity=".7"/>
<rect x="120" y="90" width="80" height="10" fill="url(#race-100-chk)"/>
<text x="160" y="76" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="62" fill="url(#race-100-num)">100</text>
<g transform="translate(214 40)"><path d="M0 0V48" stroke="#ccc" stroke-width="3"/><path d="M0 0H30V18H0Z" fill="url(#race-100-chk)"/></g>
<g font-family="Arial,sans-serif" font-weight="900" font-size="15">
<g transform="translate(70 160) rotate(-8)"><rect x="-26" y="-15" width="52" height="30" rx="15" fill="#ffb547"/><text y="6" text-anchor="middle" fill="#241703">+7</text></g>
<g transform="translate(248 150) rotate(8)"><rect x="-26" y="-15" width="52" height="30" rx="15" fill="#5ad1a6"/><text y="6" text-anchor="middle" fill="#06261b">+10</text></g>
<g transform="translate(118 126)"><circle r="12" fill="#ffb547"/><text y="5" text-anchor="middle" fill="#241703" font-size="12">89</text></g>
<g transform="translate(202 132)"><circle r="12" fill="#5ad1a6"/><text y="5" text-anchor="middle" fill="#06261b" font-size="12">78</text></g>
</g>
</svg>`,
  rules: "Hisob 0 dan boshlanadi. O'yinchilar navbatma-navbat umumiy hisobga 1 dan 10 gacha son qo'shadi.\nHisobni aynan 100 ga yetkazgan o'yinchi yutadi (100 dan oshirib bo'lmaydi).\nRejimlar: «Kompyuter» (Oson / O'rta / Qiyin) yoki «Ikki kishi» — bitta qurilmada navbat bilan.\nQiyin darajada kompyuter mukammal strategiyani biladi — uni yengish uchun siz ham sirni topishingiz kerak! (Maslahat: 89 ga birinchi bo'lib yetgan kishi albatta yutadi. Undan oldin-chi?)\nKim birinchi yurishi har o'yinda almashadi.\nBoshqaruv: +1 … +10 tugmalari yoki klaviatura 1–9 va 0 (= +10). Enter — yangi o'yin.\n«Maslahat» (yoki H tugmasi) kalit sonlarni chiziqda ko'rsatadi va yutuvchi yurish bo'lsa, uni ajratib qo'yadi.\nRekord — tanlangan darajada ketma-ket g'alabalar soni.",
  start(root, ctx) {
    const DIFF = { easy: 'Oson', mid: "O'rta", hard: 'Qiyin' };
    const CSS = `
.r1-card{gap:12px}
.r1-total{font-size:clamp(64px,18vw,96px);font-weight:900;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#ffe2a8,var(--accent));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 18px rgba(255,181,71,.25))}
.r1-total.bump{animation:qkP .35s var(--ease)}
.r1-track{position:relative;width:100%;height:22px;border-radius:999px;background:var(--bg2);border:1px solid var(--line);overflow:hidden}
.r1-fill{position:absolute;inset:0 auto 0 0;width:0;border-radius:999px;background:linear-gradient(90deg,var(--accent2),var(--accent));transition:width .45s var(--ease)}
.r1-tick{position:absolute;top:3px;bottom:3px;width:2px;margin-left:-1px;background:rgba(255,255,255,.12)}
.r1-tick.r1-k{display:none;background:#6ea8ff;width:3px;margin-left:-1.5px;top:0;bottom:0}
.r1-track.show-keys .r1-tick.r1-k{display:block}
.r1-scale{display:flex;justify-content:space-between;width:100%;font-size:11px;color:var(--dim);margin-top:-6px;font-variant-numeric:tabular-nums}
.r1-turn{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:700;min-height:28px}
.r1-turn i{width:12px;height:12px;border-radius:50%}
.r1-pad{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;width:100%;max-width:420px}
.r1-pad .key{max-width:none;min-height:54px;font-size:20px;touch-action:manipulation}
.r1-pad .key:disabled{opacity:.3;cursor:default}
.r1-pad .key .p{font-size:13px;color:var(--muted);margin-right:1px}
.r1-hist{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:560px}
.r1-hist span{padding:2px 9px;border-radius:999px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;background:var(--bg2);border:1px solid var(--line);animation:qkP .25s var(--ease)}
.r1-hist .a{color:var(--p1);border-color:rgba(255,181,71,.35)}.r1-hist .b{color:var(--p2);border-color:rgba(90,209,166,.35)}`;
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

    let mode = 'ai', diff = 'hard', total, turn, over, firstP = 0, hist, wins = 0, tally = [0, 0];
    const modeSeg = U.seg([['ai', K.lab('lu:bot', ' Kompyuter')], ['pvp', K.lab('lu:users', ' Ikki kishi')]], 'ai', v => { mode = v; diffSeg.style.display = mode === 'ai' ? '' : 'none'; tally = [0, 0]; wins = 0; reset(); });
    const diffSeg = U.seg(Object.entries(DIFF), 'hard', v => { diff = v; wins = 0; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const totalEl = U.el('div', { class: 'r1-total' });
    const fill = U.el('div', { class: 'r1-fill' });
    const track = U.el('div', { class: 'r1-track' }, [fill]);
    for (let v = 10; v < 100; v += 10) track.append(U.el('i', { class: 'r1-tick', style: `left:${v}%` }));
    for (let v = 1; v < 100; v += 11) track.append(U.el('i', { class: 'r1-tick r1-k', title: 'Kalit son: ' + v, style: `left:${v}%` }));
    const turnEl = U.el('div', { class: 'r1-turn' });
    const card = K.card('r1-card', [U.el('div', { class: 'qk-lbl', text: 'Umumiy hisob' }), totalEl, track, U.el('div', { class: 'r1-scale' }, ['0', '25', '50', '75', '100'].map(t => U.el('span', { text: t }))), turnEl]);
    const pad = U.el('div', { class: 'kbd-pad r1-pad' });
    const btns = [];
    for (let k = 1; k <= 10; k++) { const b = U.el('button', { class: 'key', onclick: e => { e.currentTarget.blur(); human(k); } }, [U.el('span', { class: 'p', text: '+' }), String(k)]); btns.push(b); pad.append(b); }
    const histEl = U.el('div', { class: 'r1-hist' });
    const againB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); reset(); } }, K.lab('lu:rotate-ccw', " Yana o'ynash"));
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, diffSeg, U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); hint(); } }, K.lab('lu:lightbulb', ' Maslahat')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', " Yangi o'yin"))]), sb, card, pad, againB, histEl);
    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) human(e.key === '0' ? 10 : +e.key);
      else if (e.key === 'Enter' && over) { e.preventDefault(); reset(); }
      else if (e.key === 'h' || e.key === 'H') hint();
    });
    const name = p => mode === 'ai' ? (p === 0 ? 'Siz' : 'Kompyuter') : `${p + 1}-o'yinchi`;
    const recId = () => 'race-100-' + diff;
    function reset() { K.cancel(); total = 0; over = false; hist = []; turn = firstP; firstP = 1 - firstP; draw(); maybeAI(); }
    function draw() {
      sb.set([
        { label: name(0), value: tally[0], cls: 'p1', active: !over && turn === 0 },
        { label: name(1), value: tally[1], cls: 'p2', active: !over && turn === 1 },
        ...(mode === 'ai' ? [{ label: K.sl('lu:flame', ' Seriya'), value: wins }, { label: K.sl('lu:trophy', ' Rekord'), value: U.best(recId()) ?? 0, cls: 'best' }] : []),
      ]);
      totalEl.textContent = total;
      fill.style.width = total + '%';
      btns.forEach((b, i) => { b.disabled = over || total + i + 1 > 100 || (mode === 'ai' && turn === 1); b.classList.remove('near'); });
      histEl.innerHTML = '';
      hist.forEach(h => histEl.append(U.el('span', { class: h.p ? 'b' : 'a', text: `+${h.k} → ${h.t}` })));
      againB.style.display = over ? '' : 'none';
      turnEl.innerHTML = '';
      if (over) return;
      turnEl.append(U.el('i', { style: `background:var(--${turn ? 'p2' : 'p1'})` }), mode === 'ai' && turn === 1 ? U.el('span', {}, K.lab('lu:bot', ' Kompyuter o\'ylayapti…')) : `Navbat: ${name(turn)}`);
      const last = hist[hist.length - 1];
      const pre = last && mode === 'ai' && last.p === 1 ? `Kompyuter +${last.k} qo'shdi (${last.t}). ` : '';
      ctx.status(mode === 'ai' && turn === 1 ? "Kompyuter o'ylayapti…" : `${pre}${name(turn)}: 1 dan ${Math.min(10, 100 - total)} gacha qo'shing`);
    }
    function add(k) {
      total += k; hist.push({ p: turn, k, t: total });
      ctx.sound(turn === 0 ? 'place' : 'move');
      totalEl.classList.remove('bump'); void totalEl.offsetWidth; totalEl.classList.add('bump');
      if (total === 100) {
        over = true; tally[turn]++;
        if (mode === 'ai') {
          if (turn === 0) { wins++; const rec = K.record(recId(), wins); draw(); ctx.win(`Siz yutdingiz! ${DIFF[diff]} darajada ketma-ket g'alabalar: ${wins}${rec.isNew ? ' (rekord!)' : ''}`); }
          else { wins = 0; draw(); ctx.lose('Kompyuter 100 ga yetdi. Sirni topa olasizmi?'); }
        } else { draw(); ctx.win(`${name(turn)} yutdi!`); }
        return;
      }
      turn = 1 - turn; draw(); maybeAI();
    }
    // Hint: reveal the key numbers 1, 12, 23 … 89 and highlight the winning move, if there is one
    function hint() {
      if (over || (mode === 'ai' && turn === 1)) return;
      ctx.sound('pop'); track.classList.add('show-keys');
      btns.forEach(b => b.classList.remove('near'));
      const opt = (100 - total) % 11;
      if (opt >= 1 && opt <= 10) { btns[opt - 1].classList.add('near'); ctx.status(`Maslahat: +${opt} qo'shing — hisob ${total + opt} bo'ladi (kalit son)`); }
      else ctx.status("Maslahat: hozir yutuvchi yurish yo'q. Kichik son qo'shib, raqib xato qilishini kuting");
    }
    function human(k) {
      if (over || total + k > 100 || (mode === 'ai' && turn === 1)) return;
      add(k);
    }
    function aiPick() {
      const need = 100 - total;
      if (need <= 10) return need;
      const opt = (100 - total) % 11;
      const optimal = opt >= 1 && opt <= 10 ? opt : null;
      const p = diff === 'hard' ? 1 : diff === 'mid' ? 0.5 : 0.1;
      if (optimal && Math.random() < p) return optimal;
      if (diff === 'hard' && !optimal) return 1;
      return U.randInt(1, 10);
    }
    function maybeAI() {
      if (over || mode !== 'ai' || turn !== 1) return;
      K.later(() => { if (!over && turn === 1) add(aiPick()); }, 750);
    }
    reset();
  },
});
