GAMES.register({
  n: 6,
  id: 'nim',
  name: 'Nim',
  cat: 'stol',
  icon: '🔥',
  players: '1–2 kishi',
  desc: 'Gugurt uyumlaridan oling — oxirgi cho\'pni olgan yutadi.',
  rules: 'Bir nechta gugurt cho\'plari uyumi bor. Navbat bilan bitta uyumdan istalgancha (kamida 1 ta) cho\'p olasiz.\nOxirgi cho\'pni olgan o\'yinchi yutadi.\nBoshqaruv: cho\'pni bosing — shu cho\'p va undan o\'ngdagi barcha cho\'plar olinadi (sichqoncha bilan ustiga borsangiz, olinadiganlari belgilanadi).\nRejim: kompyuter (oson — tasodifiy, qiyin — mukammal strategiya) yoki ikki kishi. "Kompyuter boshlasin" belgisi bilan birinchi yurishni kompyuterga berish mumkin.\nMaslahat: qiyin darajada sir — uyumlar sonining ikkilik XOR yig\'indisi.',
  start(root, ctx) {
    let heaps, turn, over, mode = 'hard', busy = false, aiFirst = false, hl = null, lastTake = null;
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'hard', text: 'Kompyuter (qiyin)' }), U.el('option', { value: 'easy', text: 'Kompyuter (oson)' }),
      U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const firstCb = U.el('input', { type: 'checkbox', onchange: e => { aiFirst = e.target.checked; reset(); } });
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('label', { class: 'muted', style: 'display:flex;gap:6px;align-items:center' }, [firstCb, 'Kompyuter boshlasin']),
      U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const box = U.el('div', { style: 'display:flex;flex-direction:column;gap:12px;width:min(100%,520px);background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px' });
    root.append(box);
    const vsAI = () => mode !== 'pvp';

    function reset() {
      const k = U.randInt(3, 5);
      heaps = []; for (let i = 0; i < k; i++) heaps.push(U.randInt(1, 7));
      turn = 0; over = false; busy = false; hl = null; lastTake = null;
      if (vsAI() && aiFirst) turn = 1;
      render(); upd();
      if (vsAI() && turn === 1) aiTurn();
    }
    const who = t => vsAI() ? (t === 0 ? 'Siz' : 'Kompyuter') : (t === 0 ? '1-o\'yinchi' : '2-o\'yinchi');
    function upd() {
      const lt = lastTake ? `${who(lastTake.t)} ${lastTake.h + 1}-uyumdan ${lastTake.n} ta oldi. ` : '';
      if (over) {
        const w = 1 - turn; // the player who just moved
        ctx.status(lt + (vsAI() ? (w === 0 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — oxirgi cho\'pni kompyuter oldi') : who(w) + ' yutdi! 🎉'));
      } else ctx.status(lt + (vsAI() ? (turn === 0 ? 'Sizning navbatingiz' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + who(turn)));
    }
    function take(h, n) {
      heaps[h] -= n; lastTake = { t: turn, h, n }; hl = null;
      turn = 1 - turn;
      if (heaps.every(x => x === 0)) over = true;
      render(); upd();
      if (!over && vsAI() && turn === 1) aiTurn();
    }
    function aiTurn() {
      busy = true;
      ctx.after(() => {
        busy = false;
        const nz = heaps.map((v, i) => [v, i]).filter(x => x[0] > 0);
        let h, n;
        const x = heaps.reduce((a, v) => a ^ v, 0);
        if (mode === 'hard' && x !== 0) {
          for (const [v, i] of nz) if ((v ^ x) < v) { h = i; n = v - (v ^ x); break; }
        }
        if (h === undefined) {
          const [v, i] = U.pick(nz); h = i;
          n = mode === 'hard' ? 1 : U.randInt(1, v);
        }
        hl = { h, j: heaps[h] - n }; render();
        ctx.after(() => take(h, n), 500);
      }, 600);
    }
    let els = [];
    function paint() {
      els.forEach((row, h) => row.forEach((st, j) => {
        const on = hl && hl.h === h && j >= hl.j;
        st.style.transform = on ? 'translateY(-6px)' : '';
        st.style.opacity = on ? '.6' : '1';
        st.lastChild.style.background = on ? '#ffb547' : '#e9c98f';
      }));
    }
    function render() {
      box.innerHTML = ''; els = [];
      heaps.forEach((cnt, h) => {
        const row = U.el('div', { style: 'display:flex;align-items:center;gap:10px;min-height:64px' });
        row.append(U.el('div', { class: 'muted', style: 'width:28px;text-align:right;font-size:14px', text: (h + 1) + '.' }));
        const sticks = U.el('div', { style: 'display:flex;gap:6px;flex:1;flex-wrap:wrap' });
        els[h] = [];
        for (let j = 0; j < cnt; j++) {
          const st = U.el('div', {
            style: 'width:26px;height:60px;display:flex;flex-direction:column;align-items:center;cursor:pointer;transition:transform .1s',
            onpointerenter: e => { if (e.pointerType === 'mouse' && canPlay()) { hl = { h, j }; paint(); } },
            onclick: () => { if (canPlay()) take(h, cnt - j); },
          }, [U.el('div', { style: 'width:12px;height:14px;border-radius:50% 50% 45% 45%;background:#e0483a' }),
            U.el('div', { style: 'width:6px;height:46px;background:#e9c98f;border-radius:2px' })]);
          els[h].push(st); sticks.append(st);
        }
        if (!cnt) sticks.append(U.el('span', { class: 'muted', style: 'font-size:14px', text: 'bo\'sh' }));
        row.append(sticks, U.el('div', { style: 'width:28px;font-weight:700;color:var(--accent)', text: cnt }));
        row.addEventListener('pointerleave', () => { if (hl && hl.h === h && canPlay()) { hl = null; paint(); } });
        box.append(row);
      });
      paint();
    }
    const canPlay = () => !over && !busy && !(vsAI() && turn === 1);
    reset();
  },
});
