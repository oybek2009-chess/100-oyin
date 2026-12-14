// Game registry. Each file in games/ calls GAMES.register({...}).
window.CATEGORIES = {
  stol: 'Stol o\'yinlari',
  boshqotirma: 'Boshqotirmalar',
  karta: 'Karta va zar',
  arkada: 'Arkada',
  aql: 'So\'z va aql',
};
window.CAT_ICONS = { stol: 'gi:chess-knight', boshqotirma: 'gi:puzzle', karta: 'gi:card-random', arkada: 'gi:joystick', aql: 'gi:brain' };
window.GAMES = {
  list: [],
  register(g) {
    const need = ['n', 'id', 'name', 'cat', 'icon', 'desc', 'rules', 'start'];
    for (const k of need) if (g[k] == null) { console.error('Game missing field', k, g); return; }
    if (this.list.some(x => x.id === g.id)) { console.error('Duplicate game id', g.id); return; }
    this.list.push(g);
    this.list.sort((a, b) => a.n - b.n);
  },
  get(id) { return this.list.find(g => g.id === id); },
};

// The ctx object passed to game.start(root, ctx). Everything registered
// through ctx is cleaned up automatically when the player leaves the game.
window.makeCtx = function (statusEl, restart) {
  const subs = [], timers = [], rafs = new Set();
  let alive = true;
  return {
    get alive() { return alive; },
    // Plain status line (turn, score, hints)
    status(t) {
      t = t ?? ''; if (statusEl.textContent === t && !statusEl.classList.contains('win') && !statusEl.classList.contains('lose') && !statusEl.classList.contains('done')) return;
      statusEl.className = 'status'; statusEl.textContent = t; void statusEl.offsetWidth; statusEl.classList.add('flash');
    },
    // End states: highlighted status + sound (+ confetti on win). Use these instead of status() when the game ends.
    win(t = 'Siz yutdingiz!') { if (!alive) return; this.status(t); statusEl.classList.add('win'); statusEl.prepend(U.icon('lu:trophy')); U.sound('win'); U.confetti(); },
    lose(t = 'Yutqazdingiz') { if (!alive) return; this.status(t); statusEl.classList.add('lose'); statusEl.prepend(U.icon('lu:circle-x')); U.sound('lose'); },
    draw(t = 'Durang') { if (!alive) return; this.status(t); statusEl.classList.add('win'); statusEl.prepend(U.icon('lu:handshake')); U.sound('place'); },
    // Neutral end of a score-attack round (time over, final score) that is neither a win nor a loss.
    done(t = 'O\'yin tugadi', icon = 'lu:flag') { if (!alive) return; this.status(t); statusEl.classList.add('done'); statusEl.prepend(U.icon(icon)); U.sound('coin'); },
    sound: n => U.sound(n),
    toast: (m, ms, icon) => U.toast(m, ms, icon),
    on(target, ev, fn, opt) { target.addEventListener(ev, fn, opt); subs.push(() => target.removeEventListener(ev, fn, opt)); },
    every(fn, ms) { const id = setInterval(fn, ms); timers.push(() => clearInterval(id)); return id; },
    after(fn, ms) { const id = setTimeout(() => alive && fn(), ms); timers.push(() => clearTimeout(id)); return id; },
    // loop(dt => {...}) — dt in seconds, capped at 0.05. Returns stop().
    loop(fn) {
      let last = performance.now(), id, stopped = false;
      const tick = now => { if (!alive || stopped) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt); id = requestAnimationFrame(tick); rafs.add(id); };
      id = requestAnimationFrame(tick);
      return () => { stopped = true; cancelAnimationFrame(id); };
    },
    restart,
    _dispose() { alive = false; subs.forEach(f => f()); timers.forEach(f => f()); rafs.forEach(id => cancelAnimationFrame(id)); },
  };
};
