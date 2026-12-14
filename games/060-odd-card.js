// Juftsiz karta — Old Maid style, vs 2 computer players
GAMES.register({
  n: 60, id: 'odd-card', name: 'Juftsiz karta', cat: 'karta', icon: 'gi:queen-crown', players: '1 kishi',
  desc: 'Juftlarni tashlang va oxirida juftsiz malika bilan qolib ketmang!',
  cover: (() => {
    const P = 'odd-card-';
    const back = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-24" y="-34" width="48" height="68" rx="6" fill="url(#${P}b)" stroke="#fff" stroke-width="2.5" filter="url(#${P}s)"/><rect x="-17" y="-27" width="34" height="54" rx="3" fill="none" stroke="#fff" stroke-opacity=".35"/></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}bg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#5a2a6a"/><stop offset="1" stop-color="#160a22"/></radialGradient><linearGradient id="${P}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a5adf"/><stop offset="1" stop-color="#26308a"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6e2f0"/></linearGradient><radialGradient id="${P}g" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><filter id="${P}s" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += back(70, 120, -24) + back(96, 112, -12) + back(224, 112, 12) + back(250, 120, 24);
    s += `<circle cx="160" cy="98" r="80" fill="url(#${P}g)"/><g transform="translate(160 100) rotate(-4)" filter="url(#${P}s)"><rect x="-38" y="-54" width="76" height="108" rx="8" fill="url(#${P}w)" stroke="#ffd27a" stroke-width="3"/><text x="-30" y="-34" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#1a1d29">Q</text><text x="-30" y="-18" font-size="14" fill="#1a1d29">♣</text>`;
    s += `<path d="M-20 6 l6 -22 l8 14 l6 -20 l6 20 l8 -14 l6 22z" fill="#ffd27a" stroke="#a06a10" stroke-width="1.5"/><rect x="-20" y="6" width="40" height="7" rx="2" fill="#e0a840"/><circle cx="0" cy="-18" r="3" fill="#ff6b9a"/><text x="0" y="40" font-size="22" text-anchor="middle" fill="#1a1d29">♣</text></g>`;
    s += `<g fill="#ffd27a"><circle cx="40" cy="36" r="2"/><circle cx="286" cy="40" r="2.5"/><circle cx="270" cy="170" r="1.6"/></g>`;
    return s + '</svg>';
  })(),
  rules: 'Dastadan bitta malika (Q♣) olib tashlanadi — shuning uchun bitta Q juftsiz qoladi.\n' +
    'Barcha kartalar siz va 2 ta kompyuterga tarqatiladi. Hamma bir xil qiymatdagi juftlarni (masalan, ikkita 7) darhol tashlaydi.\n' +
    'Navbat bilan har kim keyingi o\'yinchining yopiq kartalaridan bittasini tortib oladi (siz — 1-kompyuterdan). Juft hosil bo\'lsa, tashlanadi.\n' +
    'Kartasi tugagan o\'yinchi o\'yindan chiqadi (xavfsiz).\n' +
    'Oxirida juftsiz malika bilan qolgan yutqazadi.\n' +
    'Boshqaruv: navbatingizda raqibning yopiq kartalaridan birini bosing. «Aralashtirish» — o\'z kartalaringizni aralashtiradi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.om{--cw:min(64px,calc((100vw - 60px)/7.5));display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:680px}
.om .felt{width:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;padding:14px 10px}
.om .opps{display:flex;gap:10px;width:100%}
.om .zone{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 6px 10px;border-radius:14px;background:rgba(0,0,0,.18);border:2px solid rgba(255,255,255,.1);transition:all .2s}
.om .zone.on{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,181,71,.2)}
.om .zone.tgt{border-color:var(--accent2);box-shadow:0 0 0 3px rgba(90,209,166,.25)}
.om .zone.out{opacity:.4}
.om .zl{display:flex;gap:6px;align-items:center;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.om .zl .n{padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.4);color:#fff;letter-spacing:0}
.om .fan{display:flex;justify-content:center;padding-left:calc(var(--cw)*var(--ov,.6));min-height:calc(var(--cw)*1.4)}
.om .fan .pcard{margin-left:calc(var(--cw)*var(--ov,.6)*-1);cursor:default;transition:transform .15s}
.om .fan.pick .pcard{cursor:pointer}
.om .fan.pick .pcard:hover{transform:translateY(-10px)}
.om .fan .pcard.took{animation:omt .5s ease-in forwards}
@keyframes omt{to{transform:translateY(40px) scale(.8);opacity:0}}
.om .safe{display:flex;align-items:center;gap:6px;font-weight:700;color:var(--accent2);min-height:calc(var(--cw)*1.4)}
.om .think{font-size:12px;color:var(--accent);font-weight:700;animation:pulse 1s infinite}
.om .mid{display:flex;align-items:center;justify-content:center;gap:14px}
.om .pile{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px}
.om .pile .stack{position:relative;width:var(--cw);height:calc(var(--cw)*1.4)}
.om .pile .stack .pcard{position:absolute;left:0;top:0}
.om .pile .cnt{position:absolute;right:-10px;top:-8px;padding:1px 7px;border-radius:999px;background:#0b0e1a;border:1px solid rgba(255,255,255,.3);font-size:11px;font-weight:800}
.om .me{width:100%}
.om .hand{display:flex;justify-content:center;flex-wrap:wrap;gap:4px}
.om .hand .pcard{cursor:default}
.om .hand .pcard.new{animation:omn .5s var(--ease) both;box-shadow:0 0 0 3px var(--accent2),0 6px 14px rgba(0,0,0,.4)}
.om .hand .pcard.q{box-shadow:0 0 0 3px #ff6b9a}
@keyframes omn{from{transform:translateY(-30px) rotate(-8deg);opacity:0}}
.om .log{width:100%;box-sizing:border-box}
.om .icon{vertical-align:-.15em}
@media (max-width:640px){.om-sb{gap:5px;flex-wrap:nowrap;width:100%}.om-sb .score{min-width:0;flex:1;padding:6px 4px}.om-sb .score small{font-size:11px;white-space:nowrap}.om-sb .score b{font-size:19px}.om .opps .pcard{--cw:30px}.om .opps .fan,.om .opps .safe{min-height:44px}.om .zone{padding:6px 4px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('om-sb');
    const oppEl = U.el('div', { class: 'opps' }), midEl = U.el('div', { class: 'mid' });
    const logEl = U.el('div', { class: 'log' }), handEl = U.el('div', { class: 'hand' }), meLbl = U.el('div', { class: 'zl' });
    const wrap = U.el('div', { class: 'om' }, [U.el('div', { class: 'felt' }, [oppEl, midEl, U.el('div', { class: 'zone me' }, [meLbl, handEl])]), logEl]);
    root.append(U.el('div', { class: 'toolbar' }, [
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']),
      U.el('button', { class: 'btn sm', onclick: () => { U.shuffle(hands[0]); fresh = null; ctx.sound('flip'); render(); } }, [U.icon('lu:shuffle'), ' Aralashtirish'])]), sb, wrap);
    const NAMES = ['Siz', 'Komp. 1', 'Komp. 2'];
    let hands, turn, over, logs, fresh, busy, pairsOut, draws = 0, myPairs = 0, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    const active = p => hands[p].length > 0;
    const nextActive = p => { for (let k = 1; k <= 2; k++) { const q = (p + k) % 3; if (active(q)) return q; } return -1; };
    function log(t) { logs.unshift(t); logs = logs.slice(0, 5); }
    function discardPairs(p) {
      const by = {}; hands[p].forEach(c => (by[c.rank] = by[c.rank] || []).push(c));
      let n = 0; const out = new Set();
      for (const r in by) { const a = by[r]; for (let i = 0; i + 1 < a.length; i += 2) { out.add(a[i]); out.add(a[i + 1]); n++; } }
      hands[p] = hands[p].filter(c => !out.has(c));
      pairsOut += n;
      return n;
    }
    function newGame() {
      gen++; pairsOut = 0; draws = 0; myPairs = 0;
      const d = U.shuffle(U.deck().filter(c => !(c.rank === 12 && c.suit === 3)));
      hands = [[], [], []]; d.forEach((c, i) => hands[i % 3].push(c));
      [0, 1, 2].forEach(discardPairs);
      U.shuffle(hands[1]); U.shuffle(hands[2]);
      turn = 0; over = false; logs = ['Juftlar tashlandi. Siz boshlaysiz.']; fresh = null; busy = false;
      ctx.sound('flip');
      startTurn();
    }
    function startTurn() {
      const living = [0, 1, 2].filter(active);
      if (living.length <= 1) return finish(living[0]);
      while (!active(turn)) turn = (turn + 1) % 3;
      if (turn === 0) { busy = false; render(); ctx.status(`Sizning navbatingiz: ${NAMES[nextActive(0)]} kartalaridan birini tanlang.`); }
      else { busy = true; render(); ctx.status(`${NAMES[turn]} karta tortmoqda…`); later(aiTurn, active(0) ? 1000 : 450); }
    }
    function take(p, from, idx) {
      const c = hands[from].splice(idx, 1)[0];
      hands[p].push(c);
      const before = hands[p].length;
      discardPairs(p);
      const paired = hands[p].length < before;
      ctx.sound(paired ? 'capture' : 'flip');
      return { c, paired };
    }
    function playerPick(i, el) {
      if (over || busy || turn !== 0) return;
      const from = nextActive(0);
      busy = true;
      if (el) el.classList.add('took');
      later(() => {
        const { c, paired } = take(0, from, i);
        fresh = paired ? null : c; draws++; if (paired) myPairs++;
        log(`Siz ${NAMES[from]} dan ${U.cardLabel(c)} oldingiz` + (paired ? ' — juft bo\'ldi, tashlandi.' : '.'));
        if (paired) ctx.toast('Juft! ' + U.cardLabel(c));
        if (!active(from)) log(`${NAMES[from]} kartalarini tugatdi — o'yindan chiqdi.`);
        if (!active(0)) log('Kartalaringiz tugadi — siz xavfsizsiz!');
        turn = 1; render();
        later(startTurn, 700);
      }, 260);
    }
    function aiTurn() {
      if (over) return;
      const p = turn, from = nextActive(p);
      if (from < 0) return finish(p);
      const idx = U.rand(hands[from].length);
      const { c, paired } = take(p, from, idx);
      if (from === 0) { log(`${NAMES[p]} sizdan ${U.cardLabel(c)} oldi` + (paired ? ' va juftini tashladi.' : '.')); if (fresh === c) fresh = null; }
      else log(`${NAMES[p]} ${NAMES[from]} dan karta oldi` + (paired ? ' va juft tashladi.' : '.'));
      if (!active(from)) log(`${NAMES[from]} kartalarini tugatdi — o'yindan chiqdi.`);
      if (!active(p)) log(`${NAMES[p]} kartalarini tugatdi — o'yindan chiqdi.`);
      U.shuffle(hands[p]);
      turn = (p + 1) % 3;
      startTurn();
    }
    function finish(loser) {
      over = true; busy = true;
      if (loser === 0) { render(); ctx.lose(`Juftsiz malika sizda qoldi — yutqazdingiz. (Siz ${draws} karta tortdingiz, ${myPairs} juft tashladingiz.)`); }
      else { const w = (U.best('odd-card') || 0) + 1; U.best('odd-card', w); render(); ctx.toast('G\'alabalar: ' + w); ctx.win(`Siz yutdingiz! Juftsiz malika ${NAMES[loser]} da qoldi. (${draws} karta tortdingiz, ${myPairs} juft tashladingiz.)`); }
    }
    function render() {
      sb.set([
        { label: 'Siz', value: hands[0].length, cls: 'p1', active: !over && turn === 0 },
        { label: NAMES[1], value: hands[1].length, cls: 'p2', active: !over && turn === 1 },
        { label: NAMES[2], value: hands[2].length, cls: 'p3', active: !over && turn === 2 },
        { label: 'G\'alaba', value: U.best('odd-card') || 0, cls: 'best' },
      ]);
      oppEl.innerHTML = '';
      const target = !over && turn === 0 && !busy ? nextActive(0) : -1;
      for (const p of [1, 2]) {
        const n = hands[p].length;
        const fan = U.el('div', { class: 'fan' + (p === target ? ' pick' : ''), style: `--ov:${n > 4 ? Math.min(.78, .45 + n * .02) : .3}` });
        hands[p].forEach((c, i) => {
          const e = over ? U.cardEl(c, true) : U.cardEl(null, false);
          if (p === target) e.onclick = () => playerPick(i, e);
          if (over && c.rank === 12) e.classList.add('hint');
          fan.append(e);
        });
        const z = U.el('div', { class: 'zone' + (turn === p && !over ? ' on' : '') + (p === target ? ' tgt' : '') + (active(p) ? '' : ' out') }, [
          U.el('div', { class: 'zl' }, [U.icon('lu:bot', { size: 14 }), ' ' + NAMES[p], U.el('span', { class: 'n' }, active(p) ? `${n}` : 'chiqdi')])]);
        z.append(active(p) || over ? fan : U.el('div', { class: 'safe' }, [U.icon('lu:shield-check', { size: 18 }), ' Xavfsiz']));
        if (turn === p && !over) z.append(U.el('div', { class: 'think' }, 'o\'ylayapti…'));
        else if (p === target) z.append(U.el('div', { class: 'think', style: 'color:var(--accent2)' }, [U.icon('lu:hand', { size: 14 }), ' Bittasini tanlang']));
        oppEl.append(z);
      }
      midEl.innerHTML = '';
      const st = U.el('div', { class: 'stack' });
      for (let k = 0; k < Math.min(3, pairsOut); k++) { const e = U.cardEl({ rank: 2 + k * 3, suit: k % 4 }, true); e.style.transform = `rotate(${(k - 1) * 8}deg)`; st.append(e); }
      if (!pairsOut) st.append(U.el('div', { class: 'slot', style: 'width:var(--cw);height:calc(var(--cw)*1.4)' }));
      st.append(U.el('span', { class: 'cnt' }, pairsOut + ' juft'));
      midEl.append(U.el('div', { class: 'pile' }, [st, U.el('div', { class: 'zl' }, 'Tashlandi')]));
      logEl.innerHTML = ''; logs.forEach(t => logEl.append(U.el('div', { text: t })));
      meLbl.innerHTML = ''; meLbl.append(U.icon('lu:user', { size: 14 }), ' Siz', U.el('span', { class: 'n' }, `${hands[0].length} karta`));
      handEl.innerHTML = '';
      if (!hands[0].length) handEl.append(U.el('div', { class: 'safe' }, [U.icon('lu:shield-check', { size: 18 }), ' Kartalaringiz tugadi — xavfsizsiz']));
      hands[0].forEach(c => { const e = U.cardEl(c, true); if (c === fresh) e.classList.add('new'); if (c.rank === 12) e.classList.add('q'); handEl.append(e); });
    }
    newGame();
  },
});
