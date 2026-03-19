[README.md](https://github.com/user-attachments/files/26116287/README.md)
# ◈ Nimbus — Weather

> **Read the sky like never before.**
> Hyper-accurate forecasts wrapped in an interface worthy of the elements.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-nimbus--weather--kappa.vercel.app-blue?style=flat-square)](https://nimbus-weather-kappa.vercel.app)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## 🌩 Overview

**Nimbus** is a sleek, real-time weather application that lets you search weather conditions for any city on Earth — no sign-up, no paywalls. Powered by the [Open-Meteo](https://open-meteo.com) API, it delivers professional-grade meteorological data in a beautifully minimal interface.

---

## ✨ Features

- 🛰 **Satellite Precision** — Real-time data from global meteorological networks, updated every 15 minutes
- 📊 **7-Day Forecast** — Full week overview with highs, lows, precipitation, and wind
- ⚡ **Instant City Search** — Find weather for any city on Earth instantly
- 📍 **Geolocation Support** — Use your current location with one click
- 🌡 **Detailed Highlights** — Humidity, wind speed, feels-like temperature, and UV index
- 🌐 **Global Coverage** — 195+ countries, every timezone
- 🌡 **Unit Toggle** — Switch between °C and °F
- 📱 **Responsive Design** — Works beautifully on desktop and mobile

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Weather Data | [Open-Meteo API](https://open-meteo.com) (free & open-source) |
| Geocoding | Open-Meteo Geocoding API |
| Deployment | [Vercel](https://vercel.com) |

---

## 📁 Project Structure

```
nimbus-weather/
├── index.html       # Main HTML structure & layout
├── style.css        # Styling & responsive design
├── app.js           # Core JavaScript logic & API calls
└── vercel.json      # Vercel deployment configuration
```

---

## 🚀 Getting Started

### Prerequisites

No dependencies or build tools required. This is a pure HTML/CSS/JS project.

### Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Charantejk9121/nimbus-weather.git
   cd nimbus-weather
   ```

2. **Open in browser:**
   Simply open `index.html` in your browser:
   ```bash
   # macOS
   open index.html

   # Linux
   xdg-open index.html

   # Windows
   start index.html
   ```

   Or use a local development server:
   ```bash
   # Using VS Code Live Server extension, or:
   npx serve .
   ```

3. **Done!** The app will run at `http://localhost:3000` (or directly from `index.html`).

---

## 🌐 Deployment

This project is deployed on **Vercel**. To deploy your own instance:

1. Fork this repository
2. Go to [vercel.com](https://vercel.com) and import your forked repo
3. Click **Deploy** — no configuration needed!

Alternatively, deploy via the Vercel CLI:
```bash
npm i -g vercel
vercel
```

---

## 🔌 API Reference

Nimbus uses the **Open-Meteo API** — completely free, no API key required.

| API | Purpose |
|-----|---------|
| `https://geocoding-api.open-meteo.com/v1/search` | Convert city name → coordinates |
| `https://api.open-meteo.com/v1/forecast` | Fetch weather forecast data |

**Key parameters used:**
- `current`: temperature, wind speed, weather code, humidity, apparent temperature, UV index
- `daily`: max/min temperature, precipitation sum, weather codes (7-day)
- `timezone`: `auto` (auto-detected)

---

## 📸 Preview

| Section | Description |
|---------|-------------|
| **Hero** | Animated landing with live city spotlights (Tokyo, Dubai, Oslo) |
| **Search** | City search with real-time results + geolocation button |
| **Weather Card** | Current conditions with animated weather icons |
| **7-Day Forecast** | Daily forecast strip with icons and temperature range |
| **Highlights** | Humidity, wind, feels-like, and UV index cards |

---

## 📊 Stats

- 🌍 **195+** countries covered
- ⏱ **15-minute** data update frequency
- 📅 **7-day** forecast window
- 🆓 **100% free** — no API key, no account needed

---

## 🙏 Acknowledgements

- Weather data by [Open-Meteo](https://open-meteo.com) — an open-source weather API
- Deployed and hosted on [Vercel](https://vercel.com)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <strong>◈ Nimbus</strong> — Built with love · Feel the weather before you step outside.
</p>
