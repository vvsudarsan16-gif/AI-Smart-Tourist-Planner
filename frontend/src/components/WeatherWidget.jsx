import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, CloudSun, Wind, Droplets, Compass, Thermometer, Calendar, Eye, Activity } from 'lucide-react';
import { weatherService } from '../services/weatherService';

const WeatherWidget = ({ coordinates, cityName }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!coordinates) return;

    setLoading(true);
    setError(null);
    
    weatherService.getWeather(coordinates.lat, coordinates.lng)
      .then(data => {
        setWeather(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Could not load weather analytics.");
        setLoading(false);
      });
  }, [coordinates]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '30px', color: 'var(--gold-light)' }}>
        <div className="compass-rose" style={{ display: 'inline-block', fontSize: '1.8rem', marginBottom: '10px' }}>🧭</div>
        <div>Reading atmospheric conditions...</div>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div style={{ padding: '20px', color: 'var(--accent-red)', textAlign: 'center' }}>
        ⚠️ {error || "Weather data unavailable."}
      </div>
    );
  }

  // Helper to render weather icon
  const renderWeatherIcon = (iconName, size = 32, color = 'var(--gold-light)') => {
    switch (iconName) {
      case 'sun': return <Sun size={size} style={{ color }} />;
      case 'cloud': return <Cloud size={size} style={{ color }} />;
      case 'cloud-rain': return <CloudRain size={size} style={{ color }} />;
      default: return <CloudSun size={size} style={{ color }} />;
    }
  };

  // Get AQI description
  const getAqiLabel = (aqi) => {
    if (aqi <= 50) return { label: "Good", color: '#3a5f43' };
    if (aqi <= 100) return { label: "Moderate", color: '#b38b36' };
    return { label: "Poor", color: '#8b2626' };
  };

  const aqiInfo = getAqiLabel(weather.airQualityIndex);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="weather-widget">
      {/* Current Weather Banner */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid var(--glass-border)',
        borderRadius: '8px',
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {renderWeatherIcon(weather.icon, 48)}
            <div>
              <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--gold-light)' }}>{weather.temp}°C</span>
              <span style={{ fontSize: '0.9rem', opacity: 0.8, marginLeft: '10px', textTransform: 'capitalize' }}>
                {weather.description}
              </span>
            </div>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--bg-parchment-dark)', marginTop: '8px' }}>
            Feels like <strong>{weather.feelsLike}°C</strong> • Climate at lat {coordinates.lat.toFixed(2)}
          </div>
        </div>

        {/* Dynamic Sunrise/Sunset */}
        <div style={{ textAlign: 'right', fontSize: '0.8rem' }}>
          <div>🌅 Sunrise: <strong>{weather.sunrise}</strong></div>
          <div style={{ marginTop: '4px' }}>🌇 Sunset: <strong>{weather.sunset}</strong></div>
        </div>
      </div>

      {/* Weather Attributes Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '10px'
      }}>
        {/* Humidity */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', textAlign: 'center' }}>
          <Droplets size={18} style={{ color: 'var(--gold-primary)', marginBottom: '6px' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{weather.humidity}%</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--bg-parchment-dark)', textTransform: 'uppercase' }}>Humidity</div>
        </div>

        {/* Wind */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', textAlign: 'center' }}>
          <Wind size={18} style={{ color: 'var(--gold-primary)', marginBottom: '6px' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{weather.windSpeed} km/h</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--bg-parchment-dark)', textTransform: 'uppercase' }}>Wind ({weather.windDirection})</div>
        </div>

        {/* UV Index */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', textAlign: 'center' }}>
          <Thermometer size={18} style={{ color: 'var(--gold-primary)', marginBottom: '6px' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{weather.uvIndex} / 10</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--bg-parchment-dark)', textTransform: 'uppercase' }}>UV Index</div>
        </div>

        {/* Air Quality */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '6px', textAlign: 'center' }}>
          <Activity size={18} style={{ color: 'var(--gold-primary)', marginBottom: '6px' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: aqiInfo.color }}>{weather.airQualityIndex}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--bg-parchment-dark)', textTransform: 'uppercase' }}>AQI ({aqiInfo.label})</div>
        </div>
      </div>

      {/* 5-Day Forecast Grid */}
      <div>
        <div className="attractions-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={16} /> 5-Day Forecast Outlook
        </div>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginTop: '10px'
        }}>
          {weather.forecast && weather.forecast.map((f, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
                padding: '10px 15px',
                borderRadius: '6px'
              }}
            >
              <div style={{ width: '100px', fontSize: '0.85rem', fontWeight: 600 }}>{f.date}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '120px' }}>
                {renderWeatherIcon(f.icon, 20)}
                <span style={{ fontSize: '0.8rem', opacity: 0.9 }}>{f.description}</span>
              </div>
              <div style={{ fontSize: '0.85rem', textAlign: 'right', fontWeight: 600 }}>
                <span style={{ color: 'var(--gold-light)' }}>{f.tempDay}°</span>
                <span style={{ opacity: 0.5, marginLeft: '8px' }}>{f.tempNight}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
