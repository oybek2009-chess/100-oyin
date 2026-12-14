GAMES.register({
  n: 6,
  id: 'nim',
  name: 'Nim',
  cat: 'stol',
  icon: 'gi:matchbox',
  players: '1–2 kishi',
  desc: 'Gugurt uyumlaridan oling — oxirgi cho\'pni olgan yutadi.',
  rules: 'Stolda 3–5 qator (uyum) gugurt cho\'plari bor.\nNavbat bilan bitta uyumdan istalgancha (kamida 1 ta) cho\'p olasiz.\nOxirgi cho\'pni olgan o\'yinchi yutadi.\nSichqoncha: cho\'p ustiga boring — shu cho\'p va undan o\'ngdagilar ko\'tariladi; bosing — ular olinadi.\nTeginish: cho\'pni bir marta teging — olinadiganlari belgilanadi; yana bir marta teging — olinadi.\n«Qiyin» kompyuter mukammal strategiya bilan, «Oson» kompyuter tasodifiy o\'ynaydi. «Ikki kishi» — bitta qurilmada navbat bilan.\nKim birinchi yurishini toolbar\'dagi tugma bilan tanlang.\nMaslahat: sir — uyumlar sonining ikkilik XOR yig\'indisi. Raqibga XOR = 0 holatini qoldiring.',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="nim-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3a2414"/><stop offset="1" stop-color="#120a06"/></radialGradient><linearGradient id="nim-st" x1="0" x2="1"><stop offset="0" stop-color="#c99a5b"/><stop offset=".5" stop-color="#f3d9a6"/><stop offset="1" stop-color="#b9864a"/></linearGradient><radialGradient id="nim-hd" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ff8a6a"/><stop offset=".6" stop-color="#d1301f"/><stop offset="1" stop-color="#6e1209"/></radialGradient><radialGradient id="nim-fl" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".35" stop-color="#ffc94a"/><stop offset=".75" stop-color="#ff6a1a" stop-opacity=".8"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></radialGradient><radialGradient id="nim-gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb547" stop-opacity=".45"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient></defs><rect width="320" height="200" fill="url(#nim-bg)"/><ellipse cx="238" cy="70" rx="120" ry="90" fill="url(#nim-gl)"/><defs><g id="nim-r"><rect x="0" y="0" width="7" height="44" rx="2" fill="url(#nim-st)"/><ellipse cx="3.5" cy="0" rx="6" ry="7.5" fill="url(#nim-hd)"/></g></defs><g fill="#000" opacity=".35"><rect x="40" y="168" width="230" height="6" rx="3"/><rect x="60" y="118" width="190" height="6" rx="3"/><rect x="90" y="70" width="120" height="6" rx="3"/></g><g transform="translate(46 124)"><use href="#nim-r"/><use href="#nim-r" x="26"/><use href="#nim-r" x="52"/><use href="#nim-r" x="78"/><use href="#nim-r" x="104"/><use href="#nim-r" x="130"/><use href="#nim-r" x="156"/><use href="#nim-r" x="182"/><use href="#nim-r" x="208"/></g><g transform="translate(70 76)"><use href="#nim-r"/><use href="#nim-r" x="26"/><use href="#nim-r" x="52"/><use href="#nim-r" x="78"/><use href="#nim-r" x="104"/><use href="#nim-r" x="130"/></g><g transform="translate(102 28)"><use href="#nim-r"/><use href="#nim-r" x="26"/><use href="#nim-r" x="52"/></g><g transform="translate(236 20) rotate(28)"><rect x="-3.5" y="0" width="7" height="46" rx="2" fill="url(#nim-st)"/><ellipse cx="0" cy="0" rx="6" ry="7.5" fill="#3b1a0c"/><path d="M0 -40C-14 -22 -12 -10 0 -2C12 -10 14 -22 0 -40Z" fill="url(#nim-fl)"/><path d="M0 -24C-6 -15 -5 -8 0 -4C5 -8 6 -15 0 -24Z" fill="#fffbe6" opacity=".9"/></g></svg>',
  start(root, ctx) {
    let heaps, startHeaps, turn, over, mode = 'hard', busy = false, aiFirst = false, hl = null, lastTake = null, sel = null, lastPtr = 'mouse', gid = 0, moves = 0;
    const wins = [0, 0];
    const vsAI = () => mode !== 'pvp';
    const who = t => vsAI() ? (t === 0 ? 'Siz' : 'Kompyuter') : (t === 0 ? '1-o\'yinchi' : '2-o\'yinchi');

    const css = U.el('style', { text: `
.g-nim{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}
.g-nim .table{position:relative;width:min(100%,560px);padding:18px 14px 14px;border-radius:22px;
  background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.08),transparent 60%),
  repeating-linear-gradient(92deg,rgba(0,0,0,.06) 0 3px,transparent 3px 9px),
  linear-gradient(145deg,#6b4220,#4a2b12 60%,#3a210d);
  border:1px solid #8a5a2b;box-shadow:var(--sh-2),inset 0 2px 0 rgba(255,220,170,.18),inset 0 -6px 18px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:8px}
.g-nim .heap{display:flex;align-items:center;gap:10px;min-height:94px;padding:4px 12px;border-radius:14px;background:linear-gradient(180deg,rgba(0,0,0,.16),rgba(0,0,0,.26));box-shadow:inset 0 2px 6px rgba(0,0,0,.4),0 1px 0 rgba(255,220,170,.08);transition:background .2s}
.g-nim .heap.hot{background:linear-gradient(180deg,rgba(255,181,71,.14),rgba(255,181,71,.06))}
.g-nim .heap.lastrow{box-shadow:inset 0 2px 6px rgba(0,0,0,.4),inset 0 0 0 2px rgba(110,168,255,.45)}
.g-nim .lbl{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;font-size:13px;font-weight:800;color:#f3dcb4;background:radial-gradient(circle at 35% 30%,#8a5a2b,#4a2b12);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 2px 4px rgba(0,0,0,.5)}
.g-nim .sticks{flex:1;display:flex;align-items:flex-end;gap:clamp(6px,2.2vw,12px);min-height:78px;padding-top:8px}
.g-nim .st{position:relative;width:clamp(20px,5.8vw,28px);height:clamp(64px,17vw,84px);cursor:pointer;display:flex;justify-content:center;transition:transform .18s var(--ease),filter .18s;touch-action:manipulation}
.g-nim .st::before{content:"";position:absolute;bottom:0;width:30%;height:84%;border-radius:2px;background:linear-gradient(90deg,#b9864a,#f3d9a6 45%,#e2bd80 60%,#a8763c);box-shadow:2px 3px 4px rgba(0,0,0,.45)}
.g-nim .st::after{content:"";position:absolute;top:0;width:52%;height:22%;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 35% 28%,#ff9a7a,#d1301f 55%,#6e1209);box-shadow:0 2px 3px rgba(0,0,0,.45)}
.g-nim .st.on{transform:translateY(-10px) rotate(-4deg);filter:drop-shadow(0 0 8px rgba(255,181,71,.9)) brightness(1.08)}
.g-nim .st.on::before{background:linear-gradient(90deg,#d29a4a,#ffe6b0 45%,#ffd080 60%,#c08a3c)}
.g-nim .st.gone{animation:nimGone .45s var(--ease) forwards;pointer-events:none}
.g-nim .st.ai{animation:nimAi .9s ease-in-out infinite}
.g-nim.dis .st{cursor:default}
@keyframes nimGone{40%{transform:translateY(-22px) rotate(-12deg);opacity:1}100%{transform:translateY(-60px) rotate(-35deg) scale(.6);opacity:0}}
@keyframes nimAi{50%{transform:translateY(-12px) rotate(-5deg);filter:drop-shadow(0 0 10px rgba(90,209,166,.9))}}
.g-nim .cnt{flex:none;min-width:30px;text-align:center;font-size:22px;font-weight:850;color:var(--accent);font-variant-numeric:tabular-nums;text-shadow:0 2px 4px rgba(0,0,0,.5)}
.g-nim .none{font-size:13px;color:rgba(243,220,180,.45);font-style:italic;align-self:center}
.g-nim .take{min-width:170px}
.g-nim .xor{font-family:var(--mono);font-size:12px;color:var(--dim)}
@media (max-width:640px){.g-nim .table{padding:12px 8px 10px}.g-nim .heap{min-height:76px;padding:2px 6px;gap:6px}}
` });
    const wrap = U.el('div', { class: 'g-nim' });
    const modeSeg = U.seg([['hard', [U.icon('lu:cpu'), ' Qiyin']], ['easy', [U.icon('lu:bot'), ' Oson']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], mode, v => { mode = v; wins[0] = wins[1] = 0; firstSeg.style.display = vsAI() ? '' : 'none'; reset(); });
    const firstSeg = U.seg([['me', [U.icon('lu:user'), ' Siz boshlaysiz']], ['ai', [U.icon('lu:cpu'), ' Kompyuter boshlaydi']]], 'me', v => { aiFirst = v === 'ai'; reset(); });
    const toolbar = U.el('div', { class: 'toolbar' }, [modeSeg, firstSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]);
    const sb = U.scoreboard();
    const table = U.el('div', { class: 'table' });
    const takeBtn = U.el('button', { class: 'btn primary take', style: 'display:none', onclick: () => { if (sel && canPlay()) take(sel.h, heaps[sel.h] - sel.j); } });
    const hint = U.el('div', { class: 'hint-text' });
    wrap.append(toolbar, sb, table, takeBtn, hint);
    root.append(css, wrap);

    function reset() {
      gid++; moves = 0;
      const k = U.randInt(3, 5);
      heaps = []; for (let i = 0; i < k; i++) heaps.push(U.randInt(1, 7));
      if (heaps.every(h => h === heaps[0])) heaps[0] = Math.min(7, heaps[0] + 1);
      startHeaps = heaps.slice();
      fresh = true; turn = vsAI() && aiFirst ? 1 : 0; over = false; busy = false; hl = null; sel = null; lastTake = null;
      render(); upd();
      if (vsAI() && turn === 1) aiTurn();
    }
    const total = () => heaps.reduce((a, b) => a + b, 0);
    function drawScore() {
      sb.set([
        { label: vsAI() ? 'Siz' : '1-o\'yinchi', value: wins[0], cls: 'p1', active: !over && turn === 0 },
        { label: 'Cho\'plar', value: total() },
        { label: vsAI() ? 'Kompyuter' : '2-o\'yinchi', value: wins[1], cls: 'p2', active: !over && turn === 1 },
      ]);
    }
    function upd() {
      drawScore();
      const lt = lastTake ? `${who(lastTake.t)} ${lastTake.h + 1}-qatordan ${lastTake.n} ta oldi.` : '';
      if (over) {
        const w = lastTake.t;
        hint.replaceChildren(U.icon('lu:flag'), ' ' + lt + ` Oxirgi cho'p olindi. Jami ${moves} ta yurish, boshlang'ich qatorlar: ${startHeaps.join('-')}.`);
        if (vsAI()) w === 0 ? ctx.win('Siz yutdingiz! Oxirgi cho\'p sizda') : ctx.lose('Oxirgi cho\'pni kompyuter oldi. Yana urinib ko\'ring!');
        else ctx.win(who(w) + ' yutdi!');
        return;
      }
      if (vsAI() && turn === 1) ctx.status('Kompyuter o\'ylayapti…');
      else ctx.status(vsAI() ? 'Sizning navbatingiz — bitta qatordan cho\'p oling' : 'Navbat: ' + who(turn));
      hint.replaceChildren(U.icon(lt ? 'lu:history' : 'lu:mouse-pointer-click'), ' ' + (lt || 'Cho\'pni bosing — u va undan o\'ngdagi cho\'plar olinadi.'));
    }
    function take(h, n) {
      if (n <= 0) return;
      sel = null; hl = null; takeBtn.style.display = 'none';
      busy = true;
      const row = els[h];
      for (let j = heaps[h] - n; j < heaps[h]; j++) { row[j].classList.remove('on', 'ai'); row[j].classList.add('gone'); }
      ctx.sound(n > 2 ? 'capture' : 'pop');
      const my = gid;
      ctx.after(() => {
        if (my !== gid) return;
        busy = false; moves++;
        heaps[h] -= n; lastTake = { t: turn, h, n };
        turn = 1 - turn;
        if (heaps.every(x => x === 0)) { over = true; wins[lastTake.t]++; }
        render(); upd();
        if (!over && vsAI() && turn === 1) aiTurn();
      }, 430);
    }
    function aiTurn() {
      busy = true; wrap.classList.add('dis');
      const my = gid;
      ctx.after(() => {
        if (my !== gid) return;
        const nz = heaps.map((v, i) => [v, i]).filter(x => x[0] > 0);
        let h, n;
        const x = heaps.reduce((a, v) => a ^ v, 0);
        if (mode === 'hard' && x !== 0) {
          for (const [v, i] of nz) if ((v ^ x) < v) { h = i; n = v - (v ^ x); break; }
        }
        if (h === undefined) { const [v, i] = U.pick(nz); h = i; n = mode === 'hard' ? 1 : U.randInt(1, v); }
        hl = { h, j: heaps[h] - n }; paint(true);
        ctx.after(() => { if (my !== gid) return; busy = false; take(h, n); }, 650);
      }, 550);
    }
    let els = [], fresh = true;
    function paint(ai) {
      els.forEach((row, h) => {
        const on = j => (hl && hl.h === h && j >= hl.j) || (sel && sel.h === h && j >= sel.j);
        row.forEach((st, j) => { st.classList.toggle('on', !ai && on(j)); st.classList.toggle('ai', !!ai && on(j)); });
        table.children[h].classList.toggle('hot', row.some((_, j) => on(j)));
      });
    }
    function render() {
      table.innerHTML = ''; els = [];
      wrap.classList.toggle('dis', !canPlay());
      heaps.forEach((cnt, h) => {
        const row = U.el('div', { class: 'heap' + (lastTake && lastTake.h === h ? ' lastrow' : '') });
        const sticks = U.el('div', { class: 'sticks' });
        els[h] = [];
        for (let j = 0; j < cnt; j++) {
          const st = U.el('div', {
            class: 'st' + (fresh ? ' pop' : ''), 'aria-label': `${h + 1}-qator, ${cnt - j} ta olish`,
            onpointerenter: e => { if (e.pointerType === 'mouse' && canPlay()) { hl = { h, j }; paint(); } },
            onpointerdown: e => { lastPtr = e.pointerType; },
            onclick: () => {
              if (!canPlay()) return;
              if (lastPtr === 'mouse') return take(h, cnt - j);
              if (sel && sel.h === h && sel.j === j) return take(h, cnt - j);
              sel = { h, j }; hl = null; paint(); ctx.sound('click');
              takeBtn.replaceChildren(U.icon('lu:check'), ` ${cnt - j} ta olish`); takeBtn.style.display = '';
            },
          });
          st.style.animationDelay = (j * 25) + 'ms';
          els[h].push(st); sticks.append(st);
        }
        if (!cnt) sticks.append(U.el('span', { class: 'none', text: 'bo\'sh' }));
        row.append(U.el('div', { class: 'lbl', text: h + 1 }), sticks, U.el('div', { class: 'cnt', text: cnt }));
        row.addEventListener('pointerleave', () => { if (hl && hl.h === h && canPlay()) { hl = null; paint(); } });
        table.append(row);
      });
      paint(); fresh = false;
    }
    const canPlay = () => !over && !busy && !(vsAI() && turn === 1);
    reset();
  },
});
