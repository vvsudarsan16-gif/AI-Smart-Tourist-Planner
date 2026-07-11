const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY || '';

// Scientific Weather Simulator for Offline/Keyless Fallback
function simulateWeather(lat, lng) {
  // Determine rough climate based on latitude
  // South India (lat < 15): warm, tropical, humid
  // North India (lat > 25): continental, dry/very hot or cold winters
  // High elevation (Bangalore lat ~13, but cool plateau): milder
  const isSouth = lat < 16;
  const isElevated = lat > 12 && lat < 14 && lng > 77 && lng < 78; // Bangalore
  
  let baseTemp = 28; // Standard warm temp
  let humidity = 65;
  let pressure = 1008;
  let description = "Partly Cloudy";
  let windSpeed = 12;

  if (isElevated) {
    baseTemp = 22; // Cool Bangalore climate
    humidity = 55;
    description = "Scattered Clouds";
  } else if (isSouth) {
    baseTemp = 31;
    humidity = 82; // Humid Kochi/Vizag
    description = "Humid and Warm";
  } else {
    // Delhi/Jaipur continental weather
    baseTemp = 34;
    humidity = 40;
    description = "Sunny and Clear";
  }

  // Calculate dynamic sunrise/sunset times based on coordinates
  const formatTime = (hour, min) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    const padMin = String(min).padStart(2, '0');
    return `${displayHour}:${padMin} ${period}`;
  };

  const sunrise = formatTime(5, 30 + Math.round((80 - lng) * 4)); // earlier in East
  const sunset = formatTime(18, 15 + Math.round((lng - 70) * 4)); // later in West

  const uvIndex = Math.min(10, Math.round(9 - Math.abs(lat - 12) * 0.15)); // higher near equator
  const aqi = Math.round(40 + (lat > 25 ? 120 : 30)); // higher in North India

  const forecast = Array.from({ length: 5 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() + i + 1);
    
    // Add small random variations to temperature
    const variance = Math.sin(i) * 2 + (Math.random() - 0.5) * 1.5;
    const tempDay = Math.round(baseTemp + variance);
    const tempNight = Math.round(baseTemp - 8 + variance);

    const descOptions = ["Sunny", "Partly Cloudy", "Scattered Clouds", "Clear Sky", "Light Rain"];
    const forecastDesc = descOptions[Math.floor((lat + lng + i) % descOptions.length)];

    return {
      date: day.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' }),
      tempDay,
      tempNight,
      description: forecastDesc,
      icon: getIconName(forecastDesc)
    };
  });

  return {
    cityName: "Simulation Station",
    temp: Math.round(baseTemp),
    feelsLike: Math.round(baseTemp + (humidity > 70 ? 2 : -1)),
    humidity,
    pressure,
    windSpeed,
    windDirection: "WSW",
    sunrise,
    sunset,
    uvIndex,
    airQualityIndex: aqi,
    description,
    icon: getIconName(description),
    forecast
  };
}

function getIconName(desc) {
  const d = desc.toLowerCase();
  if (d.includes('rain')) return 'cloud-rain';
  if (d.includes('cloud') || d.includes('overcast')) return 'cloud';
  if (d.includes('clear') || d.includes('sun')) return 'sun';
  return 'cloud-sun';
}

export const weatherService = {
  async getWeather(lat, lng) {
    if (!API_KEY) {
      // Return simulated scientific weather if no API key is configured
      return new Promise((resolve) => {
        setTimeout(() => resolve(simulateWeather(lat, lng)), 500);
      });
    }

    try {
      // 1. Current Weather
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${API_KEY}`
      );
      if (!currentRes.ok) throw new Error("Weather API failed");
      const current = await currentRes.json();

      // 2. Forecast Weather
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lng}&units=metric&appid=${API_KEY}`
      );
      if (!forecastRes.ok) throw new Error("Forecast API failed");
      const forecastData = await forecastRes.json();

      // Map OpenWeather response to our clean format
      const dailyForecasts = [];
      const seenDates = new Set();
      
      // Filter 3-hour list down to 1 entry per day
      forecastData.list.forEach((item) => {
        const dateStr = new Date(item.dt * 1000).toLocaleDateString('en-IN', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        });
        
        if (!seenDates.has(dateStr) && dailyForecasts.length < 5) {
          seenDates.add(dateStr);
          dailyForecasts.push({
            date: dateStr,
            tempDay: Math.round(item.main.temp_max),
            tempNight: Math.round(item.main.temp_min - 4),
            description: item.weather[0].main,
            icon: getIconName(item.weather[0].main)
          });
        }
      });

      const uvRes = Math.min(10, Math.round(9 - Math.abs(lat - 12) * 0.15)); // Default fallback
      const aqiRes = Math.round(40 + (lat > 25 ? 120 : 30));

      return {
        cityName: current.name,
        temp: Math.round(current.main.temp),
        feelsLike: Math.round(current.main.feels_like),
        humidity: current.main.humidity,
        pressure: current.main.pressure,
        windSpeed: Math.round(current.wind.speed * 3.6), // convert m/s to km/h
        windDirection: current.wind.deg ? getWindDirection(current.wind.deg) : "N",
        sunrise: new Date(current.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sunset: new Date(current.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        uvIndex: uvRes,
        airQualityIndex: aqiRes,
        description: current.weather[0].description,
        icon: getIconName(current.weather[0].main),
        forecast: dailyForecasts
      };
    } catch (err) {
      console.warn("Weather API call failed. Reverting to local simulation model.", err);
      return simulateWeather(lat, lng);
    }
  }
};

function getWindDirection(deg) {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const val = Math.floor((deg / 22.5) + 0.5);
  return directions[val % 16];
}
