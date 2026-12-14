GAMES.register({
  n: 27,
  id: 'hanoi',
  name: 'Xanoy minorasi',
  cat: 'boshqotirma',
  icon: 'gi:stone-tower',
  players: '1 kishi',
  desc: `Disklarni chap ustundan o'ng ustunga eng kam yurishda o'tkazing.`,
  rules: `Barcha disklarni chap ustundan o'ng ustunga o'tkazing.
Bir vaqtda faqat bitta — eng yuqoridagi diskni ko'chirish mumkin.
Katta diskni kichik disk ustiga qo'yish mumkin emas.
Ustunni bosing — yuqori disk ko'tariladi; so'ng boshqa ustunni bosing — disk o'sha yerga tushadi. Shu ustunni qayta bosish — tanlovni bekor qilish.
«Bekor» oxirgi yurishni qaytaradi (yurishlar soni ham kamayadi).
«Maslahat» istalgan holatdan eng qisqa yechimning keyingi yurishini ko'rsatadi (maslahat olinsa, rekord saqlanmaydi).
Klaviatura: 1, 2, 3 — ustunlar, H — maslahat, Ctrl+Z — bekor qilish.
Eng kam yurishlar soni: 2ⁿ − 1. Shunga erishsangiz — mukammal natija! «Ko'rsatish» tugmasi optimal yechimni namoyish qiladi.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs><radialGradient id="hanoi-bg" cx="50%" cy="20%" r="85%"><stop offset="0" stop-color="#3a2a4a"/><stop offset="1" stop-color="#0c0e1f"/></radialGradient> <linearGradient id="hanoi-rod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4423"/><stop offset=".45" stop-color="#e0a96d"/><stop offset="1" stop-color="#7a4b22"/></linearGradient> <linearGradient id="hanoi-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#6e421c"/></linearGradient> <linearGradient id="hanoi-d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a9a"/><stop offset="1" stop-color="#c0303c"/></linearGradient> <linearGradient id="hanoi-d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#d9741a"/></linearGradient> <linearGradient id="hanoi-d3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff09a"/><stop offset="1" stop-color="#d0a612"/></linearGradient> <linearGradient id="hanoi-d4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9af0c0"/><stop offset="1" stop-color="#22935f"/></linearGradient> <linearGradient id="hanoi-d5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8ccff"/><stop offset="1" stop-color="#2f62c8"/></linearGradient> <radialGradient id="hanoi-spot" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#ffd28a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd28a" stop-opacity="0"/></radialGradient></defs> <rect width="320" height="200" fill="url(#hanoi-bg)"/> <path d="M60 0h200l60 200H0z" fill="url(#hanoi-spot)"/> <rect x="68" y="40" width="10" height="130" rx="5" fill="url(#hanoi-rod)"/><rect x="155" y="40" width="10" height="130" rx="5" fill="url(#hanoi-rod)"/><rect x="242" y="40" width="10" height="130" rx="5" fill="url(#hanoi-rod)"/> <rect x="14" y="166" width="292" height="18" rx="5" fill="url(#hanoi-base)"/><rect x="14" y="166" width="292" height="3" rx="1.5" fill="#fff" opacity=".3"/> <g stroke="#000" stroke-opacity=".2"> <rect x="25" y="148" width="96" height="18" rx="9" fill="url(#hanoi-d5)"/> <rect x="33" y="130" width="80" height="18" rx="9" fill="url(#hanoi-d4)"/> <rect x="210" y="148" width="74" height="18" rx="9" fill="url(#hanoi-d3)"/> <rect x="134" y="148" width="54" height="18" rx="9" fill="url(#hanoi-d2)"/> <rect x="141" y="60" width="40" height="18" rx="9" fill="url(#hanoi-d1)"/> </g> <g fill="#fff" opacity=".4"><rect x="35" y="151" width="76" height="3" rx="1.5"/><rect x="43" y="133" width="60" height="3" rx="1.5"/><rect x="220" y="151" width="54" height="3" rx="1.5"/><rect x="142" y="151" width="38" height="3" rx="1.5"/><rect x="148" y="63" width="26" height="3" rx="1.5"/></g> <path d="M190 66q30-20 52-6" stroke="#ffd28a" stroke-width="2.5" fill="none" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M238 54l5 7-8 2" stroke="#ffd28a" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/> <ellipse cx="161" cy="90" rx="22" ry="3" fill="#000" opacity=".25"/> </svg>`,
  start(root, ctx) {
    let D = 4, pegs, sel, moves, done, secs, started, hist, demo = null, gid = 0, hints = 0, tip = null;
    const HUES = [[0, 85, 62], [28, 95, 58], [48, 95, 58], [140, 55, 50], [175, 60, 48], [210, 85, 62], [265, 75, 68], [320, 75, 66]];
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}@media (max-width:520px){.sbl .icon{display:none}}
      .hn{position:relative;width:min(100%,600px);border-radius:20px;padding:14px 10px 0;background:radial-gradient(ellipse at 50% 0%,rgba(255,200,120,.10),transparent 60%),linear-gradient(180deg,#191e3c,#11142a);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:manipulation;overflow:hidden}
      .hn-area{position:relative}
      .hn-col{position:absolute;top:0;bottom:0;cursor:pointer;border-radius:14px;transition:background .15s}
      .hn-col:hover{background:rgba(255,255,255,.035)}
      .hn-col.sel{background:rgba(255,181,71,.07)}
      .hn-col.ok{background:rgba(90,209,166,.07)}
      .hn-col.tf{background:rgba(255,181,71,.10);box-shadow:inset 0 0 0 2px rgba(255,181,71,.45)}
      .hn-col.tt{background:rgba(90,209,166,.10);box-shadow:inset 0 0 0 2px rgba(90,209,166,.55);animation:pulse 1s ease-in-out infinite}
      .hn-col.no{animation:hnNo .35s ease}
      @keyframes hnNo{30%{background:rgba(255,107,107,.18)}}
      .hn-rod{position:absolute;bottom:0;width:14px;margin-left:-7px;border-radius:7px 7px 0 0;background:linear-gradient(90deg,#6b4423,#c48a52 40%,#e0a96d 55%,#8a5a2e);box-shadow:0 0 8px rgba(0,0,0,.4)}
      .hn-rod::before{content:"";position:absolute;top:-6px;left:-3px;width:20px;height:12px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#f0c48c,#9a6534)}
      .hn-base{height:22px;margin:0 -10px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#d39a5e,#a46a35 45%,#7a4b22);box-shadow:inset 0 2px 0 rgba(255,255,255,.3),0 -2px 10px rgba(0,0,0,.4);background-size:100% 100%}
      .hn-base{background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 2px,transparent 2px 22px),linear-gradient(180deg,#d39a5e,#a46a35 45%,#7a4b22)}
      .hn-num{position:absolute;bottom:-20px;width:30px;margin-left:-15px;text-align:center;font-size:12px;font-weight:800;color:#5b3a19}
      .hn-d{position:absolute;left:0;bottom:0;border-radius:999px;transition:transform .2s cubic-bezier(.3,.8,.3,1),left .16s cubic-bezier(.3,.8,.3,1);pointer-events:none;
        box-shadow:inset 0 3px 0 rgba(255,255,255,.4),inset 0 -4px 0 rgba(0,0,0,.25),0 3px 6px rgba(0,0,0,.4)}
      .hn-d::after{content:"";position:absolute;left:12%;right:12%;top:18%;height:22%;border-radius:999px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent)}
      .hn-d.up{box-shadow:inset 0 3px 0 rgba(255,255,255,.4),inset 0 -4px 0 rgba(0,0,0,.25),0 0 0 3px rgba(255,255,255,.85),0 10px 18px rgba(0,0,0,.5)}
      .hn-d.win{animation:hnWin .8s ease both}
      @keyframes hnWin{40%{filter:brightness(1.5) drop-shadow(0 0 10px #ffd166)}}
      .hn-tb .btn.on{border-color:var(--accent);color:var(--accent)}
      @media (max-width:520px){.hn-sb{gap:6px}.hn-sb .score{min-width:0;flex:1;padding:6px 8px}.hn-sb .score b{font-size:20px}.hn-tb .lbl{display:none}.hn-tb{gap:5px;padding:6px}.hn-tb .sep{display:none}.hn-tb .seg button{padding:6px 9px}}
    ` }));
    const seg = U.seg([3, 4, 5, 6, 7, 8].map(n => [n, String(n)]), D, v => { D = v; reset(); });
    seg.title = 'Disklar soni';
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    const demoBtn = U.el('button', { class: 'btn sm', onclick: toggleDemo, title: 'Yechimni ko\'rsatish' }, lbl(U.icon('lu:play'), 'Ko\'rsatish'));
    root.append(U.el('div', { class: 'toolbar hn-tb' }, [U.el('span', { class: 'dim', style: 'font-size:13px;font-weight:600', text: 'Disk:' }), seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish (Ctrl+Z)' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Maslahat (H)' }, lbl(U.icon('lu:lightbulb'), 'Maslahat')), demoBtn,
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Qaytadan' }, lbl(U.icon('lu:refresh-cw'), 'Qaytadan'))]));
    const sb = U.scoreboard(); sb.classList.add('hn-sb'); root.append(sb);
    const area = U.el('div', { class: 'hn-area' });
    const box = U.el('div', { class: 'hn' }, [area, U.el('div', { class: 'hn-base' })]);
    root.append(box, U.el('div', { class: 'hint-text', text: 'Ustunni bosing — disk ko\'tariladi, boshqa ustunni bosing — tushadi' }));
    ctx.every(() => { if (started && !done && !demo) { secs++; drawScore(); } }, 1000);

    // horizontal geometry is in % of the play area, so it stays correct when the page is resized or zoomed (fullscreen)
    let H, dh, diskEls, cols;
    const PW = 100 / 3;
    const animTok = [];
    function geom() {
      dh = Math.max(16, Math.min(30, Math.floor(230 / D)));
      H = dh * (D + 2) + 30;
    }
    const diskW = d => PW * (0.3 + 0.62 * (d - 1) / Math.max(1, D - 1));
    const posOf = (pi, k) => ({ x: pi * PW + PW / 2, y: H - (k + 1) * dh });
    function place(d, x, y) { const el = diskEls[d]; el.style.left = x + '%'; el.style.transform = `translate(-50%,${y}px)`; }
    function reset() {
      stopDemo();
      pegs = [[], [], []];
      for (let d = D; d >= 1; d--) pegs[0].push(d);
      sel = -1; moves = 0; done = false; secs = 0; started = false; hist = []; gid++; hints = 0; tip = null;
      build();
      ctx.status('Disk olish uchun ustunni tanlang');
    }
    function build() {
      geom();
      area.style.height = H + 'px'; area.innerHTML = ''; cols = []; diskEls = [];
      for (let pi = 0; pi < 3; pi++) {
        const col = U.el('div', { class: 'hn-col', style: `left:calc(${pi * PW}% + 2px);width:calc(${PW}% - 4px)`, onclick: () => clickPeg(pi) });
        cols.push(col); area.append(col);
        area.append(U.el('div', { class: 'hn-rod', style: `left:${pi * PW + PW / 2}%;height:${H - dh * 0.8}px` }));
      }
      for (let d = 1; d <= D; d++) {
        const [h, s, l] = HUES[(d - 1) % HUES.length];
        const el = U.el('div', { class: 'hn-d', style: `top:0;width:${diskW(d)}%;height:${dh - 3}px;background:linear-gradient(180deg,hsl(${h} ${s}% ${l + 14}%),hsl(${h} ${s}% ${l}%) 50%,hsl(${h} ${s}% ${l - 16}%))` });
        diskEls[d] = el; area.append(el);
      }
      layout(); drawScore();
    }
    function layout() {
      pegs.forEach((peg, pi) => peg.forEach((d, k) => {
        const p = posOf(pi, k);
        const lifted = sel === pi && k === peg.length - 1;
        place(d, p.x, lifted ? dh * 0.2 : p.y);
        diskEls[d].classList.toggle('up', lifted);
      }));
      markCols();
    }
    function markCols() {
      cols.forEach((c, i) => { c.classList.toggle('sel', sel === i); c.classList.toggle('tf', !!tip && tip[0] === i && sel !== i); c.classList.toggle('tt', !!tip && tip[1] === i); });
    }
    function drawScore() {
      const min = 2 ** D - 1, b = U.best('hanoi-' + D);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: moves, cls: moves > min ? 'p4' : 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:target'), ' Optimal']), value: min, cls: 'p2' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    function doMove(from, to, fromUser) {
      const d = pegs[from][pegs[from].length - 1], el = diskEls[d], tok = animTok[d] = (animTok[d] || 0) + 1;
      const alive = () => diskEls[d] === el && animTok[d] === tok; // a newer move/undo/reset owns this disk now
      const src = posOf(from, pegs[from].length - 1);
      pegs[to].push(pegs[from].pop());
      const dst = posOf(to, pegs[to].length - 1);
      if (fromUser) hist.push([from, to]);
      // lift → glide → drop
      diskEls[d].classList.remove('up');
      place(d, src.x, dh * 0.2);
      ctx.after(() => { if (alive()) place(d, dst.x, dh * 0.2); }, sel === from || !fromUser ? 0 : 160);
      ctx.after(() => { if (!alive()) return; place(d, dst.x, dst.y); ctx.sound('place'); }, sel === from || !fromUser ? 200 : 360);
    }
    function clickPeg(pi) {
      if (done || demo) return;
      if (sel < 0) {
        if (!pegs[pi].length) { nope(pi); return; }
        sel = pi; ctx.sound('click'); layout();
        ctx.status('Diskni qaysi ustunga qo\'yasiz?'); return;
      }
      if (pi === sel) { sel = -1; layout(); ctx.sound('click'); ctx.status('Disk olish uchun ustunni tanlang'); return; }
      const d = pegs[sel][pegs[sel].length - 1], top = pegs[pi][pegs[pi].length - 1];
      if (top != null && top < d) { nope(pi); ctx.status('Katta diskni kichik disk ustiga qo\'yib bo\'lmaydi!'); return; }
      started = true; moves++; tip = null;
      doMove(sel, pi, true); sel = -1;
      markCols();
      drawScore();
      const left = remaining();
      ctx.status(left ? `Yurish: ${moves} · yechimgacha kamida ${left} ta yurish` : `Yurish: ${moves}`);
      checkWin();
    }
    function nope(pi) { ctx.sound('error'); const c = cols[pi]; c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); }
    function checkWin() {
      if (pegs[2].length !== D) return;
      done = true; tip = null; markCols();
      const my = gid;
      ctx.after(() => {
        if (my !== gid) return;
        for (let d = 1; d <= D; d++) { diskEls[d].style.animationDelay = (D - d) * 80 + 'ms'; diskEls[d].classList.add('win'); }
        cols[2].classList.add('ok');
        const min = 2 ** D - 1, old = U.best('hanoi-' + D), b = hints ? old : U.best('hanoi-' + D, moves, false);
        drawScore();
        const extra = (hints ? ` · ${hints} ta maslahat` : '') + ` · ${U.fmtTime(secs)}`;
        ctx.win((moves === min ? `Mukammal! ${moves} yurish — eng kam son!` : `Minora ko'chirildi! ${moves} yurish (eng kami ${min})`) + extra);
        if (!hints && b === moves && old !== moves) ctx.toast('Yangi rekord!');
      }, 420);
    }
    function undo() {
      if (done || demo || !hist.length) return;
      if (sel >= 0) { sel = -1; }
      tip = null;
      const [f, t] = hist.pop(); doMove(t, f, false); moves = Math.max(0, moves - 1); markCols(); drawScore(); ctx.sound('move');
      ctx.status(`Bekor qilindi · yurish: ${moves}`);
    }
    // optimal next move from ANY position: to bring disks 1..n onto peg t, if disk n is not on t,
    // first move 1..n-1 to the spare peg, then move n.
    function posArr() { const pos = []; pegs.forEach((p, i) => p.forEach(d => { pos[d] = i; })); return pos; }
    function nextMove() {
      const pos = posArr();
      const rec = (n, t) => { if (!n) return null; if (pos[n] === t) return rec(n - 1, t); return rec(n - 1, 3 - pos[n] - t) || [pos[n], t]; };
      return rec(D, 2);
    }
    function remaining() {
      const pos = posArr();
      const rec = (n, t) => !n ? 0 : pos[n] === t ? rec(n - 1, t) : rec(n - 1, 3 - pos[n] - t) + 2 ** (n - 1);
      return rec(D, 2);
    }
    function hint() {
      if (done || demo) return;
      const m = nextMove(); if (!m) return;
      hints++; tip = m; markCols(); drawScore(); ctx.sound('coin');
      ctx.status(`Maslahat: ${m[0] + 1}-ustundan ${m[1] + 1}-ustunga · yechimgacha ${remaining()} ta yurish`);
    }
    // ---- demo: optimal recursive solution ----
    function toggleDemo() { if (demo) { stopDemo(); reset(); } else startDemo(); }
    function startDemo() {
      reset();
      const seq = []; (function h(n, a, b, c) { if (!n) return; h(n - 1, a, c, b); seq.push([a, c]); h(n - 1, b, a, c); })(D, 0, 1, 2);
      let k = 0;
      demoBtn.classList.add('on'); demoBtn.firstChild.innerHTML = U.iconSVG('lu:square');
      ctx.status('Namoyish: optimal yechim…');
      const speed = Math.max(140, 520 - D * 50);
      demo = ctx.every(() => {
        if (k >= seq.length) { stopDemo(); done = true; ctx.status('Namoyish tugadi — «Qaytadan» ni bosib, endi o\'zingiz urinib ko\'ring!'); return; }
        const [a, c] = seq[k++]; doMove(a, c, false); moves++; drawScore();
      }, speed + 120);
    }
    function stopDemo() { if (demo) { clearInterval(demo); demo = null; } demoBtn.classList.remove('on'); demoBtn.firstChild.innerHTML = U.iconSVG('lu:play'); }
    ctx.on(window, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key >= '1' && e.key <= '3') clickPeg(+e.key - 1);
      else if (e.key === 'h' || e.key === 'H') hint();
    });
    reset();
  },
});
