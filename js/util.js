// Shared helpers for all games. Available globally as `U`.
window.U = {
  // el('div', {class:'x', onclick:fn, style:'...'}, [children or text])
  el(tag, attrs = {}, children = []) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of [].concat(children)) {
      if (c == null || c === false) continue;
      e.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return e;
  },
  rand: n => Math.floor(Math.random() * n),
  randInt: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; },
  sleep: ms => new Promise(r => setTimeout(r, ms)),
  fmtTime(sec) { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); },

  // ---------- Icons (no emoji anywhere) ----------
  // Names: 'gi:<name>' game-icons.net, 'lu:<name>' Lucide, 'si:<name>' Simple Icons. Bundled by tools/gen-icons.js.
  // U.icon('gi:chess-king', {size: 24, cls: 'x', color: '#ffb547', title: '...'}) → <span class="icon"><svg/></span>
  iconSVG(name, o = {}) {
    const ic = (window.ICONS || {})[name];
    if (!ic) { console.warn('icon missing (run node tools/gen-icons.js):', name); return '<svg viewBox="0 0 24 24" width="1em" height="1em"></svg>'; }
    const s = o.size ? `width="${o.size}" height="${o.size}"` : 'width="1em" height="1em"';
    const st = o.color ? ` style="color:${o.color}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ic.w} ${ic.h}" ${s}${st} aria-hidden="true">${o.title ? `<title>${o.title}</title>` : ''}${ic.b}</svg>`;
  },
  icon(name, o = {}) {
    const e = document.createElement('span');
    e.className = 'icon' + (o.cls ? ' ' + o.cls : ''); e.innerHTML = U.iconSVG(name, o);
    if (o.title) e.setAttribute('title', o.title);
    return e;
  },
  // For canvas: U.iconImage('gi:shiny-apple', '#ff6b6b') → HTMLImageElement (cached). Draw with ctx.drawImage(img, x, y, w, h) once img.complete.
  _imgCache: {},
  iconImage(name, color = '#fff') {
    const k = name + color; if (U._imgCache[k]) return U._imgCache[k];
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(U.iconSVG(name, { size: 128, color }).replace(/currentColor/g, color));
    return (U._imgCache[k] = img);
  },

  // ---------- UI building blocks (see css "Shared game components") ----------
  // Segmented control. opts: [[value,label],...]. Returns element with .value getter/setter.
  seg(opts, value, onChange) {
    const wrap = U.el('div', { class: 'seg' });
    const draw = () => { wrap.innerHTML = ''; for (const [v, l] of opts) wrap.append(U.el('button', { class: v === value ? 'on' : '', onclick: () => { if (v === value) return; value = v; draw(); U.sound('click'); onChange && onChange(v); } }, l)); };
    draw();
    Object.defineProperty(wrap, 'value', { get: () => value, set: v => { value = v; draw(); } });
    return wrap;
  },
  // Scoreboard: items [{label, value, icon:'lu:trophy', cls:'p1'|'p2'|..., active:bool}]. label may be text, a node or an array. Call .set(items) to update.
  scoreboard(items) {
    const wrap = U.el('div', { class: 'scoreboard' });
    wrap.set = list => { wrap.innerHTML = ''; for (const it of list) wrap.append(U.el('div', { class: 'score ' + (it.cls || '') + (it.active ? ' active' : '') }, [U.el('small', {}, [it.cls ? U.el('i') : null, it.icon ? U.icon(it.icon) : null, ...[].concat(it.label)]), U.el('b', { text: it.value })])); };
    if (items) wrap.set(items);
    return wrap;
  },
  // Overlay inside a .canvas-wrap (or any position:relative parent).
  // U.overlay(parent, {icon, title, text, big, button:'Boshlash', onClick}) → element (remove() to hide)
  overlay(parent, o = {}) {
    parent.querySelectorAll(':scope > .overlay').forEach(x => x.remove());
    const ov = U.el('div', { class: 'overlay' }, [
      o.icon ? U.el('div', { class: 'ov-icon' }, typeof o.icon === 'string' && /^(gi|lu|si):/.test(o.icon) ? U.icon(o.icon) : o.icon instanceof Node ? o.icon : String(o.icon)) : null,
      o.title ? U.el('h2', { text: o.title }) : null,
      o.big != null ? U.el('div', { class: 'big', text: o.big }) : null,
      o.text ? U.el('p', { text: o.text }) : null,
      o.button ? U.el('button', { class: 'btn primary lg', onclick: e => { e.stopPropagation(); o.onClick && o.onClick(); } }, o.button) : null,
    ]);
    if (o.onClick && !o.button) ov.addEventListener('click', o.onClick);
    parent.append(ov); return ov;
  },
  // Wraps a canvas from U.canvas so overlays can sit on top. Returns the wrapper.
  wrapCanvas(cv) { const w = U.el('div', { class: 'canvas-wrap' }); cv.canvas.replaceWith(w); w.append(cv.canvas); return w; },

  // ---------- Playing cards: {rank:1..13, suit:0..3}. suit 0♠ 1♥ 2♦ 3♣ ----------
  SUITS: ['♠', '♥', '♦', '♣'],
  RANKS: ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'],
  deck(minRank = 1) { const d = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) if (r >= minRank || r === 1) d.push({ rank: r, suit: s }); return d; },
  isRed: c => c.suit === 1 || c.suit === 2,
  cardLabel: c => U.RANKS[c.rank] + U.SUITS[c.suit],
  // Returns a .pcard element (size via CSS var --cw on an ancestor). faceUp=false shows the back.
  cardEl(c, faceUp = true, attrs = {}) {
    if (!faceUp || !c) return U.el('div', Object.assign({ class: 'pcard back' }, attrs));
    const t = U.RANKS[c.rank] + U.SUITS[c.suit];
    const mid = c.rank > 10 ? U.el('span', { class: 'face' }, U.icon(['', '', '', '', '', '', '', '', '', '', '', 'gi:jester-hat', 'gi:queen-crown', 'gi:crown'][c.rank])) : U.el('span', { text: U.SUITS[c.suit] });
    return U.el('div', Object.assign({ class: 'pcard' + (U.isRed(c) ? ' red' : '') }, attrs), [
      U.el('span', { text: t }), mid, U.el('span', { class: 'b', text: t })]);
  },

  // ---------- Dice with real pips ----------
  DIE: ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'],
  PIPS: [[], [4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]],
  dieEl(n, attrs = {}) {
    const a = Object.assign({}, attrs); a.class = 'die' + (a.class ? ' ' + a.class.replace(/^die\b\s*/, '') : '');
    const e = U.el('div', a); U.setDie(e, n); return e;
  },
  setDie(e, n) {
    e.dataset.n = n || 0; e.querySelectorAll('i').forEach(i => i.remove());
    const pips = U.PIPS[n] || [];
    for (let k = 0; k < 9; k++) { const i = document.createElement('i'); if (!pips.includes(k)) i.style.visibility = 'hidden'; e.append(i); }
    e.setAttribute('aria-label', n ? 'zar ' + n : 'zar');
  },

  // ---------- Canvas ----------
  // Canvas with crisp scaling. Returns {canvas, ctx, w, h}
  canvas(root, w, h) {
    const c = U.el('canvas'); const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.aspectRatio = w + '/' + h; c.dataset.w = w; c.dataset.h = h;
    const g = c.getContext('2d'); g.scale(dpr, dpr); root.append(c);
    return { canvas: c, ctx: g, w, h };
  },
  // Pointer position in canvas logical coordinates
  pos(canvas, e, w, h) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height }; },
  roundRect(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); } },

  best(id, score, higherIsBetter = true) {
    const k = 'best:' + id; const old = localStorage.getItem(k);
    if (score == null) return old == null ? null : +old;
    if (old == null || (higherIsBetter ? score > +old : score < +old)) { localStorage.setItem(k, score); return score; }
    return +old;
  },

  // ---------- Sound (WebAudio, no files). U.sound('click'|'move'|'place'|'capture'|'win'|'lose'|'error'|'tick'|'coin'|'flip'|'roll'|'pop') ----------
  muted: localStorage.getItem('muted') === '1',
  volume: localStorage.getItem('volume') == null ? 1 : +localStorage.getItem('volume'),
  calm: localStorage.getItem('calm') === '1',
  _ac: null,
  sound(name) {
    if (U.muted) return;
    try {
      const ac = U._ac || (U._ac = new (window.AudioContext || window.webkitAudioContext)());
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime;
      const tone = (f, d, type = 'sine', v = .12, at = 0, f2) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type; o.frequency.setValueAtTime(f, t + at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + at + d);
        g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(Math.max(.0002, v * U.volume), t + at + .01); g.gain.exponentialRampToValueAtTime(.0001, t + at + d);
        o.connect(g); g.connect(ac.destination); o.start(t + at); o.stop(t + at + d + .02);
      };
      const S = {
        click: () => tone(660, .06, 'triangle', .07),
        move: () => tone(420, .08, 'triangle', .1),
        place: () => tone(300, .1, 'sine', .14, 0, 180),
        capture: () => { tone(520, .08, 'square', .06); tone(260, .12, 'square', .05, .05); },
        flip: () => tone(900, .05, 'triangle', .06, 0, 500),
        roll: () => { for (let i = 0; i < 5; i++) tone(200 + Math.random() * 300, .04, 'square', .04, i * .05); },
        pop: () => tone(700, .07, 'sine', .12, 0, 1400),
        coin: () => { tone(988, .08, 'square', .06); tone(1319, .2, 'square', .06, .07); },
        tick: () => tone(1200, .03, 'square', .04),
        error: () => tone(160, .18, 'sawtooth', .07),
        win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, 'triangle', .11, i * .1)),
        lose: () => [392, 330, 262].forEach((f, i) => tone(f, .28, 'triangle', .1, i * .14)),
      };
      (S[name] || S.click)();
    } catch (e) { /* audio not available */ }
  },
  setMuted(m) { U.muted = m; localStorage.setItem('muted', m ? '1' : '0'); },

  // ---------- Effects ----------
  toast(msg, ms = 2000, icon) {
    let box = document.querySelector('.toasts'); if (!box) { box = U.el('div', { class: 'toasts' }); document.body.append(box); }
    if (icon == null && /rekord/i.test(msg)) icon = 'lu:trophy';
    const t = U.el('div', { class: 'toast' }, [icon ? U.icon(icon) : null, msg]); box.append(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 260); }, ms);
  },
  confetti(n = 140) {
    if (U.calm) return;
    let c = document.getElementById('confetti');
    if (!c) { c = U.el('canvas', { id: 'confetti' }); document.body.append(c); }
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px';
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = ['#ffb547', '#5ad1a6', '#6ea8ff', '#ff6b9a', '#b48cff', '#ffd166'];
    const ps = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .4, c: U.pick(cols) }));
    const t0 = performance.now();
    const tick = now => {
      g.clearRect(0, 0, W, H);
      for (const p of ps) { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); g.restore(); }
      if (now - t0 < 3200) requestAnimationFrame(tick); else g.clearRect(0, 0, W, H);
    };
    requestAnimationFrame(tick);
  },
};
