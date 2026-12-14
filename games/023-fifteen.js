GAMES.register({
  n: 23,
  id: 'fifteen',
  name: '15 boshqotirma',
  cat: 'boshqotirma',
  icon: 'gi:puzzle',
  players: '1 kishi',
  desc: `Raqamli plitkalarni surib, ularni tartib bilan joylashtiring.`,
  rules: `Bo'sh joy yonidagi plitkani bosing — u bo'sh joyga suriladi.
Bo'sh joy bilan bir qator yoki ustundagi uzoqroq plitkani bossangiz, butun qator birdaniga suriladi.
Maqsad: raqamlarni 1, 2, 3, … tartibida joylashtirish, bo'sh joy pastki o'ng burchakda qolsin.
O'z joyida turgan plitkalar yashil rangda yonadi.
Klaviatura: strelkalar (plitkani o'sha tomonga suradi), R — aralashtirish.
O'lcham: 3×3, 4×4 yoki 5×5. Aralashtirish har doim yechiladigan holat beradi. Rekord — eng kam yurish.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs><linearGradient id="fifteen-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1f4a"/><stop offset="1" stop-color="#0d1024"/></linearGradient> <linearGradient id="fifteen-t" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#ffd58a"/><stop offset=".6" stop-color="#f19a3e"/><stop offset="1" stop-color="#c96a1e"/></linearGradient> <linearGradient id="fifteen-g" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#9af5d0"/><stop offset="1" stop-color="#2a8f6b"/></linearGradient> <g id="fifteen-tile"><rect width="40" height="40" rx="8" fill="#000" opacity=".3" transform="translate(2 4)"/><rect width="40" height="40" rx="8" fill="url(#fifteen-t)"/><path d="M8 2h24" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g> <g id="fifteen-tg"><rect width="40" height="40" rx="8" fill="#000" opacity=".3" transform="translate(2 4)"/><rect width="40" height="40" rx="8" fill="url(#fifteen-g)"/><path d="M8 2h24" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></defs> <rect width="320" height="200" fill="url(#fifteen-bg)"/> <g transform="translate(160 100) scale(.74) rotate(-8) translate(-96 -96)"> <rect x="-8" y="-8" width="200" height="200" rx="18" fill="#1a1f3e" stroke="#3a4374" stroke-width="2"/> <rect x="144" y="144" width="40" height="40" rx="8" fill="#0d1024"/> <g font-family="Segoe UI,Arial,sans-serif" font-weight="900" font-size="20" text-anchor="middle" fill="#fff8ea"> <use href="#fifteen-tg" x="0" y="0"/><text x="20" y="27" fill="#0b3326">1</text> <use href="#fifteen-tg" x="48" y="0"/><text x="68" y="27" fill="#0b3326">2</text> <use href="#fifteen-tile" x="96" y="0"/><text x="116" y="27">7</text> <use href="#fifteen-tile" x="144" y="0"/><text x="164" y="27">4</text> <use href="#fifteen-tile" x="0" y="48"/><text x="20" y="75">9</text> <use href="#fifteen-tile" x="48" y="48"/><text x="68" y="75">3</text> <use href="#fifteen-tile" x="96" y="48"/><text x="116" y="75">12</text> <use href="#fifteen-tile" x="144" y="48"/><text x="164" y="75">8</text> <use href="#fifteen-tile" x="0" y="96"/><text x="20" y="123">5</text> <use href="#fifteen-tile" x="48" y="96"/><text x="68" y="123">14</text> <use href="#fifteen-tile" x="96" y="96"/><text x="116" y="123">6</text> <use href="#fifteen-tile" x="144" y="96"/><text x="164" y="123">10</text> <use href="#fifteen-tile" x="0" y="144"/><text x="20" y="171">13</text> <use href="#fifteen-tile" x="48" y="144"/><text x="68" y="171">11</text> <g transform="translate(118 144)"><use href="#fifteen-tile"/><text x="20" y="27">15</text></g> </g> <path d="M163 164h14m-5-5l5 5-5 5" stroke="#ffd28a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/> </g></svg>`,
  start(root, ctx) {
    let N = 4, tiles, blank, moves, secs, started, done, els = [];
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .ft{--cs:84px;position:relative;padding:8px;border-radius:18px;background:linear-gradient(145deg,#2a3160,#171c3a);border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 2px 10px rgba(0,0,0,.45);touch-action:manipulation}
      .ft-slot{position:absolute;border-radius:12px;background:rgba(0,0,0,.22);box-shadow:inset 0 2px 5px rgba(0,0,0,.5)}
      .ft-t{position:absolute;left:0;top:0;display:flex;align-items:center;justify-content:center;border-radius:calc(var(--cs)*.16);font-weight:850;font-size:calc(var(--cs)*.42);cursor:pointer;color:#fff7e8;letter-spacing:-.02em;font-variant-numeric:tabular-nums;
        background:linear-gradient(160deg,#ffcf7a,#f19a3e 55%,#d9772a);box-shadow:inset 0 2px 0 rgba(255,255,255,.45),inset 0 -4px 0 rgba(0,0,0,.2),0 4px 10px rgba(0,0,0,.45);text-shadow:0 2px 0 rgba(120,50,0,.45);
        transition:transform .13s cubic-bezier(.3,.9,.4,1.05),background .25s,filter .1s;will-change:transform}
      .ft-t:hover{filter:brightness(1.08)}
      .ft-t.ok{background:linear-gradient(160deg,#8af0c8,#3fb98d 55%,#2a8f6b);text-shadow:0 2px 0 rgba(0,70,45,.45)}
      .ft-t.can{cursor:pointer}
      .ft-t.win{animation:ftWin .7s ease both}
      @keyframes ftWin{40%{filter:brightness(1.5);box-shadow:0 0 24px #ffd166}}
      .ft.done .ft-t{cursor:default}
      @media (max-width:520px){.ft-sb{gap:6px}.ft-sb .score{min-width:0;flex:1;padding:6px 8px}.ft-sb .score b{font-size:20px}}
    ` }));
    const seg = U.seg([[3, '3×3'], [4, '4×4'], [5, '5×5']], N, v => { N = v; reset(); });
    root.append(U.el('div', { class: 'toolbar' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('roll'); reset(); } }, [U.icon('lu:shuffle'), ' Aralashtirish'])]));
    const sb = U.scoreboard(); sb.classList.add('ft-sb'); root.append(sb);
    const board = U.el('div', { class: 'ft' });
    root.append(board, U.el('div', { class: 'hint-text', text: 'Plitkani bosing (bir qatordagi bir nechta plitka birga suriladi) · strelkalar · R — aralashtirish' }));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);

    function reset() {
      tiles = [...Array(N * N).keys()].map(i => (i + 1) % (N * N)); // 0 = blank
      blank = N * N - 1;
      let prev = -1;
      for (let k = 0; k < 60 * N * N; k++) {
        const opts = neighbors(blank).filter(j => j !== prev);
        const j = U.pick(opts); prev = blank; swap(j);
      }
      if (solved()) swap(neighbors(blank)[0]);
      moves = 0; secs = 0; started = false; done = false;
      build(); drawScore();
      ctx.status('Plitkani bosib boshlang');
    }
    function neighbors(b) { const r = b / N | 0, c = b % N, o = [];
      if (r > 0) o.push(b - N); if (r < N - 1) o.push(b + N); if (c > 0) o.push(b - 1); if (c < N - 1) o.push(b + 1); return o; }
    function swap(j) { tiles[blank] = tiles[j]; tiles[j] = 0; blank = j; }
    const solved = () => tiles.every((t, i) => t === (i + 1) % (N * N));
    let cs, gap;
    function build() {
      const W = Math.min((root.clientWidth || innerWidth - 30), 440) - 16;
      gap = N >= 5 ? 5 : 6;
      cs = Math.floor((W - gap * (N - 1)) / N);
      board.style.setProperty('--cs', cs + 'px');
      board.style.width = board.style.height = (cs * N + gap * (N - 1) + 16) + 'px';
      board.className = 'ft';
      board.innerHTML = ''; els = [];
      for (let i = 0; i < N * N; i++) board.append(U.el('div', { class: 'ft-slot', style: `left:${8 + (i % N) * (cs + gap)}px;top:${8 + (i / N | 0) * (cs + gap)}px;width:${cs}px;height:${cs}px` }));
      for (let v = 1; v < N * N; v++) {
        const el = U.el('div', { class: 'ft-t', style: `width:${cs}px;height:${cs}px;transition:none`, onclick: () => clickTile(v) }, String(v));
        els[v] = el; board.append(el);
      }
      place();
      ctx.after(() => els.forEach(e => e && (e.style.transition = '')), 40);
    }
    function place() {
      tiles.forEach((v, i) => { if (!v) return; const el = els[v];
        el.style.transform = `translate(${8 + (i % N) * (cs + gap)}px,${8 + (i / N | 0) * (cs + gap)}px)`;
        el.classList.toggle('ok', v === i + 1); });
    }
    function drawScore() {
      const b = U.best('fifteen-' + N);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: moves, cls: 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: 'Joyida', value: tiles.filter((t, i) => t && t === i + 1).length + '/' + (N * N - 1), cls: 'p2' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    function clickTile(v) {
      if (done) return;
      const i = tiles.indexOf(v), r = i / N | 0, c = i % N, br = blank / N | 0, bc = blank % N;
      if (r !== br && c !== bc) { ctx.sound('error'); const el = els[v]; el.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(.6)' }, { filter: 'brightness(1)' }], 220); return; }
      const step = r === br ? (c < bc ? -1 : 1) : (r < br ? -N : N);
      while (blank !== i) { swap(blank + step); moves++; }
      after();
    }
    function moveDir(dr, dc) {
      if (done) return;
      const br = blank / N | 0, bc = blank % N, r = br - dr, c = bc - dc;
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      swap(r * N + c); moves++; after();
    }
    function after() {
      if (!started) ctx.status('Tartibga keltiring: 1, 2, 3, …');
      started = true; place(); ctx.sound('move');
      drawScore();
      if (solved()) {
        done = true; board.classList.add('done');
        els.forEach((el, v) => { if (!el) return; const i = v - 1; el.style.animationDelay = ((i / N | 0) + i % N) * 60 + 'ms'; el.classList.add('win'); });
        const old = U.best('fifteen-' + N);
        const b = U.best('fifteen-' + N, moves, false);
        ctx.after(() => {
          if (!done) return; // reshuffled in the meantime
          drawScore();
          ctx.win(`Tartiblandi! ${moves} yurish, ${U.fmtTime(secs)}` + (b === moves && old !== moves ? ' — yangi rekord!' : old != null ? ` (rekord: ${old})` : ''));
          if (b === moves && old !== moves) ctx.toast('Yangi rekord!');
        }, 450);
      }
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === 'r' || e.key === 'R') { if (!e.ctrlKey && !e.metaKey) reset(); return; }
      const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (!m) return; e.preventDefault(); moveDir(m[0], m[1]);
    });
    reset();
  },
});
