GAMES.register({
  n: 97,
  id: 'emoji-riddle',
  name: 'Rasmli topishmoq',
  cat: 'aql',
  icon: 'gi:greek-sphinx',
  players: '1 kishi',
  desc: "Rasmlar qaysi so'z yoki iborani yashirgan? Toping!",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="emoji-riddle-bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#2d3a6e"/><stop offset="1" stop-color="#0c0e1e"/></radialGradient>
<radialGradient id="emoji-riddle-sun" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff2a8"/><stop offset="1" stop-color="#ffb547"/></radialGradient>
<radialGradient id="emoji-riddle-bub" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#3a4374"/><stop offset="1" stop-color="#1e2443"/></radialGradient>
<filter id="emoji-riddle-sh"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-opacity=".45"/></filter>
</defs>
<rect width="320" height="200" fill="url(#emoji-riddle-bg)"/>
<g filter="url(#emoji-riddle-sh)">
<path d="M40 40a24 24 0 0 1 24-24h192a24 24 0 0 1 24 24v76a24 24 0 0 1-24 24H130l-30 26v-26H64a24 24 0 0 1-24-24Z" fill="url(#emoji-riddle-bub)" stroke="#4a5590" stroke-width="2"/>
</g>
<g transform="translate(96 78)"><g stroke="#ffd166" stroke-width="4" stroke-linecap="round">${Array.from({length:8},(_,i)=>`<path d="M0 -36V-30" transform="rotate(${i*45})"/>`).join('')}</g><circle r="24" fill="url(#emoji-riddle-sun)"/><circle cx="-8" cy="-4" r="3" fill="#5a3306"/><circle cx="8" cy="-4" r="3" fill="#5a3306"/><path d="M-9 7Q0 15 9 7" stroke="#5a3306" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<text x="152" y="88" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="30" fill="#6c7399">+</text>
<g transform="translate(212 78)"><path d="M0 26V-4" stroke="#3fae80" stroke-width="4"/>${Array.from({length:12},(_,i)=>`<ellipse cx="0" cy="-30" rx="6" ry="14" fill="#ffd166" transform="rotate(${i*30} 0 -6) translate(0 6)"/>`).join('')}<circle cy="-6" r="13" fill="#8a5a2a"/><path d="M-4 18C-16 10-22 16-24 22C-14 24-6 22-4 18Z" fill="#4cc596"/></g>
<g transform="translate(262 160)"><circle r="22" fill="#ff6b9a"/><text y="10" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="#fff">?</text></g>
</svg>`,
  rules: "Har bir savolda 2–3 ta rasm (belgi) ko'rsatiladi — ular birgalikda bitta so'z yoki iborani anglatadi.\n4 ta variantdan to'g'risini bosing yoki klaviaturada 1–4 raqamini bosing.\nBir o'yin — 10 ta savol. Savollar 48 ta topishmoqdan tasodifiy tanlanadi.\nTo'g'ri javob — +10 ball, ketma-ket to'g'ri javoblar uchun qo'shimcha +2 ball.\n«Yordam (50/50)» ikkita noto'g'ri variantni olib tashlaydi, lekin bu savol uchun faqat 5 ball beriladi. Klaviatura: H.\nNoto'g'ri variantlar savoldagi rasmlardan foydalanmaydi — to'g'ri javob doim bitta.\nJavobdan keyin «Keyingi» yoki Enter. Oxirida natija va xatolaringiz ko'rsatiladi. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const R = [
      [[['gi:sun', '#ffd166'], ['gi:flowers', '#ffb547']], 'kungaboqar'], [[['gi:bee', '#ffd166'], ['gi:honeypot', '#e0a020']], 'asalari'], [[['gi:fire', '#ff8a3d'], ['gi:fire-extinguisher', '#ff6b6b']], "o't o'chiruvchi"],
      [[['gi:ice-cube', '#8fd3ff'], ['gi:ice-cream-cone', '#ff9ec0']], 'muzqaymoq'], [[['gi:airplane', '#a9c8ff'], ['gi:control-tower', '#c9cde0']], 'aeroport'], [[['gi:cake-slice', '#ff9ec0'], ['gi:present', '#ff6b9a']], "tug'ilgan kun"],
      [[['gi:open-book', '#eef0fb'], ['gi:school-bag', '#6ea8ff'], ['gi:teacher', '#ffd166']], 'maktab'], [[['gi:hospital-cross', '#ff6b6b'], ['gi:doctor-face', '#eef0fb']], 'shifoxona'], [[['gi:bowl-of-rice', '#fff3d6'], ['gi:carrot', '#ff8a3d'], ['gi:meat', '#d46a5a']], 'palov'],
      [[['gi:santa-hat', '#ff6b6b'], ['gi:present', '#5ad1a6']], 'Qorbobo'], [[['gi:pine-tree', '#5ad1a6'], ['gi:firework-rocket', '#ff6b9a']], 'Yangi yil'], [[['gi:fishing-pole', '#c9a36a'], ['gi:school-of-fish', '#6ec6ff']], 'baliq ovi'],
      [[['gi:tooth', '#eef0fb'], ['gi:doctor-face', '#8fd3ff']], 'tish shifokori'], [[['gi:steam-locomotive', '#c9cde0'], ['gi:railway', '#c9a36a']], "temir yo'l"], [[['gi:raining', '#8fb3ff'], ['gi:umbrella', '#ff6b9a']], 'soyabon'],
      [[['gi:brain', '#ff9ec0'], ['gi:light-bulb', '#ffd166']], "g'oya"], [[['gi:globe', '#6ec6ff'], ['gi:treasure-map', '#e0c08a']], 'xarita'], [[['gi:run', '#ffb547'], ['gi:checkered-flag', '#eef0fb']], 'poyga'],
      [[['gi:microphone', '#c9cde0'], ['gi:musical-notes', '#b48cff']], "qo'shiq"], [[['gi:crown', '#ffd166'], ['gi:castle', '#c9cde0']], 'saroy'], [[['gi:diamond-ring', '#8fd3ff'], ['gi:cake-slice', '#fff3d6'], ['gi:musical-notes', '#ff9ec0']], "to'y"],
      [[['gi:moon', '#ffe59a'], ['gi:bed', '#8fb3ff']], 'uyqu'], [[['gi:cow', '#eef0fb'], ['gi:milk-carton', '#8fd3ff']], 'sut'], [[['gi:rocket', '#ff8a3d'], ['gi:astronaut-helmet', '#eef0fb']], 'kosmonavt'],
      [[['gi:open-book', '#eef0fb'], ['gi:quill-ink', '#b48cff']], 'yozuvchi'], [[['gi:palette', '#ffb547'], ['gi:paint-brush', '#ff6b9a']], 'rassom'], [[['gi:chef-toque', '#eef0fb'], ['gi:cooking-pot', '#ffb547']], 'oshpaz'],
      [[['gi:sewing-needle', '#c9cde0'], ['gi:scissors', '#ff6b9a']], 'tikuvchi'], [[['gi:comb', '#ffb547'], ['gi:scissors', '#c9cde0']], 'sartarosh'], [[['gi:big-wave', '#6ec6ff'], ['gi:palm-tree', '#5ad1a6']], 'dengiz sohili'],
      [[['gi:camel', '#e0b070'], ['gi:desert', '#ffd166']], "cho'l"], [[['gi:hourglass', '#ffd166'], ['gi:alarm-clock', '#ff6b6b']], 'vaqt'], [[['gi:falling-leaf', '#ff8a3d'], ['gi:raining', '#8fb3ff']], 'kuz'],
      [[['gi:snowflake-1', '#8fd3ff'], ['gi:snowman', '#eef0fb']], 'qish'], [[['gi:sprout', '#5ad1a6'], ['gi:flowers', '#ff9ec0'], ['gi:sun', '#ffd166']], 'bahor'], [[['gi:money-stack', '#5ad1a6'], ['gi:bank', '#c9cde0']], 'bank'],
      [[['gi:envelope', '#eef0fb'], ['gi:mailbox', '#6ea8ff']], 'pochta'], [[['gi:lion', '#ffb547'], ['gi:crown', '#ffd166']], 'hayvonlar shohi'], [[['gi:rooster', '#ff6b6b'], ['gi:sunrise', '#ffb547']], 'tong'],
      [[['gi:soccer-ball', '#eef0fb'], ['gi:soccer-field', '#5ad1a6']], 'futbol'], [[['gi:teapot', '#5ad1a6'], ['gi:coffee-cup', '#e0c08a']], 'choy'], [[['gi:city-car', '#6ea8ff'], ['gi:gas-pump', '#ff6b6b']], 'benzin'],
      [[['gi:bookshelf', '#c9a36a'], ['gi:open-book', '#eef0fb']], 'kutubxona'], [[['gi:watering-can', '#6ec6ff'], ['gi:fruit-tree', '#5ad1a6']], "bog'bon"], [[['gi:pill', '#ff9ec0'], ['gi:medicines', '#8fd3ff']], 'dorixona'],
      [[['gi:sailboat', '#eef0fb'], ['gi:anchor', '#8fb3ff']], 'dengizchi'], [[['gi:wheat', '#ffd166'], ['gi:bread', '#e0a060']], 'non'], [[['gi:sheep', '#eef0fb'], ['gi:camping-tent', '#5ad1a6']], "cho'pon"],
    ].map(([ics, a]) => [ics.map(([n, c]) => ({ n, c })), a]);
    const ROUNDS = 10;
    const CSS = `
.er-q{min-height:190px}
.er-emo{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.er-mini{display:inline-flex;gap:4px;font-size:22px}
.er-emo span{display:grid;place-items:center;width:clamp(74px,22vw,96px);aspect-ratio:1;border-radius:22px;font-size:clamp(44px,12vw,58px);line-height:1;background:radial-gradient(circle at 35% 25%,color-mix(in srgb,var(--c) 22%,transparent),rgba(255,255,255,.02) 70%);filter:drop-shadow(0 4px 8px rgba(0,0,0,.3));border:1px solid var(--line2);box-shadow:inset 0 -4px 10px rgba(0,0,0,.3),0 6px 16px rgba(0,0,0,.35);animation:erIn .45s var(--ease) both}
.er-emo span:nth-child(2){animation-delay:.08s}.er-emo span:nth-child(3){animation-delay:.16s}
@keyframes erIn{from{opacity:0;transform:translateY(14px) rotate(-8deg) scale(.7)}}
.er-plus{font-size:22px;color:var(--dim);align-self:center}
.er-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.er-hint.used{opacity:.45}`;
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

    let qs, qi, score, streak, bestStreak, answered, cur, results, miss, finished, hintUsed, hints, qStart = 0, times = [];
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const dots = K.dots(ROUNDS);
    const card = K.card('er-q');
    const optsBox = U.el('div', { style: 'width:100%;max-width:520px;display:flex;justify-content:center' });
    const hintB = U.el('button', { class: 'btn er-hint', onclick: e => { e.currentTarget.blur(); hint(); } }, K.lab('lu:lightbulb', ' Yordam (50/50)'));
    const nextB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); next(); } }, K.lab('lu:arrow-right', ' Keyingi'));
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px' }, K.lab('lu:puzzle', ' 48 ta topishmoq')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]),
      sb, dots, card, optsBox, U.el('div', { class: 'er-row' }, [hintB, nextB]));

    ctx.on(window, 'keydown', e => {
      if (/^[1-4]$/.test(e.key) && !answered && !finished) { const b = optsBox.querySelectorAll('.choice')[+e.key - 1]; if (b && !b.disabled) b.click(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (finished) reset(); else if (answered) next(); }
      else if ((e.key === 'h' || e.key === 'H') && !finished) hint();
    });

    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:circle-help', ' Savol'), value: `${Math.min(qi + 1, ROUNDS)}/${ROUNDS}` },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('emoji-riddle') ?? 0, cls: 'best' },
      ]);
      dots.set(results, finished ? -1 : qi);
    }
    function reset() {
      K.cancel();
      qs = U.shuffle(R.slice()).slice(0, ROUNDS);
      qi = -1; score = 0; streak = 0; bestStreak = 0; results = []; miss = []; times = []; finished = false; answered = true; hints = 0;
      next();
    }
    function next() {
      if (!answered || finished) return;
      K.cancel(); // drop a pending auto-advance so it cannot skip the next question
      if (qi >= ROUNDS - 1) return finish();
      qi++; answered = false; hintUsed = false;
      const [e, ans] = qs[qi];
      // distractors never share a picture with the riddle (e.g. «Qorbobo» vs «tug'ilgan kun» both use a present), so exactly one answer fits
      const used = new Set(e.map(s => s.n));
      const wrong = U.shuffle(R.filter(r => r[1] !== ans && !r[0].some(s => used.has(s.n))).map(r => r[1])).slice(0, 3);
      const choices = U.shuffle([ans, ...wrong]);
      cur = { e, ans, choices, right: choices.indexOf(ans) };
      card.className = 'qk-card er-q'; card.innerHTML = '';
      const emo = U.el('div', { class: 'er-emo' });
      e.forEach((s, i, a) => { emo.append(U.el('span', { style: '--c:' + s.c }, [U.icon(s.n, { color: s.c })])); if (i < a.length - 1) emo.append(U.el('b', { class: 'er-plus', text: '+' })); });
      card.append(U.el('div', { class: 'qk-lbl', text: 'Bu nima?' }), emo);
      optsBox.innerHTML = '';
      optsBox.append(K.choices(choices, pick));
      hintB.disabled = false; hintB.classList.remove('used'); hintB.style.display = '';
      nextB.style.display = 'none';
      drawScore();
      qStart = performance.now();
      ctx.status(`${qi + 1}-topishmoq: rasmlar nimani anglatadi?`);
    }
    function hint() {
      if (answered || hintUsed) return;
      hintUsed = true; hints++; ctx.sound('pop');
      const btns = [...optsBox.querySelectorAll('.choice')];
      U.shuffle(btns.map((_, i) => i).filter(i => i !== cur.right)).slice(0, 2).forEach(i => { btns[i].disabled = true; });
      hintB.disabled = true; hintB.classList.add('used');
      ctx.status('Ikkita noto\'g\'ri variant olib tashlandi');
    }
    function pick(i) {
      if (answered) return;
      answered = true;
      const ok = i === cur.right;
      K.reveal(optsBox.firstChild, cur.right, i);
      results[qi] = ok; times.push(performance.now() - qStart);
      if (ok) {
        streak++; bestStreak = Math.max(bestStreak, streak);
        const pts = hintUsed ? 5 : 10 + (streak > 1 ? 2 : 0); score += pts;
        ctx.sound('coin'); K.flash(card, 'good'); K.float(card, '+' + pts);
        ctx.status(streak > 2 ? `To'g'ri! ${streak} ta ketma-ket` : `To'g'ri! «${cur.ans}»`);
      } else {
        streak = 0; ctx.sound('error'); K.flash(card, 'bad');
        miss.push([U.el('span', { class: 'er-mini' }, cur.e.map(s => U.icon(s.n, { color: s.c }))), cur.choices[i], cur.ans]);
        ctx.status(`Noto'g'ri. Javob: «${cur.ans}»`);
      }
      hintB.style.display = 'none';
      nextB.replaceChildren(...(qi === ROUNDS - 1 ? K.lab('lu:flag', ' Natija') : K.lab('lu:arrow-right', ' Keyingi')));
      nextB.style.display = '';
      drawScore();
      if (ok) K.later(next, 1100);
    }
    function finish() {
      finished = true; K.cancel();
      const right = results.filter(Boolean).length;
      const rec = K.record('emoji-riddle', score);
      optsBox.innerHTML = ''; nextB.style.display = 'none'; hintB.style.display = 'none';
      const good = right >= 7;
      const avg = times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) : '0';
      K.summary(card, {
        icon: right === ROUNDS ? 'lu:trophy' : good ? 'lu:sparkles' : right >= 4 ? 'lu:thumbs-up' : 'lu:smile',
        title: right === ROUNDS ? 'Mukammal! Hammasini topdingiz!' : good ? 'Zo\'r topqirlik!' : right >= 4 ? 'Yomon emas!' : 'Keyingi safar albatta!',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`,
        stats: [['Ball', score, 'acc'], ['To\'g\'ri', `${right}/${ROUNDS}`, 'good'], ['Aniqlik', Math.round(right / ROUNDS * 100) + '%'], ['Eng uzun seriya', bestStreak], ['Yordam', hints], ['O\'rtacha vaqt', avg + ' s']],
        miss, again: reset,
      });
      drawScore();
      // trophy only for a perfect game or a new record; any other score is a neutral ending
      if (right === ROUNDS || rec.isNew) ctx.win(`${right}/${ROUNDS} to'g'ri — ${score} ball${rec.isNew ? ' (yangi rekord!)' : ''}`);
      else ctx.done(`${right}/${ROUNDS} to'g'ri — ${score} ball. Rekord: ${rec.best}`);
    }
    reset();
  },
});
