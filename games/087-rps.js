GAMES.register({
  n: 87,
  id: 'rps',
  name: "Tosh-qaychi-qog'oz",
  cat: 'aql',
  icon: 'gi:fist',
  players: '1 kishi',
  desc: "Kompyuterga qarshi bellashuv — u sizning odatlaringizni o'rganadi!",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="rps-bg" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#46265a"/><stop offset="1" stop-color="#0f0d22"/></radialGradient>
<linearGradient id="rps-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#f0a85a"/></linearGradient>
<linearGradient id="rps-blade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef3ff"/><stop offset="1" stop-color="#8fa3c8"/></linearGradient>
<filter id="rps-sh"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-opacity=".45"/></filter>
</defs>
<rect width="320" height="200" fill="url(#rps-bg)"/>
<g transform="translate(160 104)" opacity=".5">${Array.from({length:18},(_,i)=>`<path d="M0 0L${(Math.cos(i*0.349)*220).toFixed(0)} ${(Math.sin(i*0.349)*220).toFixed(0)}L${(Math.cos(i*0.349+0.17)*220).toFixed(0)} ${(Math.sin(i*0.349+0.17)*220).toFixed(0)}Z" fill="${i%2?'#ff6b9a':'#ffb547'}" opacity=".18"/>`).join('')}</g>
<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55" stroke-dasharray="2 8"><path d="M112 70C140 40,180 40,208 70"/><path d="M226 112C218 150,186 168,158 168"/><path d="M98 120C92 150,112 168,134 170"/></g>
<g filter="url(#rps-sh)">
<g transform="translate(76 106) rotate(-12)"><rect x="-30" y="-24" width="60" height="50" rx="20" fill="url(#rps-skin)"/><path d="M-26-8H26M-26 6H26" stroke="#c97a3a" stroke-width="2.5" opacity=".6"/><rect x="-36" y="-10" width="18" height="30" rx="9" fill="#f6c07a"/></g>
<g transform="translate(160 54)"><path d="M-10 18L-34-30" stroke="url(#rps-blade)" stroke-width="12" stroke-linecap="round"/><path d="M10 18L34-30" stroke="url(#rps-blade)" stroke-width="12" stroke-linecap="round"/><circle cx="-12" cy="26" r="12" fill="none" stroke="#ff6b9a" stroke-width="7"/><circle cx="12" cy="26" r="12" fill="none" stroke="#ff6b9a" stroke-width="7"/><circle r="4" cy="12" fill="#fff"/></g>
<g transform="translate(244 112) rotate(10)"><path d="M-30-38H18L32-24V38H-30Z" fill="#f4f6ff"/><path d="M18-38V-24H32" fill="#c9cde0"/><path d="M-20-18H20M-20-6H20M-20 6H14M-20 18H20" stroke="#9aa3c8" stroke-width="3"/></g>
</g>
</svg>`,
  rules: "Tosh qaychini sindiradi, qaychi qog'ozni qirqadi, qog'oz toshni o'raydi.\nTanlovingizni bosing yoki klaviaturada 1 — tosh, 2 — qaychi, 3 — qog'oz.\nBellashuv 3 yoki 5 g'alabagacha davom etadi (yuqoridagi tugmalar). Durang raundlar hisobga kirmaydi.\nKompyuter oldingi yurishlaringizdan qonuniyat izlaydi va keyingi tanlovingizni taxmin qiladi — har raunddan keyin u nimani kutganini ko'rasiz. Oldindan aytib bo'lmaydigan bo'ling!\nEnter — bellashuv tugagach, yangisini boshlash.\nBellashuv oxirida: necha raund o'ynalgani, kompyuter taxminlari qanchasi to'g'ri chiqqani va siz eng ko'p tanlagan shakl ko'rsatiladi.\nRekord — ketma-ket yutilgan bellashuvlar soni. Boshlangan bellashuvni tashlab ketish seriyani uzadi.",
  start(root, ctx) {
    const M = [{ e: 'gi:fist', c: '#ffb547', n: 'Tosh', k: 'toshni' }, { e: 'gi:scissors', c: '#ff6b9a', n: 'Qaychi', k: 'qaychini' }, { e: 'gi:open-palm', c: '#6ec6ff', n: "Qog'oz", k: "qog'ozni" }];
    const hIc = (i, o) => U.icon(M[i].e, Object.assign({ color: M[i].c }, o));
    const VERB = ['sindiradi', 'qirqadi', "o'raydi"];
    const beats = (a, b) => (a === 0 && b === 1) || (a === 1 && b === 2) || (a === 2 && b === 0);
    const counter = m => (m + 2) % 3;
    const CSS = `
.rp-arena{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;width:100%;max-width:560px;padding:18px 12px}
.rp-side{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}
.rp-who{font-size:13px;font-weight:700;color:var(--muted);display:flex;align-items:center;gap:6px}
.rp-who i{width:9px;height:9px;border-radius:50%}
.rp-hand{width:clamp(104px,30vw,150px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-size:clamp(56px,16vw,84px);line-height:1;background:radial-gradient(circle at 35% 28%,rgba(255,255,255,.14),rgba(255,255,255,.02) 65%),var(--bg2);border:2px solid var(--line2);box-shadow:inset 0 -8px 18px rgba(0,0,0,.35),0 10px 26px rgba(0,0,0,.4);transition:border-color .2s,box-shadow .2s,filter .3s,opacity .3s}
.rp-hand span{display:block;transition:transform .2s;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45))}
.rp-hand.me span{transform:scaleX(-1)}
.rp-hand.shake span{animation:rpShake .26s ease-in-out 3}
.rp-hand.me.shake span{animation-name:rpShakeMe}
@keyframes rpShake{50%{transform:translateY(-16px) rotate(-12deg)}}
@keyframes rpShakeMe{0%,100%{transform:scaleX(-1)}50%{transform:scaleX(-1) translateY(-16px) rotate(-12deg)}}
.rp-hand.reveal span{animation:rpPop .35s var(--ease)}
.rp-hand.me.reveal span{animation-name:rpPopMe}
@keyframes rpPop{from{transform:scale(.3) rotate(-30deg)}}
@keyframes rpPopMe{from{transform:scaleX(-1) scale(.3) rotate(-30deg)}to{transform:scaleX(-1)}}
.rp-hand.w{border-color:var(--good);box-shadow:0 0 0 5px rgba(90,209,166,.22),0 0 40px rgba(90,209,166,.35)}
.rp-hand.l{filter:grayscale(.7) brightness(.7);opacity:.75}
.rp-hand.d{border-color:var(--warn)}
.rp-vs{font-size:22px;font-weight:900;color:var(--dim);letter-spacing:.05em}
.rp-pips{display:flex;gap:5px}
.rp-pips b{width:14px;height:14px;border-radius:4px;background:var(--bg2);border:1px solid var(--line2);transition:all .25s}
.rp-pips.me b.on{background:var(--p1);border-color:var(--p1);box-shadow:0 0 8px rgba(255,181,71,.6)}
.rp-pips.ai b.on{background:var(--p2);border-color:var(--p2);box-shadow:0 0 8px rgba(90,209,166,.6)}
.rp-think{min-height:22px;font-size:14px;color:var(--muted);text-align:center}
.rp-think b{color:var(--text)}
.rp-msg{font-size:18px;font-weight:800;min-height:26px;text-align:center}
.rp-btns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%;max-width:480px}
.rp-btn{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px 10px;border-radius:18px;border:1px solid var(--line2);border-bottom-width:4px;background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);cursor:pointer;transition:transform .08s,border-color .15s;touch-action:manipulation}
.rp-btn:hover{border-color:var(--accent)}
.rp-btn:active{transform:translateY(2px);border-bottom-width:2px}
.rp-btn:disabled{opacity:.45;cursor:default}
.rp-btn span{font-size:44px;line-height:1.1}
.rp-btn b{font-size:15px}
.rp-btn small{font-size:11px;color:var(--dim)}
.rp-log{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:560px}
.rp-log span{padding:3px 9px;border-radius:999px;font-size:14px;background:var(--bg2);border:1px solid var(--line)}
.rp-log .w{border-color:rgba(255,181,71,.5)}.rp-log .l{border-color:rgba(90,209,166,.5)}
@media (hover:none){.rp-btn small{display:none}}`;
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

    // the model persists across matches in this session
    const trans = [[1, 1, 1], [1, 1, 1], [1, 1, 1]], freq = [1, 1, 1], afterResult = {};
    let last = null, lastRes = null, me, ai, draws, round, over, streak = 0, busy = false, goal = 3, guess = null, guessed, read, picks;
    // leaving a match that is already under way counts as a loss for the win streak
    const abandon = () => { if (round > 0 && !over && streak) { streak = 0; ctx.toast('Bellashuv tashlab ketildi — seriya uzildi'); } };
    const goalSeg = U.seg([['3', "3 g'alabagacha"], ['5', "5 g'alabagacha"]], '3', v => { abandon(); goal = +v; reset(); });
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const handMe = U.el('div', { class: 'rp-hand me' }, [U.el('span', {}, [hIc(0)])]);
    const handAi = U.el('div', { class: 'rp-hand' }, [U.el('span', {}, [hIc(0)])]);
    const pipsMe = U.el('div', { class: 'rp-pips me' }), pipsAi = U.el('div', { class: 'rp-pips ai' });
    const arena = K.card('rp-arena', [
      U.el('div', { class: 'rp-side' }, [U.el('div', { class: 'rp-who', html: '<i style="background:var(--p1)"></i>Siz' }), handMe, pipsMe]),
      U.el('div', { class: 'rp-vs', text: 'VS' }),
      U.el('div', { class: 'rp-side' }, [U.el('div', { class: 'rp-who', html: '<i style="background:var(--p2)"></i>' + U.iconSVG('lu:bot') + ' Kompyuter' }), handAi, pipsAi])]);
    const msg = U.el('div', { class: 'rp-msg' });
    const think = U.el('div', { class: 'rp-think' });
    const btns = U.el('div', { class: 'rp-btns' }, M.map((m, i) => U.el('button', { class: 'rp-btn', onclick: e => { e.currentTarget.blur(); play(i); } }, [U.el('span', {}, [hIc(i)]), U.el('b', { text: m.n }), U.el('small', { text: `klavisha ${i + 1}` })])));
    const log = U.el('div', { class: 'rp-log' });
    const againB = U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi bellashuv'));
    root.append(U.el('div', { class: 'toolbar' }, [goalSeg, U.el('button', { class: 'btn sm', onclick: e => { e.currentTarget.blur(); ctx.sound('click'); abandon(); reset(); } }, K.lab('lu:rotate-ccw', ' Yangi bellashuv'))]), sb, arena, msg, think, btns, againB, log);
    ctx.on(window, 'keydown', e => { if (['1', '2', '3'].includes(e.key)) play(+e.key - 1); else if (e.key === 'Enter' && over) { e.preventDefault(); reset(); } });

    function predict() {
      const w = [0, 0, 0];
      if (last != null) for (let i = 0; i < 3; i++) w[i] += trans[last][i] * 2;
      const key = last != null && lastRes != null ? last + ':' + lastRes : null;
      if (key && afterResult[key]) for (let i = 0; i < 3; i++) w[i] += afterResult[key][i] * 2;
      for (let i = 0; i < 3; i++) w[i] += freq[i];
      let best = 0; for (let i = 1; i < 3; i++) if (w[i] > w[best]) best = i;
      return { m: best, conf: w[best] / (w[0] + w[1] + w[2]) };
    }
    function aiMove() {
      const p = predict();
      guess = p.conf >= 0.36 ? p : null;
      if (Math.random() < 0.15 || !guess) { guess = null; return U.rand(3); }
      return counter(p.m);
    }
    function drawScore() {
      sb.set([
        { label: 'Siz', value: me, cls: 'p1', active: !over && !busy },
        { label: 'Kompyuter', value: ai, cls: 'p2', active: busy },
        { label: K.sl('lu:flame', ' Seriya'), value: streak },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('rps') ?? 0, cls: 'best' },
      ]);
      const pips = (el, n) => { el.innerHTML = ''; for (let i = 0; i < goal; i++) el.append(U.el('b', { class: i < n ? 'on' : '' })); };
      pips(pipsMe, me); pips(pipsAi, ai);
      btns.querySelectorAll('button').forEach(b => { b.disabled = over || busy; });
      againB.style.display = over ? '' : 'none';
    }
    function setHand(h, e, cls) { h.className = 'rp-hand' + (h === handMe ? ' me' : '') + (cls ? ' ' + cls : ''); h.firstChild.replaceChildren(hIc(e)); }
    function reset() {
      K.cancel(); me = 0; ai = 0; draws = 0; round = 0; over = false; busy = false; guessed = 0; read = 0; picks = [0, 0, 0];
      setHand(handMe, 0); setHand(handAi, 0); arena.className = 'qk-card rp-arena';
      msg.textContent = ''; msg.style.color = ''; think.textContent = 'Tanlang: tosh, qaychi yoki qog\'oz'; log.innerHTML = '';
      drawScore(); ctx.status(`1-raund. ${goal} g'alabagacha!`);
    }
    function play(i) {
      if (over || busy) return;
      busy = true;
      const c = aiMove();
      setHand(handMe, 0, 'shake'); setHand(handAi, 0, 'shake');
      msg.textContent = ''; think.innerHTML = U.iconSVG('lu:bot') + ' Kompyuter o\'ylayapti…';
      ctx.sound('roll'); drawScore();
      ctx.status('Tosh… qaychi… qog\'oz!');
      K.later(() => {
        let res;
        if (i === c) res = 'd'; else if (beats(i, c)) res = 'w'; else res = 'l';
        setHand(handMe, i, 'reveal ' + (res === 'w' ? 'w' : res === 'l' ? 'l' : 'd'));
        setHand(handAi, c, 'reveal ' + (res === 'l' ? 'w' : res === 'w' ? 'l' : 'd'));
        if (res === 'd') { draws++; msg.textContent = `Durang — ikkalasi ham ${M[i].n.toLowerCase()}`; msg.style.color = 'var(--warn)'; ctx.sound('place'); }
        else if (res === 'w') { me++; msg.textContent = `${M[i].n} ${M[c].k} ${VERB[i]} — raund sizniki!`; msg.style.color = 'var(--p1)'; ctx.sound('coin'); K.float(arena, '+1'); }
        else { ai++; msg.textContent = `${M[c].n} ${M[i].k} ${VERB[c]} — raund kompyuterniki`; msg.style.color = 'var(--p2)'; ctx.sound('error'); K.flash(arena, 'bad'); }
        if (guess) { guessed++; if (guess.m === i) read++; }
        picks[i]++;
        think.innerHTML = U.iconSVG('lu:bot') + ' ' + (guess ? `Men sizdan <b>${U.iconSVG(M[guess.m].e, { color: M[guess.m].c })} ${M[guess.m].n.toLowerCase()}</b> kutgandim (${Math.round(guess.conf * 100)}% ishonch)${guess.m === i ? ' — topdim!' : ' — adashdim'}` : 'Bu safar tasodifiy tanladim');
        // learn
        if (last != null) trans[last][i]++;
        const key = last != null && lastRes != null ? last + ':' + lastRes : null;
        if (key) { afterResult[key] = afterResult[key] || [0, 0, 0]; afterResult[key][i]++; }
        freq[i]++; last = i; lastRes = res;
        round++;
        log.append(U.el('span', { class: res }, [hIc(i), ` ${res === 'w' ? '>' : res === 'l' ? '<' : '='} `, hIc(c)]));
        busy = false;
        if (me === goal || ai === goal) {
          over = true;
          // match summary: how often the bot read you and what you picked
          const fav = picks.indexOf(Math.max(...picks));
          think.innerHTML = U.iconSVG('lu:bot') + ` ${round} raund, ${draws} durang. Taxminlarim: ${read}/${guessed} to'g'ri. Siz ko'proq <b>${U.iconSVG(M[fav].e, { color: M[fav].c })} ${M[fav].n.toLowerCase()}</b> tanladingiz (${picks[fav]} marta).`;
          if (me === goal) { streak++; const rec = K.record('rps', streak); drawScore(); ctx.win(`Bellashuv sizniki! ${me}:${ai}. Seriya: ${streak}${rec.isNew ? ' — yangi rekord' : ''}. Enter — yangi bellashuv`); }
          else { streak = 0; drawScore(); ctx.lose(`Kompyuter yutdi ${me}:${ai}. ${read > guessed / 2 ? 'U sizni o\'qib oldi!' : 'Omad bu safar unda edi.'} Enter — yangi bellashuv`); }
        } else { drawScore(); ctx.status(`${round + 1}-raund. Hisob ${me}:${ai}`); }
      }, 860);
    }
    reset();
  },
});
