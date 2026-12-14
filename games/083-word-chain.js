GAMES.register({
  n: 83,
  id: 'word-chain',
  name: "So'z zanjiri",
  cat: 'aql',
  icon: 'gi:crossed-chains',
  players: '1 kishi',
  desc: "Kompyuter bilan navbatma-navbat so'z ayting: oldingi so'zning oxirgi harfidan boshlang.",
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="word-chain-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14254a"/><stop offset="1" stop-color="#0d1024"/></linearGradient>
<linearGradient id="word-chain-me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5bc4"/><stop offset="1" stop-color="#2c387d"/></linearGradient>
<linearGradient id="word-chain-ai" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e3a6b"/><stop offset="1" stop-color="#1e2443"/></linearGradient>
<linearGradient id="word-chain-link" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2a8"/><stop offset="1" stop-color="#c9822a"/></linearGradient>
</defs>
<rect width="320" height="200" fill="url(#word-chain-bg)"/>
<g fill="none" stroke="url(#word-chain-link)" stroke-width="7">
<rect x="96" y="56" width="40" height="22" rx="11" transform="rotate(30 116 67)"/>
<rect x="120" y="72" width="40" height="22" rx="11" transform="rotate(-25 140 83)"/>
<rect x="166" y="104" width="40" height="22" rx="11" transform="rotate(35 186 115)"/>
<rect x="190" y="120" width="40" height="22" rx="11" transform="rotate(-20 210 131)"/>
</g>
<g font-family="Arial,sans-serif" font-weight="800" font-size="18">
<g transform="translate(22 24)"><path d="M0 12a12 12 0 0 1 12-12h70a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H24l-12 10v-10a12 12 0 0 1-12-12Z" fill="url(#word-chain-ai)" stroke="#3a4374"/><text x="14" y="27" fill="#eef0fb">ana<tspan fill="#ffb547">r</tspan></text></g>
<g transform="translate(150 62)"><path d="M0 12a12 12 0 0 1 12-12h90a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H24l-12 10v-10a12 12 0 0 1-12-12Z" fill="url(#word-chain-me)"/><text x="14" y="27" fill="#fff"><tspan fill="#ffb547">r</tspan>ass<tspan fill="#ffb547">om</tspan></text></g>
<g transform="translate(60 132)"><path d="M0 12a12 12 0 0 1 12-12h82a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H24l-12 10v-10a12 12 0 0 1-12-12Z" fill="url(#word-chain-ai)" stroke="#3a4374"/><text x="14" y="27" fill="#eef0fb"><tspan fill="#ffb547">m</tspan>ushu<tspan fill="#ffb547">k</tspan></text></g>
</g>
<g transform="translate(262 150)"><circle r="24" fill="#ffb547"/><circle r="24" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="100 51" transform="rotate(-90)"/><text y="9" text-anchor="middle" font-family="Arial" font-weight="900" font-size="26" fill="#241703">K</text></g>
</svg>`,
  rules: "Siz va kompyuter navbatma-navbat ot (narsa nomi) aytasiz.\nHar bir yangi so'z oldingi so'zning oxirgi harfi bilan boshlanishi kerak — kerakli harf katta qilib ko'rsatiladi.\nsh, ch, o' va g' bitta harf hisoblanadi: «qush» dan keyin «sh» bilan boshlanadigan so'z kerak («shahar»), «tog'» dan keyin «g'» bilan («g'isht»).\nBir so'zni ikki marta aytib bo'lmaydi.\nKompyuter 450 dan ortiq o'zbekcha otdan foydalanadi. Sizning so'zingiz ro'yxatda bo'lmasa ham qabul qilinadi (to'g'ri harf bilan boshlansa, ishlatilmagan bo'lsa va kamida 2 harfli bo'lsa) — halol o'ynang!\nHar yurish uchun 30 soniya. Vaqt tugasa yoki «Taslim» bossangiz — yutqazasiz. Kompyuter so'z topa olmasa — siz yutasiz.\nYozish: ekrandagi klaviatura (o', g', sh, ch tugmalari bor) yoki kompyuter klaviaturasi; Enter — yuborish.\nRekord — g'alaba qilgan o'yindagi eng ko'p so'zlaringiz soni.\nO'yin oxirida o'rtacha javob vaqtingiz, eng uzun so'zingiz va (yutqazsangiz) aytish mumkin bo'lgan so'zga misol ko'rsatiladi. Enter — yangi o'yin.",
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
    const lastTok = w => { const m = /(sh|ch|o'|g')$/.exec(w); return m ? m[0] : w[w.length - 1]; };
    const TURN = 30;
    const CSS = `
.wc-need{display:flex;flex-direction:row!important;align-items:center;gap:14px;justify-content:center;padding:14px 16px}
.wc-letter{min-width:74px;height:74px;padding:0 12px;display:grid;place-items:center;border-radius:20px;font-size:42px;font-weight:900;text-transform:uppercase;background:linear-gradient(180deg,#ffc56b,var(--accent));color:#241703;box-shadow:0 8px 22px rgba(255,181,71,.35),inset 0 1px 0 rgba(255,255,255,.5);animation:qkP .35s var(--ease)}
.wc-letter.ai{background:linear-gradient(180deg,#71e0b8,var(--good));box-shadow:0 8px 22px rgba(90,209,166,.3)}
.wc-who{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left}
.wc-who b{font-size:18px}
.wc-log{width:100%;max-width:560px;height:230px;overflow-y:auto;padding:12px;border-radius:18px;background:var(--bg2);border:1px solid var(--line);display:flex;flex-direction:column;gap:7px;scroll-behavior:smooth}
.wc-msg{max-width:80%;padding:7px 13px;border-radius:16px;font-size:16px;line-height:1.3;animation:qkP .25s var(--ease)}
.wc-msg small{display:block;font-size:11px;color:var(--muted);font-weight:700;margin-bottom:1px}
.wc-msg.me{align-self:flex-end;background:linear-gradient(180deg,#34428f,#2c387d);border-bottom-right-radius:5px}
.wc-msg.ai{align-self:flex-start;background:var(--panel2);border:1px solid var(--line);border-bottom-left-radius:5px}
.wc-msg .end{color:var(--accent);font-weight:900}
.wc-msg .off{font-size:11px;color:var(--dim)}
.wc-typing{align-self:flex-start;color:var(--muted);font-size:14px;padding:4px 10px}
.wc-typing i{display:inline-block;width:6px;height:6px;margin:0 1px;border-radius:50%;background:var(--muted);animation:wcDot 1s infinite}
.wc-typing i:nth-child(2){animation-delay:.15s}.wc-typing i:nth-child(3){animation-delay:.3s}
@keyframes wcDot{50%{transform:translateY(-4px);opacity:.4}}
.wc-in{display:flex;gap:8px;width:100%;max-width:560px}
.wc-in input{flex:1;min-width:0;font-size:18px!important;min-height:46px!important}
.wc-err{min-height:20px;font-size:14px;font-weight:600;color:var(--bad);text-align:center}
.wc-err.info{color:var(--muted)}
.wc-kb .key{font-size:15px;padding:0 2px;touch-action:manipulation}
.wc-kb .key.sp{color:#ffe2b0}
@media (max-width:640px){.wc-log{height:170px}.wc-letter{min-width:60px;height:60px;font-size:34px}}`;
    // ---- UI kit (local to this game): cards, start screen, countdown, feedback, summary ----
    const K = (css => {
      root.append(U.el('style', { text: `
.qk-card{position:relative;width:100%;max-width:520px;padding:20px 18px;border-radius:22px;background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.05),transparent 60%),linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;transition:border-color .2s,box-shadow .2s}
.qk-card.good{border-color:var(--good);box-shadow:0 0 0 3px rgba(90,209,166,.22),var(--sh-2)}
.qk-card.bad{border-color:var(--bad);box-shadow:0 0 0 3px rgba(255,107,107,.22),var(--sh-2)}
.qk-lbl{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.qk-ic{font-size:54px;line-height:1;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45));color:var(--accent);display:grid;place-items:center;width:84px;height:84px;border-radius:26px;background:radial-gradient(circle at 35% 30%,rgba(255,181,71,.22),rgba(255,181,71,.05) 70%);border:1px solid rgba(255,181,71,.25)}
.qk-ic.good{color:var(--good);background:radial-gradient(circle at 35% 30%,rgba(90,209,166,.25),rgba(90,209,166,.05) 70%);border-color:rgba(90,209,166,.3)}
.qk-ic.bad{color:var(--bad);background:radial-gradient(circle at 35% 30%,rgba(255,107,107,.22),rgba(255,107,107,.05) 70%);border-color:rgba(255,107,107,.3)}
.qk-ic .icon{width:52px;height:52px}
.btn .icon,.key .icon,.choice .icon{vertical-align:-.15em}
.qk-sl{display:inline-flex;align-items:center;gap:4px}.qk-sl .icon{opacity:.75;font-size:1.05em}
.qk-h{margin:0;font-size:clamp(22px,4vw,28px);letter-spacing:-.02em;line-height:1.2}
.qk-p{margin:0;color:var(--muted);max-width:400px;font-size:15px;line-height:1.5}
.qk-kb{font-size:12px;color:var(--dim)}
.qk-kb kbd{font:600 11px var(--mono);padding:1px 6px;border-radius:5px;border:1px solid var(--line2);border-bottom-width:2px;background:var(--bg2);color:var(--muted)}
.qk-float{position:absolute;left:50%;top:28%;z-index:3;font-size:30px;font-weight:850;color:var(--good);pointer-events:none;white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.6);animation:qkF .9s var(--ease) forwards}
.qk-float.bad{color:var(--bad)}
@keyframes qkF{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}25%{opacity:1;transform:translate(-50%,-8px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-56px) scale(1)}}
.qk-cd{font-size:110px;font-weight:850;line-height:1;color:var(--accent);text-shadow:0 8px 30px rgba(255,181,71,.35);animation:qkC .75s var(--ease) both;font-variant-numeric:tabular-nums}
@keyframes qkC{0%{opacity:0;transform:scale(1.9)}35%{opacity:1;transform:scale(1)}100%{opacity:.2;transform:scale(.85)}}
.qk-pop{animation:qkP .32s var(--ease)}
@keyframes qkP{40%{transform:scale(1.07)}}
.qk-dots{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;align-items:center;min-height:14px}
.qk-dots i{width:11px;height:11px;border-radius:50%;background:var(--bg2);border:1.5px solid var(--line2);transition:all .25s var(--ease)}
.qk-dots i.cur{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,181,71,.25);transform:scale(1.25)}
.qk-dots i.ok{background:var(--good);border-color:var(--good)}
.qk-dots i.no{background:var(--bad);border-color:var(--bad)}
.qk-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px;width:100%}
.qk-stat{padding:10px 6px;border-radius:14px;background:var(--bg2);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:2px}
.qk-stat b{font-size:24px;line-height:1.1;font-variant-numeric:tabular-nums}
.qk-stat small{font-size:12px;color:var(--muted);font-weight:600}
.qk-stat.good b{color:var(--good)}.qk-stat.acc b{color:var(--accent)}.qk-stat.bad b{color:var(--bad)}
.qk-miss{width:100%;display:flex;flex-direction:column;gap:6px;text-align:left;max-height:240px;overflow:auto}
.qk-miss h4{margin:4px 0 0;font-size:13px;color:var(--muted);font-weight:700}
.qk-miss div{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px;padding:8px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--line);font-size:14px}
.qk-miss .q{flex:1 1 150px;font-weight:600}
.qk-miss s{color:#ff9a9a}.qk-miss em{font-style:normal;color:var(--good);font-weight:700}
.qk-ch .choice{position:relative;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.25;-webkit-tap-highlight-color:transparent}
.qk-ch .choice .qk-k{position:absolute;left:9px;top:6px;font-size:11px;font-weight:700;color:var(--dim)}
.qk-ch .choice.good .qk-k,.qk-ch .choice.bad .qk-k{color:rgba(255,255,255,.7)}
.qk-ch .choice:disabled{cursor:default}
.qk-ch .choice:disabled:hover{transform:none}
.qk-ch .choice:disabled:not(.good):not(.bad){opacity:.5;border-color:var(--line)}
.qk-disp{min-width:180px;max-width:100%;min-height:60px;padding:6px 18px;border-radius:16px;background:var(--bg2);border:2px solid var(--line2);font-size:34px;font-weight:800;letter-spacing:.04em;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums;transition:border-color .15s,box-shadow .15s;word-break:break-all}
.qk-disp.on{border-color:var(--accent);box-shadow:var(--sh-glow)}
.qk-disp.good{border-color:var(--good);box-shadow:0 0 0 3px rgba(90,209,166,.25)}
.qk-disp.bad{border-color:var(--bad);box-shadow:0 0 0 3px rgba(255,107,107,.25)}
.qk-disp.on::after{content:"";width:3px;height:.9em;margin-left:3px;border-radius:2px;background:var(--accent);animation:qkB 1s steps(1) infinite}
@keyframes qkB{50%{opacity:0}}
.qk-pad{max-width:290px}
.qk-pad .key{max-width:none;min-height:54px;font-size:22px;touch-action:manipulation}
.qk-pad .key.ok{background:linear-gradient(180deg,#ffc56b,var(--accent));color:#241703;border-color:#c98a2a;font-size:18px}
.qk-pad .key.del{font-size:20px;color:var(--muted)}
.qk-pad .key:disabled{opacity:.35;cursor:default}
.qk-sb .score{min-width:84px}
@media (hover:none){.qk-ch .choice .qk-k,.qk-kb{display:none}}
@media (max-width:640px){.qk-sb{gap:6px;width:100%;flex-wrap:nowrap}.qk-sb .score{min-width:0;flex:1 1 0;padding:6px 2px;border-radius:12px}.qk-sb .score b{font-size:19px}.qk-sb .score small{font-size:11px;gap:4px;white-space:nowrap}.qk-card{padding:16px 12px;border-radius:20px}.qk-cd{font-size:92px}.qk-pad .key{min-height:48px}}
` + css }));
      let epoch = 0;
      const k = {
        cancel() { epoch++; },
        // run fn after ms unless K.cancel() was called in between
        later(fn, ms) { const e = epoch; return ctx.after(() => { if (e === epoch) fn(); }, ms); },
        // icon name ('gi:..'/'lu:..') or plain text -> node
        ic(name, o = {}) { return typeof name === 'string' && /^(gi|lu):/.test(name) ? U.icon(name, o) : document.createTextNode(name == null ? '' : String(name)); },
        // label with leading icon: K.lab('lu:play', ' Boshlash')
        lab(name, text, o) { return [k.ic(name, o), text]; },
        // scoreboard label with icon
        sl(name, text) { return U.el('span', { class: 'qk-sl' }, [U.icon(name), text]); },
        card(cls = '', kids = []) { return U.el('div', { class: 'qk-card ' + cls }, kids); },
        float(parent, text, bad) { const f = U.el('div', { class: 'qk-float' + (bad ? ' bad' : ''), text }); parent.append(f); ctx.after(() => f.remove(), 950); },
        flash(el, cls) { el.classList.remove('good', 'bad', 'shake', 'qk-pop'); void el.offsetWidth; if (cls) el.classList.add(cls, cls === 'bad' ? 'shake' : 'qk-pop'); },
        dots(n) { const d = U.el('div', { class: 'qk-dots' }); d.set = (res, cur) => { d.innerHTML = ''; for (let i = 0; i < n; i++) d.append(U.el('i', { class: res[i] === true ? 'ok' : res[i] === false ? 'no' : i === cur ? 'cur' : '' })); }; d.set([], -1); return d; },
        bar() { const b = U.el('div', { class: 'bar' }, [U.el('i')]); b.set = f => { f = Math.max(0, Math.min(1, f)); b.firstChild.style.width = f * 100 + '%'; b.classList.toggle('warn', f < .25); }; b.set(1); return b; },
        intro(box, o) {
          box.className = 'qk-card ' + (o.cls || ''); box.innerHTML = '';
          box.append(U.el('div', { class: 'qk-ic ' + (o.iconCls || '') }, [k.ic(o.icon || 'lu:target')]), U.el('h2', { class: 'qk-h', text: o.title || 'Tayyormisiz?' }), o.text ? U.el('p', { class: 'qk-p', text: o.text }) : '',
            U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); o.onStart(); } }, o.button || k.lab('lu:play', ' Boshlash')),
            U.el('div', { class: 'qk-kb', html: o.kb || '<kbd>Enter</kbd> — boshlash' }));
        },
        countdown(box, done) {
          const e = epoch; let n = 3;
          const step = () => { if (e !== epoch) return; if (!n) return done(); box.innerHTML = ''; box.append(U.el('div', { class: 'qk-cd', text: n })); ctx.sound('tick'); n--; ctx.after(step, 700); };
          box.className = 'qk-card ' + (box.dataset.cls || ''); step();
        },
        summary(box, o) {
          box.className = 'qk-card qk-sum ' + (o.cls || ''); box.innerHTML = '';
          box.append(U.el('div', { class: 'qk-ic pop ' + (o.iconCls || '') }, [k.ic(o.icon)]), U.el('h2', { class: 'qk-h', text: o.title }), o.text ? U.el('p', { class: 'qk-p', text: o.text }) : '');
          if (o.stats) box.append(U.el('div', { class: 'qk-stats' }, o.stats.map(([l, v, c]) => U.el('div', { class: 'qk-stat ' + (c || '') }, [U.el('b', { text: v }), U.el('small', { text: l })]))));
          if (o.miss && o.miss.length) box.append(U.el('div', { class: 'qk-miss' }, [U.el('h4', { text: o.missTitle || 'Xatolar ustida ishlash' }),
            ...o.miss.map(([q, y, r]) => U.el('div', {}, [U.el('span', { class: 'q' }, [q]), y != null ? U.el('s', { text: y }) : '', U.el('em', { text: '✓ ' + r })]))]));
          if (o.again) box.append(U.el('button', { class: 'btn primary lg', onclick: e => { e.currentTarget.blur(); o.again(); } }, o.againText || k.lab('lu:rotate-ccw', ' Qayta o\'ynash')), U.el('div', { class: 'qk-kb', html: '<kbd>Enter</kbd> — qayta o\'ynash' }));
        },
        // U.best wrapper: returns {best, isNew} and toasts on a new record
        record(id, score, higher = true) {
          const old = U.best(id); const best = U.best(id, score, higher);
          const isNew = old == null ? (higher ? score > 0 : true) : (higher ? score > old : score < old);
          if (isNew) ctx.toast('Yangi rekord!');
          return { best, isNew, old };
        },
        choices(list, pick, cls = '') {
          const c = U.el('div', { class: 'choices qk-ch ' + cls });
          list.forEach((t, i) => c.append(U.el('button', { class: 'choice', onclick: e => { e.currentTarget.blur(); pick(i, e.currentTarget); } }, [U.el('span', { class: 'qk-k', text: i + 1 }), U.el('span', { class: 'qk-t', text: t })])));
          return c;
        },
        reveal(c, right, picked) { [...c.children].forEach((b, i) => { b.disabled = true; if (i === right) k.flash(b, 'good'); else if (i === picked) k.flash(b, 'bad'); }); },
        pad(onKey) {
          const p = U.el('div', { class: 'kbd-pad qk-pad' });
          [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['⌫', '0', 'OK']].forEach(r => p.append(U.el('div', { class: 'krow' }, r.map(x =>
            U.el('button', { class: 'key' + (x === 'OK' ? ' ok' : x === '⌫' ? ' del' : ''), 'aria-label': x === '⌫' ? 'O\'chirish' : x, onclick: e => { e.currentTarget.blur(); onKey(x); } }, x === 'OK' ? k.lab('lu:check', ' OK') : x === '⌫' ? [U.icon('lu:delete')] : x)))));
          return p;
        },
      };
      return k;
    })(CSS);

    let used, need, chain, turn, over, left, playerCount, tickAt, turnEnd = 0, turnT0 = 0, myTimes = [];
    const coarse = matchMedia('(pointer:coarse)').matches;
    const giveUp = U.el('button', { class: 'btn sm', onclick: () => end(false, 'Siz taslim bo\'ldingiz.') }, K.lab('lu:flag', ' Taslim'));
    const sb = U.scoreboard(); sb.classList.add('qk-sb');
    const bar = K.bar();
    const letter = U.el('div', { class: 'wc-letter' });
    const whoEl = U.el('div', { class: 'wc-who' });
    const needCard = K.card('wc-need', [letter, whoEl]);
    const log = U.el('div', { class: 'wc-log' });
    const input = U.el('input', { type: 'text', placeholder: "So'zingizni yozing…", autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send' });
    const send = U.el('button', { class: 'btn primary', onclick: submit }, K.lab('lu:send', ' Yuborish'));
    const err = U.el('div', { class: 'wc-err' });
    const kb = U.el('div', { class: 'kbd-pad wc-kb' });
    const newB = U.el('button', { class: 'btn primary lg', onclick: () => reset() }, K.lab('lu:rotate-ccw', " Yangi o'yin"));
    root.append(U.el('div', { class: 'toolbar' }, [giveUp, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, K.lab('lu:rotate-ccw', " Yangi o'yin"))]), sb, bar, needCard, log, U.el('div', { class: 'wc-in' }, [input, send]), err, kb, newB);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    ctx.on(window, 'keydown', e => { if (e.key === 'Enter' && over && document.activeElement !== input) { e.preventDefault(); reset(); } });

    const ROWS = [['q', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', "o'"], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "g'"], ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'sh', 'ch', '⌫']];
    for (const r of ROWS) kb.append(U.el('div', { class: 'krow' }, r.map(k => U.el('button', { class: 'key' + (k.length > 1 ? ' sp' : ''), 'aria-label': k === '⌫' ? "O'chirish" : k, text: k, onclick: e => {
      e.currentTarget.blur();
      if (over || turn !== 'me') return;
      if (k === '⌫') input.value = input.value.slice(0, -1); else input.value += k;
      ctx.sound('click');
    } }))));

    function addLog(who, w) {
      const t = lastTok(w);
      log.querySelector('.wc-typing')?.remove();
      log.append(U.el('div', { class: 'wc-msg ' + who }, [U.el('small', {}, who === 'me' ? K.lab('lu:user', ' Siz') : K.lab('lu:bot', ' Kompyuter')), w.slice(0, w.length - t.length), U.el('span', { class: 'end', text: t }),
        who === 'me' && !LISTSET.has(w) ? U.el('span', { class: 'off', text: ' (ro\'yxatda yo\'q)' }) : '']));
      log.scrollTop = log.scrollHeight;
    }
    function reset() {
      K.cancel(); used = new Set(); chain = []; over = false; playerCount = 0; myTimes = []; log.innerHTML = ''; err.textContent = ''; input.value = '';
      input.disabled = false; send.disabled = false; giveUp.disabled = false; newB.style.display = 'none';
      const w = U.pick(LIST.filter(x => LIST.some(y => y !== x && firstTok(y) === lastTok(x))));
      play('ai', w);
    }
    function play(who, w) {
      used.add(w); chain.push(w); addLog(who, w);
      need = lastTok(w);
      turn = who === 'ai' ? 'me' : 'ai';
      left = TURN; tickAt = 5; turnT0 = performance.now(); turnEnd = turnT0 + TURN * 1000; render();
      if (turn === 'ai') {
        log.append(U.el('div', { class: 'wc-typing', html: U.iconSVG('lu:bot') + ' o\'ylayapti <i></i><i></i><i></i>' })); log.scrollTop = log.scrollHeight;
        K.later(aiMove, U.randInt(700, 1300));
      } else { ctx.sound('pop'); if (!coarse) input.focus({ preventScroll: true }); }
    }
    function aiMove() {
      if (over) return;
      const opts = LIST.filter(w => !used.has(w) && firstTok(w) === need);
      if (!opts.length) { log.querySelector('.wc-typing')?.remove(); return end(true, `Kompyuter «${need.toUpperCase()}» harfiga so'z topa olmadi!`); }
      const scored = opts.map(w => ({ w, s: LIST.filter(x => !used.has(x) && x !== w && firstTok(x) === lastTok(w)).length + Math.random() * 6 }));
      scored.sort((a, b) => a.s - b.s);
      play('ai', Math.random() < 0.5 ? scored[0].w : U.pick(scored).w);
    }
    function bad(t) { err.className = 'wc-err'; err.textContent = t; ctx.sound('error'); K.flash(input, 'bad'); }
    function submit() {
      if (over || turn !== 'me') return;
      const w = norm(input.value).replace(/\s+/g, '');
      err.textContent = '';
      if (w.length < 2) return bad("So'z kamida 2 harfdan iborat bo'lsin.");
      if (!/^[a-z']+$/.test(w) || w.startsWith("'") || /''/.test(w)) return bad('Faqat lotin harflaridan foydalaning.');
      if (/w|c(?!h)/.test(w)) return bad("O'zbek lotin alifbosida bunday yozuv yo'q (w yoki alohida c).");
      if (firstTok(w) !== need) return bad(`So'z «${need.toUpperCase()}» harfi bilan boshlanishi kerak.`);
      if (used.has(w)) return bad("Bu so'z allaqachon aytilgan!");
      input.value = ''; playerCount++; myTimes.push(performance.now() - turnT0);
      if (!LISTSET.has(w)) { err.className = 'wc-err info'; err.textContent = "Bu so'z ro'yxatda yo'q, lekin qabul qilindi"; }
      ctx.sound('coin'); K.float(needCard, '+1');
      play('me', w);
    }
    function end(win, why) {
      if (over) return;
      over = true; K.cancel();
      input.disabled = true; send.disabled = true; giveUp.disabled = true; newB.style.display = '';
      const avg = myTimes.length ? ` · o'rtacha javob ${(myTimes.reduce((a, b) => a + b, 0) / myTimes.length / 1000).toFixed(1)} s` : '';
      const longest = chain.filter((_, i) => i % 2 === 1).sort((a, b) => b.length - a.length)[0];
      const extra = `${playerCount} ta so'z${avg}${longest ? ` · eng uzuni: ${longest.toUpperCase()}` : ''}`;
      if (win) { const rec = K.record('word-chain', playerCount); render(); ctx.win(`${why} Siz yutdingiz! (${extra}${rec.isNew ? ', rekord!' : ''})`); }
      else { render(); const hint = LIST.find(w => !used.has(w) && firstTok(w) === need); ctx.lose(`${why} Yutqazdingiz. (${extra})${hint && turn === 'me' ? ` Masalan: «${hint}» deyish mumkin edi.` : ''}`); }
    }
    function render() {
      sb.set([
        { label: 'So\'zlaringiz', value: playerCount },
        { label: K.sl('lu:link', ' Zanjir'), value: chain.length },
        { label: K.sl('lu:timer', ' Vaqt'), value: turn === 'me' && !over ? Math.ceil(left) : '—', cls: !over && turn === 'me' && left <= 10 ? 'p4' : '', active: !over && turn === 'me' && left <= 10 },
        { label: K.sl('lu:trophy', ' Rekord'), value: U.best('word-chain') ?? 0, cls: 'best' },
      ]);
      bar.set(turn === 'me' && !over ? left / TURN : 1);
      bar.style.opacity = turn === 'me' && !over ? '1' : '.35';
      letter.textContent = need ? need : '?';
      letter.className = 'wc-letter' + (turn === 'ai' ? ' ai' : '');
      whoEl.innerHTML = '';
      if (over) whoEl.append(U.el('span', { class: 'qk-lbl', text: 'O\'yin tugadi' }), U.el('b', { text: `Zanjir: ${chain.length} ta so'z` }));
      else if (turn === 'me') whoEl.append(U.el('span', { class: 'qk-lbl', text: 'Sizning navbatingiz' }), U.el('b', { text: `«${need.toUpperCase()}» bilan so'z yozing` }));
      else whoEl.append(U.el('span', { class: 'qk-lbl', text: 'Kompyuter navbati' }), U.el('b', { text: 'O\'ylayapti…' }));
      if (!over) ctx.status(turn === 'me' ? `«${need.toUpperCase()}» bilan boshlanadigan so'z yozing` : 'Kompyuter navbati');
    }
    ctx.every(() => {
      if (over || turn !== 'me') return;
      left = Math.max(0, (turnEnd - performance.now()) / 1000);
      if (left <= tickAt && left > 0) { ctx.sound('tick'); tickAt = Math.ceil(left) - 1; }
      if (left <= 0) { left = 0; end(false, 'Vaqt tugadi.'); return; }
      render();
    }, 200);
    reset();
  },
});
