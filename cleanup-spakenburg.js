const fs = require('fs');
const path = require('path');

const FILE = path.join('C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse', 'spakenburg/index.html');

// Lees en normaliseer naar LF
let html = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
const before = html.length;

// ── 1. Verwijder CSS-blok 1 voor ig-uitklap ──────────────────────────────────
html = html.replace(/<style>\n\.ig-uitklap>summary\{display:flex[\s\S]*?<\/style>\n/, '');

// ── 2. Verwijder CSS-blok 2 voor ig-uitklap (grote knop + animaties) ─────────
html = html.replace(/<style>\n\/\* Opvallende knop[\s\S]*?<\/style>\n/, '');

// ── 3. Verwijder de sleutelspelers-sectie ────────────────────────────────────
html = html.replace(/\n<section id='sleutelspelers'>[\s\S]*?<\/section>/, '');

// ── 4. Verwijder ig-uitklap opening-wrapper ───────────────────────────────────
html = html.replace(/\n<details class='ig-uitklap'>[\s\S]*?<div class='ig-uitklap-inner'>\n/, '\n');

// ── 5. Verwijder ig-uitklap sluitende tags ────────────────────────────────────
html = html.replace(/<\/details>\n<\/div>\n<\/details>\n(<\/div>)/, '</details>\n$1');

fs.writeFileSync(FILE, html);

const after = html.length;
console.log(`Verwijderd: ${before - after} bytes`);
console.log('ig-uitklap in HTML:', html.includes("ig-uitklap"));
console.log('sleutelspelers in HTML:', html.includes("sleutelspelers"));

['seizoen','goalmomenten','instagram','stand','vergelijking','gameplan'].forEach(id => {
  console.log(`  sectie #${id}:`, html.includes(`id='${id}'`) ? 'OK' : 'MISSING');
});
