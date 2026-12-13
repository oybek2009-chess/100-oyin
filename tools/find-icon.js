// Search icon names. Usage: node tools/find-icon.js <word> [gi|lu|si]
// Prints matching names with their prefix, ready to use as U.icon('gi:...').
const path = require('path');
const SETS = { gi: 'game-icons', lu: 'lucide', si: 'simple-icons' };
const [, , word = '', only] = process.argv;
for (const [p, n] of Object.entries(SETS)) {
  if (only && only !== p) continue;
  const j = require(path.join(__dirname, 'node_modules/@iconify-json', n, 'icons.json'));
  const names = [...Object.keys(j.icons), ...Object.keys(j.aliases || {})].filter(k => k.includes(word.toLowerCase()));
  if (names.length) console.log(`${p} (${names.length}): ` + names.slice(0, 80).map(k => p + ':' + k).join('  '));
}
