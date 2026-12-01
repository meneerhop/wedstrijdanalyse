const fs = require('fs');
let html = fs.readFileSync('C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/index.html', 'utf8');

// ── 1. Vervang volledige <style>…</style> ────────────────────────────────────
const styleStart = html.indexOf('<style>');
const styleEnd   = html.indexOf('</style>') + '</style>'.length;

const newStyle = `<style>
:root{--fg:#10131c;--muted:rgba(16,19,28,.5);--accent:#4f7df0}
*{box-sizing:border-box}
html{min-height:100%;background:#eef2fb;color:var(--fg);font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','SF Pro Text','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
body{margin:0;min-height:100vh;position:relative;overflow-x:hidden}

.bg{position:fixed;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(160deg,#f4f6fc,#e7ecf8)}
.blob{position:absolute;border-radius:50%;filter:blur(60px);opacity:.75}
.b1{width:55vmax;height:55vmax;left:-15vmax;top:-18vmax;background:radial-gradient(circle,#4f7df0,rgba(79,125,240,0) 70%)}
.b2{width:48vmax;height:48vmax;right:-14vmax;top:-10vmax;background:radial-gradient(circle,#ff6a5c,rgba(255,106,92,0) 70%)}
.b3{width:45vmax;height:45vmax;left:20vmax;bottom:-20vmax;background:radial-gradient(circle,#a77bff,rgba(167,123,255,0) 70%)}
.b4{width:32vmax;height:32vmax;right:5vmax;bottom:5vmax;background:radial-gradient(circle,#5fd3e6,rgba(95,211,230,0) 70%);opacity:.55}
@media(prefers-reduced-motion:no-preference){
.b1{animation:drift1 22s ease-in-out infinite alternate}
.b2{animation:drift2 26s ease-in-out infinite alternate}
.b3{animation:drift3 30s ease-in-out infinite alternate}
@keyframes drift1{to{transform:translate(8vmax,6vmax) scale(1.08)}}
@keyframes drift2{to{transform:translate(-6vmax,8vmax) scale(.94)}}
@keyframes drift3{to{transform:translate(-8vmax,-6vmax) scale(1.06)}}
}

main{max-width:920px;margin:0 auto;padding:calc(28px + env(safe-area-inset-top)) 16px 56px;display:flex;flex-direction:column;gap:24px}

.glass{position:relative;isolation:isolate;border-radius:28px;
background:linear-gradient(135deg,rgba(255,255,255,.46),rgba(255,255,255,.18));
-webkit-backdrop-filter:blur(20px) saturate(220%) brightness(1.05);backdrop-filter:blur(20px) saturate(220%) brightness(1.05);
box-shadow:inset 0 1px 1.5px rgba(255,255,255,.95),inset 0 -1px 1px rgba(255,255,255,.35),0 2px 4px rgba(20,30,80,.04),0 20px 44px -20px rgba(20,30,80,.34)}
.glass::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;
background:radial-gradient(120% 70% at 18% 0%,rgba(255,255,255,.55),rgba(255,255,255,0) 55%)}
.glass::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
background:linear-gradient(140deg,rgba(255,255,255,.95),rgba(255,255,255,.22) 40%,rgba(255,255,255,.06) 65%,rgba(255,255,255,.7));
-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}

.logo{border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;
background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.98),rgba(255,255,255,.78));
box-shadow:inset 0 1px 1px #fff,inset 0 -3px 8px rgba(20,30,80,.08),0 8px 20px -8px rgba(20,30,80,.38),0 0 0 3px rgba(255,255,255,.4)}
.logo img{max-width:70%;max-height:74%;position:relative}

.head{display:flex;align-items:center;gap:18px;padding:22px 24px;flex-wrap:wrap}
.head .logo{width:72px;height:72px;flex:none}
.head h1{margin:0;font-size:1.6rem;font-weight:700;letter-spacing:-.04em}
.form{display:flex;gap:5px;margin-top:8px}
.pip{width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.66rem;font-weight:700;color:#fff;box-shadow:inset 0 1px 1px rgba(255,255,255,.6),0 2px 6px -1px rgba(0,0,0,.2)}
.W{background:linear-gradient(170deg,#5fd38f,#22874c)}.G{background:linear-gradient(170deg,#f5c75a,#bb8414)}.V{background:linear-gradient(170deg,#f37171,#b02c2c)}
.stats{display:flex;gap:8px;margin-left:auto}
.stat{text-align:center;min-width:66px;padding:8px 10px;border-radius:18px;background:rgba(255,255,255,.32);box-shadow:inset 0 1px 1px rgba(255,255,255,.9)}
.stat b{display:block;font-size:1.25rem;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.stat span{font-size:.66rem;color:var(--muted);font-weight:500}

.section-label{font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);margin:0 0 10px 2px}

.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.tile{display:flex;flex-direction:column;align-items:center;gap:9px;padding:20px 8px 16px;text-decoration:none;color:inherit;transition:transform .3s cubic-bezier(.2,.9,.3,1.3),box-shadow .3s ease}
a.tile:hover{transform:translateY(-3px) scale(1.025)}
a.tile:active{transform:scale(.97)}
.tile .logo{width:62px;height:62px}
.tile .teamnaam{font-size:.71rem;font-weight:600;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%;padding:0 4px;letter-spacing:-.01em}
.label{font-size:.8rem;font-weight:600;letter-spacing:-.01em;padding:6px 14px;border-radius:999px}
a.tile .label{color:#fff;background:linear-gradient(160deg,rgba(88,134,245,.95),rgba(42,84,194,.95));box-shadow:0 6px 16px -6px rgba(42,84,194,.65)}
div.tile{opacity:.5}
div.tile .logo{filter:grayscale(.5)}
div.tile .label{color:var(--muted);background:rgba(16,19,28,.07);box-shadow:none}
.tile .datum{font-size:.67rem;color:var(--muted);letter-spacing:.03em;margin-top:-3px}

.stand-wrap{margin:0 auto;width:100%;max-width:700px;padding:20px 24px 22px}
.stand-wrap h3{font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);margin:0 0 14px}
.stand-tbl .tm-logo{width:20px;height:20px;object-fit:contain;vertical-align:middle;margin-right:7px;border-radius:3px}
.stand-tbl{width:100%;border-collapse:collapse;font-size:.82rem}
.stand-tbl th,.stand-tbl td{padding:7px 8px;text-align:right;white-space:nowrap}
.stand-tbl td:nth-child(2){text-align:left;width:100%;padding-right:12px}
.stand-tbl thead tr{border-bottom:2px solid rgba(16,19,28,.1)}
.stand-tbl th{color:var(--muted);font-weight:600;font-size:.64rem;text-transform:uppercase;letter-spacing:.06em;padding-bottom:9px}
.stand-tbl tbody tr{border-bottom:1px solid rgba(16,19,28,.06)}
.stand-tbl tbody tr:last-child{border-bottom:none}
.stand-tbl tr.ons{background:rgba(79,125,240,.09)}
.stand-tbl tr.ons td{font-weight:700;color:var(--fg)}
.stand-tbl tr.ons td:first-child{color:var(--accent);font-weight:800}

@media(max-width:620px){
main{padding:calc(14px + env(safe-area-inset-top)) 10px 36px;gap:16px}
.glass{border-radius:22px}
.head{padding:16px 18px;gap:14px}
.head .logo{width:60px;height:60px}
.head h1{font-size:1.35rem}
.stats{margin-left:0;width:100%;justify-content:space-between}
.stat{flex:1;min-width:0;padding:7px 4px}
.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.tile{padding:18px 8px 14px;gap:8px}
.tile .logo{width:52px;height:52px}
.label{font-size:.76rem;padding:5px 11px}
.stand-wrap{padding:16px 16px 18px}
}
@media(max-width:380px){.head h1{font-size:1.2rem}.stat b{font-size:1.1rem}.stat span{font-size:.6rem}.stat{padding:6px 3px}}
@media(prefers-reduced-motion:reduce){.tile{transition:none}}
</style>`;

