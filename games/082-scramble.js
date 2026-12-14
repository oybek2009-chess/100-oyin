GAMES.register({
  n: 82,
  id: 'scramble',
  name: 'Aralash harflar',
  cat: 'aql',
  icon: 'gi:spell-book',
  players: '1 kishi',
  desc: "Aralashib ketgan harflardan so'zni tiklang — vaqt cheklangan!",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="scramble-bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#4a2a14"/><stop offset="1" stop-color="#140c1c"/></radialGradient>
<linearGradient id="scramble-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6dd"/><stop offset="1" stop-color="#ffcf7e"/></linearGradient>
<filter id="scramble-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter>
<symbol id="scramble-tile" viewBox="0 0 48 52"><rect x="1" y="1" width="46" height="50" rx="9" fill="#c98a2a"/><rect x="1" y="1" width="46" height="45" rx="9" fill="url(#scramble-t)"/></symbol>
</defs>
<rect width="320" height="200" fill="url(#scramble-bg)"/>
<g fill="none" stroke="#ffb547" stroke-width="2" opacity=".35" stroke-dasharray="4 7"><path d="M40 150C80 60,240 40,286 120"/><path d="M60 40C140 110,200 150,300 60"/></g>
<g filter="url(#scramble-sh)" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="#3a2504" text-anchor="middle">
<g transform="translate(40 34) rotate(-14)"><use href="#scramble-tile" width="48" height="52"/><text x="24" y="33">K</text></g>
<g transform="translate(104 92) rotate(9)"><use href="#scramble-tile" width="48" height="52"/><text x="24" y="33">I</text></g>
<g transform="translate(168 26) rotate(-6)"><use href="#scramble-tile" width="48" height="52"/><text x="24" y="33">T</text></g>
<g transform="translate(232 84) rotate(16)"><use href="#scramble-tile" width="48" height="52"/><text x="24" y="33">O</text></g>
<g transform="translate(150 118) rotate(-20)"><use href="#scramble-tile" width="48" height="52"/><text x="24" y="33">B</text></g>
</g>
<g transform="translate(70 168)" opacity=".9">
<rect x="0" y="-14" width="180" height="26" rx="13" fill="#0b0e1a" opacity=".55"/>
<g fill="#ffb547"><circle cx="26" cy="-1" r="4"/><circle cx="58" cy="-1" r="4"/><circle cx="90" cy="-1" r="4"/><circle cx="122" cy="-1" r="4" opacity=".4"/><circle cx="154" cy="-1" r="4" opacity=".4"/></g>
</g>
<path d="M278 30a18 18 0 1 1-6-13" stroke="#5ad1a6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M274 8l-2 11 11-1" fill="#5ad1a6"/>
</svg>`,
  rules: "Harflar aralashtirilgan — ulardan to'g'ri so'zni tuzing.\nHarf plitkalarini bosing yoki klaviaturada yozing — ular javob qatoriga tushadi. Javobdagi harfni bossangiz, u (va undan keyingilar) qaytadi. Backspace — oxirgi harfni o'chiradi.\nVaqt: 90 soniya. Har bir topilgan so'z — harflar soni × 10 ball.\n«Yordam» keyingi to'g'ri harfni qo'yadi (har yordam −5 ball), «O'tkazish» so'zni almashtiradi (−3 soniya).\nSo'zlarda o' va g' harflari yo'q.\nOxirida topilgan va o'tkazilgan so'zlar, bitta so'zga o'rtacha vaqt va ishlatilgan yordamlar ko'rsatiladi. Rekord — eng ko'p ball.\nEnter — boshlash / qayta o'ynash.",
  start(root, ctx) {
    const WORDS = ('olma anor uzum behi limon banan tarvuz qovun anjir gilos olcha xurmo ' +
      'mushuk kuchuk sigir tulki quyon ayiq zebra jirafa maymun kiyik eshak tovuq burgut kaptar baliq ilon ' +
      'kitob qalam daftar maktab deraza eshik gilam piyola qoshiq pichoq stol soat chiroq sandiq yostiq ' +
      'daryo dengiz osmon quyosh bulut shamol yulduz buloq kamalak vodiy orol ' +
      'mashina avtobus poyezd samolyot kema tramvay metro taksi qayiq arava ' +
      'shifokor oshpaz dehqon rassom muallim haydovchi ' +
      'non sabzi piyoz kartoshka karam bodring pomidor guruch shakar asal sut choy palov somsa ' +
      'bahor yoz kuz qish hafta kecha kunduz bayram mehmon bozor shahar qishloq maydon ' +
      'telefon kompyuter rasm qamchi gul lola chinor archa daraxt').split(' ').filter(w => w.length >= 3 && w.length <= 9);
    const SET = new Set(WORDS);
    const TIME = 90;
    const CSS = `
.sc-card{gap:16px;padding:22px 14px}
.sc-row{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:58px}
.sc-t{width:clamp(32px,9.4vw,50px);height:clamp(42px,12vw,56px);display:grid;place-items:center;border-radius:12px;font-size:clamp(20px,6.2vw,28px);font-weight:850;text-transform:uppercase;cursor:pointer;user-select:none;transition:transform .1s,opacity .15s;touch-action:manipulation}
.sc-t.tile{background:linear-gradient(180deg,#fff3d6,#ffd58c);color:#3a2504;border:1px solid #e9b25a;border-bottom:4px solid #c98a2a;box-shadow:0 4px 10px rgba(0,0,0,.35)}
.sc-t.tile:hover{transform:translateY(-2px)}
.sc-t.tile:active{transform:translateY(2px);border-bottom-width:2px}
.sc-t.used{visibility:hidden}
.sc-t.slot{background:var(--bg2);border:2px dashed var(--line2);cursor:default}
.sc-t.ans{background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);border:1px solid var(--line2);border-bottom:3px solid var(--accent);animation:qkP .2s var(--ease)}
.sc-t.hint{border-bottom-color:var(--info);color:#cfe0ff;cursor:default}
.sc-t.ok{background:linear-gradient(180deg,#3fb98d,#2a8f6b);color:#fff;border-color:#5ad1a6}
.sc-msg{min-height:22px;font-size:15px;font-weight:700}
.sc-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}`;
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

    let word, tiles, answer, score, left, running = false, used, hintsUsed, found, skipped, tickAt, busy;
    let endAt = 0, solvedCur = false, wordT0 = 0, times = [], hintsTotal = 0, wrongTries = 0;
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const ansEl = U.el('div', { class: 'sc-row' });
    const tileEl = U.el('div', { class: 'sc-row' });
    const msg = U.el('div', { class: 'sc-msg' });
    const card = K.card('sc-card');
    const hintB = U.el('button', { class: 'btn', onclick: e => { e.currentTarget.blur(); hint(); } }, K.lab('lu:lightbulb', ' Yordam'));
    const clrB = U.el('button', { class: 'btn', onclick: e => { e.currentTarget.blur(); clear(); } }, K.lab('lu:eraser', ' Tozalash'));
    const skipB = U.el('button', { class: 'btn', onclick: e => { e.currentTarget.blur(); skip(); } }, K.lab('lu:skip-forward', " O'tkazish"));
    const acts = U.el('div', { class: 'sc-acts' }, [hintB, clrB, skipB]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px' }, K.lab('lu:timer', ' 90 soniya')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, bar, card, acts);

    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: 'So\'zlar', value: found.length },
        { label: K.sl('lu:timer', ' Vaqt'), value: Math.ceil(left), cls: running && left <= 15 ? 'p4' : '', active: running && left <= 15 },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('scramble') ?? 0, cls: 'best' },
      ]);
      bar.set(left / TIME);
    }
    function intro() {
      K.cancel(); running = false; score = 0; left = TIME; found = []; skipped = [];
      acts.style.display = 'none'; drawScore();
      K.intro(card, { icon: 'lu:case-sensitive', text: '90 soniyada aralash harflardan iloji boricha ko\'p so\'z tuzing. Uzun so\'zlar ko\'proq ball beradi!', onStart: begin });
      ctx.status('Tayyormisiz? «Boshlash» ni bosing');
    }
    function begin() {
      K.cancel(); running = false; score = 0; left = TIME; used = new Set(); found = []; skipped = []; tickAt = 6; times = []; hintsTotal = 0; wrongTries = 0;
      acts.style.display = 'none'; drawScore(); ctx.status('Diqqat…');
      K.countdown(card, () => {
        running = true; endAt = performance.now() + TIME * 1000; acts.style.display = '';
        card.className = 'qk-card sc-card'; card.innerHTML = '';
        card.append(U.el('div', { class: 'qk-lbl', text: 'Javob' }), ansEl, msg, U.el('div', { class: 'qk-lbl', text: 'Harflar' }), tileEl);
        nextWord(); ctx.status("So'zni tuzing!");
      });
    }
    function nextWord() {
      const pool = WORDS.filter(w => !used.has(w));
      word = U.pick(pool.length ? pool : WORDS); used.add(word);
      let letters, guard = 0;
      do { letters = U.shuffle([...word]); guard++; } while (letters.join('') === word && guard < 50);
      tiles = letters.map((ch, i) => ({ ch, i, used: false }));
      answer = []; hintsUsed = 0; busy = false; solvedCur = false; wordT0 = performance.now();
      render();
    }
    function render() {
      ansEl.innerHTML = '';
      for (let k = 0; k < word.length; k++) {
        const a = answer[k];
        if (a) ansEl.append(U.el('div', { class: 'sc-t ans' + (a.hint ? ' hint' : ''), onclick: () => removeAt(k) }, a.t.ch));
        else ansEl.append(U.el('div', { class: 'sc-t slot' }));
      }
      tileEl.innerHTML = '';
      for (const t of tiles) tileEl.append(U.el('div', { class: 'sc-t tile' + (t.used ? ' used' : ''), onclick: () => add(t) }, t.ch));
      drawScore();
    }
    function add(t) {
      if (!running || busy || t.used || answer.length >= word.length) return;
      t.used = true; answer.push({ t }); ctx.sound('click'); check();
    }
    function removeAt(k) {
      if (!running || busy || answer[k].hint) return;
      const removed = answer.splice(k);
      removed.forEach(a => { if (!a.hint) a.t.used = false; else answer.push(a); });
      render();
    }
    function back() {
      if (!running || busy) return;
      const a = answer[answer.length - 1];
      if (!a || a.hint) return;
      answer.pop(); a.t.used = false; render();
    }
    function clear() {
      if (!running || busy) return;
      answer.filter(x => !x.hint).forEach(x => { x.t.used = false; }); answer = answer.filter(x => x.hint); render();
    }
    function check() {
      if (answer.length === word.length) {
        const s = answer.map(a => a.t.ch).join('');
        if (s === word || SET.has(s)) {
          const pts = Math.max(0, word.length * 10 - hintsUsed * 5);
          score += pts; found.push(s); busy = true; solvedCur = true; times.push(performance.now() - wordT0);
          render();
          ansEl.querySelectorAll('.sc-t').forEach(x => x.classList.add('ok'));
          msg.style.color = 'var(--good)'; msg.textContent = `${s.toUpperCase()}`;
          ctx.sound('coin'); K.flash(card, 'good'); K.float(card, '+' + pts);
          K.later(() => { msg.textContent = ''; card.classList.remove('good'); nextWord(); }, 650);
          return;
        }
        msg.style.color = 'var(--bad)'; msg.textContent = "Bu so'z emas — qayta urinib ko'ring"; wrongTries++;
        ctx.sound('error'); K.flash(ansEl, 'bad');
      } else msg.textContent = '';
      render();
    }
    function hint() {
      if (!running || busy) return;
      answer.filter(a => !a.hint).forEach(a => { a.t.used = false; });
      answer = answer.filter(a => a.hint);
      const k = answer.length;
      if (k >= word.length) return render();
      const t = tiles.find(t => !t.used && t.ch === word[k]);
      if (!t) return render();
      t.used = true; answer.push({ t, hint: true }); hintsUsed++; hintsTotal++; ctx.sound('pop');
      msg.style.color = 'var(--info)'; msg.textContent = `${k + 1}-harf: ${word[k].toUpperCase()} (−5 ball)`;
      check();
    }
    function skip() {
      if (!running || busy) return;
      skipped.push([tiles.map(t => t.ch).join('').toUpperCase(), null, word.toUpperCase()]);
      msg.style.color = 'var(--muted)'; msg.textContent = `O'tkazildi: ${word.toUpperCase()} (−3 s)`;
      endAt -= 3000; left = Math.max(0, (endAt - performance.now()) / 1000); ctx.sound('flip'); nextWord(); drawScore();
    }
    ctx.on(window, 'keydown', e => {
      if (!running) { if (e.key === 'Enter' && !card.querySelector('.qk-cd')) { e.preventDefault(); begin(); } return; }
      if (e.key === 'Backspace') { e.preventDefault(); back(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = (e.key || '').toLowerCase();
      if (k.length === 1) { const t = tiles.find(t => !t.used && t.ch === k); if (t) add(t); }
    });
    ctx.every(() => {
      if (!running) return;
      left = Math.max(0, (endAt - performance.now()) / 1000);
      if (left <= tickAt && left > 0) { ctx.sound('tick'); tickAt = Math.ceil(left) - 1; }
      if (left <= 0) return finish();
      drawScore();
    }, 100);
    function finish() {
      running = false; K.cancel(); acts.style.display = 'none';
      if (!solvedCur) skipped.push([tiles.map(t => t.ch).join('').toUpperCase(), null, word.toUpperCase()]);
      const rec = K.record('scramble', score);
      K.summary(card, {
        icon: rec.isNew ? 'lu:trophy' : score >= 150 ? 'lu:sparkles' : score >= 60 ? 'lu:thumbs-up' : 'lu:alarm-clock',
        title: 'Vaqt tugadi!',
        text: (rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`) + (found.length ? ` · Topilganlar: ${found.join(', ')}` : '') + (wrongTries ? ` · Noto'g'ri urinishlar: ${wrongTries}` : ''),
        stats: [['Ball', score, 'acc'], ['So\'zlar', found.length, 'good'], ['O\'tkazilgan', skipped.length], ['O\'rtacha', times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) + ' s' : '—'], ['Yordamlar', hintsTotal]],
        miss: skipped.slice(-8), missTitle: 'Topilmagan so\'zlar', again: begin,
      });
      drawScore();
      if (rec.isNew) ctx.win(`Yangi rekord! ${found.length} ta so'z — ${score} ball`);
      else ctx.done(`Vaqt tugadi! ${found.length} ta so'z — ${score} ball (rekord: ${rec.best})`, 'lu:alarm-clock');
    }
    intro();
  },
});
