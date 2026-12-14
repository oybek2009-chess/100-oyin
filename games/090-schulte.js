GAMES.register({
  n: 90,
  id: 'schulte',
  name: 'Shulte jadvali',
  cat: 'aql',
  icon: 'gi:eye-target',
  players: '1 kishi',
  desc: "1 dan 25 gacha sonlarni tartib bilan imkon qadar tez bosing.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="schulte-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16203f"/><stop offset="1" stop-color="#0a0c18"/></linearGradient>
<linearGradient id="schulte-cell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a325c"/><stop offset="1" stop-color="#1b2140"/></linearGradient>
<filter id="schulte-gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#schulte-bg)"/>
<g transform="translate(160 104) scale(1 .62) rotate(45)">
${(()=>{const n=[12,15,13,18,6,2,17,4,7,3,1,10,21,20,23,14,19,9,24,25,22,11,16,8,5];let s='';n.forEach((v,i)=>{const x=(i%5-2.5)*34,y=(Math.floor(i/5)-2.5)*34;s+=`<rect x="${x+2}" y="${y+2}" width="30" height="30" rx="6" fill="url(#schulte-cell)" stroke="${v<=4?'#5ad1a6':'#3a4374'}" stroke-width="${v<=4?2.5:1}"/>`});return s})()}
<path d="M-82-14L-14 20L-48 -14L-14-48" transform="translate(17 17)" fill="none" stroke="#5ad1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#schulte-gl)"/>
</g>
<g font-family="Arial,sans-serif" font-weight="900" fill="#bff3df" text-anchor="middle" filter="url(#schulte-gl)"><text x="91" y="111" font-size="18">1</text><text x="160" y="104" font-size="18" opacity=".9">2</text><text x="160" y="136" font-size="18" opacity=".8">3</text></g>
<g transform="translate(270 40)"><ellipse rx="26" ry="16" fill="#fff" opacity=".92"/><circle r="11" fill="#6ea8ff"/><circle r="5" fill="#0b0e1a"/><circle cx="-3" cy="-3" r="2" fill="#fff"/></g>
</svg>`,
  rules: "Jadvalda sonlar aralash joylashgan: 4×4 da 1–16, 5×5 da 1–25.\nSonlarni tartib bilan bosing: 1, 2, 3 … Birinchi to'g'ri bosishda sekundomer ishga tushadi.\nNoto'g'ri son bosilsa — +2 soniya jarima.\n«Yordam» rejimida topilgan sonlar xiralashadi. «Yordamsiz» rejimida hamma kataklar bir xil qoladi — qiyinroq!\nMaslahat: ko'zingizni jadval markazida ushlang va periferik ko'rish bilan qidiring.\n«Yordam» rejimida keyingi son 6 soniya ichida topilmasa, u ramka bilan belgilanadi.\nOxirida umumiy vaqt, xatolar, bitta songa o'rtacha vaqt va eng uzoq qidirilgan son ko'rsatiladi.\nEnter — tugagach yangi jadval.\n«Yangi jadval» — sonlarni qayta aralashtiradi. Rekord — eng tez vaqt (har o'lcham va rejim uchun alohida).",
  start(root, ctx) {
    const CSS = `
.sh-wrap{position:relative;width:min(92vw,420px)}
.sh-board{width:100%;aspect-ratio:1;gap:6px;padding:8px}
.sh-board .cell{font-size:clamp(22px,7vw,32px);font-weight:850;border-radius:12px;transition:opacity .25s,background .15s,transform .08s;touch-action:manipulation}
.sh-board .cell.done{background:linear-gradient(180deg,rgba(90,209,166,.28),rgba(90,209,166,.14));color:#bff3df}
.sh-board.fade .cell.done{opacity:.18}
.sh-board .cell.miss{background:linear-gradient(180deg,rgba(255,107,107,.5),rgba(255,107,107,.3));animation:shake .3s}
.sh-board .cell.flash{background:linear-gradient(180deg,rgba(90,209,166,.6),rgba(90,209,166,.35))}
.sh-board .cell.hint{box-shadow:inset 0 0 0 3px var(--accent)}
.sh-board .cell.hint::after{display:none}
.sh-next{display:flex;align-items:center;gap:10px;font-weight:700;color:var(--muted)}
.sh-next b{display:grid;place-items:center;min-width:52px;height:52px;padding:0 8px;border-radius:16px;font-size:28px;font-weight:900;color:#241703;background:linear-gradient(180deg,#ffc56b,var(--accent));box-shadow:0 6px 16px rgba(255,181,71,.3)}
.sh-ov{position:absolute;inset:0;z-index:4;display:flex}
.sh-ov .qk-card{max-width:none;height:100%;background:rgba(18,23,49,.94);backdrop-filter:blur(4px);overflow:auto;gap:8px}
.sh-ov .qk-ic{font-size:40px}
.sh-ov .qk-stats{grid-template-columns:repeat(2,minmax(0,1fr))}`;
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

    let N = 5, fade = true, order, next, t0, running, done, penalty, misses, lastHit = 0, splits = [];
    const sizeSeg = U.seg([['4', '4×4'], ['5', '5×5']], '5', v => { N = +v; reset(); });
    const modeSeg = U.seg([['on', K.lab('lu:eye', ' Yordam')], ['off', K.lab('lu:eye-off', ' Yordamsiz')]], 'on', v => { fade = v === 'on'; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const nextEl = U.el('div', { class: 'sh-next' });
    const board = U.el('div', { class: 'board sh-board' });
    const wrap = U.el('div', { class: 'sh-wrap' }, [board]);
    root.append(U.el('div', { class: 'toolbar' }, [sizeSeg, modeSeg, U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi jadval'))]), sb, nextEl, wrap);
    const fmt = s => s.toFixed(1) + ' s';
    const recId = () => 'schulte' + (N === 5 ? '' : '-4') + (fade ? '' : '-hard');
    const elapsed = () => running ? (performance.now() - t0) / 1000 + penalty : 0;
    const total = () => N * N;
    let finalT = 0;
    function drawScore() {
      const b = U.best(recId());
      sb.set([
        { label: K.sl('lu:timer', ' Vaqt'), value: fmt(done ? finalT : elapsed()) },
        { label: K.sl('lu:circle-check', ' Topildi'), value: `${next - 1}/${total()}` },
        { label: K.sl('lu:circle-x', ' Xato'), value: misses, cls: misses ? 'p4' : '' },
        { label: K.sl('lu:trophy', ' Rekord'), value: b == null ? '—' : fmt(b), cls: 'best' },
      ]);
    }
    function drawNext() { nextEl.innerHTML = ''; if (!done) nextEl.append('Keyingi son:', U.el('b', { class: 'pop', text: next })); }
    function reset() {
      order = U.shuffle(Array.from({ length: total() }, (_, i) => i + 1));
      next = 1; running = false; done = false; penalty = 0; misses = 0; finalT = 0; splits = []; lastHit = 0;
      wrap.querySelector('.sh-ov')?.remove();
      board.className = 'board sh-board' + (fade ? ' fade' : '');
      board.style.gridTemplateColumns = `repeat(${N},1fr)`;
      board.innerHTML = '';
      const colors = ['#eef0fb', '#ffd58c', '#8de6c4', '#a9c8ff', '#ffb3cb'];
      for (const n of order) {
        const c = U.el('div', { class: 'cell', style: `color:${U.pick(colors)}`, 'aria-label': String(n), 'data-n': n }, String(n));
        c.addEventListener('pointerdown', e => { e.preventDefault(); hit(n, c); });
        board.append(c);
      }
      drawScore(); drawNext();
      ctx.status('1 ni bosing — sekundomer boshlanadi');
    }
    function hit(n, c) {
      if (done) return;
      if (n === next) {
        const now = performance.now();
        if (!running) { running = true; t0 = now; } else splits.push([n, (now - lastHit) / 1000]);
        lastHit = now;
        board.querySelector('.cell.hint')?.classList.remove('hint');
        c.classList.add('done', 'flash'); ctx.after(() => c.classList.remove('flash'), 160);
        ctx.sound('pop');
        next++;
        if (next > total()) return finish();
        drawNext(); ctx.status(`Keyingi: ${next}`);
      } else if (n > next) {
        if (running) penalty += 2;
        if (running) misses++; ctx.sound('error');
        c.classList.remove('miss'); void c.offsetWidth; c.classList.add('miss');
        ctx.after(() => c.classList.remove('miss'), 350);
        K.float(wrap, running ? '+2 s' : '✘', true);
        ctx.status(`Xato! ${next} ni qidiring${running ? ' (+2 s)' : ''}`);
        drawScore();
      }
    }
    function finish() {
      finalT = Math.round(elapsed() * 10) / 10;
      done = true; running = false;
      const rec = K.record(recId(), finalT, false);
      drawScore(); drawNext();
      const ov = U.el('div', { class: 'sh-ov' }); const card = K.card(); ov.append(card); wrap.append(ov);
      const par = (N === 5 ? 30 : 15) + (fade ? 0 : 5);
      const slow = splits.reduce((m, s) => (s[1] > m[1] ? s : m), [0, 0]);
      K.summary(card, {
        icon: rec.isNew ? 'lu:trophy' : finalT <= par ? 'lu:zap' : 'lu:eye',
        title: `Tayyor! ${fmt(finalT)}`,
        text: (rec.isNew ? 'Yangi rekord o\'rnatdingiz!' : `Rekord: ${fmt(rec.best)}`) + ` · Yaxshi natija: ${par} s dan tez`,
        stats: [['Vaqt', fmt(finalT), 'acc'], [misses ? `Xato (+${misses * 2} s)` : 'Xato', misses, misses ? 'bad' : 'good'], ['Bitta songa', (finalT / total()).toFixed(2) + ' s'],
          [slow[0] ? `${slow[0]} ni qidirish` : 'Eng uzoq', slow[0] ? slow[1].toFixed(1) + ' s' : '—']],
        again: reset, againText: K.lab('lu:rotate-ccw', ' Yangi jadval'),
      });
      if (rec.isNew) ctx.win(`Yangi rekord! ${fmt(finalT)}${misses ? `, ${misses} ta xato` : ', xatosiz'}`);
      else ctx.done(`Tayyor: ${fmt(finalT)}${misses ? `, ${misses} ta xato` : ', xatosiz'}. ${finalT <= par ? 'Zo\'r tezlik!' : `${par} soniyadan tezroq bo'lishga harakat qiling`}`, finalT <= par ? 'lu:zap' : 'lu:flag');
    }
    ctx.on(window, 'keydown', e => { if (e.key === 'Enter' && done) { e.preventDefault(); reset(); } });
    ctx.every(() => {
      if (!running) return;
      drawScore();
      // help mode: after 6 s without finding the next number, outline it
      if (fade && performance.now() - lastHit > 6000) { const c = board.querySelector(`.cell[data-n="${next}"]`); if (c && !c.classList.contains('hint')) { c.classList.add('hint'); ctx.status(`${next} ni topa olmayapsizmi? U belgilandi`); } }
    }, 100);
    reset();
  },
});
