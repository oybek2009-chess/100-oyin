# How to write a game

Each game is one file: `games/NNN-id.js` (NNN = zero-padded number 001–100). Plain browser JS, no modules, no build, no external libraries, no network requests, no image files (use emoji, DOM, CSS, inline SVG or canvas). It must work when `index.html` is opened from `file://`.

Read `games/001-tictactoe.js` (reference), `js/util.js` (helpers `U`), `js/registry.js` (`ctx`) and `css/style.css` (section "Shared game components") before writing.

```js
GAMES.register({
  n: 42, id: 'some-id', name: 'Uzbek name', cat: 'stol|boshqotirma|karta|arkada|aql',
  icon: '🎲', players: '1 kishi' /* or '1–2 kishi', '2 kishi' */,
  desc: 'One short Uzbek sentence for the card.',
  rules: 'Uzbek rules, one rule per line (\\n). Shown as a numbered list. Include controls (mouse/touch/keys).',
  start(root, ctx) { /* build UI into root; optionally return a cleanup fn */ },
});
```

## NO EMOJI — icons only
The user forbids emoji anywhere in the UI (titles, buttons, status, toasts, overlays, rules, cards, canvas, quiz content). Use real icons from open icon sets bundled from the internet:
- `gi:<name>` — game-icons.net (4000+ game icons: chess pieces, dice, cards, fruits, animals, weapons, vehicles, objects…). CC BY 3.0, credited in CREDITS.md.
- `lu:<name>` — Lucide UI icons (arrows, play/pause, rotate-ccw, undo-2, lightbulb, flag, timer, trophy, heart, volume…). ISC.
- `si:<name>` — brand logos (only for contacts).
- Find names: `node tools/find-icon.js <word> [gi|lu]` (e.g. `node tools/find-icon.js apple gi`).
- DOM: `U.icon('gi:chess-king', {size: 28, color: '#ffb547', cls: 'x', title: 'Shoh'})` → `<span class="icon">` (inline SVG, `currentColor` by default; size defaults to 1em). As HTML string: `U.iconSVG(name, opts)`.
- Canvas: `const img = U.iconImage('gi:shiny-apple', '#ff6b6b')` then `g.drawImage(img, x, y, w, h)` (check `img.complete`; images are cached).
- Buttons: `U.el('button', {class:'btn'}, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])`.
- The `icon` field of GAMES.register must be an icon name like `'gi:chess-knight'` (unique per game; the home page and the game title render it).
- **After adding/changing icon names run `node tools/gen-icons.js`** — it scans all files and rebuilds js/icons.js; it prints MISSING names (fix those). Several agents run it; that's fine, it always rebuilds from all files.
- Text symbols that are not emoji are fine: ♠♥♦♣ card suits, ×, −, →, digits, letters. Unicode chess glyphs ♔♕♖ should be replaced by `gi:chess-*` icons.

## ctx (from js/registry.js)
- `ctx.status(text)` — status pill above the game (turn, score, hint).
- `ctx.win(text)`, `ctx.lose(text)`, `ctx.draw(text)` — **use for every end state**: coloured status + sound (+ confetti on win). Call once per game end.
- `ctx.done(text, icon='lu:flag')` — neutral end of a score-attack round (time over, final score) that is NOT a win and NOT a loss: blue status. Use `ctx.win` only for real wins or a new record; never show a trophy for an ordinary score.
- `ctx.sound(name)` — `click move place capture flip roll pop coin tick error win lose`. Use sparingly for meaningful actions (placing a piece, capture, card flip, dice roll, wrong answer). The user can mute globally.
- `ctx.toast(text)` — short floating message (e.g. "Yangi rekord! 🏆").
- `ctx.on(target, ev, fn)`, `ctx.every(fn, ms)`, `ctx.after(fn, ms)`, `ctx.loop(dt => …)` — auto-cleaned on exit. Never use raw setInterval/requestAnimationFrame/window listeners.

