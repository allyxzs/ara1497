// Trilingual web page: ice-shell cutaway hero, world pills, ranking.
// English is the default; the EN/PT/ES selector saves the preference.
export const I18N = {
  en: { title: "Ocean Worlds Explorer", sub: "Europa, Enceladus and the hidden oceans - scored locally",
    ice: "Ice shell", ocean: "Ocean", rock: "Rocky core", depth: "Probe depth", km: "km",
    temp: "Est. temperature", pressure: "Est. pressure", layer: "Layer",
    ranking: "World ranking", score: "Score", band: "Band", melt: "Melt-probe days (10 m/day)",
    signal: "Signal delay (min)", best: "Best candidate", easiest: "Easiest access", mean: "Mean score",
    tryTitle: "Score your own world", name: "Name", iceKm: "Ice (km)", oceanKm: "Ocean (km)",
    tidal: "Tidal heat (mW/m2)", plume: "Active plumes", dist: "Distance (AU)", calc: "Calculate",
    result: "Result", notes: "Notes", loading: "Loading demo worlds...",
    disclaimer: "Planning estimates from rounded inputs - not measurements and not a mission design. Confirm with orbiter data.",
    prime: "prime", promising: "promising", intriguing: "intriguing", harsh: "harsh" },
  pt: { title: "Explorador de Mundos Oceânicos", sub: "Europa, Encélado e os oceanos escondidos - pontuados localmente",
    ice: "Crosta de gelo", ocean: "Oceano", rock: "Núcleo rochoso", depth: "Profundidade da sonda", km: "km",
    temp: "Temperatura est.", pressure: "Pressão est.", layer: "Camada",
    ranking: "Ranking dos mundos", score: "Pontuação", band: "Faixa", melt: "Dias de sonda de fusão (10 m/dia)",
    signal: "Atraso do sinal (min)", best: "Melhor candidato", easiest: "Acesso mais fácil", mean: "Pontuação média",
    tryTitle: "Pontue seu próprio mundo", name: "Nome", iceKm: "Gelo (km)", oceanKm: "Oceano (km)",
    tidal: "Calor de maré (mW/m2)", plume: "Plumas ativas", dist: "Distância (UA)", calc: "Calcular",
    result: "Resultado", notes: "Notas", loading: "Carregando mundos da demo...",
    disclaimer: "Estimativas de planejamento a partir de valores arredondados - não são medições nem projeto de missão. Confirme com dados de orbitadores.",
    prime: "excelente", promising: "promissor", intriguing: "intrigante", harsh: "hostil" },
  es: { title: "Explorador de Mundos Oceánicos", sub: "Europa, Encélado y los océanos ocultos - puntuados localmente",
    ice: "Corteza de hielo", ocean: "Océano", rock: "Núcleo rocoso", depth: "Profundidad de la sonda", km: "km",
    temp: "Temperatura est.", pressure: "Presión est.", layer: "Capa",
    ranking: "Clasificación de mundos", score: "Puntuación", band: "Nivel", melt: "Días de sonda de fusión (10 m/día)",
    signal: "Retardo de señal (min)", best: "Mejor candidato", easiest: "Acceso más fácil", mean: "Puntuación media",
    tryTitle: "Puntúa tu propio mundo", name: "Nombre", iceKm: "Hielo (km)", oceanKm: "Océano (km)",
    tidal: "Calor de marea (mW/m2)", plume: "Penachos activos", dist: "Distancia (UA)", calc: "Calcular",
    result: "Resultado", notes: "Notas", loading: "Cargando mundos de la demo...",
    disclaimer: "Estimaciones de planificación con valores redondeados: no son mediciones ni un diseño de misión. Confirma con datos de orbitadores.",
    prime: "excelente", promising: "prometedor", intriguing: "intrigante", harsh: "hostil" },
} as const;
export type Lang = keyof typeof I18N;

