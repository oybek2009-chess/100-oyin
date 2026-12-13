GAMES.register({
  n: 23,
  id: 'fifteen',
  name: '15 boshqotirma',
  cat: 'boshqotirma',
  icon: '🧩',
  players: '1 kishi',
  desc: `Raqamli plitkalarni surib, ularni tartib bilan joylashtiring.`,
  rules: `Bo'sh joy yonidagi plitkani bosib, uni bo'sh joyga suring.
Bo'sh joy bilan bir qator yoki ustundagi plitkani bossangiz, butun qator suriladi.
Maqsad: raqamlarni 1, 2, 3, ... tartibida joylashtirish, bo'sh joy pastki o'ng burchakda.
Klaviatura: strelkalar. O'lcham: 3×3, 4×4 yoki 5×5. Aralashtirish har doim yechiladigan holatni beradi.`,
  start(root, ctx) {
    let N = 4, tiles, blank, moves, secs, started, done;
    const sizeSel = U.el('select', { onchange: e => { N = +e.target.value; reset(); } },
      [3, 4, 5].map(n => U.el('option', { value: n, text: `${n}×${n}`, selected: n === 4 })));
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [sizeSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Aralashtirish'), info]));
    const board = U.el('div', { style: 'position:relative;background:#22273f;border-radius:12px;border:1px solid #2f3555;touch-action:manipulation' });
    root.append(board);
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) { secs++; upd(); } }, 1000);
    let els = [], cs;

    function reset() {
      tiles = [...Array(N * N).keys()].map(i => (i + 1) % (N * N)); // 0 = blank
      blank = N * N - 1;
      // shuffle by random legal moves (always solvable)
      let prev = -1;
      for (let k = 0; k < 60 * N * N; k++) {
        const opts = neighbors(blank).filter(j => j !== prev);
        const j = U.pick(opts); prev = blank; swap(j);
      }
      if (solved()) { swap(neighbors(blank)[0]); }
      moves = 0; secs = 0; started = false; done = false;
      build(); upd();
    }
    function neighbors(b) { const r = b / N | 0, c = b % N, o = [];
      if (r > 0) o.push(b - N); if (r < N - 1) o.push(b + N); if (c > 0) o.push(b - 1); if (c < N - 1) o.push(b + 1); return o; }
    function swap(j) { tiles[blank] = tiles[j]; tiles[j] = 0; blank = j; }
    const solved = () => tiles.every((t, i) => t === (i + 1) % (N * N));
    function build() {
      const W = Math.min(window.innerWidth - 24, 440);
      cs = Math.floor((W - 8) / N);
      board.style.width = board.style.height = (cs * N + 8) + 'px';
      board.innerHTML = ''; els = [];
      for (let v = 1; v < N * N; v++) {
        const el = U.el('div', { style: `position:absolute;width:${cs - 6}px;height:${cs - 6}px;display:flex;align-items:center;justify-content:center;border-radius:10px;font-weight:700;font-size:${Math.floor(cs * 0.4)}px;cursor:pointer;transition:left .12s,top .12s;background:linear-gradient(#3a4278,#2c335f);color:#e8eaf6;box-shadow:0 2px 0 #12152a`,
          onclick: () => clickTile(v) }, String(v));
        els[v] = el; board.append(el);
      }
      place();
    }
    function place() {
      tiles.forEach((v, i) => { if (!v) return; const el = els[v];
        el.style.left = (4 + (i % N) * cs + 3) + 'px'; el.style.top = (4 + (i / N | 0) * cs + 3) + 'px';
        const ok = v === i + 1; el.style.background = ok ? 'linear-gradient(#2f8a6c,#236a52)' : 'linear-gradient(#3a4278,#2c335f)'; });
    }
    function upd() {
      const b = U.best('fifteen-' + N);
      info.textContent = `Yurish: ${moves} · ⏱ ${fmt(secs)}`;
      if (!done) ctx.status(started ? `Yurishlar: ${moves}` : 'Plitkani bosib boshlang' + (b != null ? ` · Rekord: ${b} yurish` : ''));
    }
    function clickTile(v) {
      if (done) return;
      const i = tiles.indexOf(v), r = i / N | 0, c = i % N, br = blank / N | 0, bc = blank % N;
      if (r !== br && c !== bc) return;
      const step = r === br ? (c < bc ? -1 : 1) : (r < br ? -N : N);
      while (blank !== i) { swap(blank + step); moves++; }
      after();
    }
    function moveDir(dr, dc) { // move tile INTO blank from direction opposite of arrow
      if (done) return;
      const br = blank / N | 0, bc = blank % N, r = br - dr, c = bc - dc;
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      swap(r * N + c); moves++; after();
    }
    function after() {
      started = true; place();
      if (solved()) {
        done = true; upd();
        const b = U.best('fifteen-' + N, moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurish, ${fmt(secs)}` + (b === moves ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
      } else upd();
    }
    ctx.on(window, 'keydown', e => {
      const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (!m) return; e.preventDefault(); moveDir(m[0], m[1]);
    });
    reset();
  },
});
