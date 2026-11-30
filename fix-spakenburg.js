const fs = require('fs');
const path = 'C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/spakenburg/index.html';
let r = fs.readFileSync(path, 'utf8');

function balancedDiv(html, start) {
  let depth = 0, pos = start;
  while (pos < html.length) {
    if (html.startsWith('<div', pos)) depth++;
    if (html.startsWith('</div>', pos)) { depth--; if (depth === 0) return pos + 6; }
    pos++;
  }
  return html.length;
}

// 1. Remove player card ig-two div from sleutelspelers section
const spH2 = r.indexOf('<h2>Spakenburg 4 \xb7 Sleutelspelers</h2>');
const igTwo = r.indexOf("<div class='ig-two'>", spH2);
if (igTwo >= 0 && igTwo < spH2 + 200) {
  const igTwoEnd = balancedDiv(r, igTwo);
  r = r.substring(0, igTwo) + r.substring(igTwoEnd);
  console.log('Verwijderd: speler-kaarten (ig-two)');
} else {
  console.log('NIET GEVONDEN: ig-two in sleutelspelers');
}

// 2. Replace entire ig-insights section with Spakenburg-appropriate content
const insStart = r.indexOf("<div class='ig-insights'>");
if (insStart >= 0) {
  const insEnd = balancedDiv(r, insStart);
  const newInsights = [
    "<div class='ig-insights'>",
    "<div class='ig-ins'><div class='ico'>⌂</div><h3>Thuis minder stabiel dan uit</h3><p data-read lang='nl'>Thuis gaf Spakenburg tweemaal punten weg: 2-2 tegen Laren en 1-1 tegen Wasmeer. Uitspelend wonnen ze alle vier wedstrijden (20 voor, 6 tegen). Voor Nieuwland, die uitspelen, is dat positief: Spakenburg laat thuis meer punten liggen dan uit.</p></div>",
    "<div class='ig-ins'><div class='ico'>⚽</div><h3>Scoremachine</h3><p data-read lang='nl'>33 goals in 8 competitieduels, meer dan 4 per wedstrijd. Ze scoorden in elke competitiewedstrijd. Maar ze incasseerden ook 15 goals, bijna 2 per duel. Defensief is er ruimte voor Nieuwland.</p></div>",
    "<div class='ig-ins'><div class='ico'>⏱</div><h3>Vol gas aanvallen</h3><p data-read lang='nl'>De 6-5 thuiszege op Forza Almere laat hun stijl zien: vol gas vooruit, weinig risicobeheer achterin. Ze gaan altijd voor de overwinning, maar dat geeft ruimte achter de verdedigingslinie.</p></div>",
    "<div class='ig-ins'><div class='ico'>✔</div><h3>Tweemaal Nieuwland verslagen</h3><p data-read lang='nl'>In de beker versloegen ze Nieuwland ASC 5 met 4-3 (poulefase) en Nieuwland ASC 8 met 7-1 (2e ronde). Ze kennen Nieuwland-teams. Nieuwland 3 is een sterkere tegenstander, maar dit werkt in hun hoofd.</p></div>",
    "<div class='ig-ins'><div class='ico'>⇄</div><h3>Resultaten dit seizoen</h3><p data-read lang='nl'>Thuis: 4-1 (AH'78 2), 2-2 (Laren), 6-5 (Forza), 1-1 (Wasmeer). Uit: 6-1 (BVV), 4-3 (Victoria), 6-2 (Huizen), 4-0 (Loosdrecht). Sterker uit dan thuis dit seizoen.</p></div>",
    "<div class='ig-ins'><div class='ico'>★</div><h3>Comfortabel nummer 1</h3><p data-read lang='nl'>Met 20 punten en doelsaldo +18 (33-15) staan ze comfortabel eerste. Ze spelen aanvallend en verwachten hier te winnen. Dat zelfvertrouwen kan ook een zwakte zijn: te gretig aanvallen geeft ruimte achterin.</p></div>",
    "</div>"
  ].join('\n');
  r = r.substring(0, insStart) + newInsights + r.substring(insEnd);
  console.log('Vervangen: ig-insights met Spakenburg-content');
} else {
  console.log('NIET GEVONDEN: ig-insights');
}

fs.writeFileSync(path, r, 'utf8');
console.log('Klaar. Grootte:', Math.round(fs.statSync(path).size / 1024), 'KB');

// Verify: scan for remaining Wasmeer refs
const body = r.replace(/window\.DASH_DATA=[\s\S]+?;\n/, '');
const hits = (body.match(/Wasmeer/g) || []);
console.log('Wasmeer hits buiten DASH_DATA:', hits.length);
let pos = body.indexOf('Wasmeer'), shown = 0;
while (pos >= 0 && shown < 5) {
  console.log('  ' + body.substring(Math.max(0,pos-50),pos+80).replace(/[\r\n]/g,' '));
  pos = body.indexOf('Wasmeer', pos+1); shown++;
}

// Also check for Wasmeer player names
const playerRefs = ['Laurens de Paauw','Victor van Loenen','Jesse','Joppe','Anna’s Hoeve','vakantiegangers','Sportpark Anna'];
for (const ref of playerRefs) {
  if (r.includes(ref)) console.log('GEVONDEN (controleer): ' + ref);
}
