const BACKEND_URL = "https://farmerwise-backend-2.onrender.com";


const INDIA_STATES_DISTRICTS = {
  "Andaman and Nicobar Islands": {
    districts: ["Nicobar", "North and Middle Andaman", "South Andaman"],
    soils: ["Laterite Soil", "Alluvial Soil"]
  },
  "Andhra Pradesh": {
    districts: ["Alluri Sitharama Raju", "Anakapalli", "Ananthapuramu", "Annamayya", "Bapatla", "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu", "Parvathipuram Manyam", "Prakasam", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai", "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
    soils: ["Red Soil", "Black Soil", "Alluvial Soil"]
  },
  "Arunachal Pradesh": {
    districts: ["Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kamle", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
    soils: ["Mountain Soil", "Red Soil"]
  },
  "Assam": {
    districts: ["Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Tamulpur", "Tinsukia", "Udalguri", "West Karbi Anglong"],
    soils: ["Alluvial Soil", "Red Soil"]
  },
  "Bihar": {
    districts: ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
    soils: ["Alluvial Soil", "Clay Soil"]
  },
  "Chandigarh": {
    districts: ["Chandigarh"],
    soils: ["Alluvial Soil"]
  },
  "Chhattisgarh": {
    districts: ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Gaurela-Pendra-Marwahi", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Khairagarh-Chhuikhadan-Gandai", "Kondagaon", "Korba", "Koriya", "Mahasamund", "Manendragarh-Chirmiri-Bharatpur", "Mohla-Manpur-Ambagarh Chowki", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sakti", "Sarangarh-Bilaigarh", "Sukma", "Surajpur", "Surguja"],
    soils: ["Red Soil", "Black Soil"]
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    districts: ["Dadra and Nagar Haveli", "Daman", "Diu"],
    soils: ["Alluvial Soil", "Black Soil"]
  },
  "Delhi": {
    districts: ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
    soils: ["Alluvial Soil"]
  },
  "Goa": {
    districts: ["North Goa", "South Goa"],
    soils: ["Laterite Soil", "Alluvial Soil"]
  },
  "Gujarat": {
    districts: ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"],
    soils: ["Black Soil", "Alluvial Soil", "Sandy Soil"]
  },
  "Haryana": {
    districts: ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
    soils: ["Alluvial Soil", "Sandy Soil"]
  },
  "Himachal Pradesh": {
    districts: ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
    soils: ["Mountain Soil", "Alluvial Soil"]
  },
  "Jammu and Kashmir": {
    districts: ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
    soils: ["Mountain Soil", "Alluvial Soil"]
  },
  "Jharkhand": {
    districts: ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"],
    soils: ["Red Soil", "Laterite Soil"]
  },
  "Karnataka": {
    districts: ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir"],
    soils: ["Black Soil", "Red Soil", "Alluvial Soil", "Laterite Soil"]
  },
  "Kerala": {
    districts: ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
    soils: ["Laterite Soil", "Red Soil", "Alluvial Soil"]
  },
  "Ladakh": {
    districts: ["Kargil", "Leh"],
    soils: ["Mountain Soil", "Sandy Soil"]
  },
  "Lakshadweep": {
    districts: ["Lakshadweep"],
    soils: ["Sandy Soil"]
  },
  "Madhya Pradesh": {
    districts: ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Maihar", "Mandla", "Mandsaur", "Mauganj", "Morena", "Narmadapuram", "Narsinghpur", "Neemuch", "Niwari", "Pandhurna", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
    soils: ["Black Soil", "Red Soil", "Alluvial Soil"]
  },
  "Maharashtra": {
    districts: ["Ahilyanagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Chhatrapati Sambhajinagar", "Dharashiv", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
    soils: ["Black Soil", "Red Soil", "Alluvial Soil"]
  },
  "Manipur": {
    districts: ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
    soils: ["Red Soil", "Alluvial Soil"]
  },
  "Meghalaya": {
    districts: ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "Eastern West Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
    soils: ["Red Soil", "Laterite Soil"]
  },
  "Mizoram": {
    districts: ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"],
    soils: ["Red Soil", "Mountain Soil"]
  },
  "Nagaland": {
    districts: ["Chümoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyü", "Tuensang", "Wokha", "Zünheboto"],
    soils: ["Mountain Soil", "Red Soil"]
  },
  "Odisha": {
    districts: ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
    soils: ["Red Soil", "Alluvial Soil", "Laterite Soil"]
  },
  "Puducherry": {
    districts: ["Karaikal", "Mahe", "Puducherry", "Yanam"],
    soils: ["Alluvial Soil", "Red Soil"]
  },
  "Punjab": {
    districts: ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Pathankot", "Patiala", "Rupnagar", "Sahibzada Ajit Singh Nagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Sri Muktsar Sahib", "Tarn Taran"],
    soils: ["Alluvial Soil", "Sandy Soil"]
  },
  "Rajasthan": {
    districts: ["Ajmer", "Alwar", "Anupgarh", "Balotra", "Banswara", "Baran", "Barmer", "Beawar", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Deeg", "Dholpur", "Didwana-Kuchaman", "Dudu", "Dungarpur", "Gangapur City", "Hanumangarh", "Jaipur", "Jaipur Rural", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Jodhpur Rural", "Karauli", "Kekri", "Khairthal-Tijara", "Kota", "Kotputli-Behror", "Nagaur", "Neem Ka Thana", "Pali", "Phalodi", "Pratapgarh", "Rajsamand", "Salumbar", "Sanchore", "Sawai Madhopur", "Shahpura", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"],
    soils: ["Desert Soil", "Sandy Soil", "Black Soil"]
  },
  "Sikkim": {
    districts: ["Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng"],
    soils: ["Mountain Soil", "Red Soil"]
  },
  "Tamil Nadu": {
    districts: ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
    soils: ["Red Soil", "Black Soil", "Alluvial Soil"]
  },
  "Telangana": {
    districts: ["Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"],
    soils: ["Red Soil", "Black Soil", "Alluvial Soil"]
  },
  "Tripura": {
    districts: ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
    soils: ["Red Soil", "Alluvial Soil"]
  },
  "Uttar Pradesh": {
    districts: ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
    soils: ["Alluvial Soil", "Black Soil", "Red Soil"]
  },
  "Uttarakhand": {
    districts: ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
    soils: ["Mountain Soil", "Alluvial Soil"]
  },
  "West Bengal": {
    districts: ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"],
    soils: ["Alluvial Soil", "Laterite Soil"]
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
