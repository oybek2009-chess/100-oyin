GAMES.register({
  n: 100,
  id: 'quick-count',
  name: 'Tez sanash',
  cat: 'aql',
  icon: '👀',
  players: '1 kishi',
  desc: "Emojilar bir lahzaga ko'rinadi — ulardan nechtasi kerakli turda edi?",
  rules: "Avval qaysi emojini sanash kerakligi aytiladi, keyin maydonda turli emojilar qisqa vaqt ko'rinadi.\nKerakli emojilarni tez sanang! So'ng 4 ta variantdan to'g'ri sonni tanlang (yoki klaviatura 1–4).\n10 ta raund: emojilar ko'payib, ko'rsatish vaqti qisqarib boradi.\nRekord — eng ko'p to'g'ri javob.",
  start(root, ctx) {
    const SETS = [['🍎', '🍐', '🍊', '🍋'], ['🐶', '🐱', '🐭', '🐰'], ['⭐', '🌙', '☀️', '☁️'], ['🚗', '🚕', '🚌', '🚑'], ['⚽', '🏀', '🎾', '🏐'], ['🌸', '🌼', '🌻', '🌷'], ['🍇', '🍓', '🍒', '🍉']];
    const ROUNDS = 10, COLS = 8, ROWS = 5;
    let qi, score, answered, target, count, rid = 0;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const ask = U.el('div', { style: 'font-size:22px;min-height:40px;text-align:center' });
    const field = U.el('div', { style: 'position:relative;width:100%;max-width:520px;aspect-ratio:8/5;background:#181c2f;border:1px solid #2f3555;border-radius:14px;overflow:hidden' });
    const opts = U.el('div', { style: 'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;max-width:520px;min-height:56px' });
    const nextB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: e => { e.currentTarget.blur(); next(); } });
    root.append(top, ask, field, opts, nextB);
    ctx.on(window, 'keydown', e => {
      if (!answered && /^[1-4]$/.test(e.key)) { const b = opts.children[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
    });
    function drawTop() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `Raund ${Math.max(1, Math.min(ROUNDS, qi + 1))} / ${ROUNDS}` }), U.el('span', { style: 'color:#5ad1a6', text: `Ball: ${score}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('quick-count') ?? 0}` }));
    }
    function reset() { qi = -1; score = 0; answered = true; next(); }
    function next() {
      if (qi >= ROUNDS || qi == null) { reset(); return; }
      if (!answered) return;
      if (qi === ROUNDS - 1) {
        qi = ROUNDS; rid++;
        const b = U.best('quick-count', score);
        opts.innerHTML = ''; field.innerHTML = ''; drawTop();
        field.append(U.el('div', { style: 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:30px;flex-direction:column' }, [U.el('div', { style: 'font-size:56px', text: score >= 8 ? '🏆' : score >= 5 ? '👍' : '👀' }), `${score} / ${ROUNDS}`]));
        ask.textContent = '';
        nextB.textContent = "Yana o'ynash"; nextB.style.visibility = '';
        ctx.status(`O'yin tugadi! ${score} / ${ROUNDS} to'g'ri. Rekord: ${b}`);
        return;
      }
      qi++; answered = false; const my = ++rid;
      drawTop();
      const set = U.pick(SETS);
      target = set[0 + U.rand(set.length)];
      const others = set.filter(x => x !== target);
      count = U.randInt(2 + Math.floor(qi / 2), 5 + qi);
      const total = Math.min(COLS * ROWS - 2, count + U.randInt(4 + qi, 8 + qi * 2));
      const items = [...Array(count).fill(target), ...Array.from({ length: total - count }, () => U.pick(others))];
      const slots = U.shuffle([...Array(COLS * ROWS).keys()]).slice(0, items.length);
      field.innerHTML = ''; opts.innerHTML = '';
      nextB.style.visibility = 'hidden';
      ask.innerHTML = ''; ask.append('Sanang: ', U.el('span', { style: 'font-size:34px', text: target }));
      ctx.status('Tayyorlaning…');
      const showMs = Math.max(1100, 2600 - qi * 160);
      ctx.after(() => {
        if (my !== rid) return;
        items.forEach((it, i) => {
          const s = slots[i], c = s % COLS, r = Math.floor(s / COLS);
          const x = (c + 0.5 + (Math.random() - 0.5) * 0.5) / COLS * 100, y = (r + 0.5 + (Math.random() - 0.5) * 0.5) / ROWS * 100;
          field.append(U.el('div', { style: `position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%) rotate(${U.randInt(-20, 20)}deg);font-size:clamp(20px,6vw,34px);line-height:1`, text: it }));
        });
        ctx.status('Sanang!');
      }, 900);
      ctx.after(() => {
        if (my !== rid) return;
        field.innerHTML = '';
        field.append(U.el('div', { style: 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:64px;color:#2f3555', text: '?' }));
        ask.innerHTML = ''; ask.append('Nechta ', U.el('span', { style: 'font-size:34px', text: target }), ' bor edi?');
        const cand = new Set([count]);
        const deltas = U.shuffle([-2, -1, 1, 2, 3, -3]);
        for (const d of deltas) { if (cand.size >= 4) break; if (count + d >= 1) cand.add(count + d); }
        const choices = [...cand].sort((a, b) => a - b);
        choices.forEach((v, i) => {
          const b = U.el('button', { class: 'btn', style: 'justify-content:center;padding:12px 4px;font-size:24px', text: String(v) });
          b.onclick = () => {
            b.blur(); if (answered) return; answered = true;
            const ok = v === count; if (ok) score++;
            [...opts.children].forEach((x, j) => {
              if (choices[j] === count) { x.style.background = '#5ad1a6'; x.style.color = '#10231c'; x.style.borderColor = '#5ad1a6'; }
              else if (x === b) { x.style.background = '#5a2430'; x.style.borderColor = '#ff6b6b'; }
            });
            // reveal the field again with targets highlighted
            field.innerHTML = '';
            items.forEach((it, k) => {
              const s = slots[k], c = s % COLS, r = Math.floor(s / COLS);
              field.append(U.el('div', { style: `position:absolute;left:${(c + 0.5) / COLS * 100}%;top:${(r + 0.5) / ROWS * 100}%;transform:translate(-50%,-50%);font-size:clamp(18px,5vw,30px);line-height:1;opacity:${it === target ? 1 : 0.2}`, text: it }));
            });
            drawTop();
            nextB.style.visibility = ''; nextB.textContent = qi === ROUNDS - 1 ? 'Natija ➜' : 'Keyingi ➜';
            ctx.status(ok ? "To'g'ri! ✔" : `Noto'g'ri. ${count} ta edi.`);
          };
          opts.append(b);
        });
        ctx.status('Javobni tanlang');
      }, 900 + showMs);
    }
    qi = null; score = 0; answered = true;
    top.append(U.el('span', { class: 'muted', text: `Rekord: ${U.best('quick-count') ?? 0}` }));
    field.append(U.el('div', { style: 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:56px', text: '👀' }));
    ctx.status('"Boshlash" ni bosing');
  },
});
