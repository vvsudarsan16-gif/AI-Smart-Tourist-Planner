import citiesData from './citiesData';

const API_BASE = 'http://localhost:5000/api';

// High quality offline fallback logic matching the backend logic
const offlineFallback = {
  getCities() {
    return Object.keys(citiesData).map(key => {
      const city = citiesData[key];
      return {
        id: city.id,
        name: city.name,
        state: city.state,
        coordinates: city.coordinates,
        hasAirport: city.hasAirport,
        description: city.description,
        recommendedDays: city.recommendedDays,
        bestTimeToVisit: city.bestTimeToVisit
      };
    });
  },

  getCity(id) {
    const city = citiesData[id.toLowerCase()];
    if (!city) throw new Error("City not found offline");
    return city;
  },

  getNearby(cityId) {
    const city = citiesData[cityId.toLowerCase()];
    if (!city) throw new Error("City not found offline");
    return city.nearby;
  },

  getSuggestions(category) {
    const norm = category.toLowerCase();
    let ids = [];
    if (norm === 'budget') ids = ['vizag', 'kochi'];
    else if (norm === 'adventure') ids = ['vizag', 'kochi', 'jaipur'];
    else if (norm === 'family') ids = ['jaipur', 'delhi', 'hyd'];
    else if (norm === 'solo') ids = ['mumbai', 'bangalore', 'hyd'];
    else ids = ['bangalore', 'hyd', 'jaipur'];

    return ids.map(id => citiesData[id]);
  },

  getRoute(origin, destination) {
    const originCity = citiesData[origin.toLowerCase()];
    const destCity = citiesData[destination.toLowerCase()];

    if (!originCity || !destCity) throw new Error("Offline routing: Invalid locations");

    if (originCity.id === destCity.id) {
      return {
        distanceKm: 0,
        travelTips: "You are already at your destination! Enjoy exploring the local sights.",
        transports: []
      };
    }

    // Haversine calc
    const lat1 = originCity.coordinates.lat;
    const lon1 = originCity.coordinates.lng;
    const lat2 = destCity.coordinates.lat;
    const lon2 = destCity.coordinates.lng;
    
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const sLineDist = R * c;
    const actualRoadDistance = Math.round(sLineDist * 1.22);

    const transports = [
      {
        type: "Train",
        icon: "🚄",
        duration: `${Math.floor(actualRoadDistance / 60)}h ${Math.round((actualRoadDistance / 60 % 1) * 60)}m`,
        daysToReach: actualRoadDistance < 600 ? "Same day" : "Overnight",
        estimatedCost: `₹${Math.round(actualRoadDistance * 1.6)}`,
        bookingLink: "https://www.irctc.co.in/nget/train-search",
        bookingPortal: "IRCTC",
        recommendation: "Scenic express rail routes."
      },
      {
        type: "Car",
        icon: "🚗",
        duration: `${Math.floor(actualRoadDistance / 65)}h ${Math.round((actualRoadDistance / 65 % 1) * 60)}m`,
        daysToReach: "Same day",
        estimatedCost: `₹${Math.round((actualRoadDistance / 14) * 102)}`,
        bookingLink: "https://www.zoomcar.com/",
        bookingPortal: "Self-Drive",
        recommendation: "Highway route. Group road trip."
      }
    ];

    if (originCity.hasAirport && destCity.hasAirport && sLineDist > 200) {
      transports.unshift({
        type: "Flight",
        icon: "✈️",
        duration: `${Math.floor(sLineDist / 700 + 0.75)}h ${Math.round(((sLineDist / 700 + 0.75) % 1) * 60)}m`,
        daysToReach: "Same day",
        estimatedCost: `₹${2800 + Math.round(sLineDist * 3.5)}`,
        bookingLink: "https://www.google.com/travel/flights",
        bookingPortal: "Flights Direct",
        recommendation: "Rapid travel mode."
      });
    }

    return {
      origin: originCity,
      destination: destCity,
      distanceKm: actualRoadDistance,
      straightLineKm: Math.round(sLineDist),
      transports,
      requirements: destCity.requirements,
      safetyTips: destCity.safetyTips
    };
  }
};

export const apiService = {
  async getCities() {
    try {
      const res = await fetch(`${API_BASE}/cities`);
      if (!res.ok) throw new Error("HTTP error");
      return await res.json();
    } catch {
      console.warn("Express backend offline. Falling back to in-memory database.");
      return offlineFallback.getCities();
    }
  },

  async getCity(id) {
    try {
      const res = await fetch(`${API_BASE}/cities/${id}`);
      if (!res.ok) throw new Error("HTTP error");
      return await res.json();
    } catch {
      return offlineFallback.getCity(id);
    }
  },

  async getNearby(cityId) {
    try {
      const res = await fetch(`${API_BASE}/nearby?city=${cityId}`);
      if (!res.ok) throw new Error("HTTP error");
      return await res.json();
    } catch {
      return offlineFallback.getNearby(cityId);
    }
  },

  async getSuggestions(category) {
    try {
      const res = await fetch(`${API_BASE}/suggestions?category=${category}`);
      if (!res.ok) throw new Error("HTTP error");
      return await res.json();
    } catch {
      return offlineFallback.getSuggestions(category);
    }
  },

  async getRoute(origin, destination) {
    try {
      const res = await fetch(`${API_BASE}/route?origin=${origin}&destination=${destination}`);
      if (!res.ok) throw new Error("HTTP error");
      return await res.json();
    } catch {
      return offlineFallback.getRoute(origin, destination);
    }
  }
};
