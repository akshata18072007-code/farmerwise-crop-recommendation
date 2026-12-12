const BACKEND_URL = "https://farmerwise-backend-2.onrender.com";

// 1. STATES, DISTRICTS AND SOIL TYPES
const INDIA_STATES_DISTRICTS = {
  Karnataka: {
    districts: ["Vijayapura", "Bagalkot", "Belagavi", "Bengaluru Urban", "Bengaluru Rural", "Raichur", "Kalaburagi", "Bidar", "Dharwad", "Gadag", "Haveri", "Koppal", "Ballari", "Mysuru", "Mandya", "Hassan", "Tumakuru", "Chitradurga", "Shivamogga", "Udupi", "Dakshina Kannada"],
    soils: ["Black Soil", "Red Soil", "Alluvial Soil", "Laterite Soil"]
  },
  Maharashtra: {
    districts: ["Pune", "Mumbai", "Nashik", "Nagpur", "Solapur", "Kolhapur"],
    soils: ["Black Soil", "Red Soil", "Alluvial Soil"]
  },
  Telangana: {
    districts: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam"],
    soils: ["Red Soil", "Black Soil", "Alluvial Soil"]
  },
  "Andhra Pradesh": {
    districts: ["Guntur", "Krishna", "Kurnool", "Nellore", "Chittoor"],
    soils: ["Red Soil", "Black Soil", "Alluvial Soil"]
  },
  "Tamil Nadu": {
    districts: ["Chennai", "Coimbatore", "Madurai", "Salem", "Thanjavur"],
    soils: ["Red Soil", "Black Soil", "Alluvial Soil"]
  },
  Kerala: {
    districts: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Kannur"],
    soils: ["Laterite Soil", "Red Soil", "Alluvial Soil"]
  },
  "Uttar Pradesh": {
    districts: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Prayagraj"],
    soils: ["Alluvial Soil", "Black Soil", "Red Soil"]
  },
  Punjab: {
    districts: ["Amritsar", "Ludhiana", "Patiala", "Jalandhar"],
    soils: ["Alluvial Soil", "Sandy Soil"]
  },
  Haryana: {
    districts: ["Gurugram", "Hisar", "Rohtak", "Karnal"],
    soils: ["Alluvial Soil", "Sandy Soil"]
  },
  Rajasthan: {
    districts: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
    soils: ["Desert Soil", "Sandy Soil", "Black Soil"]
  },
  Gujarat: {
    districts: ["Ahmedabad", "Surat", "Rajkot", "Vadodara"],
    soils: ["Black Soil", "Alluvial Soil", "Sandy Soil"]
  },
  "Madhya Pradesh": {
    districts: ["Bhopal", "Indore", "Ujjain", "Jabalpur"],
    soils: ["Black Soil", "Red Soil", "Alluvial Soil"]
  },
  Bihar: {
    districts: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur"],
    soils: ["Alluvial Soil", "Clay Soil"]
  },
  "West Bengal": {
    districts: ["Kolkata", "Howrah", "Darjeeling", "Malda"],
    soils: ["Alluvial Soil", "Laterite Soil"]
  },
  Odisha: {
    districts: ["Bhubaneswar", "Cuttack", "Puri", "Sambalpur"],
    soils: ["Red Soil", "Alluvial Soil", "Laterite Soil"]
  },
  Assam: {
    districts: ["Guwahati", "Dibrugarh", "Jorhat", "Silchar"],
    soils: ["Alluvial Soil", "Red Soil"]
  },
  Jharkhand: {
    districts: ["Ranchi", "Dhanbad", "Bokaro", "Jamshedpur"],
    soils: ["Red Soil", "Laterite Soil"]
  },
  Chhattisgarh: {
    districts: ["Raipur", "Bilaspur", "Durg", "Bastar"],
    soils: ["Red Soil", "Black Soil"]
  },
  Goa: {
    districts: ["North Goa", "South Goa"],
    soils: ["Laterite Soil", "Alluvial Soil"]
  },
  "Himachal Pradesh": {
    districts: ["Shimla", "Kangra", "Mandi", "Kullu"],
    soils: ["Mountain Soil", "Alluvial Soil"]
  },
  Uttarakhand: {
    districts: ["Dehradun", "Haridwar", "Nainital", "Almora"],
    soils: ["Mountain Soil", "Alluvial Soil"]
  },
  "Jammu and Kashmir": {
    districts: ["Srinagar", "Jammu", "Anantnag", "Baramulla"],
    soils: ["Mountain Soil", "Alluvial Soil"]
  },
  "Arunachal Pradesh": {
    districts: ["Itanagar", "Tawang", "Papum Pare"],
    soils: ["Mountain Soil", "Red Soil"]
  },
  Manipur: {
    districts: ["Imphal East", "Imphal West", "Thoubal"],
    soils: ["Red Soil", "Alluvial Soil"]
  },
  Meghalaya: {
    districts: ["Shillong", "Tura", "Jowai"],
    soils: ["Red Soil", "Laterite Soil"]
  },
  Mizoram: {
    districts: ["Aizawl", "Lunglei", "Champhai"],
    soils: ["Red Soil", "Mountain Soil"]
  },
  Nagaland: {
    districts: ["Kohima", "Dimapur", "Mokokchung"],
    soils: ["Mountain Soil", "Red Soil"]
  },
  Tripura: {
    districts: ["Agartala", "Udaipur", "Dharmanagar"],
    soils: ["Red Soil", "Alluvial Soil"]
  },
  Delhi: {
    districts: ["New Delhi", "North Delhi", "South Delhi"],
    soils: ["Alluvial Soil"]
  },
  Puducherry: {
    districts: ["Puducherry", "Karaikal", "Mahe", "Yanam"],
    soils: ["Alluvial Soil", "Red Soil"]
  },
  Chandigarh: {
    districts: ["Chandigarh"],
    soils: ["Alluvial Soil"]
  },
  "Andaman and Nicobar Islands": {
    districts: ["South Andaman", "North and Middle Andaman"],
    soils: ["Laterite Soil", "Alluvial Soil"]
  },
  Ladakh: {
    districts: ["Leh", "Kargil"],
    soils: ["Mountain Soil", "Sandy Soil"]
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    districts: ["Dadra and Nagar Haveli", "Daman", "Diu"],
    soils: ["Alluvial Soil", "Black Soil"]
  },
  Lakshadweep: {
    districts: ["Lakshadweep"],
    soils: ["Sandy Soil"]
  }
};

