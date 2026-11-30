const fs = require('fs');

const wasmeerPath = 'C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/wasmeer/index.html';
const indexPath  = 'C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/index.html';
const outDir     = 'C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/spakenburg';
const outPath    = outDir + '/index.html';

const wasmeer = fs.readFileSync(wasmeerPath, 'utf8');
const index   = fs.readFileSync(indexPath, 'utf8');

function extractLogo(html, filename) {
  const key = '"' + filename + '": "';
  const s = html.indexOf(key); if (s < 0) return '';
  const v = s + key.length;
  return html.substring(v, html.indexOf('"', v));
}

function balancedDiv(html, start) {
  let depth = 0, pos = start;
  while (pos < html.length) {
    if (html.startsWith('<div', pos)) depth++;
    if (html.startsWith('</div>', pos)) { depth--; if (depth === 0) return pos + 6; }
    pos++;
  }
  return html.length;
}

const spLogo   = extractLogo(index, 'spakenburg.png');
const nlWmLogo = (() => {
  const before = "<img class='ig-wm r' src='";
  const s = wasmeer.indexOf(before); if (s < 0) return '';
  const v = s + before.length;
  return wasmeer.substring(v, wasmeer.indexOf("'", v));
})();
const nlVsLogo = (() => {
  const altIdx = wasmeer.indexOf("alt='Logo ASC Nieuwland'");
  if (altIdx < 0) return '';
  const srcStart = wasmeer.lastIndexOf("src='", altIdx) + 5;
  return wasmeer.substring(srcStart, wasmeer.indexOf("'", srcStart));
})();

const dashStart = wasmeer.indexOf('window.DASH_DATA=') + 'window.DASH_DATA='.length;
const dashEnd   = wasmeer.indexOf('window.dash=', dashStart);
const existing  = JSON.parse(wasmeer.substring(dashStart, dashEnd).trim().replace(/;$/, ''));

