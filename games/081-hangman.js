GAMES.register({
  n: 81,
  id: 'hangman',
  name: "So'z top",
  cat: 'aql',
  icon: 'gi:flower-pot',
  players: '1 kishi',
  desc: "Yashirin so'zni harfma-harf toping — gulning barglari to'kilmasin!",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="hangman-bg" cx="35%" cy="35%" r="80%"><stop offset="0" stop-color="#3b2550"/><stop offset="1" stop-color="#110d24"/></radialGradient>
<radialGradient id="hangman-pet" cx="50%" cy="90%" r="90%"><stop offset="0" stop-color="#ffe0ea"/><stop offset=".6" stop-color="#ff8db4"/><stop offset="1" stop-color="#d9457a"/></radialGradient>
<radialGradient id="hangman-ctr" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe59a"/><stop offset="1" stop-color="#e09a2a"/></radialGradient>
<linearGradient id="hangman-pot" x1="0" x2="1"><stop offset="0" stop-color="#a54a26"/><stop offset=".5" stop-color="#e07a45"/><stop offset="1" stop-color="#7d3317"/></linearGradient>
<linearGradient id="hangman-tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4374"/><stop offset="1" stop-color="#232a52"/></linearGradient>
</defs>
<rect width="320" height="200" fill="url(#hangman-bg)"/>
<circle cx="110" cy="70" r="70" fill="#ff8db4" opacity=".08"/>
<path d="M110 172 C104 140,116 112,110 78" stroke="#3fae80" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M108 140 C88 128,74 134,70 146 C86 152,100 150,108 140Z" fill="#4cc596"/>
<path d="M112 122 C130 110,146 116,150 128 C134 134,120 132,112 122Z" fill="#3aa57c"/>
<g transform="translate(110 70)">
<path d="M0 0C-12-12-12-34 0-44C12-34 12-12 0 0Z" fill="url(#hangman-pet)" transform="rotate(-10)"/>
<path d="M0 0C-12-12-12-34 0-44C12-34 12-12 0 0Z" fill="url(#hangman-pet)" transform="rotate(62)"/>
<path d="M0 0C-12-12-12-34 0-44C12-34 12-12 0 0Z" fill="url(#hangman-pet)" transform="rotate(134)"/>
<path d="M0 0C-12-12-12-34 0-44C12-34 12-12 0 0Z" fill="url(#hangman-pet)" transform="rotate(-82)"/>
<circle r="14" fill="url(#hangman-ctr)"/>
<path d="M-6-3h.1M6-3h.1" stroke="#5a3306" stroke-width="3" stroke-linecap="round"/>
<path d="M-5 6Q0 2 5 6" stroke="#5a3306" stroke-width="2" fill="none" stroke-linecap="round"/>
</g>
<path d="M0 0C-9-9-9-26 0-33C9-26 9-9 0 0Z" fill="url(#hangman-pet)" opacity=".85" transform="translate(168 120) rotate(120)"/>
<path d="M0 0C-8-8-8-22 0-28C8-22 8-8 0 0Z" fill="url(#hangman-pet)" opacity=".55" transform="translate(150 168) rotate(200)"/>
<path d="M74 170H146L139 196H81Z" fill="url(#hangman-pot)"/>
<rect x="69" y="164" width="82" height="10" rx="4" fill="#d46c3a"/>
<g font-family="Arial,sans-serif" font-weight="900" font-size="22" text-anchor="middle">
<g transform="translate(196 58)"><rect width="30" height="38" rx="7" fill="url(#hangman-tile)" stroke="#ffb547" stroke-width="2"/><text x="15" y="27" fill="#ffe2b0">G</text></g>
<g transform="translate(232 58)"><rect width="30" height="38" rx="7" fill="url(#hangman-tile)" stroke="#4a5590"/></g>
<g transform="translate(268 58)"><rect width="30" height="38" rx="7" fill="url(#hangman-tile)" stroke="#ffb547" stroke-width="2"/><text x="15" y="27" fill="#ffe2b0">L</text></g>
<g transform="translate(214 106)"><rect width="30" height="38" rx="7" fill="url(#hangman-tile)" stroke="#4a5590"/></g>
<g transform="translate(250 106)"><rect width="30" height="38" rx="7" fill="url(#hangman-tile)" stroke="#5ad1a6" stroke-width="2"/><text x="15" y="27" fill="#bff3df">A</text></g>
</g>
<g fill="#ff6b6b" opacity=".7" font-family="Arial" font-weight="900" font-size="14"><text x="206" y="170">Z</text><text x="230" y="178" opacity=".6">X</text><text x="254" y="166" opacity=".8">W</text></g>
</svg>`,
  rules: "Kompyuter so'z yashiradi, uning toifasi va harflar soni ko'rsatiladi.\nHarflarni ekrandagi klaviatura yoki kompyuter klaviaturasi orqali tanlang.\nHarf so'zda bo'lsa — u barcha joylarda ochiladi va tugma yashil bo'ladi. Bo'lmasa — tugma o'chadi va guldan bitta barg to'kiladi.\n7 ta xato (7 ta barg to'kilsa) — yutqazasiz.\n«Yordam» (lampochka) bitta harfni ochadi, lekin bu ham bitta bargga tushadi (har so'zda bir marta).\nSo'zlarda o' va g' harflari yo'q; \"sh\" va \"ch\" ikki alohida harf (s + h, c + h) sifatida yoziladi.\nEnter — yangi so'z. Rekord — ketma-ket topilgan so'zlar seriyasi.",
  start(root, ctx) {
    const CATS = {
      'Hayvonlar': 'mushuk kuchuk sigir tulki quyon ayiq sher fil tuya echki tovuq burgut kaptar baliq ilon toshbaqa zebra jirafa maymun kiyik eshak bulbul chumoli asalari timsoh',
      'Mevalar': 'olma anor uzum shaftoli gilos olcha behi xurmo limon apelsin banan tarvuz qovun anjir mandarin',
      'Kasblar': 'shifokor muallim haydovchi oshpaz dehqon quruvchi sartarosh rassom yozuvchi uchuvchi sotuvchi duradgor temirchi',
      'Uy buyumlari': 'deraza eshik gilam choynak piyola qoshiq pichoq kitob soat karavot yostiq chiroq oyna sandiq kursi',
      'Tabiat': 'daryo dengiz osmon quyosh bulut shamol yulduz chaqmoq sharshara orol vodiy buloq kamalak tuproq',
      'Shaharlar': 'toshkent samarqand buxoro xiva andijon namangan termiz navoiy jizzax nukus qarshi guliston urganch',
      'Transport': 'mashina avtobus poyezd samolyot velosiped kema tramvay metro taksi vertolyot qayiq arava',
    };
    const CAT_IC = { 'Hayvonlar': 'gi:paw', 'Mevalar': 'gi:shiny-apple', 'Kasblar': 'gi:hammer-nails', 'Uy buyumlari': 'gi:house', 'Tabiat': 'gi:oak-leaf', 'Shaharlar': 'gi:modern-city', 'Transport': 'gi:city-car' };
    const WORDS = [];
    for (const [c, s] of Object.entries(CATS)) for (const w of s.split(' ')) WORDS.push({ c, w });
    const KEYS = ['qertyuiop', 'asdfghjkl', 'zxcvbnm'];
    const MAXERR = 7;
    const CSS = `
.hm-top{display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:12px 22px;width:100%;max-width:640px}
.hm-flower{width:min(36vw,200px);flex:none;height:auto;display:block;overflow:visible}
.hm-flower .petal{transform-origin:100px 74px;transition:transform 1.2s cubic-bezier(.45,0,.7,1),opacity 1.2s ease-in}
.hm-flower .sway{transform-origin:100px 200px;animation:hmSway 4s ease-in-out infinite}
@keyframes hmSway{50%{transform:rotate(2.2deg)}}
.hm-info{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}
.hm-lives{flex-wrap:wrap;justify-content:center}
@media (max-width:640px){.hm-top{gap:8px}.hm-cat{font-size:14px;padding:5px 10px;border-radius:14px;gap:2px 6px;flex-wrap:wrap;justify-content:center;text-align:center}.hm-lives{font-size:12px;gap:1px}}
.hm-cat{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(255,181,71,.12);border:1px solid rgba(255,181,71,.35);color:#ffe2b0;font-weight:700}
.hm-lives{display:flex;gap:4px;font-size:20px;color:#ff8db4}
.hm-lives span{transition:opacity .3s,filter .3s}
.hm-lives span.off{opacity:.25;filter:grayscale(1)}
.hm-word{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;max-width:100%}
.hm-l{width:clamp(28px,8.6vw,42px);height:clamp(38px,11vw,52px);display:grid;place-items:center;border-radius:10px;font-size:clamp(20px,6vw,28px);font-weight:850;text-transform:uppercase;background:var(--bg2);border:1px solid var(--line2);border-bottom:3px solid var(--line2)}
.hm-l.open{background:linear-gradient(180deg,var(--panel3),var(--panel2));border-bottom-color:var(--accent);animation:hmFlip .35s var(--ease)}
.hm-l.miss{color:var(--bad);border-bottom-color:var(--bad);background:rgba(255,107,107,.08)}
.hm-l.win{background:linear-gradient(180deg,#3fb98d,#2a8f6b);border-color:#5ad1a6;color:#fff}
@keyframes hmFlip{from{transform:rotateX(90deg)}}
.hm-kb .key{text-transform:uppercase;touch-action:manipulation}
.hm-kb .key:disabled{cursor:default}
.hm-kb .key.bad{opacity:.55}`;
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

    let word, cat, guessed, errors, over, streak = 0, solved = 0, hintUsed;
    const hintB = U.el('button', { class: 'btn sm', onclick: () => hint() }, K.lab('lu:lightbulb', ' Yordam'));
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const NS = 'http://www.w3.org/2000/svg';
    const wrap = U.el('div', { html: `<svg class="hm-flower" viewBox="0 0 200 230">
  <defs>
    <radialGradient id="hmPet" cx="50%" cy="85%" r="90%"><stop offset="0" stop-color="#ffd1e1"/><stop offset=".55" stop-color="#ff8db4"/><stop offset="1" stop-color="#e2507f"/></radialGradient>
    <radialGradient id="hmPet2" cx="50%" cy="85%" r="90%"><stop offset="0" stop-color="#ffe0ea"/><stop offset=".55" stop-color="#ffa2c3"/><stop offset="1" stop-color="#ea6893"/></radialGradient>
    <radialGradient id="hmCtr" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe59a"/><stop offset=".7" stop-color="#ffb547"/><stop offset="1" stop-color="#d48a1c"/></radialGradient>
    <linearGradient id="hmPot" x1="0" x2="1"><stop offset="0" stop-color="#b9572f"/><stop offset=".45" stop-color="#e07a45"/><stop offset="1" stop-color="#8f3d1e"/></linearGradient>
    <linearGradient id="hmLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fe0b8"/><stop offset="1" stop-color="#2f9b72"/></linearGradient>
  </defs>
  <ellipse cx="100" cy="222" rx="62" ry="6" fill="rgba(0,0,0,.35)"/>
  <g class="sway">
    <path d="M100 196 C 96 160, 106 128, 100 84" stroke="#3fae80" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M99 160 C 76 146, 60 154, 54 168 C 74 174, 90 170, 99 160Z" fill="url(#hmLeaf)"/>
    <path d="M60 165 C 72 162, 84 162, 97 161" stroke="#2a8a63" stroke-width="1.4" fill="none"/>
    <path d="M102 140 C 124 128, 140 134, 146 148 C 128 154, 112 150, 102 140Z" fill="url(#hmLeaf)"/>
    <g data-petals></g>
    <circle cx="100" cy="74" r="17" fill="url(#hmCtr)" stroke="#c97a12" stroke-width="1.5"/>
    <g fill="#c97a12" opacity=".55"><circle cx="93" cy="66" r="1.2"/><circle cx="106" cy="65" r="1.2"/><circle cx="110" cy="76" r="1.2"/><circle cx="90" cy="80" r="1.2"/></g>
    <g data-face fill="none" stroke="#5a3306" stroke-width="2.2" stroke-linecap="round"></g>
  </g>
  <path d="M64 192 H136 L128 222 H72 Z" fill="url(#hmPot)"/>
  <rect x="58" y="186" width="84" height="12" rx="4" fill="#d46c3a"/>
  <rect x="58" y="186" width="84" height="4" rx="2" fill="#f19a66" opacity=".7"/>
</svg>` });
    const svg = wrap.firstChild;
    const petalsG = svg.querySelector('[data-petals]'), faceG = svg.querySelector('[data-face]');
    const petals = [];
    for (let i = 0; i < MAXERR; i++) {
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'petal');
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M100 74 C 84 60, 84 34, 100 24 C 116 34, 116 60, 100 74Z');
      p.setAttribute('fill', i % 2 ? 'url(#hmPet)' : 'url(#hmPet2)'); p.setAttribute('stroke', '#d9577f'); p.setAttribute('stroke-width', '1');
      p.setAttribute('transform', `rotate(${i * 360 / MAXERR} 100 74)`);
      g.append(p); petalsG.append(g); petals.push(g);
    }
    const catEl = U.el('div', { class: 'hm-cat' });
    const lives = U.el('div', { class: 'hm-lives' });
    const wordEl = U.el('div', { class: 'hm-word' });
    const card = K.card('', [U.el('div', { class: 'hm-top' }, [svg, U.el('div', { class: 'hm-info' }, [catEl, lives, U.el('div', { class: 'qk-lbl', text: 'Barglar — jonlaringiz' })])]), wordEl]);
    const kb = U.el('div', { class: 'kbd-pad hm-kb' });
    const keyBtns = {};
    for (const row of KEYS) kb.append(U.el('div', { class: 'krow' }, [...row].map(ch => (keyBtns[ch] = U.el('button', { class: 'key', text: ch, onclick: e => { e.currentTarget.blur(); guess(ch); } })))));
    const nextB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); newWord(); } }, K.lab('lu:arrow-right', " Keyingi so'z"));
    root.append(U.el('div', { class: 'toolbar' }, [hintB, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); if (!over) streak = 0; newWord(); } }, K.lab('lu:rotate-ccw', " Yangi so'z"))]), sb, card, kb, nextB);

    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = (e.key || '').toLowerCase();
      if (k.length === 1 && keyBtns[k]) { guess(k); e.preventDefault(); }
      else if (k === 'enter' && over) { e.preventDefault(); newWord(); }
    });
    const won = () => [...word].every(c => guessed.has(c));
    function setFace(m) {
      faceG.innerHTML = m === 'sad'
        ? '<path d="M93 70 l2 2 M107 70 l-2 2"/><path d="M93 83 Q100 77 107 83"/>'
        : m === 'worry' ? '<circle cx="94" cy="71" r=".8"/><circle cx="106" cy="71" r=".8"/><path d="M94 82 H106"/>'
        : m === 'joy' ? '<path d="M91 71 Q94 67 97 71 M103 71 Q106 67 109 71"/><path d="M92 78 Q100 88 108 78"/>'
        : '<circle cx="94" cy="71" r=".8"/><circle cx="106" cy="71" r=".8"/><path d="M93 79 Q100 85 107 79"/>';
    }
    function newWord() {
      let pick;
      do { pick = U.pick(WORDS); } while (word && pick.w === word);
      word = pick.w; cat = pick.c; guessed = new Set(); errors = 0; over = false; hintUsed = false;
      petals.forEach(p => { p.style.transition = 'none'; p.style.transform = ''; p.style.opacity = '1'; void p.getBoundingClientRect(); p.style.transition = ''; });
      for (const k in keyBtns) { keyBtns[k].disabled = false; keyBtns[k].className = 'key'; }
      card.className = 'qk-card'; hintB.disabled = false;
      render(); ctx.status(`Toifa: ${cat}. Harf tanlang!`);
    }
    function render() {
      catEl.innerHTML = ''; catEl.append(U.icon(CAT_IC[cat] || 'lu:tag', { size: 20 }), cat, U.el('span', { class: 'muted', style: 'font-weight:600', text: `· ${word.length} harf` }));
      lives.innerHTML = '';
      for (let i = 0; i < MAXERR; i++) lives.append(U.el('span', { class: i < MAXERR - errors ? '' : 'off', }, [U.icon('gi:lotus-flower')]));
      wordEl.innerHTML = '';
      const w = won();
      for (const ch of word) {
        const open = guessed.has(ch);
        wordEl.append(U.el('div', { class: 'hm-l' + (over && w ? ' win' : open ? ' open' : over ? ' miss' : '') }, open || over ? ch : ''));
      }
      setFace(over ? (w ? 'joy' : 'sad') : errors >= 5 ? 'worry' : 'smile');
      sb.set([
        { label: K.sl('lu:flame', 'Seriya'), value: streak },
        { label: K.sl('lu:circle-check', ' Topildi'), value: solved },
        { label: K.sl('lu:circle-x', ' Xato'), value: `${errors}/${MAXERR}`, cls: errors >= 5 ? 'p4' : '', active: errors >= 5 && !over },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('hangman') ?? 0, cls: 'best' },
      ]);
      nextB.style.display = over ? '' : 'none';
      hintB.disabled = over || hintUsed || errors >= MAXERR - 1;
    }
    function drop() {
      const p = petals[errors];
      p.style.transform = `translate(${U.randInt(-70, 70)}px, 150px) rotate(${U.randInt(-160, 160)}deg) scale(.8)`;
      p.style.opacity = '0';
      errors++;
    }
    function guess(ch) {
      if (over || guessed.has(ch) || !keyBtns[ch]) return;
      guessed.add(ch);
      const b = keyBtns[ch]; b.disabled = true;
      if (word.includes(ch)) { b.classList.add('good'); ctx.sound('pop'); }
      else { b.classList.add('bad'); drop(); ctx.sound('error'); K.flash(wordEl, 'bad'); }
      check();
      if (!over) ctx.status(word.includes(ch) ? `«${ch.toUpperCase()}» bor! Xatolar: ${errors} / ${MAXERR}` : `«${ch.toUpperCase()}» yo'q. Xatolar: ${errors} / ${MAXERR}`);
    }
    function hint() {
      if (over || hintUsed) return;
      const hidden = [...new Set(word)].filter(c => !guessed.has(c));
      if (!hidden.length) return;
      hintUsed = true;
      const ch = U.pick(hidden); guessed.add(ch);
      keyBtns[ch].disabled = true; keyBtns[ch].classList.add('good');
      drop(); ctx.sound('flip');
      ctx.status(`Yordam: «${ch.toUpperCase()}» harfi ochildi (−1 barg)`);
      check();
    }
    function check() {
      if (won()) {
        over = true; streak++; solved++;
        const rec = K.record('hangman', streak);
        render(); ctx.sound('coin'); K.flash(card, 'good'); K.float(card, errors === 0 ? 'Benuqson!' : '+1');
        ctx.win(`Topdingiz! ${word.toUpperCase()} — ${errors ? errors + ' ta xato' : 'xatosiz'}${hintUsed ? ', yordam bilan' : ''}. Seriya: ${streak}${rec.isNew ? ' (rekord!)' : ''}. Enter — keyingi so'z`);
      } else if (errors >= MAXERR) {
        over = true; const lostStreak = streak; streak = 0;
        render(); K.flash(card, 'bad');
        ctx.lose(`Barglar to'kildi. So'z: ${word.toUpperCase()} (${cat.toLowerCase()}).${lostStreak ? ` ${lostStreak} ta so'zlik seriya tugadi.` : ''} Enter — keyingi so'z`);
      } else render();
    }
    newWord();
  },
});