// 2. AGRICULTURAL DEFAULT VALUES
// These are illustrative defaults, not measured local data.
function getSystematicAgroValues(state, district, soil, season) {
  const soilValues = {
    "Black Soil": { N: 80, P: 45, K: 40, ph: 7.2 },
    "Red Soil": { N: 50, P: 35, K: 30, ph: 6.2 },
    "Alluvial Soil": { N: 75, P: 50, K: 45, ph: 7.0 },
    "Laterite Soil": { N: 45, P: 30, K: 35, ph: 5.8 },
    "Sandy Soil": { N: 40, P: 25, K: 30, ph: 6.5 },
    "Clay Soil": { N: 70, P: 40, K: 40, ph: 6.8 },
    "Mountain Soil": { N: 55, P: 35, K: 30, ph: 6.0 },
    "Desert Soil": { N: 30, P: 20, K: 25, ph: 7.5 }
  };

  const seasonValues = {
    "Kharif (Monsoon)": { temperature: 27, humidity: 80, rainfall: 200 },
    "Rabi (Winter)": { temperature: 20, humidity: 60, rainfall: 80 },
    "Zaid (Summer)": { temperature: 32, humidity: 50, rainfall: 50 }
  };

  return {
    ...(soilValues[soil] || soilValues["Red Soil"]),
    ...(seasonValues[season] || seasonValues["Kharif (Monsoon)"])
  };
}

