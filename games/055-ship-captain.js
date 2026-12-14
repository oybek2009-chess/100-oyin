// Kapitan va ekipaj — Ship, Captain and Crew (6-5-4) vs computer
GAMES.register({
  n: 55, id: 'ship-captain', name: 'Kapitan va ekipaj', cat: 'karta', icon: 'gi:cargo-ship', players: '1 kishi',
  desc: 'Avval kema (6), kapitan (5) va ekipaj (4) ni toping, keyin yukni ko\'paytiring.',
  cover: (() => {
    const P = 'ship-captain-';
    const PIPS = { 6: [0, 2, 3, 5, 6, 8], 5: [0, 2, 4, 6, 8], 4: [0, 2, 6, 8], 3: [2, 4, 6] };
    const die = (x, y, n, rot, ring) => { let g = `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-19" y="-19" width="38" height="38" rx="8" fill="url(#${P}d)" ${ring ? `stroke="${ring}" stroke-width="3" ` : ''}filter="url(#${P}s)"/>`; for (const k of PIPS[n]) g += `<circle cx="${(k % 3 - 1) * 10.5}" cy="${(Math.floor(k / 3) - 1) * 10.5}" r="3.4" fill="#1a1d29"/>`; return g + '</g>'; };
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1d3e"/><stop offset=".6" stop-color="#2b5c8f"/><stop offset="1" stop-color="#f0a860"/></linearGradient><linearGradient id="${P}sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e5f8e"/><stop offset="1" stop-color="#0a2340"/></linearGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dce8"/></linearGradient><filter id="${P}s" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#${P}sky)"/><circle cx="250" cy="98" r="22" fill="#ffd27a" opacity=".85"/>`;
    s += `<g fill="#fff" opacity=".8"><circle cx="40" cy="26" r="1.4"/><circle cx="90" cy="16" r="1"/><circle cx="150" cy="30" r="1.2"/><circle cx="300" cy="20" r="1"/></g>`;
    s += `<path d="M110 108 h84 l-12 22 h-60z" fill="#5a3418"/><path d="M110 108 h84 l-3 6 h-78z" fill="#8a5426"/><line x1="152" y1="108" x2="152" y2="40" stroke="#3a220e" stroke-width="3"/><path d="M155 44 q30 26 0 58z" fill="#f4ead2"/><path d="M149 50 q-26 22 0 50z" fill="#e2d6b8"/><path d="M152 40 l16 5 l-16 5z" fill="#ff6b6b"/>`;
    s += `<rect y="120" width="320" height="80" fill="url(#${P}sea)"/><g stroke="#8fd0ff" stroke-opacity=".35" stroke-width="2" fill="none"><path d="M0 130 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/><path d="M0 150 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/></g>`;
    s += die(70, 164, 6, -10, '#5ad1a6') + die(120, 170, 5, 8, '#5ad1a6') + die(170, 164, 4, -6, '#5ad1a6') + die(228, 172, 6, 14, '#ffb547') + die(276, 162, 3, -16, '#ffb547');
    return s + '</svg>';
  })(),
  rules: 'Har navbatda 5 ta zarni 3 martagacha tashlaysiz.\n' +
    'Tartib bilan yig\'ish kerak: avval 6 (kema), keyin 5 (kapitan), keyin 4 (ekipaj). Ular avtomatik chetga qo\'yiladi (bitta tashlashda bir nechtasi ham chiqishi mumkin, lekin faqat tartib bilan).\n' +
    'Uchalasi yig\'ilgach, qolgan 2 zar — "yuk", ularning yig\'indisi — sizning ochkoingiz (2–12).\n' +
    'Tashlash qolgan bo\'lsa, yukni qayta tashlashingiz yoki "To\'xtash" mumkin.\n' +
    '3 tashlashda 6-5-4 yig\'ilmasa — 0 ochko.\n' +
    'O\'yin 5 raund: har raundda siz, keyin kompyuter o\'ynaydi. Jami ochkosi ko\'p bo\'lgan yutadi.\n' +
    'Boshqaruv: «Tashlash» (Probel) va «To\'xtash» (Enter) tugmalari.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.scc{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:600px}
.scc .sea{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:16px 10px 14px;border-radius:22px;background:radial-gradient(ellipse at 50% 0%,#2d7fb8,#164a7a 60%,#0d2f52);border:1px solid #3a86c0;box-shadow:inset 0 4px 24px rgba(0,0,0,.45),var(--sh-2)}
.scc .who{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.scc .who .role{padding:2px 9px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.2);letter-spacing:0;text-transform:none}
.scc .slots{display:flex;gap:min(14px,3vw);justify-content:center}
.scc .sl{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;font-weight:700;color:rgba(255,255,255,.75)}
.scc .bay{width:62px;height:62px;border-radius:14px;border:2px dashed rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:28px;background:rgba(0,0,0,.15);filter:grayscale(.4);opacity:.75}
.scc .sl .die{--d:62px;cursor:default;box-shadow:0 0 0 3px var(--accent2),0 3px 0 #b8bccd,0 6px 14px rgba(0,0,0,.45)}
.scc .sl .die.pop{animation:pop .35s var(--ease) both}
.scc .arrow{align-self:center;color:rgba(255,255,255,.4);font-size:18px;margin-top:-18px}
.scc .rolled{display:flex;gap:10px;justify-content:center;align-items:center;min-height:62px}
.scc .rolled .die{--d:54px;cursor:default}
.scc .rolled.cargo .die{box-shadow:0 0 0 3px var(--accent),0 3px 0 #b8bccd,0 6px 14px rgba(0,0,0,.45)}
.scc .rolled .ph{color:rgba(255,255,255,.45);font-size:13px;font-weight:600}
.scc .cg{display:flex;flex-direction:column;align-items:center;padding:4px 12px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid rgba(255,181,71,.5);color:#ffe2a8;font-weight:800;font-size:12px}
.scc .cg b{font-size:24px;color:#fff;line-height:1}
.scc .pips{display:flex;gap:6px;align-items:center;font-size:12px;color:rgba(255,255,255,.75);font-weight:700}
.scc .pips i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.2)}
.scc .pips i.on{background:var(--accent);box-shadow:0 0 8px rgba(255,181,71,.7)}
.scc-ctl{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.scc-ctl .btn:disabled{opacity:.4;cursor:default}
.scc table{border-collapse:separate;border-spacing:0;font-size:14px;width:100%;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden;font-variant-numeric:tabular-nums}
.scc td,.scc th{padding:6px 8px;border-top:1px solid var(--line);text-align:center}
.scc th{border-top:0;background:var(--panel2);font-size:11px;color:var(--muted);letter-spacing:.06em}
.scc td:first-child{text-align:left;font-weight:700}
.scc td.cur{background:rgba(255,181,71,.12)}
.scc td.tot{font-weight:850;color:var(--accent)}
.scc td.z{color:var(--dim)}
@media (max-width:640px){.scc-sb{gap:6px}.scc-sb .score{min-width:70px;padding:6px 8px}.scc-sb .score b{font-size:20px}.scc .bay,.scc .sl .die{--d:54px;width:54px;height:54px}.scc .rolled .die{--d:50px}.scc td,.scc th{padding:5px 4px}.scc-ctl{width:100%;flex-wrap:nowrap}.scc-ctl .btn{flex:1;padding-inline:8px;font-size:15px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('scc-sb');
    const who = U.el('div', { class: 'who' }), slots = U.el('div', { class: 'slots' }), rollEl = U.el('div', { class: 'rolled' }), pips = U.el('div', { class: 'pips' });
    const ctl = U.el('div', { class: 'scc-ctl' }), tbl = U.el('table');
    const wrap = U.el('div', { class: 'scc' }, [U.el('div', { class: 'sea' }, [who, slots, rollEl, pips]), ctl, tbl]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Probel — tashlash · Enter — to\'xtash · tartib: kema 6 → kapitan 5 → ekipaj 4 → yuk'));
    let prevGot = { s: false, c: false, w: false };
    const ROUNDS = 5;
    let round, player, t, res, over, busy, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function reset() {
      gen++; round = 1; player = 0; res = [[], []]; over = false; busy = false; newTurn();
      ctx.status('1-raund: zarlarni tashlang.');
    }
    function newTurn() { prevGot = { s: false, c: false, w: false }; t = { s: false, c: false, w: false, left: 3, dice: [], cargo: null, anim: false }; render(); }
    const qual = () => t.s && t.c && t.w;
    function doRoll() {
      const n = qual() ? 2 : 5 - (t.s + t.c + t.w);
      t.dice = Array.from({ length: n }, () => U.randInt(1, 6));
      t.left--; t.anim = true; ctx.sound('roll');
      const take = v => { const i = t.dice.indexOf(v); if (i >= 0) { t.dice.splice(i, 1); return true; } return false; };
      if (!t.s) t.s = take(6);
      if (t.s && !t.c) t.c = take(5);
      if (t.c && !t.w) t.w = take(4);
      if (qual()) t.cargo = t.dice.slice(0, 2);
    }
    const cargoSum = () => qual() ? t.cargo.reduce((a, b) => a + b, 0) : 0;
    function roll() {
      if (over || busy || player !== 0 || t.left <= 0) return;
      doRoll();
      if (!t.left || (qual() && cargoSum() === 12)) return endTurn();
      render();
      ctx.status(qual() ? `Yuk: ${cargoSum()}. Yana tashlaysizmi (${t.left} qoldi) yoki to'xtaysizmi?` : `${t.left} ta tashlash qoldi.`);
    }
    function stop() { if (over || busy || player !== 0 || !qual()) return; endTurn(); }
    function endTurn() {
      const sc = cargoSum();
      res[player].push(sc);
      busy = true; render();
      ctx.status(`${player === 0 ? 'Siz' : 'Kompyuter'}: ${qual() ? 'yuk ' + sc + ' ochko' : '6-5-4 yig\'ilmadi — 0 ochko'}.`); ctx.sound(qual() ? 'coin' : 'error');
      later(() => {
        if (player === 0) { player = 1; newTurn(); busy = true; later(aiStep, 700); ctx.status('Kompyuter o\'ynayapti...'); }
        else {
          player = 0; round++;
          if (round > ROUNDS) return finish();
          busy = false; newTurn(); ctx.status(`${round}-raund: zarlarni tashlang.`);
        }
      }, 1300);
    }
    function aiStep() {
      if (over) return;
      doRoll(); render();
      // last round: the computer knows exactly what it needs to beat you
      const sumOf = p => res[p].reduce((x, y) => x + y, 0), need = sumOf(0) - sumOf(1) + 1;
      const enough = round === ROUNDS && need <= 12 ? cargoSum() >= need : cargoSum() >= 8;
      if (!t.left || (qual() && enough)) { later(endTurn, 700); return; }
      ctx.status(qual() ? `Kompyuter: yuk ${cargoSum()}, qayta tashlaydi...` : 'Kompyuter tashlayapti...');
      later(aiStep, 900);
    }
    function finish() {
      over = true; busy = true; render();
      const a = res[0].reduce((x, y) => x + y, 0), b = res[1].reduce((x, y) => x + y, 0);
      const q = res.map(r => r.filter(v => v > 0).length), det = ` (yuk ortilgan raundlar: ${q[0]}/${ROUNDS} va ${q[1]}/${ROUNDS}, eng katta yuk: ${Math.max(...res[0])} va ${Math.max(...res[1])})`;
      if (a > b) { const w = (U.best('ship-captain') || 0) + 1; U.best('ship-captain', w); render(); ctx.toast('G\'alabalar: ' + w + ''); ctx.win(`Siz yutdingiz! ${a} : ${b}` + det); }
      else if (a < b) ctx.lose(`Kompyuter yutdi. ${a} : ${b}` + det);
      else ctx.draw(`Durang! ${a} : ${b}` + det);
    }
    function render() {
      const tA = res[0].reduce((x, y) => x + y, 0), tB = res[1].reduce((x, y) => x + y, 0), w = U.best('ship-captain');
      sb.set([
        { label: 'Siz', value: tA, cls: 'p1', active: !over && player === 0 },
        { label: 'Raund', value: Math.min(round, ROUNDS) + '/' + ROUNDS },
        { label: 'Kompyuter', value: tB, cls: 'p2', active: !over && player === 1 },
        { label: 'G\'alaba', value: w || 0, cls: 'best' },
      ]);
      who.innerHTML = '';
      who.append(over ? 'O\'yin tugadi' : U.icon(player === 0 ? 'lu:user' : 'lu:bot', { size: 15 }), over ? '' : (player === 0 ? ' Sizning navbatingiz' : ' Kompyuter navbati'), over ? '' : U.el('span', { class: 'role' }, `${Math.min(round, ROUNDS)}-raund`));
      slots.innerHTML = '';
      const slot = (ok, n, em, lbl, k) => {
        const node = ok ? U.dieEl(n, { class: !prevGot[k] ? 'pop' : '' }) : U.el('div', { class: 'bay' }, U.icon(em, { size: 30 }));
        return U.el('div', { class: 'sl' }, [node, U.el('span', {}, lbl)]);
      };
      slots.append(slot(t.s, 6, 'gi:cargo-ship', 'Kema', 's'), slot(t.c, 5, 'gi:captain-hat-profile', 'Kapitan', 'c'), slot(t.w, 4, 'lu:users', 'Ekipaj', 'w'));
      if (t.s && !prevGot.s || t.c && !prevGot.c || t.w && !prevGot.w) ctx.sound('pop');
      prevGot = { s: t.s, c: t.c, w: t.w };
      rollEl.innerHTML = ''; rollEl.className = 'rolled' + (qual() ? ' cargo' : '');
      if (t.dice.length) {
        t.dice.forEach((d, i) => { const e = U.dieEl(d, { class: t.anim ? 'roll' : '' }); if (t.anim) e.style.animationDelay = i * 40 + 'ms'; rollEl.append(e); });
        if (qual()) rollEl.append(U.el('div', { class: 'cg' }, [U.icon('gi:cardboard-box', { size: 14 }), ' Yuk', U.el('b', {}, String(cargoSum()))]));
      } else rollEl.append(U.el('span', { class: 'ph' }, t.left === 3 ? 'Zarlarni tashlang' : ''));
      t.anim = false;
      pips.innerHTML = ''; pips.append('Tashlash:'); for (let k = 0; k < 3; k++) pips.append(U.el('i', { class: k < t.left ? 'on' : '' }));
      ctl.innerHTML = '';
      const mine = !over && !busy && player === 0;
      const r = U.el('button', { class: 'btn primary lg', onclick: roll }, [U.icon('gi:rolling-dices'), qual() ? ' Yukni qayta' : ' Tashlash']);
      const s = U.el('button', { class: 'btn success lg', onclick: stop }, [U.icon('lu:hand'), ` To'xtash${qual() ? ' · ' + cargoSum() : ''}`]);
      if (!mine || t.left <= 0) r.disabled = true;
      if (!mine || !qual()) s.disabled = true;
      if (over) ctl.append(U.el('button', { class: 'btn primary lg', onclick: reset }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash']));
      else ctl.append(r, s);
      tbl.innerHTML = '';
      const hd = U.el('tr', {}, [U.el('th', { text: 'Raund' })]);
      for (let i = 1; i <= ROUNDS; i++) hd.append(U.el('th', { text: String(i) }));
      hd.append(U.el('th', { text: 'Jami' })); tbl.append(hd);
      ['Siz', 'Komp.'].forEach((n, p) => {
        const tr = U.el('tr', {}, [U.el('td', {}, [U.icon(p ? 'lu:bot' : 'lu:user', { size: 15 }), ' ' + n])]);
        for (let i = 0; i < ROUNDS; i++) { const v = res[p][i]; tr.append(U.el('td', { class: (i === round - 1 && !over ? 'cur' : '') + (v === 0 ? ' z' : ''), text: v != null ? String(v) : '·' })); }
        tr.append(U.el('td', { class: 'tot', text: String(res[p].reduce((x, y) => x + y, 0)) }));
        tbl.append(tr);
      });
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); roll(); }
      if (e.key === 'Enter') { e.preventDefault(); stop(); }
    });
    reset();
  },
});
