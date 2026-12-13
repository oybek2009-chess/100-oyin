GAMES.register({
  n: 27,
  id: 'hanoi',
  name: 'Xanoy minorasi',
  cat: 'boshqotirma',
  icon: '🗼',
  players: '1 kishi',
  desc: `Disklarni chap ustundan o'ng ustunga eng kam yurishda o'tkazing.`,
  rules: `Barcha disklarni chap ustundan o'ng ustunga o'tkazing.
Bir vaqtda faqat bitta (eng yuqoridagi) diskni ko'chirish mumkin.
Katta diskni kichik disk ustiga qo'yish mumkin emas.
Boshqaruv: ustunni bosing — yuqori disk tanlanadi, so'ng boshqa ustunni bosing — disk o'sha yerga o'tadi.
Klaviatura: 1, 2, 3 tugmalari ustunlarni tanlaydi. Eng kam yurishlar soni: 2ⁿ − 1.`,
  start(root, ctx) {
    let D = 4, pegs, sel, moves, done;
    const COLORS = ['#ff6b6b', '#ffb547', '#ffe066', '#5ad1a6', '#4fd6e0', '#5aa9ff', '#b48cff', '#ff8ad8'];
    const dSel = U.el('select', { onchange: e => { D = +e.target.value; reset(); } },
      [3, 4, 5, 6, 7, 8].map(n => U.el('option', { value: n, text: `${n} ta disk`, selected: n === 4 })));
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [dSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Qaytadan'), info]));
    const W = Math.min(window.innerWidth - 24, 560);
    const pw = Math.floor(W / 3);
    const area = U.el('div', { style: `display:flex;gap:0;width:${pw * 3}px;touch-action:manipulation` });
    root.append(area);

    function reset() {
      pegs = [[], [], []];
      for (let d = D; d >= 1; d--) pegs[0].push(d);
      sel = -1; moves = 0; done = false; draw();
    }
    function draw() {
      area.innerHTML = '';
      const dh = Math.min(28, Math.floor(220 / D));
      const H = dh * (D + 1) + 30;
      pegs.forEach((peg, pi) => {
        const col = U.el('div', { style: `position:relative;width:${pw}px;height:${H}px;cursor:pointer;border-radius:12px;background:${sel === pi ? '#22284a' : 'transparent'}`, onclick: () => clickPeg(pi) });
        col.append(U.el('div', { style: `position:absolute;left:${pw / 2 - 5}px;bottom:14px;width:10px;height:${H - 24}px;background:#59609a;border-radius:5px` }));
        col.append(U.el('div', { style: `position:absolute;left:6px;right:6px;bottom:6px;height:10px;background:#59609a;border-radius:5px` }));
        peg.forEach((d, k) => {
          const w = 26 + (pw - 40) * d / D;
          const lifted = sel === pi && k === peg.length - 1;
          col.append(U.el('div', { style: `position:absolute;left:${(pw - w) / 2}px;bottom:${16 + k * dh + (lifted ? 14 : 0)}px;width:${w}px;height:${dh - 3}px;background:${COLORS[d - 1]};border-radius:${dh / 2}px;box-shadow:${lifted ? '0 0 0 3px #fff' : 'inset 0 -3px 0 rgba(0,0,0,.25)'};transition:bottom .1s` }));
        });
        col.append(U.el('div', { style: 'position:absolute;bottom:-22px;width:100%;text-align:center;color:#9aa0c3;font-size:13px' }, String(pi + 1)));
        area.append(col);
      });
      area.style.marginBottom = '22px';
      const min = 2 ** D - 1, b = U.best('hanoi-' + D);
      info.textContent = `Yurish: ${moves} · Eng kam: ${min}` + (b != null ? ` · Rekord: ${b}` : '');
      if (!done) ctx.status(sel < 0 ? 'Disk olish uchun ustunni tanlang' : 'Diskni qaysi ustunga qo\'yasiz?');
    }
    function clickPeg(pi) {
      if (done) return;
      if (sel < 0) { if (pegs[pi].length) sel = pi; draw(); return; }
      if (pi === sel) { sel = -1; draw(); return; }
      const d = pegs[sel][pegs[sel].length - 1], top = pegs[pi][pegs[pi].length - 1];
      if (top != null && top < d) { ctx.status('Katta diskni kichik disk ustiga qo\'yib bo\'lmaydi!'); return; }
      pegs[pi].push(pegs[sel].pop()); sel = -1; moves++;
      if (pegs[2].length === D) {
        done = true; draw();
        const min = 2 ** D - 1, b = U.best('hanoi-' + D, moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurish` + (moves === min ? ' — mukammal natija!' : ` (eng kami ${min})`) + (b === moves ? ' · Yangi rekord!' : ''));
      } else draw();
    }
    ctx.on(window, 'keydown', e => { if (e.key >= '1' && e.key <= '3') clickPeg(+e.key - 1); });
    reset();
  },
});