const newDash = {
  wasmeer_wedstrijden: [
    {id:"B1",datum:"2026-09-12",ronde:"Beker poulefase",competitie:"Beker",locatie:"Thuis",tegenstander:"Nieuwland ASC 5",voor:"4",tegen:"3",instagram:"Beker poulefase. Spakenburg wint nipt van Nieuwland 5 (4-3)."},
    {id:"W1",datum:"2026-09-19",ronde:"1e ronde",competitie:"Competitie",locatie:"Thuis",tegenstander:"AH'78 2",voor:"4",tegen:"1",instagram:"Seizoensopener gewonnen van AH'78 2 (4-1)."},
    {id:"W2",datum:"2026-09-26",ronde:"2e ronde",competitie:"Competitie",locatie:"Uit",tegenstander:"BVV '31 2",voor:"6",tegen:"1",instagram:"Ruime uitoverwinning bij BVV '31 2 (6-1)."},
    {id:"W3",datum:"2026-10-03",ronde:"3e ronde",competitie:"Competitie",locatie:"Thuis",tegenstander:"Laren 99 sv 3",voor:"2",tegen:"2",instagram:"Gelijkspel thuis tegen Laren 99 sv 3 (2-2)."},
    {id:"W4",datum:"2026-10-10",ronde:"4e ronde",competitie:"Competitie",locatie:"Uit",tegenstander:"Victoria 3",voor:"4",tegen:"3",instagram:"Nipt gewonnen bij Victoria 3 (4-3)."},
    {id:"W5",datum:"2026-10-31",ronde:"7e ronde",competitie:"Competitie",locatie:"Uit",tegenstander:"Huizen 3",voor:"6",tegen:"2",instagram:"Ruime uitoverwinning bij Huizen 3 (6-2)."},
    {id:"W6",datum:"2026-11-07",ronde:"8e ronde",competitie:"Competitie",locatie:"Thuis",tegenstander:"Forza Almere 2",voor:"6",tegen:"5",instagram:"Thriller thuis: Spakenburg wint nipt van Forza Almere 2 (6-5)."},
    {id:"B2",datum:"2026-11-14",ronde:"Beker 2e ronde",competitie:"Beker",locatie:"Thuis",tegenstander:"Nieuwland ASC 8",voor:"7",tegen:"1",instagram:"Ruime bekerwinst op Nieuwland 8 (7-1)."},
    {id:"W7",datum:"2026-11-21",ronde:"10e ronde",competitie:"Competitie",locatie:"Thuis",tegenstander:"Wasmeer 2",voor:"1",tegen:"1",instagram:"Gelijkspel in de 10e ronde (1-1). Wasmeer haalde een punt weg bij de thuisploeg."},
    {id:"W8",datum:"2026-11-28",ronde:"11e ronde",competitie:"Competitie",locatie:"Uit",tegenstander:"Loosdrecht 4",voor:"4",tegen:"0",instagram:"Klinkende uitoverwinning bij Loosdrecht 4 (0-4)."}
  ],
  nieuwland_wedstrijden: existing.nieuwland_wedstrijden,
  wasmeer_doelpunten: [],
  wasmeer_opstellingen: [],
  wasmeer_selectie: [],
  stand: [
    {positie:"1",team:"Spakenburg 4",g:"8",w:"6",gl:"2",v:"0",p:"20",voor:"33",tegen:"15"},
    {positie:"2",team:"AH'78 2",g:"7",w:"6",gl:"0",v:"1",p:"18",voor:"27",tegen:"9"},
    {positie:"3",team:"Sporting Almere 3",g:"7",w:"5",gl:"2",v:"0",p:"17",voor:"33",tegen:"17"},
    {positie:"4",team:"Sporting Almere 4",g:"8",w:"5",gl:"0",v:"3",p:"15",voor:"32",tegen:"25"},
    {positie:"5",team:"Huizen 3",g:"8",w:"5",gl:"0",v:"3",p:"15",voor:"29",tegen:"27"},
    {positie:"6",team:"Forza Almere 2",g:"6",w:"4",gl:"0",v:"2",p:"12",voor:"23",tegen:"16"},
    {positie:"7",team:"Laren 99 sv 3",g:"9",w:"3",gl:"1",v:"5",p:"10",voor:"19",tegen:"35"},
    {positie:"8",team:"Nieuwland ASC 3",g:"5",w:"3",gl:"0",v:"2",p:"9",voor:"13",tegen:"8"},
    {positie:"9",team:"Wasmeer 2",g:"7",w:"2",gl:"3",v:"2",p:"9",voor:"23",tegen:"16"},
    {positie:"10",team:"Altius 3",g:"7",w:"2",gl:"2",v:"3",p:"8",voor:"16",tegen:"20"},
    {positie:"11",team:"BVV '31 2",g:"8",w:"2",gl:"1",v:"5",p:"7",voor:"21",tegen:"22"},
    {positie:"12",team:"NVC 2",g:"7",w:"2",gl:"0",v:"5",p:"6",voor:"20",tegen:"19"},
    {positie:"13",team:"Victoria 3",g:"7",w:"1",gl:"0",v:"6",p:"3",voor:"19",tegen:"44"},
    {positie:"14",team:"Loosdrecht 4",g:"10",w:"0",gl:"1",v:"9",p:"1",voor:"8",tegen:"43"}
  ]
};

const newHero = [
  "<section id='wedstrijd' class='ig-hero'>",
  "<img class='ig-wm l' src='" + spLogo + "' alt=''><img class='ig-wm r' src='" + nlWmLogo + "' alt=''>",
  "<div class='ig-meta'><span>Zaterdag 5 december \xb7 11:30</span><span>Sportpark De Westmaat</span><span>5e klasse 10</span></div>",
  "<div class='ig-vs'>",
  "<div class='ig-team'><div class='ig-logo'><img src='" + spLogo + "' alt='Logo SV Spakenburg'></div><h3>Spakenburg 4</h3><span class='ig-tag'><span data-draw='val' data-source='stand' data-where='team=Spakenburg 4' data-field='positie'>—</span>e \xb7 <span data-draw='val' data-source='stand' data-where='team=Spakenburg 4' data-field='p'>—</span> punten</span><div class='ig-form' data-draw='form' data-team='wasmeer_wedstrijden' data-source='wasmeer_wedstrijden'></div></div>",
  "<div class='ig-vsmid'>vs</div>",
  "<div class='ig-team'><div class='ig-logo'><img src='" + nlVsLogo + "' alt='Logo ASC Nieuwland'></div><h3>Nieuwland 3</h3><span class='ig-tag'><span data-draw='val' data-source='stand' data-where='team=Nieuwland ASC 3' data-field='positie'>—</span>e \xb7 <span data-draw='val' data-source='stand' data-where='team=Nieuwland ASC 3' data-field='p'>—</span> punten</span><div class='ig-form' data-draw='form' data-team='nieuwland_wedstrijden' data-source='nieuwland_wedstrijden'></div></div>",
  "</div>",
  "<div class='ig-predict'>",
  "<div><small>Verwachting</small><span class='big'>3 - 1</span></div>",
  "<div><small>Inschatting, geen rekenmodel</small><div class='ig-odds'><div style='width:55%;background:#003F87'>55%</div><div style='width:20%;background:#8a8a8a'>20%</div><div style='width:25%;background:#2f5fd0'>25%</div></div><div class='ig-oddslab'><span>Spakenburg</span><span>Gelijk</span><span>Nieuwland</span></div></div>",
  "</div>",
  "</section>"
].join('\n');

