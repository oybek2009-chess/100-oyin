GAMES.register({
  n: 76,
  id: 'color-memory',
  name: 'Rang xotirasi',
  cat: 'arkada',
  icon: 'gi:brainstorm',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="color-memory-bg" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#232a55"/><stop offset="1" stop-color="#0b0e1a"/></radialGradient><radialGradient id="color-memory-g" cx=".3" cy=".3" r="1"><stop offset="0" stop-color="#d9fff0"/><stop offset=".4" stop-color="#5ad1a6"/><stop offset="1" stop-color="#1d7a5a"/></radialGradient><radialGradient id="color-memory-r" cx=".7" cy=".3" r="1"><stop offset="0" stop-color="#ff8a8a"/><stop offset="1" stop-color="#6e1a24"/></radialGradient><radialGradient id="color-memory-y" cx=".3" cy=".7" r="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#7a5212"/></radialGradient><radialGradient id="color-memory-b" cx=".7" cy=".7" r="1"><stop offset="0" stop-color="#9cc0ff"/><stop offset="1" stop-color="#1e3c78"/></radialGradient><filter id="color-memory-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter></defs><rect width="320" height="200" fill="url(#color-memory-bg)"/><circle cx="160" cy="100" r="96" fill="none" stroke="#5ad1a6" stroke-opacity=".12" stroke-width="2"/><circle cx="160" cy="100" r="110" fill="none" stroke="#5ad1a6" stroke-opacity=".06" stroke-width="2"/><circle cx="126" cy="66" r="40" fill="#5ad1a6" filter="url(#color-memory-gl)" opacity=".85"/><circle cx="160" cy="100" r="84" fill="#151a33" stroke="#2c3566" stroke-width="3"/><path d="M154 94V26a74 74 0 0 0-68 68Z" fill="url(#color-memory-g)" stroke="#bff3df" stroke-width="2"/><path d="M166 94V26a74 74 0 0 1 68 68Z" fill="url(#color-memory-r)" opacity=".85"/><path d="M154 106v68a74 74 0 0 1-68-68Z" fill="url(#color-memory-y)" opacity=".85"/><path d="M166 106v68a74 74 0 0 0 68-68Z" fill="url(#color-memory-b)" opacity=".85"/><ellipse cx="122" cy="52" rx="18" ry="7" fill="#fff" opacity=".35" transform="rotate(-35 122 52)"/><circle cx="160" cy="100" r="28" fill="#0e1226" stroke="#3a4270" stroke-width="3"/><g fill="#5ad1a6"><circle cx="148" cy="100" r="3.5"/><circle cx="160" cy="100" r="3.5"/></g><circle cx="172" cy="100" r="3.5" fill="#3a4270"/><g fill="#5ad1a6" opacity=".9"><circle cx="40" cy="60" r="6"/><circle cx="272" cy="150" r="5" fill="#6ea8ff"/><circle cx="286" cy="52" r="5" fill="#ff6b6b"/><circle cx="34" cy="150" r="5" fill="#ffb547"/></g><path d="M30 92h22M268 100h22" stroke="#fff" stroke-opacity=".2" stroke-width="2" stroke-dasharray="3 5"/></svg>`,
  players: '1 kishi',
  desc: "Rangli tugmalar ketma-ketligini eslab qoling va takrorlang.",
  rules: "Kompyuter rangli tugmalarni birin-ketin yoritadi va har biri o'z ovozini chiqaradi.\nKetma-ketlik tugagach, xuddi shu tartibda tugmalarni bosing.\nHar to'g'ri takrordan so'ng ketma-ketlikka yana bitta rang qo'shiladi va tezlik biroz oshadi.\nBitta xato — o'yin tugaydi. Ochko — to'g'ri takrorlangan eng uzun ketma-ketlik.\nSichqoncha yoki barmoq: rangli tugmani bosing.\nKlaviatura: 1–4 yoki Q, W, A, S; Space yoki Enter — boshlash / qayta o'ynash.\nXato qilsangiz, qaysi rang kerak bo'lgani va o'rtacha bosish tezligingiz ko'rsatiladi.\n«Ovoz» tugmasi bilan o'yin ovozini o'chirish mumkin.",
  start(root, ctx) {
    const PADS = [
      { c1: '#3fcf86', c2: '#1d7a4c', on: '#9dffd0', glow: '#5ad1a6', f: 329.6, key: ['1', 'q'] },
      { c1: '#e25555', c2: '#8a2323', on: '#ffb0b0', glow: '#ff6b6b', f: 261.6, key: ['2', 'w'] },
      { c1: '#e8bf35', c2: '#8f7012', on: '#fff0a6', glow: '#ffd166', f: 220.0, key: ['3', 'a'] },
      { c1: '#4f83e8', c2: '#22438f', on: '#b5d0ff', glow: '#6ea8ff', f: 164.8, key: ['4', 's'] }];
    let state = 'idle', seq = [], pos = 0, token = 0, sound = true, ac = null, best = U.best('color-memory'), recordToast = false;
    let games = 0, inputStart = 0, inputTimes = [];

    root.append(U.el('style', { text: `
      .cm-con{position:relative;width:min(86vw,360px);aspect-ratio:1;border-radius:50%;padding:min(3.5vw,16px);display:grid;grid-template-columns:1fr 1fr;gap:min(3vw,12px);
        background:radial-gradient(circle at 50% 35%,#2a3160,#141833 70%);border:1px solid var(--line2);box-shadow:0 18px 44px rgba(0,0,0,.55),inset 0 2px 0 rgba(255,255,255,.08),inset 0 -8px 24px rgba(0,0,0,.4)}
      .cm-pad{position:relative;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:filter .08s,transform .08s,box-shadow .12s;filter:brightness(.78) saturate(.9);
        box-shadow:inset 0 3px 0 rgba(255,255,255,.25),inset 0 -6px 14px rgba(0,0,0,.35),0 4px 10px rgba(0,0,0,.4)}
      .cm-pad.lit{filter:brightness(1.25) saturate(1.1);transform:scale(.975)}
      .cm-pad span{position:absolute;font-size:13px;font-weight:800;color:rgba(0,0,0,.4)}
      @media (pointer:coarse){.cm-pad span,.cm-kh{display:none}}
      .cm-hub{position:absolute;left:50%;top:50%;width:38%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;
        background:radial-gradient(circle at 50% 30%,#2c3466,#121631);border:3px solid #0b0e1a;box-shadow:0 0 0 2px var(--line2),0 6px 16px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,255,255,.08)}
      .cm-hub b{font-size:clamp(28px,9vw,40px);font-weight:900;line-height:1;font-variant-numeric:tabular-nums}
      .cm-hub small{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-top:3px;text-align:center}
      .cm-con .overlay{border-radius:50%}
      .cm-hub b .icon svg{width:1em;height:1em}
      .sblbl{display:inline-flex;align-items:center;gap:5px}
      .cm-dots{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;max-width:min(86vw,360px);min-height:12px}
      .cm-dots i{width:10px;height:10px;border-radius:50%;background:var(--panel3);transition:background .15s}
      .cm-dots i.done{background:var(--accent2);box-shadow:0 0 6px var(--accent2)}
    ` }));

    const sb = U.scoreboard();
    const sndBtn = U.el('button', { class: 'btn sm', onclick: () => { sound = !sound; sndBtn.replaceChildren(U.icon(sound ? 'lu:volume-2' : 'lu:volume-x'), sound ? ' Ovoz' : ' Ovozsiz'); ctx.sound('click'); } }, [U.icon('lu:volume-2'), ' Ovoz']);
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); begin(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']);
    const lab = (i, t) => U.el('span', { class: 'sblbl' }, [U.icon(i), ' ' + t]);
    const ovl = (o, ic, col) => { const ov = U.overlay(con, o); ov.prepend(U.icon(ic, { size: 50, color: col })); return ov; };
    const hubNum = U.el('b', { text: '0' }), hubTxt = U.el('small', { text: 'Tayyor' });
    const con = U.el('div', { class: 'cm-con' });
    const radius = ['100% 14px 14px 14px', '14px 100% 14px 14px', '14px 14px 14px 100%', '14px 14px 100% 14px'];
    const lblPos = ['left:32%;top:32%', 'right:32%;top:32%', 'left:32%;bottom:32%', 'right:32%;bottom:32%'];
    const pads = PADS.map((p, i) => {
      const el = U.el('div', { class: 'cm-pad', 'aria-label': 'rang ' + (i + 1), style: `border-radius:${radius[i]};background:radial-gradient(circle at ${i % 2 ? '30%' : '70%'} ${i < 2 ? '75%' : '25%'},${p.c1},${p.c2})` }, [U.el('span', { style: lblPos[i], text: (i + 1) + ' · ' + p.key[1].toUpperCase() })]);
      el.addEventListener('pointerdown', e => { e.preventDefault(); press(i); });
      con.append(el); return el;
    });
    con.append(U.el('div', { class: 'cm-hub' }, [hubNum, hubTxt]));
    const dots = U.el('div', { class: 'cm-dots' });
    root.append(U.el('div', { class: 'toolbar' }, [sndBtn, newBtn]), sb, con, dots, U.el('div', { class: 'hint-text cm-kh', text: 'Klaviatura: 1–4 yoki Q W A S' }));

    function board() {
      sb.set([
        { label: lab('lu:list-ordered', 'Qadam'), value: seq.length || '—', cls: 'p3', active: state === 'input' },
        { label: lab('lu:target', 'Ochko'), value: Math.max(0, seq.length - (state === 'over' || state === 'show' || state === 'input' ? 1 : 0)), cls: 'p2' },
        { label: lab('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
    }
    function renderDots() {
      dots.innerHTML = '';
      if (state !== 'input' && state !== 'show') return;
      for (let k = 0; k < seq.length; k++) dots.append(U.el('i', { class: state === 'input' && k < pos ? 'done' : '' }));
    }
    function hub(n, t) { if (typeof n === 'string' && n.startsWith('lu:')) hubNum.replaceChildren(U.icon(n, { color: n === 'lu:check' ? '#5ad1a6' : '#ff6b6b' })); else hubNum.textContent = n; hubTxt.textContent = t; hubNum.classList.remove('pop'); void hubNum.offsetWidth; hubNum.classList.add('pop'); }
    function beep(f, dur, type = 'sine') {
      if (!sound || U.muted) return;
      try {
        if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); }
        if (ac.state === 'suspended') ac.resume();
        const o = ac.createOscillator(), gn = ac.createGain();
        o.type = type; o.frequency.value = f; o.connect(gn); gn.connect(ac.destination);
        const t = ac.currentTime; gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.22, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur / 1000);
        o.start(t); o.stop(t + dur / 1000 + 0.05);
      } catch (_) { }
    }
    function light(i, ms) {
      const el = pads[i];
      el.classList.add('lit'); el.style.boxShadow = `0 0 34px ${PADS[i].glow},0 0 0 3px ${PADS[i].on} inset`;
      beep(PADS[i].f, ms);
      ctx.after(() => { el.classList.remove('lit'); el.style.boxShadow = ''; }, ms);
    }
    const stepMs = () => Math.max(220, 560 - seq.length * 22);
    function playSeq() {
      state = 'show'; pos = 0; const my = ++token;
      hub(seq.length, 'Kuzating'); board(); renderDots();
      ctx.status(`Diqqat! ${seq.length} ta rangni eslab qoling`);
      const ms = stepMs();
      seq.forEach((p, k) => ctx.after(() => { if (my === token) light(p, ms * 0.75); }, 600 + k * ms));
      ctx.after(() => { if (my === token && state === 'show') { state = 'input'; inputStart = performance.now(); hubTxt.textContent = 'Takrorlang'; board(); renderDots(); ctx.status(`Sizning navbatingiz — ${seq.length} ta rangni takrorlang!`); } }, 600 + seq.length * ms);
    }
    function begin() {
      con.querySelectorAll('.overlay').forEach(o => o.remove());
      seq = [U.rand(4)]; recordToast = false; inputTimes = []; games++; ctx.sound('click');
      playSeq();
    }
    function press(i) {
      if (state !== 'input') return;
      light(i, 220);
      if (seq[pos] !== i) {
        state = 'over'; token++;
        const sc = seq.length - 1, old = best;
        if (sc > 0) best = U.best('color-memory', sc);
        const rec = sc > 0 && (old == null || sc > old);
        pads[seq[pos]].classList.add('lit'); ctx.after(() => pads.forEach(p => p.classList.remove('lit')), 700);
        con.classList.remove('shake'); void con.offsetWidth; con.classList.add('shake');
        beep(110, 500, 'sawtooth');
        hub('lu:x', 'Xato'); board(); renderDots();
        const NAMES = ['yashil', 'qizil', 'sariq', "ko'k"];
        const avg = inputTimes.length ? (inputTimes.reduce((a, b) => a + b, 0) / inputTimes.length / 1000).toFixed(2) : null;
        const detail = `${pos + 1}-qadamda ${NAMES[seq[pos]]} kerak edi, siz ${NAMES[i]}ni bosdingiz`;
        if (rec) ctx.win(`Yangi rekord: ${sc}! ${detail}.`); else ctx.done(`O'yin tugadi. Ochko: ${sc}. ${detail}.`, 'lu:flag');
        const g0 = games;
        ctx.after(() => { if (g0 === games && state === 'over') ovl({ title: rec ? 'Yangi rekord!' : "O'yin tugadi", big: sc, text: `Rekord: ${best ?? '—'}` + (avg ? ` · O'rtacha bosish: ${avg} s` : ''), button: "Qayta o'ynash", onClick: begin }, rec ? 'gi:trophy' : 'gi:brainstorm', rec ? '#ffd166' : '#b48cff'); }, 800);
        return;
      }
      inputTimes.push(performance.now() - inputStart); inputStart = performance.now();
      pos++; renderDots();
      if (pos >= seq.length) {
        state = 'show'; hub('lu:check', "To'g'ri!"); ctx.sound('coin'); ctx.status(`To'g'ri! Endi ${seq.length + 1} ta rang bo'ladi`);
        if (best != null && seq.length > best && !recordToast) { recordToast = true; ctx.toast('Yangi rekord!'); }
        seq.push(U.rand(4)); board();
        const my = token; // a new game started meanwhile must not get a second replay
        ctx.after(() => { if (my === token && state === 'show') playSeq(); }, 650);
      }
    }
    ctx.on(window, 'keydown', e => {
      const k = e.key.toLowerCase(), i = PADS.findIndex(p => p.key.includes(k));
      if (i >= 0 && !e.repeat) { e.preventDefault(); press(i); }
      else if ((e.key === ' ' || e.key === 'Enter') && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
    });
    ctx.on(document, 'visibilitychange', () => {
      if (document.hidden && (state === 'show' || state === 'input')) {
        token++; state = 'pause';
        ovl({ title: 'Pauza', button: 'Davom etish', onClick: () => { con.querySelectorAll('.overlay').forEach(o => o.remove()); playSeq(); } }, 'lu:pause', '#6ea8ff');
      }
    });
    board();
    ovl({ title: 'Rang xotirasi', text: 'Ranglar tartibini eslab, takrorlang.', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: begin }, 'gi:brainstorm', '#b48cff');
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    return () => { try { ac && ac.close(); } catch (_) { } };
  },
});
