const fs = require('fs');
const path = 'C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/index.html';
let r = fs.readFileSync(path, 'utf8');
const q = String.fromCharCode(39);

// 1. Replace ANALYSES array with datum fields
const oldAnalyses = "const ANALYSES = [\r\n  {team: " + q + "Spakenburg 4" + q + ",      logo: " + q + "spakenburg.png" + q + ",      map: " + q + "spakenburg/" + q + "},  // 5 dec 2026\r\n  {team: " + q + "Victoria 3" + q + ",        logo: " + q + "victoria.png" + q + ",         map: " + q + q + "},             // 12 dec 2026\r\n  {team: " + q + "Huizen 3" + q + ",          logo: " + q + "huizen.png" + q + ",           map: " + q + q + "},             // 19 dec 2026\r\n  {team: " + q + "Sporting Almere 3" + q + ", logo: " + q + "sporting-almere-3.png" + q + ",map: " + q + q + "},             // 9 jan 2027\r\n  {team: " + q + "Sporting Almere 4" + q + ", logo: " + q + "sporting-almere-4.png" + q + ",map: " + q + q + "},             // 23 jan 2027\r\n  {team: " + q + "Forza Almere 2" + q + ",    logo: " + q + "forza-almere.png" + q + ",     map: " + q + q + "},             // 27 feb 2027\r\n  {team: \"BVV " + q + "31 2\",         logo: " + q + "bvv31.png" + q + ",            map: " + q + q + "},             // 6 mrt 2027\r\n  {team: " + q + "Wasmeer 2" + q + ",         logo: " + q + "wasmeer.png" + q + ",          map: " + q + "wasmeer/" + q + "},     // 17 apr 2027\r\n];";

const newAnalyses = "const ANALYSES = [\r\n  {team: " + q + "Spakenburg 4" + q + ",      logo: " + q + "spakenburg.png" + q + ",      map: " + q + "spakenburg/" + q + ", datum: " + q + "5 dec" + q + "},\r\n  {team: " + q + "Victoria 3" + q + ",        logo: " + q + "victoria.png" + q + ",         map: " + q + q + ",             datum: " + q + "12 dec" + q + "},\r\n  {team: " + q + "Huizen 3" + q + ",          logo: " + q + "huizen.png" + q + ",           map: " + q + q + ",             datum: " + q + "19 dec" + q + "},\r\n  {team: " + q + "Sporting Almere 3" + q + ", logo: " + q + "sporting-almere-3.png" + q + ",map: " + q + q + ",             datum: " + q + "9 jan" + q + "},\r\n  {team: " + q + "Sporting Almere 4" + q + ", logo: " + q + "sporting-almere-4.png" + q + ",map: " + q + q + ",             datum: " + q + "23 jan" + q + "},\r\n  {team: " + q + "Forza Almere 2" + q + ",    logo: " + q + "forza-almere.png" + q + ",     map: " + q + q + ",             datum: " + q + "27 feb" + q + "},\r\n  {team: \"BVV " + q + "31 2\",         logo: " + q + "bvv31.png" + q + ",            map: " + q + q + ",             datum: " + q + "6 mrt" + q + "},\r\n  {team: " + q + "Wasmeer 2" + q + ",         logo: " + q + "wasmeer.png" + q + ",          map: " + q + "wasmeer/" + q + ",     datum: " + q + "17 apr" + q + "},\r\n];";

if (!r.includes(oldAnalyses)) { console.error('ANALYSES not found'); process.exit(1); }
r = r.split(oldAnalyses).join(newAnalyses);
console.log('1. ANALYSES datum toegevoegd');

// 2. Update tile render to show datum
const oldTile = "el(" + q + "span" + q + ", " + q + "label" + q + ", a.map ? " + q + "Analyse" + q + " : " + q + "Volgt" + q + "));";
const newTile = "el(" + q + "span" + q + ", " + q + "label" + q + ", a.map ? " + q + "Analyse" + q + " : " + q + "Volgt" + q + "), el(" + q + "span" + q + ", " + q + "datum" + q + ", a.datum));";
if (!r.includes(oldTile)) { console.error('tile render not found'); process.exit(1); }
r = r.split(oldTile).join(newTile);
console.log('2. Tile datum span toegevoegd');

