FARMWISE CROP RECOMMENDATION WEBSITE

FILES
- index.html: website page and farmer input form
- style.css: responsive laptop/mobile design
- script.js: input validation and demo crop matching

RUN LOCALLY
1. Extract this ZIP.
2. Open the folder in Visual Studio Code.
3. Open index.html in a browser, or use VS Code Live Server.
4. Enter N, P, K, soil pH, temperature, humidity and seasonal rainfall.
5. Click Recommend crops.

PUBLISH A PUBLIC WEBSITE LINK WITH GITHUB PAGES
1. Sign in to GitHub and create a new public repository, e.g. farmwise-crop-recommendation.
2. Upload index.html, style.css and script.js to the repository root.
3. Open repository Settings -> Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for GitHub Pages to publish. The URL appears in Settings -> Pages.
7. Open the URL on a phone to test it, then share it with farmers.

IMPORTANT
This is a working front-end prototype. It ranks 12 crops using approximate illustrative ranges in script.js. It is NOT a trained AI/ML model, does not use live weather, and cannot guarantee crop suitability or yield. Have the ranges reviewed and localised by qualified agricultural experts before real-world use. For a genuine ML project, train and validate a model using reliable labelled data from the target region, then connect the website to a backend API.

Possible future additions: farmer login and saved profiles (backend/database), district selection and local crop calendar, Kannada and other language support, live weather API, soil-test upload/PDF report, validated ML model API and admin dashboard.
