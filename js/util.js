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

  // Playing cards: {rank:1..13, suit:0..3}. suit 0♠ 1♥ 2♦ 3♣
  SUITS: ['♠', '♥', '♦', '♣'],
  RANKS: ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'],
  deck(minRank = 1) { const d = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) if (r >= minRank || r === 1) d.push({ rank: r, suit: s }); return d; },
  isRed: c => c.suit === 1 || c.suit === 2,
  cardLabel: c => U.RANKS[c.rank] + U.SUITS[c.suit],
  // Returns a .pcard element (64x92). faceUp=false shows the back.
  cardEl(c, faceUp = true, attrs = {}) {
    if (!faceUp || !c) return U.el('div', Object.assign({ class: 'pcard back' }, attrs));
    const t = U.RANKS[c.rank] + U.SUITS[c.suit];
    return U.el('div', Object.assign({ class: 'pcard' + (U.isRed(c) ? ' red' : '') }, attrs), [
      U.el('span', { text: t }), U.el('span', { style: 'align-self:center;font-size:28px', text: U.SUITS[c.suit] }), U.el('span', { class: 'b', text: t })]);
  },
  DIE: ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'],
  dieEl(n, attrs = {}) { return U.el('div', Object.assign({ class: 'die' }, attrs), U.DIE[n] || '?'); },

  // Canvas with crisp scaling. Returns {canvas, ctx, w, h}
  canvas(root, w, h) {
    const c = U.el('canvas'); const dpr = window.devicePixelRatio || 1;
    c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.aspectRatio = w + '/' + h;
    const g = c.getContext('2d'); g.scale(dpr, dpr); root.append(c);
    return { canvas: c, ctx: g, w, h };
  },
  // Pointer position in canvas logical coordinates
  pos(canvas, e, w, h) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height }; },

  best(id, score, higherIsBetter = true) {
    const k = 'best:' + id; const old = localStorage.getItem(k);
    if (score == null) return old == null ? null : +old;
    if (old == null || (higherIsBetter ? score > +old : score < +old)) { localStorage.setItem(k, score); return score; }
    return +old;
  },
};