// 3. MAIN FUNCTION
document.addEventListener("DOMContentLoaded", () => {

  const findInput = (keys) => {
    for (const key of keys) {
      const element =
        document.getElementById(key) ||
        document.querySelector(`input[name="${key}" i]`) ||
        document.querySelector(`input[id*="${key}" i]`);

      if (element) return element;
    }
    return null;
  };

  // Find existing 7 input fields
  const inputN = findInput(["N", "nitrogen", "n"]);
  const inputP = findInput(["P", "phosphorus", "p"]);
  const inputK = findInput(["K", "potassium", "k"]);
  const inputTemp = findInput(["temperature", "temp"]);
  const inputHumidity = findInput(["humidity"]);
  const inputPh = findInput(["ph"]);
  const inputRainfall = findInput(["rainfall", "rain"]);

  const inputs = [
    inputN, inputP, inputK, inputTemp,
    inputHumidity, inputPh, inputRainfall
  ];

  if (inputs.some(input => !input)) {
    console.error("FarmerWise: All 7 input fields are required.");
    return;
  }

  const form = inputN.closest("form");
  const container = form || inputN.parentElement.parentElement;

  // 4. CREATE FOUR DROPDOWNS
  const dropdownWrapper = document.createElement("div");
  dropdownWrapper.id = "farmerwise-dropdowns";
  dropdownWrapper.style.cssText =
    "display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-bottom:20px;";

  function createDropdown(id, labelText) {
    const wrapper = document.createElement("div");

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;
    label.style.cssText =
      "display:block;font-weight:600;margin-bottom:6px;";

    const select = document.createElement("select");
    select.id = id;
    select.style.cssText =
      "width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:white;";

    wrapper.append(label, select);
    dropdownWrapper.appendChild(wrapper);

    return select;
  }

  const stateSelect = createDropdown("fw-state", "State / UT");
  const districtSelect = createDropdown("fw-district", "District");
  const soilSelect = createDropdown("fw-soil", "Soil Type");
  const seasonSelect = createDropdown("fw-season", "Season");

  ["Kharif (Monsoon)", "Rabi (Winter)", "Zaid (Summer)"]
    .forEach(season => {
      seasonSelect.add(new Option(season, season));
    });

  container.insertBefore(dropdownWrapper, container.firstChild);

  // 5. POPULATE STATES
  Object.keys(INDIA_STATES_DISTRICTS)
    .sort()
    .forEach(state => {
      stateSelect.add(new Option(state, state));
    });

  stateSelect.value = "Karnataka";

  // 6. FILL DISTRICTS AND SOIL TYPES
  function applySystematicValues() {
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
  }

  function updateDistricts() {
    const stateData = INDIA_STATES_DISTRICTS[stateSelect.value];

    districtSelect.innerHTML = "";
    soilSelect.innerHTML = "";

    stateData.districts.forEach(district => {
      districtSelect.add(new Option(district, district));
    });

    stateData.soils.forEach(soil => {
      soilSelect.add(new Option(soil, soil));
    });

    applySystematicValues();
  }

  stateSelect.addEventListener("change", updateDistricts);
  districtSelect.addEventListener("change", applySystematicValues);
  soilSelect.addEventListener("change", applySystematicValues);
  seasonSelect.addEventListener("change", applySystematicValues);

  updateDistricts();

  // 7. LOAD SAMPLE BUTTON
  const buttons = Array.from(document.querySelectorAll("button"));

  const sampleButton = buttons.find(button =>
    /sample/i.test(button.textContent)
  );

  if (sampleButton) {
    sampleButton.addEventListener("click", event => {
      event.preventDefault();
      applySystematicValues();
    });
  }

  // 8. CROP PREDICTION
  const predictButton = buttons.find(button =>
    /predict|recommend/i.test(button.textContent)
  );

  async function handlePredict(event) {
    event.preventDefault();

    const originalText = predictButton
      ? predictButton.textContent
      : "Predict";

    if (predictButton) {
      predictButton.disabled = true;
      predictButton.textContent = "Analyzing...";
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
      if (Object.values(payload).some(value => !Number.isFinite(value))) {
        throw new Error("Please enter valid numerical values.");
      }

      const response = await fetch(`${BACKEND_URL}/predict`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
});

      if (!response.ok) {
        throw new Error("Backend error: " + response.status);
      }

      const data = await response.json();

      const cropName =
    (data.recommendations && data.recommendations[0] && data.recommendations[0].name) ||
    data.crop ||
    data.prediction ||
    data.recommended_crop;


      if (!cropName) {
        throw new Error("Crop result not found.");
      }

      // 9. DISPLAY RESULT
      let resultBox = document.getElementById("result-section");

      if (!resultBox) {
        resultBox = document.createElement("div");
        resultBox.id = "result-section";
        container.appendChild(resultBox);
      }

      resultBox.style.cssText =
        "margin-top:20px;padding:18px;border-radius:10px;background:#ecfdf5;color:#065f46;border:1px solid #10b981;";

      const heading = document.createElement("h3");
      heading.textContent =
        "Recommended Crop: " + String(cropName).toUpperCase();

      const details = document.createElement("p");
      details.textContent =
        districtSelect.value + ", " +
        stateSelect.value + " | " +
        soilSelect.value + " | " +
        seasonSelect.value;

      resultBox.replaceChildren(heading, details);

    } catch (error) {
      console.error("FarmerWise prediction error:", error);

      alert(
        "Could not connect to FarmerWise backend. Please check your internet connection and backend status."
      );

    } finally {
      if (predictButton) {
        predictButton.disabled = false;
        predictButton.textContent = originalText;
      }
    }
  }

  if (form) {
    form.addEventListener("submit", handlePredict);
  } else if (predictButton) {
    predictButton.addEventListener("click", handlePredict);
  }

});
