# How to write a game

Each game is one file: `games/NNN-id.js` (NNN = zero-padded number 001–100). Plain browser JS, no modules, no build, no external libraries, no network requests, no images (use emoji, DOM, CSS or canvas). It must work when `index.html` is opened from `file://`.

Read `games/001-tictactoe.js` (reference), `js/util.js` (helpers `U`), `js/registry.js` (`ctx`) and `css/style.css` (shared classes: `.board`, `.cell`, `.row`, `.pcard`, `.die`, `.btn`, `.btn.primary`) before writing.

```js
GAMES.register({
  n: 42, id: 'some-id', name: 'Uzbek name', cat: 'stol|boshqotirma|karta|arkada|aql',
  icon: '🎲', players: '1 kishi' /* or '1–2 kishi', '2 kishi' */,
  desc: 'One short Uzbek sentence for the card.',
  rules: 'Uzbek rules, lines separated by \\n. Include controls (mouse/touch/keys).',
  start(root, ctx) { /* build UI into root; optionally return a cleanup fn */ },
});
```

## Rules for every game
- All user-visible text in **Uzbek (Latin script)**.
- Wrap everything in `start`; no globals except the `GAMES.register` call. Every game must be restartable (start called again on a fresh empty root).
- Use `ctx.on(window,'keydown',fn)` for any listener on window/document; `ctx.every`, `ctx.after`, `ctx.loop(dt=>…)` for timers/animation — they are cleaned up automatically when the player leaves. Never use raw setInterval/requestAnimationFrame/window listeners.
- Report state with `ctx.status('…')` (whose turn, score, win/lose message). End states must be clear ("Siz yutdingiz! 🎉", "Yutqazdingiz", "Durang").
- Must work with mouse **and touch** (use click/pointer events; for keyboard arcade games also add on-screen buttons or pointer control). Prevent page scroll on arrow/space keys with `e.preventDefault()` in arcade games.
- Fit in ~min(100vw, 600px) width; canvas games via `U.canvas(root, w, h)` (it scales down with CSS). Keep things visually clean on the dark theme (bg #0f1220, panel #181c2f, accent #ffb547, accent2 #5ad1a6).
- Two-player board games: offer "Kompyuterga qarshi" (a reasonable AI — greedy/minimax-lite is fine, must play only legal moves) and, where natural, "Ikki kishi" hot-seat.
- Use `U.best(id, score, higherIsBetter)` to save/show best scores where it makes sense.
- These are original implementations of traditional or genre games. Do not copy names, art, levels or look of specific trademarked commercial games.
- Quality bar: rules must actually be implemented correctly (legal moves, win detection). Simplify scope where needed, but say so in `rules`.

## Self-check before you finish
Run `node -e "require('vm')"`-free syntax check: `node --check games/NNN-id.js` for each file. Then test in a browser (see your brief) that each game loads without console errors and can reach an end state.
