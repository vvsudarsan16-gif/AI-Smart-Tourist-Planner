import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';

const SmartSuggestions = ({ onSelectCity }) => {
  const [activeCategory, setActiveCategory] = useState('weekend');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const categories = [
    { id: 'weekend', label: '⚡ Weekend Trips' },
    { id: 'budget', label: '💰 Budget Friendly' },
    { id: 'solo', label: '🚶 Solo Exploration' },
    { id: 'family', label: '👨‍👩‍👧 Family Outings' },
    { id: 'adventure', label: '🧗 Adventure Trails' }
  ];

  useEffect(() => {
    setLoading(true);
    setError(null);
    apiService.getSuggestions(activeCategory)
      .then(data => {
        setSuggestions(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Unable to load suggestions.");
        setLoading(false);
      });
  }, [activeCategory]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} className="smart-suggestions">
      {/* Category Pills Header */}
      <div style={{
        display: 'flex',
        overflowX: 'auto',
        gap: '8px',
        paddingBottom: '4px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }} className="hide-scrollbar">
        {categories.map(cat => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                flexShrink: 0,
                background: isActive ? 'var(--gold-primary)' : 'rgba(255,255,255,0.03)',
                color: isActive ? '#fff' : 'var(--ink-dark)',
                border: '1.5px solid',
                borderColor: isActive ? 'var(--gold-primary)' : 'var(--glass-border)',
                padding: '6px 14px',
                borderRadius: '16px',
                fontFamily: 'var(--font-ui)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              className="suggestion-pill"
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Loading & Error States */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '15px', fontSize: '0.85rem', color: 'var(--gold-light)' }}>
          🔄 Discovering destinations...
        </div>
      )}

      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-red)', fontSize: '0.85rem', padding: '10px' }}>
          <AlertCircle size={15} />
          {error}
        </div>
      )}

      {/* Suggested Destination Grid */}
      {!loading && !error && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px'
        }}>
          {suggestions.map(city => (
            <div
              key={city.id}
              onClick={() => onSelectCity(city.id)}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '15px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              className="suggestion-card"
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '1rem', color: 'var(--gold-light)' }}>
                    {city.name}
                  </h4>
                  <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>{city.state}</span>
                </div>
                <p style={{ fontSize: '0.8rem', opacity: 0.75, marginTop: '6px', lineBreak: 'anywhere', lineHeight: 1.4 }}>
                  {city.description}
                </p>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                marginTop: '12px',
                paddingTop: '8px',
                color: 'var(--bg-parchment-dark)'
              }}>
                <span>⏳ {city.recommendedDays}</span>
                <span style={{ color: 'var(--gold-light)' }}>{city.bestTimeToVisit}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SmartSuggestions;
