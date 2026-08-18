const ACTIONS = [
  { id:"transit", pillar:"Infrastructure", title:"Resilient transit corridor", body:"Electrified rail and bus rapid transit replacing single-occupancy road trips.", points:2 },
  { id:"bridges", pillar:"Infrastructure", title:"Climate-proofed bridges", body:"Retrofit critical crossings for flood, heat, and storm loads.", points:2 },
  { id:"rural", pillar:"Infrastructure", title:"Rural road access", body:"All-weather roads linking remote communities to clinics, schools, and markets.", points:2 },
  { id:"electrify", pillar:"Industry", title:"Factory electrification", body:"Swap fossil process heat for electric systems on renewable power.", points:2 },
  { id:"circular", pillar:"Industry", title:"Circular materials loop", body:"Recover and reuse by-products instead of extracting virgin material.", points:2 },
  { id:"sme", pillar:"Industry", title:"SME clean-tech finance", body:"Affordable credit so small producers can modernize their equipment.", points:1 },
  { id:"fiber", pillar:"Innovation", title:"National fiber backbone", body:"High-capacity broadband reaching underserved regions.", points:2 },
  { id:"rnd", pillar:"Innovation", title:"R&D and patent funding", body:"Public research investment that turns ideas into deployable technology.", points:2 },
  { id:"skills", pillar:"Innovation", title:"Digital skills access", body:"Training programmes so new infrastructure is actually usable by everyone.", points:1 }
];
const MAX = ACTIONS.reduce((s,a)=>s+a.points,0); // 16
const PILLARS = ["Infrastructure","Industry","Innovation"];
const TIERS = [
  { label:"Baseline", range:"0–5 points", img:"./assets/tier-1.jpg", verdict:"Systems are strained: aging assets, high emissions, and communities left off the network." },
  { label:"Transition", range:"6–11 points", img:"./assets/tier-2.jpg", verdict:"Momentum is building — cleaner industry and new links are visible, but coverage is uneven." },
  { label:"Regenerative", range:"12–16 points", img:"./assets/tier-3.jpg", verdict:"Infrastructure, industry, and innovation now reinforce each other: low-carbon and inclusive by design." }
];
const tierIndex = s => (s >= 12 ? 2 : s >= 6 ? 1 : 0);
const selected = new Set();

function metrics(score){
  const r = score / MAX;
  return [
    { label:"CO₂ avoided", value:(r*4.2).toFixed(1)+" Mt/yr", pct:r*100 },
    { label:"People newly connected", value:(Math.round(r*3.6*10)/10)+"M", pct:r*100 },
    { label:"Clean-industry jobs", value:Math.round(r*128)+"k", pct:r*100 },
    { label:"R&D intensity", value:(0.6+r*1.9).toFixed(2)+"% GDP", pct:(0.6+r*1.9)/2.5*100 },
    { label:"Resilience index", value:Math.round(38+r*54)+"/100", pct:38+r*54 }
  ];
}

const cardsEl = document.getElementById("cards");
PILLARS.forEach(p => {
  const wrap = document.createElement("div");
  wrap.className = "pillar";
  wrap.innerHTML = `<p class="pillar-name">${p}</p><div class="card-row"></div>`;
  const row = wrap.querySelector(".card-row");
  ACTIONS.filter(a => a.pillar === p).forEach(a => {
    const b = document.createElement("button");
    b.className = "action";
    b.type = "button";
    b.setAttribute("aria-pressed","false");
    b.dataset.id = a.id;
    b.innerHTML = `<div class="action-top"><h3>${a.title}</h3><span class="pts">+${a.points}</span></div>
      <p>${a.body}</p><span class="state">Select</span>`;
    b.addEventListener("click", () => {
      if (selected.has(a.id)) selected.delete(a.id); else selected.add(a.id);
      render();
    });
    row.appendChild(b);
  });
  cardsEl.appendChild(wrap);
});

const legendEl = document.getElementById("legend");
TIERS.forEach(t => {
  const el = document.createElement("article");
  el.className = "tier-card";
  el.innerHTML = `<img src="${t.img}" alt="${t.label} tier scene" loading="lazy" width="1600" height="1000" />
    <div class="body"><div class="top"><h3>${t.label}</h3><span>${t.range}</span></div><p>${t.verdict}</p></div>`;
  legendEl.appendChild(el);
});

document.getElementById("reset").addEventListener("click", () => { selected.clear(); render(); });
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("navMobile").classList.toggle("open");
});

function render(){
  const score = ACTIONS.filter(a => selected.has(a.id)).reduce((s,a)=>s+a.points,0);
  const ti = tierIndex(score);

  document.querySelectorAll(".action").forEach(b => {
    const on = selected.has(b.dataset.id);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
    b.querySelector(".state").textContent = on ? "✓ Funded" : "Select";
  });

  document.querySelectorAll(".sim-bg").forEach(el => {
    el.classList.toggle("on", Number(el.dataset.tier) === ti);
  });

  document.getElementById("score").textContent = score;
  document.getElementById("scoreBar").style.width = (score / MAX * 100) + "%";
  document.getElementById("tierLabel").textContent = TIERS[ti].label;
  document.getElementById("tierRange").textContent = TIERS[ti].range;
  document.getElementById("tierVerdict").textContent = TIERS[ti].verdict;

  document.getElementById("metrics").innerHTML = metrics(score).map(m => `
    <div><div class="metric-top"><dt>${m.label}</dt><dd>${m.value}</dd></div>
    <div class="mbar"><div style="width:${Math.min(100,m.pct)}%"></div></div></div>`).join("");

  document.querySelectorAll(".tier-card").forEach((el,i) => el.classList.toggle("active", i === ti));
}
render();
