# Blood Donor Finder — BloodLink

A beginner-friendly, responsive front-end project built with HTML, CSS and vanilla JavaScript.

## Features
- Responsive layout for desktop, tablet and mobile
- Search donor directory by blood group, city/area and availability
- Donor registration form with basic validation
- Saves profiles in the browser using localStorage
- Contact link for profiles that provide a phone number
- Sample profiles for demonstration
- Mobile navigation, modal form, empty state and toast message

## Run the project
1. Extract `Blood_Donor_Finder.zip`.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Try searching and registering a sample donor.

## Publish on GitHub Pages
1. Put `index.html`, `style.css`, `script.js` and `README.md` in the repository root.
2. Push/commit all files to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then Save.
6. Wait for the Pages deployment to finish in the Actions tab.

## Important project limitations
This is a front-end demonstration only:
- Registered profiles are saved only in the same browser/device using localStorage.
- Profiles are not shared between different users or devices.
- There is no real database, login system, OTP verification, admin panel, or live notification service.
- Sample profiles are fictional demo data and have no contact numbers.
- Do not use this demo to coordinate real medical care. Blood donation eligibility, compatibility, urgency and donor suitability must be confirmed by qualified healthcare professionals and authorized services.
- For a real deployment, add a secure backend/database, authentication, consent and privacy controls, moderation, and verified donor workflows. Avoid publishing personal phone numbers without explicit informed consent.

## Files
- `index.html` — page structure and forms
- `style.css` — responsive visual design
- `script.js` — search, registration, validation and browser storage
