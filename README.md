# Weather Intelligence

A production-ready, fully client-side weather forecasting and planning dashboard built with React, TypeScript, Tailwind CSS, and Vite. Powered exclusively by public Open-Meteo APIs—no API keys, secrets, authentication, or backend infrastructure required.

## Project Overview

Weather Intelligence provides real-time meteorological telemetry, 7-day trend visualization, and actionable planning guidance inside a dark-mode enterprise interface. Every request runs directly from the browser against Open-Meteo's public Geocoding and Forecast endpoints, making the application ideal for static hosting on Cloudflare Pages.

## Features

- **Worldwide City Search**: Resolve global city names to precise coordinates via the Open-Meteo Geocoding API with instant quick-select examples (`London`, `New York`, `Bangalore`, `Tokyo`, `Sydney`), Enter-key submission, and blank-input validation.
- **Current Weather Overview**: Displays location metadata, local observation date and time, current temperature in tabular numerals, WMO condition label, wind speed, and day/night atmospheric icons.
- **6-Metric Telemetry Panel**: Tracks Temperature, Wind Speed, Forecast High, Forecast Low, Rain Probability, and Daylight Status (with sunrise/sunset windows).
- **Interactive 7-Day Temperature Trend Chart**: Responsive SVG line chart plotting daily maximum and minimum temperature curves with interactive hover, touch, and keyboard-focus tooltips.
- **7-Day Forecast Cards**: Animated daily cards presenting weekday, date, condition icon, high/low temperatures, rain chance, and concise weather summaries.
- **Weather Recommendation Engine**: Dynamically analyzes temperature extremes, precipitation risk, wind speed, and visibility to surface contextual planning advisories.
- **Unit Switching**: Instant client-side toggle between Celsius (`°C`) and Fahrenheit (`°F`).
- **Accessible Loading & Error States**: Layout-matched skeleton loaders (`"Fetching weather intelligence..."`) and dedicated error handling for empty queries, unknown cities, and network disruptions.

## Installation

Ensure **Node.js 18+** (or 20+ LTS) and **npm** are installed.

```bash
npm install
```

## Development

Start the local Vite development server on port `3000`:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

Type-check the codebase:

```bash
npm run lint
```

## Build

Create a production static bundle in the `dist/` directory:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment Instructions

Because Weather Intelligence is a 100% client-side Vite SPA with zero environment variables or server dependencies, it deploys cleanly to any static host.

### GitHub Export Instructions

1. Initialize a Git repository (if not already initialized) and commit all project files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Weather Intelligence dashboard"
   ```
2. Create a new repository on GitHub (via the GitHub UI or `gh repo create`).
3. Push your local branch to GitHub:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

### Cloudflare Pages Deployment Instructions

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your GitHub repository containing Weather Intelligence.
3. Configure the build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (leave default)
4. **Environment variables**: None required. Leave empty.
5. Click **Save and Deploy**. Cloudflare Pages will install dependencies, run `vite build`, and publish `dist/` to its global edge network.

> **Optional Direct CLI Deploy (Wrangler)**:
> ```bash
> npm run build
> npx wrangler pages deploy dist --project-name weather-intelligence
> ```

## Open-Meteo API Information

This application uses two free, public, CORS-enabled Open-Meteo REST endpoints without requiring an API key:

1. **Open-Meteo Geocoding API**
   - Endpoint: `https://geocoding-api.open-meteo.com/v1/search`
   - Parameters used: `name`, `count=1`, `language=en`, `format=json`
   - Purpose: Converts city names into `latitude`, `longitude`, `country`, `admin1`, and `timezone`.

2. **Open-Meteo Forecast API**
   - Endpoint: `https://api.open-meteo.com/v1/forecast`
   - Parameters used:
     - `latitude`, `longitude`
     - `current_weather=true` (`temperature`, `windspeed`, `weathercode`, `is_day`, `time`)
     - `daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode,sunrise,sunset`
     - `timezone=auto`
     - `forecast_days=7`

Weather codes follow the WMO 4677 meteorological standard (0–99).

## Troubleshooting Guide

- **`"City not found. Please verify spelling and try again."`**
  - Check for typos or try searching with the city's primary English name (e.g., `Bangalore` or `Bengaluru`, `Tokyo`, `New York`).
- **`"Unable to reach weather services. Please try again later."`**
  - Verify your internet connection, disable strict ad-blockers or firewall rules blocking `open-meteo.com`, and click **Retry**.
- **Build fails on Cloudflare Pages due to Node version**
  - In Cloudflare Pages **Settings → Environment Variables**, add `NODE_VERSION` set to `20` to ensure modern Vite compatibility.
- **Blank screen after deploying to a sub-path**
  - Deploy at the root domain (standard Cloudflare Pages `*.pages.dev` URL). If hosting under a custom sub-path, configure `base` in `vite.config.ts`.