const newLead = "<p class='ig-lead' data-read lang='nl'>Spakenburg staat eerste en is dit seizoen nog ongeslagen: zes overwinningen en twee gelijke spelen in acht competitieduels (20 punten). Met 33 doelpunten scoren ze gemiddeld meer dan 4 per wedstrijd. Vorige week wonnen ze 4-0 bij Loosdrecht. Thuis lieten ze wel twee keer punten liggen: gelijkspel tegen Laren (2-2) en Wasmeer (1-1). In de beker versloegen ze zowel Nieuwland 5 (4-3) als Nieuwland 8 (7-1). Nieuwland pakte tegen dezelfde tegenstanders <b data-draw='val' data-source='gemeenschappelijk' data-where='tegenstander=Totaal' data-field='nieuwland_punten'>—</b> punten, Spakenburg <b data-draw='val' data-source='gemeenschappelijk' data-where='tegenstander=Totaal' data-field='wasmeer_punten'>—</b>.</p>";

const newGameplan = [
  "<div class='ig-plan'>",
  "<div class='ig-step'><h3>Organiseer je verdediging</h3><p>33 goals in 8 duels, gemiddeld meer dan 4 per wedstrijd. Spakenburg scoort continu. Een compact blok met weinig ruimte achter de linie is de basis.</p></div>",
  "<div class='ig-step'><h3>Gebruik de counter</h3><p>Ze spelen aanvallend en staan hoog. Er is ruimte achter hun verdediging. Wissel snel van verdedigen naar aanvallen.</p></div>",
  "<div class='ig-step'><h3>Eerste twintig minuten overleven</h3><p>Thuisteams beginnen doorgaans sterk. Houd de nul in het eerste kwartier en kom daarna voor staan.</p></div>",
  "<div class='ig-step'><h3>Geloof erin</h3><p>De twee gelijke spelen van Spakenburg waren thuis: Laren (2-2) en Wasmeer (1-1) twee weken geleden. Op eigen veld zijn ze niet onfeilbaar. Nieuwland kan een punt of meer pakken.</p></div>",
  "<div class='ig-step'><h3>Geen risico bij gelijke stand</h3><p>Als het 0-0 of 1-1 staat, is een punt meenemen een prima resultaat. Niet alles op alles gooien en terugkomen met lege handen.</p></div>",
  "</div>"
].join('\n');

let r = wasmeer;

r = r.replace('<title>Wedstrijdanalyse Wasmeer 2 - ASC Nieuwland 3</title>',
              '<title>Wedstrijdanalyse Spakenburg 4 - ASC Nieuwland 3</title>');
r = r.replace('--wa:#d6342c;', '--wa:#003F87;');
r = r.replace('color-mix(in srgb,#d6342c 16%,transparent)', 'color-mix(in srgb,#003F87 16%,transparent)');
r = r.replace('background:linear-gradient(115deg,#7d1410 0%,#2a0d0c 38%,#0d1633 62%,#1d3c8c 100%)',
              'background:linear-gradient(115deg,#001845 0%,#001233 38%,#0d1633 62%,#1d3c8c 100%)');