// 3. Add CSS after div.tile .label block
const cssAnchor = "div.tile .label{color:var(--muted);background:rgba(255,255,255,.3);box-shadow:inset 0 1px 1px rgba(255,255,255,.8)}";
const cssAdd = "\r\n.tile .datum{font-size:.7rem;color:rgba(255,255,255,.65);letter-spacing:.04em;margin-top:-8px}\r\n.stand-wrap{margin:0 auto 24px;width:100%;max-width:640px;padding:16px 20px}\r\n.stand-wrap h3{font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:rgba(255,255,255,.5);margin:0 0 8px 0}\r\n.stand-tbl{width:100%;border-collapse:collapse;font-size:.8rem}\r\n.stand-tbl th,.stand-tbl td{padding:5px 8px;text-align:right;white-space:nowrap}\r\n.stand-tbl td:nth-child(2){text-align:left;padding-right:12px;width:100%}\r\n.stand-tbl th{color:rgba(255,255,255,.45);font-weight:400;font-size:.68rem}\r\n.stand-tbl tr{border-bottom:1px solid rgba(255,255,255,.07)}\r\n.stand-tbl tr.ons td{font-weight:700;color:#fff}";
if (!r.includes(cssAnchor)) { console.error('CSS anchor not found'); process.exit(1); }
r = r.split(cssAnchor).join(cssAnchor + cssAdd);
console.log('3. CSS toegevoegd');

// 4. Add stand-wrap div between </header> and <section>
const htmlAnchor = '</header>\r\n\r\n<section class="grid" id="tegels">';
const htmlAdd = '</header>\r\n\r\n<div class="stand-wrap glass" id="stand-wrap"></div>\r\n\r\n<section class="grid" id="tegels">';
if (!r.includes(htmlAnchor)) { console.error('HTML anchor not found'); process.exit(1); }
r = r.split(htmlAnchor).join(htmlAdd);
console.log('4. Stand-wrap HTML toegevoegd');

// 5. Add STAND const after NIEUWLAND
const nieuwlandLine = "const NIEUWLAND = {positie: 8, punten: 9, gespeeld: 5, voor: 13, tegen: 8, vorm: [" + q + "V" + q + ", " + q + "V" + q + ", " + q + "W" + q + ", " + q + "W" + q + ", " + q + "W" + q + "]};";
const standConst = "\r\nconst STAND = [\r\n  {p:" + q + "1" + q + ",  team:" + q + "Spakenburg 4" + q + ",      g:" + q + "8" + q + ",w:" + q + "6" + q + ",gl:" + q + "2" + q + ",v:" + q + "0" + q + ",pts:" + q + "20" + q + ",ds:" + q + "33−15" + q + "},\r\n  {p:" + q + "2" + q + ",  team:" + q + "AH’78 2" + q + ",            g:" + q + "7" + q + ",w:" + q + "6" + q + ",gl:" + q + "0" + q + ",v:" + q + "1" + q + ",pts:" + q + "18" + q + ",ds:" + q + "27−9" + q + "},\r\n  {p:" + q + "3" + q + ",  team:" + q + "Sporting Almere 3" + q + ",  g:" + q + "7" + q + ",w:" + q + "5" + q + ",gl:" + q + "2" + q + ",v:" + q + "0" + q + ",pts:" + q + "17" + q + ",ds:" + q + "33−17" + q + "},\r\n  {p:" + q + "4" + q + ",  team:" + q + "Sporting Almere 4" + q + ",  g:" + q + "8" + q + ",w:" + q + "5" + q + ",gl:" + q + "0" + q + ",v:" + q + "3" + q + ",pts:" + q + "15" + q + ",ds:" + q + "32−25" + q + "},\r\n  {p:" + q + "5" + q + ",  team:" + q + "Huizen 3" + q + ",           g:" + q + "8" + q + ",w:" + q + "5" + q + ",gl:" + q + "0" + q + ",v:" + q + "3" + q + ",pts:" + q + "15" + q + ",ds:" + q + "29−27" + q + "},\r\n  {p:" + q + "6" + q + ",  team:" + q + "Forza Almere 2" + q + ",     g:" + q + "6" + q + ",w:" + q + "4" + q + ",gl:" + q + "0" + q + ",v:" + q + "2" + q + ",pts:" + q + "12" + q + ",ds:" + q + "23−16" + q + "},\r\n  {p:" + q + "7" + q + ",  team:" + q + "Laren 99 sv 3" + q + ",      g:" + q + "9" + q + ",w:" + q + "3" + q + ",gl:" + q + "1" + q + ",v:" + q + "5" + q + ",pts:" + q + "10" + q + ",ds:" + q + "19−35" + q + "},\r\n  {p:" + q + "8" + q + ",  team:" + q + "Nieuwland ASC 3" + q + ",    g:" + q + "5" + q + ",w:" + q + "3" + q + ",gl:" + q + "0" + q + ",v:" + q + "2" + q + ",pts:" + q + "9" + q + ", ds:" + q + "13−8" + q + "},\r\n  {p:" + q + "9" + q + ",  team:" + q + "Wasmeer 2" + q + ",          g:" + q + "7" + q + ",w:" + q + "2" + q + ",gl:" + q + "3" + q + ",v:" + q + "2" + q + ",pts:" + q + "9" + q + ", ds:" + q + "23−16" + q + "},\r\n  {p:" + q + "10" + q + ", team:" + q + "Altius 3" + q + ",           g:" + q + "7" + q + ",w:" + q + "2" + q + ",gl:" + q + "2" + q + ",v:" + q + "3" + q + ",pts:" + q + "8" + q + ", ds:" + q + "16−20" + q + "},\r\n  {p:" + q + "11" + q + ", team:" + q + "BVV " + q + "31 2" + q + ",          g:" + q + "8" + q + ",w:" + q + "2" + q + ",gl:" + q + "1" + q + ",v:" + q + "5" + q + ",pts:" + q + "7" + q + ", ds:" + q + "21−22" + q + "},\r\n  {p:" + q + "12" + q + ", team:" + q + "NVC 2" + q + ",              g:" + q + "7" + q + ",w:" + q + "2" + q + ",gl:" + q + "0" + q + ",v:" + q + "5" + q + ",pts:" + q + "6" + q + ", ds:" + q + "20−19" + q + "},\r\n  {p:" + q + "13" + q + ", team:" + q + "Victoria 3" + q + ",         g:" + q + "7" + q + ",w:" + q + "1" + q + ",gl:" + q + "0" + q + ",v:" + q + "6" + q + ",pts:" + q + "3" + q + ", ds:" + q + "19−44" + q + "},\r\n  {p:" + q + "14" + q + ", team:" + q + "Loosdrecht 4" + q + ",       g:" + q + "10" + q + ",w:" + q + "0" + q + ",gl:" + q + "1" + q + ",v:" + q + "9" + q + ",pts:" + q + "1" + q + ", ds:" + q + "8−43" + q + "},\r\n];";

