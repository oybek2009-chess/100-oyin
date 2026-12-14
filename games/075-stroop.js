GAMES.register({
  n: 75,
  id: 'stroop',
  name: "Rang-so'z",
  cat: 'arkada',
  icon: 'gi:palette',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="stroop-bg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#2a2152"/><stop offset="1" stop-color="#0d0f24"/></radialGradient><linearGradient id="stroop-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262d58"/><stop offset="1" stop-color="#171c3c"/></linearGradient><filter id="stroop-gl" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="320" height="200" fill="url(#stroop-bg)"/><g opacity=".35"><circle cx="30" cy="30" r="18" fill="#ff6b6b"/><circle cx="292" cy="40" r="14" fill="#6ea8ff"/><circle cx="20" cy="172" r="12" fill="#ffd166"/><circle cx="300" cy="170" r="16" fill="#5ad1a6"/></g><g transform="rotate(-6 160 80)"><rect x="70" y="26" width="180" height="104" rx="18" fill="url(#stroop-card)" stroke="#ffffff" stroke-opacity=".12" stroke-width="2"/><g filter="url(#stroop-gl)" opacity=".8"><path d="M98 52v42h22M132 52h24M144 52v42M168 94V52l14 22 14-22v42M210 52h20a10 10 0 0 1 0 20h-20Zm0 20v22" stroke="#5ad1a6" stroke-width="14" fill="none"/></g><path d="M98 52v42h22M132 52h24M144 52v42M168 94V52l14 22 14-22v42M210 52h20a10 10 0 0 1 0 20h-20Zm0 20v22" stroke="#5ad1a6" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(14 86)"><circle cx="240" cy="24" r="14" fill="#ff6b6b" opacity=".85"/><path d="M233 17l14 14M247 17l-14 14" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g><g stroke="#fff" stroke-opacity=".15" stroke-width="2"><rect x="18" y="150" width="50" height="34" rx="10" fill="#1e2546"/><rect x="78" y="150" width="50" height="34" rx="10" fill="#1e2546"/><rect x="138" y="150" width="50" height="34" rx="10" fill="#1a4a3c" stroke="#5ad1a6" stroke-opacity="1"/><rect x="198" y="150" width="50" height="34" rx="10" fill="#1e2546"/><rect x="258" y="150" width="50" height="34" rx="10" fill="#1e2546"/></g><circle cx="43" cy="167" r="8" fill="#ff6b6b"/><circle cx="103" cy="167" r="8" fill="#6ea8ff"/><circle cx="163" cy="167" r="10" fill="#5ad1a6" filter="url(#stroop-gl)"/><circle cx="163" cy="167" r="8" fill="#5ad1a6"/><circle cx="223" cy="167" r="8" fill="#ffd166"/><circle cx="283" cy="167" r="8" fill="#b48cff"/><path d="M178 140l-10 10 10 2" stroke="#9ff0cf" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/></svg>`,
  players: '1 kishi',
  desc: "So'z qaysi rangda yozilganini tanlang — ma'nosiga aldanmang!",
  rules: "Ekranda rang nomi chiqadi, lekin u boshqa rangda bo'yalgan bo'lishi mumkin.\nSo'zning MA'NOSINI emas, uning qaysi RANGDA yozilganini tanlang.\nTo'g'ri javob +1 ochko, xato −1 (ochko 0 dan pastga tushmaydi).\nKetma-ket 5 ta to'g'ri javob — seriya bonusi +1.\nO'yin 30 soniya davom etadi.\nSichqoncha yoki barmoq: rang tugmasini bosing.\nKlaviatura: 1–5 raqamlari; Space — boshlash.",
  start(root, ctx) {
    const DUR = 30;
    const C = [
      { n: 'QIZIL', c: '#ff4d4d' }, { n: 'YASHIL', c: '#3fcf6e' }, { n: "KO'K", c: '#4d8dff' },
      { n: 'SARIQ', c: '#ffd93d' }, { n: 'BINAFSHA', c: '#b46bff' }];
    let state = 'idle', score = 0, right = 0, wrong = 0, streak = 0, left = DUR, cur = null, best = U.best('stroop'), recordToast = false, bestStreak = 0;

    root.append(U.el('style', { text: `
      .st-card{position:relative;width:min(92vw,520px);min-height:270px;border-radius:24px;padding:22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
        background:radial-gradient(120% 90% at 50% 0%,#2a3160,#171b38 70%);border:1px solid var(--line2);box-shadow:0 16px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08);transition:box-shadow .15s,border-color .15s}
      .st-card.good{border-color:#5ad1a6;box-shadow:0 0 0 3px rgba(90,209,166,.35),0 16px 40px rgba(0,0,0,.45)}
      .st-card.bad{border-color:#ff6b6b;box-shadow:0 0 0 3px rgba(255,107,107,.35),0 16px 40px rgba(0,0,0,.45)}
      .st-q{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
      .st-word{font-size:clamp(44px,13vw,76px);font-weight:900;letter-spacing:.04em;line-height:1.05;min-height:1.1em}
      .st-word.pop{animation:pop .22s var(--ease) both}
      .st-streak{font-size:14px;font-weight:700;color:#ffd166;min-height:20px;display:inline-flex;align-items:center;gap:5px}
      .st-q{display:inline-flex;align-items:center;gap:6px}
      .sblbl{display:inline-flex;align-items:center;gap:5px}
      .st-ch{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;width:min(92vw,520px)}
      .st-ch .choice{grid-column:span 2;display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px;padding:12px 6px;touch-action:manipulation}
      .st-ch .choice:nth-child(4){grid-column:2/span 2}
      .st-ch .choice i{flex:none;width:14px;height:14px;border-radius:50%;box-shadow:0 0 8px currentColor}
      .st-ch .choice kbd{font:inherit;font-size:11px;color:var(--dim);border:1px solid var(--line2);border-radius:5px;padding:0 5px}
      @media (pointer:coarse){.st-ch .choice kbd{display:none}}
    ` }));

    const sb = U.scoreboard();
    const bar = U.el('div', { class: 'bar', style: 'max-width:min(92vw,520px)' }, [U.el('i', { style: 'width:100%' })]);
    const word = U.el('div', { class: 'st-word' });
    const streakEl = U.el('div', { class: 'st-streak' });
    const card = U.el('div', { class: 'st-card' }, [U.el('div', { class: 'st-q' }, [U.icon('lu:eye'), ' Bu so\'z qaysi rangda?']), word, streakEl]);
    const lab = (i, t) => U.el('span', { class: 'sblbl' }, [U.icon(i), ' ' + t]);
    const ovl = (o, ic, col) => { const ov = U.overlay(card, o); ov.prepend(U.icon(ic, { size: 54, color: col })); return ov; };
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => { if (state === 'play') pause(); else if (state === 'pause') resume(); } }, [U.icon('lu:pause'), ' Pauza']);
    const setPause = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => begin() }, [U.icon('lu:rotate-ccw'), " Yangi o'yin"]);
    const choices = U.el('div', { class: 'st-ch' });
    const btnEls = C.map((c, i) => {
      const b = U.el('button', { class: 'choice', onclick: () => answer(i) }, [U.el('i', { style: `background:${c.c};color:${c.c}` }), c.n, U.el('kbd', { text: i + 1 })]);
      choices.append(b); return b;
    });
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, newBtn]), sb, bar, card, choices, U.el('div', { class: 'hint-text', text: "Ma'nosiga emas — rangiga qarang!" }));

    function board() {
      sb.set([
        { label: lab('lu:target', 'Ochko'), value: score, cls: 'p2', active: state === 'play' },
        { label: lab('lu:timer', 'Vaqt'), value: Math.ceil(left) + ' s' },
        { label: lab('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
      bar.firstChild.style.width = (left / DUR * 100) + '%';
      bar.classList.toggle('warn', left <= 8);
    }
    function next() {
      let w = U.rand(C.length), ink = U.rand(C.length);
      if (Math.random() < 0.8) while (ink === w) ink = U.rand(C.length);
      if (cur && ink === cur.ink && w === cur.w) w = (w + 1 + U.rand(C.length - 1)) % C.length;
      cur = { w, ink };
      word.textContent = C[w].n; word.style.color = C[ink].c; word.style.textShadow = `0 0 24px ${C[ink].c}66, 0 4px 10px rgba(0,0,0,.4)`;
      word.classList.remove('pop'); void word.offsetWidth; word.classList.add('pop');
    }
    function begin() {
      score = 0; right = 0; wrong = 0; streak = 0; bestStreak = 0; left = DUR; cur = null; recordToast = false; state = 'play';
      card.querySelectorAll('.overlay').forEach(o => o.remove());
      streakEl.textContent = ''; next(); board(); ctx.sound('click'); ctx.status('Rangni tanlang!'); setPause(false);
    }
    function flash(b, cls) {
      card.classList.remove('good', 'bad'); void card.offsetWidth; card.classList.add(cls);
      b.classList.add(cls); setTimeout(() => { b.classList.remove(cls); card.classList.remove(cls); }, 220);
    }
    function answer(i) {
      if (state !== 'play') return;
      if (i === cur.ink) {
        right++; streak++; score++; bestStreak = Math.max(bestStreak, streak);
        let bonus = streak % 5 === 0;
        if (bonus) score++;
        flash(btnEls[i], 'good'); ctx.sound(bonus ? 'coin' : 'pop');
        streakEl.replaceChildren(...(streak >= 2 ? [U.icon('lu:flame', { color: '#ff9a3a' }), `Seriya: ${streak}` + (bonus ? ' · +1 bonus!' : '')] : []));
        if (best != null && score > best && !recordToast) { recordToast = true; ctx.toast('Yangi rekord!'); }
      } else {
        score = Math.max(0, score - 1); wrong++; streak = 0; streakEl.textContent = '';
        flash(btnEls[i], 'bad'); ctx.sound('error');
        card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      }
      next(); board();
    }
    function end() {
      state = 'over';
      const old = best; if (score > 0) best = U.best('stroop', score);
      const rec = old != null && score > old;
      board();
      const accp = right + wrong ? Math.round(right / (right + wrong) * 100) : 0;
      const per = right + wrong ? (DUR / (right + wrong)).toFixed(2) : '—';
      const stats = `to'g'ri: ${right} · xato: ${wrong} · aniqlik: ${accp}% · eng uzun seriya: ${bestStreak} · o'rtacha ${per} s/javob`;
      if (rec) ctx.win(`Yangi rekord: ${score}! ${stats}`); else ctx.done(`Vaqt tugadi! Ochko: ${score} · ${stats}`, 'lu:alarm-clock');
      ovl({ title: rec ? 'Yangi rekord!' : 'Vaqt tugadi!', big: score, text: `${stats} · Rekord: ${best ?? '—'}`, button: "Qayta o'ynash", onClick: begin }, rec ? 'gi:trophy' : 'gi:alarm-clock', rec ? '#ffd166' : '#6ea8ff');
    }
    function pause() {
      if (state !== 'play') return;
      state = 'pause';
      setPause(true);
      ovl({ title: 'Pauza', text: "O'yin to'xtatildi.", button: 'Davom etish', onClick: resume }, 'lu:pause', '#6ea8ff');
    }
    function resume() { if (state !== 'pause') return; state = 'play'; setPause(false); card.querySelectorAll('.overlay').forEach(o => o.remove()); next(); }
    ctx.on(window, 'keydown', e => {
      const k = +e.key;
      if (k >= 1 && k <= C.length) { e.preventDefault(); answer(k - 1); }
      else if ((e.key === ' ' || e.key === 'Enter') && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden) pause(); });
    ctx.loop(dt => {
      if (state !== 'play') return;
      const prev = Math.ceil(left); left -= dt;
      if (left <= 0) { left = 0; end(); return; }
      if (Math.ceil(left) !== prev) { board(); if (left <= 5) ctx.sound('tick'); }
    });
    word.textContent = "RANG-SO'Z"; word.style.color = '#ffb547';
    board();
    ovl({ title: "Rang-so'z", text: "So'z qaysi RANGDA yozilganini tanlang. 30 soniya!", big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: begin }, 'gi:palette', '#ff6b9a');
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
  },
});
