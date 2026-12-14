// Zar beshligi — five dice, 13 categories score card (solo)
GAMES.register({
  n: 53, id: 'yacht', name: 'Zar beshligi', cat: 'karta', icon: 'gi:rolling-dices', players: '1 kishi',
  desc: '5 ta zarni uch martagacha tashlab, 13 ta katakni iloji boricha ko\'p ochko bilan to\'ldiring.',
  cover: (() => {
    const P = 'yacht-';
    const PIPS = [[], [4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
    const die = (x, y, sz, rot, n, blur) => {
      let g = `<g transform="translate(${x} ${y}) rotate(${rot})"${blur ? ` opacity="${blur}"` : ''}><rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="${sz * .2}" fill="url(#${P}d)" filter="url(#${P}s)"/>`;
      for (const k of PIPS[n]) g += `<circle cx="${((k % 3) - 1) * sz * .28}" cy="${(Math.floor(k / 3) - 1) * sz * .28}" r="${sz * .09}" fill="${n === 1 ? '#c81e2e' : '#1a1d29'}"/>`;
      return g + '</g>';
    };
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}bg" cx=".5" cy=".6" r=".8"><stop offset="0" stop-color="#7a3a12"/><stop offset=".7" stop-color="#3e1c08"/><stop offset="1" stop-color="#1e0d04"/></radialGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dce8"/></linearGradient><filter id="${P}s" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="2" dy="5" stdDeviation="3" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<rect x="14" y="14" width="292" height="172" rx="20" fill="#1f6b4d" stroke="#a0622a" stroke-width="8"/><rect x="14" y="14" width="292" height="172" rx="20" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`;
    s += `<g stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round" fill="none"><path d="M40 60 q30 -20 60 -6"/><path d="M36 150 q40 20 80 4"/><path d="M250 40 q20 10 30 30"/></g>`;
    s += die(70, 66, 36, -20, 5, .35) + die(80, 70, 40, -10, 6);
    s += die(140, 120, 46, 14, 6) + die(196, 74, 42, -28, 6) + die(250, 126, 44, 22, 6) + die(110, 156, 34, -6, 6, .9);
    s += `<g fill="#ffd27a"><circle cx="230" cy="40" r="3"/><circle cx="242" cy="52" r="2"/><circle cx="280" cy="90" r="2.5"/></g>`;
    return s + `</svg>`;
  })(),
  rules: 'O\'yin 13 raunddan iborat. Har raundda 5 ta zarni 3 martagacha tashlash mumkin.\n' +
    'Tashlashlar orasida qoldirmoqchi zarlarni bosing (sariq ramka, «USHLAB») — ular qayta tashlanmaydi.\n' +
    'So\'ng hisob jadvalidagi bo\'sh kataklardan birini tanlang (har katak bir marta, 0 ham yozish mumkin). Jadvalda har katak uchun mumkin bo\'lgan ochko ko\'rsatiladi, eng foydalisi ★ bilan belgilanadi.\n' +
    'Kataklar: Birlar…Oltilar — shu sondagi zarlar yig\'indisi. Yuqori qism 63 va undan ko\'p bo\'lsa +35 bonus.\n' +
    'Uchlik / Kare — kamida 3 / 4 ta bir xil zar bo\'lsa, barcha zarlar yig\'indisi. Full-xaus (3+2) — 25. Kichik strit (4 ketma-ket) — 30. Katta strit (5 ketma-ket) — 40. Besh xil (5 ta bir xil) — 50. Imkoniyat — istalgan, yig\'indi.\n' +
    'Soddalashtirilgan: qo\'shimcha «besh xil» bonuslari yo\'q.\n' +
    'Boshqaruv: zarlarni bosing (yoki 1–5 tugmalari), «Tashlash» (yoki Probel), keyin jadvaldagi katakni bosing.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.yt{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:640px}
.yt .tray{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:16px 10px 14px;border-radius:22px;background:radial-gradient(ellipse at 50% 30%,#1f6b4d,#134a35 70%,#0e3a2a);border:6px solid #8a5426;box-shadow:inset 0 4px 22px rgba(0,0,0,.5),0 0 0 1px #4a2a10,var(--sh-2)}
.yt .dice{display:flex;gap:min(14px,2.2vw);justify-content:center}
.yt .dslot{display:flex;flex-direction:column;align-items:center;gap:6px}
.yt .die{--d:min(64px,13.5vw)}
.yt .die.blank{cursor:default}
.yt .hl{font-size:10px;font-weight:900;letter-spacing:.08em;height:16px;line-height:16px;padding:0 7px;border-radius:999px;color:transparent}
.yt .hl.on{background:var(--accent);color:#2a1400}
.yt .pips{display:flex;gap:6px;align-items:center;font-size:12px;color:rgba(255,255,255,.7);font-weight:700}
.yt .pips i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.2)}
.yt .pips i.on{background:var(--accent);box-shadow:0 0 8px rgba(255,181,71,.7)}
.yt .sheet{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}
.yt table{border-collapse:separate;border-spacing:0;width:100%;font-size:14px;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.yt th{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);text-align:left;padding:7px 10px;background:var(--panel2)}
.yt td{padding:5px 10px;border-top:1px solid var(--line)}
.yt td.ic{width:24px;padding-right:0}
.yt td.ic .die{--d:20px;cursor:default;box-shadow:0 1px 0 #b8bccd}
.yt td.ic .die i{width:80%;height:80%}
.yt td.v{text-align:right;width:56px;font-weight:800;font-variant-numeric:tabular-nums}
.yt tr.open{cursor:pointer}
.yt tr.open td.v{color:var(--accent2);font-weight:600;font-style:italic}
.yt tr.open td.v.z{color:var(--dim)}
.yt tr.open:hover td{background:rgba(255,181,71,.1)}
.yt tr.open.best td.v::before{content:"★ ";color:var(--accent);font-style:normal}
.yt tr.done td{color:var(--text)}
.yt tr.done td.v{color:#fff}
.yt tr.just td{animation:ytj 1s ease}
@keyframes ytj{0%{background:rgba(90,209,166,.45)}}
.yt tr.sum td{background:var(--panel2);color:var(--accent);font-weight:800}
.yt .bonus{height:6px;border-radius:999px;background:var(--bg2);overflow:hidden;margin-top:4px}
.yt .bonus i{display:block;height:100%;background:linear-gradient(90deg,var(--accent2),var(--accent))}
@media (max-width:640px){.yt-sb{gap:6px}.yt-sb .score{min-width:70px;padding:6px 8px}.yt-sb .score b{font-size:20px}.yt .sheet{grid-template-columns:1fr}.yt table{font-size:14px}}
` }));
    const sb = U.scoreboard(); sb.classList.add('yt-sb');
    const wrap = U.el('div', { class: 'yt' });
    const diceEl = U.el('div', { class: 'dice' }), pips = U.el('div', { class: 'pips' }), rollBtn = U.el('button', { class: 'btn primary lg', onclick: roll });
    const tray = U.el('div', { class: 'tray' }, [diceEl, pips]);
    const up = U.el('table'), lo = U.el('table');
    wrap.append(tray, rollBtn, U.el('div', { class: 'sheet' }, [up, lo]));
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Probel — tashlash · 1–5 — zarni ushlash · jadvaldagi qatorni bosib ochko yozing'));
    const sum = d => d.reduce((a, b) => a + b, 0);
    const counts = d => { const c = [0, 0, 0, 0, 0, 0, 0]; d.forEach(x => c[x]++); return c; };
    const hasRun = (d, n) => { const s = new Set(d); for (let a = 1; a + n - 1 <= 6; a++) { let ok = true; for (let k = 0; k < n; k++) if (!s.has(a + k)) ok = false; if (ok) return true; } return false; };
    const CATS = [
      ['Birlar', d => d.filter(x => x === 1).length * 1],
      ['Ikkilar', d => d.filter(x => x === 2).length * 2],
      ['Uchlar', d => d.filter(x => x === 3).length * 3],
      ['To\'rtlar', d => d.filter(x => x === 4).length * 4],
      ['Beshlar', d => d.filter(x => x === 5).length * 5],
      ['Oltilar', d => d.filter(x => x === 6).length * 6],
      ['Uchlik', d => Math.max(...counts(d)) >= 3 ? sum(d) : 0],
      ['Kare', d => Math.max(...counts(d)) >= 4 ? sum(d) : 0],
      ['Full-xaus', d => { const c = counts(d).filter(Boolean).sort(); return c.join() === '2,3' ? 25 : 0; }],
      ['Kichik strit', d => hasRun(d, 4) ? 30 : 0],
      ['Katta strit', d => hasRun(d, 5) ? 40 : 0],
      ['Besh xil', d => Math.max(...counts(d)) === 5 ? 50 : 0],
      ['Imkoniyat', d => sum(d)],
    ];
    const LO_IC = ['3×', '4×', U.icon('lu:house', { size: 15 }), U.icon('lu:trending-up', { size: 15 }), U.icon('lu:chevrons-up', { size: 15 }), '5×', 'Σ'];
    let dice, held, rolls, scores, round, over, rolledAnim, just = -1, busy = false;
    function reset() {
      dice = [0, 0, 0, 0, 0]; held = [false, false, false, false, false]; rolls = 0;
      scores = Array(13).fill(null); round = 1; over = false; rolledAnim = false; just = -1; busy = false;
      render(); ctx.status('1-raund: zarlarni tashlang.');
    }
    function roll() {
      if (over || rolls >= 3 || busy) return;
      for (let i = 0; i < 5; i++) if (!held[i] || rolls === 0) dice[i] = U.randInt(1, 6);
      if (rolls === 0) held = [false, false, false, false, false];
      rolls++; rolledAnim = true; ctx.sound('roll'); render();
      if (Math.max(...counts(dice)) === 5) { ctx.toast('Besh xil!'); ctx.sound('coin'); }
      ctx.status(rolls < 3 ? `${round}-raund: yana ${3 - rolls} marta tashlash mumkin. Zarlarni ushlang yoki katak tanlang.` : `${round}-raund: jadvaldan katak tanlang.`);
    }
    function upper() { return scores.slice(0, 6).reduce((a, b) => a + (b || 0), 0); }
    function total() { const u = upper(); return u + (u >= 63 ? 35 : 0) + scores.slice(6).reduce((a, b) => a + (b || 0), 0); }
    function pick(i) {
      if (over || rolls === 0 || scores[i] != null) return;
      const hadBonus = upper() >= 63;
      scores[i] = CATS[i][1](dice); just = i;
      ctx.sound(scores[i] > 0 ? 'place' : 'error');
      if (!hadBonus && upper() >= 63) { ctx.toast('Bonus +35!'); ctx.sound('coin'); }
      round++; rolls = 0; held = [false, false, false, false, false]; dice = [0, 0, 0, 0, 0];
      if (scores.every(s => s != null)) {
        over = true; const t = total(); const old = U.best('yacht'); const b = U.best('yacht', t, true);
        render();
        const u = upper(), zeros = scores.filter(s => s === 0).length;
        const det = `yuqori ${u}${u >= 63 ? ' (+35 bonus)' : ''}, nol kataklar: ${zeros}`;
        if (old != null && t > old) { ctx.toast('Yangi rekord!', 2000, 'lu:trophy'); ctx.win(`O'yin tugadi! Jami: ${t} ochko — yangi rekord! (${det})`); }
        else ctx.done(`O'yin tugadi. Jami: ${t} ochko (${det}). Rekord: ${b}`);
        return;
      }
      render(); ctx.status(`${round}-raund: zarlarni tashlang.`);
    }
    function toggle(i) { if (rolls > 0 && rolls < 3 && !over) { held[i] = !held[i]; ctx.sound('click'); render(); } }
    function render() {
      diceEl.innerHTML = '';
      dice.forEach((d, i) => {
        const e = U.dieEl(d || 0, { class: (held[i] ? 'held' : '') + (rolledAnim && !held[i] && d ? ' roll' : '') + (d ? '' : ' blank'), onclick: () => toggle(i) });
        if (rolledAnim && !held[i] && d) e.style.animationDelay = (i * 40) + 'ms';
        diceEl.append(U.el('div', { class: 'dslot' }, [e, U.el('div', { class: 'hl' + (held[i] ? ' on' : '') }, 'USHLAB')]));
      });
      rolledAnim = false;
      pips.innerHTML = ''; pips.append('Tashlash:');
      for (let k = 0; k < 3; k++) pips.append(U.el('i', { class: k < 3 - rolls ? 'on' : '' }));
      rollBtn.innerHTML = ''; rollBtn.append(...(over ? ['O\'yin tugadi'] : [U.icon('gi:rolling-dices'), rolls === 0 ? ' Tashlash' : ` Qayta tashlash (${3 - rolls})`]));
      rollBtn.disabled = over || rolls >= 3;
      const prev = CATS.map(([, f], i) => scores[i] == null && rolls > 0 ? f(dice) : null);
      const bestV = Math.max(-1, ...prev.filter(v => v != null));
      const row = (i, icon) => {
        const open = scores[i] == null, v = prev[i];
        const tr = U.el('tr', { class: (open && rolls > 0 && !over ? 'open' : '') + (!open ? ' done' : '') + (i === just ? ' just' : '') + (open && v != null && v === bestV && v > 0 ? ' best' : ''), onclick: () => pick(i) }, [
          U.el('td', { class: 'ic' }, icon), U.el('td', { text: CATS[i][0] }),
          U.el('td', { class: 'v' + (open && v === 0 ? ' z' : ''), text: open ? (v != null ? String(v) : '') : String(scores[i]) })]);
        return tr;
      };
      up.innerHTML = ''; lo.innerHTML = '';
      up.append(U.el('tr', {}, [U.el('th', { colspan: 3 }, 'Yuqori qism')]));
      for (let i = 0; i < 6; i++) up.append(row(i, U.dieEl(i + 1)));
      const u = upper();
      up.append(U.el('tr', { class: 'sum' }, [U.el('td', { colspan: 2 }, [`Bonus (${u}/63)`, U.el('div', { class: 'bonus' }, [U.el('i', { style: `width:${Math.min(100, u / 63 * 100)}%` })])]), U.el('td', { class: 'v', text: u >= 63 ? '+35' : '0' })]));
      lo.append(U.el('tr', {}, [U.el('th', { colspan: 3 }, 'Pastki qism')]));
      for (let i = 6; i < 13; i++) lo.append(row(i, LO_IC[i - 6]));
      lo.append(U.el('tr', { class: 'sum' }, [U.el('td', { colspan: 2, text: 'Jami' }), U.el('td', { class: 'v', text: String(total()) })]));
      just = -1;
      const b = U.best('yacht');
      sb.set([
        { label: 'Raund', value: Math.min(round, 13) + '/13', cls: 'p1', active: !over },
        { label: 'Jami', value: total(), cls: 'p2' },
        { label: 'Yuqori', value: u + '/63' },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); roll(); }
      else if (e.key >= '1' && e.key <= '5') toggle(+e.key - 1);
    });
    reset();
  },
});
