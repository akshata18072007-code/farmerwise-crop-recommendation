const BACKEND_URL = "https://onrender.com";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-detect your existing 7 input fields regardless of exact ID casing
  const findInput = (keys) => {
    for (const k of keys) {
      const el =
        document.getElementById(k) ||
        document.querySelector(`input[name="${k}" i]`) ||
        document.querySelector(`input[id*="${k}" i]`);
      if (el) return el;
    }
    return null;
  };

  const inputN = findInput(["N", "nitrogen", "n"]);
  const inputP = findInput(["P", "phosphorus", "p"]);
  const inputK = findInput(["K", "potassium", "k"]);
  const inputTemp = findInput(["temperature", "temp"]);
  const inputHumidity = findInput(["humidity"]);
  const inputPh = findInput(["ph", "pH"]);
  const inputRainfall = findInput(["rainfall", "rain"]);

  if (!inputN || !inputP || !inputK || !inputTemp || !inputHumidity || !inputPh || !inputRainfall) {
    console.error("FarmerWise: Could not locate all 7 input boxes in index.html.");
    return;
  }

  // 2. Inject the 4 Systematic Dropdowns cleanly above your existing form inputs
  const formOrContainer = inputN.closest("form") || inputN.parentElement.parentElement;
  const referenceInputStyle = window.getComputedStyle(inputN);

  const dropdownWrapper = document.createElement("div");
  dropdownWrapper.id = "systematic-region-controls";
  dropdownWrapper.style.cssText =
    "display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0;";

  const createDropdownField = (id, labelText) => {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;
    label.style.cssText = "display: block; font-weight: 600; margin-bottom: 6px; font-size: 0.9rem;";

    const select = document.createElement("select");
    select.id = id;
    select.style.cssText = `
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: ${referenceInputStyle.borderRadius || "8px"};
      background-color: #ffffff;
      font-size: 0.95rem;
      color: inherit;
    `;

    wrapper.appendChild(label);
    wrapper.appendChild(select);
    dropdownWrapper.appendChild(wrapper);
    return select;
  };

  const stateSelect = createDropdownField("fw-state", "State / UT");
  const districtSelect = createDropdownField("fw-district", "District");
  const soilSelect = createDropdownField("fw-soil", "Soil Type");
  const seasonSelect = createDropdownField("fw-season", "Season");

  ["Kharif (Monsoon)", "Rabi (Winter)", "Zaid (Summer)"].forEach((season) => {
    const opt = document.createElement("option");
    opt.value = season;
    opt.textContent = season;
    seasonSelect.appendChild(opt);
  });

  formOrContainer.insertBefore(dropdownWrapper, formOrContainer.firstChild);

  // 3. Populate All States & Districts Systematically
  const applySystematicValues = () => {
    if (typeof getSystematicAgroValues !== "function") return;
    const values = getSystematicAgroValues(
      stateSelect.value,
      districtSelect.value,
      soilSelect.value,
      seasonSelect.value
    );

    inputN.value = values.N;
    inputP.value = values.P;
    inputK.value = values.K;
    inputTemp.value = values.temperature;
    inputHumidity.value = values.humidity;
    inputPh.value = values.ph;
    inputRainfall.value = values.rainfall;
  };

  const updateDistrictsAndSoils = (preferredDistrict = null) => {
    const stateData = INDIA_STATES_DISTRICTS[stateSelect.value];
    if (!stateData) return;

    districtSelect.innerHTML = stateData.districts
      .map((d) => `<option value="${d}">${d}</option>`)
      .join("");

    if (preferredDistrict && stateData.districts.includes(preferredDistrict)) {
      districtSelect.value = preferredDistrict;
    }

    soilSelect.innerHTML = stateData.soils
      .map((s) => `<option value="${s}">${s}</option>`)
      .join("");

    applySystematicValues();
  };

  if (typeof INDIA_STATES_DISTRICTS !== "undefined") {
    const states = Object.keys(INDIA_STATES_DISTRICTS).sort();
    stateSelect.innerHTML = states.map((s) => `<option value="${s}">${s}</option>`).join("");
    if (INDIA_STATES_DISTRICTS["Karnataka"]) {
      stateSelect.value = "Karnataka";
    }
    updateDistrictsAndSoils("Vijayapura");
  }

  stateSelect.addEventListener("change", () => updateDistrictsAndSoils());
  districtSelect.addEventListener("change", applySystematicValues);
  soilSelect.addEventListener("change", applySystematicValues);
  seasonSelect.addEventListener("change", applySystematicValues);

  // 4. Hook up "Load sample" button (if present) to reset to current region's systematic values instead of random numbers
  const buttons = Array.from(document.querySelectorAll("button"));
  const sampleBtn = buttons.find((b) => /sample/i.test(b.textContent));
  if (sampleBtn) {
    sampleBtn.type = "button";
    sampleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      applySystematicValues();
    }, true);
  }

  // 5. Handle Prediction Request to Render Backend
  const predictBtn =
    buttons.find((b) => /predict|recommend/i.test(b.textContent)) ||
    document.querySelector('button[type="submit"]');

  const handlePredict = async (e) => {
    if (e) e.preventDefault();

    const originalText = predictBtn ? predictBtn.textContent : "Get Crop Recommendation";
    if (predictBtn) {
      predictBtn.disabled = true;
      predictBtn.textContent = "Analyzing...";
    }

    const payload = {
      N: Number(inputN.value),
      P: Number(inputP.value),
      K: Number(inputK.value),
      temperature: Number(inputTemp.value),
      humidity: Number(inputHumidity.value),
      ph: Number(inputPh.value),
      rainfall: Number(inputRainfall.value)
    };

    try {
      const response = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const cropName = data.crop || data.prediction || data.recommended_crop || JSON.stringify(data);

      // Display result in your existing result box or create one if missing
      let resultBox =
        document.getElementById("result-section") ||
        document.getElementById("result") ||
        document.querySelector(".result");

      if (!resultBox) {
        resultBox = document.createElement("div");
        resultBox.id = "result-section";
        resultBox.style.cssText =
          "margin-top: 18px; padding: 16px; border-radius: 10px; background: #ecfdf5; border: 1px solid #10b981; color: #065f46;";
        formOrContainer.appendChild(resultBox);
      }

      resultBox.style.display = "block";
      resultBox.innerHTML = `
        <h3 style="margin: 0 0 6px 0; font-size: 1.2rem;">Recommended Crop: <strong>${String(cropName).toUpperCase()}</strong></h3>
        <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">
          ${districtSelect.value}, ${stateSelect.value} • ${soilSelect.value} • ${seasonSelect.value}
        </p>
      `;
    } catch (err) {
      console.error("Render connection error:", err);
      alert("Could not reach Render backend. Open https://farmerwise-backend-2.onrender.com in a browser tab first to wake it up, then try again.");
    } finally {
      if (predictBtn) {
        predictBtn.disabled = false;
        predictBtn.textContent = originalText;
      }
    }
  };

  if (inputN.closest("form")) {
    inputN.closest("form").addEventListener("submit", handlePredict);
  } else if (predictBtn) {
    predictBtn.addEventListener("click", handlePredict);
  }
});
