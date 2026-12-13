GAMES.register({
  n: 85,
  id: 'guess-number',
  name: 'Sonni top',
  cat: 'aql',
  icon: '🔢',
  players: '1 kishi',
  desc: "Kompyuter 1 dan 100 gacha son o'yladi — uni eng kam urinishda toping.",
  rules: "Kompyuter 1 dan 100 gacha bitta son o'ylaydi.\nSiz son kiritasiz, kompyuter \"Kattaroq\" yoki \"Kichikroq\" deb javob beradi.\nSonni eng kam urinishda topishga harakat qiling (7 ta urinish har doim yetarli!).\nKiritish: ekrandagi raqamlar yoki klaviatura, Enter — tekshirish.\nRekord — eng kam urinishlar soni.",
  start(root, ctx) {
    let secret, lo, hi, tries, typed, over, hist;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const rangeBar = U.el('div', { style: 'position:relative;width:100%;max-width:480px;height:26px;background:#22273f;border-radius:8px;overflow:hidden' });
    const rangeIn = U.el('div', { style: 'position:absolute;top:0;bottom:0;background:rgba(90,209,166,.35);border-left:2px solid #5ad1a6;border-right:2px solid #5ad1a6;transition:all .3s' });
    const rangeTxt = U.el('div', { style: 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px' });
    rangeBar.append(rangeIn, rangeTxt);
    const hint = U.el('div', { style: 'font-size:26px;font-weight:700;min-height:40px;text-align:center' });
    const disp = U.el('div', { style: 'font-size:34px;min-width:140px;min-height:52px;text-align:center;background:#181c2f;border:2px solid #2f3555;border-radius:12px;padding:4px 14px' });
    const pad = U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,72px);gap:8px' });
    const histEl = U.el('div', { class: 'row', style: 'max-width:520px' });
    const newB = U.el('button', { class: 'btn', text: "Yangi o'yin", onclick: e => { e.currentTarget.blur(); reset(); } });
    root.append(top, rangeBar, hint, disp, pad, histEl, newB);
    for (const k of ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', 'OK']) {
      pad.append(U.el('button', { class: 'btn' + (k === 'OK' ? ' primary' : ''), style: 'height:56px;justify-content:center;font-size:22px', text: k, onclick: e => { e.currentTarget.blur(); key(k); } }));
    }
    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); over ? reset() : key('OK'); }
    });
    function reset() { secret = U.randInt(1, 100); lo = 1; hi = 100; tries = 0; typed = ''; over = false; hist = []; hint.textContent = "Son o'yladim! 🤔"; hint.style.color = ''; draw(); ctx.status('1 dan 100 gacha son kiriting'); }
    function draw() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `Urinishlar: ${tries}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('guess-number') ?? '—'}` }));
      rangeIn.style.left = ((lo - 1) / 100 * 100) + '%';
      rangeIn.style.width = ((hi - lo + 1) / 100 * 100) + '%';
      rangeTxt.textContent = over ? `Javob: ${secret}` : `Oraliq: ${lo} – ${hi}`;
      disp.textContent = typed || ' ';
      histEl.innerHTML = '';
      for (const h of hist) histEl.append(U.el('span', { style: `padding:3px 9px;border-radius:8px;background:#22273f;color:${h.r === 0 ? '#5ad1a6' : '#e8eaf6'}`, text: `${h.n} ${h.r > 0 ? '⬆' : h.r < 0 ? '⬇' : '✔'}` }));
    }
    function key(k) {
      if (over) return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        const n = +typed; typed = '';
        if (!n || n < 1 || n > 100) { hint.textContent = '1 dan 100 gacha son kiriting'; hint.style.color = '#ff6b6b'; draw(); return; }
        tries++;
        if (n === secret) {
          over = true; hist.push({ n, r: 0 });
          const best = U.best('guess-number', tries, false);
          hint.textContent = `🎉 ${secret}!`; hint.style.color = '#5ad1a6';
          ctx.status(`Siz yutdingiz! 🎉 ${tries} ta urinishda topdingiz. Rekord: ${best}`);
        } else if (n < secret) {
          hist.push({ n, r: 1 }); if (n >= lo) lo = n + 1;
          hint.textContent = `${n} dan kattaroq ⬆`; hint.style.color = '#ffb547';
          ctx.status(`Urinish ${tries}`);
        } else {
          hist.push({ n, r: -1 }); if (n <= hi) hi = n - 1;
          hint.textContent = `${n} dan kichikroq ⬇`; hint.style.color = '#ffb547';
          ctx.status(`Urinish ${tries}`);
        }
      } else if (typed.length < 3) { typed = (typed + k).replace(/^0+/, ''); }
      draw();
    }
    reset();
  },
});
