GAMES.register({
  n: 86,
  id: 'bulls-cows',
  name: 'Buqa va sigir',
  cat: 'aql',
  icon: '🐂',
  players: '1 kishi',
  desc: "Turli raqamlardan iborat 4 xonali sonni mantiq bilan toping.",
  rules: "Kompyuter 4 xonali son o'ylaydi: barcha raqamlari har xil (0 bilan boshlanishi ham mumkin).\nSiz 4 ta har xil raqamdan iborat taxmin kiritasiz.\n🐂 Buqa — raqam bor va o'z joyida turibdi.\n🐄 Sigir — raqam bor, lekin boshqa joyda.\nMasalan, son 1234, taxmin 1324 bo'lsa: 2 buqa (1 va 4), 2 sigir (3 va 2).\n4 buqa — g'alaba! Kiritish: raqam tugmalari yoki klaviatura, Enter — tekshirish.\nRekord — eng kam urinishlar soni.",
  start(root, ctx) {
    let secret, typed, tries, over, hist;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const slots = U.el('div', { style: 'display:flex;gap:8px' });
    const pad = U.el('div', { style: 'display:grid;grid-template-columns:repeat(5,58px);gap:8px' });
    const ctrl = U.el('div', { class: 'row' });
    const histEl = U.el('div', { style: 'width:100%;max-width:420px;display:flex;flex-direction:column;gap:4px;max-height:300px;overflow-y:auto' });
    root.append(top, slots, pad, ctrl, histEl);
    const digitBtns = [];
    for (let d = 0; d <= 9; d++) {
      const k = String((d + 1) % 10);
      const b = U.el('button', { class: 'btn', style: 'height:52px;justify-content:center;font-size:22px', text: k, onclick: e => { e.currentTarget.blur(); key(k); } });
      digitBtns[+k] = b; pad.append(b);
    }
    ctrl.append(
      U.el('button', { class: 'btn', text: "⌫ O'chirish", onclick: e => { e.currentTarget.blur(); key('⌫'); } }),
      U.el('button', { class: 'btn primary', text: 'Tekshirish', onclick: e => { e.currentTarget.blur(); key('OK'); } }),
      U.el('button', { class: 'btn', text: '🏳 Taslim', onclick: e => { e.currentTarget.blur(); giveUp(); } }),
      U.el('button', { class: 'btn', text: "Yangi o'yin", onclick: e => { e.currentTarget.blur(); reset(); } }));
    ctx.on(window, 'keydown', e => {
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
      else if (e.key === 'Enter') { e.preventDefault(); over ? reset() : key('OK'); }
    });
    function reset() {
      secret = U.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).join('');
      typed = ''; tries = 0; over = false; hist = []; draw(); ctx.status('4 ta har xil raqam kiriting');
    }
    function draw() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `Urinishlar: ${tries}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('bulls-cows') ?? '—'}` }));
      slots.innerHTML = '';
      for (let i = 0; i < 4; i++) {
        const ch = over ? secret[i] : typed[i];
        slots.append(U.el('div', { style: `width:56px;height:64px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:700;border-radius:12px;background:#181c2f;border:2px solid ${over ? '#5ad1a6' : i === typed.length ? '#ffb547' : '#2f3555'}` }, ch ?? ''));
      }
      digitBtns.forEach((b, d) => { b.disabled = over || typed.includes(String(d)); b.style.opacity = b.disabled ? '0.35' : ''; });
      histEl.innerHTML = '';
      hist.slice().reverse().forEach((h, i) => {
        histEl.append(U.el('div', { style: 'display:flex;justify-content:space-between;align-items:center;background:#181c2f;border:1px solid #2f3555;border-radius:10px;padding:6px 14px' }, [
          U.el('span', { class: 'muted', text: `#${hist.length - i}` }),
          U.el('span', { style: 'font-size:22px;letter-spacing:6px;font-weight:700', text: h.g }),
          U.el('span', { text: `🐂 ${h.b}   🐄 ${h.c}` })]));
      });
    }
    function key(k) {
      if (over) return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        if (typed.length < 4) { ctx.status('4 ta raqam kiriting'); return; }
        let b = 0, c = 0;
        for (let i = 0; i < 4; i++) { if (typed[i] === secret[i]) b++; else if (secret.includes(typed[i])) c++; }
        tries++; hist.push({ g: typed, b, c }); typed = '';
        if (b === 4) {
          over = true;
          const best = U.best('bulls-cows', tries, false);
          ctx.status(`Siz yutdingiz! 🎉 ${tries} ta urinishda topdingiz. Rekord: ${best}`);
        } else ctx.status(`${b} buqa, ${c} sigir`);
      } else if (typed.length < 4 && !typed.includes(k)) typed += k;
      draw();
    }
    function giveUp() { if (over) return; over = true; draw(); ctx.status(`Yutqazdingiz. Son: ${secret}`); }
    reset();
  },
});
