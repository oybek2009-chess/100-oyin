GAMES.register({
  n: 82,
  id: 'scramble',
  name: 'Aralash harflar',
  cat: 'aql',
  icon: '🔤',
  players: '1 kishi',
  desc: "Aralashib ketgan harflardan so'zni tiklang — vaqt cheklangan!",
  rules: "Harflar aralashtirilgan, ulardan to'g'ri so'zni tuzing.\nHarf plitkalarini bosing (yoki klaviaturada yozing) — ular javob qatoriga tushadi. Javobdagi harfni bossangiz, u qaytadi. Backspace — oxirgi harfni o'chiradi.\nVaqt: 90 soniya. Har bir topilgan so'z: harflar soni × 10 ball.\n\"Yordam\" keyingi to'g'ri harfni qo'yadi (−5 ball), \"O'tkazish\" so'zni almashtiradi (−3 soniya).\nSo'zlarda o' va g' yo'q.",
  start(root, ctx) {
    const WORDS = ('olma anor uzum behi limon banan tarvuz qovun anjir gilos olcha xurmo ' +
      'mushuk kuchuk sigir tulki quyon ayiq zebra jirafa maymun kiyik eshak tovuq burgut kaptar baliq ilon ' +
      'kitob qalam daftar maktab deraza eshik gilam piyola qoshiq pichoq stol soat chiroq sandiq yostiq ' +
      'daryo dengiz osmon quyosh bulut shamol yulduz buloq kamalak vodiy orol ' +
      'mashina avtobus poyezd samolyot kema tramvay metro taksi qayiq arava ' +
      'shifokor oshpaz dehqon rassom muallim haydovchi ' +
      'non sabzi piyoz kartoshka karam bodring pomidor guruch shakar asal sut choy palov somsa ' +
      'bahor yoz kuz qish hafta kecha kunduz bayram mehmon bozor shahar qishloq maydon ' +
      'telefon kompyuter rasm qamchi gul lola chinor archa daraxt').split(' ').filter(w => w.length >= 3 && w.length <= 9);
    const SET = new Set(WORDS);
    const TIME = 90;
    let word, tiles, answer, score, left, over, used, hintsUsed, lastTick;

    const top = U.el('div', { class: 'row', style: 'gap:16px;font-size:16px' });
    const bar = U.el('div', { style: 'width:100%;max-width:520px;height:8px;background:#22273f;border-radius:6px;overflow:hidden' });
    const barIn = U.el('div', { style: 'height:100%;background:#5ad1a6;width:100%' }); bar.append(barIn);
    const ansEl = U.el('div', { style: 'display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:58px' });
    const tileEl = U.el('div', { style: 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;min-height:58px' });
    const msg = U.el('div', { class: 'muted', style: 'min-height:22px' });
    const hintB = U.el('button', { class: 'btn', text: '💡 Yordam', onclick: hint });
    const skipB = U.el('button', { class: 'btn', text: "⏭ O'tkazish", onclick: skip });
    const clrB = U.el('button', { class: 'btn', text: '↺ Tozalash', onclick: () => { if (over) return; answer.filter(x => !x.hint).forEach(x => { x.t.used = false; }); answer = answer.filter(x => x.hint); render(); } });
    const newB = U.el('button', { class: 'btn primary', text: "Yangi o'yin", onclick: reset });
    root.append(top, bar, ansEl, tileEl, msg, U.el('div', { class: 'row' }, [hintB, clrB, skipB, newB]));

    const tileStyle = (bg, col) => `width:48px;height:52px;display:flex;align-items:center;justify-content:center;border-radius:10px;font-size:24px;font-weight:700;text-transform:uppercase;cursor:pointer;background:${bg};color:${col};border:1px solid #2f3555`;

    function reset() {
      score = 0; left = TIME; over = false; used = new Set();
      lastTick = performance.now();
      nextWord(); msg.textContent = '';
    }
    function nextWord() {
      const pool = WORDS.filter(w => !used.has(w));
      word = U.pick(pool.length ? pool : WORDS); used.add(word);
      let letters;
      let guard = 0;
      do { letters = U.shuffle([...word]); guard++; } while (letters.join('') === word && guard < 50);
      tiles = letters.map((ch, i) => ({ ch, i, used: false }));
      answer = []; hintsUsed = 0;
      render();
    }
    function render() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `⏱ ${Math.ceil(left)} s` }), U.el('span', { text: `⭐ ${score} ball` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('scramble') ?? 0}` }));
      barIn.style.width = (left / TIME * 100) + '%';
      barIn.style.background = left < 15 ? '#ff6b6b' : '#5ad1a6';
      ansEl.innerHTML = '';
      for (let k = 0; k < word.length; k++) {
        const a = answer[k];
        if (a) ansEl.append(U.el('div', { style: tileStyle(a.hint ? '#3b4a9e' : '#ffb547', a.hint ? '#fff' : '#1b1b1b'), onclick: () => removeAt(k) }, a.t.ch));
        else ansEl.append(U.el('div', { style: tileStyle('transparent', '#fff') + ';border:2px dashed #2f3555;cursor:default' }));
      }
      tileEl.innerHTML = '';
      for (const t of tiles) tileEl.append(U.el('div', { style: tileStyle('#22273f', '#e8eaf6') + (t.used ? ';visibility:hidden' : ''), onclick: () => add(t) }, t.ch));
      if (over) ctx.status(`Vaqt tugadi! Natija: ${score} ball. Rekord: ${U.best('scramble') ?? 0}`);
      else ctx.status("So'zni tuzing!");
    }
    function add(t) {
      if (over || t.used || answer.length >= word.length) return;
      t.used = true; answer.push({ t }); check();
    }
    function removeAt(k) {
      if (over) return;
      if (answer[k].hint) return;
      const removed = answer.splice(k);
      removed.forEach(a => { if (!a.hint) a.t.used = false; else answer.push(a); });
      render();
    }
    function back() {
      if (over) return;
      const a = answer[answer.length - 1];
      if (!a || a.hint) return render();
      answer.pop(); a.t.used = false; render();
    }
    function check() {
      if (answer.length === word.length) {
        const s = answer.map(a => a.t.ch).join('');
        if (s === word || SET.has(s)) {
          const pts = Math.max(0, word.length * 10 - hintsUsed * 5);
          score += pts; msg.innerHTML = '';
          msg.append(U.el('span', { style: 'color:#5ad1a6', text: `✔ ${s.toUpperCase()} (+${pts})` }));
          nextWord(); return;
        } else {
          msg.innerHTML = ''; msg.append(U.el('span', { style: 'color:#ff6b6b', text: "✘ Bu so'z emas, qayta urinib ko'ring" }));
        }
      }
      render();
    }
    function hint() {
      if (over) return;
      // remove all non-hint letters, then place the next correct letter
      answer.filter(a => !a.hint).forEach(a => { a.t.used = false; });
      answer = answer.filter(a => a.hint);
      const k = answer.length;
      if (k >= word.length) return render();
      const t = tiles.find(t => !t.used && t.ch === word[k]);
      if (!t) return render();
      t.used = true; answer.push({ t, hint: true }); hintsUsed++;
      check();
    }
    function skip() {
      if (over) return;
      msg.innerHTML = ''; msg.append(U.el('span', { class: 'muted', text: `O'tkazildi: ${word.toUpperCase()}` }));
      left = Math.max(0, left - 3); nextWord();
    }
    ctx.on(window, 'keydown', e => {
      if (over) { if (e.key === 'Enter') reset(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); back(); return; }
      const k = (e.key || '').toLowerCase();
      if (k.length === 1) { const t = tiles.find(t => !t.used && t.ch === k); if (t) add(t); }
    });
    ctx.every(() => {
      if (over) return;
      left = Math.max(0, left - 0.25);
      if (left <= 0) { over = true; U.best('scramble', score); render(); return; }
      top.firstChild.textContent = `⏱ ${Math.ceil(left)} s`;
      barIn.style.width = (left / TIME * 100) + '%';
      barIn.style.background = left < 15 ? '#ff6b6b' : '#5ad1a6';
    }, 250);
    reset();
  },
});