export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1497 Ocean Worlds Explorer</title>
<style>
:root{--acc:#67e8f9;--bg:#04141c;--panel:rgba(10,42,56,.72);--line:#164e63;--txt:#ecfeff;--mut:#a5c8d4}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 80% -10%,#0e3a4d,var(--bg));color:var(--txt)}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
h1{margin:0;font-size:clamp(28px,5vw,46px)} .sub{color:var(--mut);margin-top:4px}
.langs{display:flex;gap:8px}.langs button{border:1px solid var(--acc);background:transparent;color:var(--txt);border-radius:999px;padding:8px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:var(--acc);color:#04222e}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;margin-top:20px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:20px;backdrop-filter:blur(8px)}
.big{font-size:52px;font-weight:800;color:var(--acc);line-height:1}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.pills button{border-radius:999px;border:1px solid var(--line);background:#082f3f;color:var(--txt);padding:8px 14px;cursor:pointer}
.pills button.on{background:var(--acc);color:#04222e;font-weight:700}
table{width:100%;border-collapse:collapse}td,th{padding:8px 6px;border-bottom:1px solid var(--line);text-align:left}
input{width:100%;padding:10px;border-radius:12px;border:1px solid var(--line);background:#062633;color:var(--txt);margin:4px 0 10px}
label{color:var(--mut);font-size:14px}.go{background:var(--acc);color:#04222e;border:0;border-radius:999px;padding:12px 26px;font-weight:800;cursor:pointer}
input[type=range]{accent-color:var(--acc)} .mut{color:var(--mut)} .disc{color:var(--mut);font-size:13px;margin-top:18px}
.stats{display:flex;flex-wrap:wrap;gap:22px}.stats div{min-width:130px}
</style></head><body><div class="wrap">
<header><div><h1 data-i="title"></h1><div class="sub" data-i="sub"></div></div>
<nav class="langs" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="card">
<svg viewBox="0 0 420 340" width="100%" role="img" aria-label="Ice shell cutaway">
<defs><clipPath id="moon"><circle cx="210" cy="175" r="150"/></clipPath></defs>
<g clip-path="url(#moon)">
<rect x="60" y="25" width="300" height="90" fill="#e0f7ff"/>
<rect x="60" y="115" width="300" height="120" fill="#0891b2"/>
<rect x="60" y="235" width="300" height="90" fill="#155e75"/>
<path d="M60 115 Q140 95 210 115 T360 115" stroke="#67e8f9" stroke-width="4" fill="none"/>
</g>
<circle cx="210" cy="175" r="150" fill="none" stroke="#67e8f9" stroke-width="3"/>
<line id="probeLine" x1="210" y1="2" x2="210" y2="70" stroke="#f8fafc" stroke-width="4"/>
<circle id="probe" cx="210" cy="74" r="9" fill="#facc15"/>
<text x="84" y="76" fill="#083344" font-weight="bold" data-i="ice"></text>
<text x="84" y="182" fill="#ecfeff" font-weight="bold" data-i="ocean"></text>
<text x="84" y="282" fill="#cffafe" font-weight="bold" data-i="rock"></text>
</svg>
<div class="pills" id="worldPills"></div>
<label><span data-i="depth"></span>: <b id="depthVal">10</b> <span data-i="km"></span></label>
<input type="range" id="depth" min="0" max="160" value="10">
<div class="stats">
<div><div class="mut" data-i="layer"></div><div class="big" id="layerVal" style="font-size:30px">-</div></div>
<div><div class="mut" data-i="temp"></div><div class="big" id="tempVal" style="font-size:30px">-</div></div>
<div><div class="mut" data-i="pressure"></div><div class="big" id="presVal" style="font-size:30px">-</div></div>
</div></section>
<section class="card"><h2 data-i="ranking"></h2><div id="rank" class="mut"></div>
<div class="stats" style="margin-top:16px">
<div><div class="mut" data-i="best"></div><div class="big" id="best" style="font-size:30px">-</div></div>
<div><div class="mut" data-i="easiest"></div><div class="big" id="easiest" style="font-size:30px">-</div></div>
<div><div class="mut" data-i="mean"></div><div class="big" id="mean" style="font-size:30px">-</div></div>
</div></section>
<section class="card"><h2 data-i="tryTitle"></h2>
<label data-i="name"></label><input id="fName" value="My World">
<label data-i="iceKm"></label><input id="fIce" type="number" value="12" min="0">
<label data-i="oceanKm"></label><input id="fOcean" type="number" value="80" min="0">
<label data-i="tidal"></label><input id="fTidal" type="number" value="45" min="0">
<label data-i="dist"></label><input id="fDist" type="number" value="6" min="0.1" step="0.1">
<label><input id="fPlume" type="checkbox" style="width:auto"> <span data-i="plume"></span></label><br><br>
<button class="go" id="calc" data-i="calc"></button>
<div id="out" style="margin-top:14px"></div></section>
</div><p class="disc" data-i="disclaimer"></p></div>
<script>
const I18N=${JSON.stringify(I18N)};
let lang=localStorage.getItem("ara1497-lang")||"en"; if(!I18N[lang])lang="en";
let worlds=[],current=null;
const $=id=>document.getElementById(id);
function t(k){return I18N[lang][k]||k}
function applyLang(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 renderRank();updateProbe();}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1497-lang",lang);applyLang()});
function renderRank(){if(!worlds.length){$("rank").textContent=t("loading");return}
 $("rank").innerHTML="<table><tr><th></th><th>"+t("score")+"</th><th>"+t("band")+"</th><th>"+t("melt")+"</th><th>"+t("signal")+"</th></tr>"+
 worlds.map(w=>"<tr><td><b>"+w.name+"</b></td><td>"+w.score+"</td><td>"+t(w.band)+"</td><td>"+w.meltDaysAt10m+"</td><td>"+w.signalDelayMin+"</td></tr>").join("")+"</table>"}
function updateProbe(){const d=+$("depth").value;$("depthVal").textContent=d;
 const ice=current?current.iceKm:20, ocean=current?current.oceanKm:100;
 const frac=Math.min(1,d/(ice+ocean));const y=30+frac*290;
 $("probe").setAttribute("cy",y);$("probeLine").setAttribute("y2",y-6);
 const layer=d<ice?t("ice"):d<ice+ocean?t("ocean"):t("rock");
 $("layerVal").textContent=layer;
 const tempK=d<ice?100+(173*d/Math.max(ice,1)):273;
 $("tempVal").textContent=Math.round(tempK)+" K";
 $("presVal").textContent=(d*1.3).toFixed(0)+" MPa";}
$("depth").oninput=updateProbe;
fetch("/api/demo").then(r=>r.json()).then(d=>{worlds=d.worlds;
 $("best").textContent=d.summary.best;$("easiest").textContent=d.summary.easiestAccess;$("mean").textContent=d.summary.meanScore;
 const demo={Europa:{iceKm:20,oceanKm:100},Enceladus:{iceKm:5,oceanKm:40},Titan:{iceKm:60,oceanKm:200},Ganymede:{iceKm:90,oceanKm:100},Callisto:{iceKm:80,oceanKm:50},Triton:{iceKm:30,oceanKm:60}};
 $("worldPills").innerHTML=worlds.map((w,i)=>'<button data-w="'+w.name+'" class="'+(i===0?"on":"")+'">'+w.name+"</button>").join("");
 document.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-w]").forEach(x=>x.classList.remove("on"));b.classList.add("on");current=demo[b.dataset.w];updateProbe()});
 current=demo[worlds[0].name];applyLang();});
$("calc").onclick=async()=>{const body={worlds:[{name:$("fName").value,iceKm:+$("fIce").value,oceanKm:+$("fOcean").value,tidalHeatMwM2:+$("fTidal").value,distanceAU:+$("fDist").value,plume:$("fPlume").checked}]};
 const r=await fetch("/api/explore",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
 const d=await r.json();const w=d.worlds?d.worlds[0]:null;
 $("out").innerHTML=w?"<div class='big'>"+w.score+"</div><b>"+w.name+"</b> · "+t(w.band)+"<br><span class='mut'>"+t("notes")+": "+(w.notes.join(", ")||"-")+"</span>":"<span class='mut'>"+(d.error||"error")+"</span>";};
applyLang();
</script></body></html>`;
}
