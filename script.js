const BACKEND_URL = "https://farmerwise-backend-1.onrender.com";
const LOCATION_API = "https://india-lgd-index-api.vercel.app/v1";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cropForm");
  const stateSelect = document.getElementById("fw-state");
  const districtField = document.getElementById("fw-district");
  const soilSelect = document.getElementById("fw-soil");
  const seasonSelect = document.getElementById("fw-season");
  const results = document.getElementById("results");
  const summary = document.getElementById("summary");
  const cards = document.getElementById("cards");
  const tbody = document.getElementById("tbody");
  const tips = document.getElementById("tips");
  const sampleBtn = document.getElementById("sampleBtn");
  const printBtn = document.getElementById("printBtn");

  if (
    !form || !stateSelect || !districtField ||
    !soilSelect || !seasonSelect || !results ||
    !summary || !cards || !tbody || !tips ||
    !sampleBtn || !printBtn
  ) {
    console.error("FarmerWise: Required HTML elements are missing.");
    return;
  }

  // Convert district field into a dropdown.
  const districtSelect = document.createElement("select");
  districtSelect.id = "fw-district";
  districtSelect.name = districtField.name || "district";
  districtSelect.required = true;
  districtSelect.disabled = true;
  districtSelect.innerHTML =
    '<option value="">Select State First</option>';

  districtField.replaceWith(districtSelect);

  // Six features expected by the new ML model.
  const featureIds = [
    "N",
    "P",
    "K",
    "ph",
    "temperature",
    "rainfall"
  ];

  // Demonstration values only.
  const sampleValues = {
    N: 90,
    P: 42,
    K: 43,
    ph: 6.5,
    temperature: 25,
    rainfall: 100
  };

  function showError(message) {
    results.hidden = false;
    summary.textContent = message;
    cards.innerHTML = "";
    tbody.innerHTML = "";
    tips.innerHTML = "";
  }

  // Load Indian States and Union Territories.
  async function loadStates() {
    stateSelect.disabled = true;
    stateSelect.innerHTML =
      '<option value="">Loading states...</option>';

    try {
      const response = await fetch(`${LOCATION_API}/states`);

      if (!response.ok) {
        throw new Error("States API request failed.");
      }

      const result = await response.json();

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid states response.");
      }

      stateSelect.innerHTML =
        '<option value="">Select State / UT</option>';

      result.data.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      result.data.forEach(state => {
        const option = document.createElement("option");
        option.value = state.code;
        option.textContent = state.name;
        stateSelect.appendChild(option);
      });

      stateSelect.disabled = false;

    } catch (error) {
      console.error("States loading error:", error);
      stateSelect.innerHTML =
        '<option value="">Could not load states. Refresh page.</option>';
    }
  }

  // Load districts for selected state.
  async function loadDistricts(stateCode) {
    districtSelect.disabled = true;
    districtSelect.innerHTML =
      '<option value="">Loading districts...</option>';

    if (!stateCode) {
      districtSelect.innerHTML =
        '<option value="">Select State First</option>';
      return;
    }

    try {
      const url = new URL(`${LOCATION_API}/districts`);
      url.searchParams.set("state", stateCode);

      const response = await fetch(url.toString());

      if (!response.ok) {
        throw new Error("Districts API request failed.");
      }

      const result = await response.json();

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid districts response.");
      }

      districtSelect.innerHTML =
        '<option value="">Select District</option>';

      result.data.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      result.data.forEach(district => {
        const option = document.createElement("option");
        option.value = district.name;
        option.textContent = district.name;
        districtSelect.appendChild(option);
      });

      districtSelect.disabled = false;

    } catch (error) {
      console.error("District loading error:", error);
      districtSelect.innerHTML =
        '<option value="">Could not load districts. Try again.</option>';
    }
  }

  stateSelect.addEventListener("change", () => {
    loadDistricts(stateSelect.value);
  });

  // Fill demonstration values.
  sampleBtn.addEventListener("click", async () => {
    featureIds.forEach(id => {
      const input = document.getElementById(id);
      if (input) input.value = sampleValues[id];
    });

    stateSelect.value = "29";
    await loadDistricts("29");

    districtSelect.value = "Bengaluru Urban";
    soilSelect.value = "Red Soil";
    seasonSelect.value = "Kharif (Monsoon)";
  });

  // Display crop recommendations.
  function displayRecommendations(data) {
    const recommendations = data.recommendations || [];

    if (!recommendations.length) {
      showError("The model did not return any crop recommendations.");
      return;
    }

    results.hidden = false;
    summary.textContent =
      "Crop predictions from the FarmerWise machine learning model:";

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
      probabilityPara.textContent =
        `Model probability: ${probabilityText}`;

      const scorePara = document.createElement("p");
      scorePara.textContent = `Model score: ${scoreText}`;

      card.append(heading, probabilityPara, scorePara);
      cards.appendChild(card);

      const row = document.createElement("tr");

      [cropName, probabilityText, scoreText].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

      tbody.appendChild(row);
    });

    const information = [
      "FarmerWise analyses soil nutrients and weather conditions to identify crops suitable for the farmer's land.",
      "The machine learning model ranks crops based on their suitability and provides clear recommendation scores and probabilities.",
      "These insights help farmers make informed decisions, improve crop selection, and support better agricultural productivity."
    ];

    information.forEach(message => {
      const li = document.createElement("li");
      li.textContent = message;
      tips.appendChild(li);
    });

    results.scrollIntoView({ behavior: "smooth" });
  }

  // Send six numerical values to the backend.
  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!stateSelect.value || !districtSelect.value) {
      showError("Please select both your state and district.");
      return;
    }

    if (!soilSelect.value || !seasonSelect.value) {
      showError("Please select soil type and season.");
      return;
    }

    const payload = {};

    for (const id of featureIds) {
      const input = document.getElementById(id);

      if (!input) {
        showError(`Missing input field: ${id}`);
        return;
      }

      const value = input.value.trim();

      if (value === "" || !Number.isFinite(Number(value))) {
        showError(`Please enter a valid value for ${id}.`);
        input.focus();
        return;
      }

      payload[id] = Number(value);
    }

    if (payload.ph < 0 || payload.ph > 14) {
      showError("Soil pH must be between 0 and 14.");
      return;
    }

    if (payload.rainfall < 0) {
      showError("Rainfall cannot be negative.");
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
        throw new Error(
          data.error || data.message || "Prediction failed."
        );
      }

      displayRecommendations(data);

      const farmDetails = document.createElement("p");
      farmDetails.textContent =
        `Farm Location: ${stateSelect.options[stateSelect.selectedIndex].text}, ` +
        `${districtSelect.value} | Soil: ${soilSelect.value} | ` +
        `Season: ${seasonSelect.value}`;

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

  // Reset form and results.
  form.addEventListener("reset", () => {
    setTimeout(() => {
      districtSelect.innerHTML =
        '<option value="">Select State First</option>';
      districtSelect.disabled = true;

      results.hidden = true;
      summary.innerHTML = "";
      cards.innerHTML = "";
      tbody.innerHTML = "";
      tips.innerHTML = "";
    }, 0);
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });

  districtSelect.disabled = true;
  loadStates();
});
