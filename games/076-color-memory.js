GAMES.register({
  n: 76,
  id: 'color-memory',
  name: 'Rang xotirasi',
  cat: 'arkada',
  icon: '🔴',
  players: '1 kishi',
  desc: "Rangli tugmalar ketma-ketligini eslab qoling va takrorlang.",
  rules: "Kompyuter rangli tugmalarni ketma-ket yoritadi. Xuddi shu tartibda bosing.\nHar to'g'ri takrordan so'ng ketma-ketlikka yana bitta rang qo'shiladi va tezlik biroz oshadi.\nBitta xato — o'yin tugaydi. Ochko — to'g'ri takrorlangan eng uzun ketma-ketlik.\nBoshqaruv: sichqoncha/barmoq yoki klaviaturada 1–4 (yoki Q, W, A, S). Ovozni o'chirish mumkin.",
  start(root, ctx) {
    const PADS = [
      { c: '#2fae6f', on: '#7dffb8', f: 329.6, key: ['1', 'q'] },
      { c: '#c23b3b', on: '#ff8f8f', f: 261.6, key: ['2', 'w'] },
      { c: '#c9a21f', on: '#ffe680', f: 220.0, key: ['3', 'a'] },
      { c: '#2f62c2', on: '#8fb6ff', f: 164.8, key: ['4', 's'] }];
    let state = 'idle', seq = [], pos = 0, token = 0, sound = true, ac = null, best = U.best('color-memory'), overAt = 0;
    const info = U.el('div', { style: 'font-size:18px;min-height:28px;text-align:center' });
    const grid = U.el('div', { style: 'display:grid;grid-template-columns:repeat(2,min(40vw,150px));gap:14px;padding:14px;background:#181c2f;border-radius:50%;border:1px solid #2f3555' });
    const pads = PADS.map((p, i) => {
      const radius = ['100% 12px 12px 12px', '12px 100% 12px 12px', '12px 12px 12px 100%', '12px 12px 100% 12px'][i];
      const el = U.el('div', { style: `height:min(40vw,150px);border-radius:${radius};background:${p.c};cursor:pointer;transition:background .08s,transform .08s;touch-action:manipulation;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:rgba(0,0,0,.35)` }, String(i + 1));
      el.addEventListener('pointerdown', e => { e.preventDefault(); press(i); });
      grid.append(el); return el;
    });
    const startBtn = U.el('button', { class: 'btn primary', onclick: () => begin() }, 'Boshlash uchun bosing');
    const sndBtn = U.el('button', { class: 'btn', onclick: () => { sound = !sound; sndBtn.textContent = sound ? '🔊 Ovoz' : '🔇 Ovozsiz'; } }, '🔊 Ovoz');
    root.append(info, grid, U.el('div', { class: 'row' }, [startBtn, sndBtn]));

    function beep(f, dur) {
      if (!sound) return;
      try {
        if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); }
        if (ac.state === 'suspended') ac.resume();
        const o = ac.createOscillator(), gn = ac.createGain();
        o.type = 'sine'; o.frequency.value = f; o.connect(gn); gn.connect(ac.destination);
        const t = ac.currentTime; gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.25, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur / 1000);
        o.start(t); o.stop(t + dur / 1000 + 0.05);
      } catch (_) { }
    }
    function light(i, ms) {
      pads[i].style.background = PADS[i].on; pads[i].style.transform = 'scale(.97)';
      beep(PADS[i].f, ms);
      ctx.after(() => { pads[i].style.background = PADS[i].c; pads[i].style.transform = ''; }, ms);
    }
    const stepMs = () => Math.max(220, 560 - seq.length * 22);
    function playSeq() {
      state = 'show'; pos = 0; const my = ++token;
      info.textContent = `Diqqat! ${seq.length}-qadam`;
      const ms = stepMs();
      seq.forEach((p, k) => ctx.after(() => { if (my === token) light(p, ms * 0.75); }, 600 + k * ms));
      ctx.after(() => { if (my === token && state === 'show') { state = 'input'; info.textContent = 'Sizning navbatingiz…'; } }, 600 + seq.length * ms);
    }
    function begin() {
      if (state === 'show' || state === 'input') return;
      if (state === 'over' && performance.now() - overAt < 500) return;
      seq = [U.rand(4)]; startBtn.style.visibility = 'hidden';
      ctx.status('Ochko: 0' + (best != null ? ` · Rekord: ${best}` : ''));
      playSeq();
    }
    function press(i) {
      if (state === 'idle' || state === 'over') { begin(); return; }
      if (state !== 'input') return;
      light(i, 220);
      if (seq[pos] !== i) {
        state = 'over'; overAt = performance.now(); token++;
        const sc = seq.length - 1; best = U.best('color-memory', sc);
        beep(110, 500);
        info.textContent = `Xato! Ochko: ${sc}`;
        ctx.status(`O'yin tugadi. Ochko: ${sc} · Rekord: ${best}`);
        startBtn.textContent = 'Qayta boshlash uchun bosing'; startBtn.style.visibility = 'visible';
        return;
      }
      pos++;
      if (pos >= seq.length) {
        ctx.status(`Ochko: ${seq.length}` + (best != null ? ` · Rekord: ${Math.max(best, seq.length)}` : ''));
        info.textContent = "To'g'ri! ✔"; state = 'show';
        seq.push(U.rand(4));
        ctx.after(() => { if (state === 'show') playSeq(); }, 500);
      }
    }
    ctx.on(window, 'keydown', e => {
      const k = e.key.toLowerCase(), i = PADS.findIndex(p => p.key.includes(k));
      if (i >= 0 && !e.repeat) { e.preventDefault(); press(i); }
      else if ((e.key === ' ' || e.key === 'Enter') && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
    });
    ctx.on(document, 'visibilitychange', () => {
      if (document.hidden && (state === 'show' || state === 'input')) { token++; info.textContent = 'Pauza'; }
      else if (!document.hidden && (state === 'show' || state === 'input')) playSeq();
    });
    info.textContent = 'Ketma-ketlikni eslab qoling';
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    return () => { try { ac && ac.close(); } catch (_) { } };
  },
});
