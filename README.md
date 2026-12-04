# Atmos Almanac — Multi-Page React Weather App

A responsive, client-side Multi-Page Weather Application built with **React**, **React Router**, **Vite**, live third-party REST API telemetry, and **Local Storage** preference persistence.

## Features

- **Multi-Page Client-Side Routing (`react-router-dom`)**
  - **`/` (Dashboard)**: Primary weather dashboard that automatically fetches live weather for a default city on mount via `useEffect`, paired with a controlled `<select>` menu of 9 global cities.
  - **`/about` (About)**: Static overview of the application's build stack, modular architecture, and API design.
  - **`/contact` (Contact)**: Accessible contact form with explicitly paired `<label>` elements for Name, Email, and `<textarea>` Message inputs, validation feedback, and live status announcements.
  - **Shared `<Navbar>`**: Persistent navigation bar linking across all routes via `<NavLink>` without full-page browser refreshes.
- **Live Weather Engine**:
  - Immediately fetches weather on initial mount using `useEffect` with `AbortController` cleanup to prevent stale responses or infinite render loops.
  - Displays live **Temperature**, **Humidity**, **Conditions**, **Feels Like**, **Wind Speed**, **Surface Pressure**, and **Daily High/Low**.
- **Persistent User Settings (`localStorage`)**:
  - Toggle between **Celsius (`°C`)** and **Fahrenheit (`°F`)** and between **Light** and **Dark** themes.
  - Preferences synchronize directly with `window.localStorage` (`skypulse_temperature_unit` and `skypulse_theme`) and persist across browser refreshes and restarts.

---

## API Choice

### Primary API: Open-Meteo REST API (Zero-Config Default)
Atmos Almanac uses the **[Open-Meteo Forecast API](https://open-meteo.com/)** (`https://api.open-meteo.com/v1/forecast`) by default because:
1. **No API Key Required**: Works out of the box immediately after cloning without exposing secrets in client-side bundles or requiring account registration.
2. **CORS Enabled**: Supports direct browser `fetch()` requests cleanly.
3. **Rich Telemetry**: Returns real-time temperature, relative humidity, apparent temperature, WMO weather condition codes, wind speed, surface pressure, and daily min/max temperatures.

### Optional Adapter: OpenWeatherMap REST API
If you prefer **OpenWeatherMap** (`https://api.openweathermap.org/data/2.5/weather`), `src/services/weatherApi.js` automatically switches to OpenWeatherMap whenever `VITE_OPENWEATHER_API_KEY` is provided.

---

## Environment Variables & API Keys

No environment variables are required to run the app with Open-Meteo.

To optionally enable OpenWeatherMap:

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set your OpenWeatherMap API key in `.env`:
   ```env
   VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
   ```

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `VITE_OPENWEATHER_API_KEY` | No | *(empty)* | Optional OpenWeatherMap API key. When omitted, the app uses the keyless Open-Meteo REST API. |

---

## Local Setup & Commands

### Prerequisites
- **Node.js** 18+ and **npm**

### Installation & Development
```bash
# 1. Install dependencies
npm install

# 2. Start the local Vite development server
npm run dev
```

### Production Build & Tests
```bash
# Run automated unit and integration tests (Vitest + React Testing Library)
npm test

# Build optimized production bundle into /dist
npm run build

# Preview the production bundle locally
npm run preview
```

---

## Project Architecture (`/src`)

```text
src/
├── components/
│   ├── CitySelector.jsx      # Controlled <select> dropdown with 9 global cities
│   ├── Footer.jsx            # Shared footer with SPA route links
│   ├── Navbar.jsx            # Shared responsive navigation bar (NavLink)
│   ├── SettingsControls.jsx  # Temperature unit (°C/°F) & Theme (Light/Dark) toggles
│   ├── WeatherCard.jsx       # Live weather metrics, loading skeleton, error retry
│   └── WeatherIcon.jsx       # Custom SVG icons per weather category
├── context/
│   └── SettingsContext.jsx   # Global preference state synced with localStorage
├── data/
│   └── cities.js             # Curated list of global cities and coordinates
├── hooks/
│   ├── useLocalStorage.js    # Safe React state <-> localStorage synchronization hook
│   └── useWeather.js         # useEffect weather fetcher with AbortController cleanup
├── pages/
│   ├── AboutPage.jsx         # /about static build stack overview
│   ├── ContactPage.jsx       # /contact accessible form with paired labels
│   └── HomePage.jsx          # / primary live weather dashboard
├── services/
│   └── weatherApi.js         # Async REST API client (Open-Meteo + optional OpenWeatherMap)
├── styles/
│   └── index.css             # Responsive layout & Light/Dark CSS custom properties
├── test/
│   ├── setup.js              # Testing Library & jsdom setup
│   └── App.test.jsx          # Routing, API fetch, localStorage, and accessibility tests
├── App.jsx                   # AppShell & React Router configuration
└── main.jsx                  # React entry point
```