if (!r.includes(nieuwlandLine)) { console.error('NIEUWLAND line not found'); process.exit(1); }
r = r.split(nieuwlandLine).join(nieuwlandLine + standConst);
console.log('5. STAND const toegevoegd');

// 6. Add stand render code after stats forEach
const statsEnd = "document.getElementById(" + q + "stats" + q + ").append(s); });\r\n\r\ndocument.get";
const renderCode = "\r\n(function(){\r\n  const wrap = document.getElementById(" + q + "stand-wrap" + q + ");\r\n  const h = document.createElement(" + q + "h3" + q + "); h.textContent = " + q + "Stand 4e klasse E" + q + "; wrap.append(h);\r\n  const tbl = document.createElement(" + q + "table" + q + "); tbl.className = " + q + "stand-tbl" + q + ";\r\n  const head = tbl.createTHead().insertRow();\r\n  [" + q + "#" + q + "," + q + "Team" + q + "," + q + "G" + q + "," + q + "W" + q + "," + q + "Gl" + q + "," + q + "V" + q + "," + q + "Ptn" + q + "," + q + "DS" + q + "].forEach(c => { const th = document.createElement(" + q + "th" + q + "); th.textContent = c; head.append(th); });\r\n  const tbody = tbl.createTBody();\r\n  STAND.forEach(s => {\r\n    const tr = tbody.insertRow();\r\n    if (s.team === " + q + "Nieuwland ASC 3" + q + ") tr.className = " + q + "ons" + q + ";\r\n    [s.p, s.team, s.g, s.w, s.gl, s.v, s.pts, s.ds].forEach(v => { const td = tr.insertCell(); td.textContent = v; });\r\n  });\r\n  wrap.append(tbl);\r\n})();\r\n\r\ndocument.get";
if (!r.includes(statsEnd)) { console.error('stats render anchor not found'); process.exit(1); }
r = r.split(statsEnd).join(renderCode);
console.log('6. Stand render code toegevoegd');

fs.writeFileSync(path, r, 'utf8');
console.log('Klaar. Grootte:', Math.round(fs.statSync(path).size / 1024), 'KB');
