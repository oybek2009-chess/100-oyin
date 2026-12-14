GAMES.register({
  n: 8,
  id: 'mancala',
  name: 'Mankala',
  cat: 'stol',
  icon: 'gi:plant-seed',
  players: '1–2 kishi',
  desc: 'Kalah: donlarni chuqurchalarga tarqatib, omboringizni to\'ldiring.',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="mancala-bg" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#3a2a1c"/><stop offset="1" stop-color="#120d14"/></radialGradient><linearGradient id="mancala-fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b07a3c"/><stop offset="1" stop-color="#5b3814"/></linearGradient><linearGradient id="mancala-wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecc890"/><stop offset="1" stop-color="#c99556"/></linearGradient><radialGradient id="mancala-pit" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#7a4b20"/><stop offset="1" stop-color="#3a2008"/></radialGradient><radialGradient id="mancala-s" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#9cc7f0"/><stop offset="1" stop-color="#3d6fa8"/></radialGradient><radialGradient id="mancala-s2" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f5b86b"/><stop offset="1" stop-color="#a8621c"/></radialGradient><radialGradient id="mancala-s3" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#a7e3a1"/><stop offset="1" stop-color="#3c8a4a"/></radialGradient></defs><rect width="320" height="200" fill="url(#mancala-bg)"/><g transform="rotate(-8 160 100)"><rect x="18" y="52" width="284" height="104" rx="52" fill="#000" opacity=".45" transform="translate(5 9)"/><rect x="18" y="50" width="284" height="104" rx="52" fill="url(#mancala-fr)"/><rect x="26" y="58" width="268" height="88" rx="44" fill="url(#mancala-wd)"/><g fill="url(#mancala-pit)" stroke="#fff3" stroke-width="1"><rect x="34" y="64" width="34" height="76" rx="17"/><rect x="252" y="64" width="34" height="76" rx="17"/><circle cx="92" cy="82" r="15"/><circle cx="124" cy="82" r="15"/><circle cx="156" cy="82" r="15"/><circle cx="188" cy="82" r="15"/><circle cx="220" cy="82" r="15"/><circle cx="92" cy="122" r="15"/><circle cx="124" cy="122" r="15"/><circle cx="156" cy="122" r="15"/><circle cx="188" cy="122" r="15"/><circle cx="220" cy="122" r="15"/></g><g><circle cx="88" cy="80" r="4.5" fill="url(#mancala-s)"/><circle cx="96" cy="84" r="4.5" fill="url(#mancala-s2)"/><circle cx="121" cy="86" r="4.5" fill="url(#mancala-s3)"/><circle cx="152" cy="79" r="4.5" fill="url(#mancala-s2)"/><circle cx="160" cy="85" r="4.5" fill="url(#mancala-s)"/><circle cx="156" cy="76" r="4.5" fill="url(#mancala-s3)"/><circle cx="216" cy="82" r="4.5" fill="url(#mancala-s)"/><circle cx="224" cy="85" r="4.5" fill="url(#mancala-s2)"/><circle cx="88" cy="124" r="4.5" fill="url(#mancala-s3)"/><circle cx="128" cy="119" r="4.5" fill="url(#mancala-s)"/><circle cx="120" cy="125" r="4.5" fill="url(#mancala-s2)"/><circle cx="186" cy="118" r="4.5" fill="url(#mancala-s3)"/><circle cx="192" cy="126" r="4.5" fill="url(#mancala-s)"/><circle cx="183" cy="127" r="4.5" fill="url(#mancala-s2)"/><circle cx="222" cy="122" r="4.5" fill="url(#mancala-s3)"/><circle cx="264" cy="84" r="4.5" fill="url(#mancala-s)"/><circle cx="273" cy="94" r="4.5" fill="url(#mancala-s2)"/><circle cx="265" cy="104" r="4.5" fill="url(#mancala-s3)"/><circle cx="274" cy="116" r="4.5" fill="url(#mancala-s)"/><circle cx="266" cy="124" r="4.5" fill="url(#mancala-s2)"/><circle cx="48" cy="96" r="4.5" fill="url(#mancala-s3)"/><circle cx="54" cy="108" r="4.5" fill="url(#mancala-s)"/></g></g><g transform="translate(250 34)"><circle r="7" fill="url(#mancala-s2)"/><circle cx="18" cy="10" r="6" fill="url(#mancala-s)" opacity=".85"/><circle cx="4" cy="22" r="5" fill="url(#mancala-s3)" opacity=".7"/></g><path d="M222 44q14-10 22-6" stroke="#ffb547" stroke-width="2" fill="none" stroke-dasharray="3 4" opacity=".7"/></svg>',
  rules: 'Har bir o\'yinchida 6 ta chuqurcha (boshida har birida 4 ta don) va o\'ng tomonida katta ombor bor. Sizning chuqurchalaringiz — pastki qator, omboringiz — o\'ngda.\nYurish: o\'z chuqurchangizni bosasiz — undagi barcha donlar soat miliga teskari yo\'nalishda keyingi chuqurchalarga bittadan tarqatiladi. O\'z omboringizga ham don tushadi, raqib omboriga esa tushmaydi.\nOxirgi don o\'z omboringizga tushsa — yana bir marta yurasiz.\nOxirgi don o\'zingizning bo\'sh chuqurchangizga tushsa va qarshisidagi raqib chuqurchasida don bo\'lsa — ikkalasidagi donlar omboringizga o\'tadi (o\'lja).\nBir tomonning chuqurchalari bo\'shab qolsa, o\'yin tugaydi: qolgan donlar egasining omboriga o\'tadi. Omborida ko\'p don to\'plagan yutadi.\nBoshqaruv: yoritilgan (yurish mumkin bo\'lgan) chuqurchani bosing yoki unga teging. «Ikki kishi» rejimida yuqori qator ikkinchi o\'yinchiniki.',
  start(root, ctx) {
    // pits 0..5 player A (bottom, left->right), 6 = A store, 7..12 player B (top, right->left), 13 = B store
    let b, turn, over, mode = 'ai', busy = false, lastPit = -1, hot = new Set(), capFx = new Set(), gid = 0, moves = 0;
    const tally = [0, 0, 0];
    const vsAI = () => mode === 'ai';
    const store = p => p === 0 ? 6 : 13;
    const ownPit = (p, i) => p === 0 ? (i >= 0 && i <= 5) : (i >= 7 && i <= 12);

    root.append(U.el('style', { html: `
      .g-man{width:min(100%,680px)}
      .g-man .frame{position:relative;padding:clamp(8px,2.2vw,16px);border-radius:clamp(26px,7vw,60px);background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 2px 0 rgba(255,220,170,.35),inset 0 -3px 0 rgba(0,0,0,.35)}
      .g-man .wood{display:grid;grid-template-columns:1.15fr repeat(6,1fr) 1.15fr;grid-template-rows:auto auto auto auto;gap:clamp(3px,1vw,8px) clamp(3px,1vw,9px);padding:clamp(6px,1.6vw,12px);border-radius:clamp(20px,6vw,50px);
        background:repeating-linear-gradient(97deg,rgba(90,50,15,.09) 0 3px,transparent 3px 11px),repeating-linear-gradient(83deg,rgba(255,240,210,.08) 0 2px,transparent 2px 17px),linear-gradient(135deg,#e8c48c,#d3a463);box-shadow:inset 0 2px 10px rgba(80,40,0,.35),inset 0 0 0 1px rgba(255,255,255,.2)}
      .g-man .lbl{text-align:center;font-size:clamp(11px,3vw,14px);font-weight:800;color:#6a3f16;line-height:1.1;font-variant-numeric:tabular-nums;transition:color .2s}
      .g-man .lbl.on{color:#2b1606}
      .g-man .pit,.g-man .store{position:relative;border-radius:50%;background:radial-gradient(circle at 50% 38%,#7a4b20 0,#5a3412 55%,#3f230a 100%);box-shadow:inset 0 4px 9px rgba(0,0,0,.65),inset 0 -2px 3px rgba(255,210,150,.25),0 1px 0 rgba(255,240,210,.55);transition:box-shadow .2s,transform .12s}
      .g-man .pit{aspect-ratio:1}
      .g-man .store{grid-row:1/5;border-radius:999px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100%}
      .g-man .store b{position:absolute;left:0;right:0;text-align:center;font-size:clamp(16px,5vw,28px);font-weight:850;color:#ffe3b3;text-shadow:0 2px 4px rgba(0,0,0,.6);z-index:3;margin:0 10%;padding:1px 0;border-radius:10px;background:rgba(45,22,5,.55)}
      .g-man .store.s13 b{bottom:12%}.g-man .store.s6 b{top:12%}
      .g-man .store small{position:absolute;left:0;right:0;text-align:center;font-size:clamp(9px,2.4vw,11px);font-weight:700;color:#e9c99a;opacity:.85;z-index:2}
      .g-man .store.s13 small{top:9%}.g-man .store.s6 small{bottom:9%}
      .g-man .pit.can{cursor:pointer;box-shadow:inset 0 4px 9px rgba(0,0,0,.65),0 0 0 3px rgba(90,209,166,.85),0 0 14px rgba(90,209,166,.55)}
      .g-man .pit.can:hover{transform:translateY(-2px)}
      .g-man .pit.can:active{transform:scale(.95)}
      .g-man .pit.last,.g-man .store.last{box-shadow:inset 0 4px 9px rgba(0,0,0,.65),0 0 0 3px #ffb547,0 0 16px rgba(255,181,71,.6)}
      .g-man .pit.hot,.g-man .store.hot{animation:manHot .32s ease}
      .g-man .pit.capt,.g-man .store.capt{box-shadow:inset 0 4px 9px rgba(0,0,0,.65),0 0 0 3px #ff6b6b,0 0 18px rgba(255,107,107,.7)}
      @keyframes manHot{40%{filter:brightness(1.45);transform:scale(1.06)}}
      .g-man .seed{position:absolute;width:21%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 1px 2px rgba(0,0,0,.6),inset 0 -1px 2px rgba(0,0,0,.35),inset 0 1px 1px rgba(255,255,255,.6)}
      .g-man .store .seed{width:min(11px,2.6vw)}
      .g-man .seed.new{animation:pop .25s var(--ease) both}
      .g-man .side{display:flex;justify-content:space-between;margin-top:8px;font-size:12px;color:var(--muted);padding:0 10px}
    ` }));

    const modeSeg = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { mode = v; tally.fill(0); reset(); });
    const sb = U.scoreboard();
    const wood = U.el('div', { class: 'wood' });
    const side = U.el('div', { class: 'side' });
    const wrap = U.el('div', { class: 'g-man' }, [U.el('div', { class: 'frame' }, wood), side]);
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, [U.icon('lu:info'), ' Yashil halqali chuqurchani bosing — donlar o\'ngga, so\'ng yuqoriga qarab tarqaladi.']));

    function sow(s, i, p) {
      s = s.slice(); let n = s[i]; s[i] = 0; let k = i;
      while (n > 0) { k = (k + 1) % 14; if (k === store(1 - p)) continue; s[k]++; n--; }
      let again = k === store(p), captured = 0;
      if (!again && ownPit(p, k) && s[k] === 1 && s[12 - k] > 0) { captured = s[12 - k]; s[store(p)] += s[12 - k] + 1; s[12 - k] = 0; s[k] = 0; }
      let ended = false;
      const sa = s.slice(0, 6).reduce((a, v) => a + v, 0), sbb = s.slice(7, 13).reduce((a, v) => a + v, 0);
      if (sa === 0 || sbb === 0) { s[6] += sa; s[13] += sbb; for (let j = 0; j < 13; j++) if (j !== 6) s[j] = 0; ended = true; again = false; }
      return { s, again, ended, last: k, captured };
    }
    const legal = (s, p) => { const r = []; for (let j = 0; j < 6; j++) { const i = p === 0 ? j : 7 + j; if (s[i]) r.push(i); } return r; };
    function search(s, p, d, a, be) {
      if (d === 0) return s[13] - s[6];
      const ms = legal(s, p);
      if (!ms.length) return s[13] - s[6];
      let best = p === 1 ? -Infinity : Infinity;
      for (const m of ms) {
        const r = sow(s, m, p); const v = r.ended ? (r.s[13] - r.s[6]) * 100 : search(r.s, r.again ? p : 1 - p, d - 1, a, be);
        if (p === 1) { if (v > best) best = v; if (v > a) a = v; } else { if (v < best) best = v; if (v < be) be = v; }
        if (a >= be) break;
      }
      return best;
    }
    function aiPick() {
      let best = -Infinity, pick = null;
      for (const m of legal(b, 1)) {
        const r = sow(b, m, 1);
        const v = (r.ended ? (r.s[13] - r.s[6]) * 100 : search(r.s, r.again ? 1 : 0, 6, -Infinity, Infinity)) + Math.random() * 0.5;
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    const nm = p => vsAI() ? (p === 0 ? 'Siz' : 'Kompyuter') : (p === 0 ? 'Pastki o\'yinchi' : 'Yuqori o\'yinchi');

    function reset() { gid++; moves = 0; b = Array(14).fill(4); b[6] = b[13] = 0; turn = 0; over = false; busy = false; lastPit = -1; hot.clear(); capFx.clear(); render(); upd(); }
    function upd(msg) {
      if (over) return;
      ctx.status((msg ? msg + ' · ' : '') + (vsAI() ? (turn === 0 ? 'Sizning navbatingiz' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn)));
    }
    function drawScore() {
      sb.set([
        { label: vsAI() ? 'Siz' : 'Pastki', value: b[6], cls: 'p1', active: !over && turn === 0 },
        { label: 'G\'alabalar', value: `${tally[0]} : ${tally[1]}` },
        { label: vsAI() ? 'Kompyuter' : 'Yuqori', value: b[13], cls: 'p2', active: !over && turn === 1 },
      ]);
    }
    const SEEDC = ['#f4e3c1', '#e9b76b', '#c9824a', '#a7d3a1', '#f0a3a3', '#9cc7f0', '#f5d36b', '#d7b4f0'];
    function seedsInto(el, n, isStore, idx) {
      const max = isStore ? 40 : 22, show = Math.min(n, max);
      for (let k = 0; k < show; k++) {
        let x, y;
        if (isStore) { const col = k % 3, row = Math.floor(k / 3); x = 30 + col * 20 + (row % 2) * 4; y = (idx === 6 ? 30 : 24) + row * 3.4; }
        else { const a = k * 2.39996 + idx, r = 9 + 25 * Math.sqrt(k / Math.max(show, 6)); x = 50 + Math.cos(a) * r; y = 50 + Math.sin(a) * r; }
        const c = SEEDC[(k * 5 + idx * 3) % SEEDC.length];
        el.append(U.el('i', { class: 'seed' + (hot.has(idx) && k === show - 1 ? ' new' : ''), style: `left:${x}%;top:${y}%;background:radial-gradient(circle at 35% 30%,#fff8,${c} 45%,${c})` }));
      }
    }
    function canPlay(i) { return !over && !busy && b[i] > 0 && ownPit(turn, i) && !(vsAI() && turn === 1); }
    function pitEl(i) {
      const el = U.el('div', { class: 'pit' + (canPlay(i) ? ' can' : '') + (i === lastPit ? ' last' : '') + (hot.has(i) ? ' hot' : '') + (capFx.has(i) ? ' capt' : ''), onclick: () => { if (canPlay(i)) move(i); }, 'aria-label': b[i] + ' don' });
      seedsInto(el, b[i], false, i); return el;
    }
    function storeEl(i, label) {
      const el = U.el('div', { class: 'store s' + i + (i === lastPit ? ' last' : '') + (hot.has(i) ? ' hot' : '') + (capFx.has(i) ? ' capt' : '') }, [U.el('small', { text: label }), U.el('b', { text: b[i] })]);
      seedsInto(el, b[i], true, i); return el;
    }
    function render() {
      wood.innerHTML = '';
      const st13 = storeEl(13, vsAI() ? 'Komp.' : 'Yuqori'); st13.style.gridColumn = '1';
      const st6 = storeEl(6, vsAI() ? 'Siz' : 'Pastki'); st6.style.gridColumn = '8';
      wood.append(st13, st6);
      const lab = (i, row) => { const l = U.el('div', { class: 'lbl' + (ownPit(turn, i) && !over ? ' on' : ''), text: b[i] }); l.style.gridRow = row; return l; };
      for (let j = 12, c = 2; j >= 7; j--, c++) { const l = lab(j, 1); l.style.gridColumn = c; const p = pitEl(j); p.style.gridRow = 2; p.style.gridColumn = c; wood.append(l, p); }
      for (let j = 0, c = 2; j <= 5; j++, c++) { const p = pitEl(j); p.style.gridRow = 3; p.style.gridColumn = c; const l = lab(j, 4); l.style.gridColumn = c; wood.append(p, l); }
      side.innerHTML = '';
      side.append(U.el('span', {}, [U.icon('lu:arrow-left'), ' ', U.icon(vsAI() ? 'lu:cpu' : 'lu:user'), ' ' + (vsAI() ? 'Kompyuter ombori' : 'Yuqori ombor')]), U.el('span', {}, [(vsAI() ? 'Sizning omboringiz' : 'Pastki ombor') + ' ', U.icon('lu:user'), ' ', U.icon('lu:arrow-right')]));
      drawScore();
    }
    function finish() {
      over = true; busy = false; render();
      const sc = ` (${b[6]} : ${b[13]}, ${moves} yurish)`;
      if (b[6] === b[13]) { tally[2]++; drawScore(); ctx.draw('Durang!' + sc); return; }
      const w = b[6] > b[13] ? 0 : 1; tally[w]++; drawScore();
      if (vsAI()) w === 0 ? ctx.win('Siz yutdingiz!' + sc) : ctx.lose('Kompyuter yutdi' + sc + '. Yana urinib ko\'ring!');
      else ctx.win(nm(w) + ' yutdi!' + sc);
    }
    function move(i) {
      const p = turn, r = sow(b, i, p), my = gid;
      busy = true; capFx.clear(); moves++;
      const s = b.slice(); let n = s[i]; s[i] = 0; let k = i;
      b = s; lastPit = i; hot = new Set([i]); render(); ctx.sound('move');
      const delay = n > 12 ? 70 : 120;
      const step = () => {
        if (my !== gid) return;
        if (n <= 0) return done();
        k = (k + 1) % 14; if (k === store(1 - p)) k = (k + 1) % 14;
        b[k]++; n--; hot = new Set([k]); lastPit = k; render(); ctx.sound('tick');
        ctx.after(step, delay);
      };
      const done = () => {
        hot.clear();
        let msg = '';
        if (r.captured) { capFx = new Set([r.last, 12 - r.last, store(p)]); ctx.sound('capture'); msg = nm(p) + ' ' + (r.captured + 1) + ' ta donni oldi!'; }
        else if (r.again) { ctx.sound('pop'); msg = nm(p) + ' yana yuradi!'; }
        b = r.s; lastPit = r.last;
        if (r.ended) return ctx.after(() => { if (my === gid) finish(); }, 250);
        if (!r.again) turn = 1 - p;
        busy = false; render(); upd(msg);
        if (vsAI() && turn === 1) { busy = true; render(); ctx.after(() => { if (my !== gid) return; busy = false; move(aiPick()); }, 650); }
      };
      ctx.after(step, delay);
    }
    reset();
  },
});
