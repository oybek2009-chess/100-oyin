GAMES.register({
  n: 100,
  id: 'quick-count',
  name: 'Tez sanash',
  cat: 'aql',
  icon: 'gi:stopwatch',
  players: '1 kishi',
  desc: "Rasmlar (mevalar, hayvonlar, to'plar) bir lahzaga ko'rinadi — ulardan nechtasi kerakli turda edi?",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="quick-count-bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#232a52"/><stop offset="1" stop-color="#0a0c18"/></radialGradient>
<radialGradient id="quick-count-a" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ff9a9a"/><stop offset="1" stop-color="#d42a3c"/></radialGradient>
<radialGradient id="quick-count-b" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffe59a"/><stop offset="1" stop-color="#e0a020"/></radialGradient>
<radialGradient id="quick-count-c" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#b8f5df"/><stop offset="1" stop-color="#2fa37d"/></radialGradient>
<filter id="quick-count-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#quick-count-bg)"/>
<g fill="#fff" opacity=".05">${Array.from({length:120},(_,i)=>`<circle cx="${(i%15)*22+8}" cy="${Math.floor(i/15)*26+8}" r="1.2"/>`).join('')}</g>
${[[40,40,'a',1],[90,70,'b',0],[140,34,'c',0],[196,60,'a',1],[66,120,'c',0],[120,140,'a',1],[176,118,'b',0],[226,150,'a',1],[246,96,'c',0],[30,170,'b',0],[150,86,'a',1],[200,180,'c',0],[96,178,'b',0]].map(([x,y,k,h])=>`<g transform="translate(${x} ${y})" ${h?'filter="url(#quick-count-gl)"':'opacity=".35"'}><circle r="13" fill="url(#quick-count-${k})"/>${k==='a'?'<path d="M0-13C2-19 7-21 10-20" stroke="#3fae80" stroke-width="3" fill="none"/>':''}</g>`).join('')}
<g transform="translate(276 44)"><circle r="28" fill="#ffb547"/><circle r="28" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><text y="11" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="30" fill="#241703">5</text></g>
</svg>`,
  rules: "Avval qaysi rasmni (mevalar, hayvonlar, to'plar…) sanash kerakligi aytiladi, keyin maydonda turli rasmlar qisqa vaqt ko'rinadi.\nKerakli rasmlarni tez sanang! Ko'rsatish vaqti chiziq bilan ko'rsatiladi.\nSo'ng 4 ta variantdan to'g'ri sonni bosing yoki klaviaturada 1–4 raqamini bosing.\nBir o'yin — 10 ta raund: rasmlar ko'payib, ko'rsatish vaqti qisqarib boradi.\nTo'g'ri javob — +10 ball, ketma-ket to'g'ri javoblar uchun +2 qo'shimcha.\nJavobdan keyin maydon yana ochiladi va kerakli rasmlar ajratib ko'rsatiladi. Enter — keyingi raund.\nRekord — eng ko'p ball.",
  start(root, ctx) {
    const SETS = [
      [['gi:shiny-apple', '#ff6b6b', 'olma'], ['gi:pear', '#b5e06a', 'nok'], ['gi:orange', '#ffa94d', 'apelsin'], ['gi:lemon', '#ffe066', 'limon']],
      [['gi:cat', '#ffb547', 'mushuk'], ['gi:sitting-dog', '#c9a36a', 'it'], ['gi:rabbit', '#eef0fb', 'quyon'], ['gi:mouse', '#a9b0d6', 'sichqon']],
      [['gi:sun', '#ffd166', 'quyosh'], ['gi:moon', '#fff1b8', 'oy'], ['gi:falling-star', '#8fd3ff', 'yulduz'], ['gi:fluffy-cloud', '#c9d6ff', 'bulut']],
      [['gi:city-car', '#6ea8ff', 'mashina'], ['gi:bus', '#ffb547', 'avtobus'], ['gi:ambulance', '#ff6b6b', 'tez yordam'], ['gi:farm-tractor', '#5ad1a6', 'traktor']],
      [['gi:soccer-ball', '#eef0fb', 'futbol to\'pi'], ['gi:basketball-ball', '#ff8a3d', 'basketbol to\'pi'], ['gi:tennis-ball', '#d4f06a', 'tennis to\'pi'], ['gi:volleyball-ball', '#6ec6ff', 'voleybol to\'pi']],
      [['gi:sunflower', '#ffd166', 'kungaboqar'], ['gi:lotus-flower', '#ff9ec0', 'lotus'], ['gi:dandelion-flower', '#eef0fb', 'qoqio\'t'], ['gi:rose', '#ff6b6b', 'atirgul']],
      [['gi:cherry', '#ff4d6d', 'gilos'], ['gi:grapes', '#b48cff', 'uzum'], ['gi:strawberry', '#ff6b6b', 'qulupnay'], ['gi:watermelon', '#5ad1a6', 'tarvuz']],
      [['gi:butterfly', '#ff9ec0', 'kapalak'], ['gi:snail', '#e0b070', 'shilliqqurt'], ['gi:ladybug', '#ff6b6b', 'xonqizi'], ['gi:duck', '#ffd166', 'o\'rdak']],
    ].map(s => s.map(([n, c, w]) => ({ n, c, w })));
    const IC = (t, o) => U.icon(t.n, Object.assign({ color: t.c }, o));
    const ROUNDS = 10, COLS = 8, ROWS = 5;
    const CSS = `
.qc-field{position:relative;width:100%;max-width:520px;aspect-ratio:8/5;border-radius:20px;overflow:hidden;background:radial-gradient(90% 80% at 50% 30%,#232a52,#141833 70%);border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 0 40px rgba(0,0,0,.35);transition:border-color .2s,box-shadow .2s}
.qc-field::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:22px 22px}
.qc-field.good{border-color:var(--good);box-shadow:0 0 0 3px rgba(90,209,166,.22),var(--sh-2)}
.qc-field.bad{border-color:var(--bad);box-shadow:0 0 0 3px rgba(255,107,107,.22),var(--sh-2)}
.qc-it{position:absolute;font-size:clamp(24px,7vw,42px);line-height:1;animation:qcIn .25s var(--ease) both;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))}
.qc-it.dim{opacity:.18;filter:grayscale(.6)}
.qc-it.hit{animation:qcHit .5s var(--ease) both}
@keyframes qcIn{from{opacity:0;scale:.3}}
@keyframes qcHit{40%{scale:1.35}}
.qc-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:16px}
.qc-target{display:inline-grid;place-items:center;width:84px;height:84px;border-radius:24px;font-size:52px;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.16),rgba(255,255,255,.03));border:1px solid var(--line2);box-shadow:0 8px 24px rgba(0,0,0,.4)}
.qc-ask{display:flex;flex-wrap:wrap;justify-content:center;text-align:center;align-items:center;gap:6px 10px;font-size:18px;font-weight:700;min-height:44px}
.qc-ask span{font-size:34px;line-height:1}
.qc-w{font-size:18px;font-weight:800;color:#ffe2b0}
.qc-ch{grid-template-columns:repeat(4,minmax(0,1fr))!important}
.qc-ch .choice .qk-t{font-size:26px}`;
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

    let qi, score, streak, bestStreak = 0, answered, target, count, results, miss, finished, playing = false;
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const dots = K.dots(ROUNDS);
    const ask = U.el('div', { class: 'qc-ask' });
    const bar = K.bar();
    const field = U.el('div', { class: 'qc-field' });
    const startBox = K.card();
    const optsBox = U.el('div', { style: 'width:100%;max-width:520px;display:flex;justify-content:center;min-height:56px' });
    const nextB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); next(); } }, K.lab('lu:arrow-right', ' Keyingi'));
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;padding:0 6px;display:inline-flex;align-items:center;gap:4px' }, K.lab('lu:eye', ' 10 raund')), U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); intro(); } }, K.lab('lu:rotate-ccw', ' Yangi o\'yin'))]),
      sb, dots, ask, bar, field, startBox, optsBox, nextB);

    ctx.on(window, 'keydown', e => {
      if (/^[1-4]$/.test(e.key) && playing && !answered) { const b = optsBox.querySelectorAll('.choice')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (!playing) { if (!startBox.querySelector('.qk-cd')) begin(); } else if (answered) next(); }
    });
    function drawScore() {
      sb.set([
        { label: K.sl('lu:star', ' Ball'), value: score },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:flag', ' Raund'), value: `${Math.max(1, Math.min(qi + 1, ROUNDS))}/${ROUNDS}` },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('quick-count') ?? 0, cls: 'best' },
      ]);
      dots.set(results, finished || !playing ? -1 : qi);
    }
    const show = (...els) => [ask, bar, field, startBox, optsBox, nextB].forEach(x => { x.style.display = els.includes(x) ? '' : 'none'; });
    function intro() {
      K.cancel(); playing = false; finished = false; qi = -1; score = 0; streak = 0; results = []; miss = [];
      show(startBox); drawScore();
      K.intro(startBox, { icon: 'lu:eye', text: 'Kerakli rasmlar bir lahzaga ko\'rinadi. Ularni tez sanang va to\'g\'ri sonni tanlang. 10 raund, har safar qiyinroq.', onStart: begin });
      ctx.status('Tayyormisiz? «Boshlash» ni bosing');
    }
    function begin() {
      K.cancel(); playing = false; finished = false; qi = -1; score = 0; streak = 0; bestStreak = 0; results = []; miss = [];
      show(startBox); drawScore(); ctx.status('Diqqat…');
      K.countdown(startBox, () => { playing = true; answered = true; next(); });
    }
    function place(items, slots, highlight) {
      field.innerHTML = '';
      items.forEach((it, i) => {
        const s = slots[i].s, c = s % COLS, r = Math.floor(s / COLS);
        const el = U.el('div', { class: 'qc-it' + (highlight ? (it === target ? ' hit' : ' dim') : ''), style: `left:${((c + 0.5 + slots[i].dx) / COLS * 100).toFixed(2)}%;top:${((r + 0.5 + slots[i].dy) / ROWS * 100).toFixed(2)}%;transform:translate(-50%,-50%) rotate(${slots[i].rot}deg);animation-delay:${highlight ? (it === target ? i * 15 : 0) : i * 12}ms` }, [IC(it)]);
        field.append(el);
      });
    }
    function next() {
      if (!answered || finished || !playing) return;
      if (qi >= ROUNDS - 1) return finish();
      qi++; answered = false;
      drawScore();
      const set = U.pick(SETS);
      target = U.pick(set);
      const others = set.filter(x => x !== target);
      count = U.randInt(2 + Math.floor(qi / 2), 5 + qi);
      const total = Math.min(COLS * ROWS - 2, count + U.randInt(4 + qi, 8 + qi * 2));
      const items = U.shuffle([...Array(count).fill(target), ...Array.from({ length: total - count }, () => U.pick(others))]);
      const slots = U.shuffle([...Array(COLS * ROWS).keys()]).slice(0, items.length).map(s => ({ s, dx: (Math.random() - .5) * .45, dy: (Math.random() - .5) * .45, rot: U.randInt(-20, 20) }));
      show(ask, bar, field);
      field.className = 'qc-field'; field.innerHTML = '';
      field.append(U.el('div', { class: 'qc-mid' }, [U.el('div', { class: 'qk-lbl', text: 'Sanang' }), U.el('div', { class: 'qc-target pop' }, [IC(target)]), U.el('div', { class: 'qc-w', text: target.w })]));
      ask.innerHTML = ''; ask.append('Sanang:', U.el('span', {}, [IC(target)]), U.el('b', { class: 'qc-w', text: target.w }));
      bar.set(1); bar.firstChild.style.transition = 'none';
      ctx.status(`${qi + 1}-raund: «${target.w}» ni sanashga tayyorlaning…`);
      const showMs = Math.max(1100, 2600 - qi * 160);
      K.later(() => {
        place(items, slots, false);
        ctx.status('Sanang!');
        void bar.offsetWidth; bar.firstChild.style.transition = `width ${showMs}ms linear`; bar.set(0);
      }, 1000);
      K.later(() => {
        bar.style.display = 'none';
        field.innerHTML = '';
        field.append(U.el('div', { class: 'qc-mid' }, [U.el('div', { style: 'font-size:72px;font-weight:850;color:var(--line2);line-height:1', text: '?' })]));
        ask.innerHTML = ''; ask.append('Nechta', U.el('span', {}, [IC(target)]), U.el('b', { class: 'qc-w', text: target.w }), 'bor edi?');
        const cand = new Set([count]);
        for (const d of U.shuffle([-2, -1, 1, 2, 3, -3])) { if (cand.size >= 4) break; if (count + d >= 1) cand.add(count + d); }
        const choices = [...cand].sort((a, b) => a - b);
        const c = K.choices(choices.map(String), i => pick(i, choices, items, slots), 'qc-ch');
        optsBox.innerHTML = ''; optsBox.append(c); optsBox.style.display = '';
        ctx.status('Javobni tanlang');
      }, 1000 + showMs);
    }
    function pick(i, choices, items, slots) {
      if (answered) return;
      answered = true;
      const right = choices.indexOf(count), ok = i === right;
      K.reveal(optsBox.firstChild, right, i);
      place(items, slots, true);
      results[qi] = ok;
      if (ok) {
        streak++; bestStreak = Math.max(bestStreak, streak); const pts = 10 + (streak > 1 ? 2 : 0); score += pts;
        ctx.sound('coin'); K.flash(field, 'good'); K.float(field, '+' + pts);
        ctx.status(`To'g'ri! ${count} ta ${target.w}`);
      } else {
        streak = 0; ctx.sound('error'); K.flash(field, 'bad');
        miss.push([`${qi + 1}-raund: nechta ${target.w}?`, String(choices[i]), String(count)]);
        ctx.status(`Noto'g'ri. ${count} ta ${target.w} bor edi (siz: ${choices[i]})`);
      }
      nextB.replaceChildren(...(qi === ROUNDS - 1 ? K.lab('lu:flag', ' Natija') : K.lab('lu:arrow-right', ' Keyingi')));
      nextB.style.display = '';
      drawScore();
    }
    function finish() {
      finished = true; playing = false; K.cancel();
      const right = results.filter(Boolean).length;
      const rec = K.record('quick-count', score);
      show(startBox);
      const good = right >= 7;
      K.summary(startBox, {
        icon: right === ROUNDS ? 'lu:trophy' : good ? 'gi:eagle-emblem' : right >= 4 ? 'lu:thumbs-up' : 'lu:eye',
        title: right === ROUNDS ? 'Burgut ko\'z!' : good ? 'Ajoyib diqqat!' : right >= 4 ? 'Yomon emas!' : 'Ko\'zni charxlash kerak',
        text: rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${rec.best} ball`,
        stats: [['Ball', score, 'acc'], ['To\'g\'ri', `${right}/${ROUNDS}`, 'good'], ['Aniqlik', Math.round(right / ROUNDS * 100) + '%'], ['Eng uzun seriya', bestStreak]],
        miss, again: begin,
      });
      drawScore();
      // trophy only for a perfect game or a new record; any other score is a neutral ending
      if (right === ROUNDS || rec.isNew) ctx.win(`${right}/${ROUNDS} to'g'ri — ${score} ball${rec.isNew ? ' (yangi rekord!)' : ''}`);
      else ctx.done(`${right}/${ROUNDS} to'g'ri — ${score} ball. Rekord: ${rec.best}`);
    }
    intro();
  },
});
