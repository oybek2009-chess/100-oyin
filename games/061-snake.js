GAMES.register({
  n: 61,
  id: 'snake',
  name: 'Ilon',
  cat: 'arkada',
  icon: '🐍',
  players: '1 kishi',
  desc: "Ilonni boshqarib, olmalarni yeng va uzayib boring.",
  rules: "Ilon to'xtovsiz harakatlanadi. Olmani yesangiz ilon uzayadi va tezlashadi.\nDevorga yoki o'z dumingizga urilsangiz o'yin tugaydi.\nBoshqaruv: strelkalar yoki WASD, ekranda barmoq bilan surish (swipe) yoki pastdagi tugmalar.\nBo'sh joy (Space) — pauza.",
  start(root, ctx) {
    const N = 20, CS = 24, W = N * CS, H = N * CS;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', snake, dir, queue, food, score, stepT, interval, best = U.best('snake');
    const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

    function reset() {
      snake = [[10, 10], [9, 10], [8, 10]]; dir = 'right'; queue = []; score = 0; stepT = 0; interval = 0.14;
      placeFood(); ctx.status('Ochko: 0' + (best != null ? ' · Rekord: ' + best : ''));
    }
    function placeFood() {
      let p; do { p = [U.rand(N), U.rand(N)]; } while (snake.some(s => s[0] === p[0] && s[1] === p[1]));
      food = p;
    }
    function turn(d) {
      if (state === 'idle' || state === 'over') begin();
      if (state === 'pause') state = 'play';
      if (state !== 'play') return;
      const last = queue.length ? queue[queue.length - 1] : dir;
      const a = DIRS[last], b = DIRS[d];
      if (a[0] + b[0] === 0 && a[1] + b[1] === 0) return;
      if (d === last) return;
      if (queue.length < 3) queue.push(d);
    }
    let overAt = 0;
    function begin() { if (state === 'over' && performance.now() - overAt < 600) return; reset(); state = 'play'; }
    function step() {
      if (queue.length) dir = queue.shift();
      const d = DIRS[dir], h = snake[0], nh = [h[0] + d[0], h[1] + d[1]];
      const eat = nh[0] === food[0] && nh[1] === food[1];
      const body = eat ? snake : snake.slice(0, -1);
      if (nh[0] < 0 || nh[1] < 0 || nh[0] >= N || nh[1] >= N || body.some(s => s[0] === nh[0] && s[1] === nh[1])) return die();
      snake.unshift(nh);
      if (eat) {
        score++; interval = Math.max(0.055, interval * 0.965);
        if (snake.length >= N * N) return die(true);
        placeFood();
        ctx.status('Ochko: ' + score + (best != null ? ' · Rekord: ' + best : ''));
      } else snake.pop();
    }
    function die(won) {
      state = 'over'; overAt = performance.now(); best = U.best('snake', score);
      ctx.status((won ? "Ajoyib! Maydon to'ldi! 🎉 " : "O'yin tugadi. ") + 'Ochko: ' + score + ' · Rekord: ' + best);
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, H);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x + y) % 2) { g.fillStyle = '#10142a'; g.fillRect(x * CS, y * CS, CS, CS); }
      // food
      g.fillStyle = '#ff6b6b'; g.beginPath(); g.arc(food[0] * CS + CS / 2, food[1] * CS + CS / 2 + 1, CS * 0.38, 0, 7); g.fill();
      g.fillStyle = '#5ad1a6'; g.fillRect(food[0] * CS + CS / 2 - 1, food[1] * CS + 3, 3, 5);
      snake.forEach((s, i) => {
        const k = 1 - i / (snake.length + 6);
        g.fillStyle = i === 0 ? '#ffb547' : `rgba(90,209,166,${0.45 + 0.55 * k})`;
        g.beginPath(); g.roundRect ? g.roundRect(s[0] * CS + 2, s[1] * CS + 2, CS - 4, CS - 4, 6) : g.rect(s[0] * CS + 2, s[1] * CS + 2, CS - 4, CS - 4); g.fill();
      });
      // eyes
      const h = snake[0], d = DIRS[dir], cx = h[0] * CS + CS / 2, cy = h[1] * CS + CS / 2;
      g.fillStyle = '#1b1b1b';
      for (const sgn of [-1, 1]) { g.beginPath(); g.arc(cx + d[0] * 4 + d[1] * 5 * sgn, cy + d[1] * 4 + d[0] * 5 * sgn, 2.5, 0, 7); g.fill(); }
      if (state === 'idle') overlay('Ilon', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay("O'yin tugadi", 'Ochko: ' + score + ' · Qayta boshlash uchun bosing');
    }

    // input
    const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
    ctx.on(window, 'keydown', e => {
      if (KEYS[e.key]) { e.preventDefault(); turn(KEYS[e.key]); }
      else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (state === 'play') state = 'pause'; else if (state === 'pause') state = 'play'; else begin();
      }
    });
    let sx = 0, sy = 0, swiped = false;
    ctx.on(cv, 'pointerdown', e => { sx = e.clientX; sy = e.clientY; swiped = false; });
    ctx.on(cv, 'pointermove', e => {
      if (e.buttons === 0 && e.pointerType === 'mouse') return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!swiped && Math.hypot(dx, dy) > 24) {
        swiped = true; sx = e.clientX; sy = e.clientY;
        turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
        swiped = false;
      }
    });
    ctx.on(cv, 'pointerup', () => {
      if (state === 'idle' || state === 'over') begin(); else if (state === 'pause') state = 'play';
    });
    const btn = (t, d) => U.el('button', { class: 'btn', style: 'width:64px;height:52px;justify-content:center;font-size:22px', onpointerdown: e => { e.preventDefault(); turn(d); } }, t);
    root.append(U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,64px);gap:6px' }, [
      U.el('span'), btn('▲', 'up'), U.el('span'), btn('◀', 'left'), btn('▼', 'down'), btn('▶', 'right')]));

    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    reset();
    ctx.status('Boshlash uchun bosing' + (best != null ? ' · Rekord: ' + best : ''));
    ctx.loop(dt => {
      if (state === 'play') { stepT += dt; while (stepT >= interval && state === 'play') { stepT -= interval; step(); } }
      draw();
    });
  },
});
