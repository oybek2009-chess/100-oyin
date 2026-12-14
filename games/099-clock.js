GAMES.register({
  n: 99,
  id: 'clock',
  name: "Soatni o'qi",
  cat: 'aql',
  icon: 'gi:alarm-clock',
  players: '1 kishi',
  desc: "Mexanik soat qancha vaqtni ko'rsatyapti? To'g'ri javobni tanlang.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="clock-bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#3a2a1a"/><stop offset="1" stop-color="#0d0c18"/></radialGradient>
<linearGradient id="clock-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0a3"/><stop offset=".45" stop-color="#d8962f"/><stop offset="1" stop-color="#6a3f0e"/></linearGradient>
<radialGradient id="clock-dial" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".8" stop-color="#efe6d0"/><stop offset="1" stop-color="#cfc2a2"/></radialGradient>
<linearGradient id="clock-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="clock-sh"><feDropShadow dx="6" dy="10" stdDeviation="8" flood-opacity=".55"/></filter>
</defs>
<rect width="320" height="200" fill="url(#clock-bg)"/>
<g transform="translate(160 102) rotate(-8) scale(1 .86)" filter="url(#clock-sh)">
<circle r="92" fill="url(#clock-rim)"/>
<circle r="84" fill="#5b3a10"/>
<circle r="81" fill="url(#clock-dial)"/>
${Array.from({length:60},(_,i)=>{const a=i*6,b=i%5===0;return `<path d="M0 -${b?66:71}V-76" transform="rotate(${a})" stroke="${b?'#1d2036':'#7a7e94'}" stroke-width="${b?3:1.2}" stroke-linecap="round"/>`}).join('')}
${Array.from({length:12},(_,i)=>{const a=(i+1)*Math.PI/6;return `<text x="${(Math.sin(a)*54).toFixed(1)}" y="${(-Math.cos(a)*54+6).toFixed(1)}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="${(i+1)%3?600:900}" font-size="${(i+1)%3?13:17}" fill="#22253a">${i+1}</text>`}).join('')}
<path d="M0 12L-5 0L0-44L5 0Z" fill="#1b1e33" transform="rotate(305)"/>
<path d="M0 16L-3 0L0-66L3 0Z" fill="#2c3a8f" transform="rotate(60)"/>
<path d="M0 20V-70" stroke="#e0485c" stroke-width="1.6" transform="rotate(200)"/>
<circle r="6" fill="#e0485c"/><circle r="2.4" fill="#ffe2b0"/>
<path d="M-62-30A70 70 0 0 1 30-64A84 84 0 0 0-62-30Z" fill="url(#clock-glass)"/>
</g>
</svg>`,
  rules: "Ekranda strelkali soat ko'rsatiladi. Qisqa yo'g'on strelka — soat, uzun ingichka strelka — daqiqa.\nDaqiqa strelkasi har bir katta belgida 5 daqiqani bildiradi: 3 raqami — 15 daqiqa, 6 — 30 daqiqa, 9 — 45 daqiqa.\n4 ta variantdan soat ko'rsatayotgan vaqtni bosing yoki klaviaturada 1–4 raqamini bosing.\nBir o'yin — 10 ta savol. «Bosqichli» rejimda avval chorak soatlar, keyin 5 daqiqalik, oxirida istalgan daqiqa beriladi.\nVaqt 12 soatlik formatda yoziladi (masalan, 3:25).\nTo'g'ri javob — +10 ball, ketma-ket to'g'ri javoblar uchun +2 qo'shimcha. Enter — keyingi savol.\nOxirida aniqlik, eng uzun seriya, o'rtacha javob vaqti va xato javoblar kichik soat rasmi bilan ko'rsatiladi. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const ROUNDS = 10;
    const CSS = `
.ck-face{width:min(76vw,290px);aspect-ratio:1;display:block;filter:drop-shadow(0 14px 30px rgba(0,0,0,.55))}
.ck-face .hand{transform-origin:100px 100px;transition:transform .8s cubic-bezier(.3,1.35,.5,1)}
.ck-q{padding:18px 14px}
.ck-ch .choice .qk-t{font-size:24px;font-variant-numeric:tabular-nums;letter-spacing:.02em}`;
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

    let mode = 'prog', qi, score, streak, bestStreak = 0, answered, cur, results, miss, finished, qStart = 0, times = [];
    const modeSeg = U.seg([['prog', K.lab('lu:trending-up', ' Bosqichli')], ['5', '5 daqiqa'], ['1', '1 daqiqa']], mode, v => { mode = v; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const dots = K.dots(ROUNDS);
    const card = K.card('ck-q');
    const optsBox = U.el('div', { style: 'width:100%;max-width:520px;display:flex;justify-content:center' });
    const nextB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); next(); } }, K.lab('lu:arrow-right', ' Keyingi'));
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]), sb, dots, card, optsBox, nextB);

    // --- detailed SVG clock face
    const P = (a, r) => [100 + Math.sin(a) * r, 100 - Math.cos(a) * r].map(v => v.toFixed(2));
    let ticks = '', nums = '';
    for (let i = 0; i < 60; i++) {
      const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
      const [x1, y1] = P(a, big ? 74 : 79), [x2, y2] = P(a, 84);
      ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${big ? '#1d2036' : '#6b6f85'}" stroke-width="${big ? 2.6 : 1}" stroke-linecap="round"/>`;
    }
    for (let i = 1; i <= 12; i++) { const [x, y] = P(i / 12 * Math.PI * 2, 62); nums += `<text x="${x}" y="${y}" dy=".36em" text-anchor="middle" font-size="${i % 3 ? 13 : 16}" font-weight="${i % 3 ? 600 : 800}" fill="${i % 3 ? '#3a3e55' : '#14172a'}">${i}</text>`; }
    const face = U.el('div', { html: `<svg class="ck-face" viewBox="0 0 200 200" role="img" aria-label="Soat">
      <defs>
        <radialGradient id="ckDial" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".75" stop-color="#f1ead8"/><stop offset="1" stop-color="#d9cfb6"/></radialGradient>
        <linearGradient id="ckRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0a3"/><stop offset=".45" stop-color="#d8962f"/><stop offset="1" stop-color="#7a4b12"/></linearGradient>
        <linearGradient id="ckGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="url(#ckRim)"/>
      <circle cx="100" cy="100" r="91" fill="#5b3a10"/>
      <circle cx="100" cy="100" r="89" fill="url(#ckDial)"/>
      <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="3"/>
      ${ticks}${nums}
      <g class="hand" data-h><path d="M100 114 L95.5 100 L100 52 L104.5 100 Z" fill="#1b1e33" stroke="#1b1e33" stroke-width="2" stroke-linejoin="round"/></g>
      <g class="hand" data-m><path d="M100 118 L97.4 100 L100 22 L102.6 100 Z" fill="#2c3a8f" stroke="#2c3a8f" stroke-width="1.2" stroke-linejoin="round"/></g>
      <g class="hand" data-s style="opacity:.9"><line x1="100" y1="124" x2="100" y2="20" stroke="#e0485c" stroke-width="1.2"/><circle cx="100" cy="116" r="3.2" fill="#e0485c"/></g>
      <circle cx="100" cy="100" r="6" fill="#e0485c"/><circle cx="100" cy="100" r="2.4" fill="#ffe2b0"/>
      <path d="M28 70 A76 76 0 0 1 150 34 A90 90 0 0 0 28 70Z" fill="url(#ckGlass)" opacity=".5"/>
    </svg>` }).firstChild;
    const hH = face.querySelector('[data-h]'), hM = face.querySelector('[data-m]'), hS = face.querySelector('[data-s]');
    let sec = 0;
    ctx.every(() => { sec = (sec + 1) % 60; hS.style.transition = sec ? 'transform .25s cubic-bezier(.4,2.2,.6,1)' : 'none'; hS.style.transform = `rotate(${sec * 6}deg)`; }, 1000);
    let lastH = 0, lastM = 0;
    function setClock(h, m) {
      // always rotate forwards, so the hands sweep naturally
      let ha = ((h % 12) + m / 60) * 30, ma = m * 6;
      while (ha < lastH) ha += 360; while (ma < lastM) ma += 360;
      lastH = ha; lastM = ma;
      hH.style.transform = `rotate(${ha}deg)`; hM.style.transform = `rotate(${ma}deg)`;
    }

    ctx.on(window, 'keydown', e => {
      if (/^[1-4]$/.test(e.key) && !answered && !finished) { const b = optsBox.querySelectorAll('.choice')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (finished) reset(); else if (answered) next(); }
    });
    const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
    // small clock for the mistakes list
    const mini = (h, m) => {
      const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30, p = (a, r) => `x2="${(20 + Math.sin(a) * r).toFixed(1)}" y2="${(20 - Math.cos(a) * r).toFixed(1)}"`;
      return U.el('span', { style: 'display:inline-flex;flex:none', html: `<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f1ead8" stroke="#d8962f" stroke-width="2.5"/>${[0, 3, 6, 9].map(k => `<circle cx="${20 + Math.sin(k * Math.PI / 6) * 14}" cy="${20 - Math.cos(k * Math.PI / 6) * 14}" r="1.3" fill="#3a3e55"/>`).join('')}<line x1="20" y1="20" ${p(ha, 9)} stroke="#1b1e33" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="20" ${p(ma, 14)} stroke="#2c3a8f" stroke-width="1.8" stroke-linecap="round"/><circle cx="20" cy="20" r="2" fill="#e0485c"/></svg>` });
    };
    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:circle-help', ' Savol'), value: `${Math.min(qi + 1, ROUNDS)}/${ROUNDS}` },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('clock') ?? 0, cls: 'best' },
      ]);
      dots.set(results, finished ? -1 : qi);
    }
    function reset() { K.cancel(); qi = -1; score = 0; streak = 0; bestStreak = 0; times = []; results = []; miss = []; finished = false; answered = true; next(); }
    function next() {
      if (!answered || finished) return;
      K.cancel(); // drop a pending auto-advance so it cannot skip the next question
      if (qi >= ROUNDS - 1) return finish();
      qi++; answered = false;
      const step = mode === 'prog' ? (qi < 3 ? 15 : qi < 7 ? 5 : 1) : +mode;
      const h = U.randInt(1, 12), m = U.rand(60 / step) * step;
      const right = fmt(h, m);
      const wrap = x => ((x - 1) % 12 + 12) % 12 + 1;
      const cand = new Set();
      // typical confusions: swapped hands, off by an hour, ±5 minutes, half an hour, mirrored
      cand.add(fmt(Math.min(12, Math.max(1, Math.round(m / 5) || 12)), (h % 12) * 5));
      cand.add(fmt(wrap(h + 1), m)); cand.add(fmt(wrap(h - 1), m));
      cand.add(fmt(h, (m + 30) % 60)); cand.add(fmt(h, (60 - m) % 60));
      cand.add(fmt(h, (m + 5) % 60)); cand.add(fmt(h, (m + 55) % 60));
      cand.add(fmt(wrap(12 - h), m));
      cand.delete(right);
      const choices = U.shuffle([right, ...U.shuffle([...cand]).slice(0, 3)]);
      cur = { right: choices.indexOf(right), choices, txt: right, h, m };
      card.className = 'qk-card ck-q'; card.innerHTML = '';
      card.append(U.el('div', { class: 'qk-lbl', text: 'Soat nechchi bo\'ldi?' }), face);
      setClock(h, m);
      optsBox.innerHTML = '';
      optsBox.append(K.choices(choices, pick, 'ck-ch'));
      nextB.style.visibility = 'hidden';
      drawScore();
      qStart = performance.now();
      ctx.status(`${qi + 1}-savol: soat nechchi?`);
    }
    function pick(i) {
      if (answered) return;
      answered = true;
      const ok = i === cur.right;
      K.reveal(optsBox.firstChild, cur.right, i);
      results[qi] = ok; times.push(performance.now() - qStart);
      if (ok) {
        streak++; bestStreak = Math.max(bestStreak, streak); const pts = 10 + (streak > 1 ? 2 : 0); score += pts;
        ctx.sound('coin'); K.flash(card, 'good'); K.float(card, '+' + pts);
        ctx.status(`To'g'ri! ${cur.txt}`);
      } else {
        streak = 0; ctx.sound('error'); K.flash(card, 'bad');
        miss.push([U.el('span', { style: 'display:inline-flex;align-items:center;gap:8px' }, [mini(cur.h, cur.m), `${qi + 1}-savol`]), cur.choices[i], cur.txt]);
        ctx.status(`Noto'g'ri. Soat ${cur.txt} ni ko'rsatyapti`);
      }
      nextB.replaceChildren(...(qi === ROUNDS - 1 ? K.lab('lu:flag', ' Natija') : K.lab('lu:arrow-right', ' Keyingi')));
      nextB.style.visibility = '';
      drawScore();
      if (ok) K.later(next, 1200);
    }
    function finish() {
      finished = true; K.cancel();
      const right = results.filter(Boolean).length;
      const rec = K.record('clock', score);
      optsBox.innerHTML = ''; nextB.style.visibility = 'hidden';
      const good = right >= 7;
      const avg = times.length ? (times.reduce((a, b) => a + b, 0) / times.length / 1000).toFixed(1) : '0';
      K.summary(card, {
        icon: right === ROUNDS ? 'lu:trophy' : good ? 'lu:alarm-clock' : right >= 4 ? 'lu:thumbs-up' : 'gi:alarm-clock',
        title: right === ROUNDS ? 'Soatni a\'lo bilasiz!' : good ? 'Ajoyib natija!' : right >= 4 ? 'Yomon emas!' : 'Mashq qilish kerak',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`,
        stats: [['Ball', score, 'acc'], ['To\'g\'ri', `${right}/${ROUNDS}`, 'good'], ['Aniqlik', Math.round(right / ROUNDS * 100) + '%'], ['Eng uzun seriya', bestStreak], ['O\'rtacha vaqt', avg + ' s']],
        miss, missTitle: 'Xatolar (sizning javobingiz → to\'g\'risi)', again: reset,
      });
      drawScore();
      // trophy only for a perfect game or a new record; any other score is a neutral ending
      if (right === ROUNDS || rec.isNew) ctx.win(`${right}/${ROUNDS} to'g'ri — ${score} ball${rec.isNew ? ' (yangi rekord!)' : ''}`);
      else ctx.done(`${right}/${ROUNDS} to'g'ri — ${score} ball. Rekord: ${rec.best}`);
    }
    reset();
  },
});
