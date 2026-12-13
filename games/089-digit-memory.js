GAMES.register({
  n: 89,
  id: 'digit-memory',
  name: 'Raqamlar xotirasi',
  cat: 'aql',
  icon: '🧠',
  players: '1 kishi',
  desc: "Qisqa vaqt ko'rsatilgan sonni eslab qoling va yozing.",
  rules: "Ekranda son qisqa vaqt ko'rsatiladi, keyin yo'qoladi.\nUni xotiradan yozing (ekrandagi raqamlar yoki klaviatura, Enter — tekshirish).\nTo'g'ri bo'lsa, keyingi son bitta raqamga uzunroq bo'ladi. Boshlanishi — 3 xonali.\n3 ta jon bor: xato qilsangiz, bitta jon ketadi va shu uzunlikdagi yangi son beriladi.\nRekord — to'g'ri yozilgan eng uzun son (raqamlar soni).",
  start(root, ctx) {
    let len, lives, phase, num, typed, bestLen, rid = 0;
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:16px' });
    const show = U.el('div', { style: 'font-size:40px;font-weight:700;letter-spacing:4px;min-height:64px;text-align:center;word-break:break-all;max-width:560px' });
    const bar = U.el('div', { style: 'width:100%;max-width:420px;height:6px;background:#22273f;border-radius:4px;overflow:hidden' });
    const barIn = U.el('div', { style: 'height:100%;background:#ffb547;width:0' }); bar.append(barIn);
    const disp = U.el('div', { style: 'font-size:30px;letter-spacing:3px;min-width:200px;max-width:560px;word-break:break-all;min-height:50px;text-align:center;background:#181c2f;border:2px solid #2f3555;border-radius:12px;padding:4px 14px' });
    const pad = U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,72px);gap:8px' });
    const startB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: e => { e.currentTarget.blur(); reset(); } });
    root.append(top, show, bar, disp, pad, startB);
    for (const k of ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', 'OK']) {
      pad.append(U.el('button', { class: 'btn' + (k === 'OK' ? ' primary' : ''), style: 'height:56px;justify-content:center;font-size:22px', text: k, onclick: e => { e.currentTarget.blur(); key(k); } }));
    }
    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); phase === 'over' || phase === 'idle' ? reset() : key('OK'); }
    });
    function drawTop() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `Uzunlik: ${len}` }), U.el('span', { text: '❤️'.repeat(lives) + '🖤'.repeat(3 - lives) }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('digit-memory') ?? 0}` }));
    }
    function reset() { rid++; len = 3; lives = 3; bestLen = 0; startB.textContent = 'Qaytadan'; round(); }
    function round() {
      const my = ++rid;
      num = String(U.randInt(1, 9)); while (num.length < len) num += U.rand(10);
      typed = ''; phase = 'show'; drawTop();
      show.textContent = num; show.style.color = '#e8eaf6';
      disp.textContent = ' '; disp.style.borderColor = '#2f3555';
      const ms = 800 + len * 450;
      barIn.style.transition = 'none'; barIn.style.width = '100%';
      ctx.after(() => { barIn.style.transition = `width ${ms}ms linear`; barIn.style.width = '0'; }, 30);
      ctx.status(`Eslab qoling! (${len} ta raqam)`);
      ctx.after(() => { if (phase !== 'show' || my !== rid) return; phase = 'input'; show.textContent = '•'.repeat(len); show.style.color = '#2f3555'; ctx.status('Endi yozing'); }, ms);
    }
    function key(k) {
      if (phase !== 'input') return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') { if (typed.length) check(); return; }
      else if (typed.length < len + 2) typed += k;
      disp.textContent = typed || ' ';
    }
    function check() {
      phase = 'wait';
      show.textContent = num;
      if (typed === num) {
        bestLen = len; U.best('digit-memory', len);
        show.style.color = '#5ad1a6'; disp.style.borderColor = '#5ad1a6';
        ctx.status(`To'g'ri! ✔ Keyingisi: ${len + 1} ta raqam`);
        len++; const r1 = rid; ctx.after(() => { if (r1 === rid) round(); }, 1100);
      } else {
        lives--;
        show.style.color = '#ff6b6b'; disp.style.borderColor = '#ff6b6b';
        drawTop();
        if (lives <= 0) {
          phase = 'over';
          ctx.status(`O'yin tugadi! Eng uzun eslab qolgan son: ${bestLen} ta raqam. Rekord: ${U.best('digit-memory') ?? 0}`);
        } else { ctx.status(`Xato! To'g'risi: ${num}. Jon qoldi: ${lives}`); const r2 = rid; ctx.after(() => { if (r2 === rid) round(); }, 1800); }
      }
    }
    phase = 'idle'; len = 3; lives = 3; drawTop(); show.textContent = '🧠'; disp.textContent = ' ';
    ctx.status('"Boshlash" ni bosing');
  },
});
