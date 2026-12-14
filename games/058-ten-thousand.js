// O'n ming — Farkle-style dice game to 10000 vs computer
GAMES.register({
  n: 58, id: 'ten-thousand', name: 'O\'n ming', cat: 'karta', icon: 'gi:perspective-dice-six-faces-random', players: '1 kishi',
  desc: '6 ta zar bilan ochko yig\'ing, tavakkal qiling va birinchi bo\'lib 10 000 ga yeting.',
  cover: (() => {
    const P = 'ten-thousand-';
    const PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    const die = (x, y, n, r, sz, gold) => { let g = `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="${sz * .2}" fill="url(#${P}d)" ${gold ? `stroke="#ffd27a" stroke-width="3" ` : ''}filter="url(#${P}s)"/>`; for (const k of PIPS[n]) g += `<circle cx="${(k % 3 - 1) * sz * .28}" cy="${(Math.floor(k / 3) - 1) * sz * .28}" r="${sz * .09}" fill="${n === 1 ? '#c81e2e' : '#1a1d29'}"/>`; return g + '</g>'; };
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}bg" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#3a2a7a"/><stop offset=".6" stop-color="#1a1240"/><stop offset="1" stop-color="#0a0818"/></radialGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dce8"/></linearGradient><linearGradient id="${P}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe49a"/><stop offset="1" stop-color="#d0901c"/></linearGradient><filter id="${P}s" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g fill="none" stroke="#ffd27a" stroke-opacity=".25"><circle cx="160" cy="100" r="80"/><circle cx="160" cy="100" r="60" stroke-dasharray="4 6"/></g>`;
    for (let i = 0; i < 5; i++) s += `<ellipse cx="${48}" cy="${170 - i * 7}" rx="26" ry="8" fill="url(#${P}c)" stroke="#a06a10"/>` + `<ellipse cx="${272}" cy="${172 - i * 7}" rx="26" ry="8" fill="url(#${P}c)" stroke="#a06a10"/>`;
    s += die(110, 80, 1, -16, 40, 1) + die(160, 64, 1, 8, 44, 1) + die(210, 82, 1, 20, 40, 1) + die(128, 136, 5, -6, 36) + die(192, 138, 5, 12, 36) + die(160, 166, 3, 0, 28);
    s += `<g fill="#fff"><path d="M70 40 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" opacity=".8"/><path d="M256 30 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" opacity=".7"/></g>`;
    return s + '</svg>';
  })(),
  rules: 'Navbatingizda 6 ta zarni tashlaysiz va ochko beradigan zarlarning kamida bittasini ajratasiz.\n' +
    'Ochkolar: har bir 1 — 100, har bir 5 — 50. Uchta bir xil: 1 lar — 1000, boshqalari — son × 100 (masalan, uchta 4 — 400).\n' +
    'To\'rtta bir xil — uchlik ochkosining 2 barobari, beshta — 4 barobari, oltita — 8 barobari.\n' +
    '1-2-3-4-5-6 (strit) — 1500. Uchta juft (6 zar bilan) — 750.\n' +
    'Ajratgandan keyin qolgan zarlarni qayta tashlashingiz yoki ochkolarni saqlashingiz mumkin. Hamma 6 zar ochko bersa — 6 tasini yana tashlaysiz.\n' +
    'Tashlashda bironta ham ochkoli zar chiqmasa — «Kuydi!»: shu navbat ochkolari yo\'qoladi.\n' +
    'Birinchi bo\'lib 10 000 ochkoga yetgan yutadi (soddalashtirilgan: oxirgi qo\'shimcha navbat yo\'q).\n' +
    'Boshqaruv: zarlarni bosib tanlang (ochkolilari yashil ramkada), keyin «Ajratib, tashlash» (Probel) yoki «Saqlash» (Enter).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.tt{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:620px}
.tt .lanes{display:flex;flex-direction:column;gap:8px;width:100%}
.tt .lane{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:var(--panel);border:1px solid var(--line);transition:all .2s}
.tt .lane.on{border-color:var(--pc);box-shadow:0 0 0 3px color-mix(in srgb,var(--pc) 25%,transparent)}
.tt .lane .nm{min-width:92px;font-weight:700;font-size:13px}
.tt .lane .nm small{display:block;font-size:20px;font-weight:850;color:var(--pc);font-variant-numeric:tabular-nums}
.tt .track{position:relative;flex:1;height:14px;border-radius:999px;background:var(--bg2);border:1px solid var(--line);overflow:hidden}
.tt .track i{position:absolute;top:0;bottom:0;left:0;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--pc) 40%,transparent),var(--pc));transition:width .4s var(--ease)}
.tt .track u{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--pc) 50%,transparent) 0 5px,transparent 5px 10px);transition:all .3s}
.tt .tray{width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 10px;border-radius:22px;background:radial-gradient(ellipse at 50% 30%,#3a2a7a,#221650 65%,#150c34);border:1px solid #5a48a8;box-shadow:inset 0 4px 22px rgba(0,0,0,.5),var(--sh-2)}
.tt .who{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.75)}
.tt .kept{display:flex;gap:5px;align-items:center;flex-wrap:wrap;justify-content:center;min-height:30px;padding:4px 10px;border-radius:12px;background:rgba(0,0,0,.25)}
.tt .kept .lbl{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-right:4px}
.tt .kept .die{--d:26px;cursor:default;opacity:.9}
.tt .dice{display:flex;gap:min(10px,2vw);justify-content:center;min-height:70px;align-items:center}
.tt .dice .die{--d:min(60px,11.6vw)}
.tt .dice .die.sel{transform:translateY(-8px);box-shadow:0 0 0 3px var(--accent),0 10px 18px rgba(0,0,0,.45)}
.tt .dice .die.sc{box-shadow:0 0 0 2px rgba(90,209,166,.75),0 3px 0 #b8bccd,0 6px 14px rgba(0,0,0,.45)}
.tt .dice .die.sel.sc{box-shadow:0 0 0 3px var(--accent),0 10px 18px rgba(0,0,0,.45)}
.tt .dice .die.blank{opacity:.35;cursor:default}
.tt .dice.bust .die{filter:grayscale(.6) brightness(.8);animation:shake .4s}
.tt .pts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.tt .pt{display:flex;flex-direction:column;align-items:center;padding:4px 14px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.15);font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.65)}
.tt .pt b{font-size:24px;color:#fff;letter-spacing:0;font-variant-numeric:tabular-nums;line-height:1.15}
.tt .pt.sel b{color:var(--accent)}
.tt .pt.bad b{color:#ff8a8a}
.tt-ctl{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.tt-ctl .btn:disabled{opacity:.4;cursor:default}
.tt .guide{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;font-size:12px;color:var(--muted)}
.tt .guide div{display:flex;justify-content:space-between;gap:6px;padding:5px 9px;border-radius:9px;background:var(--panel);border:1px solid var(--line)}
.tt .guide b{color:var(--accent2)}
@media (max-width:640px){.tt-sb{gap:6px}.tt-sb .score{min-width:70px;padding:6px 8px}.tt-sb .score b{font-size:20px}.tt .lane .nm{min-width:76px}.tt-ctl{width:100%;flex-wrap:nowrap}.tt-ctl .btn{flex:1;padding-inline:6px;font-size:14px}.tt .guide{grid-template-columns:1fr 1fr}}
` }));
    const sb = U.scoreboard(); sb.classList.add('tt-sb');
    const lanes = U.el('div', { class: 'lanes' }), who = U.el('div', { class: 'who' }), keptEl = U.el('div', { class: 'kept' });
    const diceEl = U.el('div', { class: 'dice' }), infoEl = U.el('div', { class: 'pts' }), ctl = U.el('div', { class: 'tt-ctl' });
    const guide = U.el('div', { class: 'guide' });
    [['1', '100'], ['5', '50'], ['3 × 1', '1000'], ['3 × N', 'N×100'], ['4 / 5 / 6 bir xil', '×2 / ×4 / ×8'], ['1-2-3-4-5-6', '1500'], ['3 juft', '750']].forEach(([a, b]) => guide.append(U.el('div', {}, [U.el('span', {}, a), U.el('b', {}, b)])));
    const wrap = U.el('div', { class: 'tt' }, [lanes, U.el('div', { class: 'tray' }, [who, keptEl, diceEl, infoEl]), ctl, guide]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Zarlarni bosib tanlang · Probel — tashlash · Enter — saqlash · yashil ramka — ochkoli zar'));
    const GOAL = 10000;
    function scoreSet(d) {
      if (!d.length) return 0;
      const c = [0, 0, 0, 0, 0, 0, 0]; d.forEach(x => c[x]++);
      if (d.length === 6 && c.slice(1).every(x => x === 1)) return 1500;
      if (d.length === 6 && c.slice(1).filter(x => x === 2).length === 3) return 750;
      let s = 0;
      for (let f = 1; f <= 6; f++) {
        const n = c[f];
        if (n >= 3) s += (f === 1 ? 1000 : f * 100) * Math.pow(2, n - 3);
        else if (f === 1) s += 100 * n;
        else if (f === 5) s += 50 * n;
        else if (n > 0) return 0;
      }
      return s;
    }
    function bestSubset(d, preferKeep) {
      let best = { s: 0, idx: [], v: -1 };
      for (let m = 1; m < (1 << d.length); m++) {
        const idx = []; for (let i = 0; i < d.length; i++) if (m & (1 << i)) idx.push(i);
        const s = scoreSet(idx.map(i => d[i]));
        if (!s) continue;
        const rest = d.length - idx.length;
        const v = s + (preferKeep && rest ? rest * 45 : 0);
        if (v > best.v) best = { s, idx, v };
      }
      return best;
    }
    let score, cur, turnPts, dice, kept, sel, phase, over, anim, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    const NAMES = ['Siz', 'Kompyuter'];
    let bestTurn = [0, 0], busts = [0, 0];
    function reset() { gen++; score = [0, 0]; bestTurn = [0, 0]; busts = [0, 0]; cur = 0; over = false; newTurn(); }
    function newTurn() {
      turnPts = 0; dice = []; kept = []; sel = new Set(); phase = 'start';
      render();
      if (cur === 1) { ctx.status('Kompyuter o\'ynayapti...'); later(aiRoll, 800); }
      else ctx.status('Sizning navbatingiz: zarlarni tashlang.');
    }
    function rollDice() {
      const n = dice.length && phase !== 'start' ? dice.length : 6;
      dice = Array.from({ length: n }, () => U.randInt(1, 6)); sel = new Set(); anim = true; phase = 'pick'; ctx.sound('roll');
      if (!bestSubset(dice).s) {
        phase = 'farkle'; busts[cur]++; render(); ctx.after(() => ctx.sound('error'), 300);
        ctx.status(`${NAMES[cur]}: kuydi! ${turnPts} ochko yo'qoldi.`);
        later(() => { cur = 1 - cur; newTurn(); }, 1600);
        return false;
      }
      render(); return true;
    }
    const selVals = () => [...sel].map(i => dice[i]);
    function setAside(idx) {
      const pts = scoreSet(idx.map(i => dice[i]));
      turnPts += pts;
      kept.push(...idx.map(i => dice[i]));
      dice = dice.filter((_, i) => !idx.includes(i));
      if (!dice.length) { kept = []; dice = [0, 0, 0, 0, 0, 0]; } // hot dice: all six again
      sel = new Set();
      return pts;
    }
    function bank() {
      score[cur] += turnPts; bestTurn[cur] = Math.max(bestTurn[cur], turnPts); ctx.sound('coin');
      if (score[cur] >= GOAL) {
        over = true; phase = 'over'; render();
        const det = ` (eng yaxshi navbat: ${bestTurn[0]} / ${bestTurn[1]}, kuyish: ${busts[0]} / ${busts[1]})`;
        if (cur === 0) { const w = (U.best('ten-thousand') || 0) + 1; U.best('ten-thousand', w); render(); ctx.toast('G\'alabalar: ' + w + ''); ctx.win(`Siz yutdingiz! ${score[0]} : ${score[1]}` + det); }
        else ctx.lose(`Kompyuter yutdi. ${score[0]} : ${score[1]}` + det);
        return;
      }
      ctx.status(`${NAMES[cur]} ${turnPts} ochkoni saqladi.`);
      cur = 1 - cur;
      later(newTurn, cur === 1 ? 600 : 900);
      phase = 'wait'; render();
    }
    // player actions
    function pRoll() {
      if (over || cur !== 0) return;
      if (phase === 'start') { rollDice() && ctx.status('Ochkoli zarlarni tanlang.'); return; }
      if (phase !== 'pick') return;
      const s = scoreSet(selVals());
      if (!s) { ctx.sound('error'); ctx.status('Tanlangan zarlarning hammasi ochko berishi kerak.'); return; }
      const hot = sel.size === dice.length;
      setAside([...sel]);
      phase = 'reroll';
      if (rollDice()) ctx.status((hot ? 'Hamma zar ochkoli — 6 tasi yana! ' : '') + `Navbat ochkosi: ${turnPts}. Ochkoli zarlarni tanlang.`);
    }
    function pBank() {
      if (over || cur !== 0 || phase !== 'pick') return;
      const s = scoreSet(selVals());
      if (!s) { ctx.status('Avval ochkoli zarlarni tanlang.'); return; }
      setAside([...sel]); bank();
    }
    function toggle(i) {
      if (over || cur !== 0 || phase !== 'pick') return;
      if (!dice[i]) return; sel.has(i) ? sel.delete(i) : sel.add(i); ctx.sound('click');
      render();
      const s = scoreSet(selVals());
      ctx.status(sel.size ? (s ? `Tanlov: +${s} (navbat jami: ${turnPts + s})` : 'Bu tanlov ochko bermaydi — har bir zar ochkoli bo\'lishi kerak.') : 'Ochkoli zarlarni tanlang.');
    }
    // AI
    function aiRoll() { if (over) return; if (rollDice()) { ctx.status('Kompyuter tanlayapti...'); later(aiPick, 900); } }
    function aiPick() {
      if (over) return;
      const b = bestSubset(dice, true);
      b.idx.forEach(i => sel.add(i)); render();
      later(() => {
        const pts = setAside(b.idx);
        const left = dice.length, T = turnPts;
        const hot = dice.every(x => x === 0);
        const stop = !hot && (score[1] + T >= GOAL || T >= 1000 || (T >= 300 && left <= 2) || (T >= 450 && left <= 3) || (score[1] + T >= GOAL - 100));
        render();
        if (stop) { bank(); return; }
        ctx.status(`Kompyuter +${pts} ajratdi (navbat: ${T}) va yana tashlaydi...`);
        phase = 'reroll';
        later(aiRoll, 800);
      }, 700);
    }
    function scoringIdx() {
      const c = [0, 0, 0, 0, 0, 0, 0]; dice.forEach(x => c[x]++);
      const all = dice.length === 6 && (c.slice(1).every(x => x === 1) || c.slice(1).filter(x => x === 2).length === 3);
      return new Set(dice.map((d, i) => d && (all || d === 1 || d === 5 || c[d] >= 3) ? i : -1).filter(i => i >= 0));
    }
    function render() {
      sb.set([
        { label: 'Siz', value: score[0], cls: 'p1', active: !over && cur === 0 },
        { label: 'Kompyuter', value: score[1], cls: 'p2', active: !over && cur === 1 },
        { label: 'G\'alaba', value: U.best('ten-thousand') || 0, cls: 'best' },
      ]);
      lanes.innerHTML = '';
      [0, 1].forEach(i => {
        const pct = Math.min(100, score[i] / GOAL * 100), add = cur === i && !over ? Math.min(100 - pct, turnPts / GOAL * 100) : 0;
        lanes.append(U.el('div', { class: 'lane' + (cur === i && !over ? ' on' : ''), style: `--pc:var(--p${i + 1})` }, [
          U.el('div', { class: 'nm' }, [U.icon(i ? 'lu:bot' : 'lu:user', { size: 14 }), ' ' + NAMES[i], U.el('small', {}, String(score[i]))]),
          U.el('div', { class: 'track' }, [U.el('i', { style: `width:${pct}%` }), U.el('u', { style: `left:${pct}%;width:${add}%` })]),
          U.el('span', { class: 'muted', style: 'font-size:12px' }, '10 000')]));
      });
      who.innerHTML = ''; who.append(...(over ? ['O\'yin tugadi'] : [U.icon(cur === 0 ? 'lu:user' : 'lu:bot', { size: 15 }), cur === 0 ? ' Sizning navbatingiz' : ' Kompyuter navbati']));
      keptEl.innerHTML = '';
      keptEl.append(U.el('span', { class: 'lbl' }, 'Ajratilgan'));
      if (kept.length) kept.forEach(k => keptEl.append(U.dieEl(k))); else keptEl.append(U.el('span', { class: 'muted', style: 'font-size:12px' }, '—'));
      diceEl.innerHTML = ''; diceEl.className = 'dice' + (phase === 'farkle' ? ' bust' : '');
      const sc = phase === 'pick' ? scoringIdx() : new Set();
      dice.forEach((d, i) => {
        const e = U.dieEl(d, { class: (sel.has(i) ? 'sel' : '') + (sc.has(i) && cur === 0 ? ' sc' : '') + (anim && d ? ' roll' : '') + (d ? '' : ' blank'), onclick: () => toggle(i) });
        if (anim && d) e.style.animationDelay = i * 35 + 'ms';
        diceEl.append(e);
      });
      anim = false;
      infoEl.innerHTML = '';
      const s = scoreSet(selVals());
      infoEl.append(U.el('div', { class: 'pt' + (phase === 'farkle' ? ' bad' : '') }, ['Navbat', U.el('b', {}, phase === 'farkle' ? 'Kuydi' : String(turnPts))]));
      if (sel.size) infoEl.append(U.el('div', { class: 'pt ' + (s ? 'sel' : 'bad') }, ['Tanlov', U.el('b', {}, s ? '+' + s : '✕')]));
      ctl.innerHTML = '';
      if (over) { ctl.append(U.el('button', { class: 'btn primary lg', onclick: reset }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash'])); return; }
      if (cur !== 0) { ctl.append(U.el('span', { class: 'muted' }, 'Kompyuter o\'ynayapti…')); return; }
      if (phase === 'start') ctl.append(U.el('button', { class: 'btn primary lg', onclick: pRoll }, [U.icon('gi:rolling-dices'), ' Tashlash']));
      else if (phase === 'pick') {
        const ok = s > 0;
        const left = dice.length - sel.size;
        const r = U.el('button', { class: 'btn primary lg', onclick: pRoll }, [U.icon('gi:rolling-dices'), left === 0 ? ' Ajratib, 6 tasini' : ` Ajratib, ${left} tasini`]);
        const b = U.el('button', { class: 'btn success lg', onclick: pBank }, [U.icon('lu:save'), ` Saqlash${ok ? ' +' + (turnPts + s) : ''}`]);
        if (!ok) { r.disabled = true; b.disabled = true; }
        ctl.append(r, b);
      }
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); pRoll(); }
      if (e.key === 'Enter') { e.preventDefault(); pBank(); }
    });
    reset();
  },
});
