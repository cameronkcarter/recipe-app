// Checks that Save's spelling fix corrects typos but leaves real words alone ("soup" isn't "sour").
// Run: node tests/spelling.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const ctx = { window: {} }; ctx.window.App = {}; ctx.App = ctx.window.App;
vm.createContext(ctx);
for (const f of ['icons.js', 'data.js', 'util.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx);
const U = ctx.App.util;
const fixed = { tyme: 'thyme', oregeno: 'oregano', parmesean: 'parmesan', tumeric: 'turmeric', zuchini: 'zucchini', brocoli: 'broccoli' };
const kept = ['cream of chicken soup', 'lean ground beef', 'beer', 'pork chops', 'chicken wings', 'mussels', 'cubed ham', 'apples', 'noodles', 'olives', 'egg whites'];
let bad = 0;
for (const [w, want] of Object.entries(fixed)) if (U.fixSpelling(w) !== want) { bad++; console.log(`✗ ${w} → ${U.fixSpelling(w)}, want ${want}`); }
for (const w of kept) if (U.fixSpelling(w) !== w) { bad++; console.log(`✗ ${w} changed to ${U.fixSpelling(w)}`); }
console.log(bad ? `${bad} spelling checks failed.` : `All ${Object.keys(fixed).length + kept.length} spelling checks pass.`);
process.exit(bad ? 1 : 0);
