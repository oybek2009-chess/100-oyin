GAMES.register({
  n: 84,
  id: 'quick-math',
  name: 'Tez hisob',
  cat: 'aql',
  icon: '➗',
  players: '1 kishi',
  desc: '60 soniyada imkon qadar ko\'p misol yeching.',
  rules: "60 soniya ichida iloji boricha ko'p misol yeching.\nJavobni ekrandagi raqamlar yoki klaviatura orqali kiriting. To'g'ri javob yozilishi bilan keyingi misol chiqadi.\nNoto'g'ri javobni \"OK\" (Enter) bilan yuborsangiz, misol o'tkaziladi va xato sanaladi.\nDarajalar: Oson (+, − 20 gacha), O'rta (+, −, × ), Qiyin (+, −, ×, ÷ katta sonlar bilan).\nHar bir daraja uchun alohida rekord saqlanadi.",
  start(root, ctx) {
    const TIME = 60;
    const LV = { oson: 'Oson', orta: "O'rta", qiyin: 'Qiyin' };
    let level = 'oson', a, b, op, ans, typed = '', score, wrong, left, running = false;
    const lvlSel = U.el('select', { onchange: e => { level = e.target.value; idle(); } }, [
      U.el('option', { value: 'oson', text: 'Oson' }), U.el('option', { value: 'orta', text: "O'rta" }), U.el('option', { value: 'qiyin', text: 'Qiyin' })]);
    const startB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: e => { e.currentTarget.blur(); begin(); } });
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:16px' });
    const q = U.el('div', { style: 'font-size:44px;font-weight:700;min-height:60px;text-align:center' });
    const disp = U.el('div', { style: 'font-size:34px;min-width:180px;min-height:52px;text-align:center;background:#181c2f;border:2px solid #2f3555;border-radius:12px;padding:4px 14px' });
    const pad = U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,72px);gap:8px' });
    root.append(U.el('div', { class: 'row' }, [lvlSel, startB]), top, q, disp, pad);
    for (const k of ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', 'OK']) {
      pad.append(U.el('button', { class: 'btn' + (k === 'OK' ? ' primary' : ''), style: 'height:56px;justify-content:center;font-size:22px', text: k, onclick: e => { e.currentTarget.blur(); key(k); } }));
    }
    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); running ? key('OK') : begin(); }
    });
    const R = U.randInt;
    function gen() {
      const ops = level === 'oson' ? ['+', '−'] : level === 'orta' ? ['+', '−', '×'] : ['+', '−', '×', '÷'];
      op = U.pick(ops);
      const big = level === 'qiyin';
      if (op === '+') { a = R(1, level === 'oson' ? 10 : big ? 99 : 50); b = R(1, level === 'oson' ? 10 : big ? 99 : 50); ans = a + b; }
      else if (op === '−') { a = R(2, level === 'oson' ? 20 : big ? 150 : 60); b = R(1, a); ans = a - b; }
      else if (op === '×') { a = R(2, big ? 15 : 10); b = R(2, big ? 12 : 10); ans = a * b; }
      else { b = R(2, 12); ans = R(2, 12); a = b * ans; }
      typed = '';
    }
    function idle() { running = false; q.textContent = '?'; disp.textContent = ''; drawTop(); ctx.status(`"Boshlash" ni bosing. Rekord (${LV[level]}): ${U.best('quick-math-' + level) ?? 0}`); }
    function begin() { score = 0; wrong = 0; left = TIME; running = true; lvlSel.disabled = true; gen(); draw(); ctx.status('Yeching!'); }
    function drawTop() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `⏱ ${running ? Math.ceil(left) : TIME}` }), U.el('span', { style: 'color:#5ad1a6', text: `✔ ${score ?? 0}` }), U.el('span', { style: 'color:#ff6b6b', text: `✘ ${wrong ?? 0}` }));
    }
    function draw() { drawTop(); q.textContent = `${a} ${op} ${b} =`; disp.textContent = typed || ' '; disp.style.borderColor = '#2f3555'; }
    function flash(c) { disp.style.borderColor = c; }
    function key(k) {
      if (!running) return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        if (!typed) return;
        if (+typed === ans) { score++; gen(); draw(); flash('#5ad1a6'); }
        else { wrong++; const was = `${a} ${op} ${b} = ${ans}`; gen(); draw(); flash('#ff6b6b'); ctx.status(`Xato! To'g'ri javob: ${was}`); }
        return;
      } else if (typed.length < 4) typed += k;
      disp.textContent = typed || ' ';
      if (typed && +typed === ans) { score++; gen(); draw(); flash('#5ad1a6'); ctx.status("To'g'ri! ✔"); }
    }
    ctx.every(() => {
      if (!running) return;
      left -= 0.1;
      if (left <= 0) {
        running = false; lvlSel.disabled = false;
        const best = U.best('quick-math-' + level, score);
        q.textContent = '⏰'; disp.textContent = ''; drawTop();
        ctx.status(`Vaqt tugadi! To'g'ri: ${score}, xato: ${wrong}. Rekord: ${best}`);
        return;
      }
      top.firstChild.textContent = `⏱ ${Math.ceil(left)}`;
    }, 100);
    idle();
  },
});
