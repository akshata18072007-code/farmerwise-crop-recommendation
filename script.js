// Demonstration crop matching using approximate ranges; not a validated ML model.
const crops=[
{name:"Rice",e:"🌾",d:"Warm, humid conditions and substantial water availability.",n:[60,120],p:[20,60],k:[20,60],ph:[5,7],temperature:[20,35],humidity:[65,95],rainfall:[1000,2500],tips:["Plan reliable water management.","Choose a locally recommended variety.","Check drainage and local planting dates."]},
{name:"Wheat",e:"🌿",d:"A cool-season cereal; avoid excessive heat during grain development.",n:[50,120],p:[20,60],k:[20,60],ph:[6,7.5],temperature:[10,25],humidity:[40,70],rainfall:[300,900],tips:["Check local sowing windows.","Avoid waterlogging.","Use a district-recommended variety."]},
{name:"Maize",e:"🌽",d:"Versatile crop that needs suitable warmth and moisture.",n:[60,140],p:[25,70],k:[25,80],ph:[5.5,7.5],temperature:[18,32],humidity:[50,85],rainfall:[500,1200],tips:["Ensure good drainage.","Follow soil-test nutrient advice.","Consider irrigation during dry spells."]},
{name:"Cotton",e:"☁️",d:"Warm-season crop commonly grown in well-drained soils.",n:[40,100],p:[20,60],k:[30,80],ph:[5.5,8],temperature:[21,35],humidity:[40,75],rainfall:[500,1100],tips:["Avoid waterlogged fields.","Use locally approved varieties.","Monitor pests through the season."]},
{name:"Groundnut",e:"🥜",d:"Often performs in warm conditions and well-drained soils.",n:[10,40],p:[20,60],k:[20,60],ph:[5.5,7],temperature:[20,32],humidity:[45,75],rainfall:[500,1000],tips:["Avoid standing water.","Check calcium and sulphur needs.","Use quality seed."]},
{name:"Chickpea",e:"🫘",d:"Cool-season pulse that generally prefers moderate moisture.",n:[10,40],p:[20,60],k:[15,50],ph:[6,8],temperature:[15,30],humidity:[30,60],rainfall:[300,700],tips:["Avoid excess irrigation.","Use locally suitable varieties.","Follow local pest advice."]},
{name:"Millet",e:"🌾",d:"Some millet types tolerate drier conditions; type is region-specific.",n:[20,70],p:[15,50],k:[15,50],ph:[5,7.5],temperature:[25,35],humidity:[30,65],rainfall:[300,800],tips:["Select the millet species grown locally.","Discuss rainfed suitability with an expert.","Use local sowing recommendations."]},
{name:"Sorghum",e:"🌱",d:"Warm-season cereal with useful drought tolerance once established.",n:[30,90],p:[15,50],k:[15,60],ph:[5.5,8],temperature:[25,35],humidity:[30,70],rainfall:[400,1000],tips:["Choose grain or fodder type.","Avoid sowing into very dry soil.","Check local pest advisories."]},
{name:"Sugarcane",e:"🎋",d:"Long-duration crop needing warmth, water and careful planning.",n:[80,180],p:[30,80],k:[40,120],ph:[6,8],temperature:[20,35],humidity:[60,90],rainfall:[1000,2000],tips:["Confirm water availability.","Check local market arrangements.","Use region-approved planting material."]},
{name:"Pigeon pea",e:"🫘",d:"Pulse crop suited to warm conditions and some rainfed systems.",n:[10,40],p:[20,60],k:[15,50],ph:[5.5,7.5],temperature:[20,35],humidity:[40,75],rainfall:[600,1200],tips:["Avoid prolonged waterlogging.","Choose maturity suited to rainfall.","Follow local pest management advice."]},
{name:"Soybean",e:"🫛",d:"Warm-season legume needing suitable moisture and drainage.",n:[10,40],p:[25,70],k:[25,80],ph:[6,7.5],temperature:[20,32],humidity:[50,80],rainfall:[450,1000],tips:["Ensure good drainage.","Follow local seed and inoculant advice.","Avoid water stress at flowering."]},
{name:"Potato",e:"🥔",d:"Cool-season crop requiring suitable soil and water management.",n:[60,140],p:[30,80],k:[60,160],ph:[5,6.5],temperature:[15,25],humidity:[50,80],rainfall:[500,900],tips:["Use certified suitable seed tubers.","Avoid waterlogging.","Check storage and market access."]}
];
const ids=["nitrogen","phosphorus","potassium","ph","temperature","humidity","rainfall"];
function getValues(){let v={};for(const id of ids){const el=document.getElementById(id);if(el.value.trim()==="")throw Error("Please enter "+id+".");v[id]=Number(el.value);if(!Number.isFinite(v[id])||el.validity.rangeUnderflow||el.validity.rangeOverflow)throw Error("Please enter a valid value for "+id+".");}return v;}
function score(v,r){let d=v<r[0]?r[0]-v:v>r[1]?v-r[1]:0;return Math.max(0,1-d/(Math.max(r[1]-r[0],1)*.8));}
function getMatches(v){return crops.map(c=>({...c,match:ids.reduce((s,k)=>s+score(v[k],c[k]),0)/ids.length})).sort((a,b)=>b.match-a.match).slice(0,3);}
document.getElementById("cropForm").addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    const v = getValues();
    const matches = getMatches(v);
    document.getElementById("summary").textContent = `Best match: ${matches[0].c.name} (${matches[0].match}% suitability)`;
    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";
    const params = [
      { label: "Nitrogen (N)", val: v.nitrogen, range: matches[0].c.n },
      { label: "Phosphorus (P)", val: v.phosphorus, range: matches[0].c.p },
      { label: "Potassium (K)", val: v.potassium, range: matches[0].c.k },
      { label: "Soil pH", val: v.ph, range: matches[0].c.ph },
      { label: "Temperature", val: v.temperature, range: matches[0].c.temperature },
      { label: "Humidity", val: v.humidity, range: matches[0].c.humidity },
      { label: "Rainfall", val: v.rainfall, range: matches[0].c.rainfall }
    ];
    params.forEach((p) => {
      const ok = p.val >= p.range[0] && p.val <= p.range[1];
      tbody.innerHTML += `<tr><td>${p.label}</td><td>${p.val}</td><td>${p.range[0]} – ${p.range[1]}</td><td>${ok ? "Optimal" : "Outside range"}</td></tr>`;
    });
    const list = document.getElementById("tips");
    list.innerHTML = "";
    matches[0].c.tips.forEach((t) => (list.innerHTML += `<li>${t}</li>`));
    document.getElementById("cards").innerHTML = matches
      .map((m, i) => `<article class="card"><h3>#${i + 1} ${m.c.name} (${m.match}%)</h3><p>${m.c.d}</p></article>`)
      .join("");
    document.getElementById("results").hidden = false;
  } catch (err) {
    alert(err.message);
  }
});
document.getElementById("sampleBtn").addEventListener("click",()=>{const v={nitrogen:90,phosphorus:42,potassium:43,ph:6.5,temperature:26,humidity:80,rainfall:900};for(const [k,val] of Object.entries(v))document.getElementById(k).value=val;});
document.getElementById("cropForm").addEventListener("reset",()=>document.getElementById("results").hidden=true);
document.getElementById("printBtn").addEventListener("click",()=>window.print());
