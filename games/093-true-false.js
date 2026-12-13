GAMES.register({
  n: 93,
  id: 'true-false',
  name: "To'g'rimi?",
  cat: 'aql',
  icon: '✅',
  players: '1 kishi',
  desc: "Tenglik to'g'rimi yoki noto'g'ri? 60 soniyada tez javob bering.",
  rules: "Ekranda misol va javob chiqadi, masalan: 7 × 8 = 54.\nTo'g'ri bo'lsa \"To'g'ri\", xato bo'lsa \"Noto'g'ri\" tugmasini bosing.\nKlaviatura: ← yoki T — to'g'ri, → yoki N — noto'g'ri.\nVaqt: 60 soniya. To'g'ri javob +1 ball (ketma-ket 5 tadan keyin +2). Xato javob −3 soniya.\nMisollar asta-sekin qiyinlashadi. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const TIME = 60;
    let score, left, running, eqTrue, streak, count;
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:17px' });
    const card = U.el('div', { style: 'font-size:42px;font-weight:700;min-height:110px;min-width:280px;display:flex;align-items:center;justify-content:center;background:#181c2f;border:2px solid #2f3555;border-radius:16px;padding:10px 24px;transition:border-color .15s' });
    const yes = U.el('button', { class: 'btn', style: 'font-size:20px;padding:16px 26px;background:#1f4a3b;border-color:#5ad1a6', text: "✔ To'g'ri", onclick: e => { e.currentTarget.blur(); answer(true); } });
    const no = U.el('button', { class: 'btn', style: 'font-size:20px;padding:16px 26px;background:#4a1f29;border-color:#ff6b6b', text: "✘ Noto'g'ri", onclick: e => { e.currentTarget.blur(); answer(false); } });
    const startB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: e => { e.currentTarget.blur(); begin(); } });
    root.append(top, card, U.el('div', { class: 'row', style: 'gap:14px' }, [yes, no]), startB);
    const tEl = U.el('span'), sEl = U.el('span', { style: 'color:#5ad1a6' }), stEl = U.el('span', { style: 'color:#ffb547' }), bEl = U.el('span', { class: 'muted' });
    top.append(tEl, sEl, stEl, bEl);
    ctx.on(window, 'keydown', e => {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 't') { e.preventDefault(); answer(true); }
      else if (k === 'arrowright' || k === 'n') { e.preventDefault(); answer(false); }
      else if (k === 'enter' && !running) { e.preventDefault(); begin(); }
    });
    const R = U.randInt;
    function gen() {
      const lvl = Math.min(3, Math.floor(count / 6));
      const ops = lvl === 0 ? ['+', '−'] : lvl === 1 ? ['+', '−', '×'] : ['+', '−', '×', '÷'];
      const op = U.pick(ops);
      const m = [10, 20, 50, 99][lvl];
      let a, b, c;
      if (op === '+') { a = R(1, m); b = R(1, m); c = a + b; }
      else if (op === '−') { a = R(2, m + 10); b = R(1, a); c = a - b; }
      else if (op === '×') { a = R(2, lvl >= 3 ? 15 : 10); b = R(2, 10); c = a * b; }
      else { b = R(2, 10); c = R(2, 10); a = b * c; }
      eqTrue = Math.random() < 0.5;
      let shown = c;
      if (!eqTrue) {
        const variants = [c + 1, c - 1, c + 2, c - 2, c + 10, c - 10];
        if (op === '×') variants.push(a * (b + 1), a * (b - 1));
        if (c >= 10) { const s = String(c); const r = s.split('').reverse().join(''); if (r !== s && r[0] !== '0') variants.push(+r); }
        const ok = variants.filter(v => v >= 0 && v !== c);
        shown = U.pick(ok);
      }
      card.textContent = `${a} ${op} ${b} = ${shown}`;
      card.style.borderColor = '#2f3555';
    }
    function drawTop() {
      tEl.textContent = `⏱ ${Math.ceil(left)}`; tEl.style.color = left <= 10 ? '#ff6b6b' : '';
      sEl.textContent = `Ball: ${score}`; stEl.textContent = streak >= 5 ? `🔥 ×2` : `Seriya: ${streak}`;
      bEl.textContent = `Rekord: ${U.best('true-false') ?? 0}`;
    }
    function begin() { score = 0; left = TIME; streak = 0; count = 0; running = true; startB.textContent = 'Qaytadan'; gen(); drawTop(); ctx.status('Tez javob bering!'); }
    function answer(v) {
      if (!running) return;
      count++;
      if (v === eqTrue) { streak++; score += streak > 5 ? 2 : 1; ctx.status("To'g'ri ✔"); }
      else { streak = 0; left = Math.max(0.1, left - 3); ctx.status(`Xato ✘ (${card.textContent} — ${eqTrue ? "to'g'ri edi" : "noto'g'ri edi"})`); }
      gen();
      card.style.borderColor = v === eqTrue ? '#5ad1a6' : '#ff6b6b';
      drawTop();
    }
    ctx.every(() => {
      if (!running) return;
      left -= 0.1;
      if (left <= 0) {
        left = 0; running = false;
        const b = U.best('true-false', score);
        card.textContent = '⏰'; drawTop();
        ctx.status(`Vaqt tugadi! Natija: ${score} ball (${count} ta javob). Rekord: ${b}`);
        return;
      }
      tEl.textContent = `⏱ ${Math.ceil(left)}`; tEl.style.color = left <= 10 ? '#ff6b6b' : '';
    }, 100);
    score = 0; left = TIME; streak = 0; count = 0; running = false; card.textContent = '? = ?'; drawTop();
    ctx.status('"Boshlash" ni bosing');
  },
});
