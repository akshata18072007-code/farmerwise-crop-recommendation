const keys = ["N", "P", "K", "ph", "temperature", "humidity", "rainfall"];
const BACKEND_URL = "https://farmerwise-backend-2" + "about:sanitized";
function getInputs() {
  const v = {};
  for (const k of keys) {
    const el = document.getElementById(k);
    if (!el || el.value === "" || isNaN(Number(el.value))) return null;
    v[k] = Number(el.value);
  }
  return v;
}

async function recommend() {
  const v = getInputs();
  const status = document.getElementById("status");
  const results = document.getElementById("results");

  if (!v) {
    status.textContent = "Please enter valid numbers for all 7 fields.";
    results.innerHTML = "";
    return;
  }

  status.textContent = "Connecting to backend server for crop prediction...";
  results.innerHTML = "";

  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(v)
    });

    if (!response.ok) throw new Error("Server error");

    const data = await response.json();
    const ranked = data.recommendations;

    status.textContent = `Top match from Backend API: ${ranked[0].name} (${ranked[0].score}% suitability)`;

    const badges = [
      { label: "Nitrogen (N)", val: v.N },
      { label: "Phosphorus (P)", val: v.P },
      { label: "Potassium (K)", val: v.K },
      { label: "Soil pH", val: v.ph },
      { label: "Temperature", val: v.temperature + "°C" },
      { label: "Humidity", val: v.humidity + "%" },
      { label: "Rainfall", val: v.rainfall + " mm" }
    ];

    results.innerHTML = ranked.map((c, idx) => `
      <div class="crop-card ${idx === 0 ? "top-pick" : ""}">
        <div class="crop-header">
          <h3>${idx === 0 ? "⭐ " : ""}${c.name}</h3>
          <span class="score-badge">${c.score}% Match</span>
        </div>
        <p>${c.desc}</p>
        <div class="param-list">
          ${badges.map(b => `<span class="param-tag">${b.label}: ${b.val}</span>`).join("")}
        </div>
      </div>
    `).join("");

  } catch (error) {
    status.textContent = "Backend server is waking up (takes ~30s on free tier). Please click Recommend again!";
    console.error(error);
  }
}

document.getElementById("cropForm").addEventListener("submit", function (e) {
  e.preventDefault();
  recommend();
});

document.getElementById("sampleBtn").addEventListener("click", function () {
  const sample = { N: 80, P: 45, K: 42, ph: 6.4, temperature: 25, humidity: 82, rainfall: 200 };
  for (const k of keys) document.getElementById(k).value = sample[k];
  recommend();
});

document.getElementById("resetBtn").addEventListener("click", function () {
  document.getElementById("cropForm").reset();
  document.getElementById("results").innerHTML = "";
  document.getElementById("status").textContent = "Enter soil and climate values above to get crop recommendations.";
});
