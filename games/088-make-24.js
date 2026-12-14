GAMES.register({
  n: 88,
  id: 'make-24',
  name: "24 o'yini",
  cat: 'aql',
  icon: 'gi:card-joker',
  players: '1 kishi',
  desc: "To'rtta sondan +, −, ×, ÷ yordamida 24 hosil qiling.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="make-24-felt" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="#23805c"/><stop offset=".7" stop-color="#124a35"/><stop offset="1" stop-color="#0a2a1f"/></radialGradient>
<linearGradient id="make-24-card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6e8f2"/></linearGradient>
<filter id="make-24-sh"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-opacity=".5"/></filter>
<filter id="make-24-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#make-24-felt)"/>
<g filter="url(#make-24-sh)" font-family="Arial,sans-serif" font-weight="900">
${[['3','M0-6C3-2 6 0 6 3a3 3 0 0 1-5 2l1 4h-4l1-4a3 3 0 0 1-5-2c0-3 3-5 6-9Z','#1a1d29',-24],['8','M0 6C-4 3-6 0-6-3a3 3 0 0 1 6-1a3 3 0 0 1 6 1c0 3-2 6-6 9Z','#d42a3c',-8],['6','M0-7L5 0L0 7L-5 0Z','#d42a3c',8],['4','M0-7a3 3 0 1 1 0 .1ZM-4-1a3 3 0 1 1 0 .1ZM4-1a3 3 0 1 1 0 .1ZM-1 1h2l1 6h-4Z','#1a1d29',24]].map(([v,s,c,a],i)=>`<g transform="translate(${160+(i-1.5)*40} 196) rotate(${a}) translate(0 -112)"><rect x="-30" y="-44" width="60" height="86" rx="8" fill="url(#make-24-card)" stroke="#d9dbe6"/><text x="-23" y="-26" font-size="14" fill="${c}">${v}</text><path d="${s}" fill="${c}" transform="translate(-17 -12) scale(.9)"/><text y="12" font-size="34" text-anchor="middle" fill="${c}">${v}</text></g>`).join('')}
</g>
<g filter="url(#make-24-gl)" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle"><text x="160" y="50" font-size="42" fill="#ffe2a8">24</text></g>
<g font-family="Arial" font-weight="900" font-size="22" fill="#d4f5e6" opacity=".55"><text x="34" y="44">+</text><text x="276" y="48">×</text><text x="40" y="170">÷</text><text x="272" y="168">−</text></g>
</svg>`,
  rules: "Sizga 1 dan 9 gacha 4 ta son kartasi beriladi (har doim yechimi bor).\nHar bir sondan aynan bir marta foydalanib, +, −, ×, ÷ amallari bilan 24 hosil qiling.\nQanday o'ynash: kartani tanlang → amalni tanlang → ikkinchi kartani tanlang. Ikki karta natija bilan almashtiriladi (kasr ham bo'lishi mumkin).\nOxirida bitta karta qolsa va u 24 bo'lsa — yutdingiz!\nKlaviatura: 1–4 — kartani tanlash (chapdan), + - * / — amal, Backspace — orqaga, Esc — qaytadan, H — maslahat, Enter — keyingi masala.\n«Maslahat» — yechimning birinchi qadamini ko'rsatadi; maslahat bilan yechilgan masala seriyani uzmaydi, lekin oshirmaydi.\n«↶ Orqaga» — oxirgi qadamni bekor qiladi, «↺ Qaytadan» — boshlang'ich kartalarga qaytaradi.\n«Taslim» — bitta yechimni ko'rsatadi (seriya uziladi). Rekord — ketma-ket yechilgan masalalar soni.",
  start(root, ctx) {
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
    const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
    const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
    const sub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
    const mul = (a, b) => F(a.n * b.n, a.d * b.d);
    const div = (a, b) => b.n === 0 ? null : F(a.n * b.d, a.d * b.n);
    const OPS = { '+': add, '−': sub, '×': mul, '÷': div };
    const fstr = f => f.d === 1 ? String(f.n) : `${f.n}/${f.d}`;
    function solve(items) {
      if (items.length === 1) return items[0].v.n === 24 && items[0].v.d === 1 ? items[0] : null;
      for (let i = 0; i < items.length; i++) for (let j = 0; j < items.length; j++) {
        if (i === j) continue;
        const rest = items.filter((_, k) => k !== i && k !== j), a = items[i], b = items[j];
        for (const op of ['+', '−', '×', '÷']) {
          if ((op === '+' || op === '×') && i > j) continue;
          const v = OPS[op](a.v, b.v); if (!v) continue;
          const r = solve(rest.concat([{ v, e: `(${a.e} ${op} ${b.e})`, st: (a.st || []).concat(b.st || [], [`${fstr(a.v)} ${op} ${fstr(b.v)} = ${fstr(v)}`]) }]));
          if (r) return r;
        }
      }
      return null;
    }
    const strip = s => s.replace(/^\((.*)\)$/, '$1');
    const SUITS = ['gi:spades', 'gi:hearts', 'gi:diamonds', 'gi:clubs'];
    const CSS = `
.m24-table{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;max-width:560px;padding:18px 12px;border-radius:24px;background:radial-gradient(ellipse at 50% 30%,#1f6b4d,#134a35 70%,#0e3a2a);border:1px solid #2a7a5a;box-shadow:inset 0 2px 30px rgba(0,0,0,.45),var(--sh-2);transition:box-shadow .2s}
.m24-table.good{box-shadow:0 0 0 3px rgba(90,209,166,.5),inset 0 2px 30px rgba(0,0,0,.45),var(--sh-2)}
.m24-goal{display:flex;align-items:center;gap:8px;color:#d4f5e6;font-weight:700;font-size:14px}
.m24-goal b{font-size:24px;color:#ffe2a8}
.m24-cards{display:flex;gap:clamp(8px,2.4vw,14px);justify-content:center;flex-wrap:nowrap;max-width:100%;min-height:132px;align-items:center}
.m24-c{position:relative;flex:0 1 auto;min-width:0;width:clamp(70px,19vw,92px);height:clamp(98px,26.6vw,128px);border-radius:12px;background:linear-gradient(160deg,#ffffff,#eef0f6);border:1px solid #d9dbe6;box-shadow:0 3px 0 #c3c7d6,0 8px 16px rgba(0,0,0,.4);color:#1a1d29;cursor:pointer;display:grid;place-items:center;transition:transform .15s var(--ease),box-shadow .15s}
.m24-c.d{animation:deal .3s var(--ease) both}
.m24-c:nth-child(2){animation-delay:.05s}.m24-c:nth-child(3){animation-delay:.1s}.m24-c:nth-child(4){animation-delay:.15s}
.m24-c.red{color:#d42a3c}
.m24-c .v{font-size:clamp(32px,9vw,44px);font-weight:900;letter-spacing:-.03em;line-height:1}
.m24-c .v.sm{font-size:clamp(20px,5.6vw,26px)}
.m24-c .cn{position:absolute;font-size:13px;font-weight:800;line-height:1;display:flex;flex-direction:column;align-items:center}
.m24-c .tl{top:6px;left:7px}.m24-c .br{bottom:6px;right:7px;transform:rotate(180deg)}
.m24-c.res{background:linear-gradient(160deg,#fff7e3,#ffe8b8);border-color:#e9c27a}
.m24-c:hover{transform:translateY(-3px)}
.m24-c.sel{transform:translateY(-10px);box-shadow:0 0 0 3px var(--accent),0 14px 22px rgba(0,0,0,.45)}
.m24-c.win{box-shadow:0 0 0 4px var(--good),0 0 30px rgba(90,209,166,.6);animation:qkP .5s var(--ease)}
.m24-ops{display:flex;gap:10px;justify-content:center}
.m24-op{width:clamp(56px,15vw,66px);height:56px;border-radius:16px;font-size:30px;font-weight:800;cursor:pointer;color:var(--text);background:linear-gradient(180deg,var(--panel3),var(--panel2));border:1px solid var(--line2);border-bottom-width:4px;transition:transform .08s;touch-action:manipulation}
.m24-op:active{transform:translateY(2px);border-bottom-width:2px}
.m24-op.on{background:linear-gradient(180deg,#71e0b8,var(--good));color:#06261b;border-color:#2a8f6b}
.m24-op:disabled{opacity:.4;cursor:default}
.m24-steps{display:flex;flex-direction:column;gap:5px;align-items:center;min-height:30px;font-variant-numeric:tabular-nums}
.m24-steps div{padding:4px 14px;border-radius:999px;background:var(--bg2);border:1px solid var(--line);font-size:15px;font-weight:600}
.m24-steps .sol{background:rgba(255,181,71,.12);border-color:rgba(255,181,71,.4);color:#ffe2b0;font-size:18px}
.m24-steps .hint{color:var(--dim);border-style:dashed;background:none}`;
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

    let dealNow = true, nums, suits, tiles, history, sel, selOp, streak = 0, solved = 0, solution, solSteps, over, startT, gaveUp, nextId = 10, hinted, times = [];
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const cardsEl = U.el('div', { class: 'm24-cards' });
    const table = U.el('div', { class: 'm24-table' }, [U.el('div', { class: 'm24-goal', html: 'Maqsad: <b>24</b>' }), cardsEl]);
    const opBtns = {};
    const opRow = U.el('div', { class: 'm24-ops' }, ['+', '−', '×', '÷'].map(op => (opBtns[op] = U.el('button', { class: 'm24-op', onclick: e => { e.currentTarget.blur(); chooseOp(op); } }, op))));
    const steps = U.el('div', { class: 'm24-steps' });
    const blurred = fn => e => { e.currentTarget.blur(); fn(); };
    const undoB = U.el('button', { class: 'btn sm', onclick: blurred(() => undo()) }, K.lab('lu:undo-2', ' Orqaga'));
    const restB = U.el('button', { class: 'btn sm', onclick: blurred(() => restart()) }, K.lab('lu:eraser', ' Qaytadan'));
    const hintB = U.el('button', { class: 'btn sm', onclick: blurred(() => hint()) }, K.lab('lu:lightbulb', ' Maslahat'));
    const giveB = U.el('button', { class: 'btn sm', onclick: blurred(() => giveUp()) }, K.lab('lu:flag', ' Taslim'));
    const newB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); newPuzzle(); } }, K.lab('lu:arrow-right', ' Keyingi masala'));
    root.append(U.el('div', { class: 'toolbar' }, [undoB, restB, hintB, giveB, U.el('button', { class: 'btn sm', onclick: blurred(() => { ctx.sound('click'); if (!over && streak) { streak = 0; ctx.toast('Masala tashlab ketildi — seriya uzildi'); } newPuzzle(); }) }, K.lab('lu:rotate-ccw', ' Yangi masala'))]), sb, table, opRow, steps, newB);

    ctx.on(window, 'keydown', e => {
      const m = { '+': '+', '-': '−', '*': '×', 'x': '×', '/': '÷' }[e.key];
      if (m) { e.preventDefault(); chooseOp(m); }
      else if (e.key === 'Backspace') { e.preventDefault(); undo(); }
      else if (e.key === 'Escape') restart();
      else if (e.key === 'h' || e.key === 'H') hint();
      else if (/^[1-9]$/.test(e.key) && !over) { const t = tiles[+e.key - 1]; if (t) pickTile(t); }
      else if (e.key === 'Enter' && over) { e.preventDefault(); newPuzzle(); }
    });
    function newPuzzle() {
      let sol;
      do { nums = [0, 0, 0, 0].map(() => U.randInt(1, 9)); sol = solve(nums.map(n => ({ v: F(n), e: String(n) }))); } while (!sol);
      solution = sol.e; solSteps = sol.st; suits = nums.map(() => U.rand(4));
      tiles = nums.map((n, i) => ({ v: F(n), id: i, s: suits[i] })); history = []; sel = null; selOp = null; over = false; gaveUp = false; hinted = false; startT = Date.now();
      table.classList.remove('good'); dealNow = true;
      draw(); ctx.status('Kartani tanlang');
    }
    function restart() { if (over) return; tiles = nums.map((n, i) => ({ v: F(n), id: i, s: suits[i] })); history = []; sel = null; selOp = null; ctx.sound('flip'); draw(); ctx.status('Boshlang\'ich kartalar'); }
    // first step of a known solution; a puzzle solved with a hint keeps the streak but does not grow it
    function hint() {
      if (over) return;
      if (!hinted) { hinted = true; ctx.toast('Maslahat bilan yechilgan masala seriyani oshirmaydi'); }
      restart();
      ctx.sound('pop'); draw();
      ctx.status(`Maslahat: avval ${solSteps[0]} qiling`);
    }
    function drawScore() {
      sb.set([
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:circle-check', ' Yechildi'), value: solved },
        { label: K.sl('lu:timer', ' Vaqt'), value: U.fmtTime((over ? (over.t || 0) : Date.now() - startT) / 1000) },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('make-24') ?? 0, cls: 'best' },
      ]);
    }
    function draw() {
      cardsEl.innerHTML = '';
      tiles.forEach((t, i) => {
        const txt = fstr(t.v), su = SUITS[(t.s ?? i) % 4];
        const win = over && !gaveUp && tiles.length === 1;
        cardsEl.append(U.el('div', { class: 'm24-c' + (su === 'gi:hearts' || su === 'gi:diamonds' ? ' red' : '') + (t.id >= 10 ? ' res' : '') + (sel === t.id ? ' sel' : '') + (win ? ' win' : '') + (dealNow ? ' d' : ''), onclick: () => pickTile(t) }, [
          U.el('span', { class: 'cn tl', html: `${txt.length > 2 ? '' : txt}<span>${U.iconSVG(su)}</span>` }),
          U.el('span', { class: 'v' + (txt.length > 2 ? ' sm' : ''), text: txt }),
          U.el('span', { class: 'cn br', html: `${txt.length > 2 ? '' : txt}<span>${U.iconSVG(su)}</span>` })]));
      });
      dealNow = false;
      for (const op in opBtns) { opBtns[op].classList.toggle('on', selOp === op); opBtns[op].disabled = !!over; }
      steps.innerHTML = '';
      history.forEach(h => steps.append(U.el('div', { text: h.txt })));
      if (gaveUp) { steps.append(U.el('div', { class: 'sol', text: `Yechim: ${strip(solution)} = 24` })); solSteps.forEach((s, k) => steps.append(U.el('div', { text: `${k + 1}) ${s}` }))); }
      else if (!history.length && !over) steps.append(U.el('div', { class: 'hint', text: hinted ? `Maslahat: ${solSteps[0]}` : 'Karta → amal → karta' }));
      undoB.disabled = restB.disabled = hintB.disabled = giveB.disabled = !!over;
      newB.style.display = over ? '' : 'none';
      drawScore();
    }
    function pickTile(t) {
      if (over) return;
      if (sel == null || selOp == null) { sel = sel === t.id ? null : t.id; ctx.sound('click'); draw(); ctx.status(sel == null ? 'Kartani tanlang' : 'Amalni tanlang (+ − × ÷)'); return; }
      if (t.id === sel) { sel = null; selOp = null; draw(); return; }
      const a = tiles.find(x => x.id === sel);
      const v = OPS[selOp](a.v, t.v);
      if (!v) { ctx.sound('error'); ctx.status("Nolga bo'lib bo'lmaydi!"); return; }
      history.push({ tiles: tiles.slice(), txt: `${fstr(a.v)} ${selOp} ${fstr(t.v)} = ${fstr(v)}` });
      const nt = { v, id: nextId++, s: a.s };
      const pos = tiles.indexOf(a);
      tiles = tiles.filter(x => x !== a && x !== t); tiles.splice(Math.min(pos, tiles.length), 0, nt);
      sel = null; selOp = null; ctx.sound('place');
      if (tiles.length === 1) {
        if (v.n === 24 && v.d === 1) {
          const sec = Math.round((Date.now() - startT) / 1000);
          over = { t: Date.now() - startT }; solved++; times.push(sec);
          if (!hinted) streak++;
          const rec = hinted ? { isNew: false } : K.record('make-24', streak);
          const avg = Math.round(times.reduce((x, y) => x + y, 0) / times.length);
          draw(); table.classList.add('good'); ctx.sound('coin'); K.float(table, '24!');
          ctx.win(`24! Yechdingiz (${sec} s${times.length > 1 ? `, o'rtacha ${avg} s` : ''}${hinted ? ', maslahat bilan' : ''}). Seriya: ${streak}${rec.isNew ? ' — yangi rekord' : ''}. Enter — keyingi`); return;
        }
        draw(); ctx.sound('error'); K.flash(cardsEl, 'bad');
        ctx.status(`Natija ${fstr(v)} — 24 emas. «Orqaga» yoki «Qaytadan» bosing`); return;
      }
      sel = nt.id; draw(); ctx.status('Amalni tanlang yoki boshqa kartani tanlang');
    }
    function chooseOp(op) {
      if (over) return;
      if (sel == null) { ctx.status('Avval kartani tanlang'); ctx.sound('error'); return; }
      selOp = selOp === op ? null : op; ctx.sound('click'); draw(); ctx.status(selOp ? 'Ikkinchi kartani tanlang' : 'Amalni tanlang');
    }
    function undo() {
      if (over || !history.length) return;
      tiles = history.pop().tiles; sel = null; selOp = null; ctx.sound('flip'); draw(); ctx.status('Bir qadam orqaga');
    }
    function giveUp() {
      if (over) return;
      over = { t: Date.now() - startT }; gaveUp = true; streak = 0;
      tiles = nums.map((n, i) => ({ v: F(n), id: i, s: suits[i] })); history = []; sel = null; selOp = null;
      draw(); ctx.lose(`Yechim: ${strip(solution)} = 24. Keyingisini sinab ko'ring!`);
    }
    ctx.every(() => { if (!over) drawScore(); }, 1000);
    newPuzzle();
  },
});
