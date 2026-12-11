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
const BACKEND_URL = "https://farmerwise-backend-2.onrender.com/predict";

const INDIA_STATES_DISTRICTS = {
  "Andhra Pradesh": {
    zone: "Southern_Coastal",
    soils: ["Red & Loamy Soil", "Black Cotton Soil (Regur)", "Alluvial Soil"],
    districts: ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Kadapa", "Krishna", "Kurnool", "Nellore", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari"]
  },
  "Arunachal Pradesh": {
    zone: "Eastern_Himalayan",
    soils: ["Mountain & Forest Soil", "Laterite Soil"],
    districts: ["Anjaw", "Changlang", "East Kameng", "East Siang", "Itanagar", "Lohit", "Lower Subansiri", "Papum Pare", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"]
  },
  "Assam": {
    zone: "North_Eastern",
    soils: ["Alluvial Soil", "Laterite Soil", "Mountain & Forest Soil"],
    districts: ["Barpeta", "Bongaigaon", "Cachar", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Goalpara", "Golaghat", "Guwahati", "Jorhat", "Kamrup", "Karbi Anglong", "Kokrajhar", "Lakhimpur", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "Tinsukia"]
  },
  "Bihar": {
    zone: "Gangetic_Plain",
    soils: ["Alluvial Soil", "Red & Loamy Soil"],
    districts: ["Araria", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"]
  },
  "Chhattisgarh": {
    zone: "Central_Plateau",
    soils: ["Red & Loamy Soil", "Black Cotton Soil (Regur)", "Laterite Soil"],
    districts: ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Kondagaon", "Korba", "Koriya", "Mahasamund", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sukma", "Surajpur", "Surguja"]
  },
  "Goa": {
    zone: "Western_Coastal",
    soils: ["Laterite Soil", "Alluvial Soil"],
    districts: ["North Goa", "South Goa"]
  },
  "Gujarat": {
    zone: "Western_Arid_SemiArid",
    soils: ["Black Cotton Soil (Regur)", "Alluvial Soil", "Sandy / Arid Soil"],
    districts: ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"]
  },
  "Haryana": {
    zone: "Trans_Gangetic",
    soils: ["Alluvial Soil", "Sandy / Arid Soil"],
    districts: ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"]
  },
  "Himachal Pradesh": {
    zone: "Western_Himalayan",
    soils: ["Mountain & Forest Soil", "Alluvial Soil"],
    districts: ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"]
  },
  "Jharkhand": {
    zone: "Eastern_Plateau",
    soils: ["Red & Loamy Soil", "Laterite Soil"],
    districts: ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"]
  },
  "Karnataka": {
    zone: "Deccan_Plateau",
    soils: ["Black Cotton Soil (Regur)", "Red & Loamy Soil", "Laterite Soil", "Alluvial Soil"],
    districts: ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayapura", "Yadgir"]
  },
  "Kerala": {
    zone: "Western_Coastal",
    soils: ["Laterite Soil", "Alluvial Soil", "Mountain & Forest Soil"],
    districts: ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"]
  },
  "Madhya Pradesh": {
    zone: "Central_Plateau",
    soils: ["Black Cotton Soil (Regur)", "Red & Loamy Soil", "Alluvial Soil"],
    districts: ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"]
  },
  "Maharashtra": {
    zone: "Deccan_Plateau",
    soils: ["Black Cotton Soil (Regur)", "Red & Loamy Soil", "Laterite Soil"],
    districts: ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"]
  },
  "Manipur": {
    zone: "North_Eastern",
    soils: ["Mountain & Forest Soil", "Alluvial Soil"],
    districts: ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Senapati", "Tamenglong", "Thoubal", "Ukhrul"]
  },
  "Meghalaya": {
    zone: "North_Eastern",
    soils: ["Laterite Soil", "Mountain & Forest Soil"],
    districts: ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"]
  },
  "Mizoram": {
    zone: "North_Eastern",
    soils: ["Mountain & Forest Soil", "Laterite Soil"],
    districts: ["Aizawl", "Champhai", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Serchhip"]
  },
  "Nagaland": {
    zone: "North_Eastern",
    soils: ["Mountain & Forest Soil", "Red & Loamy Soil"],
    districts: ["Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Peren", "Phek", "Tuensang", "Wokha", "Zunheboto"]
  },
  "Odisha": {
    zone: "Eastern_Coastal",
    soils: ["Red & Loamy Soil", "Laterite Soil", "Alluvial Soil"],
    districts: ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"]
  },
  "Punjab": {
    zone: "Trans_Gangetic",
    soils: ["Alluvial Soil", "Sandy / Arid Soil"],
    districts: ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Mansa", "Moga", "Mohali", "Muktsar", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Tarn Taran"]
  },
  "Rajasthan": {
    zone: "Western_Arid_SemiArid",
    soils: ["Sandy / Arid Soil", "Alluvial Soil", "Black Cotton Soil (Regur)"],
    districts: ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"]
  },
  "Sikkim": {
    zone: "Eastern_Himalayan",
    soils: ["Mountain & Forest Soil"],
    districts: ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"]
  },
  "Tamil Nadu": {
    zone: "Southern_Coastal",
    soils: ["Red & Loamy Soil", "Black Cotton Soil (Regur)", "Alluvial Soil", "Laterite Soil"],
    districts: ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"]
  },
  "Telangana": {
    zone: "Deccan_Plateau",
    soils: ["Red & Loamy Soil", "Black Cotton Soil (Regur)"],
    districts: ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"]
  },
  "Tripura": {
    zone: "North_Eastern",
    soils: ["Red & Loamy Soil", "Alluvial Soil"],
    districts: ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"]
  },"Uttar Pradesh": {
zone: "Gangetic_Plain",
soils: ["Alluvial Soil", "Red & Loamy Soil"],
districts: ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"]
},
"Uttarakhand": {
zone: "Western_Himalayan",
soils: ["Mountain & Forest Soil", "Alluvial Soil"],
districts: ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"]
},
"West Bengal": {
zone: "Gangetic_Plain",
soils: ["Alluvial Soil", "Red & Loamy Soil", "Laterite Soil"],
districts: ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"]
},
"Andaman and Nicobar Islands": {
zone: "Western_Coastal",
soils: ["Laterite Soil", "Mountain & Forest Soil"],
districts: ["Nicobar", "North and Middle Andaman", "South Andaman"]
},
"Chandigarh": {
zone: "Trans_Gangetic",
soils: ["Alluvial Soil"],
districts: ["Chandigarh"]
},
"Dadra and Nagar Haveli and Daman and Diu": {
zone: "Western_Coastal",
soils: ["Black Cotton Soil (Regur)", "Laterite Soil"],
districts: ["Dadra and Nagar Haveli", "Daman", "Diu"]
},
"Delhi": {
zone: "Trans_Gangetic",
soils: ["Alluvial Soil"],
districts: ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"]
},
"Jammu and Kashmir": {
zone: "Western_Himalayan",
soils: ["Mountain & Forest Soil", "Alluvial Soil"],
districts: ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"]
},
"Ladakh": {
zone: "Western_Himalayan",
soils: ["Sandy / Arid Soil", "Mountain & Forest Soil"],
districts: ["Kargil", "Leh"]
},
"Lakshadweep": {
zone: "Western_Coastal",
soils: ["Sandy / Arid Soil", "Alluvial Soil"],
districts: ["Lakshadweep"]
},
"Puducherry": {
zone: "Southern_Coastal",
soils: ["Alluvial Soil", "Red & Loamy Soil"],
districts: ["Karaikal", "Mahe", "Puducherry", "Yanam"]
}
};
const SOIL_PROFILES = {
"Black Cotton Soil (Regur)": { N: 45, P: 35, K: 50, ph: 7.6 },
"Alluvial Soil":               { N: 80, P: 45, K: 48, ph: 7.1 },
"Red & Loamy Soil":            { N: 55, P: 30, K: 40, ph: 6.5 },
"Laterite Soil":               { N: 40, P: 25, K: 30, ph: 5.6 },
"Sandy / Arid Soil":           { N: 28, P: 22, K: 38, ph: 8.1 },
"Mountain & Forest Soil":      { N: 65, P: 32, K: 35, ph: 6.0 }
};
const ZONE_SEASON_WEATHER = {
"Deccan_Plateau": {
"Kharif (Monsoon)": { temperature: 26.8, humidity: 78, rainfall: 145 },
"Rabi (Winter)":    { temperature: 22.5, humidity: 54, rainfall: 55 },
"Zaid (Summer)":    { temperature: 32.0, humidity: 42, rainfall: 35 }
},
"Southern_Coastal": {
"Kharif (Monsoon)": { temperature: 28.5, humidity: 82, rainfall: 190 },
"Rabi (Winter)":    { temperature: 25.0, humidity: 70, rainfall: 120 },
"Zaid (Summer)":    { temperature: 31.5, humidity: 62, rainfall: 45 }
},
"Western_Coastal": {
"Kharif (Monsoon)": { temperature: 26.0, humidity: 88, rainfall: 260 },
"Rabi (Winter)":    { temperature: 24.5, humidity: 68, rainfall: 60 },
"Zaid (Summer)":    { temperature: 30.0, humidity: 65, rainfall: 40 }
},
"Gangetic_Plain": {
"Kharif (Monsoon)": { temperature: 29.0, humidity: 82, rainfall: 210 },
"Rabi (Winter)":    { temperature: 18.5, humidity: 58, rainfall: 48 },
"Zaid (Summer)":    { temperature: 33.5, humidity: 40, rainfall: 30 }
},
"Trans_Gangetic": {
"Kharif (Monsoon)": { temperature: 30.0, humidity: 75, rainfall: 165 },
"Rabi (Winter)":    { temperature: 16.5, humidity: 55, rainfall: 45 },
"Zaid (Summer)":    { temperature: 34.0, humidity: 35, rainfall: 25 }
},
"Central_Plateau": {
"Kharif (Monsoon)": { temperature: 27.5, humidity: 80, rainfall: 195 },
"Rabi (Winter)":    { temperature: 20.0, humidity: 52, rainfall: 42 },
"Zaid (Summer)":    { temperature: 33.0, humidity: 36, rainfall: 22 }
},
"Eastern_Plateau": {
"Kharif (Monsoon)": { temperature: 27.2, humidity: 83, rainfall: 215 },
"Rabi (Winter)":    { temperature: 19.5, humidity: 56, rainfall: 50 },
"Zaid (Summer)":    { temperature: 32.5, humidity: 42, rainfall: 35 }
},
"Eastern_Coastal": {
"Kharif (Monsoon)": { temperature: 28.2, humidity: 85, rainfall: 225 },
"Rabi (Winter)":    { temperature: 23.0, humidity: 66, rainfall: 65 },
"Zaid (Summer)":    { temperature: 31.8, humidity: 60, rainfall: 45 }
},
"Western_Arid_SemiArid": {
"Kharif (Monsoon)": { temperature: 31.0, humidity: 64, rainfall: 95 },
"Rabi (Winter)":    { temperature: 19.0, humidity: 42, rainfall: 25 },
"Zaid (Summer)":    { temperature: 36.0, humidity: 28, rainfall: 15 }
},
"Western_Himalayan": {
"Kharif (Monsoon)": { temperature: 21.5, humidity: 78, rainfall: 185 },
"Rabi (Winter)":    { temperature: 11.5, humidity: 55, rainfall: 75 },
"Zaid (Summer)":    { temperature: 23.0, humidity: 48, rainfall: 55 }
},
"Eastern_Himalayan": {
"Kharif (Monsoon)": { temperature: 22.0, humidity: 86, rainfall: 250 },
"Rabi (Winter)":    { temperature: 13.0, humidity: 64, rainfall: 65 },
"Zaid (Summer)":    { temperature: 22.5, humidity: 62, rainfall: 90 }
},
"North_Eastern": {
"Kharif (Monsoon)": { temperature: 26.5, humidity: 87, rainfall: 245 },
"Rabi (Winter)":    { temperature: 18.0, humidity: 65, rainfall: 55 },
"Zaid (Summer)":    { temperature: 26.0, humidity: 68, rainfall: 110 }
}
};
function getSystematicAgroValues(state, district, soilType, season) {
const stateInfo = INDIA_STATES_DISTRICTS[state];
const soil = SOIL_PROFILES[soilType] || SOIL_PROFILES["Alluvial Soil"];
const zone = stateInfo ? stateInfo.zone : "Deccan_Plateau";
const weather =
(ZONE_SEASON_WEATHER[zone] && ZONE_SEASON_WEATHER[zone][season]) ||
ZONE_SEASON_WEATHER["Deccan_Plateau"]["Kharif (Monsoon)"];
const districtIndex = stateInfo ? Math.max(0, stateInfo.districts.indexOf(district)) : 0;
const microOffset = (districtIndex % 5) - 2;
return {
N: Math.max(5, soil.N + microOffset),
P: Math.max(5, soil.P + (microOffset % 2)),
K: Math.max(5, soil.K - (microOffset % 2)),
ph: Number((soil.ph + microOffset * 0.05).toFixed(2)),
temperature: Number((weather.temperature + microOffset * 0.2).toFixed(1)),
humidity: Math.min(98, Math.max(20, weather.humidity + microOffset)),
rainfall: Math.max(10, weather.rainfall + microOffset * 3)
};
}
document.addEventListener("DOMContentLoaded", () => {
const findInput = (keys) => {
for (const k of keys) {
const el =
document.getElementById(k) ||
document.querySelector('input[name="' + k + '" i]') ||
document.querySelector('input[id*="' + k + '" i]');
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
console.error("FarmerWise: Could not find all 7 input fields.");
return;
}
let stateSelect = document.getElementById("fw-state") || document.getElementById("state");
let districtSelect = document.getElementById("fw-district") || document.getElementById("district");
let soilSelect = document.getElementById("fw-soil") || document.getElementById("soil");
let seasonSelect = document.getElementById("fw-season") || document.getElementById("season");
const formOrContainer = inputN.closest("form") || inputN.parentElement.parentElement;
if (!stateSelect || !districtSelect || !soilSelect || !seasonSelect) {
const refStyle = window.getComputedStyle(inputN);
const wrapper = document.createElement("div");
wrapper.id = "systematic-region-controls";
wrapper.style.cssText =
"display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0;";
const makeSelect = (id, labelText) => {
const box = document.createElement("div");
const lbl = document.createElement("label");
lbl.htmlFor = id;
lbl.textContent = labelText;
lbl.style.cssText = "display: block; font-weight: 600; margin-bottom: 6px; font-size: 0.9rem;";
const sel = document.createElement("select");
sel.id = id;
sel.style.cssText =
"width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: " +
(refStyle.borderRadius || "8px") +
"; background-color: #ffffff; font-size: 0.95rem; color: inherit;";
box.appendChild(lbl);
box.appendChild(sel);
wrapper.appendChild(box);
return sel;
};
stateSelect = makeSelect("fw-state", "State / UT");
districtSelect = makeSelect("fw-district", "District");
soilSelect = makeSelect("fw-soil", "Soil Type");
seasonSelect = makeSelect("fw-season", "Season");
formOrContainer.insertBefore(wrapper, formOrContainer.firstChild);
}
if (seasonSelect.options.length === 0) {
["Kharif (Monsoon)", "Rabi (Winter)", "Zaid (Summer)"].forEach((s) => {
const opt = document.createElement("option");
opt.value = s;
opt.textContent = s;
seasonSelect.appendChild(opt);
});
}
const applySystematicValues = () => {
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
.map((d) => '' + d + "")
.join("");
if (preferredDistrict && stateData.districts.includes(preferredDistrict)) {
districtSelect.value = preferredDistrict;
}
soilSelect.innerHTML = stateData.soils
.map((s) => '' + s + "")
.join("");
applySystematicValues();
};
const states = Object.keys(INDIA_STATES_DISTRICTS).sort();
stateSelect.innerHTML = states.map((s) => '' + s + "").join("");
if (INDIA_STATES_DISTRICTS["Karnataka"]) {
stateSelect.value = "Karnataka";
}
updateDistrictsAndSoils("Vijayapura");
stateSelect.addEventListener("change", () => updateDistrictsAndSoils());
districtSelect.addEventListener("change", applySystematicValues);
soilSelect.addEventListener("change", applySystematicValues);
seasonSelect.addEventListener("change", applySystematicValues);
const buttons = Array.from(document.querySelectorAll("button"));
const sampleBtn = buttons.find((b) => /sample/i.test(b.textContent));
if (sampleBtn) {
sampleBtn.type = "button";
sampleBtn.addEventListener(
"click",
(e) => {
e.preventDefault();
e.stopImmediatePropagation();
applySystematicValues();
},
true
);
}
const predictBtn =
buttons.find((b) => /predict|recommend/i.test(b.textContent)) ||
document.querySelector('button[type="submit"]');
const handlePredict = async (e) => {
if (e) e.preventDefault();
const origText = predictBtn ? predictBtn.textContent : "Get Crop Recommendation";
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
if (!response.ok) throw new Error("HTTP " + response.status);
const data = await response.json();
const cropName = data.crop || data.prediction || data.recommended_crop || JSON.stringify(data);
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
resultBox.innerHTML =
'Recommended Crop: ' +
String(cropName).toUpperCase() +
"" +
'' +
districtSelect.value + ", " + stateSelect.value + " • " + soilSelect.value + " • " + seasonSelect.value +
"";
} catch (err) {
console.error("Prediction failed:", err);
alert("Backend waking up on Render. Please open https://farmerwise-backend-2.onrender.com in a tab first, wait 20 seconds, and try again.");
} finally {
if (predictBtn) {
predictBtn.disabled = false;
predictBtn.textContent = origText;
}
}
};
