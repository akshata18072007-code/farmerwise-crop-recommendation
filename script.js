const BACKEND_URL = "https://farmerwise-backend-1.onrender.com";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cropForm");

  const stateSelect = document.getElementById("fw-state");
  const districtSelect = document.getElementById("fw-district");
  const soilSelect = document.getElementById("fw-soil");
  const seasonSelect = document.getElementById("fw-season");

  const results = document.getElementById("results");
  const summary = document.getElementById("summary");
  const cards = document.getElementById("cards");
  const tbody = document.getElementById("tbody");
  const tips = document.getElementById("tips");
  const sampleBtn = document.getElementById("sampleBtn");
  const printBtn = document.getElementById("printBtn");

  // State options
  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
    "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
    "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
    "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep",
    "Puducherry"
  ];

  states.forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  });

  // Allow the user to enter a district name.
  // The district name is saved as farm information, not sent to the model.
  const districtInput = document.createElement("input");
  districtInput.type = "text";
  districtInput.id = "fw-district";
  districtInput.placeholder = "Enter your district";
  districtInput.required = true;
  districtInput.className = districtSelect.className;
  districtSelect.replaceWith(districtInput);

  const featureIds = [
    "soil_ph_h2o_0_5cm",
    "soil_total_n_g_kg_0_5cm",
    "soil_soc_g_kg_0_5cm",
    "soil_clay_pct_0_5cm",
    "soil_sand_pct_0_5cm",
    "soil_silt_pct_0_5cm",
    "temp_mean_c",
    "temp_max_c",
    "temp_min_c",
    "humidity_pct",
    "rainfall_mm",
    "solar_mj_m2_day",
    "wind_m_s",
    "elevation_m"
  ];

  // Example values for testing only.
  // These are not measured values for the selected location.
  const sampleValues = {
    soil_ph_h2o_0_5cm: 6.5,
    soil_total_n_g_kg_0_5cm: 1.2,
    soil_soc_g_kg_0_5cm: 15,
    soil_clay_pct_0_5cm: 25,
    soil_sand_pct_0_5cm: 40,
    soil_silt_pct_0_5cm: 35,
    temp_mean_c: 25,
    temp_max_c: 32,
    temp_min_c: 19,
    humidity_pct: 70,
    rainfall_mm: 100,
    solar_mj_m2_day: 18,
    wind_m_s: 2,
    elevation_m: 900
  };

  sampleBtn.addEventListener("click", () => {
    featureIds.forEach(id => {
      document.getElementById(id).value = sampleValues[id];
    });

    stateSelect.value = "Karnataka";
    districtInput.value = "Bengaluru";
    soilSelect.value = "Red Soil";
    seasonSelect.value = "Kharif (Monsoon)";
  });

  function showError(message) {
    results.hidden = false;
    summary.textContent = message;
    cards.innerHTML = "";
    tbody.innerHTML = "";
    tips.innerHTML = "";
  }

  function displayRecommendations(data) {
    const recommendations = data.recommendations || [];

    if (!recommendations.length) {
      showError("The model did not return any crop recommendations.");
      return;
    }

    results.hidden = false;
    summary.textContent =
      "Here are the crops predicted by the FarmerWise machine learning model.";

    cards.innerHTML = "";
    tbody.innerHTML = "";
    tips.innerHTML = "";

    recommendations.forEach((item, index) => {
      const cropName = item.crop || "Unknown crop";
      const probability = Number(item.probability);
      const score = Number(item.score);

      const probabilityText = Number.isFinite(probability)
        ? `${(probability * 100).toFixed(1)}%`
        : "Not available";

      const scoreText = Number.isFinite(score)
        ? score.toFixed(2)
        : "Not available";

      const card = document.createElement("div");
      card.className = "result-card";

      const heading = document.createElement("h3");
      heading.textContent = `${index + 1}. ${cropName}`;

      const probabilityPara = document.createElement("p");
      probabilityPara.textContent = `Model probability: ${probabilityText}`;

      const scorePara = document.createElement("p");
      scorePara.textContent = `Model score: ${scoreText}`;

      card.append(heading, probabilityPara, scorePara);
      cards.appendChild(card);

      const row = document.createElement("tr");

      const cropCell = document.createElement("td");
      cropCell.textContent = cropName;

      const probabilityCell = document.createElement("td");
      probabilityCell.textContent = probabilityText;

      row.append(cropCell, probabilityCell);
      tbody.appendChild(row);
    });

    const information = [
      "These are machine learning predictions based on the values entered.",
      "Model probability is not a guarantee of crop success or yield.",
      "Confirm crop suitability with local agricultural experts before planting."
    ];

    information.forEach(message => {
      const li = document.createElement("li");
      li.textContent = message;
      tips.appendChild(li);
    });

    results.scrollIntoView({ behavior: "smooth" });
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const payload = {};

    for (const id of featureIds) {
      const input = document.getElementById(id);
      const value = input.value.trim();

      if (value === "" || !Number.isFinite(Number(value))) {
        showError(`Please enter a valid value for ${id}.`);
        input.focus();
        return;
      }

      payload[id] = Number(value);
    }

    // Check that the three soil texture percentages total approximately 100.
    const textureTotal =
      payload.soil_clay_pct_0_5cm +
      payload.soil_sand_pct_0_5cm +
      payload.soil_silt_pct_0_5cm;

    if (Math.abs(textureTotal - 100) > 1) {
      showError(
        `Clay, sand and silt percentages should total 100. Your total is ${textureTotal}.`
      );
      return;
    }

    if (
      payload.temp_min_c > payload.temp_mean_c ||
      payload.temp_mean_c > payload.temp_max_c
    ) {
      showError(
        "Temperature values should follow: minimum ≤ mean ≤ maximum."
      );
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "Getting recommendations...";
    results.hidden = false;
    summary.textContent = "Connecting to the FarmerWise ML model...";
    cards.innerHTML = "";
    tbody.innerHTML = "";
    tips.innerHTML = "";

    try {
      const response = await fetch(`${BACKEND_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Prediction failed.");
      }

      displayRecommendations(data);

      // Add the selected farm details to the report.
      const farmDetails = document.createElement("p");
      farmDetails.textContent =
        `Location: ${stateSelect.value || "Not selected"}, ` +
        `${districtInput.value || "Not entered"} | ` +
        `Soil: ${soilSelect.value || "Not selected"} | ` +
        `Season: ${seasonSelect.value || "Not selected"}`;

      summary.appendChild(document.createElement("br"));
      summary.appendChild(farmDetails);

    } catch (error) {
      console.error("FarmerWise prediction error:", error);

      showError(
        `Could not get recommendations: ${error.message}. Please try again.`
      );
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });
});
