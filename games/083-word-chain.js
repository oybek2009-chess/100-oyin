GAMES.register({
  n: 83,
  id: 'word-chain',
  name: "So'z zanjiri",
  cat: 'aql',
  icon: '🔗',
  players: '1 kishi',
  desc: "Kompyuter bilan navbatma-navbat so'z ayting: oldingi so'zning oxirgi harfidan boshlang.",
  rules: "Siz va kompyuter navbatma-navbat ot (narsa nomi) aytasiz.\nHar bir yangi so'z oldingi so'zning oxirgi harfi bilan boshlanishi kerak.\nsh, ch, o' va g' bitta harf hisoblanadi: masalan \"qush\" dan keyin \"sh\" bilan boshlanadigan so'z kerak (\"shahar\"), \"tog'\" dan keyin \"g'\" bilan (\"g'isht\").\nBir so'zni ikki marta aytib bo'lmaydi.\nKompyuter 450 dan ortiq o'zbekcha otdan iborat ro'yxatdan foydalanadi. Sizning so'zingiz ro'yxatda bo'lmasa ham qabul qilinadi (agar u to'g'ri harf bilan boshlansa, ishlatilmagan bo'lsa va kamida 2 harfli bo'lsa) — halol o'ynang!\nHar yurish uchun 30 soniya. Vaqt tugasa yoki \"Taslim\" bossangiz — yutqazasiz. Kompyuter so'z topa olmasa — siz yutasiz.\nYozish: ekrandagi klaviatura yoki kompyuter klaviaturasi, Enter — yuborish.",
  start(root, ctx) {
    const RAW = `
ayiq anor asal arava ari ariq avtobus aka ayvon atirgul apelsin anjir archa ajdaho alifbo ark aravakash ahvol aql arqon arslon aeroport
bola bog' bulut baliq bino burgut bodring behi bayram bozor buloq bug'doy beshik bilak barmoq bulbul buvi bobo banan bel bosh bayroq bo'ri bodom barg bekat bilim bahor
daryo dengiz daraxt deraza devor do'st dala dars daftar dehqon dori doska dasturxon duradgor dutor dovul dazmol dalil dunyo
echki eshik eshak el ertak etik elak elchi ekin ehtiyoj eman egar
farzand fasl fan futbol fikr fermer fabrika foyda fazo fil fonar fasol
gul gilam gilos gap gavda gazeta go'sht guruch gugurt giyoh gumbaz gavhar
hayvon havo hovli hikoya hunar hafta hamyon hasharot hosil hujjat hurmat hokim hovuz haykal hayot hazil
ilon igna ip iz it ish ism ishchi imorat iqlim inson ilm ixtiro iroda issiqlik
jo'ja jon joy jang javob jadval jiyan jurnal jamoa javon jo'xori jumla jo'mrak jazo jasorat
kitob kalit kun kecha kema kiyim ko'l ko'cha kuchuk kartoshka karam kamalak kaptar kiyik kosa kurak kuz kelin kumush kalla ko'z ko'prik kompyuter kino kursi
limon lola lagan laylak loy lab lavlagi lochin lug'at lampa likopcha
mushuk maktab mashina meva muz mehmon maydon masjid mayiz moy mix mato mosh maymun muallim mehnat mo'yna mevazor marvarid minora
non nok nay nabira narvon nur nuqta nom novda nevara nasl
ota ona olma ot oy osmon oyna oltin olov ovqat orol oila oshpaz osh olcha orzu ombor ohu oqshom ovoz ozuqa
pichoq piyola palov paxta poyezd pul parda pista piyoz pochta parrak pashsha panjara poytaxt poyabzal paypoq peshona
qalam qor quyosh qush qovun quyon qishloq qiz qo'l qosh qoshiq qozon qanot qayiq qamish qamchi qasr qand qalpoq qarag'ay qovoq qulupnay qurt qum qor qafas
rasm rang ruchka ro'mol rassom raqam rahbar radio ruh rayhon rubob
suv sut sabzi sigir soat sandiq sariyog' sabr sahro savol sevgi sinf sirka somsa stol stul sumka supurgi sichqon sovun sabo sopol saroy sovg'a sport
tog' tosh tuya tulki tovuq tarvuz tuxum tish til tun temir teatr telefon tandir taom tok to'p tugma tuz tushlik tuproq tirnoq tikan
uy uzum un ustoz ustara uchuvchi uka ulov uzuk urug' usta ummon ufq uloq
vaqt vatan vazifa viloyat velosiped vodiy vazir vagon voqea
xat xona xalq xarita xazina xo'roz xurmo xalta xamir xotira xodim xonanda xabar xiyobon xayol
yer yo'l yulduz yomg'ir yoz yigit yel yong'oq yurak yuz yostiq yashik yaproq yog' yoqut yelka yangilik yoy
zamin zar zebra zina zavod zanjir zilzila zumrad zaytun zargar
o'rik o'rmon o'tin o'q o'roq o'yin o'quvchi o'qituvchi o'rdak o'tloq o'choq o'g'il o'lka o'simlik
g'isht g'oz g'alla g'or g'uncha g'ildirak g'alaba g'oya g'azal g'ilof g'alvir g'ayrat
shahar shamol sher shakar sham shaftoli sharf shoir sholi shisha shippak shudring shim shox shifokor shalola sharshara shkaf shovqin
choy choynak chumoli chiroq chelak chaqmoq chang chana chinor cho'pon chumchuq chaqaloq chegara chopon cho'l chorraha chivin chiziq
`;
    const norm = s => s.toLowerCase().trim().replace(/[ʻʼ’‘`´]/g, "'");
    const LIST = [...new Set(RAW.split(/\s+/).map(norm).filter(Boolean))];
    const LISTSET = new Set(LIST);
    const firstTok = w => (/^(sh|ch|o'|g')/.exec(w) || [w[0]])[0];
    const lastTok = w => {
      const m = /(sh|ch|o'|g')$/.exec(w);
      if (m) return m[0];
      const c = w[w.length - 1];
      return c;
    };
    const TURN = 30;
    let used, need, chain, turn, over, left, playerCount, gid = 0;

    const info = U.el('div', { class: 'row', style: 'gap:16px' });
    const need$ = U.el('div', { style: 'font-size:20px;text-align:center' });
    const log = U.el('div', { style: 'width:100%;max-width:520px;height:220px;overflow-y:auto;background:#181c2f;border:1px solid #2f3555;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px' });
    const input = U.el('input', { type: 'text', placeholder: "So'zingizni yozing…", autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', style: 'flex:1;min-width:0;font-size:18px' });
    const send = U.el('button', { class: 'btn primary', text: 'Yuborish', onclick: submit });
    const giveUp = U.el('button', { class: 'btn', text: '🏳 Taslim', onclick: () => end(false, 'Siz taslim bo\'ldingiz.') });
    const newB = U.el('button', { class: 'btn', text: "Yangi o'yin", onclick: reset });
    const msg = U.el('div', { style: 'min-height:22px;color:#ff6b6b;text-align:center' });
    const kb = U.el('div', { style: 'display:flex;flex-direction:column;gap:5px;width:100%;max-width:560px' });
    root.append(info, need$, log, U.el('div', { style: 'display:flex;gap:8px;width:100%;max-width:520px' }, [input, send]), msg, kb, U.el('div', { class: 'row' }, [giveUp, newB]));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });

    const ROWS = [['q', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', "o'"], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "g'"], ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'sh', 'ch', '⌫']];
    for (const r of ROWS) {
      const row = U.el('div', { style: 'display:flex;gap:4px;justify-content:center' });
      for (const k of r) row.append(U.el('button', { class: 'btn', style: 'flex:1;min-width:0;max-width:50px;padding:10px 0;justify-content:center;font-size:16px', text: k, onclick: () => {
        if (over) return;
        if (k === '⌫') input.value = input.value.slice(0, -1); else input.value += k;
      } }));
      kb.append(row);
    }

    function addLog(who, w) {
      const me = who === 'me';
      const t = lastTok(w);
      const body = U.el('span', {}, [w.slice(0, w.length - t.length), U.el('b', { style: 'color:#ffb547', text: t })]);
      log.append(U.el('div', { style: `align-self:${me ? 'flex-end' : 'flex-start'};background:${me ? '#2c387d' : '#22273f'};padding:6px 12px;border-radius:12px;max-width:80%` }, [U.el('span', { class: 'muted', style: 'font-size:12px', text: me ? 'Siz: ' : '🤖 ' }), body]));
      log.scrollTop = log.scrollHeight;
    }
    function reset() {
      gid++; used = new Set(); chain = []; over = false; playerCount = 0; log.innerHTML = ''; msg.textContent = ''; input.value = '';
      // computer starts with a random word
      const w = U.pick(LIST.filter(x => LIST.some(y => y !== x && firstTok(y) === lastTok(x))));
      play('ai', w);
    }
    function play(who, w) {
      used.add(w); chain.push(w); addLog(who, w);
      need = lastTok(w);
      turn = who === 'ai' ? 'me' : 'ai';
      left = TURN; render();
      if (turn === 'ai') { const g = gid; ctx.after(() => { if (g === gid) aiMove(); }, 700); }
      else input.focus({ preventScroll: true });
    }
    function aiMove() {
      if (over) return;
      const opts = LIST.filter(w => !used.has(w) && firstTok(w) === need);
      if (!opts.length) return end(true, `Kompyuter "${need.toUpperCase()}" harfiga so'z topa olmadi!`);
      // prefer words whose ending gives the player fewer list options (a bit tricky, but not perfect)
      const scored = opts.map(w => ({ w, s: LIST.filter(x => !used.has(x) && x !== w && firstTok(x) === lastTok(w)).length + Math.random() * 6 }));
      scored.sort((a, b) => a.s - b.s);
      const pick = Math.random() < 0.5 ? scored[0].w : U.pick(scored).w;
      play('ai', pick);
    }
    function submit() {
      if (over || turn !== 'me') return;
      const w = norm(input.value).replace(/\s+/g, '');
      msg.textContent = '';
      if (w.length < 2) { msg.textContent = "So'z kamida 2 harfdan iborat bo'lsin."; return; }
      if (!/^[a-z']+$/.test(w) || w.startsWith("'") || /''/.test(w)) { msg.textContent = 'Faqat lotin harflaridan foydalaning.'; return; }
      if (/w|c(?!h)/.test(w)) { msg.textContent = "O'zbek lotin alifbosida bunday yozuv yo'q (w, alohida c)."; return; }
      if (firstTok(w) !== need) { msg.textContent = `So'z "${need.toUpperCase()}" harfi bilan boshlanishi kerak.`; return; }
      if (used.has(w)) { msg.textContent = "Bu so'z allaqachon aytilgan!"; return; }
      input.value = ''; playerCount++;
      if (!LISTSET.has(w)) msg.innerHTML = '<span style="color:#9aa0c3">(Bu so\'z ro\'yxatda yo\'q, lekin qabul qilindi)</span>';
      play('me', w);
    }
    function end(win, why) {
      if (over) return;
      over = true;
      if (win) U.best('word-chain', playerCount);
      render();
      ctx.status(win ? `${why} Siz yutdingiz! 🎉 (${playerCount} ta so'z)` : `${why} Yutqazdingiz. (${playerCount} ta so'z)`);
    }
    function render() {
      info.innerHTML = '';
      info.append(U.el('span', { text: `Sizning so'zlaringiz: ${playerCount}` }), U.el('span', { text: `⏱ ${Math.ceil(left)}` }), U.el('span', { class: 'muted', text: `Rekord (g'alaba): ${U.best('word-chain') ?? 0}` }));
      need$.innerHTML = '';
      if (!over) need$.append(turn === 'me' ? 'Sizning navbatingiz — harf: ' : 'Kompyuter o\'ylayapti… harf: ', U.el('b', { style: 'color:#ffb547;font-size:26px', text: need.toUpperCase() }));
      if (!over) ctx.status(turn === 'me' ? `"${need.toUpperCase()}" bilan boshlanadigan so'z yozing` : 'Kompyuter navbati');
    }
    ctx.every(() => {
      if (over || turn !== 'me') return;
      left -= 1;
      if (left <= 0) { left = 0; end(false, 'Vaqt tugadi.'); return; }
      info.children[1].textContent = `⏱ ${Math.ceil(left)}`;
      info.children[1].style.color = left <= 5 ? '#ff6b6b' : '';
    }, 1000);
    reset();
  },
});
