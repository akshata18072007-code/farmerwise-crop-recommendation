document.addEventListener("DOMContentLoaded", () => {
  const BACKEND_URL = "https://onrender.com";

  // Automatically locate inputs by ID, name, or order on the page
  const allInputs = Array.from(document.querySelectorAll("input[type='number'], input[type='text']"));
  const findInput = (keywords, fallbackIndex) => {
    return (
      allInputs.find((el) =>
        keywords.some((k) => (el.id + " " + el.name + " " + el.placeholder).toLowerCase().includes(k))
      ) || allInputs[fallbackIndex]
    );
  };

  const inputs = {
    N: findInput(["nitrogen", "n"], 0),
    P: findInput(["phosphorus", "p"], 1),
    K: findInput(["potassium", "k"], 2),
    temperature: findInput(["temp"], 3),
    humidity: findInput(["humid"], 4),
    ph: findInput(["ph"], 5),
    rainfall: findInput(["rain"], 6),
  };

  // Locate buttons by text or ID
  const buttons = Array.from(document.querySelectorAll("button"));
  const recommendBtn =
    document.getElementById("recommend-btn") ||
    buttons.find((b) => b.textContent.toLowerCase().includes("recommend"));
  const sampleBtn =
    document.getElementById("sample-btn") ||
    buttons.find((b) => b.textContent.toLowerCase().includes("sample"));
  const clearBtn =
    document.getElementById("clear-btn") ||
    buttons.find((b) => b.textContent.toLowerCase().includes("clear"));

  const form = document.querySelector("form");
  const resultSection = document.getElementById("result-section") || document.getElementById("result");

  // Helper to display the recommended crop cleanly
  function showResult(cropName, isError = false) {
    if (!resultSection) {
      alert(isError ? cropName : "Recommended Crop: " + cropName);
      return;
    }
    resultSection.classList.remove("hidden");
    resultSection.style.display = "block";

    // Try updating common inner text elements, or update the section itself
    const textTarget =
      resultSection.querySelector("#crop-name, #recommended-crop, #crop-result, h2, h3, p, span");
    if (textTarget && !isError) {
      textTarget.textContent = cropName;
    } else {
      resultSection.innerHTML = isError
        ? `<p style="color: red; font-weight: bold;">${cropName}</p>`
        : `<h3>Recommended Crop: <span style="color: #2e7d32;">${cropName}</span></h3>`;
    }
  }

  // Handle recommendation request
  async function handleRecommend(e) {
    if (e) e.preventDefault();

    const payload = {
      N: parseFloat(inputs.N?.value),
      P: parseFloat(inputs.P?.value),
      K: parseFloat(inputs.K?.value),
      temperature: parseFloat(inputs.temperature?.value),
      humidity: parseFloat(inputs.humidity?.value),
      ph: parseFloat(inputs.ph?.value),
      rainfall: parseFloat(inputs.rainfall?.value),
    };

    if (Object.values(payload).some((val) => isNaN(val))) {
      showResult("Please fill in all 7 soil and weather values.", true);
      return;
    }

    if (recommendBtn) recommendBtn.textContent = "Predicting...";

    try {
      const response = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const data = await response.json();
      const crop = data.crop || data.prediction || data.recommended_crop || JSON.stringify(data);
      showResult(crop);
    } catch (err) {
      console.error("Prediction error:", err);
      showResult("Could not connect to backend. If Render was asleep, wait 30 seconds and click again.", true);
    } finally {
      if (recommendBtn) recommendBtn.textContent = "Get crop recommendation";
    }
  }

  // Attach listeners safely (only if element exists)
  if (form) {
    form.addEventListener("submit", handleRecommend);
  } else if (recommendBtn) {
    recommendBtn.addEventListener("click", handleRecommend);
  }

  if (sampleBtn) {
    sampleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const samples = [
        { N: 90, P: 42, K: 43, temperature: 20.8, humidity: 82.0, ph: 6.5, rainfall: 202.9 },
        { N: 20, P: 67, K: 20, temperature: 24.5, humidity: 62.0, ph: 6.8, rainfall: 70.5 },
        { N: 105, P: 18, K: 30, temperature: 25.3, humidity: 58.0, ph: 6.7, rainfall: 158.0 },
      ];
      const pick = samples[Math.floor(Math.random() * samples.length)];
      Object.keys(inputs).forEach((key) => {
        if (inputs[key]) inputs[key].value = pick[key];
      });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      Object.values(inputs).forEach((el) => {
        if (el) el.value = "";
      });
      if (resultSection) resultSection.classList.add("hidden");
    });
  }
});
