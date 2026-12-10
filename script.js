const crops = [
  { name: "Rice 🌾", d: "Warm, humid conditions and substantial water availability.", n:, p:, k:, ph: [5.0, 7.0], temperature:, humidity:, rainfall:, tips: ["Ensure proper bunding to retain standing water.", "Apply nitrogen in split doses for better yield.", "Monitor regularly for blast and sheath blight."] },
  { name: "Wheat 🌿", d: "A cool-season cereal; avoid excessive heat during grain development.", n:, p:, k:, ph: [6.0, 7.5], temperature:, humidity:, rainfall:, tips: ["Sow timely to avoid terminal heat stress.", "Irrigate at critical crown root initiation stage.", "Use certified rust-resistant seed varieties."] },
  { name: "Maize 🌽", d: "Versatile crop that needs suitable warmth and moisture.", n:, p:, k:, ph: [5.5, 7.5], temperature:, humidity:, rainfall:, tips: ["Ensure well-drained soil to prevent waterlogging.", "Control weeds early within the first 30 days.", "Apply zinc sulfate if leaves show pale stripes."] },
  { name: "Cotton ☁️", d: "Warm-season crop commonly grown in well-drained soils.", n:, p:, k:, ph: [5.5, 8.0], temperature:, humidity:, rainfall:, tips: ["Avoid excess nitrogen to prevent heavy vegetative growth.", "Monitor for bollworms and sucking pests.", "Ensure good drainage during heavy monsoon spells."] },
  { name: "Groundnut 🥜", d: "Often performs in warm conditions and well-drained soils.", n:, p:, k:, ph: [5.5, 7.0], temperature:, humidity:, rainfall:, tips: ["Apply gypsum at flowering for proper pod filling.", "Grow in loose, sandy-loam soil for easy pegging.", "Avoid water stagnation at all growth stages."] },
  { name: "Chickpea 🌱", d: "Cool-season pulse that generally prefers moderate moisture.", n:, p:, k:, ph: [6.0, 8.0], temperature:, humidity:, rainfall:, tips: ["Treat seeds with Rhizobium culture before sowing.", "Avoid heavy irrigation during flowering.", "Nip terminal buds to encourage branching."] },
  { name: "Millet 🌾", d: "Some millet types tolerate drier conditions; type is region-specific.", n:, p:, k:, ph: [5.5, 7.5], temperature:, humidity:, rainfall:, tips: ["Ideal for low-rainfall and dryland farming.", "Thin seedlings early to maintain proper spacing.", "Requires minimal chemical fertilizer inputs."] },
  { name: "Sorghum 🌾", d: "Warm-season cereal with useful drought tolerance once established.", n:, p:, k:, ph: [5.5, 8.0], temperature:, humidity:, rainfall:, tips: ["Conserve soil moisture through mulching.", "Watch for shoot fly in early seedling stages.", "Harvest at physiological maturity to avoid grain mold."] },
  { name: "Sugarcane 🎋", d: "Long-duration crop needing warmth, water and careful planning.", n:, p:, k:, ph: [6.0, 7.8], temperature:, humidity:, rainfall:, tips: ["Use healthy, disease-free three-budded setts.", "Perform earthing-up to prevent lodging.", "Maintain regular irrigation during the formative phase."] },
  { name: "Pigeon pea 🌿", d: "Pulse crop suited to warm conditions and some rainfed systems.", n:, p:, k:, ph: [5.5, 7.5], temperature:, humidity:, rainfall:, tips: ["Ensure ridge-and-furrow planting to avoid wilt.", "Intercrop with short-duration cereals or pulses.", "Monitor for pod borer at flowering and podding."] },
  { name: "Soybean 🫘", d: "Warm-season legume needing suitable moisture and drainage.", n:, p:, k:, ph: [6.0, 7.5], temperature:, humidity:, rainfall:, tips: ["Inoculate seeds with Bradyrhizobium japonicum.", "Keep fields weed-free during the first 45 days.", "Harvest promptly when pods turn yellow-brown."] },
  { name: "Potato 🥔", d: "Cool-season crop requiring suitable soil and water management.", n:, p:, k:, ph: [5.0, 6.5], temperature:, humidity:, rainfall:, tips: ["Use certified disease-free seed tubers.", "Earth up ridges to prevent greening of tubers.", "Monitor closely for late blight in cool, humid weather."] }
];

const ids = ["nitrogen", "phosphorus", "potassium", "ph", "temperature", "humidity", "rainfall"];

function getValues() {
  let v = {};
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el || el.value.trim() === "") throw new Error("Please enter " + id);
    v[id] = Number(el.value);
  }
  return v;
}

function score(v, c) {
  let d = 0;
  const keys = [
    [v.nitrogen, c.n],
    [v.phosphorus, c.p],
    [v.potassium, c.k],
    [v.ph, c.ph],
    [v.temperature, c.temperature],
    [v.humidity, c.humidity],
    [v.rainfall, c.rainfall]
  ];
  keys.forEach(([val, range]) => {
    if (val < range[0]) d += (range[0] - val) / (range[1] - range[0] || 1);
    else if (val > range[1]) d += (val - range[1]) / (range[1] - range[0] || 1);
  });
  return Math.max(0, Math.round(100 - (d / keys.length) * 50));
}

function getMatches(v) {
  return crops
    .map((c) => ({ c, match: score(v, c) }))
    .sort((a, b) => b.match - a.match)
    .slice(0, 3);
}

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

document.getElementById("sampleBtn").addEventListener("click", () => {
  const s = { nitrogen: 90, phosphorus: 42, potassium: 43, ph: 6.5, temperature: 25, humidity: 80, rainfall: 200 };
  ids.forEach((id) => (document.getElementById(id).value = s[id]));
});

document.getElementById("cropForm").addEventListener("reset", () => {
  document.getElementById("results").hidden = true;
});

document.getElementById("printBtn").addEventListener("click", () => window.print());