## Shared UI (js/util.js + css) — use these so all 100 games look like one product
- Layout top→bottom inside `root`: **toolbar** (`div.toolbar` with `U.seg(...)` mode/difficulty switches, `.btn.sm` actions) → **scoreboard** (`U.scoreboard([...])`, `.set()` to update; `cls:'p1'..'p4'` colours players, `active:true` marks whose turn) → **the game itself** → optional hint line (`.hint-text`) / log (`.log`).
- Buttons: `.btn`, `.btn.primary` (main action), `.btn.sm`, `.btn.lg`, `.btn.ghost`, `.btn.success`, `.btn.danger`. Prefer `U.seg` over `<select>` for 2–4 options.
- Boards: `.board` + `.cell` with state classes `.sel` (selected), `.hint` (legal-move dot), `.last` (last move), `.win` (winning line, pulses), `.bad`, `.disabled`. Stones: `div.piece.dark|light|p1|p2|p3|p4|red`, add `.drop`/`.pop` for entry animation.
- Cards: `U.cardEl(c, faceUp)` → `.pcard` (size via CSS var `--cw` on an ancestor), `.sel`, `.hint`, `.deal`; `.slot` for empty piles; `.felt` for a green table.
- Dice: `U.dieEl(n, {class:'held'})` renders real pips; `U.setDie(el, n)` updates; classes `.held .sel .kept .hit .bad .blank .hid .roll .sm .lg`. **Never put U.DIE glyph text into a .die** (it's hidden by CSS).
- Quizzes: `.choices` grid of `button.choice` (+`.good`/`.bad` after answering), `.bar > i` progress/timer bar (`.warn` when low), `.big-num`.
- Typing games: `.kbd-pad > .krow > button.key` (`.wide .good .bad .near`).
- Canvas games: `const cv = U.canvas(root, w, h); const wrap = U.wrapCanvas(cv);` then `U.overlay(wrap, {icon, title, text, big, button, onClick})` for start / pause / game-over screens. `U.roundRect(g, x, y, w, h, r)` helper. Draw with gradients, soft shadows (`shadowBlur`), particles on hits — not flat rectangles. Background should not be plain black: subtle gradient/stars/grid.
- `.dpad` for on-screen arrows on touch.
- Colours: `--p1` amber, `--p2` mint, `--p3` blue, `--p4` pink; `--accent`, `--accent2`, `--bad`, `--good`; panels `--panel --panel2 --panel3`; lines `--line --line2`. In canvas use the hex values: #ffb547 #5ad1a6 #6ea8ff #ff6b9a #ff6b6b, bg #0b0e1a/#121731.

## Rules for every game
- All user-visible text in **Uzbek (Latin script)**, correct spelling, consistent apostrophe `'` in o' g'.
- Wrap everything in `start`; no globals except the `GAMES.register` call. Must be restartable (start is called again on a fresh empty root).
- Mouse **and touch** (click/pointer events); keyboard where natural (arrow/space with `preventDefault`). On-screen controls for anything keyboard-only.
- Must fit a 390px-wide phone without horizontal scrolling (stage inner width ≈ 360px) and look good at 1280px. Size boards with `min(…vw, …px)`.
- Two-player board games: "Kompyuter" (legal-moves-only AI) and, where natural, "Ikki kishi".
- `U.best(id, score, higherIsBetter)` for records; show the record in the scoreboard; toast "Yangi rekord! 🏆" when beaten.
- Original implementations of traditional/genre games. No copied names, art, levels or look of trademarked commercial games.

## Testing
- `node --check games/NNN-id.js`
- Screenshots (local server must run: `node tools/serve.js 8080` — start it in the background if `curl -s http://127.0.0.1:8080/` fails):
  `node tools/shot.js <game-id> <out.png> desktop|mobile [tap:selector] [click:x,y] [key:ArrowLeft] [wait:ms] [full]`
  Then look at the PNG with the Read tool. Check both desktop and mobile. It prints page errors.
- Full automated run of all games: open `tests/smoke.html` (main agent does this).
