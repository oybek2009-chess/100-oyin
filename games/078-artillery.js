GAMES.register({
  n: 78,
  id: 'artillery',
  name: 'Zambarak',
  cat: 'arkada',
  icon: '💣',
  players: '1 kishi',
  desc: "Burchak va kuchni tanlab, tepaliklar ortidagi raqib zambaragini yo'q qiling.",
  rules: "Siz (chapda, sariq) va kompyuter (o'ngda, qizil) navbatma-navbat otasiz.\nBurchak va kuchni tanlang, shamolni hisobga oling (yuqoridagi strelka). Har navbatda shamol o'zgaradi.\nSnaryad yerga tushganda portlaydi, yerni o'yadi va yaqindagi zambarakka zarar yetkazadi.\nKimning sog'lig'i (100) birinchi bo'lib 0 ga tushsa, o'sha yutqazadi.\nBoshqaruv: slayderlar va \"Otish\" tugmasi; klaviatura: ← → — burchak, ↑ ↓ — kuch, Space — otish.\nRekord — ketma-ket g'alabalar soni.",
  start(root, ctx) {
    const W = 600, H = 400, GRAV = 260, DT = 1 / 60, EXR = 30;
    const diff = U.el('select', {}, [U.el('option', { value: '0', text: 'Oson' }), U.el('option', { value: '1', text: "O'rta", selected: true }), U.el('option', { value: '2', text: 'Qiyin' })]);
    root.append(U.el('div', { class: 'row' }, [U.el('span', { class: 'muted', text: 'Kompyuter:' }), diff]));
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    const angIn = U.el('input', { type: 'range', min: 5, max: 175, value: 45, style: 'width:150px' });
    const powIn = U.el('input', { type: 'range', min: 10, max: 100, value: 60, style: 'width:150px' });
    const angL = U.el('span', { style: 'min-width:44px;display:inline-block' }), powL = U.el('span', { style: 'min-width:44px;display:inline-block' });
    const fireBtn = U.el('button', { class: 'btn primary', onclick: () => playerFire() }, '💥 Otish');
    root.append(U.el('div', { class: 'row' }, [
      U.el('label', { class: 'row', style: 'gap:4px' }, ['Burchak ', angIn, angL]),
      U.el('label', { class: 'row', style: 'gap:4px' }, ['Kuch ', powIn, powL]), fireBtn]));
    let state = 'idle', hgt, tanks, wind, proj, acc = 0, expl = [], aiTurns, streak = 0, overAt = 0, msg = '', trail = [];
    let best = U.best('artillery');
    const syncL = () => { angL.textContent = angIn.value + '°'; powL.textContent = powIn.value; };
    angIn.addEventListener('input', syncL); powIn.addEventListener('input', syncL); syncL();

    function genTerrain() {
      hgt = new Float32Array(W + 1);
      const k = [0, 1, 2].map(i => ({ a: 15 + Math.random() * 35 / (i + 1), f: (0.004 + Math.random() * 0.006) * (i + 1), p: Math.random() * 7 }));
      const mid = 0.6 + Math.random() * 0.12;
      for (let x = 0; x <= W; x++) {
        let y = H * mid; for (const s of k) y += Math.sin(x * s.f + s.p) * s.a;
        y -= Math.sin(x / W * Math.PI) * (20 + Math.random() * 0.5) * 2; // hill in the middle
        hgt[x] = Math.max(120, Math.min(H - 30, y));
      }
    }
    const groundAt = x => hgt[Math.max(0, Math.min(W, Math.round(x)))];
    function flatten(x) { const y = groundAt(x); for (let i = -14; i <= 14; i++) { const xi = Math.round(x) + i; if (xi >= 0 && xi <= W) hgt[xi] = y; } }
    function newGame() {
      genTerrain();
      const px = 50 + Math.random() * 70, ax = W - 50 - Math.random() * 70;
      flatten(px); flatten(ax);
      tanks = [{ x: px, y: groundAt(px), hp: 100, dir: 1, col: '#ffb547', ang: 45 }, { x: ax, y: groundAt(ax), hp: 100, dir: -1, col: '#ff6b6b', ang: 45 }];
      aiTurns = 0; expl = []; proj = null; trail = [];
      newWind(); state = 'aim'; msg = 'Sizning navbatingiz'; upd();
    }
    function newWind() { wind = Math.round((Math.random() * 2 - 1) * 45); }
    function upd() {
      ctx.status(`Siz: ${tanks[0].hp} ❤ · Kompyuter: ${tanks[1].hp} ❤ · Shamol: ${wind > 0 ? '→' : wind < 0 ? '←' : ''} ${Math.abs(wind)}` + (best ? ` · Rekord seriya: ${best}` : ''));
      fireBtn.disabled = state !== 'aim';
    }
    function launch(t, angDeg, power) {
      const a = angDeg * Math.PI / 180, v = power * 4.6;
      const dx = Math.cos(a) * t.dir, dy = -Math.sin(a);
      return { x: t.x + dx * 16, y: t.y - 9 + dy * 16, vx: dx * v, vy: dy * v, owner: t };
    }
    // returns {x,y,hit:tankIndex|-1} or null for off-screen
    function stepProj(p) {
      p.vx += wind * DT; p.vy += GRAV * DT;
      p.x += p.vx * DT; p.y += p.vy * DT;
      if (p.x < -40 || p.x > W + 40 || p.y > H + 40) return { off: true };
      for (let i = 0; i < 2; i++) { const t = tanks[i]; if (t !== p.owner || p.age > 0.3) if (Math.abs(p.x - t.x) < 14 && p.y > t.y - 16 && p.y < t.y + 2) return { x: p.x, y: p.y, tank: i }; }
      if (p.x >= 0 && p.x <= W && p.y >= groundAt(p.x)) return { x: p.x, y: p.y, tank: -1 };
      return null;
    }
    function simulate(t, ang, pow) {
      const p = launch(t, ang, pow); p.age = 0;
      for (let i = 0; i < 1500; i++) { p.age += DT; const r = stepProj(p); if (r) return r.off ? { x: p.x < 0 ? -500 : W + 500, y: p.y } : r; }
      return { x: p.x, y: p.y };
    }
    function playerFire() {
      if (state !== 'aim') return;
      tanks[0].ang = +angIn.value; fire(tanks[0], +angIn.value, +powIn.value);
    }
    function fire(t, ang, pow) { proj = launch(t, ang, pow); proj.age = 0; trail = []; acc = 0; state = 'fly'; msg = ''; upd(); }
    function explode(x, y, direct) {
      expl.push({ x, y, t: 0.5 });
      for (let xi = Math.floor(x - EXR); xi <= Math.ceil(x + EXR); xi++) {
        if (xi < 0 || xi > W) continue;
        const d = Math.sqrt(Math.max(0, EXR * EXR - (xi - x) * (xi - x))), yb = y + d;
        if (yb > hgt[xi]) hgt[xi] = Math.min(H - 4, yb);
      }
      tanks.forEach((t, i) => {
        const d = Math.hypot(t.x - x, t.y - 6 - y);
        let dmg = d < EXR * 1.6 ? Math.round(40 * (1 - d / (EXR * 1.6))) : 0;
        if (direct === i) dmg = Math.max(dmg, 45);
        t.hp = Math.max(0, t.hp - dmg);
        t.y = groundAt(t.x);
        if (t.y >= H - 6) t.hp = 0;
      });
    }
    function endTurn(shooter) {
      if (tanks[0].hp <= 0 || tanks[1].hp <= 0) {
        state = 'over'; overAt = performance.now();
        const won = tanks[1].hp <= 0 && tanks[0].hp > 0;
        if (won) { streak++; best = U.best('artillery', streak); ctx.status(`Siz yutdingiz! 🎉 Ketma-ket g'alabalar: ${streak} · Rekord: ${best}`); }
        else { streak = 0; ctx.status(tanks[0].hp <= 0 && tanks[1].hp <= 0 ? 'Durang!' : 'Yutqazdingiz.'); }
        fireBtn.disabled = true; return;
      }
      newWind();
      if (shooter === 0) { state = 'ai'; msg = 'Kompyuter nishonga olmoqda…'; upd(); ctx.after(aiShoot, 700); }
      else { state = 'aim'; msg = 'Sizning navbatingiz'; upd(); }
    }
    function aiShoot() {
      if (state !== 'ai') return;
      const t = tanks[1], target = tanks[0], lvl = +diff.value;
      let bestS = [45, 60], bd = 1e9;
      const tryShot = (a, p) => {
        if (a < 5 || a > 85 || p < 10 || p > 100) return;
        const r = simulate(t, a, p); const d = Math.abs(r.x - target.x) + (r.tank === 0 ? -50 : 0) + (r.tank === 1 ? 999 : 0);
        if (d < bd) { bd = d; bestS = [a, p]; }
      };
      for (let a = 15; a <= 80; a += 5) for (let p = 20; p <= 100; p += 4) tryShot(a, p);
      const [a0, p0] = bestS;
      for (let a = a0 - 4; a <= a0 + 4; a += 1) for (let p = p0 - 3; p <= p0 + 3; p += 1) tryShot(a, p);
      const err = Math.max([2.5, 1, 0.3][lvl], [9, 6, 3.5][lvl] - aiTurns * [1, 1.5, 1.5][lvl]);
      aiTurns++;
      const ang = Math.max(5, Math.min(85, bestS[0] + (Math.random() * 2 - 1) * err));
      const pow = Math.max(10, Math.min(100, bestS[1] + (Math.random() * 2 - 1) * err * 1.3));
      t.ang = ang; fire(t, ang, pow);
    }
    function update(dt) {
      if (state === 'fly' && proj) {
        acc += dt * 1.5;
        while (acc >= DT && proj) {
          acc -= DT; proj.age += DT;
          const r = stepProj(proj);
          if (Math.random() < 0.5) trail.push({ x: proj.x, y: proj.y });
          if (r) {
            const shooter = tanks.indexOf(proj.owner); proj = null;
            if (!r.off) explode(r.x, r.y, r.tank);
            else msg = "O'tib ketdi!";
            upd();
            ctx.after(() => endTurn(shooter), 600);
            state = 'wait';
          }
        }
      }
      for (const e of expl) e.t -= dt;
      expl = expl.filter(e => e.t > 0);
    }
    function drawTank(t) {
      g.save(); g.translate(t.x, t.y);
      const a = t.ang * Math.PI / 180;
      g.strokeStyle = t.col; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -9); g.lineTo(Math.cos(a) * t.dir * 16, -9 - Math.sin(a) * 16); g.stroke();
      g.fillStyle = t.col; g.beginPath(); g.arc(0, -7, 8, Math.PI, 0); g.fill();
      g.fillRect(-13, -7, 26, 7);
      g.fillStyle = '#333'; for (let i = -9; i <= 9; i += 6) { g.beginPath(); g.arc(i, 0, 3, 0, 7); g.fill(); }
      // hp bar
      g.fillStyle = '#22273f'; g.fillRect(-18, -30, 36, 5); g.fillStyle = t.hp > 40 ? '#5ad1a6' : '#ff6b6b'; g.fillRect(-18, -30, 36 * t.hp / 100, 5);
      g.restore();
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.72)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#1b2350'); grd.addColorStop(1, '#3b2f5a');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      if (hgt) {
        g.fillStyle = '#3c6b3a'; g.beginPath(); g.moveTo(0, H);
        for (let x = 0; x <= W; x += 2) g.lineTo(x, hgt[x]);
        g.lineTo(W, H); g.closePath(); g.fill();
        g.strokeStyle = '#6fbf5a'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= W; x += 2) x ? g.lineTo(x, hgt[x]) : g.moveTo(x, hgt[x]); g.stroke();
        if (state === 'aim') tanks[0].ang = +angIn.value;
        tanks.forEach(drawTank);
        g.fillStyle = 'rgba(255,255,255,.35)'; for (const p of trail) g.fillRect(p.x - 1, p.y - 1, 2, 2);
        if (proj) { g.fillStyle = '#fff'; g.beginPath(); g.arc(proj.x, proj.y, 3.5, 0, 7); g.fill(); }
        for (const e of expl) { g.fillStyle = `rgba(255,${120 + 135 * e.t | 0},60,${e.t * 1.6})`; g.beginPath(); g.arc(e.x, e.y, EXR * (1.2 - e.t), 0, 7); g.fill(); }
        // wind
        g.fillStyle = '#e8eaf6'; g.font = '14px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
        g.fillText('Shamol ' + Math.abs(wind), W / 2, 8);
        g.strokeStyle = '#56b4f0'; g.lineWidth = 3; const L = wind * 1.2;
        if (wind) { g.beginPath(); g.moveTo(W / 2 - L / 2, 34); g.lineTo(W / 2 + L / 2, 34); g.lineTo(W / 2 + L / 2 - Math.sign(L) * 7, 29); g.moveTo(W / 2 + L / 2, 34); g.lineTo(W / 2 + L / 2 - Math.sign(L) * 7, 39); g.stroke(); }
        if (msg) { g.fillStyle = '#ffb547'; g.fillText(msg, W / 2, 46); }
      }
      if (state === 'idle') overlay('Zambarak', 'Boshlash uchun bosing');
      else if (state === 'over') overlay(tanks[1].hp <= 0 && tanks[0].hp > 0 ? 'Siz yutdingiz! 🎉' : tanks[0].hp <= 0 && tanks[1].hp <= 0 ? 'Durang' : 'Yutqazdingiz', 'Qayta boshlash uchun bosing');
    }
    function tap() {
      if (state === 'idle') newGame();
      else if (state === 'over' && performance.now() - overAt > 800) newGame();
    }
    ctx.on(cv, 'pointerdown', e => {
      e.preventDefault();
      if (state === 'aim') {
        // tap on canvas sets angle towards the tapped point
        const p = U.pos(cv, e, W, H), t = tanks[0];
        let a = Math.atan2(t.y - 9 - p.y, p.x - t.x) * 180 / Math.PI;
        if (a > 0) { angIn.value = Math.round(Math.max(5, Math.min(175, a))); syncL(); }
      } else tap();
    });
    ctx.on(window, 'keydown', e => {
      const tag = e.target && e.target.tagName;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault(); else return;
      if (e.key === ' ') { if (state === 'aim') playerFire(); else if (!e.repeat) tap(); return; }
      if (state !== 'aim' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') angIn.value = Math.min(175, +angIn.value + 1);
      if (e.key === 'ArrowRight') angIn.value = Math.max(5, +angIn.value - 1);
      if (e.key === 'ArrowUp') powIn.value = Math.min(100, +powIn.value + 1);
      if (e.key === 'ArrowDown') powIn.value = Math.max(10, +powIn.value - 1);
      syncL();
    });
    fireBtn.disabled = true;
    ctx.status('Boshlash uchun bosing' + (best ? ` · Rekord seriya: ${best}` : ''));
    ctx.loop(dt => { update(dt); draw(); });
  },
});
