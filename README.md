# Chronos Voyager 🧭

### SaaS-Grade Smart Travel Planner & Cartography Sandbox
Chronos Voyager is a professional, full-stack travel planning application designed with a unique **"Neo-Vintage Cartography"** aesthetic. It blends the charm of hand-drawn parchment cartography with modern glassmorphic overlays, interactive SVG coordinate systems, voice search triggers, and smart routing algorithms.

Designed as a production-grade portfolio project, this application is built to demonstrate architectural standards expected at product-based companies.

---

## 🛠️ Technology Stack

| Layer | Technologies | Description |
|---|---|---|
| **Frontend Core** | React 19, Vite, ES6+ JavaScript | High-performance SPA with production-ready code-splitting and asset managers. |
| **Interactive Map** | SVG Path Mapping, Geolocation API | Custom coordinate conversion engine: `(lat, lng)` &rarr; `(X, Y)` SVG canvas mapping. |
| **Animations** | Framer Motion, Vanilla Keyframes | Hardware-accelerated UI triggers, glowing path flows, and rotating compass roses. |
| **Styling** | Vanilla CSS Grid & Variables | Seamless Light/Dark theme configuration system (zero Tailwind bloat). |
| **Backend Core** | Node.js, Express, CORS | API route calculations, Haversine distance calculations, and destinations database. |
| **External APIs** | OpenWeatherMap API | Real-time weather parameters (temp, UV index, air quality AQI) & 5-day forecasts. |
| **Voice Interface** | Browser Web Speech API | Hands-free search filtering powered by the Speech Recognition API. |
| **Local Cache** | LocalStorage API | Persistence for custom itineraries, favorites, history lists, and login sessions. |

---

## ⚡ Key Features

1. **Neo-Vintage Aesthetic**: Glassmorphism cards with golden borders, glowing highlights, and customized typography.
2. **Double Theme (Light & Dark)**: Full animated theme toggle with persistent configuration syncing to browser local cache.
3. **Multi-Mode Routing Engine**: Estimates transit duration, fuel consumption rates, and ticket prices for:
   * ✈️ Flight
   * 🚄 Train
   * 🚌 Bus
   * 🚗 Car (Zoomcar search redirect)
   * 🏍️ Bike (Royal Bison rental redirect)
   * 🚶 Walking
   * 🚴 Cycling
4. **Voice & Autocomplete Search**: Fuzzy logic destination autocomplete suggestions coupled with browser speech recognition voice triggers.
5. **Real-time Weather & Fallback**: Fetches temperatures, AQI levels, and 5-day forecast cards. Falls back to a local simulated climate engine if the API key is not present.
6. **Dynamic Budget Planner**: Adjustable sliders for hotels, dining, travel fuels, and tickets displaying a visual percentage breakdown chart.
7. **Nearby Hotspots Tracker**: Lists nearby hotels, cafes, ATM machines, emergency hospitals, and smart parking lots matching selected coordinates.
8. **Voyage Dashboard**: Track travel statistics (total planned distance, states covered), edit saved voyages, and navigate to favorited locations.
9. **Simulated Authentication**: Handles user credentials registration, validation error boundaries, protected dashboard state routing, and login session caches.

---

## 📐 Architecture Diagram

```mermaid
graph TD
    %% Frontend Structure
    subgraph Frontend [React SPA Client]
        App[App.jsx Coordinator]
        Nav[Navbar & Theme Toggler]
        Search[SearchBox & Voice Search]
        Map[Interactive SVG Maps]
        Sidebar[RoutePlanner Tabs]
        Dash[User Dashboard]
        Weather[Weather & Forecast Widget]
        Budget[Budget Planner Sliders]
        LocalDB[(LocalStorage Caches)]
        SpeechEng[Web Speech API]
    end

    %% Backend Structure
    subgraph Backend [Express API Server]
        Server[server.js Router]
        DataDB[(citiesData.js Database)]
    end

    %% External APIs
    subgraph External [External Services]
        WeatherAPI[OpenWeatherMap API]
        GeoAPI[Browser Geolocation API]
    end

    %% Mappings
    App --> Nav
    App --> Search
    App --> Map
    App --> Sidebar
    App --> Dash

    Search --> SpeechEng
    Search --> LocalDB
    Map --> GeoAPI

    Sidebar --> Weather
    Sidebar --> Budget
    Sidebar --> LocalDB

    %% Fetch flows
    App == Get Cities / Recommendations ==> Server
    Sidebar == Get Route / Nearby Details ==> Server
    Server --> DataDB
    
    Weather == Get Conditions ==> WeatherAPI
```

---

## 🚀 Installation & Local Startup

### Prerequisites
* **Node.js**: v18.0+
* **npm**: v9.0+

### Step-by-Step Setup

1. **Clone the project & Navigate to Directory**:
   ```bash
   cd C:\Users\ADMIN\.gemini\antigravity\scratch\vintage-tourist-map
   ```

2. **Install Root and Sub-Package Dependencies**:
   This runs installations in both the `frontend` and `backend` subdirectories concurrently:
   ```bash
   npm run install-all
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `frontend` folder if you wish to link real weather forecasts:
   ```env
   VITE_OPENWEATHER_KEY=your_openweathermap_api_key
   ```
   *Note: If left empty, the application automatically enables a dynamic simulated weather algorithm.*

4. **Launch Local Development Servers**:
   This starts the Node Express backend on port `5000` and the Vite React frontend on port `5173` concurrently:
   ```bash
   npm run dev
   ```
   * **Frontend Application**: [http://localhost:5173](http://localhost:5173)
   * **Backend API server**: [http://localhost:5000](http://localhost:5000)

5. **Build for Production**:
   Compiles and optimizes assets into the `frontend/dist` folder:
   ```bash
   npm run build --prefix frontend
   ```

---

## 🛡️ Error Boundaries & Accessibility

* **Error Boundaries**: Wrapped with a global [ErrorBoundary.jsx](file:///C:/Users/ADMIN/.gemini/antigravity/scratch/vintage-tourist-map/frontend/src/components/ErrorBoundary.jsx) catching React rendering exceptions, displaying a stylized portfolio page, and offering quick restarts.
* **Keyboard Accessibility**: Custom dropdown inputs and map layers toggle check inputs support full keyboard tab navigation.
* **ARIA tags**: Map icons, buttons, input bars, and sidebar close controllers feature semantic ARIA labels supporting screen readers.
