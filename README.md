# WeatherWise — Real-Time Weather Forecast & Climate Telemetry

WeatherWise is a modern, responsive weather forecasting and climate telemetry web application built with **React**, **Vite**, **Chart.js**, and **React Bits**-inspired visual components, powered by the zero-key **Open-Meteo** API.

---

## Features

- **Global City Search & Autocomplete:** Live city suggestions powered by the Open-Meteo Geocoding API with keyboard navigation and graceful invalid-city handling.
- **Current Weather Hero:** Displays current temperature, feels-like temperature, daily min/max, condition label, description, animated SVG weather icon, and local date/time.
- **Climate Telemetry Grid:** Real-time cards for Humidity (`%`), Wind Speed + Compass Direction (`km/h` or `mph`), Atmospheric Pressure (`hPa`), Visibility (`km` / `mi`), UV Index (with severity badge), and Sunrise / Sunset times.
- **5-Day Interactive Forecast:** Scrollable forecast carousel showing day, date, condition, icon, min/max temperatures, and precipitation probability; clicking a day highlights its forecast.
- **Weather Analytics & Hourly Scrubber:** Interactive `Chart.js` (`react-chartjs-2`) spline charts with toggleable **Temperature**, **Precipitation**, and **Wind Speed** views. The 24-hour window starts at the current local hour whenever weather data loads.
- **React Bits-Inspired Visual System:** Weather-reactive `AuroraBackground`, `ShinyText`, `BlurText`, `DecryptedText`, and cursor-tracking `GlareCard` surfaces with full `prefers-reduced-motion` support.
- **Smart Preferences & UX:** `°C / °F` unit conversion, browser geolocation ("My Location") with an approximate IP-based fallback, recently searched city chips, `localStorage` persistence, loading skeletons, refresh button, and clean error/empty states.

---

## Technology Stack

- **Frontend:** React 19, Vite, JavaScript (ES6+), HTML5, CSS3 (Custom Properties, Grid, Flexbox)
- **Animations & Icons:** Motion (`motion/react`), React Bits-inspired CSS/JS components, `lucide-react`
- **Data Visualization:** `chart.js`, `react-chartjs-2`
- **Weather & Geocoding APIs:** Open-Meteo Forecast API, Open-Meteo Geocoding API, BigDataCloud Reverse Geocode, and ipwho.is IP geolocation fallback
- **Testing & Linting:** Node.js Test Runner (`node --test`), `oxlint`
- **Hosting:** GitHub & Vercel

---

## Screenshots

> Add desktop and mobile screenshots here after deploying or running locally:
> - `docs/screenshots/desktop-dashboard.png`
> - `docs/screenshots/mobile-dashboard.png`

---

## Project Folder Structure

```text
WeatherWise/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── reactbits/
│   │   │   ├── AuroraBackground.css
│   │   │   ├── AuroraBackground.jsx
│   │   │   ├── BlurText.css
│   │   │   ├── BlurText.jsx
│   │   │   ├── DecryptedText.jsx
│   │   │   ├── GlareCard.css
│   │   │   ├── GlareCard.jsx
│   │   │   ├── ShinyText.css
│   │   │   └── ShinyText.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── Footer.jsx
│   │   ├── Forecast.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCharts.jsx
│   │   ├── WeatherDetails.jsx
│   │   └── WeatherIcon.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── services/
│   │   ├── geocodingService.js
│   │   └── weatherService.js
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   └── variables.css
│   ├── utils/
│   │   └── weatherUtils.js
│   ├── App.jsx
│   └── main.jsx
├── tests/
│   └── weatherUtils.test.js
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## API Information

WeatherWise uses **100% free, CORS-enabled APIs** with **zero exposed secrets**:
- **Open-Meteo Geocoding API:** `https://geocoding-api.open-meteo.com/v1/search`
- **Open-Meteo Forecast API:** `https://api.open-meteo.com/v1/forecast`
- **BigDataCloud Reverse Geocoding (Location label):** `https://api.bigdatacloud.net/data/reverse-geocode-client`
- **IPWho (Approximate location fallback):** `https://ipwho.is/` (used only when browser geolocation is unavailable or fails; the visitor's public IP is sent to this provider, results may not be exact, and its free endpoint is rate-limited)

---

## Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Rahul-G23/WeatherWise.git
cd WeatherWise

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

---

## Testing & Production Build

```bash
# Run unit and API integration tests
npm test

# Run linter
npm run lint

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment (Vercel)

1. Push the repository to GitHub (`https://github.com/Rahul-G23/WeatherWise`).
2. Import the project in **Vercel** (`https://vercel.com/new`).
3. Framework Preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
4. No environment variables are required. Click **Deploy**.
