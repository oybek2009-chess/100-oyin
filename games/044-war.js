// Urush — card war against the computer
GAMES.register({
  n: 44, id: 'war', name: 'Urush', cat: 'karta', icon: '⚔️', players: '1 kishi',
  desc: 'Kartani oching: kattasi g\'olib. Hamma kartani yig\'gan yutadi.',
  rules: 'Dasta teng ikkiga bo\'linadi: siz va kompyuter.\n' +
    'Har yurishda ikkalangiz ustki kartani ochasiz. Kattasi (A eng katta, keyin K, Q, J, 10 ... 2) ikkala kartani oladi va dastasining ostiga qo\'yadi.\n' +
    'Teng bo\'lsa — "urush": har biri 3 ta yopiq va 1 ta ochiq karta qo\'yadi, ochiq kartasi katta bo\'lgan hammasini oladi. Yana teng bo\'lsa, urush davom etadi.\n' +
    'Urush uchun kartasi yetmagan o\'yinchi borini qo\'yadi; umuman kartasi qolmagan yutqazadi.\n' +
    'Barcha 52 kartani yig\'gan g\'olib. 3000 yurishdan keyin kartasi ko\'p bo\'lgan g\'olib deb topiladi.\n' +
    'Boshqaruv: "Ochish" tugmasi yoki dastangizni bosing. "Avto" — o\'zi o\'ynaydi; "Tez" — tezlikni oshiradi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.war{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:520px}
.war .side{display:flex;align-items:center;gap:14px;justify-content:center}
.war .cnt{min-width:90px;text-align:center;color:var(--muted)}
.war .cnt b{color:var(--text);font-size:22px;display:block}
.war .tbl{display:flex;flex-direction:column;gap:8px;min-height:200px;justify-content:center}
.war .line{display:flex;justify-content:center;min-height:92px;padding-left:34px}
.war .line .pcard{margin-left:-34px;cursor:default}
.war .pcard.deal{animation:wd .25s ease-out}
.war .pcard.win{box-shadow:0 0 0 3px var(--accent2),0 2px 6px rgba(0,0,0,.4)}
@keyframes wd{from{transform:scale(.6);opacity:0}}
` }));
    const wrap = U.el('div', { class: 'war' });
    const aCnt = U.el('div', { class: 'cnt' }), pCnt = U.el('div', { class: 'cnt' });
    const aLine = U.el('div', { class: 'line' }), pLine = U.el('div', { class: 'line' });
    const pPile = U.el('div', { style: 'cursor:pointer', onclick: () => { if (!auto) play(); } });
    const autoBtn = U.el('button', { class: 'btn', onclick: toggleAuto }, '▶ Avto');
    const fastBtn = U.el('button', { class: 'btn', onclick: () => { fast = !fast; fastBtn.textContent = fast ? '🐢 Sekin' : '⚡ Tez'; if (auto) { stopAuto(); startAuto(); } } }, '⚡ Tez');
    const flipBtn = U.el('button', { class: 'btn primary', onclick: () => { if (!auto) play(); } }, 'Ochish');
    wrap.append(
      U.el('div', { class: 'side' }, [U.el('div', {}, [U.cardEl(null, false)]), aCnt]),
      U.el('div', { class: 'tbl' }, [aLine, pLine]),
      U.el('div', { class: 'side' }, [pPile, pCnt]),
      U.el('div', { class: 'row' }, [flipBtn, autoBtn, fastBtn]));
    root.append(wrap);

    const v = c => c.rank === 1 ? 14 : c.rank;
    let P, A, rounds = 0, over = false, auto = false, fast = false, timer = null;
    const d = U.shuffle(U.deck()); P = d.slice(0, 26); A = d.slice(26);

    function counts() {
      aCnt.innerHTML = ''; aCnt.append(U.el('b', { text: String(A.length) }), 'Kompyuter');
      pCnt.innerHTML = ''; pCnt.append(U.el('b', { text: String(P.length) }), 'Siz');
      pPile.innerHTML = ''; pPile.append(P.length ? U.cardEl(null, false) : U.el('div', { class: 'pcard', style: 'background:none;border:2px dashed #3a4170;box-shadow:none' }));
    }
    function play() {
      if (over) return;
      rounds++;
      const pt = [], at = []; // table cards: {c, up}
      let msg = '';
      let winner = null;
      let war = 0;
      while (true) {
        if (!P.length || !A.length) { winner = P.length ? 'p' : 'a'; break; }
        const pc = P.shift(), ac = A.shift();
        pt.push({ c: pc, up: true }); at.push({ c: ac, up: true });
        if (v(pc) !== v(ac)) { winner = v(pc) > v(ac) ? 'p' : 'a'; break; }
        war++;
        // war: 3 face-down (or as many as possible keeping 1 to flip)
        for (const [src, t] of [[P, pt], [A, at]]) {
          const n = Math.min(3, Math.max(0, src.length - 1));
          for (let i = 0; i < n; i++) t.push({ c: src.shift(), up: false });
        }
        if (!P.length || !A.length) { winner = P.length ? 'p' : (A.length ? 'a' : 'p'); break; }
      }
      const pool = U.shuffle([...pt, ...at].map(x => x.c));
      (winner === 'p' ? P : A).push(...pool);
      const show = (line, t, won) => {
        line.innerHTML = '';
        t.forEach((x, i) => { const e = U.cardEl(x.c, x.up); e.classList.add('deal'); if (won && x.up && i === t.length - 1) e.classList.add('win'); line.append(e); });
      };
      show(aLine, at, winner === 'a'); show(pLine, pt, winner === 'p');
      msg = (war ? `Urush${war > 1 ? ' ×' + war : ''}! ` : '') + (winner === 'p' ? `Siz oldingiz (${pool.length} karta)` : `Kompyuter oldi (${pool.length} karta)`);
      counts();
      if (!A.length || !P.length || rounds >= 3000) {
        over = true; stopAuto();
        const pw = P.length > A.length;
        ctx.status((P.length === A.length ? 'Durang!' : pw ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz') + ` (${rounds} yurish)`);
        return;
      }
      ctx.status(`${msg} · Yurish ${rounds}`);
    }
    function startAuto() { auto = true; autoBtn.textContent = '⏸ To\'xtat'; timer = ctx.every(() => play(), fast ? 120 : 650); }
    function stopAuto() { auto = false; autoBtn.textContent = '▶ Avto'; if (timer) clearInterval(timer); timer = null; }
    function toggleAuto() { if (over) return; auto ? stopAuto() : startAuto(); }
    counts();
    ctx.status('"Ochish" ni bosing yoki avto o\'yinni yoqing.');
  },
});
