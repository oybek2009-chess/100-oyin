// Piramida — Pyramid solitaire (pairs summing to 13)
GAMES.register({
  n: 49, id: 'pyramid', name: 'Piramida', cat: 'karta', icon: '🔺', players: '1 kishi',
  desc: 'Yig\'indisi 13 bo\'lgan juftlarni olib, piramidani buzing.',
  rules: '28 karta piramida shaklida yoyilgan. Faqat ochiq kartalarni (ustidan boshqa karta yopmagan) olish mumkin.\n' +
    'Qiymatlar: A = 1, 2–10 o\'z qiymati, J = 11, Q = 12, K = 13.\n' +
    'Yig\'indisi 13 bo\'lgan ikki kartani bosing — ular olib tashlanadi (masalan 6+7, 4+9, J+2, Q+A). K yolg\'iz o\'zi olinadi.\n' +
    'Dastadan bittadan karta ochiladi; ochiq dastaning ustki kartasi ham juft uchun ishlatiladi.\n' +
    'Dasta tugasa, uni yana 2 marta qayta aylantirish mumkin (jami 3 aylanish).\n' +
    'Maqsad: piramidadagi barcha 28 kartani olish. "Bekor qilish" — orqaga.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.py{--cw:min(64px,calc((100vw - 48px)/7.6));display:flex;flex-direction:column;gap:14px;align-items:center}
.py .pcard,.py .slot{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.26);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);border-radius:calc(var(--cw)*.12);transition:transform .15s,opacity .2s}
.py .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.py .slot{border:2px dashed #3a4170;flex:none;display:flex;align-items:center;justify-content:center;color:#4a5288;cursor:pointer}
.py .pyr{position:relative;width:calc(var(--cw)*7*1.08);height:calc(var(--cw)*(6*.62 + 1.4375))}
.py .pyr .pcard{position:absolute}
.py .pcard.blk{filter:brightness(.72);cursor:default}
.py .pcard.sel{outline:3px solid var(--accent);transform:translateY(-5px)}
` }));
    const wrap = U.el('div', { class: 'py' });
    const pyr = U.el('div', { class: 'pyr' });
    const bot = U.el('div', { class: 'row', style: 'gap:16px' });
    root.append(U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: deal }, 'Yangi o\'yin'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Bekor qilish')]), wrap);
    wrap.append(pyr, bot);
    let st, hist, sel, over;
    const idx = (r, c) => r * (r + 1) / 2 + c;
    function deal() {
      const d = U.shuffle(U.deck());
      st = { p: d.splice(0, 28), stock: d, waste: [], passes: 0 };
      hist = []; sel = null; over = false; render();
    }
    function undo() { if (!hist.length || over) return; st = JSON.parse(hist.pop()); sel = null; render(); }
    const save = () => hist.push(JSON.stringify(st));
    function free(r, c) { if (!st.p[idx(r, c)]) return false; return r === 6 || (!st.p[idx(r + 1, c)] && !st.p[idx(r + 1, c + 1)]); }
    function cardOf(s) { return s.t === 'p' ? st.p[s.i] : st.waste[st.waste.length - 1]; }
    function remove(s) { if (s.t === 'p') st.p[s.i] = null; else st.waste.pop(); }
    function click(s) {
      if (over) return;
      const c = cardOf(s);
      if (c.rank === 13) { save(); remove(s); sel = null; render(); return; }
      if (sel && sel.t === s.t && sel.i === s.i) { sel = null; render(); return; }
      if (sel) {
        const o = cardOf(sel);
        if (o.rank + c.rank === 13) { save(); remove(sel); remove(s); sel = null; render(); return; }
      }
      sel = s; render();
    }
    function clickBlocked(r, c) {
      // a covered card may pair with the single card that covers it
      if (over || !sel || sel.t !== 'p') return;
      const a = idx(r + 1, c), b = idx(r + 1, c + 1), i = idx(r, c);
      if ((!st.p[a] || a === sel.i) && (!st.p[b] || b === sel.i) && st.p[i].rank + cardOf(sel).rank === 13) {
        save(); st.p[i] = null; st.p[sel.i] = null; sel = null; render();
      }
    }
    function flip() {
      if (over) return;
      sel = null;
      if (st.stock.length) { save(); st.waste.push(st.stock.pop()); }
      else if (st.passes < 2 && st.waste.length) { save(); st.stock = st.waste.reverse(); st.waste = []; st.passes++; }
      render();
    }
    function available() {
      const a = [];
      for (let r = 0; r < 7; r++) for (let c = 0; c <= r; c++) if (free(r, c)) a.push(st.p[idx(r, c)]);
      return a;
    }
    function anyMove() {
      const a = available(); const w = st.waste[st.waste.length - 1];
      if (w) a.push(w);
      if (a.some(c => c.rank === 13)) return true;
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i].rank + a[j].rank === 13) return true;
      return false;
    }
    function render() {
      pyr.innerHTML = ''; bot.innerHTML = '';
      for (let r = 0; r < 7; r++) for (let c = 0; c <= r; c++) {
        const card = st.p[idx(r, c)]; if (!card) continue;
        const f = free(r, c), s = { t: 'p', i: idx(r, c) };
        const e = U.cardEl(card, true, {
          style: `left:calc(var(--cw)*${(((6 - r) / 2 + c) * 1.08).toFixed(3)});top:calc(var(--cw)*${(r * 0.62).toFixed(2)})`,
          onclick: f ? () => click(s) : () => clickBlocked(r, c),
        });
        if (!f) e.classList.add('blk');
        if (sel && sel.t === 'p' && sel.i === s.i) e.classList.add('sel');
        pyr.append(e);
      }
      const canRedeal = !st.stock.length && st.passes < 2 && st.waste.length;
      bot.append(U.el('div', { style: 'text-align:center' }, [
        st.stock.length ? U.cardEl(null, false, { onclick: flip }) : U.el('div', { class: 'slot', onclick: flip }, canRedeal ? '↻' : ''),
        U.el('div', { class: 'muted', style: 'font-size:12px', text: `Dasta ${st.stock.length} · aylanish ${st.passes + 1}/3` })]));
      const w = st.waste[st.waste.length - 1];
      const we = w ? U.cardEl(w, true, { onclick: () => click({ t: 'w' }) }) : U.el('div', { class: 'slot', style: 'cursor:default' });
      if (sel && sel.t === 'w') we.classList.add('sel');
      bot.append(U.el('div', { style: 'text-align:center' }, [we, U.el('div', { class: 'muted', style: 'font-size:12px', text: 'Ochiq' })]));
      const left = st.p.filter(Boolean).length;
      if (!left) {
        over = true; U.best('pyramid', 28, true);
        ctx.status('Siz yutdingiz! 🎉 Piramida butunlay buzildi.');
      } else if (!st.stock.length && !canRedeal && !anyMove()) {
        over = true; const b = U.best('pyramid', 28 - left, true);
        ctx.status(`O'yin tugadi — yurish qolmadi. Olingan: ${28 - left}/28. Rekord: ${b}`);
      } else ctx.status(`Piramidada: ${left} karta` + (sel ? ` · Tanlangan: ${U.cardLabel(cardOf(sel))} — juftini (${13 - cardOf(sel).rank}) bosing` : ''));
    }
    deal();
  },
});
