GAMES.register({
  n: 39,
  id: 'code-break',
  name: 'Kod topish',
  cat: 'boshqotirma',
  icon: '🔐',
  players: '1 kishi',
  desc: `Kompyuter yashirgan 4 rangli kodni 10 urinishda toping.`,
  rules: `Kompyuter 6 ta rangdan 4 ta rangli maxfiy kod tuzadi (ranglar takrorlanishi mumkin).
Pastdagi rang tugmalarini bosib taxminingizni tering, so'ng "Tekshirish"ni bosing. Katakni bosib uni tozalash mumkin.
Javob belgilari: ● qora — rang ham, joy ham to'g'ri; ○ oq — rang bor, lekin joyi boshqa.
Belgilar tartibi kod joylariga mos kelmaydi. 10 urinishda topsangiz — yutasiz.
Klaviatura: 1–6 rang, Backspace — o'chirish, Enter — tekshirish.`,
  start(root, ctx) {
    const P = 4, K = 6, MAX = 10;
    const COLORS = ['#ff6b6b', '#ffb547', '#ffe066', '#5ad1a6', '#5aa9ff', '#b48cff'];
    let secret, rows, cur, over;
    root.append(U.el('div', { class: 'row' }, [U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi o\'yin')]));
    const secretEl = U.el('div', { style: 'display:flex;gap:8px;padding:8px 12px;background:#22273f;border-radius:10px' });
    const list = U.el('div', { style: 'display:flex;flex-direction:column;gap:6px;background:#181c2f;padding:10px;border-radius:12px;border:1px solid #2f3555' });
    const pad = U.el('div', { class: 'row' });
    root.append(secretEl, list, pad);
    COLORS.forEach((c, k) => pad.append(U.el('button', { style: `width:44px;height:44px;border-radius:50%;border:3px solid #0f1220;background:${c};cursor:pointer;box-shadow:0 2px 0 rgba(0,0,0,.4)`, onclick: () => add(k) })));
    pad.append(U.el('button', { class: 'btn', onclick: back }, '⌫'), U.el('button', { class: 'btn primary', onclick: submit }, 'Tekshirish'));

    function score(guess) {
      let black = 0, white = 0; const a = Array(K).fill(0), b = Array(K).fill(0);
      for (let i = 0; i < P; i++) { if (guess[i] === secret[i]) black++; else { a[guess[i]]++; b[secret[i]]++; } }
      for (let k = 0; k < K; k++) white += Math.min(a[k], b[k]);
      return [black, white];
    }
    function reset() {
      secret = Array.from({ length: P }, () => U.rand(K));
      rows = []; cur = []; over = false; draw();
    }
    const peg = (c, s, extra = '') => U.el('div', { style: `width:${s}px;height:${s}px;border-radius:50%;${c == null ? 'background:#0f1220;box-shadow:inset 0 2px 3px rgba(0,0,0,.6)' : `background:${COLORS[c]};box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)`};${extra}` });
    function draw() {
      secretEl.innerHTML = '';
      for (let i = 0; i < P; i++) secretEl.append(over ? peg(secret[i], 34) : U.el('div', { style: 'width:34px;height:34px;border-radius:50%;background:#3a4170;display:flex;align-items:center;justify-content:center;font-weight:700;color:#9aa0c3' }, '?'));
      list.innerHTML = '';
      for (let r = 0; r < MAX; r++) {
        const isCur = r === rows.length && !over;
        const data = r < rows.length ? rows[r].g : isCur ? cur : [];
        const row = U.el('div', { style: `display:flex;align-items:center;gap:8px;padding:4px 8px;border-radius:8px;${isCur ? 'background:#2a3058;outline:2px solid #ffb547' : ''}` });
        row.append(U.el('span', { style: 'width:20px;color:#9aa0c3;font-size:13px;text-align:right' }, String(r + 1)));
        for (let i = 0; i < P; i++) {
          const pe = peg(data[i], 30, isCur && data[i] != null ? 'cursor:pointer' : '');
          if (isCur) pe.addEventListener('click', () => { if (cur[i] != null) { cur[i] = null; draw(); } });
          row.append(pe);
        }
        const fb = U.el('div', { style: 'display:grid;grid-template-columns:repeat(2,12px);gap:3px;margin-left:10px' });
        if (r < rows.length) {
          const [bl, wh] = rows[r].s;
          for (let k = 0; k < P; k++) fb.append(U.el('div', { style: `width:12px;height:12px;border-radius:50%;${k < bl ? 'background:#111;border:2px solid #e8eaf6' : k < bl + wh ? 'background:#fff;border:2px solid #fff' : 'background:#0f1220;border:2px solid #2f3555'}` }));
        } else for (let k = 0; k < P; k++) fb.append(U.el('div', { style: 'width:12px;height:12px;border-radius:50%;background:#0f1220;border:2px solid #2f3555' }));
        row.append(fb);
        list.append(row);
      }
      if (!over) ctx.status(`Urinish ${rows.length + 1}/${MAX}: ${cur.filter(x => x != null).length}/${P} rang tanlandi`);
    }
    function add(k) { if (over) return; let i = cur.findIndex(x => x == null); if (i < 0) i = cur.length; if (i >= P) return; cur[i] = k; draw(); }
    function back() { if (over) return; for (let i = P - 1; i >= 0; i--) if (cur[i] != null) { cur[i] = null; break; } draw(); }
    function submit() {
      if (over) return;
      if (cur.length < P || cur.some(x => x == null)) { ctx.status(`Avval ${P} ta rangni tanlang`); return; }
      const s = score(cur); rows.push({ g: cur.slice(), s }); cur = [];
      if (s[0] === P) {
        over = true; draw();
        const b = U.best('code-break', rows.length, false);
        ctx.status(`Siz yutdingiz! 🎉 Kod ${rows.length} urinishda topildi` + (b === rows.length ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
      } else if (rows.length >= MAX) {
        over = true; draw(); ctx.status('Urinishlar tugadi. Yutqazdingiz — maxfiy kod yuqorida ko\'rsatildi.');
      } else draw();
    }
    ctx.on(window, 'keydown', e => {
      if (e.key >= '1' && e.key <= String(K)) add(+e.key - 1);
      else if (e.key === 'Backspace') back();
      else if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    reset();
  },
});
