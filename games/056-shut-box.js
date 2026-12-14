// Qutini yop — Shut the Box
GAMES.register({
  n: 56, id: 'shut-box', name: 'Qutini yop', cat: 'karta', icon: 'gi:cardboard-box-closed', players: '1 kishi',
  desc: 'Zar yig\'indisiga teng plitkalarni yopib, 1–9 gacha hammasini yopishga harakat qiling.',
  cover: (() => {
    const P = 'shut-box-';
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a3e"/><stop offset="1" stop-color="#120a1c"/></linearGradient><linearGradient id="${P}wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a42"/><stop offset="1" stop-color="#6a4220"/></linearGradient><linearGradient id="${P}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4da"/><stop offset="1" stop-color="#e6cc98"/></linearGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dce8"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<path d="M20 70 h280 l-14 110 h-252z" fill="url(#${P}wd)" filter="url(#${P}s)"/><path d="M38 112 h244 l-10 58 h-224z" fill="#1f6b4d"/><rect x="20" y="64" width="280" height="12" rx="3" fill="#c48a50"/>`;
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * 29.5, shut = [1, 4, 6].includes(i);
      s += shut ? `<rect x="${x}" y="64" width="25" height="14" rx="3" fill="#8a5a2e" stroke="#4a2c12"/>` : `<g filter="url(#${P}s)"><rect x="${x}" y="22" width="25" height="46" rx="4" fill="url(#${P}t)" stroke="#a07a40"/><text x="${x + 12.5}" y="53" font-family="Georgia,serif" font-size="20" font-weight="700" text-anchor="middle" fill="#4a2c12">${i + 1}</text></g>`;
    }
    const die = (x, y, r, pips) => `<g transform="translate(${x} ${y}) rotate(${r})" filter="url(#${P}s)"><rect x="-18" y="-18" width="36" height="36" rx="7" fill="url(#${P}d)"/>${pips.map(([a, b]) => `<circle cx="${a * 10}" cy="${b * 10}" r="3.3" fill="#1a1d29"/>`).join('')}</g>`;
    s += die(130, 142, -14, [[-1, -1], [0, 0], [1, 1]]) + die(186, 146, 18, [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]);
    return s + '</svg>';
  })(),
  rules: '1 dan 9 gacha 9 ta ochiq plitka bor. Ikki zar tashlanadi.\n' +
    'Ochiq plitkalardan yig\'indisi zarlar yig\'indisiga teng bo\'lganlarini tanlab yoping (masalan, 8 uchun: 8, yoki 5+3, yoki 1+2+5).\n' +
    'Tanlangan plitkalar yig\'indisi tushgan songa yetganda ular avtomatik yopiladi. Tanlash mumkin bo\'lgan plitkalar yashil bilan yoritiladi.\n' +
    'Ochiq plitkalar yig\'indisi 6 yoki undan kam bo\'lsa, bitta zar tashlanadi.\n' +
    'Mos kombinatsiya bo\'lmasa o\'yin tugaydi; hisob — ochiq qolgan plitkalar yig\'indisi (kamroq — yaxshiroq). Hammasini yopsangiz — 0, «Qutini yopdingiz!».\n' +
    'Boshqaruv: «Tashlash» (Probel), so\'ng plitkalarni bosing (yoki 1–9 tugmalari). Tanlovni bekor qilish uchun plitkani qayta bosing.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.stb{display:flex;flex-direction:column;gap:14px;align-items:center;width:100%;max-width:620px}
.stb .box{width:100%;box-sizing:border-box;border-radius:20px;padding:12px 12px 16px;background:linear-gradient(180deg,#b07a42,#6a4220);box-shadow:inset 0 2px 0 rgba(255,255,255,.25),inset 0 -4px 10px rgba(0,0,0,.35),var(--sh-2);display:flex;flex-direction:column;gap:12px}
.stb .tiles{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:min(6px,1.2vw);padding:8px;border-radius:12px;background:rgba(40,20,6,.45);box-shadow:inset 0 3px 8px rgba(0,0,0,.5)}
.stb .t{position:relative;height:min(84px,17vw);border-radius:8px;background:linear-gradient(180deg,#fff4da,#e6cc98);color:#4a2c12;font:700 min(30px,6.4vw)/1 Georgia,serif;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .35s var(--ease),background .2s,box-shadow .2s,opacity .2s;transform-origin:bottom;box-shadow:0 3px 0 #a07a40,0 6px 10px rgba(0,0,0,.35);user-select:none}
.stb .t.can{box-shadow:0 0 0 3px var(--accent2),0 3px 0 #a07a40,0 6px 14px rgba(90,209,166,.4)}
.stb .t.no{opacity:.55;cursor:default}
.stb .t.sel{background:linear-gradient(180deg,#ffd27a,#ffb547);transform:translateY(-6px);box-shadow:0 0 0 3px #fff,0 8px 16px rgba(0,0,0,.4)}
.stb .t.shut{transform:perspective(240px) rotateX(78deg);background:linear-gradient(180deg,#8a5a2e,#6a4220);color:transparent;cursor:default;box-shadow:none}
.stb .tray{display:flex;align-items:center;justify-content:center;gap:16px;min-height:86px;border-radius:14px;background:radial-gradient(ellipse at 50% 30%,#1f6b4d,#0e3a2a);box-shadow:inset 0 3px 12px rgba(0,0,0,.5);padding:10px}
.stb .tray .die{--d:min(64px,15vw);cursor:default}
.stb .tray .ph{color:rgba(255,255,255,.5);font-weight:600;font-size:14px}
.stb .sum{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:64px;padding:6px 10px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);color:rgba(255,255,255,.75);font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.stb .sum b{font-size:28px;color:#fff;letter-spacing:0;line-height:1.1;font-variant-numeric:tabular-nums}
.stb .sum b.over{color:#ff8a8a}
.stb .sum b.ok{color:var(--accent2)}
.stb-ctl{display:flex;gap:10px;justify-content:center}
.stb-ctl .btn:disabled{opacity:.4;cursor:default}
@media (max-width:640px){.stb-sb{gap:6px}.stb-sb .score{min-width:70px;padding:6px 8px}.stb-sb .score b{font-size:20px}.stb .box{padding:8px 6px 10px}.stb .tiles{padding:5px}.stb .sum{min-width:54px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('stb-sb');
    const tilesEl = U.el('div', { class: 'tiles' }), tray = U.el('div', { class: 'tray' }), ctl = U.el('div', { class: 'stb-ctl' });
    const wrap = U.el('div', { class: 'stb' }, [U.el('div', { class: 'box' }, [tilesEl, tray]), ctl]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Probel — tashlash · 1–9 — plitkani tanlash · yashil — tanlash mumkin'));
    let open, sel, roll, dice, over, anim, rolls = 0;
    function reset() { open = Array(10).fill(true); open[0] = false; sel = new Set(); roll = 0; dice = []; over = false; rolls = 0; render(); ctx.status('Zarlarni tashlang.'); }
    const openList = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => open[i]);
    const openSum = () => openList().reduce((a, b) => a + b, 0);
    const selSum = () => [...sel].reduce((a, b) => a + b, 0);
    function canMake(target, list) {
      if (target < 0) return false;
      let reach = new Set([0]);
      for (const x of list) { const nx = new Set(reach); reach.forEach(s => { if (s + x <= target) nx.add(s + x); }); reach = nx; }
      return reach.has(target);
    }
    // tile i can still be added to the current selection and lead to an exact sum
    const usable = i => open[i] && !sel.has(i) && roll && canMake(roll - selSum() - i, openList().filter(k => k !== i && !sel.has(k)));
    function doRoll() {
      if (over || roll) return;
      const n = openSum() <= 6 ? 1 : 2;
      dice = Array.from({ length: n }, () => U.randInt(1, 6));
      roll = dice.reduce((a, b) => a + b, 0); sel = new Set(); anim = true; rolls++; ctx.sound('roll');
      if (!canMake(roll, openList())) {
        over = true; render();
        const sc = openSum(); const old = U.best('shut-box'); U.best('shut-box', sc, false);
        const shut = 9 - openList().length, det = `${shut}/9 plitka yopildi, ${rolls} tashlash`;
        if (old != null && sc < old) { ctx.toast('Yangi rekord!', 2000, 'lu:trophy'); ctx.win(`Tushdi ${roll} — yopadigan plitka yo'q. Hisob: ${sc} — yangi rekord! (${det})`); }
        else ctx.done(`Tushdi ${roll} — yopadigan plitka yo'q. Hisob: ${sc} (kamroq — yaxshi; ${det}). ${old == null ? 'Birinchi natija rekord sifatida saqlandi.' : 'Rekord: ' + Math.min(old, sc)}`);
        return;
      }
      render(); ctx.status(`Tushdi: ${roll}. Yig'indisi ${roll} bo'lgan plitkalarni tanlang.`);
    }
    function clickTile(i) {
      if (over || !roll || !open[i]) return;
      if (sel.has(i)) sel.delete(i);
      else if (usable(i)) sel.add(i);
      else { ctx.sound('error'); ctx.status(`${i} bilan ${roll} ni yig'ib bo'lmaydi.`); return; }
      ctx.sound('click');
      const s = selSum();
      if (s === roll) {
        sel.forEach(k => open[k] = false); sel = new Set(); roll = 0; ctx.sound('place');
        if (!openList().length) {
          over = true; U.best('shut-box', 0, false); render();
          ctx.sound('coin'); ctx.win(`Qutini yopdingiz! Mukammal natija: 0 (${rolls} tashlash)`);
          return;
        }
        render(); ctx.status(`Yopildi! Ochiq qoldi: ${openSum()}. Yana tashlang.`);
        return;
      }
      render(); ctx.status(`Tanlandi: ${s} / ${roll}`);
    }
    function render() {
      tilesEl.innerHTML = '';
      for (let i = 1; i <= 9; i++) {
        const cls = !open[i] ? ' shut' : sel.has(i) ? ' sel' : roll && !over ? (usable(i) ? ' can' : ' no') : '';
        tilesEl.append(U.el('div', { class: 't' + cls, onclick: () => clickTile(i) }, String(i)));
      }
      tray.innerHTML = '';
      if (dice.length) {
        dice.forEach((d, k) => { const e = U.dieEl(d, { class: anim ? 'roll' : '' }); if (anim) e.style.animationDelay = k * 60 + 'ms'; tray.append(e); });
        const s = selSum();
        tray.append(U.el('div', { class: 'sum' }, [roll ? 'Tanlov' : 'Zar', U.el('b', { class: s > roll ? 'over' : '', text: roll ? `${s}/${roll}` : String(dice.reduce((a, b) => a + b, 0)) })]));
      } else tray.append(U.el('span', { class: 'ph' }, 'Zarlarni tashlang'));
      anim = false;
      ctl.innerHTML = '';
      if (over) ctl.append(U.el('button', { class: 'btn primary lg', onclick: reset }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash']));
      else {
        const r = U.el('button', { class: 'btn primary lg', onclick: doRoll }, [U.icon('gi:rolling-dices'), openSum() <= 6 ? ' Tashlash (1 zar)' : ' Tashlash']);
        if (roll) r.disabled = true;
        ctl.append(r);
        if (sel.size) ctl.append(U.el('button', { class: 'btn lg', onclick: () => { sel = new Set(); ctx.sound('click'); render(); ctx.status(`Tanlov bekor qilindi. ${roll} ni yig'ing.`); } }, [U.icon('lu:x'), ' Bekor']));
      }
      const b = U.best('shut-box');
      sb.set([
        { label: 'Ochiq', value: openSum(), cls: 'p1', active: !over },
        { label: 'Yopilgan', value: 9 - openList().length + '/9', cls: 'p2' },
        { label: 'Tashlash', value: rolls },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); doRoll(); }
      if (e.key >= '1' && e.key <= '9') clickTile(+e.key);
    });
    reset();
  },
});
