GAMES.register({
  n: 87,
  id: 'rps',
  name: "Tosh-qaychi-qog'oz",
  cat: 'aql',
  icon: '✊',
  players: '1 kishi',
  desc: "Kompyuterga qarshi 5 raundlik bellashuv — u sizning odatlaringizni o'rganadi!",
  rules: "Tosh qaychini sindiradi, qaychi qog'ozni qirqadi, qog'oz toshni o'raydi.\nTugmani bosing (yoki klaviatura: 1 — tosh, 2 — qaychi, 3 — qog'oz).\nBellashuv 5 raundgacha: birinchi bo'lib 3 raund yutgan g'olib. Durang raundlar hisobga kirmaydi.\nKompyuter sizning oldingi yurishlaringizdan qonuniyat izlaydi va keyingi yurishingizni taxmin qilishga urinadi. Oldindan aytib bo'lmaydigan bo'ling!\nRekord — ketma-ket yutilgan bellashuvlar soni.",
  start(root, ctx) {
    const M = [{ e: '✊', n: 'Tosh' }, { e: '✌️', n: 'Qaychi' }, { e: '✋', n: "Qog'oz" }];
    const beats = (a, b) => (a === 0 && b === 1) || (a === 1 && b === 2) || (a === 2 && b === 0);
    const counter = m => (m + 2) % 3; // move that beats m: tosh(0)<-qog'oz(2), qaychi(1)<-tosh(0), qog'oz(2)<-qaychi(1)
    // memory persists across matches within this session
    const trans = [[1, 1, 1], [1, 1, 1], [1, 1, 1]], freq = [1, 1, 1], afterResult = {};
    let last = null, lastRes = null, me, ai, round, over, streak = 0, busy = false, gid = 0, shake = null;

    const score = U.el('div', { style: 'font-size:22px;display:flex;gap:30px;align-items:center' });
    const arena = U.el('div', { style: 'display:flex;gap:40px;align-items:center;justify-content:center;min-height:120px' });
    const left = U.el('div', { style: 'font-size:84px;width:110px;text-align:center;transition:transform .2s' });
    const right = U.el('div', { style: 'font-size:84px;width:110px;text-align:center;transition:transform .2s' });
    arena.append(U.el('div', { style: 'text-align:center' }, [U.el('div', { class: 'muted', text: 'Siz' }), left]), U.el('div', { style: 'font-size:22px;color:#9aa0c3', text: 'vs' }), U.el('div', { style: 'text-align:center' }, [U.el('div', { class: 'muted', text: 'Kompyuter' }), right]));
    const msg = U.el('div', { style: 'font-size:18px;min-height:26px' });
    const btns = U.el('div', { class: 'row', style: 'gap:12px' });
    M.forEach((m, i) => btns.append(U.el('button', { class: 'btn', style: 'flex-direction:column;padding:12px 18px;font-size:16px;gap:2px', onclick: e => { e.currentTarget.blur(); play(i); } }, [U.el('span', { style: 'font-size:44px', text: m.e }), `${i + 1}. ${m.n}`])));
    const newB = U.el('button', { class: 'btn primary', text: 'Yangi bellashuv', onclick: e => { e.currentTarget.blur(); reset(); } });
    const roundsEl = U.el('div', { class: 'row' });
    root.append(score, arena, msg, btns, roundsEl, newB);
    ctx.on(window, 'keydown', e => { if (['1', '2', '3'].includes(e.key)) play(+e.key - 1); else if (e.key === 'Enter' && over) reset(); });

    function predict() {
      const w = [0, 0, 0];
      if (last != null) for (let i = 0; i < 3; i++) w[i] += trans[last][i] * 2;
      const key = last != null && lastRes != null ? last + ':' + lastRes : null;
      if (key && afterResult[key]) for (let i = 0; i < 3; i++) w[i] += afterResult[key][i] * 2;
      for (let i = 0; i < 3; i++) w[i] += freq[i];
      let best = 0; for (let i = 1; i < 3; i++) if (w[i] > w[best]) best = i;
      const total = w[0] + w[1] + w[2];
      return { m: best, conf: w[best] / total };
    }
    function aiMove() {
      const p = predict();
      if (Math.random() < 0.15 || p.conf < 0.36) return U.rand(3);
      return counter(p.m);
    }
    function reset() { gid++; if (shake) clearInterval(shake); left.style.transform = right.style.transform = ''; me = 0; ai = 0; round = 0; over = false; busy = false; left.textContent = '❔'; right.textContent = '❔'; msg.textContent = ''; roundsEl.innerHTML = ''; draw(); ctx.status('Tanlang: tosh, qaychi yoki qog\'oz'); }
    function draw() {
      score.innerHTML = '';
      score.append(U.el('span', { style: 'color:#ffb547', text: `Siz: ${me}` }), U.el('span', { class: 'muted', style: 'font-size:14px', text: `3 g'alabagacha • seriya ${streak} • rekord ${U.best('rps') ?? 0}` }), U.el('span', { style: 'color:#5ad1a6', text: `Kompyuter: ${ai}` }));
    }
    function play(i) {
      if (over || busy) return;
      busy = true;
      const c = aiMove();
      left.textContent = '✊'; right.textContent = '✊';
      let n = 0;
      const g = gid;
      shake = ctx.every(() => { n++; left.style.transform = right.style.transform = n % 2 ? 'translateY(-10px)' : ''; }, 120);
      ctx.after(() => {
        if (g !== gid) return;
        clearInterval(shake); left.style.transform = right.style.transform = '';
        left.textContent = M[i].e; right.textContent = M[c].e;
        let res;
        if (i === c) { res = 'd'; msg.textContent = `Durang — ikkalasi ham ${M[i].n.toLowerCase()}`; msg.style.color = '#9aa0c3'; }
        else if (beats(i, c)) { res = 'w'; me++; msg.textContent = `${M[i].n} ${M[c].n.toLowerCase()}ni yengadi — raund sizniki!`; msg.style.color = '#ffb547'; }
        else { res = 'l'; ai++; msg.textContent = `${M[c].n} ${M[i].n.toLowerCase()}ni yengadi — raund kompyuterniki.`; msg.style.color = '#5ad1a6'; }
        // learn
        if (last != null) trans[last][i]++;
        const key = last != null && lastRes != null ? last + ':' + lastRes : null;
        if (key) { afterResult[key] = afterResult[key] || [0, 0, 0]; afterResult[key][i]++; }
        freq[i]++; last = i; lastRes = res;
        round++;
        roundsEl.append(U.el('span', { style: `padding:2px 8px;border-radius:8px;background:#22273f;color:${res === 'w' ? '#ffb547' : res === 'l' ? '#5ad1a6' : '#9aa0c3'}`, text: `${M[i].e}:${M[c].e}` }));
        busy = false;
        if (me === 3 || ai === 3) {
          over = true;
          if (me === 3) { streak++; U.best('rps', streak); }
          else streak = 0;
          draw();
          ctx.status(me === 3 ? `Siz yutdingiz! 🎉 ${me}:${ai}` : `Yutqazdingiz. ${me}:${ai}. Kompyuter sizni o'qib oldi!`);
        } else { draw(); ctx.status(`Raund ${round + 1}. Hisob ${me}:${ai}`); }
      }, 600);
    }
    reset();
  },
});
