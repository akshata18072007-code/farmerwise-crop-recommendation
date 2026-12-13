    form.addEventListener("submit", async event => {
    event.preventDefault();"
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

      // Recommendation card.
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

      // Table row with all three columns.
      const row = document.createElement("tr");

      const cropCell = document.createElement("td");
      cropCell.textContent = cropName;

      const probabilityCell = document.createElement("td");
      probabilityCell.textContent = probabilityText;

      const scoreCell = document.createElement("td");
      scoreCell.textContent = scoreText;

      row.append(cropCell, probabilityCell, scoreCell);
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

  // Submit farm data to the ML backend.

    const payload = {};

    // Read and validate all 14 model features.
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

    // Validate soil texture percentages.
    const textureTotal =
      payload.soil_clay_pct_0_5cm +
      payload.soil_sand_pct_0_5cm +
      payload.soil_silt_pct_0_5cm;

    if (Math.abs(textureTotal - 100) > 1) {
      showError(
      );
      return;
    }

    // Validate temperature order.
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
        throw new Error(
          data.error || data.message || "Prediction failed."
        );
      }

      displayRecommendations(data);

      // Show farm details with the results.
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

  // Print results.
  printBtn.addEventListener("click", () => {
    window.print();
  });
});
