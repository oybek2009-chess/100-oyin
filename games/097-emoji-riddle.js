GAMES.register({
  n: 97,
  id: 'emoji-riddle',
  name: 'Emoji topishmoq',
  cat: 'aql',
  icon: '🤔',
  players: '1 kishi',
  desc: "Emojilar qaysi so'z yoki iborani yashirgan? Toping!",
  rules: "Har bir savolda bir nechta emoji ko'rsatiladi — ular birgalikda bitta so'z yoki iborani anglatadi.\n4 ta variantdan to'g'risini tanlang (sichqoncha/barmoq yoki klaviatura 1–4).\n10 ta savol, har bir to'g'ri javob — 1 ball. Savollar 40 dan ortiq topishmoqdan tasodifiy tanlanadi.\nRekord — eng ko'p to'g'ri javob.",
  start(root, ctx) {
    const R = [
      ['☀️🌻', 'kungaboqar'], ['🐝🍯', 'asalari'], ['🔥🚒', "o't o'chiruvchi"], ['🧊🍦', 'muzqaymoq'], ['✈️🛬', 'aeroport'],
      ['🎂🎉', "tug'ilgan kun"], ['📚🏫', 'maktab'], ['👨‍⚕️🏥', 'shifoxona'], ['🍚🥕🥩', 'palov'], ['🎅🎁', 'Qorbobo'],
      ['🎄🎆', 'Yangi yil'], ['🌱🍲', 'sumalak'], ['🐟🎣', 'baliq ovi'], ['🦷👨‍⚕️', 'tish shifokori'], ['🚂🛤️', "temir yo'l"],
      ['🌧️☂️', 'soyabon'], ['🧠💡', "g'oya"], ['🌍🗺️', 'xarita'], ['🏃🏁', 'poyga'], ['🎤🎵', "qo'shiq"],
      ['👑🏰', 'saroy'], ['💍👰🤵', "to'y"], ['🌙😴', 'uyqu'], ['🐄🥛', 'sut'], ['🚀👨‍🚀', 'kosmonavt'],
      ['📖✍️', 'yozuvchi'], ['🎨🖌️', 'rassom'], ['🍳👨‍🍳', 'oshpaz'], ['🧵✂️', 'tikuvchi'], ['💈✂️', 'sartarosh'],
      ['🌊🏖️', 'dengiz sohili'], ['🏔️⛷️', "tog' chang'isi"], ['🐫🏜️', "cho'l kemasi"], ['⏳⌛', 'vaqt'], ['🌞🕶️', 'yoz'],
      ['🍂🍁', 'kuz'], ['❄️☃️', 'qish'], ['🌱🌷', 'bahor'], ['💰🏦', 'bank'], ['📮✉️', 'pochta'],
      ['🦁👑', 'hayvonlar shohi'], ['🧸🎁', "o'yinchoq"], ['🦉🌙', "boyo'g'li"], ['🎓📜', 'diplom'], ['🌧️🌈', 'kamalak'],
      ['🐓🌅', 'tong'], ['⚽🥅', 'gol'], ['🍞🔥', 'tandir non'], ['🍃🍵', 'choy'], ['🚗⛽', 'benzin'],
    ];
    const ROUNDS = 10;
    let qs, qi, score, answered;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const emo = U.el('div', { style: 'font-size:72px;letter-spacing:8px;min-height:100px;text-align:center;line-height:1.3' });
    const opts = U.el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:520px' });
    const nextB = U.el('button', { class: 'btn primary', text: 'Keyingi ➜', onclick: e => { e.currentTarget.blur(); next(); } });
    root.append(top, emo, opts, nextB);
    ctx.on(window, 'keydown', e => {
      if (!answered && /^[1-4]$/.test(e.key)) { const b = opts.children[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
    });
    function reset() { qs = U.shuffle(R.slice()).slice(0, ROUNDS); qi = -1; score = 0; answered = true; nextB.textContent = 'Keyingi ➜'; next(); }
    function next() {
      if (qi >= ROUNDS) { reset(); return; }
      if (!answered) return;
      if (qi === ROUNDS - 1) {
        qi = ROUNDS;
        const b = U.best('emoji-riddle', score);
        top.innerHTML = ''; opts.innerHTML = '';
        emo.textContent = score >= 8 ? '🏆' : score >= 5 ? '😊' : '🙈';
        nextB.textContent = "Yana o'ynash";
        ctx.status(`O'yin tugadi! ${score} / ${ROUNDS} to'g'ri. Rekord: ${b}`);
        return;
      }
      qi++; answered = false;
      const [e, ans] = qs[qi];
      emo.textContent = e;
      const wrong = U.shuffle(R.filter(r => r[1] !== ans).map(r => r[1])).slice(0, 3);
      const choices = U.shuffle([ans, ...wrong]);
      top.innerHTML = '';
      top.append(U.el('span', { text: `Savol ${qi + 1} / ${ROUNDS}` }), U.el('span', { style: 'color:#5ad1a6', text: `Ball: ${score}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('emoji-riddle') ?? 0}` }));
      opts.innerHTML = '';
      choices.forEach((c, i) => {
        const b = U.el('button', { class: 'btn', style: 'justify-content:center;padding:14px 8px;font-size:17px;white-space:normal;text-align:center', text: `${i + 1}. ${c}` });
        b.onclick = () => {
          b.blur(); if (answered) return; answered = true;
          const ok = c === ans; if (ok) score++;
          [...opts.children].forEach((x, j) => {
            if (choices[j] === ans) { x.style.background = '#5ad1a6'; x.style.color = '#10231c'; x.style.borderColor = '#5ad1a6'; }
            else if (x === b) { x.style.background = '#5a2430'; x.style.borderColor = '#ff6b6b'; }
          });
          top.children[1].textContent = `Ball: ${score}`;
          nextB.style.visibility = '';
          nextB.textContent = qi === ROUNDS - 1 ? 'Natija ➜' : 'Keyingi ➜';
          ctx.status(ok ? "To'g'ri! ✔" : `Noto'g'ri. Javob: ${ans}`);
        };
        opts.append(b);
      });
      nextB.style.visibility = 'hidden';
      ctx.status('Bu nima?');
    }
    reset();
  },
});