html = html.slice(0, styleStart) + newStyle + html.slice(styleEnd);

// ── 2. Voeg section-label toe vóór de grid ───────────────────────────────────
html = html.replace(
  '<section class="grid" id="tegels"></section>',
  '<p class="section-label">Speelschema 2026 · 2027</p><section class="grid" id="tegels"></section>'
);

// ── 3. Voeg teamnaam toe aan tile-render ─────────────────────────────────────
const oldTileRender = `t.append(logo(logoSrc(a.logo), 'Logo ' + a.team), el('span', 'label', a.map ? 'Analyse' : 'Volgt'), el('span', 'datum', a.datum));`;
const newTileRender = `t.append(logo(logoSrc(a.logo), 'Logo ' + a.team), el('span', 'teamnaam', a.team), el('span', 'label', a.map ? 'Analyse' : 'Volgt'), el('span', 'datum', a.datum));`;

if (html.includes(oldTileRender)) {
  html = html.replace(oldTileRender, newTileRender);
  console.log('Tile render: teamnaam toegevoegd');
} else {
  console.warn('Tile render: patroon niet gevonden');
}

fs.writeFileSync('C:/Users/MitchellHop/Documents/GitHub/wedstrijdanalyse/index.html', html);

console.log('teamnaam in HTML:', html.includes('teamnaam'));
console.log('section-label in HTML:', html.includes('section-label'));
console.log('4-cols grid:', html.includes('repeat(4,minmax'));
console.log('thead CSS:', html.includes('stand-tbl thead tr'));
console.log('Klaar!');
