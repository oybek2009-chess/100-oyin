GAMES.register({
  n: 39,
  id: 'code-break',
  name: 'Kod topish',
  cat: 'boshqotirma',
  icon: 'gi:combination-lock',
  players: '1 kishi',
  desc: `Kompyuter yashirgan rangli kodni cheklangan urinishda toping.`,
  rules: `Kompyuter rangli maxfiy kod tuzadi (ranglar takrorlanishi mumkin). Oson: 4 joy, 6 rang. Qiyin: 5 joy, 8 rang.
Pastdagi rang tugmalarini bosib taxminingizni tering, so'ng «Tekshirish»ni bosing. Qatordagi katakni bosib uni tozalash mumkin.
Javob belgilari: yashil nuqta — rang ham, joy ham to'g'ri; oq nuqta — rang bor, lekin joyi boshqa; bo'sh — bunday rang yo'q.
Belgilar tartibi kod joylariga mos kelmaydi. Urinishlar tugaguncha kodni topsangiz — yutasiz.
Pastdagi «Mos kodlar» soni — hozirgacha olingan javoblarga mos keladigan kodlar nechta qolganini ko'rsatadi.
Klaviatura: 1–8 rang, Backspace — o'chirish, Delete — qatorni tozalash, Enter — tekshirish. Rekord — eng kam urinish.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="code-break-bg" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#4a3420"/><stop offset="1" stop-color="#0d0a10"/></radialGradient><radialGradient id="code-break-0" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ff9a9a"/><stop offset="1" stop-color="#e03b4a"/></radialGradient><radialGradient id="code-break-1" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#f08a1c"/></radialGradient><radialGradient id="code-break-2" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#a4f2cf"/><stop offset="1" stop-color="#1fa874"/></radialGradient><radialGradient id="code-break-3" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#a9cdff"/><stop offset="1" stop-color="#2f6fe0"/></radialGradient><radialGradient id="code-break-4" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#dcc2ff"/><stop offset="1" stop-color="#7d4ee0"/></radialGradient><radialGradient id="code-break-5" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#e3bd12"/></radialGradient><linearGradient id="code-break-lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd28a"/><stop offset="1" stop-color="#b8741a"/></linearGradient><filter id="code-break-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#code-break-bg)"/> <g filter="url(#code-break-s)"><rect x="74" y="8" width="172" height="28" rx="10" fill="#151a38" stroke="#3d4790"/><circle cx="98" cy="22" r="9" fill="#3a4280"/><text x="98" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#aab3ea">?</text><circle cx="132" cy="22" r="9" fill="#3a4280"/><text x="132" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#aab3ea">?</text><circle cx="166" cy="22" r="9" fill="#3a4280"/><text x="166" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#aab3ea">?</text><circle cx="200" cy="22" r="9" fill="#3a4280"/><text x="200" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#aab3ea">?</text><rect x="74" y="39" width="172" height="38" rx="12" fill="#24190f" stroke="#5a412a"/><circle cx="98" cy="58" r="13" fill="url(#code-break-0)"/><circle cx="132" cy="58" r="13" fill="url(#code-break-1)"/><circle cx="166" cy="58" r="13" fill="url(#code-break-2)"/><circle cx="200" cy="58" r="13" fill="url(#code-break-3)"/><circle cx="221" cy="53" r="4" fill="#5ad1a6"/><circle cx="231" cy="53" r="4" fill="#f0f2ff"/><circle cx="221" cy="63" r="4" fill="#f0f2ff"/><circle cx="231" cy="63" r="4" fill="#140e08"/><rect x="74" y="83" width="172" height="38" rx="12" fill="#24190f" stroke="#5a412a"/><circle cx="98" cy="102" r="13" fill="url(#code-break-3)"/><circle cx="132" cy="102" r="13" fill="url(#code-break-0)"/><circle cx="166" cy="102" r="13" fill="url(#code-break-4)"/><circle cx="200" cy="102" r="13" fill="url(#code-break-5)"/><circle cx="221" cy="97" r="4" fill="#5ad1a6"/><circle cx="231" cy="97" r="4" fill="#5ad1a6"/><circle cx="221" cy="107" r="4" fill="#f0f2ff"/><circle cx="231" cy="107" r="4" fill="#140e08"/><rect x="74" y="127" width="172" height="38" rx="12" fill="#3a2a14" stroke="#5ad1a6"/><circle cx="98" cy="146" r="13" fill="url(#code-break-3)"/><circle cx="132" cy="146" r="13" fill="url(#code-break-2)"/><circle cx="166" cy="146" r="13" fill="url(#code-break-0)"/><circle cx="200" cy="146" r="13" fill="url(#code-break-4)"/><circle cx="221" cy="141" r="4" fill="#5ad1a6"/><circle cx="231" cy="141" r="4" fill="#5ad1a6"/><circle cx="221" cy="151" r="4" fill="#5ad1a6"/><circle cx="231" cy="151" r="4" fill="#5ad1a6"/></g> <g transform="translate(270 70)" filter="url(#code-break-s)"><path d="M-12 0v-12a12 12 0 0 1 24 0v12" fill="none" stroke="#c8d0e8" stroke-width="5"/><rect x="-18" y="0" width="36" height="30" rx="6" fill="url(#code-break-lk)"/><circle cy="13" r="4" fill="#4a2a00"/><rect x="-1.5" y="14" width="3" height="9" fill="#4a2a00"/></g></svg>`,
  start(root, ctx) {
    const MAX = 10;
    const COLORS = [['#ff9a9a', '#e03b4a'], ['#ffd08a', '#f08a1c'], ['#fff3a0', '#e3bd12'], ['#a4f2cf', '#1fa874'], ['#a9cdff', '#2f6fe0'], ['#dcc2ff', '#7d4ee0'], ['#ffc2ec', '#e0559e'], ['#e8ecff', '#8f97c0']];
    let P = 4, K = 6, secret, rows, cur, over, secs, started, gen = 0, cands;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.best .sbl .icon{color:#ffd166}
      .cb{display:flex;flex-direction:column;gap:5px;padding:12px;border-radius:18px;background:linear-gradient(160deg,#3a2a1e,#24190f);border:1px solid #5a412a;box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.08)}
      .cb-secret{display:flex;align-items:center;gap:8px;padding:8px 10px;margin-bottom:4px;border-radius:12px;background:linear-gradient(180deg,#151a38,#0e1228);border:1px solid var(--line2);position:relative;overflow:hidden}
      .cb-secret .lk{color:#ffb547;margin-right:4px;display:flex}
      .cb-row{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:12px;transition:background .2s}
      .cb-row.cur{background:rgba(255,181,71,.12);box-shadow:inset 0 0 0 2px rgba(255,181,71,.7)}
      .cb-row.old{opacity:.95}
      .cb-n{width:20px;color:#c9a27a;font-size:13px;font-weight:800;text-align:right}
      .cb-p{--s:32px;width:var(--s);height:var(--s);border-radius:50%;flex:none;background:#1a120b;box-shadow:inset 0 3px 5px rgba(0,0,0,.7),0 1px 0 rgba(255,255,255,.08)}
      .cb-p.f{box-shadow:0 3px 5px rgba(0,0,0,.5),inset 0 -3px 4px rgba(0,0,0,.25);animation:pop .22s var(--ease)}
      .cb-p.f.old{animation:none}
      .cb-p.q{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#4a5290,#262c5a);color:#aab3ea;font-weight:900;font-size:16px;box-shadow:0 2px 4px rgba(0,0,0,.4)}
      .cb-p.rev{animation:cbRev .5s ease both}
      @keyframes cbRev{0%{transform:rotateY(90deg)}100%{transform:none}}
      .cb-row.cur .cb-p:not(.f){box-shadow:inset 0 3px 5px rgba(0,0,0,.7),0 0 0 2px rgba(255,181,71,.35)}
      .cb-fb{display:grid;grid-template-columns:repeat(var(--fc,2),12px);gap:3px;margin-left:8px;padding:4px;border-radius:8px;background:rgba(0,0,0,.25)}
      .cb-fb i{width:12px;height:12px;border-radius:50%;background:#140e08;box-shadow:inset 0 1px 2px rgba(0,0,0,.8)}
      .cb-fb i.b{background:radial-gradient(circle at 35% 30%,#b6ffd9,#1fa874);box-shadow:0 0 6px rgba(90,209,166,.6)}
      .cb-fb i.w{background:radial-gradient(circle at 35% 30%,#fff,#c9cfe8)}
      .cb-fb.show i{animation:pop .3s var(--ease) both}
      .cb-pad{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:420px}
      .cb-k{position:relative;width:46px;height:46px;border-radius:50%;border:3px solid rgba(255,255,255,.12);cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.45),inset 0 -4px 6px rgba(0,0,0,.25),inset 0 3px 4px rgba(255,255,255,.4);transition:transform .12s var(--ease)}
      .cb-k:hover{transform:translateY(-2px)}.cb-k:active{transform:scale(.9)}
      .cb-k b{position:absolute;bottom:-17px;left:0;right:0;font-size:11px;color:var(--dim);font-weight:700}
      .cb-main{display:flex;gap:22px;align-items:center;justify-content:center;flex-wrap:wrap}
      .cb-side{display:flex;flex-direction:column;align-items:center;gap:6px}
      @media (min-width:760px){.cb-pad{display:grid;grid-template-columns:repeat(2,46px);gap:26px 16px;max-width:none}.cb-act{flex-direction:column}.cb-p{--s:30px}.cb{gap:3px}}
      .cb-info{font-size:13px;color:var(--dim);text-align:center;margin-top:20px;max-width:260px}.cb-info b{color:var(--text,#fff)}
      .cb-act{display:flex;gap:8px;justify-content:center;margin-top:12px}
      @media (max-width:520px){.cb{padding:8px}.cb-p{--s:28px}.cb-row{gap:6px;padding:4px 6px}.cb-k{width:40px;height:40px}.cb-sb{gap:6px}.cb-sb .score{min-width:0;flex:1;padding:6px 8px}.cb-sb .score b{font-size:20px}.cb-tb .sep{display:none}}
    ` }));
    const seg = U.seg([['o', 'Oson · 4×6'], ['q', 'Qiyin · 5×8']], 'o', v => { P = v === 'q' ? 5 : 4; K = v === 'q' ? 8 : 6; reset(); });
    root.append(U.el('div', { class: 'toolbar cb-tb' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:refresh-cw'), ' Yangi kod'])]));
    const sb = U.scoreboard(); sb.classList.add('cb-sb'); root.append(sb);
    const boardEl = U.el('div', { class: 'cb' });
    const pad = U.el('div', { class: 'cb-pad' });
    const act = U.el('div', { class: 'cb-act' }, [
      U.el('button', { class: 'btn', onclick: back }, [U.icon('lu:delete'), ' O\'chirish']),
      U.el('button', { class: 'btn primary', onclick: submit }, [U.icon('lu:check'), ' Tekshirish'])]);
    const info = U.el('div', { class: 'cb-info' });
    root.append(U.el('div', { class: 'cb-main' }, [boardEl, U.el('div', { class: 'cb-side' }, [pad, act, info])]));
    ctx.every(() => { if (started && !over) { secs++; drawScore(); } }, 1000);

    function score(guess) {
      let black = 0, white = 0; const a = Array(K).fill(0), b = Array(K).fill(0);
      for (let i = 0; i < P; i++) { if (guess[i] === secret[i]) black++; else { a[guess[i]]++; b[secret[i]]++; } }
      for (let k = 0; k < K; k++) white += Math.min(a[k], b[k]);
      return [black, white];
    }
    function scoreVs(guess, code) {
      let black = 0, white = 0; const a = Array(K).fill(0), b = Array(K).fill(0);
      for (let i = 0; i < P; i++) { if (guess[i] === code[i]) black++; else { a[guess[i]]++; b[code[i]]++; } }
      for (let k = 0; k < K; k++) white += Math.min(a[k], b[k]);
      return [black, white];
    }
    // All codes still consistent with every answer so far
    function allCodes() { const out = [], n = K ** P; for (let x = 0; x < n; x++) { const c = []; let y = x; for (let i = 0; i < P; i++) { c.push(y % K); y = Math.floor(y / K); } out.push(c); } return out; }
    function filterCands(row) { cands = cands.filter(c => { const s = scoreVs(row.g, c); return s[0] === row.s[0] && s[1] === row.s[1]; }); }
    function drawInfo() {
      info.innerHTML = '';
      info.append(U.icon('lu:filter'), ' Mos kodlar: ', U.el('b', { text: cands.length }));
      if (rows.length) { const r = rows[rows.length - 1].s; info.append(U.el('br'), `Oxirgi javob: ${r[0]} to'g'ri joyda, ${r[1]} boshqa joyda`); }
    }
    function reset() {
      secret = Array.from({ length: P }, () => U.rand(K));
      rows = []; cur = []; over = false; secs = 0; started = false; gen++; cands = allCodes();
      pad.innerHTML = '';
      for (let k = 0; k < K; k++) pad.append(U.el('button', { class: 'cb-k', style: `background:radial-gradient(circle at 35% 30%,${COLORS[k][0]},${COLORS[k][1]} 70%)`, onclick: () => add(k), 'aria-label': 'Rang ' + (k + 1) }, U.el('b', { text: k + 1 })));
      draw();
      ctx.status(`${P} ta rangdan iborat kodni toping — ${MAX} urinish`);
    }
    const peg = (c, cls = '') => {
      const e = U.el('div', { class: 'cb-p' + (c != null ? ' f' : '') + cls });
      if (c != null) e.style.background = `radial-gradient(circle at 35% 30%,${COLORS[c][0]},${COLORS[c][1]} 72%)`;
      return e;
    };
    function drawScore() {
      const b = U.best('code-break-' + P);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:list-ordered'), ' Urinish']), value: `${Math.min(rows.length + (over ? 0 : 1), MAX)}/${MAX}`, cls: 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    function draw(fresh = -1) {
      boardEl.innerHTML = '';
      const sec = U.el('div', { class: 'cb-secret' }, [U.el('span', { class: 'lk' }, U.icon(over ? 'lu:lock-open' : 'lu:lock', { size: 22 })), U.el('span', { class: 'cb-n' })]);
      for (let i = 0; i < P; i++) {
        if (over) { const p = peg(secret[i], ' rev'); p.style.animationDelay = i * 120 + 'ms'; sec.append(p); }
        else sec.append(U.el('div', { class: 'cb-p q' }, '?'));
      }
      boardEl.append(sec);
      for (let r = 0; r < MAX; r++) {
        const isCur = r === rows.length && !over;
        const data = r < rows.length ? rows[r].g : isCur ? cur : [];
        const row = U.el('div', { class: 'cb-row' + (isCur ? ' cur' : r < rows.length ? ' old' : '') });
        row.append(U.el('span', { class: 'cb-n', text: r + 1 }));
        for (let i = 0; i < P; i++) {
          const pe = peg(data[i], r < rows.length ? ' old' : '');
          if (isCur) { pe.style.cursor = 'pointer'; pe.addEventListener('click', () => { if (cur[i] != null) { cur[i] = null; ctx.sound('click'); draw(); } }); }
          row.append(pe);
        }
        const fb = U.el('div', { class: 'cb-fb' + (r === fresh ? ' show' : '') });
        fb.style.setProperty('--fc', Math.ceil(P / 2));
        const [bl, wh] = r < rows.length ? rows[r].s : [0, 0];
        for (let k = 0; k < P; k++) { const d = U.el('i', { class: k < bl ? 'b' : k < bl + wh ? 'w' : '' }); if (r === fresh) d.style.animationDelay = k * 90 + 'ms'; fb.append(d); }
        row.append(fb);
        boardEl.append(row);
      }
      drawScore(); drawInfo();
      if (!over) ctx.status(`Urinish ${rows.length + 1}/${MAX}: ${cur.filter(x => x != null).length}/${P} rang tanlandi`);
    }
    function add(k) {
      if (over) return;
      let i = cur.findIndex(x => x == null); if (i < 0) i = cur.length; if (i >= P) return;
      cur[i] = k; started = true; ctx.sound('place'); draw();
    }
    function back() { if (over) return; for (let i = P - 1; i >= 0; i--) if (cur[i] != null) { cur[i] = null; ctx.sound('click'); break; } draw(); }
    function submit() {
      if (over) return;
      if (cur.length < P || cur.some(x => x == null)) { ctx.sound('error'); ctx.status(`Avval ${P} ta rangni tanlang`); return; }
      const s = score(cur); rows.push({ g: cur.slice(), s }); cur = []; filterCands(rows[rows.length - 1]);
      const my = gen;
      if (s[0] === P) {
        over = true; draw(rows.length - 1);
        const key = 'code-break-' + P, old = U.best(key), b = U.best(key, rows.length, false);
        ctx.after(() => {
          if (my !== gen) return;
          drawScore();
          ctx.win(`Kod ochildi! ${rows.length} urinishda, ${U.fmtTime(secs)}${b === rows.length && old !== rows.length ? ' · Yangi rekord!' : ''}`);
          if (b === rows.length && old !== rows.length) ctx.toast('Yangi rekord!');
        }, 600);
      } else if (rows.length >= MAX) {
        over = true; draw(rows.length - 1);
        ctx.after(() => { if (my === gen) ctx.lose(`Urinishlar tugadi — maxfiy kod yuqorida ochildi (vaqt: ${U.fmtTime(secs)})`); }, 600);
      } else { ctx.sound(s[0] ? 'coin' : s[1] ? 'tick' : 'error'); draw(rows.length - 1); }
    }
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Delete') { if (!over && cur.some(x => x != null)) { cur = []; ctx.sound('click'); draw(); } return; }
      if (e.key >= '1' && e.key <= String(K)) add(+e.key - 1);
      else if (e.key === 'Backspace') { e.preventDefault(); back(); }
      else if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    reset();
  },
});