r = r.split("Wasmeer in cijfers \xb7 competitie").join("Spakenburg in cijfers \xb7 competitie");
r = r.split("Rood is een sterk punt van Wasmeer, blauw een kans voor Nieuwland.").join("Donkerblauw is een sterk punt van Spakenburg, lichtblauw een kans voor Nieuwland.");
r = r.split("Wasmeer 2 tegen Nieuwland 3").join("Spakenburg 4 tegen Nieuwland 3");
r = r.split("Tijdlijn \xb7 uit de Instagram-posts van Wasmeer").join("Tijdlijn \xb7 resultaten van Spakenburg 4");
r = r.split("Het seizoen van Wasmeer tot nu toe").join("Het seizoen van Spakenburg 4 tot nu toe");
r = r.split("Rustig beginnen, sterk na rust, lek in het slot").join("Doelenmomenten dit seizoen");
r = r.split("Stop Laurens en Victor, stop Wasmeer").join("Spakenburg 4 \xb7 Sleutelspelers");
r = r.split("Wat Wasmeer zelf over zichzelf zegt").join("Wat Spakenburg 4 zelf over zichzelf zegt");
r = r.split("Instagram-posts van Wasmeer Zaterdag 2").join("Instagram-posts van Spakenburg 4");
r = r.split("Wasmeer scoorde in elk competitieduel.").join("Spakenburg scoort gemiddeld meer dan 4 goals per duel.");
r = r.split("De nul hielden ze nog nooit.").join("Defensief valt er nog wat te winnen.");
r = r.split("Bij Sporting ging een 5-2 voorsprong nog verloren.").join("Let op in de slotminuten.");
r = r.split("Gescoord door Wasmeer").join("Gescoord door Spakenburg");
r = r.split("Tegengoals Wasmeer (jullie kans)").join("Tegengoals Spakenburg (jullie kans)");
r = r.split("style='background:#d6342c'").join("style='background:#003F87'");
r = r.split("data-where='team=Wasmeer 2'").join("data-where='team=Spakenburg 4'");
r = r.split("<span>Wasmeer 2").join("<span>Spakenburg 4");
r = r.split("van Wasmeer 2, hele seizoen").join("van Spakenburg 4, hele seizoen");
r = r.split("Logo HSV Wasmeer").join("Logo SV Spakenburg");
r = r.split("alt='Logo SV Spakenburg'").join("alt='Logo SV Spakenburg'"); // idempotent

// --- Analysis text (expanded section) ---
r = r.split("De bekerpoule won Wasmeer met").join("De bekerpoule won Spakenburg 4 met");
r = r.split("Begin fel, Wasmeer start traag.").join("Begin fel, zet vroeg druk.");
r = r.split("Bij NVC waren Laurens en Victor op vakantie, en Wasmeer verloor in de slotminuten. Bij hun terugkeer maakten ze allebei een hattrick tegen Loosdrecht.").join("Spakenburg 4 heeft dit seizoen een sterk aanvalsrecord met gemiddeld meer dan vier goals per duel.");
r = r.split("Daar won Wasmeer met 7-1 van Loosdrecht, volgens de caption in de blubber. Dat klinkt als natuurgras: neem schroefnoppen mee als het regent.").join("Sportpark De Westmaat is de thuishaven van Spakenburg 4.");
r = r.split("<h3>Wasmeer 2</h3>").join("<h3>Spakenburg 4</h3>");
r = r.split("Spelers Wasmeer 2 \xb7 competitie").join("Spelers Spakenburg 4 \xb7 competitie");
r = r.split("als Wasmeer-goal").join("als Spakenburg-goal");

