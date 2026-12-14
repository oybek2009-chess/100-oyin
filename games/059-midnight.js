// Yarim tun — Midnight (1-4-24) dice game vs computer
GAMES.register({
  n: 59, id: 'midnight', name: 'Yarim tun', cat: 'karta', icon: 'gi:moon', players: '1 kishi',
  desc: '6 zardan 1 va 4 ni toping, qolgan to\'rttasi bilan 24 ga yaqin ochko yig\'ing.',
  cover: (() => {
    const P = 'midnight-';
    const PIPS = { 1: [4], 4: [0, 2, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    const die = (x, y, n, r, sz, glow) => { let g = `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="${sz * .2}" fill="url(#${P}d)" ${glow ? `stroke="#7ee8c4" stroke-width="3" ` : ''}filter="url(#${P}s)"/>`; for (const k of PIPS[n]) g += `<circle cx="${(k % 3 - 1) * sz * .28}" cy="${(Math.floor(k / 3) - 1) * sz * .28}" r="${sz * .09}" fill="${n === 1 ? '#c81e2e' : '#1a1d29'}"/>`; return g + '</g>'; };
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a24"/><stop offset=".7" stop-color="#1a1f5a"/><stop offset="1" stop-color="#2a2a6a"/></linearGradient><radialGradient id="${P}m" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#ffd27a"/></radialGradient><radialGradient id="${P}h" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd4e8"/></linearGradient><filter id="${P}s" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".6"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g fill="#fff">${[[20, 20], [60, 50], [110, 18], [150, 44], [200, 14], [300, 60], [280, 20], [30, 80], [240, 50]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1 : 1.7}" opacity="${.5 + (i % 2) * .4}"/>`).join('')}</g>`;
    s += `<circle cx="252" cy="54" r="60" fill="url(#${P}h)"/><circle cx="252" cy="54" r="30" fill="url(#${P}m)"/><circle cx="266" cy="44" r="27" fill="#0b1236"/>`;
    s += `<path d="M0 160 q80 -24 160 -6 t160 -4 v50 h-320z" fill="#0b1030"/>`;
    s += die(64, 146, 1, -14, 40, 1) + die(112, 154, 4, 10, 40, 1) + die(168, 142, 6, -6, 40) + die(216, 156, 6, 16, 40) + die(140, 108, 6, 22, 32) + die(262, 140, 6, -18, 34);
    return s + '</svg>';
  })(),
  rules: 'Navbatingizda 6 ta zar tashlaysiz. Har tashlashdan keyin kamida bitta zarni ajratib qo\'yishingiz shart, qolganlarini qayta tashlaysiz.\n' +
    'Barcha 6 zar ajratilgach navbat tugaydi.\n' +
    'Ochko olish uchun ajratilgan zarlar orasida 1 va 4 bo\'lishi kerak («malaka»). Shunda ochko — qolgan 4 zarning yig\'indisi (eng ko\'pi 24).\n' +
    '1 yoki 4 bo\'lmasa — 0 ochko.\n' +
    'O\'yin 5 raund: har raundda avval siz, keyin kompyuter. Jami ochkosi ko\'p bo\'lgan yutadi.\n' +
    'Boshqaruv: zarlarni bosib tanlang (yoki 1–6 tugmalari), so\'ng «Ajratib, tashlash» (Probel). Malaka uchun kerakli 1 va 4 yashil bilan belgilanadi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.mn{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:620px}
.mn .tray{width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 10px;border-radius:22px;background:radial-gradient(ellipse at 70% 0%,#2a2f7a,#121644 60%,#080a24);border:1px solid #3a3f8a;box-shadow:inset 0 4px 22px rgba(0,0,0,.5),var(--sh-2);position:relative;overflow:hidden}
.mn .tray .moon{position:absolute;left:12px;bottom:10px;color:#ffd27a;opacity:.18;pointer-events:none}
.mn .who{display:flex;gap:8px;align-items:center;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.mn .who .r{padding:2px 9px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.2);letter-spacing:0;text-transform:none}
.mn .kept{display:flex;gap:6px;align-items:center;justify-content:center;min-height:44px;padding:5px 12px;border-radius:14px;background:rgba(0,0,0,.28);flex-wrap:wrap}
.mn .kept .lbl{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-right:4px}
.mn .kept .die{--d:36px;cursor:default}
.mn .kept .die.q{box-shadow:0 0 0 3px var(--accent2),0 0 12px rgba(90,209,166,.6)}
.mn .kept .slot{width:36px;height:36px;border-radius:8px;border:2px dashed rgba(255,255,255,.2)}
.mn .dice{display:flex;gap:min(10px,2vw);justify-content:center;align-items:center;min-height:70px}
.mn .dice .die{--d:min(60px,11.6vw)}
.mn .dice .die.sel{transform:translateY(-8px);box-shadow:0 0 0 3px var(--accent),0 10px 18px rgba(0,0,0,.45)}
.mn .dice .die.need{box-shadow:0 0 0 2px rgba(90,209,166,.8),0 3px 0 #b8bccd,0 6px 14px rgba(0,0,0,.45)}
.mn .dice .ph{color:rgba(255,255,255,.5);font-weight:600;font-size:14px}
.mn .badges{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.mn .bd{display:flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.15);font-weight:800;font-size:13px;color:rgba(255,255,255,.7)}
.mn .bd.ok{border-color:var(--accent2);color:#b9f5df}
.mn .bd.pts b{font-size:18px;color:#fff}
.mn-ctl{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.mn-ctl .btn:disabled{opacity:.4;cursor:default}
.mn table{border-collapse:separate;border-spacing:0;font-size:14px;width:100%;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden;font-variant-numeric:tabular-nums}
.mn td,.mn th{padding:6px 8px;border-top:1px solid var(--line);text-align:center}
.mn th{border-top:0;background:var(--panel2);font-size:11px;color:var(--muted);letter-spacing:.06em}
.mn td:first-child{text-align:left;font-weight:700}
.mn td.cur{background:rgba(255,181,71,.12)}
.mn td.tot{font-weight:850;color:var(--accent)}
.mn td.z{color:var(--dim)}
.mn td.max{color:var(--accent2);font-weight:800}
.mn .icon{vertical-align:-.15em}
@media (max-width:640px){.mn-sb{gap:6px}.mn-sb .score{min-width:70px;padding:6px 8px}.mn-sb .score b{font-size:20px}.mn .kept .die,.mn .kept .slot{--d:30px;width:30px;height:30px}.mn td,.mn th{padding:5px 4px}.mn-ctl{width:100%;flex-wrap:nowrap}.mn-ctl .btn{flex:1;padding-inline:6px;font-size:14px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('mn-sb');
    const who = U.el('div', { class: 'who' }), keptEl = U.el('div', { class: 'kept' }), diceEl = U.el('div', { class: 'dice' }), info = U.el('div', { class: 'badges' });
    const ctl = U.el('div', { class: 'mn-ctl' }), tbl = U.el('table');
    const wrap = U.el('div', { class: 'mn' }, [U.el('div', { class: 'tray' }, [U.icon('gi:moon', { size: 46, cls: 'moon' }), who, keptEl, diceEl, info]), ctl, tbl]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Probel — tashlash / ajratish · 1–6 — zarni tanlash · yashil — malaka uchun kerakli 1 va 4'));
    const ROUNDS = 5;
    let round, cur, res, kept, dice, sel, phase, over, anim, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function reset() { gen++; round = 1; cur = 0; res = [[], []]; over = false; newTurn(); }
    function newTurn() {
      kept = []; dice = []; sel = new Set(); phase = 'start'; render();
      if (cur === 1) { ctx.status('Kompyuter o\'ynayapti…'); later(aiRoll, 800); }
      else ctx.status(`${round}-raund: zarlarni tashlang.`);
    }
    function evalKept(k) {
      const a = k.slice(); const i1 = a.indexOf(1); if (i1 < 0) return { q: false, s: 0 };
      a.splice(i1, 1); const i4 = a.indexOf(4); if (i4 < 0) return { q: false, s: 0 };
      a.splice(i4, 1); return { q: true, s: a.reduce((x, y) => x + y, 0) };
    }
    function rollDice() {
      const n = 6 - kept.length;
      dice = Array.from({ length: n }, () => U.randInt(1, 6)); sel = new Set(); anim = true; phase = 'pick';
      ctx.sound('roll'); render();
    }
    function keep(idx) {
      kept.push(...idx.map(i => dice[i]));
      dice = dice.filter((_, i) => !idx.includes(i)); sel = new Set(); ctx.sound('place');
      if (kept.length === 6) return endTurn();
      phase = 'reroll'; render();
      return false;
    }
    function endTurn() {
      const e = evalKept(kept);
      res[cur].push(e.s); phase = 'done'; render();
      ctx.sound(e.q ? 'coin' : 'error');
      ctx.status(`${cur === 0 ? 'Siz' : 'Kompyuter'}: ${e.q ? e.s + ' ochko' + (e.s === 24 ? ' — yarim tun!' : '') : '1 va 4 yo\'q — 0 ochko'}.`);
      later(() => {
        if (cur === 0) { cur = 1; newTurn(); }
        else { cur = 0; round++; if (round > ROUNDS) finish(); else newTurn(); }
      }, 1500);
      return true;
    }
    function finish() {
      over = true; render();
      const a = res[0].reduce((x, y) => x + y, 0), b = res[1].reduce((x, y) => x + y, 0);
      const old = U.best('midnight'); U.best('midnight', a, true);
      if (old != null && a > old) ctx.toast('Yangi rekord: ' + a + '!', 2000, 'lu:trophy');
      render();
      const q = res[0].filter(v => v > 0).length, mx = res[0].filter(v => v === 24).length;
      const det = ` (malaka: ${q}/${ROUNDS} raund${mx ? ', yarim tun ×' + mx : ''}, eng yaxshi: ${Math.max(...res[0])})`;
      if (a > b) ctx.win(`Siz yutdingiz! ${a} : ${b}` + det); else if (a < b) ctx.lose(`Kompyuter yutdi. ${a} : ${b}` + det); else ctx.draw(`Durang! ${a} : ${b}` + det);
    }
    function pAction() {
      if (over || cur !== 0) return;
      if (phase === 'start') { rollDice(); ctx.status('Kamida bitta zarni ajrating.'); return; }
      if (phase !== 'pick') return;
      if (!sel.size) { ctx.sound('error'); ctx.status('Kamida bitta zarni tanlang.'); return; }
      if (!keep([...sel])) { rollDice(); ctx.status(`Yana ${dice.length} zar tashlandi. Kamida bittasini ajrating.`); }
    }
    function toggle(i) { if (over || cur !== 0 || phase !== 'pick' || i >= dice.length) return; sel.has(i) ? sel.delete(i) : sel.add(i); ctx.sound('click'); render(); }
    function aiRoll() { if (over) return; rollDice(); later(aiPick, 900); }
    function aiPick() {
      if (over) return;
      const n = dice.length, pick = new Set();
      const take = v => { const i = dice.findIndex((d, k) => d === v && !pick.has(k)); if (i >= 0) pick.add(i); };
      if (!kept.includes(1)) take(1);
      if (!kept.includes(4)) take(4);
      dice.forEach((d, i) => { if (d === 6) pick.add(i); });
      if (n <= 3) dice.forEach((d, i) => { if (d === 5) pick.add(i); });
      if (!pick.size) { let bi = 0; dice.forEach((d, i) => { if (d > dice[bi]) bi = i; }); pick.add(bi); }
      pick.forEach(i => sel.add(i)); render();
      ctx.status(`Kompyuter ${pick.size} ta zarni ajratyapti…`);
      later(() => { if (!keep([...pick])) later(aiRoll, 600); }, 800);
    }
    function render() {
      const tA = res[0].reduce((x, y) => x + y, 0), tB = res[1].reduce((x, y) => x + y, 0), b = U.best('midnight');
      sb.set([
        { label: 'Siz', value: tA, cls: 'p1', active: !over && cur === 0 },
        { label: 'Raund', value: Math.min(round, ROUNDS) + '/' + ROUNDS },
        { label: 'Kompyuter', value: tB, cls: 'p2', active: !over && cur === 1 },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
      who.innerHTML = '';
      who.append(U.icon(cur === 0 ? 'lu:user' : 'lu:bot', { size: 16 }), over ? ' O\'yin tugadi' : cur === 0 ? ' Sizning navbatingiz' : ' Kompyuter navbati');
      if (!over) who.append(U.el('span', { class: 'r' }, `${Math.min(round, ROUNDS)}-raund`));
      keptEl.innerHTML = ''; keptEl.append(U.el('span', { class: 'lbl' }, 'Ajratilgan'));
      let mark1 = false, mark4 = false;
      kept.forEach(k => {
        let cls = '';
        if (k === 1 && !mark1) { mark1 = true; cls = 'q'; } else if (k === 4 && !mark4) { mark4 = true; cls = 'q'; }
        keptEl.append(U.dieEl(k, { class: cls }));
      });
      for (let i = kept.length; i < 6; i++) keptEl.append(U.el('div', { class: 'slot' }));
      diceEl.innerHTML = '';
      const need1 = !kept.includes(1), need4 = !kept.includes(4);
      if (!dice.length) diceEl.append(U.el('span', { class: 'ph' }, phase === 'done' ? '' : 'Zarlarni tashlang'));
      dice.forEach((d, i) => {
        const e = U.dieEl(d, { class: (sel.has(i) ? 'sel' : '') + (anim ? ' roll' : '') + ((d === 1 && need1) || (d === 4 && need4) ? ' need' : ''), onclick: () => toggle(i) });
        if (anim) e.style.animationDelay = i * 35 + 'ms';
        diceEl.append(e);
      });
      anim = false;
      const e = evalKept(kept);
      info.innerHTML = '';
      const ck = ok => U.icon(ok ? 'lu:check' : 'lu:x', { size: 14 });
      info.append(U.el('div', { class: 'bd' + (!need1 ? ' ok' : '') }, [ck(!need1), ' 1']), U.el('div', { class: 'bd' + (!need4 ? ' ok' : '') }, [ck(!need4), ' 4']),
        U.el('div', { class: 'bd pts' }, e.q ? ['Ochko: ', U.el('b', {}, String(e.s)), ' / 24'] : ['Hali malaka yo\'q']));
      ctl.innerHTML = '';
      if (over) { ctl.append(U.el('button', { class: 'btn primary lg', onclick: reset }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash'])); }
      else if (cur === 0 && (phase === 'start' || phase === 'pick')) {
        const last = phase === 'pick' && sel.size === dice.length;
        const b = U.el('button', { class: 'btn primary lg', onclick: pAction }, phase === 'start' ? [U.icon('gi:rolling-dices'), ' Tashlash'] : last ? [U.icon('lu:check'), ' Ajratib, tugatish'] : [U.icon('gi:rolling-dices'), ` Ajratib, ${dice.length - sel.size} tasini`]);
        if (phase === 'pick' && !sel.size) b.disabled = true;
        ctl.append(b);
        if (phase === 'pick' && dice.length > 1) ctl.append(U.el('button', { class: 'btn lg', onclick: () => { dice.forEach((_, i) => sel.add(i)); ctx.sound('click'); render(); } }, [U.icon('lu:check-check'), ' Hammasi']));
      } else ctl.append(U.el('span', { class: 'muted' }, cur === 1 ? 'Kompyuter o\'ynayapti…' : ''));
      tbl.innerHTML = '';
      const hd = U.el('tr', {}, [U.el('th', { text: 'Raund' })]);
      for (let i = 1; i <= ROUNDS; i++) hd.append(U.el('th', { text: String(i) }));
      hd.append(U.el('th', { text: 'Jami' })); tbl.append(hd);
      ['Siz', 'Kompyuter'].forEach((n, p) => {
        const tr = U.el('tr', {}, [U.el('td', {}, [U.icon(p ? 'lu:bot' : 'lu:user', { size: 15 }), ' ' + n])]);
        for (let i = 0; i < ROUNDS; i++) { const v = res[p][i]; tr.append(U.el('td', { class: (i === round - 1 && !over ? 'cur' : '') + (v === 0 ? ' z' : v === 24 ? ' max' : ''), text: v != null ? String(v) : '·' })); }
        tr.append(U.el('td', { class: 'tot', text: String(res[p].reduce((x, y) => x + y, 0)) }));
        tbl.append(tr);
      });
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); pAction(); }
      else if (e.key >= '1' && e.key <= '6') toggle(+e.key - 1);
    });
    reset();
  },
});
