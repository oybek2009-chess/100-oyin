// Screenshot pages with headless Chrome (puppeteer-core, uses installed Chrome/Edge).
// Needs the local server running: node tools/serve.js 8080
// Usage:
//   node tools/shot.js <game-id | home | url> <out.png> [desktop|mobile] [steps...]
// Steps (run in order after load, then the screenshot is taken):
//   click:x,y        click at viewport coords        tap:selector   click first element matching CSS selector
//   key:ArrowLeft    press a key                      wait:ms        wait
//   full             take a full-page screenshot instead of the viewport
// Examples:
//   node tools/shot.js chess C:/tmp/chess.png desktop
//   node tools/shot.js snake C:/tmp/snake-m.png mobile tap:canvas wait:800
// Prints console errors from the page, if any.
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const [, , target = '', out = 'shot.png', mode = 'desktop', ...steps] = process.argv;
// A bare game id ("chess") opens that game; "home" opens the home page. (Avoid "#/o/..." from Git Bash: MSYS rewrites it.)
const url = /^https?:/.test(target) ? target
  : target === 'home' || target === '' ? 'http://127.0.0.1:8080/'
  : /^[\w-]+$/.test(target) ? 'http://127.0.0.1:8080/#/o/' + target
  : 'http://127.0.0.1:8080/' + target.replace(/^\//, '');
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
(async () => {
  const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-first-run', '--hide-scrollbars'] });
  try {
    const page = await browser.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    if (mode === 'mobile') await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    else await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 400));
    let full = false;
    for (const s of steps) {
      const [k, v = ''] = s.split(/:(.*)/s);
      if (k === 'click') { const [x, y] = v.split(',').map(Number); await page.mouse.click(x, y); }
      else if (k === 'tap') { const el = await page.$(v); if (el) await el.click(); else errs.push('no element ' + v); }
      else if (k === 'key') await page.keyboard.press(v);
      else if (k === 'wait') await new Promise(r => setTimeout(r, +v));
      else if (k === 'full') full = true;
      await new Promise(r => setTimeout(r, 120));
    }
    await page.screenshot({ path: out, fullPage: full });
    console.log('saved', out);
    if (errs.length) console.log('ERRORS:\n' + errs.join('\n'));
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message); process.exit(1); });
