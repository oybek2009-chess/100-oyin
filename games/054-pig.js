// Cho'chqa — Pig dice game vs computer
GAMES.register({
  n: 54, id: 'pig', name: 'Cho\'chqa', cat: 'karta', icon: 'gi:pig-face', players: '1–2 kishi',
  desc: 'Zarni tashlang, ochko yig\'ing — lekin 1 chiqsa hammasi kuyadi. 100 gacha!',
  cover: (() => {
    const P = 'pig-';
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9ac2"/><stop offset="1" stop-color="#7a2a6a"/></linearGradient><radialGradient id="${P}pk" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffd3e2"/><stop offset="1" stop-color="#f27aa6"/></radialGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dce8"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="5" stdDeviation="4" flood-opacity=".4"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g fill="#fff" opacity=".18"><circle cx="40" cy="40" r="26"/><circle cx="290" cy="170" r="40"/><circle cx="270" cy="30" r="12"/></g>`;
    s += `<g filter="url(#${P}s)"><ellipse cx="128" cy="112" rx="70" ry="60" fill="url(#${P}pk)"/><path d="M76 66 l-8 -30 l30 18z" fill="#f27aa6"/><path d="M180 66 l8 -30 l-30 18z" fill="#f27aa6"/><ellipse cx="128" cy="128" rx="28" ry="20" fill="#ff8fb5"/><ellipse cx="118" cy="128" rx="5" ry="7" fill="#a03a62"/><ellipse cx="138" cy="128" rx="5" ry="7" fill="#a03a62"/><circle cx="104" cy="96" r="7" fill="#2a1020"/><circle cx="152" cy="96" r="7" fill="#2a1020"/><circle cx="106" cy="94" r="2.2" fill="#fff"/><circle cx="154" cy="94" r="2.2" fill="#fff"/></g>`;
    s += `<g transform="translate(244 104) rotate(16)" filter="url(#${P}s)"><rect x="-30" y="-30" width="60" height="60" rx="12" fill="url(#${P}d)"/><circle r="9" fill="#c81e2e"/></g>`;
    s += `<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"><line x1="206" y1="70" x2="196" y2="60"/><line x1="214" y1="62" x2="210" y2="48"/><line x1="226" y1="60" x2="228" y2="46"/></g>`;
    return s + `</svg>`;
  })(),
  rules: 'Navbatingizda zarni xohlagancha tashlaysiz; chiqqan sonlar shu navbat ochkosiga («xumcha») qo\'shiladi.\n' +
    'Agar 1 chiqsa — shu navbatda yig\'ilgan ochkolar kuyadi va navbat raqibga o\'tadi.\n' +
    '«Saqlash» — navbat ochkolarini umumiy hisobga qo\'shib, navbatni beradi.\n' +
    'Birinchi bo\'lib maqsadga (50 yoki 100 ochko) yetgan yutadi.\n' +
    'Rejim: kompyuterga qarshi yoki ikki kishi bitta qurilmada.\n' +
    'Boshqaruv: tugmalar yoki klaviatura — Probel (tashlash), Enter (saqlash).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.pig{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:560px}
.pig .lanes{display:flex;flex-direction:column;gap:10px;width:100%}
.pig .lane{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--panel);border:1px solid var(--line);transition:all .2s}
.pig .lane.on{border-color:var(--pc);box-shadow:0 0 0 3px color-mix(in srgb,var(--pc) 25%,transparent);background:color-mix(in srgb,var(--pc) 8%,var(--panel))}
.pig .lane .nm{min-width:86px;font-weight:700;font-size:14px}
.pig .lane .nm small{display:block;font-size:22px;font-weight:850;color:var(--pc);font-variant-numeric:tabular-nums}
.pig .track{position:relative;flex:1;height:28px;border-radius:999px;background:var(--bg2);border:1px solid var(--line)}
.pig .track .fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--pc) 40%,transparent),var(--pc));transition:width .4s var(--ease)}
.pig .track .ghost{position:absolute;top:0;bottom:0;border-radius:999px;background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--pc) 45%,transparent) 0 6px,transparent 6px 12px);transition:all .3s}
.pig .track .tok{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:22px;transition:left .4s var(--ease);filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.pig .track .goal{position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:14px}
.pig .tray{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:16px 12px;border-radius:22px}
.pig .tray .die{--d:min(96px,24vw)}
.pig .tray .die.blank{cursor:default}
.pig .pot{display:flex;align-items:baseline;gap:8px;color:rgba(255,255,255,.8);font-weight:700}
.pig .pot b{font-size:34px;color:#fff;font-variant-numeric:tabular-nums}
.pig .pot.burn b{color:#ff8a8a;text-decoration:line-through}
.pig .hist{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;min-height:34px}
.pig .hist .die{cursor:default;--d:30px}
.pig-ctl{display:flex;gap:10px;justify-content:center}
.pig-ctl .btn{min-width:140px}
.pig-ctl .btn:disabled{opacity:.4;cursor:default}
@media (max-width:640px){.pig-sb{gap:6px}.pig-sb .score{min-width:70px;padding:6px 8px}.pig-sb .score b{font-size:20px}.pig .lane .nm{min-width:70px}.pig-ctl .btn{min-width:0;flex:1}.pig-ctl{width:100%}}
` }));
    let ai = true, goal = 100;
    const sb = U.scoreboard(); sb.classList.add('pig-sb');
    const lanes = U.el('div', { class: 'lanes' });
    const dieBox = U.el('div'), pot = U.el('div', { class: 'pot' }), hist = U.el('div', { class: 'hist' });
    const tray = U.el('div', { class: 'tray felt' }, [dieBox, pot, hist]);
    const ctl = U.el('div', { class: 'pig-ctl' });
    const wrap = U.el('div', { class: 'pig' }, [lanes, tray, ctl]);
    root.append(U.el('div', { class: 'toolbar' }, [
      U.seg([['ai', [U.icon('lu:bot'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { ai = v === 'ai'; reset(); }),
      U.seg([[50, '50'], [100, '100']], 100, v => { goal = v; reset(); }),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi'])]), sb, wrap,
      U.el('div', { class: 'hint-text' }, 'Probel — tashlash · Enter — saqlash · 1 chiqsa, xumcha kuyadi!'));
    let burnLost, turns, score, cur, tot, over, last, busy, names, rollsThis, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function reset() {
      gen++;
      names = ai ? ['Siz', 'Kompyuter'] : ['1-o\'yinchi', '2-o\'yinchi'];
      score = [0, 0]; burnLost = [0, 0]; turns = [0, 0]; cur = 0; tot = 0; over = false; last = 0; busy = false; rollsThis = [];
      render(false); ctx.status(`${names[0]}: zarni tashlang. Maqsad — ${goal} ochko.`);
    }
    function render(anim) {
      const w = U.best('pig');
      sb.set([
        { label: names[0], value: score[0], cls: 'p1', active: !over && cur === 0 },
        { label: 'Xumcha', value: tot },
        { label: names[1], value: score[1], cls: 'p2', active: !over && cur === 1 },
        { label: 'G\'alaba', value: w || 0, cls: 'best' },
      ]);
      lanes.innerHTML = '';
      [0, 1].forEach(i => {
        const pct = Math.min(100, score[i] / goal * 100), add = cur === i && !over ? Math.min(100 - pct, tot / goal * 100) : 0;
        lanes.append(U.el('div', { class: 'lane' + (cur === i && !over ? ' on' : ''), style: `--pc:var(--p${i + 1})` }, [
          U.el('div', { class: 'nm' }, [U.icon(i === 1 && ai ? 'lu:bot' : 'lu:user', { size: 14 }), ' ' + names[i], U.el('small', {}, String(score[i]))]),
          U.el('div', { class: 'track' }, [
            U.el('div', { class: 'fill', style: `width:${pct}%` }),
            U.el('div', { class: 'ghost', style: `left:${pct}%;width:${add}%` }),
            U.el('span', { class: 'goal' }, U.icon('lu:flag')),
            U.el('span', { class: 'tok', style: `left:max(14px,${pct + add}%)` }, U.icon('gi:pig-face', { size: 22 }))])]));
      });
      dieBox.innerHTML = '';
      const d = U.dieEl(last || 0, { class: 'die' + (anim ? ' roll' : '') + (last === 1 ? ' bad' : '') + (last ? '' : ' blank') });
      dieBox.append(d);
      pot.className = 'pot' + (last === 1 ? ' burn' : '');
      pot.innerHTML = ''; pot.append('Xumcha:', U.el('b', { text: String(last === 1 ? burned : tot) }));
      hist.innerHTML = ''; rollsThis.forEach(n => hist.append(U.dieEl(n, { class: 'sm' + (n === 1 ? ' bad' : '') })));
      ctl.innerHTML = '';
      const myTurn = !over && !busy && !(ai && cur === 1);
      const r = U.el('button', { class: 'btn primary lg', onclick: roll }, [U.icon('gi:rolling-dices'), ' Tashlash']);
      const h = U.el('button', { class: 'btn success lg', onclick: hold }, [U.icon('lu:piggy-bank'), ` Saqlash${tot ? ' +' + tot : ''}`]);
      if (!myTurn) r.disabled = true;
      if (!myTurn || !tot) h.disabled = true;
      if (over) ctl.append(U.el('button', { class: 'btn primary lg', onclick: reset }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash']));
      else ctl.append(r, h);
    }
    let burned = 0;
    function doRoll() {
      last = U.randInt(1, 6); rollsThis.push(last); ctx.sound('roll');
      if (last === 1) { burned = tot; burnLost[cur] += tot; tot = 0; render(true); ctx.after(() => ctx.sound('error'), 300); return false; }
      tot += last; render(true); return true;
    }
    function roll() {
      if (over || busy || (ai && cur === 1)) return;
      if (!doRoll()) { ctx.status(`1 chiqdi! ${names[cur]} ${burned} ochkoni yo'qotdi.`); busy = true; later(() => { busy = false; switchTurn(); }, 1100); return; }
      if (score[cur] + tot >= goal) { hold(); return; }
      ctx.status(`${names[cur]}: xumchada ${tot}. Yana tashlaysizmi yoki saqlaysizmi?`);
    }
    function hold() {
      if (over || !tot) return;
      score[cur] += tot; ctx.sound('coin');
      const got = tot; tot = 0;
      if (score[cur] >= goal) {
        over = true; turns[cur]++; render(false);
        ctx.toast(`Navbatlar: ${turns[0]} / ${turns[1]} · kuygan ochko: ${burnLost[0]} / ${burnLost[1]}`, 3200, 'lu:info');
        if (ai) {
          if (cur === 0) { const w = (U.best('pig') || 0) + 1; U.best('pig', w); render(false); ctx.toast('G\'alabalar: ' + w + ''); ctx.win(`Siz yutdingiz! ${score[0]} : ${score[1]}`); }
          else ctx.lose(`Kompyuter yutdi. ${score[0]} : ${score[1]}`);
        } else ctx.win(`${names[cur]} yutdi! ${score[0]} : ${score[1]}`);
        return;
      }
      ctx.status(`${names[cur]} ${got} ochkoni saqladi.`);
      switchTurn(true);
    }
    function switchTurn(keepMsg) {
      turns[cur]++; cur = 1 - cur; tot = 0; last = 0; rollsThis = []; render(false);
      if (ai && cur === 1) { if (!keepMsg) ctx.status('Kompyuter o\'ynayapti…'); busy = true; later(aiStep, 900); }
      else if (!keepMsg) ctx.status(`${names[cur]}: zarni tashlang.`);
      else later(() => { if (!over && !(ai && cur === 1)) ctx.status(`${names[cur]}: zarni tashlang.`); }, 900);
    }
    function aiStep() {
      if (over) return;
      const lim = goal === 50 ? 13 : 20;
      const target = score[0] >= goal * .75 ? lim + 10 : score[1] < score[0] - goal / 5 ? lim + 5 : lim;
      if (tot >= target || score[1] + tot >= goal) {
        busy = false; hold();
        if (!over && cur === 0) ctx.status(`Kompyuter saqladi. ${names[0]}: zarni tashlang.`);
        return;
      }
      if (!doRoll()) { ctx.status(`Kompyuterga 1 chiqdi — ${burned} ochko kuydi!`); later(() => { busy = false; switchTurn(true); }, 1200); return; }
      ctx.status(`Kompyuter tashladi: ${last} · xumcha ${tot}…`);
      later(aiStep, 850);
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); roll(); }
      if (e.key === 'Enter') { e.preventDefault(); if (!busy && !(ai && cur === 1)) hold(); }
    });
    reset();
  },
});
