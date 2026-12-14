// Piramida — Pyramid solitaire (pairs summing to 13)
GAMES.register({
  n: 49, id: 'pyramid', name: 'Piramida', cat: 'karta', icon: 'gi:great-pyramid', players: '1 kishi',
  desc: 'Yig\'indisi 13 bo\'lgan juftlarni olib, piramidani buzing.',
  cover: (() => {
    const P = 'pyramid-';
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1650"/><stop offset=".55" stop-color="#c2456a"/><stop offset="1" stop-color="#ffb26b"/></linearGradient><linearGradient id="${P}sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a15a"/><stop offset="1" stop-color="#7a4a20"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eadfc8"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="2" stdDeviation="1.5" flood-opacity=".5"/></filter><rect id="${P}c" width="26" height="36" rx="3" fill="url(#${P}w)" filter="url(#${P}s)"/></defs><rect width="320" height="200" fill="url(#${P}sky)"/>`;
    s += `<circle cx="160" cy="150" r="70" fill="#ffd27a" opacity=".35"/><circle cx="160" cy="150" r="40" fill="#ffe7a8" opacity=".6"/>`;
    s += `<path d="M0 168 Q80 150 160 166 T320 160 V200 H0Z" fill="url(#${P}sand)"/>`;
    const R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], S = ['♠', '♥', '♦', '♣'];
    for (let r = 0; r < 6; r++) for (let c = 0; c <= r; c++) {
      const x = 160 - 13 + (c - r / 2) * 30, y = 14 + r * 24, k = (r * 7 + c * 5) % 52, red = k % 4 === 1 || k % 4 === 2;
      s += `<use href="#${P}c" x="${x}" y="${y}"/><text x="${x + 3}" y="${y + 10}" font-size="8" font-weight="800" font-family="Arial" fill="${red ? '#d42a3c' : '#1a1d29'}">${R[k % 13]}${S[k % 4]}</text>`;
    }
    return s + `</svg>`;
  })(),
  rules: '28 karta piramida shaklida yoyilgan. Faqat ochiq kartalarni (ustidan boshqa karta yopmagan) olish mumkin.\n' +
    'Qiymatlar: A = 1, 2–10 o\'z qiymati, J = 11, Q = 12, K = 13.\n' +
    'Yig\'indisi 13 bo\'lgan ikki kartani bosing — ular olib tashlanadi (masalan 6+7, 4+9, J+2, Q+A). K yolg\'iz o\'zi olinadi.\n' +
    'Kartani tanlasangiz, unga juft bo\'la oladigan kartalar yashil ramka bilan ko\'rsatiladi.\n' +
    'Kolodadan bittadan karta ochiladi; ochiq kartaning ustkisi ham juft uchun ishlatiladi.\n' +
    'Koloda tugasa, uni yana 2 marta qayta aylantirish mumkin (jami 3 aylanish).\n' +
    'Yopilgan kartani uni yopib turgan yagona ochiq karta bilan ham juftlash mumkin: avval ustidagi kartani, keyin ostidagisini bosing.\n' +
    'Maqsad: piramidadagi barcha 28 kartani olish. «Bekor» — orqaga (yurish qolmaganda ham), «Maslahat» — mumkin bo\'lgan juftni ko\'rsatadi.\n' +
    'Klaviatura: Probel — kolodadan ochish, Z — bekor qilish, H — maslahat, Esc — tanlovni bekor qilish.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.py{--cw:min(70px,calc((100vw - 76px)/7.6));display:flex;flex-direction:column;gap:12px;align-items:center;padding:14px min(16px,2vw);width:max-content;max-width:100%;box-sizing:border-box}
.py .pyr{position:relative;width:calc(var(--cw)*7*1.08);height:calc(var(--cw)*(6*.6 + 1.42))}
.py .pyr .pcard{position:absolute;transition:transform .15s var(--ease),filter .2s,box-shadow .15s}
.py .pcard.blk{filter:brightness(.62) saturate(.7);cursor:default}
.py .pcard.blk span:nth-child(2),.py .pcard.blk .b{visibility:hidden}
.py .pcard.sel{outline:3px solid var(--accent);outline-offset:0;transform:translateY(-6px);z-index:5}
.py .pcard.hint{box-shadow:0 0 0 3px var(--accent2),0 0 16px rgba(90,209,166,.6)}
.py .pcard.k:not(.blk){box-shadow:0 0 0 2px rgba(255,181,71,.8),0 5px 12px rgba(0,0,0,.45)}
.py .pcard.gone{animation:pyg .3s ease-in forwards;pointer-events:none}
@keyframes pyg{to{transform:scale(.4) rotate(20deg);opacity:0}}
.py .bot{display:flex;gap:min(28px,6vw);align-items:flex-end;justify-content:center;width:100%;padding-top:10px;border-top:1px dashed rgba(255,255,255,.15)}
.py .zone{display:flex;flex-direction:column;align-items:center;gap:6px}
.py .zl{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.65)}
.py .pile{position:relative;width:var(--cw);height:calc(var(--cw)*1.42);cursor:pointer}
.py .pile>.pcard,.py .pile>.slot{position:absolute;left:0;top:0}
.py .slot{border-color:rgba(255,255,255,.25);color:rgba(255,255,255,.5);font-size:22px;cursor:pointer}
.py .cnt{position:absolute;right:-6px;bottom:-6px;z-index:3;min-width:22px;padding:2px 6px;border-radius:999px;background:#0e1226;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:11px;font-weight:800;text-align:center}
.py .pile.glow .pcard:last-of-type,.py .pile.glow .slot{box-shadow:0 0 0 3px var(--accent),0 0 18px rgba(255,181,71,.7);animation:pulse 1s infinite}
.py .waste .pcard.top{animation:pyin .3s var(--ease) both}
@keyframes pyin{from{transform:translateX(-40px) rotateY(80deg)}}
.py .sum{min-width:90px;text-align:center;font-weight:800;font-size:15px;color:#fff;padding:6px 10px;border-radius:12px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.15);align-self:center}
.py .sum small{display:block;font-size:10px;color:rgba(255,255,255,.6);letter-spacing:.06em;text-transform:uppercase}
@media (max-width:640px){.py-sb{gap:6px}.py-sb .score{min-width:70px;padding:6px 8px}.py-sb .score b{font-size:20px}.py{padding:12px 6px}.py .sum{min-width:70px;font-size:13px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('py-sb');
    const wrap = U.el('div', { class: 'py felt' });
    const pyr = U.el('div', { class: 'pyr' });
    const bot = U.el('div', { class: 'bot' });
    root.append(U.el('div', { class: 'toolbar' }, [
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); deal(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']),
      U.el('button', { class: 'btn sm', onclick: undo }, [U.icon('lu:undo-2'), ' Bekor']),
      U.el('button', { class: 'btn sm', onclick: hint }, [U.icon('lu:lightbulb'), ' Maslahat'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Yig\'indisi 13: A+Q · 2+J · 3+10 · 4+9 · 5+8 · 6+7 · K yolg\'iz'));
    wrap.append(pyr, bot);
    let st, hist, sel, over, fresh = false, hintSet = null, hintNo = 0, hintsUsed = 0, pairs = 0;
    const idx = (r, c) => r * (r + 1) / 2 + c;
    function deal() {
      const d = U.shuffle(U.deck());
      st = { p: d.splice(0, 28), stock: d, waste: [], passes: 0 };
      hist = []; sel = null; over = false; hintSet = null; hintNo++; hintsUsed = 0; busy = false; fresh = true; ctx.sound('flip'); render(); fresh = false;
    }
    function undo() {
      // undo also works after getting stuck (not after a full clear)
      if (busy || !hist.length || (over && !st.p.some(Boolean))) { ctx.sound('error'); return; }
      st = JSON.parse(hist.pop()); sel = null; hintSet = null; ctx.sound('move');
      if (over) { over = false; ctx.status('Orqaga qaytildi — boshqa yo\'lni sinab ko\'ring'); }
      render();
    }
    const save = () => { hist.push(JSON.stringify(st)); hintSet = null; };
    function free(r, c) { if (!st.p[idx(r, c)]) return false; return r === 6 || (!st.p[idx(r + 1, c)] && !st.p[idx(r + 1, c + 1)]); }
    function cardOf(s) { return s.t === 'p' ? st.p[s.i] : st.waste[st.waste.length - 1]; }
    function remove(s) { if (s.t === 'p') st.p[s.i] = null; else st.waste.pop(); }
    function animOut(list, then) {
      list.forEach(s => { const e = s.t === 'p' ? pyr.querySelector(`[data-i="${s.i}"]`) : bot.querySelector('.waste .pcard.top'); if (e) e.classList.add('gone'); });
      ctx.sound(list.length === 1 ? 'pop' : 'coin');
      const my = st; busy = true; ctx.after(() => { busy = false; if (st !== my) return; then(); }, 230);
    }
    let busy = false;
    function click(s) {
      if (over || busy) return;
      const c = cardOf(s);
      if (c.rank === 13) { animOut([s], () => { save(); remove(s); sel = null; render(); }); return; }
      if (sel && sel.t === s.t && sel.i === s.i) { sel = null; render(); return; }
      if (sel) {
        const o = cardOf(sel);
        if (o.rank + c.rank === 13) { const a = sel; animOut([a, s], () => { save(); remove(a); remove(s); sel = null; render(); }); return; }
        ctx.sound('error');
      } else ctx.sound('click');
      sel = s; render();
    }
    function clickBlocked(r, c) {
      // a covered card may pair with the single card that covers it
      if (over || busy || !sel || sel.t !== 'p') return;
      const a = idx(r + 1, c), b = idx(r + 1, c + 1), i = idx(r, c);
      if ((!st.p[a] || a === sel.i) && (!st.p[b] || b === sel.i) && st.p[i].rank + cardOf(sel).rank === 13) {
        const s2 = sel; animOut([s2, { t: 'p', i }], () => { save(); st.p[i] = null; st.p[s2.i] = null; sel = null; render(); });
      } else ctx.sound('error');
    }
    function flip() {
      if (over || busy) return;
      sel = null;
      if (st.stock.length) { save(); st.waste.push(st.stock.pop()); ctx.sound('flip'); }
      else if (st.passes < 2 && st.waste.length) { save(); st.stock = st.waste.reverse(); st.waste = []; st.passes++; ctx.sound('move'); ctx.toast(`Koloda qayta aylandi (${st.passes + 1}/3)`); }
      else ctx.sound('error');
      render();
    }
    function freeList() {
      const a = [];
      for (let r = 0; r < 7; r++) for (let c = 0; c <= r; c++) if (free(r, c)) a.push({ t: 'p', i: idx(r, c) });
      if (st.waste.length) a.push({ t: 'w' });
      return a;
    }
    function findMove() {
      const a = freeList();
      const k = a.find(s => cardOf(s).rank === 13); if (k) return [k];
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (cardOf(a[i]).rank + cardOf(a[j]).rank === 13) return [a[i], a[j]];
      // a covered card together with the only card still covering it
      for (let r = 0; r < 6; r++) for (let c = 0; c <= r; c++) {
        const i = idx(r, c); if (!st.p[i] || free(r, c)) continue;
        const cov = [idx(r + 1, c), idx(r + 1, c + 1)].filter(x => st.p[x]);
        if (cov.length !== 1) continue;
        const cr = r + 1, cc = cov[0] === idx(r + 1, c) ? c : c + 1;
        if (free(cr, cc) && st.p[i].rank + st.p[cov[0]].rank === 13) return [{ t: 'p', i: cov[0] }, { t: 'p', i }];
      }
      return null;
    }
    function hint() {
      if (over) return;
      const m = findMove(); ctx.sound('click');
      hintsUsed++;
      if (m) { hintSet = m; sel = null; render(); ctx.status(m.length === 1 ? 'Maslahat: K ni yolg\'iz oling' : 'Maslahat: belgilangan kartalarni oling (avval pastdagisini tanlang)'); }
      else { hintSet = 'stock'; render(); ctx.status(st.stock.length || (st.passes < 2 && st.waste.length) ? 'Juft yo\'q — kolodadan karta oching' : 'Juft yo\'q'); }
      const my = ++hintNo;
      ctx.after(() => { if (my !== hintNo) return; hintSet = null; if (!over) render(); }, 2200);
    }
    const isHint = s => Array.isArray(hintSet) && hintSet.some(h => h.t === s.t && h.i === s.i);
    function render() {
      pyr.innerHTML = ''; bot.innerHTML = '';
      const need = sel ? 13 - cardOf(sel).rank : null;
      for (let r = 0; r < 7; r++) for (let c = 0; c <= r; c++) {
        const card = st.p[idx(r, c)]; if (!card) continue;
        const f = free(r, c), s = { t: 'p', i: idx(r, c) };
        const e = U.cardEl(card, true, {
          'data-i': s.i,
          style: `left:calc(var(--cw)*${(((6 - r) / 2 + c) * 1.08).toFixed(3)});top:calc(var(--cw)*${(r * 0.6).toFixed(2)})` + (fresh ? `;animation-delay:${s.i * 25}ms` : ''),
          onclick: f ? () => click(s) : () => clickBlocked(r, c),
        });
        if (fresh) e.classList.add('deal');
        if (!f) e.classList.add('blk');
        if (card.rank === 13) e.classList.add('k');
        if (sel && sel.t === 'p' && sel.i === s.i) e.classList.add('sel');
        if ((f && need != null && card.rank === need && !(sel.t === 'p' && sel.i === s.i)) || isHint(s)) e.classList.add('hint');
        pyr.append(e);
      }
      const canRedeal = !st.stock.length && st.passes < 2 && st.waste.length;
      const stock = U.el('div', { class: 'pile' + (hintSet === 'stock' ? ' glow' : ''), onclick: flip });
      if (st.stock.length) for (let i = Math.min(3, Math.ceil(st.stock.length / 8)) - 1; i >= 0; i--) stock.append(U.cardEl(null, false, { style: `top:${-i * 2}px;left:${-i * 2}px` }));
      else stock.append(U.el('div', { class: 'slot' }, U.icon(canRedeal ? 'lu:rotate-ccw' : 'lu:ban', { size: 26 })));
      stock.append(U.el('span', { class: 'cnt' }, st.stock.length));
      const w = st.waste[st.waste.length - 1];
      const wz = U.el('div', { class: 'pile waste' });
      if (st.waste.length > 1) wz.append(U.cardEl(st.waste[st.waste.length - 2], true, { style: 'filter:brightness(.8);cursor:default' }));
      if (w) {
        const we = U.cardEl(w, true, { onclick: () => click({ t: 'w' }) }); we.classList.add('top');
        if (sel && sel.t === 'w') we.classList.add('sel');
        if ((need != null && w.rank === need && sel.t !== 'w') || isHint({ t: 'w' })) we.classList.add('hint');
        wz.append(we);
      } else wz.append(U.el('div', { class: 'slot', style: 'cursor:default;border-color:rgba(255,255,255,.12)' }));
      const sum = U.el('div', { class: 'sum' }, [U.el('small', {}, 'Tanlangan'), sel ? `${U.cardLabel(cardOf(sel))} + ${U.RANKS[need]} = 13` : '—']);
      bot.append(U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, `Koloda · ${st.passes + 1}/3`), stock]),
        U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Ochiq'), wz]), sum);
      const left = st.p.filter(Boolean).length;
      const b = U.best('pyramid');
      sb.set([
        { label: 'Piramidada', value: left, cls: 'p1', active: !over },
        { label: 'Olingan', value: 28 - left, cls: 'p2' },
        { label: 'Koloda', value: st.stock.length },
        { label: 'Rekord', value: b == null ? '—' : b + '/28', cls: 'best' },
      ]);
      if (over) return;
      if (!left) {
        over = true; const old = U.best('pyramid'); U.best('pyramid', 28, true);
        if (old != null && old < 28) ctx.toast('Yangi rekord!');
        ctx.win(`Piramida butunlay buzildi! Kolodada ${st.stock.length} karta qoldi, aylanish ${st.passes + 1}/3, maslahat: ${hintsUsed}.`); render();
      } else if (!st.stock.length && !canRedeal && !findMove()) {
        over = true; const old = U.best('pyramid'); const bb = U.best('pyramid', 28 - left, true);
        if (old != null && 28 - left > old) ctx.toast(`Yangi rekord: ${28 - left}/28!`);
        ctx.lose(`Yurish qolmadi. Olingan: ${28 - left}/28. Rekord: ${bb}/28. «Bekor» bilan orqaga qaytib boshqa yo'lni sinab ko'rish mumkin.`); render();
      } else if (!sel && !hintSet) ctx.status(`Piramidada ${left} karta · yig'indisi 13 bo'lgan juftni toping`);
      else if (sel) ctx.status(`${U.cardLabel(cardOf(sel))} tanlandi — unga ${U.RANKS[need]} kerak`);
    }
    // keyboard: Probel — kolodadan ochish, Z/Backspace — bekor, H — maslahat, Esc — tanlovni bekor qilish
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (k === ' ') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); flip(); }
      else if (k === 'z' || k === 'Z' || k === 'Backspace') { e.preventDefault(); undo(); }
      else if (k === 'h' || k === 'H') hint();
      else if (k === 'Escape' && sel) { sel = null; render(); }
    });
    deal();
  },
});
