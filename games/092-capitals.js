GAMES.register({
  n: 92,
  id: 'capitals',
  name: 'Poytaxtlar',
  cat: 'aql',
  icon: '🌍',
  players: '1 kishi',
  desc: "Davlatlar va ularning poytaxtlarini qanchalik yaxshi bilasiz?",
  rules: "10 ta savol. Har birida 4 ta javob varianti bor — to'g'risini bosing (yoki klaviaturada 1–4).\nSavollar ikki xil: \"Davlatning poytaxti qaysi?\" yoki \"Bu shahar qaysi davlatning poytaxti?\"\nHar bir to'g'ri javob — 1 ball.\nRekord — eng ko'p to'g'ri javob.",
  start(root, ctx) {
    const DATA = [
      ["O'zbekiston", 'Toshkent'], ["Qozog'iston", 'Astana'], ["Qirg'iziston", 'Bishkek'], ['Tojikiston', 'Dushanbe'], ['Turkmaniston', 'Ashxobod'],
      ["Afg'oniston", 'Kobul'], ['Rossiya', 'Moskva'], ['Xitoy', 'Pekin'], ['Yaponiya', 'Tokio'], ['Hindiston', 'Nyu-Dehli'],
      ['Pokiston', 'Islomobod'], ['Eron', 'Tehron'], ['Turkiya', 'Anqara'], ['Ozarbayjon', 'Boku'], ['Gruziya', 'Tbilisi'],
      ['Armaniston', 'Yerevan'], ['Ukraina', 'Kiyev'], ['Belarus', 'Minsk'], ['Germaniya', 'Berlin'], ['Fransiya', 'Parij'],
      ['Italiya', 'Rim'], ['Ispaniya', 'Madrid'], ['Portugaliya', 'Lissabon'], ['Buyuk Britaniya', 'London'], ['Irlandiya', 'Dublin'],
      ['Niderlandiya', 'Amsterdam'], ['Belgiya', 'Bryussel'], ['Shveytsariya', 'Bern'], ['Avstriya', 'Vena'], ['Polsha', 'Varshava'],
      ['Chexiya', 'Praga'], ['Vengriya', 'Budapesht'], ['Ruminiya', 'Buxarest'], ['Bolgariya', 'Sofiya'], ['Gretsiya', 'Afina'],
      ['Shvetsiya', 'Stokgolm'], ['Norvegiya', 'Oslo'], ['Finlandiya', 'Xelsinki'], ['Daniya', 'Kopengagen'], ['Misr', 'Qohira'],
      ['Saudiya Arabistoni', 'Ar-Riyod'], ['Birlashgan Arab Amirliklari', 'Abu-Dabi'], ['Qatar', 'Doha'], ['Iroq', "Bag'dod"], ['Suriya', 'Damashq'],
      ['Iordaniya', 'Ammon'], ['Indoneziya', 'Jakarta'], ['Malayziya', 'Kuala-Lumpur'], ['Tailand', 'Bangkok'], ['Vyetnam', 'Xanoy'],
      ['Janubiy Koreya', 'Seul'], ['Mongoliya', 'Ulan-Bator'], ['AQSh', 'Vashington'], ['Kanada', 'Ottava'], ['Meksika', 'Mexiko'],
      ['Braziliya', 'Braziliya'], ['Argentina', 'Buenos-Ayres'], ['Chili', 'Santyago'], ['Peru', 'Lima'], ['Kolumbiya', 'Bogota'],
      ['Kuba', 'Gavana'], ['Avstraliya', 'Kanberra'], ['Yangi Zelandiya', 'Vellington'], ['Nigeriya', 'Abuja'], ['Keniya', 'Nayrobi'],
      ['Efiopiya', 'Addis-Abeba'], ['Marokash', 'Rabat'], ['Jazoir', 'Jazoir'], ['Bangladesh', 'Dakka'], ['Nepal', 'Katmandu'],
      ['Latviya', 'Riga'], ['Litva', 'Vilnyus'], ['Estoniya', 'Tallin'], ['Moldova', 'Kishinyov'], ['Serbiya', 'Belgrad'],
      ['Xorvatiya', 'Zagreb'], ['Slovakiya', 'Bratislava'], ['Ummon', 'Maskat'],
    ];
    const ROUNDS = 10;
    let qs, qi, score, answered, cur;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const qEl = U.el('div', { style: 'font-size:22px;text-align:center;min-height:64px;max-width:540px' });
    const opts = U.el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:520px' });
    const nextB = U.el('button', { class: 'btn primary', text: 'Keyingi ➜', onclick: e => { e.currentTarget.blur(); next(); } });
    root.append(top, qEl, opts, nextB);
    ctx.on(window, 'keydown', e => {
      if (/^[1-4]$/.test(e.key) && !answered) { const b = opts.children[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && (answered || qi >= ROUNDS)) { e.preventDefault(); next(); }
    });
    function reset() { qs = U.shuffle(DATA.slice()).slice(0, ROUNDS); qi = -1; score = 0; next(); }
    function next() {
      if (qi >= ROUNDS) { nextB.textContent = 'Keyingi ➜'; reset(); return; }
      if (qi >= ROUNDS - 1 && answered) {
        qi = ROUNDS; const b = U.best('capitals', score);
        top.innerHTML = ''; opts.innerHTML = '';
        qEl.innerHTML = '';
        qEl.append(U.el('div', { style: 'font-size:48px', text: score >= 8 ? '🏆' : score >= 5 ? '👍' : '📚' }), `Natija: ${score} / ${ROUNDS}`);
        nextB.textContent = "Yana o'ynash";
        ctx.status(`O'yin tugadi! ${score} / ${ROUNDS} to'g'ri. Rekord: ${b}`);
        return;
      }
      if (qi >= 0 && !answered) return;
      qi++; answered = false;
      const [country, cap] = qs[qi];
      const reverse = Math.random() < 0.3 && country !== cap;
      const field = reverse ? 0 : 1;
      const right = qs[qi][field];
      const wrongPool = U.shuffle(DATA.filter(d => d[field] !== right && d[0] !== country).map(d => d[field]));
      const choices = U.shuffle([right, ...[...new Set(wrongPool)].slice(0, 3)]);
      cur = { right };
      top.innerHTML = '';
      top.append(U.el('span', { text: `Savol ${qi + 1} / ${ROUNDS}` }), U.el('span', { style: 'color:#5ad1a6', text: `Ball: ${score}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('capitals') ?? 0}` }));
      qEl.innerHTML = '';
      if (reverse) qEl.append(U.el('b', { style: 'color:#ffb547', text: cap }), ' qaysi davlatning poytaxti?');
      else qEl.append(U.el('b', { style: 'color:#ffb547', text: country }), ' davlatining poytaxti qaysi?');
      opts.innerHTML = '';
      choices.forEach((c, i) => {
        const b = U.el('button', { class: 'btn', style: 'justify-content:center;padding:14px 8px;font-size:17px;white-space:normal;text-align:center', text: `${i + 1}. ${c}` });
        b.onclick = () => { b.blur(); choose(b, c); };
        opts.append(b);
      });
      nextB.style.visibility = 'hidden';
      ctx.status('Javobni tanlang');
    }
    function choose(b, c) {
      if (answered) return;
      answered = true;
      const ok = c === cur.right;
      if (ok) score++;
      [...opts.children].forEach(x => {
        const val = x.textContent.replace(/^\d\. /, '');
        if (val === cur.right) { x.style.background = '#5ad1a6'; x.style.color = '#10231c'; x.style.borderColor = '#5ad1a6'; }
        else if (x === b) { x.style.background = '#5a2430'; x.style.borderColor = '#ff6b6b'; }
        x.style.cursor = 'default';
      });
      top.children[1].textContent = `Ball: ${score}`;
      nextB.style.visibility = '';
      nextB.textContent = qi === ROUNDS - 1 ? 'Natija ➜' : 'Keyingi ➜';
      ctx.status(ok ? "To'g'ri! ✔" : `Noto'g'ri. To'g'ri javob: ${cur.right}`);
    }
    reset();
  },
});
