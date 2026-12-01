const fs   = require('fs');
const path = require('path');

const BASE   = 'C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse';
const LDIR   = path.join(BASE, "logo's teams");

// Mapping: LOGOS-sleutel in HTML  →  bestandsnaam in logomap
const FILE_MAP = {
  'nieuwland.png':        'Logo ASC.png',
  'laren.png':            'SV Laren.png',
  'ah78.png':             'ah 78.png',
  'altius.png':           'altius.png',
  'bvv31.png':            'bvv.png',
  'forza-almere.png':     'forza almere.png',
  'huizen.png':           'huizen.png',
  'loosdrecht.png':       'loosdrecht.png',
  'nvc.png':              'nvc.png',
  'sporting-almere-3.png':'sporting almere.png',
  'sporting-almere-4.png':'sporting almere.png',
  'spakenburg.png':       'sv spakenburg.png',
  'victoria.png':         'victoria.png',
  'wasmeer.png':          'wasmeer.png',
};

// Mapping: regelnummer in STAND-array (1-based) → logo-sleutel
const STAND_LOGO = {
  117: 'spakenburg.png',
  118: 'ah78.png',
  119: 'sporting-almere-3.png',
  120: 'sporting-almere-4.png',
  121: 'huizen.png',
  122: 'forza-almere.png',
  123: 'laren.png',
  124: 'nieuwland.png',
  125: 'wasmeer.png',
  126: 'altius.png',
  127: 'bvv31.png',
  128: 'nvc.png',
  129: 'victoria.png',
  130: 'loosdrecht.png',
};

// 1. Lees alle logo's en converteer naar base64
const logos = {};
for (const [key, file] of Object.entries(FILE_MAP)) {
  const data = fs.readFileSync(path.join(LDIR, file));
  logos[key] = 'data:image/png;base64,' + data.toString('base64');
  console.log(`Geladen: ${key} (${Math.round(data.length / 1024)} KB)`);
}

// ─── index.html ──────────────────────────────────────────────────────────────
let html = fs.readFileSync(path.join(BASE, 'index.html'), 'utf8');

// 2. Vervang base64-data in LOGOS-object
for (const [key, dataUrl] of Object.entries(logos)) {
  const before = html.length;
  html = html.replace(new RegExp(`"${key}": "data:image/[^"]*"`, 'g'), `"${key}": "${dataUrl}"`);
  if (html.length !== before || html.includes(`"${key}": "${dataUrl}"`)) {
    console.log(`LOGOS bijgewerkt: ${key}`);
  } else {
    console.warn(`LOGOS NIET GEVONDEN: ${key}`);
  }
}

// 3. Voeg logo-eigenschap toe aan STAND-regels
const lines = html.split('\n');
for (const [lineNum, logoKey] of Object.entries(STAND_LOGO)) {
  const idx = Number(lineNum) - 1;
  // Voeg logo toe vóór de afsluitende }
  lines[idx] = lines[idx].replace(/},?$/, (m) => `,logo:'${logoKey}'${m}`);
  console.log(`STAND regel ${lineNum}: logo:'${logoKey}' toegevoegd`);
}
html = lines.join('\n');

// 4. CSS voor kleine logo's in standentabel toevoegen
if (!html.includes('.tm-logo')) {
  html = html.replace(
    '.stand-tbl{',
    '.stand-tbl .tm-logo{width:18px;height:18px;object-fit:contain;vertical-align:middle;margin-right:5px;border-radius:2px}' +
    '.stand-tbl{'
  );
  console.log('CSS .tm-logo toegevoegd');
}

// 5. Render-code van standentabel aanpassen om logo's te tonen
const OLD_RENDER = `[s.p, s.team, s.g, s.w, s.gl, s.v, s.pts, s.ds].forEach(v => { const td = tr.insertCell(); td.textContent = v; });`;
const NEW_RENDER = `[s.p, null, s.g, s.w, s.gl, s.v, s.pts, s.ds].forEach((v,i) => { const td = tr.insertCell(); if(i===1){if(s.logo){const im=el('img');im.src=logoSrc(s.logo);im.className='tm-logo';td.append(im);}td.append(document.createTextNode(s.team));}else{td.textContent=v;} });`;
if (html.includes(OLD_RENDER)) {
  html = html.replace(OLD_RENDER, NEW_RENDER);
  console.log('Standentabel render bijgewerkt');
} else {
  console.warn('Render-code NIET GEVONDEN – mogelijk al bijgewerkt?');
}

fs.writeFileSync(path.join(BASE, 'index.html'), html);
console.log('index.html opgeslagen.');

// ─── Analysepagina's ──────────────────────────────────────────────────────────
function updateAnalysePage(filePath, line361Logo, line363Logo) {
  let content = fs.readFileSync(filePath, 'utf8');
  const plines = content.split('\n');

  function replaceImgSrc(line, newDataUrl) {
    return line.replace(/(<img src=')(data:image\/[^']*)(')/, `$1${newDataUrl}$3`);
  }

  plines[360] = replaceImgSrc(plines[360], logos[line361Logo]);
  plines[362] = replaceImgSrc(plines[362], logos[line363Logo]);

  fs.writeFileSync(filePath, plines.join('\n'));
  console.log(`Analysepagina bijgewerkt: ${filePath}`);
}

updateAnalysePage(path.join(BASE, 'wasmeer/index.html'),   'wasmeer.png',    'nieuwland.png');
updateAnalysePage(path.join(BASE, 'spakenburg/index.html'), 'spakenburg.png', 'nieuwland.png');

console.log('\nKlaar!');
