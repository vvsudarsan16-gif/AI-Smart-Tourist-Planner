import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, MapPin, Eye, Compass, Layers } from 'lucide-react';

const IndiaMap = ({ cities, selectedCityId, originCityId, onSelectCity }) => {
  // Map layers states
  const [layers, setLayers] = useState({
    borders: true,
    transit: true,
    sightseeing: true
  });

  // Zoom and Pan states
  const [scale, setScale] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Geolocation state
  const [userPos, setUserPos] = useState(null);
  const [locating, setLocating] = useState(false);

  // Coordinate mapping helper
  const mapCoords = useMemo(() => {
    return (lat, lng) => {
      // India bounds: 68° E to 97° E, 8° N to 37° N -> SVG: 50-550 width, 650-50 height
      const x = 50 + ((lng - 68) / (97 - 68)) * 500;
      const y = 650 - ((lat - 8) / (37 - 8)) * 600;
      return { x, y };
    };
  }, []);

  // Track browser geolocation on load
  const locateUser = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        // Verify user is roughly within India coordinate scope for demo boundary reasons,
        // otherwise default to a mock location (e.g. Hyderabad coordinates) for clean rendering
        const inBounds = latitude >= 8 && latitude <= 37 && longitude >= 68 && longitude <= 97;
        const finalLat = inBounds ? latitude : 17.6868;
        const finalLng = inBounds ? longitude : 83.2184; // default near Vizag

        setUserPos({ lat: finalLat, lng: finalLng });
        setLocating(false);
      },
      (err) => {
        console.warn("Geolocation permission denied/failed. Defaulting position to Vizag coordinates.", err);
        // Fallback simulated position
        setUserPos({ lat: 17.6868, lng: 83.2184 });
        setLocating(false);
      }
    );
  };

  useEffect(() => {
    locateUser();
  }, []);

  // Compute India border points outline path
  const indiaOutlinePath = useMemo(() => {
    const points = [
      { lat: 37.0, lng: 74.8 }, { lat: 35.5, lng: 77.5 }, { lat: 32.0, lng: 79.0 },
      { lat: 30.5, lng: 80.0 }, { lat: 28.0, lng: 84.0 }, { lat: 27.0, lng: 88.0 },
      { lat: 28.0, lng: 91.0 }, { lat: 28.5, lng: 96.0 }, { lat: 25.0, lng: 95.0 },
      { lat: 22.0, lng: 93.0 }, { lat: 22.0, lng: 89.5 }, { lat: 20.0, lng: 86.0 },
      { lat: 17.68, lng: 83.21 }, { lat: 16.0, lng: 81.5 }, { lat: 13.0, lng: 80.2 },
      { lat: 9.0, lng: 79.0 }, { lat: 8.4, lng: 77.5 }, { lat: 9.93, lng: 76.26 },
      { lat: 13.0, lng: 74.8 }, { lat: 15.3, lng: 73.8 }, { lat: 18.92, lng: 72.83 },
      { lat: 20.8, lng: 72.8 }, { lat: 22.0, lng: 70.0 }, { lat: 23.8, lng: 68.5 },
      { lat: 25.0, lng: 70.0 }, { lat: 28.0, lng: 72.0 }, { lat: 30.5, lng: 73.5 },
      { lat: 32.5, lng: 74.8 }
    ];
    return points.map((pt, idx) => {
      const { x, y } = mapCoords(pt.lat, pt.lng);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ') + ' Z';
  }, [mapCoords]);

  // Plotted cities
  const plottedCities = useMemo(() => {
    return cities.map(city => {
      const coords = mapCoords(city.coordinates.lat, city.coordinates.lng);
      return { ...city, x: coords.x, y: coords.y };
    });
  }, [cities, mapCoords]);

  // Travel Route path
  const routeCurvePath = useMemo(() => {
    if (!selectedCityId || !originCityId) return null;
    const startCity = plottedCities.find(c => c.id === originCityId);
    const endCity = plottedCities.find(c => c.id === selectedCityId);

    if (!startCity || !endCity || startCity.id === endCity.id) return null;

    const sX = startCity.x;
    const sY = startCity.y;
    const eX = endCity.x;
    const eY = endCity.y;

    const midX = (sX + eX) / 2;
    const midY = (sY + eY) / 2;
    const dist = Math.sqrt(Math.pow(eX - sX, 2) + Math.pow(eY - sY, 2));
    const offset = Math.min(dist * 0.35, 120);
    const ctrlX = midX;
    const ctrlY = midY - offset;

    return `M ${sX.toFixed(1)} ${sY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${eX.toFixed(1)} ${eY.toFixed(1)}`;
  }, [selectedCityId, originCityId, plottedCities]);

  // Convert Geolocation coordinates to SVG position
  const userPlottedPos = useMemo(() => {
    if (!userPos) return null;
    return mapCoords(userPos.lat, userPos.lng);
  }, [userPos, mapCoords]);

  // Drag and Pan events
  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // Left click only
    setIsDragging(true);
    dragStart.current = { x: e.clientX - translateX, y: e.clientY - translateY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setTranslateX(e.clientX - dragStart.current.x);
    setTranslateY(e.clientY - dragStart.current.y);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const zoomIn = () => setScale(prev => Math.min(prev + 0.25, 4));
  const zoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.75));
  const resetMap = () => {
    setScale(1);
    setTranslateX(0);
    setTranslateY(0);
  };

  const toggleLayer = (layerName) => {
    setLayers(prev => ({ ...prev, [layerName]: !prev[layerName] }));
  };

  return (
    <div className="map-viewport" style={{ width: '100%', height: '100%', position: 'relative' }}>
      
      {/* Zoom / Reset Floating Panel */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        zIndex: 10
      }}>
        <button className="btn-vintage" onClick={zoomIn} style={{ padding: '8px', display: 'flex', borderRadius: '50%' }} title="Zoom In">
          <ZoomIn size={16} />
        </button>
        <button className="btn-vintage" onClick={zoomOut} style={{ padding: '8px', display: 'flex', borderRadius: '50%' }} title="Zoom Out">
          <ZoomOut size={16} />
        </button>
        <button className="btn-vintage" onClick={resetMap} style={{ padding: '8px', display: 'flex', borderRadius: '50%' }} title="Reset Pan/Zoom">
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Layers Panel */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        padding: '10px 15px',
        borderRadius: '8px',
        zIndex: 10,
        color: 'var(--glass-text)',
        fontSize: '0.8rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, color: 'var(--gold-light)' }}>
          <Layers size={14} /> Map Layers
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <input type="checkbox" checked={layers.borders} onChange={() => toggleLayer('borders')} style={{ accentColor: 'var(--gold-primary)' }} />
          <span>Coordinates Grid</span>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <input type="checkbox" checked={layers.transit} onChange={() => toggleLayer('transit')} style={{ accentColor: 'var(--gold-primary)' }} />
          <span>Travel Route Path</span>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <input type="checkbox" checked={layers.sightseeing} onChange={() => toggleLayer('sightseeing')} style={{ accentColor: 'var(--gold-primary)' }} />
          <span>Attractions Overlay</span>
        </label>
      </div>

      {/* Locate Me Trigger */}
      <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 10 }}>
        <button
          className="btn-vintage"
          onClick={locateUser}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}
          disabled={locating}
        >
          📍 {locating ? "Tracking..." : "My Location"}
        </button>
      </div>

      {/* SVG Map Canvas */}
      <svg
        viewBox="0 0 600 700"
        className="svg-map"
        style={{
          width: '100%',
          height: '100%',
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Frame borders */}
        <rect x="5" y="5" width="590" height="690" fill="none" stroke="var(--ink-dark)" strokeWidth="4" />
        <rect x="12" y="12" width="576" height="676" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5" />
        
        {/* Transformable Canvas Group */}
        <g transform={`translate(${translateX}, ${translateY}) scale(${scale})`} style={{ transformOrigin: 'center' }}>
          
          {/* Background */}
          <rect x="22" y="22" width="556" height="656" fill="#ebdcb9" className="map-background" />

          {/* Borders Layer (Gridlines) */}
          {layers.borders && (
            <>
              {[10, 15, 20, 25, 30, 35].map(lat => {
                const { y } = mapCoords(lat, 68);
                return (
                  <g key={`lat-${lat}`}>
                    <line x1="22" y1={y} x2="578" y2={y} className="map-gridline" />
                    <text x="32" y={y + 12} className="map-grid-label">{lat}° N</text>
                  </g>
                );
              })}
              {[70, 75, 80, 85, 90, 95].map(lng => {
                const { x } = mapCoords(8, lng);
                return (
                  <g key={`lng-${lng}`}>
                    <line x1={x} y1="22" x2={x} y2="678" className="map-gridline" />
                    <text x={x + 4} y="668" className="map-grid-label">{lng}° E</text>
                  </g>
                );
              })}
              <text x="110" y="520" className="vintage-sea-label" style={{ fontSize: '18px' }}>SINUS GANGETICUS</text>
              <text x="470" y="520" className="vintage-sea-label" style={{ fontSize: '18px' }}>SINUS ERYTHRAEUS</text>
            </>
          )}

          {/* India landmass outlines */}
          <path d={indiaOutlinePath} fill="none" stroke="var(--ink-light)" strokeWidth="6" strokeLinejoin="round" opacity="0.25" />
          <path d={indiaOutlinePath} className="india-border" fill="#fdfaf2" />
          <path d={indiaOutlinePath} className="india-border-inner" />

          {/* Transit Layer (Route Curve) */}
          {layers.transit && routeCurvePath && (
            <g>
              <path d={routeCurvePath} className="travel-path-back" />
              <path d={routeCurvePath} className="travel-path" />
            </g>
          )}

          {/* User Geolocation Pulse marker */}
          {userPlottedPos && (
            <g transform={`translate(${userPlottedPos.x}, ${userPlottedPos.y})`}>
              <circle cx="0" cy="0" r="16" fill="rgba(66, 153, 225, 0.25)" style={{ animation: 'pulse-blue-pos 2s infinite' }} />
              <circle cx="0" cy="0" r="6" fill="#3182ce" stroke="#fff" strokeWidth="1.5" />
              <text x="0" y="16" textAnchor="middle" fontFamily="var(--font-header)" fontSize="8" fontWeight="bold" fill="#2b6cb0">You</text>
            </g>
          )}

          {/* City Pins */}
          {plottedCities.map(city => {
            const isSelectedDest = city.id === selectedCityId;
            const isSelectedOrigin = city.id === originCityId;
            
            let markerClass = "pin-marker";
            if (isSelectedDest) markerClass += " selected";
            else if (isSelectedOrigin) markerClass += " origin";

            return (
              <g
                key={city.id}
                className="city-pin"
                transform={`translate(${city.x}, ${city.y})`}
                onClick={() => onSelectCity(city.id)}
              >
                <circle cx="0" cy="0" r="14" fill="none" stroke="rgba(214, 175, 90, 0.4)" strokeWidth="1" strokeDasharray="3, 3" />
                
                {/* Custom Sightseeing Layer (Show fort details next to active markers) */}
                {layers.sightseeing && (isSelectedDest || isSelectedOrigin) && (
                  <path
                    d="M -15,10 L -10,5 L -10,0 L -5,0 L -5,5 L 5,5 L 5,0 L 10,0 L 10,5 L 15,10 Z"
                    fill="var(--gold-primary)"
                    opacity="0.6"
                    transform="translate(0, -25)"
                  />
                )}

                <circle cx="0" cy="0" r="6" className={markerClass} />
                <text x="0" y="-14" className="pin-label">{city.name}</text>
              </g>
            );
          })}

          {/* Scale label */}
          <g transform="translate(45, 45)">
            <rect x="0" y="0" width="180" height="70" fill="#ebdcb9" stroke="var(--ink-dark)" strokeWidth="1.5" rx="3" />
            <text x="90" y="28" className="vintage-map-title" style={{ fontSize: '13px' }}>HINDOSTAN</text>
            <text x="90" y="44" className="vintage-map-subtitle" style={{ fontSize: '12px' }}>Travel Network</text>
            <text x="90" y="58" textAnchor="middle" fontFamily="var(--font-ui)" fontSize="8" fill="var(--ink-light)">SCALE: 1:15,000,000</text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default IndiaMap;
