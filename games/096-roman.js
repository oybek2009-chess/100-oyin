GAMES.register({
  n: 96,
  id: 'roman',
  name: 'Rim raqamlari',
  cat: 'aql',
  icon: '🏛️',
  players: '1 kishi',
  desc: "Rim raqamlarini arab raqamlariga va aksincha aylantiring.",
  rules: "Rim raqamlari: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.\nKichik belgi kattasidan oldin kelsa, ayiriladi: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.\n10 ta savol: ba'zilarida 4 ta variantdan birini tanlaysiz, ba'zilarida javobni o'zingiz yozasiz (raqam tugmalari yoki klaviatura, Enter — tekshirish).\nSonlar asta-sekin kattalashadi (3999 gacha).\nRekord — eng ko'p to'g'ri javob.",
  start(root, ctx) {
    const MAP = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    const toR = n => { let s = ''; for (const [v, r] of MAP) while (n >= v) { s += r; n -= v; } return s; };
    const ROUNDS = 10;
    let qi, score, cur, answered, typed;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const qEl = U.el('div', { style: 'text-align:center;min-height:110px;display:flex;flex-direction:column;justify-content:center;gap:6px' });
    const area = U.el('div', { style: 'width:100%;max-width:520px;display:flex;flex-direction:column;align-items:center;gap:10px' });
    const nextB = U.el('button', { class: 'btn primary', text: 'Keyingi ➜', onclick: e => { e.currentTarget.blur(); next(); } });
    const legend = U.el('div', { class: 'muted', style: 'font-size:13px;text-align:center', text: 'I=1 · V=5 · X=10 · L=50 · C=100 · D=500 · M=1000' });
    root.append(top, qEl, area, nextB, legend);
    ctx.on(window, 'keydown', e => {
      if (!cur) return;
      if (cur.type === 'in' && !answered) {
        if (/^[0-9]$/.test(e.key)) inKey(e.key);
        else if (e.key === 'Backspace') { e.preventDefault(); inKey('⌫'); }
        else if (e.key === 'Enter') { e.preventDefault(); inKey('OK'); }
      } else if (!answered && /^[1-4]$/.test(e.key)) { const b = area.querySelectorAll('button')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && (answered || qi >= ROUNDS)) { e.preventDefault(); next(); }
    });
    function range(i) { return i < 3 ? 50 : i < 6 ? 400 : i < 8 ? 1500 : 3999; }
    function distract(n, max) {
      const d = [1, 4, 5, 9, 10, 40, 50, 90, 100, 400, 500, 900, 1000];
      const set = new Set();
      for (const x of U.shuffle(d.slice())) { for (const s of [1, -1]) { const v = n + s * x; if (v >= 1 && v <= 3999 && v !== n) set.add(v); } }
      return U.shuffle([...set]).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)).slice(0, 6).sort(() => Math.random() - 0.5).slice(0, 3);
    }
    function reset() { qi = -1; score = 0; answered = true; nextB.textContent = 'Keyingi ➜'; next(); }
    function next() {
      if (qi >= ROUNDS) { reset(); return; }
      if (!answered) return;
      if (qi === ROUNDS - 1) {
        qi = ROUNDS; cur = null;
        const b = U.best('roman', score);
        top.innerHTML = ''; area.innerHTML = '';
        qEl.innerHTML = ''; qEl.append(U.el('div', { style: 'font-size:48px', text: score >= 8 ? '🏆' : score >= 5 ? '👍' : '📜' }), U.el('div', { style: 'font-size:22px', text: `Natija: ${score} / ${ROUNDS}` }));
        nextB.textContent = "Yana o'ynash";
        ctx.status(`O'yin tugadi! ${score} / ${ROUNDS}. Rekord: ${b}`);
        return;
      }
      qi++; answered = false; typed = '';
      const n = U.randInt(1, range(qi));
      const type = U.pick(['r2a', 'a2r', 'in']);
      cur = { n, type, r: toR(n) };
      top.innerHTML = '';
      top.append(U.el('span', { text: `Savol ${qi + 1} / ${ROUNDS}` }), U.el('span', { style: 'color:#5ad1a6', text: `Ball: ${score}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('roman') ?? 0}` }));
      qEl.innerHTML = ''; area.innerHTML = '';
      const big = t => U.el('div', { style: 'font-size:46px;font-weight:800;letter-spacing:3px;color:#ffb547;font-family:Georgia,serif', text: t });
      if (type === 'a2r') {
        qEl.append(U.el('div', { class: 'muted', text: 'Bu son Rim raqamlarida qanday yoziladi?' }), big(String(n)));
        const opts = U.shuffle([n, ...distract(n)]);
        mc(opts.map(v => toR(v)), cur.r, true);
      } else {
        qEl.append(U.el('div', { class: 'muted', text: 'Bu qaysi son?' }), big(cur.r));
        if (type === 'r2a') mc(U.shuffle([n, ...distract(n)]).map(String), String(n), false);
        else inputUI();
      }
      nextB.style.visibility = 'hidden';
      ctx.status(type === 'in' ? 'Javobni yozing' : 'Javobni tanlang');
    }
    function mc(opts, right, roman) {
      const g = U.el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%' });
      opts.forEach((o, i) => {
        const b = U.el('button', { class: 'btn', style: `justify-content:center;padding:14px 6px;font-size:${roman && o.length > 9 ? 15 : 19}px;white-space:normal;word-break:break-all;${roman ? 'font-family:Georgia,serif;letter-spacing:1px' : ''}` }, [U.el('span', { class: 'muted', style: 'font-size:12px;font-family:system-ui', text: `${i + 1}.` }), o]);
        b.onclick = () => {
          b.blur(); if (answered) return; answered = true;
          const ok = o === right; if (ok) score++;
          [...g.children].forEach((x, j) => {
            if (opts[j] === right) { x.style.background = '#5ad1a6'; x.style.color = '#10231c'; x.style.borderColor = '#5ad1a6'; }
            else if (x === b) { x.style.background = '#5a2430'; x.style.borderColor = '#ff6b6b'; }
          });
          done(ok);
        };
        g.append(b);
      });
      area.append(g);
    }
    let disp;
    function inputUI() {
      disp = U.el('div', { style: 'font-size:32px;min-width:160px;min-height:50px;text-align:center;background:#181c2f;border:2px solid #2f3555;border-radius:12px;padding:4px 14px', text: ' ' });
      const pad = U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,68px);gap:8px' });
      for (const k of ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', 'OK']) pad.append(U.el('button', { class: 'btn' + (k === 'OK' ? ' primary' : ''), style: 'height:52px;justify-content:center;font-size:21px', text: k, onclick: e => { e.currentTarget.blur(); inKey(k); } }));
      area.append(disp, pad);
    }
    function inKey(k) {
      if (answered || !cur || cur.type !== 'in') return;
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === 'OK') {
        if (!typed) return;
        answered = true;
        const ok = +typed === cur.n; if (ok) score++;
        disp.style.borderColor = ok ? '#5ad1a6' : '#ff6b6b';
        done(ok);
        return;
      } else if (typed.length < 4) typed = (typed + k).replace(/^0+/, '');
      disp.textContent = typed || ' ';
    }
    function done(ok) {
      top.children[1].textContent = `Ball: ${score}`;
      nextB.style.visibility = '';
      nextB.textContent = qi === ROUNDS - 1 ? 'Natija ➜' : 'Keyingi ➜';
      ctx.status(ok ? "To'g'ri! ✔" : `Noto'g'ri. ${cur.r} = ${cur.n}`);
    }
    reset();
  },
});
