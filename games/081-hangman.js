GAMES.register({
  n: 81,
  id: 'hangman',
  name: "So'z top",
  cat: 'aql',
  icon: '🌸',
  players: '1 kishi',
  desc: "Yashirin so'zni harfma-harf toping — gulning barglari to'kilmasin!",
  rules: "Kompyuter so'z yashiradi, toifasi ko'rsatiladi.\nHarflarni ekrandagi klaviatura yoki kompyuter klaviaturasi orqali tanlang.\nHarf so'zda bo'lsa, u ochiladi. Bo'lmasa, guldan bitta barg to'kiladi.\n7 ta xato — 7 ta barg to'kilsa, yutqazasiz.\nSo'zlarda o' va g' harflari yo'q, \"sh\" va \"ch\" ikki alohida harf (s+h, c+h) sifatida yoziladi.\nKetma-ket topilgan so'zlar seriyasi rekord sifatida saqlanadi.",
  start(root, ctx) {
    const CATS = {
      'Hayvonlar': 'mushuk kuchuk sigir tulki quyon ayiq sher fil tuya echki tovuq burgut kaptar baliq ilon toshbaqa zebra jirafa maymun kiyik eshak bulbul chumoli asalari timsoh',
      'Mevalar': 'olma anor uzum shaftoli gilos olcha behi xurmo limon apelsin banan tarvuz qovun anjir mandarin',
      'Kasblar': 'shifokor muallim haydovchi oshpaz dehqon quruvchi sartarosh rassom yozuvchi uchuvchi sotuvchi duradgor temirchi',
      'Uy buyumlari': 'deraza eshik gilam choynak piyola qoshiq pichoq kitob soat karavot yostiq chiroq oyna sandiq kursi',
      'Tabiat': 'daryo dengiz osmon quyosh bulut shamol yulduz chaqmoq sharshara orol vodiy buloq kamalak tuproq',
      'Shaharlar': 'toshkent samarqand buxoro xiva andijon namangan termiz navoiy jizzax nukus qarshi guliston urganch',
      'Transport': 'mashina avtobus poyezd samolyot velosiped kema tramvay metro taksi vertolyot qayiq arava',
    };
    const WORDS = [];
    for (const [c, s] of Object.entries(CATS)) for (const w of s.split(' ')) WORDS.push({ c, w });
    const KEYS = 'qertyuiop asdfghjkl zxcvbnm'.split(' ');
    const MAXERR = 7;
    let word, cat, guessed, errors, over, streak = 0;

    const info = U.el('div', { class: 'muted', style: 'font-size:15px' });
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 200 200'); svg.setAttribute('width', '190'); svg.setAttribute('height', '190');
    const mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
    svg.append(mk('rect', { x: 20, y: 186, width: 160, height: 8, rx: 4, fill: '#3a2f22' }));
    svg.append(mk('path', { d: 'M100 186 C 98 160, 104 130, 100 100', stroke: '#5ad1a6', 'stroke-width': 5, fill: 'none' }));
    svg.append(mk('path', { d: 'M100 160 C 80 150, 70 158, 66 166 C 80 170, 92 166, 100 160Z', fill: '#3fa57f' }));
    svg.append(mk('path', { d: 'M101 145 C 120 135, 132 142, 136 150 C 122 154, 110 152, 101 145Z', fill: '#3fa57f' }));
    const petals = [];
    for (let i = 0; i < MAXERR; i++) {
      const g = mk('g', {});
      const ang = i * 360 / MAXERR;
      g.style.transformOrigin = '100px 70px';
      g.style.transition = 'transform 0.9s ease-in, opacity 0.9s ease-in';
      const p = mk('ellipse', { cx: 100, cy: 42, rx: 13, ry: 26, fill: i % 2 ? '#ff7aa8' : '#ff9ec0', stroke: '#d9577f', 'stroke-width': 1.5, transform: `rotate(${ang} 100 70)` });
      g.append(p); svg.append(g); petals.push(g);
    }
    const center = mk('circle', { cx: 100, cy: 70, r: 15, fill: '#ffb547', stroke: '#d48a1c', 'stroke-width': 2 });
    const face = mk('text', { x: 100, y: 76, 'text-anchor': 'middle', 'font-size': 16 });
    svg.append(center, face);

    const wordEl = U.el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:28px;font-weight:700;letter-spacing:1px' });
    const kb = U.el('div', { style: 'display:flex;flex-direction:column;gap:6px;align-items:center;width:100%;max-width:560px' });
    const again = U.el('button', { class: 'btn primary', text: "Yangi so'z", onclick: () => newWord() });
    root.append(info, svg, wordEl, kb, U.el('div', { class: 'row' }, [again]));

    const keyBtns = {};
    for (const row of KEYS) {
      const r = U.el('div', { style: 'display:flex;gap:5px;justify-content:center;width:100%' });
      for (const ch of row) {
        const b = U.el('button', { class: 'btn', style: 'flex:1;max-width:46px;min-width:0;padding:10px 0;justify-content:center;font-size:17px;text-transform:uppercase', text: ch, onclick: () => guess(ch) });
        keyBtns[ch] = b; r.append(b);
      }
      kb.append(r);
    }
    // 'c' is only used inside "ch"; keep it available.
    ctx.on(window, 'keydown', e => {
      const k = (e.key || '').toLowerCase();
      if (k.length === 1 && keyBtns[k]) { guess(k); e.preventDefault(); }
      else if (k === 'enter' && over) newWord();
    });

    function newWord() {
      let pick;
      do { pick = U.pick(WORDS); } while (word && pick.w === word && WORDS.length > 1);
      word = pick.w; cat = pick.c; guessed = new Set(); errors = 0; over = false;
      petals.forEach(p => { p.style.transform = ''; p.style.opacity = '1'; });
      for (const k in keyBtns) { const b = keyBtns[k]; b.disabled = false; b.style.background = ''; b.style.color = ''; b.style.opacity = ''; }
      render();
    }
    function render() {
      info.innerHTML = '';
      info.append('Toifa: ', U.el('b', { style: 'color:#ffb547', text: cat }), `  •  ${word.length} harf  •  Seriya: ${streak}  •  Rekord: ${U.best('hangman') ?? 0}`);
      wordEl.innerHTML = '';
      for (const ch of word) {
        const shown = guessed.has(ch) || over;
        wordEl.append(U.el('div', { style: `width:30px;border-bottom:3px solid ${shown && !guessed.has(ch) ? '#ff6b6b' : '#9aa0c3'};text-align:center;text-transform:uppercase;color:${guessed.has(ch) ? '#e8eaf6' : '#ff6b6b'};min-height:40px` }, shown ? ch : ''));
      }
      face.textContent = over ? (errors >= MAXERR ? '😢' : '😄') : (errors >= 5 ? '😟' : '🙂');
      const won = [...word].every(c => guessed.has(c));
      if (over && won) ctx.status(`Topdingiz! 🎉 So'z: ${word.toUpperCase()}. Seriya: ${streak}`);
      else if (over) ctx.status(`Yutqazdingiz. So'z: ${word.toUpperCase()}`);
      else ctx.status(`Xatolar: ${errors} / ${MAXERR}`);
    }
    function guess(ch) {
      if (over || guessed.has(ch) || !keyBtns[ch] || keyBtns[ch].disabled) return;
      guessed.add(ch);
      const b = keyBtns[ch]; b.disabled = true;
      if (word.includes(ch)) { b.style.background = '#5ad1a6'; b.style.color = '#10231c'; }
      else {
        b.style.opacity = '0.35';
        const p = petals[errors];
        const dx = U.randInt(-60, 60);
        p.style.transform = `translate(${dx}px, 120px) rotate(${U.randInt(-120, 120)}deg)`;
        p.style.opacity = '0';
        errors++;
      }
      const won = [...word].every(c => guessed.has(c));
      if (won) { over = true; streak++; U.best('hangman', streak); }
      else if (errors >= MAXERR) { over = true; streak = 0; }
      render();
    }
    newWord();
  },
});
