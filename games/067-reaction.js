GAMES.register({
  n: 67,
  id: 'reaction',
  name: 'Reaksiya',
  cat: 'arkada',
  icon: 'gi:lightning-frequency',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="reaction-bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a0d1c"/><stop offset=".45" stop-color="#14112a"/><stop offset="1" stop-color="#0b2f24"/></linearGradient><radialGradient id="reaction-btn" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#b8ffe0"/><stop offset=".45" stop-color="#3fd99a"/><stop offset="1" stop-color="#127a52"/></radialGradient><radialGradient id="reaction-red" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ff9a9a"/><stop offset="1" stop-color="#8e1d1d"/></radialGradient><filter id="reaction-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter><linearGradient id="reaction-bolt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffb547"/></linearGradient></defs><rect width="320" height="200" fill="url(#reaction-bg)"/><g opacity=".7"><circle cx="54" cy="100" r="26" fill="url(#reaction-red)"/><circle cx="54" cy="100" r="34" fill="none" stroke="#ff6b6b" stroke-opacity=".3" stroke-width="2"/></g><path d="M86 100h40" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-dasharray="4 6" stroke-linecap="round"/><path d="M124 92l10 8-10 8" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/><circle cx="210" cy="100" r="58" fill="#3fd99a" filter="url(#reaction-gl)" opacity=".7"/><circle cx="210" cy="100" r="78" fill="none" stroke="#5ad1a6" stroke-opacity=".18" stroke-width="2"/><circle cx="210" cy="100" r="66" fill="none" stroke="#5ad1a6" stroke-opacity=".35" stroke-width="3"/><g stroke="#bff3df" stroke-width="3" stroke-linecap="round" opacity=".6"><path d="M210 22v8M210 170v8M132 100h8M280 100h8M155 45l6 6M259 149l6 6M265 45l-6 6M161 149l-6 6"/></g><circle cx="210" cy="100" r="52" fill="url(#reaction-btn)" stroke="#bff3df" stroke-opacity=".6" stroke-width="2"/><ellipse cx="194" cy="76" rx="22" ry="10" fill="#fff" opacity=".35"/><path d="M218 62l-30 44h20l-8 34 32-48h-21Z" fill="url(#reaction-bolt)" stroke="#8a4f10" stroke-width="2" stroke-linejoin="round"/><path d="M210 100L210 54" stroke="#fff" stroke-width="0"/><path d="M290 40l14-6M292 62l18 0M288 84l16 6" stroke="#5ad1a6" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>`,
  players: '1 kishi',
  desc: "Ekran yashil bo'lishi bilan bosing — reaksiyangizni millisekundlarda o'lchang.",
  rules: "«Boshlash» ni bosing — panel qizil bo'ladi. Kuting!\nPanel yashil bo'lishi bilan iloji boricha tez bosing.\nYashildan oldin bossangiz — «Juda erta!» va o'sha urinish qaytadan boshlanadi.\nJami 5 ta urinish; natija — ularning o'rtachasi. Kamroq millisekund — yaxshiroq.\nSichqoncha yoki barmoq: panelni bosing.\nKlaviatura: Space yoki Enter.",
  start(root, ctx) {
    const ROUNDS = 5;
    let state = 'idle', times = [], goAt = 0, token = 0, best = U.best('reaction', null), lastMs = null, earlies = 0;

    root.append(U.el('style', { text: `
      @media (max-width:640px){.sb4{gap:6px}.sb4 .score{min-width:72px;padding:6px 8px}.sb4 .score b{font-size:18px}}
      .rx-panel{position:relative;width:min(92vw,560px);height:clamp(260px,48vw,340px);border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;cursor:pointer;padding:18px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;overflow:hidden;
        border:1px solid rgba(255,255,255,.12);box-shadow:0 16px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.15);transition:background .1s,box-shadow .2s;user-select:none}
      .rx-panel::after{content:"";position:absolute;inset:0;background:radial-gradient(80% 60% at 50% 0%,rgba(255,255,255,.16),transparent 70%);pointer-events:none}
      .rx-ic{width:clamp(52px,12vw,72px);height:clamp(52px,12vw,72px);display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);box-shadow:0 6px 18px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.25)}
      .rx-ic .icon svg{width:clamp(30px,7vw,42px);height:clamp(30px,7vw,42px);filter:drop-shadow(0 2px 4px rgba(0,0,0,.35))}
      .rx-go .rx-ic{background:rgba(255,255,255,.25);transform:scale(1.12)}
      .sblbl{display:inline-flex;align-items:center;gap:5px}
      .rx-big{font-size:clamp(30px,7vw,48px);font-weight:850;letter-spacing:-.02em;line-height:1.05;text-shadow:0 3px 12px rgba(0,0,0,.35)}
      .rx-small{font-size:16px;opacity:.9;max-width:380px}
      .rx-idle{background:linear-gradient(160deg,#2b3366,#1a1f44)}
      .rx-wait{background:linear-gradient(160deg,#d64545,#8e2121)}
      .rx-wait .rx-ic{animation:pulse 1s ease-in-out infinite}
      .rx-go{background:linear-gradient(160deg,#3ee08f,#1c9a5c);box-shadow:0 0 0 6px rgba(90,209,166,.35),0 0 60px rgba(90,209,166,.55)}
      .rx-early{background:linear-gradient(160deg,#c9862a,#7a4a12)}
      .rx-shown{background:linear-gradient(160deg,#3561c9,#1f3478)}
      .rx-done{background:linear-gradient(160deg,#5b3fb8,#2b1f66)}
      .rx-chips{display:flex;gap:6px;width:min(92vw,460px);justify-content:center;max-width:min(92vw,560px)}
      .rx-chip{flex:1;min-width:0;padding:7px 4px;border-radius:12px;background:var(--panel);border:1px solid var(--line);text-align:center;font-weight:800;font-variant-numeric:tabular-nums;font-size:15px;color:var(--dim)}
      .rx-chip small{display:block;font-size:10px;font-weight:600;color:var(--muted)}
      .rx-chip.fast{color:#5ad1a6;border-color:rgba(90,209,166,.5);background:rgba(90,209,166,.08)}
      .rx-chip.ok{color:#ffb547;border-color:rgba(255,181,71,.5);background:rgba(255,181,71,.08)}
      .rx-chip.slow{color:#ff6b6b;border-color:rgba(255,107,107,.5);background:rgba(255,107,107,.08)}
      .rx-chip.cur{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,181,71,.2)}
    ` }));

    const sb = U.scoreboard(); sb.classList.add('sb4');
    const ic = U.el('div', { class: 'rx-ic' }), big = U.el('div', { class: 'rx-big' }), small = U.el('div', { class: 'rx-small' });
    const btn = U.el('button', { class: 'btn primary lg', style: 'position:relative;z-index:1', onpointerdown: e => { e.stopPropagation(); }, onclick: e => { e.stopPropagation(); press(); } }, 'Boshlash');
    const panel = U.el('div', { class: 'rx-panel rx-idle', role: 'button', 'aria-label': 'Reaksiya paneli' }, [ic, big, small, btn]);
    const chips = U.el('div', { class: 'rx-chips' });
    const hint = U.el('div', { class: 'hint-text', text: 'Sichqoncha, barmoq yoki Space / Enter' });
    const lab = (i, t) => U.el('span', { class: 'sblbl' }, [U.icon(i), ' ' + t]);
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => { token++; times = []; ctx.sound('click'); show('idle', 'lu:zap', 'Reaksiya testi', "Panel yashil bo'lishi bilan bosing. 5 ta urinish.", 'Boshlash'); renderChips(); ctx.status('Boshlash uchun «Boshlash» ni bosing'); } }, [U.icon('lu:rotate-ccw'), " Yangi o'yin"]);
    root.append(U.el('div', { class: 'toolbar' }, [newBtn]), sb, panel, chips, hint);

    const avg = () => times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;
    const grade = ms => ms < 250 ? 'fast' : ms < 350 ? 'ok' : 'slow';
    const verdict = ms => ms < 200 ? 'Chaqmoqdek!' : ms < 250 ? 'Juda tez!' : ms < 300 ? 'Yaxshi natija' : ms < 400 ? "O'rtacha" : 'Mashq qiling';
    const vIcon = ms => ms < 250 ? 'lu:rocket' : ms < 350 ? 'lu:thumbs-up' : 'lu:snail';
    function board() {
      sb.set([
        { label: lab('lu:target', 'Urinish'), value: Math.min(times.length + (state === 'wait' || state === 'go' || state === 'early' ? 1 : 0), ROUNDS) + '/' + ROUNDS, cls: 'p3', active: state === 'wait' || state === 'go' },
        { label: lab('lu:gauge', "O'rtacha"), value: avg() != null ? avg() + ' ms' : '—', cls: 'p2' },
        { label: lab('lu:trophy', 'Rekord'), value: best != null ? best + ' ms' : '—', cls: 'p1' },
      ]);
    }
    function show(st, icon, a, b, button) {
      state = st; panel.className = 'rx-panel rx-' + st;
      ic.replaceChildren(U.icon(icon, { color: '#fff' })); big.textContent = a; small.textContent = b || '';
      btn.style.display = button ? '' : 'none'; if (button) btn.textContent = button;
      board();
    }
    function renderChips() {
      chips.innerHTML = '';
      for (let i = 0; i < ROUNDS; i++) {
        const t = times[i];
        chips.append(U.el('div', { class: 'rx-chip' + (t != null ? ' ' + grade(t) + (i === times.length - 1 ? ' pop' : '') : '') + (t == null && i === times.length && state !== 'idle' && state !== 'done' ? ' cur' : '') },
          [U.el('small', { text: '#' + (i + 1) + ' · ms' }), t != null ? String(t) : '—']));
      }
    }
    function arm() {
      const my = ++token;
      show('wait', 'lu:hand', 'Kuting…', "Yashil bo'lishi bilan bosing"); renderChips();
      ctx.status(`Urinish ${times.length + 1}/${ROUNDS}: yashilni kuting…`);
      ctx.after(() => { if (my !== token || state !== 'wait') return; goAt = performance.now(); show('go', 'lu:zap', 'BOSING!', ''); }, 1200 + Math.random() * 2800);
    }
    function press() {
      if (state === 'done' && performance.now() - goAt < 700) return;
      if (state === 'idle' || state === 'done') { times = []; lastMs = null; earlies = 0; ctx.sound('click'); arm(); return; }
      if (state === 'wait') {
        token++; earlies++; ctx.sound('error'); show('early', 'lu:octagon-alert', 'Juda erta!', 'Yashilni kuting. Qayta urinish uchun bosing.');
        panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
        ctx.status('Juda erta! Yashilni kuting.'); return;
      }
      if (state === 'early' || state === 'shown') { arm(); return; }
      if (state === 'go') {
        const ms = Math.round(performance.now() - goAt);
        times.push(ms); lastMs = ms; ctx.sound('pop');
        if (times.length >= ROUNDS) {
          const a = avg(), old = best;
          best = U.best('reaction', a, false);
          const rec = old != null && a < old;
          const stats = `eng tez: ${Math.min(...times)} ms · eng sekin: ${Math.max(...times)} ms · erta bosish: ${earlies}`;
          show('done', rec ? 'lu:trophy' : 'lu:timer', `${a} ms`, `${verdict(a)} · ${stats} · Rekord: ${best} ms`, "Qayta o'ynash");
          big.classList.add('pop');
          if (rec) { ctx.win(`Yangi rekord: ${a} ms! ${stats}`); ctx.toast('Yangi rekord!', 2000, 'lu:trophy'); }
          else ctx.done(`O'rtacha: ${a} ms (${verdict(a).toLowerCase()}) · ${stats}`, 'lu:timer');
        } else {
          show('shown', vIcon(ms), `${ms} ms`, `${verdict(ms)} · Keyingisi uchun bosing`);
          ctx.status(`Urinish ${times.length}/${ROUNDS}: ${ms} ms`);
        }
        renderChips(); return;
      }
    }
    panel.addEventListener('pointerdown', e => { e.preventDefault(); if (state !== 'idle' && state !== 'done') press(); });
    ctx.on(window, 'keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && (state === 'wait' || state === 'go')) { token++; show('early', 'lu:pause', 'Pauza', 'Davom etish uchun bosing'); } });
    show('idle', 'lu:zap', 'Reaksiya testi', "Panel yashil bo'lishi bilan bosing. 5 ta urinish.", 'Boshlash');
    renderChips();
    ctx.status(best != null ? `Rekord: ${best} ms — uni yangilang!` : 'Boshlash uchun «Boshlash» ni bosing');
  },
});
