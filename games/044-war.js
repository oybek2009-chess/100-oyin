// Urush — card war against the computer
GAMES.register({
  n: 44, id: 'war', name: 'Urush', cat: 'karta', icon: 'gi:crossed-swords', players: '1 kishi',
  desc: 'Kartani oching: kattasi g\'olib. Hamma kartani yig\'gan yutadi.',
  cover: (() => {
    const P = 'war-';
    const card = (x, y, rot, r, s, red) => `<g transform="rotate(${rot} ${x + 26} ${y + 37})" fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="800"><rect x="${x}" y="${y}" width="52" height="74" rx="6" fill="url(#${P}w)" filter="url(#${P}s)"/><text x="${x + 5}" y="${y + 16}" font-size="14">${r}</text><text x="${x + 26}" y="${y + 52}" font-size="28" text-anchor="middle">${s}</text></g>`;
    const back = (x, y, rot) => `<rect x="${x}" y="${y}" width="52" height="74" rx="6" transform="rotate(${rot} ${x + 26} ${y + 37})" fill="url(#${P}b)" stroke="#f4f5fb" stroke-width="3" filter="url(#${P}s)"/>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b1020"/><stop offset=".5" stop-color="#1a1230"/><stop offset="1" stop-color="#0f2a44"/></linearGradient><radialGradient id="${P}x" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a"/><stop offset=".4" stop-color="#ff8a3d" stop-opacity=".8"/><stop offset="1" stop-color="#ff3d3d" stop-opacity="0"/></radialGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><linearGradient id="${P}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5468d8"/><stop offset="1" stop-color="#24318a"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".6"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += back(14, 70, -14) + back(20, 66, -10) + back(254, 66, 10) + back(248, 70, 14);
    s += `<circle cx="160" cy="100" r="62" fill="url(#${P}x)"/>`;
    for (let i = 0; i < 10; i++) { const a = i * 36 * Math.PI / 180, r1 = 30, r2 = 58 + (i % 2) * 14; s += `<line x1="${(160 + Math.cos(a) * r1).toFixed(1)}" y1="${(100 + Math.sin(a) * r1).toFixed(1)}" x2="${(160 + Math.cos(a) * r2).toFixed(1)}" y2="${(100 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="2" stroke-linecap="round" opacity=".7"/>`; }
    s += card(92, 56, -18, 'K', '♠') + card(176, 56, 18, 'A', '♥', 1);
    return s + `</svg>`;
  })(),
  rules: 'Dasta teng ikkiga bo\'linadi: siz va kompyuter (har biriga 26 ta).\n' +
    'Har yurishda ikkalangiz ustki kartani ochasiz. Kattasi (A eng katta, keyin K, Q, J, 10 … 2) ikkala kartani oladi va dastasining ostiga qo\'yadi.\n' +
    'Teng bo\'lsa — «urush»: har biri 3 ta yopiq va 1 ta ochiq karta qo\'yadi, ochiq kartasi katta bo\'lgan hammasini oladi. Yana teng bo\'lsa, urush davom etadi.\n' +
    'Urush uchun kartasi yetmagan o\'yinchi borini qo\'yadi; umuman kartasi qolmagan yutqazadi.\n' +
    'Barcha 52 kartani yig\'gan g\'olib. 3000 yurishdan keyin kartasi ko\'p bo\'lgan g\'olib deb topiladi.\n' +
    'Boshqaruv: «Ochish» tugmasi, dastangizni bosish yoki Probel. «Avto» — o\'zi o\'ynaydi; «Tez» — tezlikni oshiradi.\n' +
    'Rekord — eng kam yurishda qozonilgan g\'alaba.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.war{--cw:min(76px,16vw);display:flex;flex-direction:column;gap:10px;align-items:center;width:100%;max-width:600px;box-sizing:border-box;padding:14px 10px}
.war .side{display:flex;align-items:center;gap:min(16px,3vw);width:100%}
.war .who{display:flex;flex-direction:column;align-items:center;gap:6px;flex:none}
.war .deck{position:relative;width:var(--cw);height:calc(var(--cw)*1.42)}
.war .deck .pcard,.war .deck .slot{position:absolute;left:0;top:0}
.war .deck .slot{border-color:rgba(255,255,255,.25)}
.war .deck.me{cursor:pointer}
.war .deck.me:hover .pcard:last-of-type{transform:translateY(-4px)}
.war .zl{display:flex;flex-direction:column;align-items:center;gap:2px}
.war .zl small{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.65)}
.war .zl b{font-size:20px;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
.war .zl b em{font-style:normal;font-size:13px;color:rgba(255,255,255,.55);margin-left:3px}
.war .mid{position:relative;width:100%;height:34px;display:flex;align-items:center}.war .mid::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:1px dashed rgba(255,255,255,.18)}
.war .line{flex:1;display:flex;justify-content:center;min-height:calc(var(--cw)*1.42);padding-left:calc(var(--cw)*.62)}
.war .line .pcard,.war .line .slot{margin-left:calc(var(--cw)*-.62);cursor:default}
.war .line .slot{border-color:rgba(255,255,255,.18)}
.war .line .pcard.deal{animation:wdA .3s var(--ease) both}
.war .line.me .pcard.deal{animation-name:wdP}
@keyframes wdA{from{transform:translateY(-60px) scale(.8);opacity:0}}
@keyframes wdP{from{transform:translateY(60px) scale(.8);opacity:0}}
.war .pcard.win{box-shadow:0 0 0 3px var(--accent),0 0 18px rgba(255,181,71,.7)}
.war .pcard.lose{filter:brightness(.72)}
.war .banner{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;padding:6px 16px;border-radius:999px;font-weight:900;font-size:18px;letter-spacing:.04em;color:#2a1400;background:linear-gradient(180deg,#ffd27a,#ff8a3d);box-shadow:0 6px 18px rgba(0,0,0,.5);animation:pop .3s var(--ease) both;pointer-events:none;white-space:nowrap}
.war .banner.vs{background:rgba(0,0,0,.5);color:#fff;font-size:14px;border:1px solid rgba(255,255,255,.2)}
.war-bar{width:100%;max-width:600px;height:12px;border-radius:999px;overflow:hidden;display:flex;border:1px solid var(--line)}
.war-bar i{display:block;height:100%;transition:width .3s}
@media (max-width:640px){.war-sb{gap:6px}.war-sb .score{min-width:70px;padding:6px 8px}.war-sb .score b{font-size:20px}.war{padding:12px 6px}}
` }));
    const v = c => c.rank === 1 ? 14 : c.rank;
    let P, A, rounds, wars, over, auto = false, fast = false, timer = null;
    const autoBtn = U.el('button', { class: 'btn sm', onclick: toggleAuto }, [U.icon('lu:play'), ' Avto']);
    const speed = U.seg([['slow', [U.icon('gi:turtle'), ' Sekin']], ['fast', [U.icon('lu:zap'), ' Tez']]], 'slow', x => { fast = x === 'fast'; if (auto) { stopAuto(); startAuto(); } });
    const sb = U.scoreboard(); sb.classList.add('war-sb');
    const felt = U.el('div', { class: 'war felt' });
    const aDeck = U.el('div', { class: 'deck' }), pDeck = U.el('div', { class: 'deck me', onclick: () => { if (!auto) play(); } });
    const aInfo = U.el('div', { class: 'zl' }), pInfo = U.el('div', { class: 'zl' });
    const aLine = U.el('div', { class: 'line' }), pLine = U.el('div', { class: 'line me' });
    const tbl = U.el('div', { class: 'mid' });
    felt.append(U.el('div', { class: 'side' }, [U.el('div', { class: 'who' }, [aInfo, aDeck]), aLine]), tbl, U.el('div', { class: 'side' }, [U.el('div', { class: 'who' }, [pDeck, pInfo]), pLine]));
    const flipBtn = U.el('button', { class: 'btn primary lg', onclick: () => { if (!auto) play(); } }, [U.icon('gi:card-play'), ' Ochish']);
    const barP = U.el('i', { style: 'background:linear-gradient(90deg,#ffb547,#ffd27a)' }), barA = U.el('i', { style: 'background:linear-gradient(90deg,#3fb98d,#5ad1a6)' });
    root.append(U.el('div', { class: 'toolbar' }, [autoBtn, speed, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]),
      sb, U.el('div', { class: 'war-bar' }, [barP, barA]), felt, flipBtn, U.el('div', { class: 'hint-text' }, 'Probel yoki dastangizni bosing — karta ochiladi'));

    function newGame() {
      stopAuto();
      const d = U.shuffle(U.deck()); P = d.slice(0, 26); A = d.slice(26);
      rounds = 0; wars = 0; over = false;
      aLine.innerHTML = ''; pLine.innerHTML = ''; aLine.append(U.el('div', { class: 'slot' })); pLine.append(U.el('div', { class: 'slot' }));
      tbl.querySelectorAll('.banner').forEach(b => b.remove());
      flipBtn.disabled = false;
      counts(); ctx.status('«Ochish» ni bosing yoki avto o\'yinni yoqing.');
    }
    const pile = (el, n) => {
      el.innerHTML = '';
      if (!n) { el.append(U.el('div', { class: 'slot' }, '∅')); return; }
      const k = Math.min(4, Math.ceil(n / 8));
      for (let i = k - 1; i >= 0; i--) el.append(U.cardEl(null, false, { style: `top:${-i * 2}px;left:${-i * 2}px` }));
    };
    function counts() {
      pile(aDeck, A.length); pile(pDeck, P.length);
      aInfo.innerHTML = ''; aInfo.append(U.el('small', {}, [U.icon('lu:bot', { size: 14 }), ' Komp.']), U.el('b', {}, [String(A.length), U.el('em', {}, 'karta')]));
      pInfo.innerHTML = ''; pInfo.append(U.el('small', {}, [U.icon('lu:user', { size: 14 }), ' Siz']), U.el('b', {}, [String(P.length), U.el('em', {}, 'karta')]));
      barP.style.width = (P.length / 52 * 100) + '%'; barA.style.width = (A.length / 52 * 100) + '%';
      const b = U.best('war');
      sb.set([
        { label: 'Siz', value: P.length, cls: 'p1', active: !over && P.length >= A.length },
        { label: 'Yurish', value: rounds },
        { label: 'Kompyuter', value: A.length, cls: 'p2', active: !over && A.length > P.length },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
    }
    function play() {
      if (over) return;
      rounds++;
      const pt = [], at = [];
      let winner = null, war = 0;
      while (true) {
        if (!P.length || !A.length) { winner = P.length ? 'p' : 'a'; break; }
        const pc = P.shift(), ac = A.shift();
        pt.push({ c: pc, up: true }); at.push({ c: ac, up: true });
        if (v(pc) !== v(ac)) { winner = v(pc) > v(ac) ? 'p' : 'a'; break; }
        war++;
        for (const [src, t] of [[P, pt], [A, at]]) {
          const n = Math.min(3, Math.max(0, src.length - 1));
          for (let i = 0; i < n; i++) t.push({ c: src.shift(), up: false });
        }
        if (!P.length || !A.length) { winner = P.length ? 'p' : (A.length ? 'a' : 'p'); break; }
      }
      wars += war;
      const pool = U.shuffle([...pt, ...at].map(x => x.c));
      (winner === 'p' ? P : A).push(...pool);
      const show = (line, t, won) => {
        line.innerHTML = '';
        t.forEach((x, i) => {
          const e = U.cardEl(x.c, x.up); e.classList.add('deal'); e.style.animationDelay = (fast ? 0 : i * 60) + 'ms';
          if (x.up && i === t.length - 1) e.classList.add(won ? 'win' : 'lose');
          line.append(e);
        });
      };
      show(aLine, at, winner === 'a'); show(pLine, pt, winner === 'p');
      tbl.querySelectorAll('.banner').forEach(b => b.remove());
      tbl.append(U.el('div', { class: 'banner' + (war ? '' : ' vs') }, war ? [U.icon('gi:crossed-swords'), ` URUSH${war > 1 ? ' ×' + war : ''}!`] : [U.icon(winner === 'p' ? 'lu:chevron-down' : 'lu:chevron-up'), winner === 'p' ? ' Sizniki' : ' Kompyuterniki']));
      if (!fast || war) ctx.sound(war ? 'capture' : 'flip');
      counts();
      if (!A.length || !P.length || rounds >= 3000) {
        over = true; stopAuto(); flipBtn.disabled = true; counts();
        if (P.length === A.length) ctx.draw(`Durang! (${rounds} yurish)`);
        else if (P.length > A.length) {
          const old = U.best('war'); U.best('war', rounds, false);
          if (old == null || rounds < old) ctx.toast('Yangi rekord!');
          counts(); ctx.win(`Siz yutdingiz! ${rounds} yurishda barcha kartalar sizniki.`);
        } else ctx.lose(`Kompyuter yutdi. (${rounds} yurish) Yana urinib ko'ring!`);
        return;
      }
      const msg = (war ? `Urush${war > 1 ? ' ×' + war : ''}! ` : '') + (winner === 'p' ? `Siz oldingiz: +${at.length} karta` : `Kompyuter oldi: +${pt.length} karta`);
      ctx.status(`${msg} · Yurish ${rounds}`);
    }
    function startAuto() { auto = true; autoBtn.innerHTML = ''; autoBtn.append(U.icon('lu:pause'), ' To\'xtatish'); autoBtn.classList.add('primary'); timer = ctx.every(() => play(), fast ? 110 : 700); }
    function stopAuto() { auto = false; autoBtn.innerHTML = ''; autoBtn.append(U.icon('lu:play'), ' Avto'); autoBtn.classList.remove('primary'); if (timer) clearInterval(timer); timer = null; }
    function toggleAuto() { if (over) return; ctx.sound('click'); auto ? stopAuto() : startAuto(); }
    ctx.on(document, 'keydown', e => { if (e.code === 'Space') { e.preventDefault(); if (!auto) play(); } });
    newGame();
  },
});
