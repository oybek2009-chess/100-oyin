GAMES.register({
  n: 92,
  id: 'capitals',
  name: 'Poytaxtlar',
  cat: 'aql',
  icon: 'gi:globe',
  players: '1 kishi',
  desc: "Davlatlar va ularning poytaxtlarini qanchalik yaxshi bilasiz?",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="capitals-bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#132a4a"/><stop offset="1" stop-color="#070a16"/></radialGradient>
<radialGradient id="capitals-sea" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#6ec6ff"/><stop offset=".6" stop-color="#2a6fc4"/><stop offset="1" stop-color="#123a78"/></radialGradient>
<clipPath id="capitals-clip"><circle cx="160" cy="104" r="78"/></clipPath>
<radialGradient id="capitals-atm" cx="50%" cy="50%" r="50%"><stop offset=".85" stop-color="#6ea8ff" stop-opacity="0"/><stop offset="1" stop-color="#6ea8ff" stop-opacity=".5"/></radialGradient>
</defs>
<rect width="320" height="200" fill="url(#capitals-bg)"/>
<g fill="#fff">${Array.from({length:30},(_,i)=>`<circle cx="${(i*73)%320}" cy="${(i*37)%200}" r="${i%3?0.8:1.4}" opacity="${0.3+(i%5)*0.12}"/>`).join('')}</g>
<circle cx="160" cy="104" r="88" fill="url(#capitals-atm)"/>
<circle cx="160" cy="104" r="78" fill="url(#capitals-sea)"/>
<g clip-path="url(#capitals-clip)">
<path d="M98 60c14-12 40-10 50 4s-4 26 6 36-6 26-22 22-12-18-26-22-22-24-8-40Z" fill="#5ad1a6"/>
<path d="M168 44c18-6 44 2 52 18s-2 20 10 30-4 30-20 26-8-16-24-18-30-10-28-28 2-24 10-28Z" fill="#4cc596"/>
<path d="M150 140c10-6 26-2 28 10s-10 22-22 20-14-24-6-30Z" fill="#3fae80"/>
<g fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"><ellipse cx="160" cy="104" rx="78" ry="26"/><ellipse cx="160" cy="104" rx="78" ry="56"/><ellipse cx="160" cy="104" rx="30" ry="78"/><ellipse cx="160" cy="104" rx="58" ry="78"/><path d="M160 26V182M82 104H238"/></g>
<circle cx="132" cy="72" r="60" fill="#fff" opacity=".07"/>
</g>
${[[122,76,'#ff6b6b'],[196,66,'#ffb547'],[162,148,'#ff6b9a'],[212,104,'#ffd166']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><ellipse cy="2" rx="5" ry="2" fill="#000" opacity=".35"/><path d="M0 0C-3-8-9-12-9-18a9 9 0 0 1 18 0c0 6-6 10-9 18Z" fill="${c}"/><circle cy="-18" r="3.4" fill="#fff"/></g>`).join('')}
</svg>`,
  rules: "Bir o'yin — 10 ta savol, har birida 4 ta javob varianti.\nSavol ikki xil bo'ladi: «Davlatning poytaxti qaysi?» yoki «Bu shahar qaysi davlatning poytaxti?». Yuqoridagi tugmalar bilan faqat bir turini tanlash mumkin.\nJavobni bosing yoki klaviaturada 1–4 raqamini bosing.\nTo'g'ri javob — +10 ball, ketma-ket to'g'ri javoblar uchun qo'shimcha +2 ball.\nJavobdan keyin «Keyingi» tugmasi yoki Enter — keyingi savol.\nTo'g'ri javobdan keyin keyingi savol avtomatik ochiladi.\nOxirida natija, aniqlik foizi, eng uzun seriya, o'rtacha javob vaqti va xatolaringiz ro'yxati ko'rsatiladi. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const DATA = [
      ["O'zbekiston", 'Toshkent'], ["Qozog'iston", 'Astana'], ["Qirg'iziston", 'Bishkek'], ['Tojikiston', 'Dushanbe'], ['Turkmaniston', 'Ashxobod'],
      ["Afg'oniston", 'Kobul'], ['Rossiya', 'Moskva'], ['Xitoy', 'Pekin'], ['Yaponiya', 'Tokio'], ['Hindiston', 'Nyu-Dehli'],
      ['Pokiston', 'Islomobod'], ['Eron', 'Tehron'], ['Turkiya', 'Anqara'], ['Ozarbayjon', 'Boku'], ['Gruziya', 'Tbilisi'],
      ['Armaniston', 'Yerevan'], ['Ukraina', 'Kiyev'], ['Belarus', 'Minsk'], ['Germaniya', 'Berlin'], ['Fransiya', 'Parij'],
      ['Italiya', 'Rim'], ['Ispaniya', 'Madrid'], ['Portugaliya', 'Lissabon'], ['Buyuk Britaniya', 'London'], ['Irlandiya', 'Dublin'],
      ['Niderlandiya', 'Amsterdam'], ['Belgiya', 'Bryussel'], ['Shveytsariya', 'Bern'], ['Avstriya', 'Vena'], ['Polsha', 'Varshava'],
      ['Chexiya', 'Praga'], ['Vengriya', 'Budapesht'], ['Ruminiya', 'Buxarest'], ['Bolgariya', 'Sofiya'], ['Gretsiya', 'Afina'],
      ['Shvetsiya', 'Stokgolm'], ['Norvegiya', 'Oslo'], ['Finlandiya', 'Xelsinki'], ['Daniya', 'Kopengagen'], ['Misr', 'Qohira'],
      ['Saudiya Arabistoni', 'Ar-Riyod'], ['Birlashgan Arab Amirliklari', 'Abu-Dabi'], ['Qatar', 'Doha'], ['Iroq', "Bag'dod"], ['Suriya', 'Damashq'],
      ['Iordaniya', 'Ammon'], ['Malayziya', 'Kuala-Lumpur'], ['Tailand', 'Bangkok'], ['Vyetnam', 'Xanoy'], ['Filippin', 'Manila'],
      ['Janubiy Koreya', 'Seul'], ['Shimoliy Koreya', 'Pxenyan'], ['Mongoliya', 'Ulan-Bator'], ['AQSh', 'Vashington'], ['Kanada', 'Ottava'],
      ['Meksika', 'Mexiko'], ['Braziliya', 'Braziliya'], ['Argentina', 'Buenos-Ayres'], ['Chili', 'Santyago'], ['Peru', 'Lima'],
      ['Kolumbiya', 'Bogota'], ['Venesuela', 'Karakas'], ['Urugvay', 'Montevideo'], ['Ekvador', 'Kito'], ['Kuba', 'Gavana'],
      ['Avstraliya', 'Kanberra'], ['Yangi Zelandiya', 'Vellington'], ['Nigeriya', 'Abuja'], ['Keniya', 'Nayrobi'], ['Gana', 'Akkra'],
      ['Efiopiya', 'Addis-Abeba'], ['Marokash', 'Rabat'], ['Jazoir', 'Jazoir'], ['Liviya', 'Tripoli'], ['Sudan', 'Xartum'],
      ['Bangladesh', 'Dakka'], ['Nepal', 'Katmandu'], ['Laos', 'Vyentyan'], ['Kambodja', 'Pnompen'], ['Livan', 'Bayrut'],
      ['Latviya', 'Riga'], ['Litva', 'Vilnyus'], ['Estoniya', 'Tallin'], ['Moldova', 'Kishinyov'], ['Serbiya', 'Belgrad'],
      ['Xorvatiya', 'Zagreb'], ['Slovakiya', 'Bratislava'], ['Sloveniya', 'Lyublyana'], ['Albaniya', 'Tirana'], ['Islandiya', 'Reykyavik'],
      ['Ummon', 'Maskat'],
    ];
    const ROUNDS = 10;
    const CSS = `
.cp-q{min-height:168px}
.cp-globe{font-size:44px;line-height:1;color:#6ec6ff;filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))}
.cp-name{font-size:clamp(28px,7vw,44px);font-weight:850;letter-spacing:-.02em;line-height:1.1;color:var(--accent);text-wrap:balance}
.cp-sub{font-size:17px;color:var(--text);opacity:.85}
.cp-next{min-height:48px}`;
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

    let mode = 'mix', qs, qi, score, streak, bestStreak, answered, cur, results, miss, finished, qStart = 0, times = [];
    const modeSeg = U.seg([['mix', K.lab('lu:shuffle', ' Aralash')], ['cap', K.lab('gi:ionic-column', ' Poytaxt')], ['cty', K.lab('lu:map', ' Davlat')]], mode, v => { mode = v; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const dots = K.dots(ROUNDS);
    const card = K.card('cp-q');
    const optsBox = U.el('div', { style: 'width:100%;max-width:520px;display:flex;justify-content:center' });
    const nextB = U.el('button', { class: 'btn primary lg cp-next', onclick: e => { e.currentTarget.blur(); next(); } }, K.lab('lu:arrow-right', ' Keyingi'));
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, dots, card, optsBox, nextB);

    ctx.on(window, 'keydown', e => {
      if (/^[1-4]$/.test(e.key) && !answered && !finished) { const b = optsBox.querySelectorAll('.choice')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (finished) reset(); else if (answered) next(); }
    });

    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:circle-help', ' Savol'), value: `${Math.min(qi + 1, ROUNDS)}/${ROUNDS}` },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('capitals') ?? 0, cls: 'best' },
      ]);
      dots.set(results, finished ? -1 : qi);
    }
    function reset() {
      K.cancel();
      qs = U.shuffle(DATA.slice()).slice(0, ROUNDS);
      qi = -1; score = 0; streak = 0; bestStreak = 0; results = []; miss = []; times = []; finished = false; answered = true;
      next();
    }
    function next() {
      if (!answered || finished) return;
      K.cancel(); // drop a pending auto-advance so it cannot skip the next question
      if (qi >= ROUNDS - 1) return finish();
      qi++; answered = false;
      const [country, cap] = qs[qi];
      const reverse = country !== cap && (mode === 'cty' || (mode === 'mix' && Math.random() < 0.35));
      const field = reverse ? 0 : 1;
      const right = qs[qi][field];
      const wrong = [...new Set(U.shuffle(DATA.filter(d => d[field] !== right && d[0] !== country).map(d => d[field])))].slice(0, 3);
      const choices = U.shuffle([right, ...wrong]);
      cur = { right: choices.indexOf(right), choices, country, cap, reverse };
      card.className = 'qk-card cp-q'; card.innerHTML = '';
      card.append(
        U.el('div', { class: 'cp-globe' }, [U.icon(reverse ? 'gi:modern-city' : 'gi:globe')]),
        U.el('div', { class: 'qk-lbl', text: reverse ? 'Bu shahar' : 'Davlat' }),
        U.el('div', { class: 'cp-name pop', text: reverse ? cap : country }),
        U.el('div', { class: 'cp-sub', text: reverse ? 'qaysi davlatning poytaxti?' : 'davlatining poytaxti qaysi?' }));
      optsBox.innerHTML = '';
      optsBox.append(K.choices(choices, pick));
      nextB.style.visibility = 'hidden';
      drawScore();
      qStart = performance.now();
      ctx.status(`${qi + 1}-savol: javobni tanlang`);
    }
    function pick(i) {
      if (answered) return;
      answered = true;
      const ok = i === cur.right;
      K.reveal(optsBox.firstChild, cur.right, i);
      results[qi] = ok; times.push(performance.now() - qStart);
      if (ok) {
        streak++; bestStreak = Math.max(bestStreak, streak);
        const pts = 10 + (streak > 1 ? 2 : 0); score += pts;
        ctx.sound('coin'); K.flash(card, 'good'); K.float(card, '+' + pts);
        ctx.status(streak > 2 ? `To'g'ri! ${streak} ta ketma-ket` : "To'g'ri!");
      } else {
        streak = 0; ctx.sound('error'); K.flash(card, 'bad');
        miss.push([cur.reverse ? `${cur.cap} — qaysi davlat?` : `${cur.country} — poytaxti?`, cur.choices[i], cur.choices[cur.right]]);
        ctx.status(`Noto'g'ri. To'g'ri javob: ${cur.choices[cur.right]}`);
      }
      nextB.replaceChildren(...(qi === ROUNDS - 1 ? K.lab('lu:flag', ' Natija') : K.lab('lu:arrow-right', ' Keyingi')));
      nextB.style.visibility = '';
      drawScore();
      if (ok) K.later(next, 1100);
    }
    function finish() {
      finished = true; K.cancel();
      const right = results.filter(Boolean).length;
      const rec = K.record('capitals', score);
      optsBox.innerHTML = ''; nextB.style.visibility = 'hidden';
      const good = right >= 7;
      const avg = times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) : '0';
      K.summary(card, {
        icon: right === ROUNDS ? 'lu:trophy' : good ? 'lu:sparkles' : right >= 4 ? 'lu:thumbs-up' : 'lu:book-open',
        title: right === ROUNDS ? 'Mukammal! Hammasi to\'g\'ri!' : good ? 'Ajoyib natija!' : right >= 4 ? 'Yomon emas!' : 'Mashq qilish kerak',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`,
        stats: [['Ball', score, 'acc'], ['To\'g\'ri', `${right}/${ROUNDS}`, 'good'], ['Aniqlik', Math.round(right / ROUNDS * 100) + '%'], ['Eng uzun seriya', bestStreak], ['O\'rtacha vaqt', avg + ' s']],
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
