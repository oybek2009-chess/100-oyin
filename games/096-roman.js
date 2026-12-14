GAMES.register({
  n: 96,
  id: 'roman',
  name: 'Rim raqamlari',
  cat: 'aql',
  icon: 'gi:ionic-column',
  players: '1 kishi',
  desc: "Rim raqamlarini arab raqamlariga va aksincha aylantiring.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="roman-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a52"/><stop offset="1" stop-color="#120e22"/></linearGradient>
<linearGradient id="roman-marble" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc6b4"/><stop offset=".35" stop-color="#fff8ea"/><stop offset=".7" stop-color="#e9dfcb"/><stop offset="1" stop-color="#a89d88"/></linearGradient>
<linearGradient id="roman-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#ffb547"/><stop offset="1" stop-color="#b8741a"/></linearGradient>
</defs>
<rect width="320" height="200" fill="url(#roman-bg)"/>
<circle cx="160" cy="70" r="90" fill="#ffd58c" opacity=".08"/>
<path d="M40 54L160 14L280 54Z" fill="url(#roman-marble)"/>
<rect x="34" y="54" width="252" height="12" fill="#e9dfcb"/>
${[56,106,206,256].map(x=>`<g transform="translate(${x} 66)"><rect x="-14" y="0" width="28" height="8" fill="#d8ceb8"/><rect x="-11" y="8" width="22" height="104" fill="url(#roman-marble)"/>${[-6,0,6].map(d=>`<path d="M${d} 10V110" stroke="#a89d88" stroke-width="1.4" opacity=".6"/>`).join('')}<rect x="-14" y="112" width="28" height="8" fill="#d8ceb8"/></g>`).join('')}
<rect x="24" y="186" width="272" height="14" fill="#cfc6b4"/>
<text x="160" y="136" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="54" letter-spacing="4" fill="url(#roman-gold)" stroke="#7a5320" stroke-width="1">XIV</text>
<text x="160" y="172" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#ffe2b0" opacity=".7">= 14</text>
</svg>`,
  rules: "Rim raqamlari: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.\nBelgilar kattadan kichikka yoziladi va qo'shiladi: XVI = 10 + 5 + 1 = 16.\nKichik belgi kattasidan oldin kelsa, ayiriladi: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.\nBir o'yin — 10 ta savol, sonlar asta-sekin kattalashadi (3999 gacha).\nSavol turlari: Rim raqamini o'qish, sonni Rim raqamida tanlash yoki javobni o'zingiz yozish. Yuqoridagi tugmalar bilan turini tanlash mumkin.\nVariantlarni bosing yoki 1–4 raqamini bosing. Yozish savolida — ekrandagi raqamlar yoki klaviatura, Enter — tekshirish.\nTo'g'ri javob — +10 ball, yozib javob berilgan savol — +15 ball. To'g'ri javobdan keyin keyingi savol avtomatik ochiladi; xatodan keyin — «Keyingi» yoki Enter.\nOxirida aniqlik, eng uzun seriya, o'rtacha javob vaqti va xatolar ro'yxati ko'rsatiladi. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const MAP = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    const toR = n => { let s = ''; for (const [v, r] of MAP) while (n >= v) { s += r; n -= v; } return s; };
    const ROUNDS = 10;
    const CSS = `
.rm-q{min-height:178px;background:radial-gradient(120% 90% at 50% 0%,rgba(255,213,140,.08),transparent 60%),linear-gradient(180deg,#232846,#191d36)}
.rm-col{position:absolute;top:14px;bottom:14px;width:14px;border-radius:4px;background:repeating-linear-gradient(90deg,rgba(255,226,176,.10) 0 3px,rgba(255,226,176,.03) 3px 5px);border:1px solid rgba(255,226,176,.10)}
.rm-big{font:800 clamp(40px,10vw,60px)/1.05 Georgia,"Times New Roman",serif;letter-spacing:.06em;color:#ffd58c;text-shadow:0 2px 0 #7a5320,0 6px 18px rgba(255,181,71,.25);word-break:break-all}
.rm-big.num{font-family:var(--font);letter-spacing:-.02em}
.rm-ch .choice .qk-t{font-size:19px}
.rm-ch.roman .choice .qk-t{font-family:Georgia,"Times New Roman",serif;letter-spacing:.06em;color:#ffe2b0;word-break:break-all}
.rm-ch.roman .choice.good .qk-t,.rm-ch.roman .choice.bad .qk-t{color:#fff}
.rm-legend{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:520px}
.rm-legend span{display:flex;flex-direction:column;align-items:center;min-width:42px;padding:4px 5px;border-radius:10px;background:var(--bg2);border:1px solid var(--line);font-size:11px;color:var(--muted)}
.rm-legend b{font:700 17px Georgia,serif;color:#ffd58c}
.rm-area{width:100%;max-width:520px;display:flex;flex-direction:column;align-items:center;gap:10px}`;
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

    let mode = 'mix', qi, score, streak, bestStreak = 0, answered, cur, typed, results, miss, finished, qStart = 0, times = [];
    const modeSeg = U.seg([['mix', K.lab('lu:shuffle', ' Aralash')], ['r2a', 'XII → 12'], ['a2r', '12 → XII']], mode, v => { mode = v; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const dots = K.dots(ROUNDS);
    const card = K.card('rm-q');
    const area = U.el('div', { class: 'rm-area' });
    const nextB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); next(); } }, K.lab('lu:arrow-right', ' Keyingi'));
    const legend = U.el('div', { class: 'rm-legend' }, MAP.filter(m => m[1].length === 1).reverse().map(([v, r]) => U.el('span', {}, [U.el('b', { text: r }), String(v)])));
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, dots, card, area, nextB, legend);

    ctx.on(window, 'keydown', e => {
      if (finished) { if (e.key === 'Enter') { e.preventDefault(); reset(); } return; }
      if (!cur) return;
      if (cur.type === 'in' && !answered) {
        if (/^[0-9]$/.test(e.key)) inKey(e.key);
        else if (e.key === 'Backspace') { e.preventDefault(); inKey('⌫'); }
        else if (e.key === 'Enter') { e.preventDefault(); inKey('OK'); }
      } else if (!answered && /^[1-4]$/.test(e.key)) { const b = area.querySelectorAll('.choice')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
    });
    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:circle-help', ' Savol'), value: `${Math.min(qi + 1, ROUNDS)}/${ROUNDS}` },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('roman') ?? 0, cls: 'best' },
      ]);
      dots.set(results, finished ? -1 : qi);
    }
    const range = i => i < 3 ? 50 : i < 6 ? 400 : i < 8 ? 1500 : 3999;
    function distract(n) {
      const d = [1, 4, 5, 9, 10, 40, 50, 90, 100, 400, 500, 900, 1000];
      const set = new Set();
      for (const x of d) for (const s of [1, -1]) { const v = n + s * x; if (v >= 1 && v <= 3999 && v !== n) set.add(v); }
      return U.shuffle(U.shuffle([...set]).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)).slice(0, 6)).slice(0, 3);
    }
    function reset() { K.cancel(); qi = -1; score = 0; streak = 0; bestStreak = 0; times = []; results = []; miss = []; finished = false; answered = true; cur = null; next(); }
    function next() {
      if (!answered || finished) return;
      K.cancel(); // drop a pending auto-advance so it cannot skip the next question
      if (qi >= ROUNDS - 1) return finish();
      qi++; answered = false; typed = '';
      const n = U.randInt(Math.max(1, Math.floor(range(qi) / 8)), range(qi));
      const type = mode === 'mix' ? U.pick(['r2a', 'a2r', 'in']) : mode === 'r2a' ? U.pick(['r2a', 'in']) : 'a2r';
      cur = { n, type, r: toR(n) };
      card.className = 'qk-card rm-q'; card.innerHTML = '';
      card.append(U.el('div', { class: 'rm-col', style: 'left:14px' }), U.el('div', { class: 'rm-col', style: 'right:14px' }));
      area.innerHTML = '';
      if (type === 'a2r') {
        card.append(U.el('div', { class: 'qk-lbl', text: 'Rim raqamida qanday yoziladi?' }), U.el('div', { class: 'rm-big num pop', text: String(n) }));
        const opts = U.shuffle([n, ...distract(n)]);
        cur.choices = opts.map(toR); cur.right = opts.indexOf(n);
        area.append(K.choices(cur.choices, pick, 'rm-ch roman'));
      } else {
        card.append(U.el('div', { class: 'qk-lbl', text: type === 'in' ? 'Bu qaysi son? Yozing' : 'Bu qaysi son?' }), U.el('div', { class: 'rm-big pop', text: cur.r }));
        if (type === 'r2a') {
          const opts = U.shuffle([n, ...distract(n)]);
          cur.choices = opts.map(String); cur.right = opts.indexOf(n);
          area.append(K.choices(cur.choices, pick, 'rm-ch'));
        } else {
          cur.disp = U.el('div', { class: 'qk-disp on' });
          area.append(cur.disp, K.pad(inKey));
        }
      }
      nextB.style.display = 'none';
      drawScore();
      qStart = performance.now();
      ctx.status(type === 'in' ? 'Javobni yozing va OK bosing' : 'Javobni tanlang');
    }
    function pick(i) {
      if (answered) return;
      answered = true;
      K.reveal(area.firstChild, cur.right, i);
      judge(i === cur.right, cur.choices[i]);
    }
    function inKey(k) {
      if (answered || !cur || cur.type !== 'in') return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        if (!typed) { K.flash(cur.disp, 'bad'); cur.disp.classList.add('on'); return; }
        answered = true;
        const ok = +typed === cur.n;
        cur.disp.classList.remove('on'); K.flash(cur.disp, ok ? 'good' : 'bad');
        if (!ok) cur.disp.innerHTML = `<s style="color:#ff9a9a">${typed}</s>&nbsp;<span style="color:var(--good)">${cur.n}</span>`;
        area.querySelectorAll('.key').forEach(b => { b.disabled = true; });
        judge(ok, typed);
        return;
      } else if (typed.length < 4) typed = (typed + k).replace(/^0+/, '');
      cur.disp.textContent = typed;
    }
    function judge(ok, yours) {
      results[qi] = ok; times.push(performance.now() - qStart);
      if (ok) {
        streak++; bestStreak = Math.max(bestStreak, streak);
        const pts = cur.type === 'in' ? 15 : 10; score += pts;
        ctx.sound('coin'); K.flash(card, 'good'); K.float(card, '+' + pts);
        ctx.status(`To'g'ri! ${cur.r} = ${cur.n}`);
      } else {
        streak = 0; ctx.sound('error'); K.flash(card, 'bad');
        miss.push(cur.type === 'a2r' ? [`${cur.n} = ?`, yours, cur.r] : [`${cur.r} = ?`, yours, String(cur.n)]);
        ctx.status(`Noto'g'ri. ${cur.r} = ${cur.n}`);
      }
      nextB.replaceChildren(...(qi === ROUNDS - 1 ? K.lab('lu:flag', ' Natija') : K.lab('lu:arrow-right', ' Keyingi')));
      nextB.style.display = '';
      drawScore();
      if (ok) K.later(next, 1100);
    }
    function finish() {
      finished = true; K.cancel(); cur = null;
      const right = results.filter(Boolean).length;
      const rec = K.record('roman', score);
      area.innerHTML = ''; nextB.style.display = 'none';
      const good = right >= 7;
      const avg = times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) : '0';
      K.summary(card, {
        icon: right === ROUNDS ? 'lu:trophy' : good ? 'gi:ionic-column' : right >= 4 ? 'lu:thumbs-up' : 'gi:scroll-unfurled',
        title: right === ROUNDS ? 'Imperator darajasi!' : good ? 'Ajoyib natija!' : right >= 4 ? 'Yomon emas!' : 'Mashq qilish kerak',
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