// --- JS computation code (q=straight single quote, avoids editor curly-quote conversion) ---
var q = String.fromCharCode(39);
r = r.split(q+"Wasmeer 2: thuis, uit en totaal"+q).join(q+"Spakenburg 4: thuis, uit en totaal"+q);
r = r.split(q+"Competitieduels van Wasmeer 2 opgeteld; de beker telt niet mee."+q).join(q+"Competitieduels van Spakenburg 4 opgeteld; de beker telt niet mee."+q);
r = r.split(q+"Wasmeer 2: bekerpoule"+q).join(q+"Spakenburg 4: bekerpoule"+q);
r = r.split(q+"De drie bekerpouleduels van Wasmeer 2 opgeteld."+q).join(q+"De drie bekerpouleduels van Spakenburg 4 opgeteld."+q);
r = r.split(q+"Wasmeer 2: wedstrijdpatronen"+q).join(q+"Spakenburg 4: wedstrijdpatronen"+q);
r = r.split("x.team === "+q+"Wasmeer"+q).join("x.team === "+q+"Spakenburg"+q);
r = r.split("r.team === "+q+"Wasmeer"+q).join("r.team === "+q+"Spakenburg"+q);
r = r.split(q+"Wasmeer 2: spelers in de competitie"+q).join(q+"Spakenburg 4: spelers in de competitie"+q);
r = r.split(q+"Wasmeer 2: goals en assists hele seizoen"+q).join(q+"Spakenburg 4: goals en assists hele seizoen"+q);
r = r.split(q+"Wasmeer 2: goals per kwartier"+q).join(q+"Spakenburg 4: goals per kwartier"+q);
r = r.split(q+"Doelpunten voor en tegen Wasmeer 2 in de competitie, per blok van vijftien minuten."+q).join(q+"Doelpunten voor en tegen Spakenburg 4 in de competitie, per blok van vijftien minuten."+q);
r = r.split("vp("+q+"Wasmeer 2"+q+")").join("vp("+q+"Spakenburg 4"+q+")");
r = r.split(q+"Punten per duel: Wasmeer thuis, Nieuwland uit"+q).join(q+"Punten per duel: Spakenburg thuis, Nieuwland uit"+q);
r = r.split("r.locatie === "+q+"Thuis"+q+" ? "+q+"Wasmeer 2 - "+q).join("r.locatie === "+q+"Thuis"+q+" ? "+q+"Spakenburg 4 - "+q);
r = r.split(q+" - Wasmeer 2"+q).join(q+" - Spakenburg 4"+q);
r = r.split("r.team === "+q+"Wasmeer 2"+q+" ? "+q+"hl-w"+q).join("r.team === "+q+"Spakenburg 4"+q+" ? "+q+"hl-w"+q);
r = r.split(q+"Goals voor en tegen Wasmeer 2 per kwartier"+q).join(q+"Goals voor en tegen Spakenburg 4 per kwartier"+q);
r = r.split(q+"Tegengoals Wasmeer"+q).join(q+"Tegengoals Spakenburg"+q);

const leadOld = r.indexOf("<p class='ig-lead'");
const leadEndI = r.indexOf('</p>', leadOld) + 4;
r = r.substring(0, leadOld) + newLead + r.substring(leadEndI);

const gpDivStart = r.indexOf("<div class='ig-plan'>");
const gpDivEnd   = balancedDiv(r, gpDivStart);
r = r.substring(0, gpDivStart) + newGameplan + r.substring(gpDivEnd);

const heroStart = r.indexOf("<section id='wedstrijd' class='ig-hero'>");
const heroEnd   = r.indexOf('</section>', heroStart) + '</section>'.length;
r = r.substring(0, heroStart) + newHero + r.substring(heroEnd);

const ds = r.indexOf('window.DASH_DATA=') + 'window.DASH_DATA='.length;
const de = r.indexOf('window.dash=', ds);
const oldDashBlock = r.substring(ds - 'window.DASH_DATA='.length, de);
r = r.replace(oldDashBlock, 'window.DASH_DATA=' + JSON.stringify(newDash) + ';\n');

const bfPattern = "<span>Spakenburg 4<img src='";
const bfIdx = r.indexOf(bfPattern);
if (bfIdx >= 0) {
  const bfSrcStart = bfIdx + bfPattern.length;
  const bfSrcEnd   = r.indexOf("'", bfSrcStart);
  r = r.substring(0, bfSrcStart) + spLogo + r.substring(bfSrcEnd);
}
r = r.split("alt='Logo HSV Wasmeer'").join("alt='Logo SV Spakenburg'");

fs.mkdirSync(outDir, {recursive: true});
fs.writeFileSync(outPath, r, 'utf8');

const sizeKB = Math.round(fs.statSync(outPath).size / 1024);
console.log('Klaar. Bestandsgrootte: ' + sizeKB + ' KB');

const bodyCheck = r.replace(/window\.DASH_DATA=[\s\S]+?;\n/, '');
const hits = (bodyCheck.match(/Wasmeer/g) || []);
console.log('Resterende "Wasmeer" hits (buiten DASH_DATA): ' + hits.length);
let pos = bodyCheck.indexOf('Wasmeer');
let shown = 0;
while (pos >= 0 && shown < 5) {
  console.log('  ' + bodyCheck.substring(Math.max(0,pos-40), pos+80).replace(/\n/g,' '));
  pos = bodyCheck.indexOf('Wasmeer', pos + 1);
  shown++;
}
