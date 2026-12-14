GAMES.register({
  n: 66,
  id: 'whack',
  name: "Ko'rsichqonni ur",
  cat: 'arkada',
  icon: 'gi:flat-hammer',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="whack-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3a5c"/><stop offset="1" stop-color="#2c6a4a"/></linearGradient><linearGradient id="whack-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fbf6a"/><stop offset="1" stop-color="#1f6b3c"/></linearGradient><radialGradient id="whack-hole" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#120a06"/><stop offset="1" stop-color="#4a2c18"/></radialGradient><radialGradient id="whack-mole" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#c08a5a"/><stop offset="1" stop-color="#6b4226"/></radialGradient><linearGradient id="whack-hd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd38a"/><stop offset="1" stop-color="#c97a12"/></linearGradient><filter id="whack-gl"><feGaussianBlur stdDeviation="4"/></filter></defs><rect width="320" height="200" fill="url(#whack-sky)"/><path d="M0 92Q80 70 160 86T320 80V200H0Z" fill="url(#whack-gr)"/><path d="M0 120Q90 108 170 122T320 116" stroke="#6fdc86" stroke-opacity=".25" stroke-width="2" fill="none"/><ellipse cx="60" cy="160" rx="36" ry="12" fill="url(#whack-hole)"/><ellipse cx="262" cy="160" rx="36" ry="12" fill="url(#whack-hole)"/><path d="M54 152q6-12 12 0" fill="#6b4226"/><circle cx="57" cy="150" r="1.5" fill="#111"/><circle cx="63" cy="150" r="1.5" fill="#111"/><ellipse cx="160" cy="150" rx="44" ry="14" fill="url(#whack-hole)"/><path d="M126 150V110a34 34 0 0 1 68 0v40Z" fill="url(#whack-mole)"/><ellipse cx="160" cy="124" rx="16" ry="12" fill="#e7c29a"/><circle cx="147" cy="104" r="6" fill="#fff"/><circle cx="173" cy="104" r="6" fill="#fff"/><path d="M143 101l8 6M151 101l-8 6M169 101l8 6M177 101l-8 6" stroke="#222" stroke-width="2"/><ellipse cx="160" cy="116" rx="6" ry="4.5" fill="#ff6b9a"/><path d="M154 126q6 5 12 0" stroke="#5a3020" stroke-width="2" fill="none"/><rect x="155" y="126" width="4" height="5" fill="#fff"/><rect x="161" y="126" width="4" height="5" fill="#fff"/><path d="M116 150a44 14 0 0 0 88 0" fill="none" stroke="#7a4b2a" stroke-width="5"/><g fill="#ffd166" filter="url(#whack-gl)" opacity=".8"><circle cx="160" cy="78" r="20"/></g><path d="M160 54l5 15 15-6-9 13 14 8-16 1 3 16-12-11-12 11 3-16-16-1 14-8-9-13 15 6Z" fill="#ffe08a" stroke="#ffb547" stroke-width="1.5"/><g transform="rotate(-28 220 60)"><rect x="196" y="58" width="96" height="10" rx="5" fill="#8a5a34"/><rect x="176" y="40" width="34" height="46" rx="8" fill="url(#whack-hd)" stroke="#8a4f10" stroke-width="2"/><rect x="180" y="44" width="8" height="38" rx="4" fill="#fff" opacity=".35"/></g><path d="M232 22q22 10 30 34M244 14q24 14 30 42" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#ffd166"><circle cx="128" cy="70" r="3"/><circle cx="196" cy="94" r="2.5"/><circle cx="120" cy="96" r="2"/></g></svg>`,
  players: '1 kishi',
  desc: "Inlardan chiqqan ko'rsichqonlarni 30 soniya ichida tez urib qoling.",
  rules: "Maydonda 9 ta in bor, ulardan ko'rsichqonlar chiqib-yashirinadi.\nOddiy (jigarrang) ko'rsichqon — +1 ochko.\nOltin ko'rsichqon — +3 ochko, lekin tezroq yashirinadi.\nQizil bomba — bossangiz −2 ochko va ekran silkinadi!\nVaqt o'tgan sari ular tezroq chiqib, tezroq yashirinadi. O'yin 30 soniya davom etadi.\nSichqoncha yoki barmoq: inni bosing.\nKlaviatura: 1–9 raqamlari (telefon tugmalari tartibida: 7-8-9 yuqori qator); Space — boshlash.",
  start(root, ctx) {
    const DUR = 30;
    let state = 'idle', score = 0, left = DUR, holes = null, spawnT, best = U.best('whack'), hits = 0, recordToast = false, bombs = 0, missed = 0, golds = 0, streak = 0, bestStreak = 0;

    root.append(U.el('style', { text: `
      .wk-field{position:relative;display:grid;grid-template-columns:repeat(3,min(24vw,118px));gap:min(3vw,14px);padding:min(4vw,22px);border-radius:22px;
        background:radial-gradient(120% 90% at 50% 0%,#4f9a4a,#2f6d34 55%,#21522a);border:1px solid #5fae5a;
        box-shadow:0 14px 34px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,255,255,.18),inset 0 -10px 30px rgba(0,0,0,.25)}
      .wk-field::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:.35;
        background:radial-gradient(circle at 20% 30%,#7cc46f 0 2px,transparent 3px),radial-gradient(circle at 70% 60%,#7cc46f 0 2px,transparent 3px),radial-gradient(circle at 45% 85%,#7cc46f 0 2px,transparent 3px);background-size:46px 46px}
      .wk-hole{position:relative;height:min(24vw,118px);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
      .wk-pit{position:absolute;left:6%;right:6%;bottom:4%;height:38%;border-radius:50%;background:radial-gradient(ellipse at 50% 35%,#0d0703 30%,#2b1a0c 62%,#5a3a1c 78%,#7a5229 100%);box-shadow:0 4px 0 #3c2711,inset 0 6px 10px rgba(0,0,0,.6)}
      .wk-lip{position:absolute;left:6%;right:6%;bottom:4%;height:38%;border-radius:50%;clip-path:inset(52% 0 0 0);z-index:2;pointer-events:none;background:radial-gradient(ellipse at 50% 35%,#0d0703 30%,#2b1a0c 62%,#5a3a1c 78%,#7a5229 100%);box-shadow:0 4px 0 #3c2711}
      .wk-clip{position:absolute;left:0;right:0;top:-30%;bottom:22%;overflow:hidden;border-radius:0 0 40% 40%/0 0 22% 22%}
      .wk-mole{position:absolute;left:50%;bottom:0;width:72%;aspect-ratio:1;display:grid;place-items:center;font-size:min(13vw,58px);line-height:1;transform:translate(-50%,105%);transition:transform .14s cubic-bezier(.3,1.5,.6,1);filter:drop-shadow(0 4px 4px rgba(0,0,0,.45))}
      .wk-mole .icon{display:block;width:88%;height:88%}.wk-mole .icon svg{width:100%;height:100%}
      .wk-face{position:relative;width:86%;aspect-ratio:1;border-radius:50% 50% 40% 40%;background:radial-gradient(circle at 38% 28%,#d9a06a,#9a6136 55%,#5e3519);box-shadow:inset 0 -6px 10px rgba(0,0,0,.35),inset 0 3px 4px rgba(255,255,255,.25)}
      .wk-face::before,.wk-face::after{content:"";position:absolute;top:2%;width:24%;height:24%;border-radius:50%;background:radial-gradient(circle,#e7a98a 35%,#8a5330 40%)}
      .wk-face::before{left:4%}.wk-face::after{right:4%}
      .wk-face .e{position:absolute;top:30%;width:19%;height:19%;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.4)}
      .wk-face .e::after{content:"";position:absolute;left:30%;top:30%;width:45%;height:45%;border-radius:50%;background:#16121a;box-shadow:1px -1px 0 1px rgba(255,255,255,.0)}
      .wk-face .e.l{left:24%}.wk-face .e.r{right:24%}
      .wk-face .sn{position:absolute;left:28%;right:28%;top:50%;height:30%;border-radius:50%;background:radial-gradient(circle at 50% 35%,#f4d6b4,#d6a77a)}
      .wk-face .n{position:absolute;left:41%;right:41%;top:49%;height:12%;border-radius:50%;background:radial-gradient(circle at 40% 30%,#ffb3c8,#e0577f)}
      .wk-face .t{position:absolute;left:43%;width:14%;top:74%;height:12%;background:#fff;border-radius:0 0 3px 3px;box-shadow:inset -1px 0 0 #ccc}
      .wk-mole.gold .wk-face{background:radial-gradient(circle at 38% 28%,#fff3b0,#ffc940 50%,#b07a10)}
      .wk-mole.gold .wk-face::before,.wk-mole.gold .wk-face::after{background:radial-gradient(circle,#ffe7a0 35%,#b07a10 40%)}
      .wk-mole.hit .wk-face .e::after{left:10%;top:44%;width:80%;height:12%;border-radius:2px;box-shadow:none;transform:rotate(45deg)}
      .wk-mole.hit .wk-face .e::before{content:"";position:absolute;left:10%;top:44%;width:80%;height:12%;border-radius:2px;background:#16121a;transform:rotate(-45deg)}
      .wk-ko{position:absolute;left:50%;top:-14%;width:60%;transform:translateX(-50%);color:#ffd166;filter:drop-shadow(0 0 6px rgba(255,209,102,.8));animation:spin 1s linear infinite}
      @keyframes spin{to{transform:translateX(-50%) rotate(360deg)}}
      .wk-ko svg{width:100%;height:auto}
      .wk-mole.bomb .icon{filter:drop-shadow(0 0 8px rgba(255,90,90,.9))}
      .wk-legend .wk-mole .wk-face{width:100%}.wk-legend .wk-mole .icon{width:100%;height:100%}
      .wk-mole.up{transform:translate(-50%,16%)}
      .wk-legend{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;font-size:13px;color:var(--muted);font-weight:600}
      .wk-legend>span{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;background:var(--panel);border:1px solid var(--line)}
      .sblbl{display:inline-flex;align-items:center;gap:5px}
      .wk-mole.gold{filter:drop-shadow(0 0 12px #ffd166) drop-shadow(0 4px 4px rgba(0,0,0,.45))}
      .wk-mole.bomb{filter:drop-shadow(0 0 10px rgba(255,107,107,.8))}
      .wk-mole.hit{transform:translate(-50%,30%) scale(.9);transition:transform .2s}
      .wk-num{position:absolute;right:6px;top:4px;font-size:11px;font-weight:800;color:rgba(255,255,255,.35);display:none}
      @media (pointer:fine){.wk-num{display:block}}
      .wk-pop{position:absolute;left:50%;top:10%;font-weight:900;font-size:24px;pointer-events:none;text-shadow:0 2px 6px rgba(0,0,0,.7);animation:wkPop .8s ease-out forwards;z-index:3}
      @keyframes wkPop{0%{transform:translate(-50%,0) scale(.6);opacity:0}20%{transform:translate(-50%,-8px) scale(1.2);opacity:1}100%{transform:translate(-50%,-48px) scale(1);opacity:0}}
      .wk-ring{position:absolute;left:50%;top:45%;width:20px;height:20px;margin:-10px;border-radius:50%;border:3px solid #ffd166;pointer-events:none;animation:wkRing .4s ease-out forwards;z-index:2}
      @keyframes wkRing{to{transform:scale(4.5);opacity:0}}
    ` }));

    const sb = U.scoreboard();
    const bar = U.el('div', { class: 'bar', style: 'max-width:min(92vw,420px)' }, [U.el('i', { style: 'width:100%' })]);
    const field = U.el('div', { class: 'wk-field' });
    const ICO = { mole: ['gi:mole', '#b07a4c'], gold: ['gi:mole', '#ffc940'], bomb: ['gi:unlit-bomb', '#ff5a5a'], hitm: ['gi:knocked-out-stars', '#ffd166'], hitb: ['gi:bright-explosion', '#ff8a3a'] };
    const FACE = '<div class="wk-face"><i class="e l"></i><i class="e r"></i><i class="sn"></i><i class="n"></i><i class="t"></i></div>';
    const svgOf = k => k === 'mole' || k === 'gold' ? FACE : k === 'hitm' ? FACE + '<span class="wk-ko">' + U.iconSVG('gi:knocked-out-stars') + '</span>' : '<span class="icon">' + U.iconSVG(ICO[k][0], { color: ICO[k][1] }) + '</span>';
    const mini = k => { const e = U.el('span', { class: 'wk-mole up ' + k, style: 'position:static;transform:none;width:22px;display:inline-grid' }); e.innerHTML = svgOf(k); return e; };
    const lab = (ic, t) => U.el('span', { class: 'sblbl' }, [U.icon(ic), ' ' + t]);
    const hint = U.el('div', { class: 'wk-legend' }, [
      U.el('span', {}, [mini('mole'), '+1']),
      U.el('span', {}, [mini('gold'), '+3']),
      U.el('span', {}, [U.icon(ICO.bomb[0], { size: 18, color: ICO.bomb[1] }), '−2'])]);
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => { if (state === 'play') pause(); else if (state === 'pause') resume(); } }, [U.icon('lu:pause'), ' Pauza']);
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); begin(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']);
    const ovl = (o, ic, col) => { const ov = U.overlay(field, o); ov.prepend(U.icon(ic, { size: 54, color: col })); return ov; };
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, newBtn]), sb, bar, field, hint);

    const cells = [];
    const keyOf = [7, 8, 9, 4, 5, 6, 1, 2, 3];
    for (let i = 0; i < 9; i++) {
      const mole = U.el('div', { class: 'wk-mole' });
      const c = U.el('div', { class: 'wk-hole', 'aria-label': 'in ' + keyOf[i] }, [U.el('div', { class: 'wk-pit' }), U.el('div', { class: 'wk-clip' }, [mole]), U.el('div', { class: 'wk-lip' }), U.el('span', { class: 'wk-num', text: keyOf[i] })]);
      c.addEventListener('pointerdown', e => { e.preventDefault(); whack(i); });
      field.append(c); cells.push({ c, mole });
    }

    function board() {
      sb.set([
        { label: lab('lu:target', 'Ochko'), value: score, cls: 'p2', active: state === 'play' },
        { label: lab('lu:timer', 'Vaqt'), value: Math.ceil(left) + ' s' },
        { label: lab('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
      bar.firstChild.style.width = (left / DUR * 100) + '%';
      bar.classList.toggle('warn', left <= 8);
    }
    function startPanel() {
      ovl({ title: "Ko'rsichqonni ur", text: '30 soniyada iloji boricha ko\'p ko\'rsichqon uring. Bombadan saqlaning!', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: begin }, 'gi:flat-hammer', '#ffb547');
    }
    function begin() {
      score = 0; hits = 0; bombs = 0; missed = 0; golds = 0; streak = 0; bestStreak = 0; left = DUR; spawnT = 0.5; recordToast = false;
      holes = Array.from({ length: 9 }, () => ({ kind: null, t: 0, hit: false }));
      state = 'play'; field.querySelectorAll('.overlay').forEach(o => o.remove());
      ctx.status('Uring!'); pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); ctx.sound('click'); render(); board();
    }
    function popText(i, txt, col) {
      const p = U.el('div', { class: 'wk-pop', style: 'color:' + col, text: txt });
      cells[i].c.append(p); setTimeout(() => p.remove(), 850);
    }
    function whack(i) {
      if (state !== 'play') return;
      const h = holes[i];
      if (!h.kind || h.hit) return;
      h.hit = true; h.t = Math.min(h.t, 0.3);
      if (h.kind === 'bomb') {
        score = Math.max(0, score - 2); bombs++; streak = 0; ctx.sound('error'); popText(i, '−2', '#ff6b6b');
        field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake');
      } else {
        const pts = h.kind === 'gold' ? 3 : 1; score += pts; hits++; if (h.kind === 'gold') golds++; streak++; bestStreak = Math.max(bestStreak, streak);
        if (streak > 0 && streak % 10 === 0) ctx.toast(streak + ' ta ketma-ket!', 1200, 'lu:zap');
        ctx.sound(h.kind === 'gold' ? 'coin' : 'pop'); popText(i, '+' + pts, h.kind === 'gold' ? '#ffd166' : '#b8f5df');
        const r = U.el('div', { class: 'wk-ring', style: h.kind === 'gold' ? '' : 'border-color:#fff' }); cells[i].c.append(r); setTimeout(() => r.remove(), 420);
        if (best != null && score > best && !recordToast) { recordToast = true; ctx.toast('Yangi rekord!'); }
      }
      render(); board();
    }
    function render() {
      holes && holes.forEach((h, i) => {
        const m = cells[i].mole;
        const k = h.hit ? (h.kind === 'bomb' ? 'hitb' : 'hitm') : h.kind;
        if (k && m.dataset.k !== k) { m.dataset.k = k; m.innerHTML = svgOf(k); }
        m.className = 'wk-mole' + (h.kind ? ' up ' + h.kind : '') + (h.hit ? ' hit' : '');
      });
    }
    function end() {
      state = 'over';
      holes.forEach(h => { h.kind = null; h.hit = false; }); render();
      const old = best; if (score > 0) best = U.best('whack', score);
      const rec = old != null && score > old;
      const acc = hits + missed ? Math.round(hits / (hits + missed) * 100) : 0;
      const stats = `urilgan: ${hits} (oltin: ${golds}) · qochgan: ${missed} · bomba: ${bombs} · seriya: ${bestStreak} · aniqlik: ${acc}%`;
      board();
      if (rec) ctx.win('Yangi rekord: ' + score + '! ' + stats); else ctx.done('Vaqt tugadi! Ochko: ' + score + ' · ' + stats, 'lu:alarm-clock');
      ovl({ title: rec ? 'Yangi rekord!' : 'Vaqt tugadi!', big: score, text: stats + ' · Rekord: ' + (best ?? '—'), button: 'Qayta o\'ynash', onClick: begin }, rec ? 'gi:trophy' : 'gi:alarm-clock', rec ? '#ffd166' : '#6ea8ff');
    }
    function pause() {
      if (state !== 'play') return;
      state = 'pause'; pauseBtn.replaceChildren(U.icon('lu:play'), ' Davom');
      ovl({ title: 'Pauza', text: 'O\'yin to\'xtatildi.', button: 'Davom etish', onClick: resume }, 'lu:pause', '#6ea8ff');
    }
    function resume() { if (state !== 'pause') return; state = 'play'; pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); field.querySelectorAll('.overlay').forEach(o => o.remove()); }
    ctx.on(window, 'keydown', e => {
      const map = { '7': 0, '8': 1, '9': 2, '4': 3, '5': 4, '6': 5, '1': 6, '2': 7, '3': 8 };
      if (map[e.key] != null) { e.preventDefault(); whack(map[e.key]); }
      else if ((e.key === ' ' || e.key === 'Enter') && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden) pause(); });
    ctx.loop(dt => {
      if (state !== 'play') return;
      const sec = Math.ceil(left);
      left -= dt;
      if (left <= 0) { left = 0; board(); end(); return; }
      if (Math.ceil(left) !== sec) { board(); if (left <= 5) ctx.sound('tick'); }
      const prog = 1 - left / DUR;
      let changed = false;
      for (const h of holes) if (h.kind) { h.t -= dt; if (h.t <= 0) { if (!h.hit && h.kind !== 'bomb') { missed++; streak = 0; } h.kind = null; h.hit = false; changed = true; } }
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = 0.75 - prog * 0.4 + Math.random() * 0.2;
        const free = holes.map((h, i) => h.kind ? -1 : i).filter(i => i >= 0);
        const nSpawn = prog > 0.5 && Math.random() < 0.4 ? 2 : 1;
        for (let k = 0; k < nSpawn && free.length; k++) {
          const i = free.splice(U.rand(free.length), 1)[0], r = Math.random();
          holes[i] = { kind: r < 0.12 ? 'bomb' : r < 0.2 ? 'gold' : 'mole', t: (1.15 - prog * 0.5) * (r >= 0.12 && r < 0.2 ? 0.7 : 1), hit: false };
        }
        changed = true;
      }
      if (changed) render();
    });
    board(); startPanel();
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
  },
});
