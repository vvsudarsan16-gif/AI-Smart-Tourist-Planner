import React, { useState, useEffect, useRef } from 'react';
import { Search, Mic, MicOff, Clock, Star, MapPin } from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import { storage } from '../utils/storage';

const SearchBox = ({ cities, onSelectCity }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef(null);

  // Load recent searches on mount
  useEffect(() => {
    setRecentSearches(storage.getRecentSearches());
  }, []);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Sync voice transcript results to input and fire dropdown filter
  const handleVoiceResult = (text) => {
    setQuery(text);
    filterSuggestions(text);
    setShowDropdown(true);
  };

  const { isListening, startListening, stopListening, isSupported } = useSpeech(handleVoiceResult);

  const filterSuggestions = (val) => {
    if (!val.trim()) {
      setSuggestions([]);
      return;
    }
    const cleanVal = val.toLowerCase();
    const filtered = cities.filter(city => 
      city.name.toLowerCase().includes(cleanVal) || 
      city.state.toLowerCase().includes(cleanVal)
    );
    setSuggestions(filtered);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    filterSuggestions(val);
    setShowDropdown(true);
  };

  const handleSelectSuggestion = (city) => {
    onSelectCity(city.id);
    storage.addRecentSearch(city.name);
    storage.addSearchHistory({ cityId: city.id, cityName: city.name });
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
    // Reload recent searches
    setRecentSearches(storage.getRecentSearches());
  };

  const handleRecentClick = (cityName) => {
    const matched = cities.find(c => c.name.toLowerCase() === cityName.toLowerCase());
    if (matched) {
      onSelectCity(matched.id);
      storage.addRecentSearch(matched.name);
      storage.addSearchHistory({ cityId: matched.id, cityName: matched.name });
      setRecentSearches(storage.getRecentSearches());
    }
  };

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }} className="search-container">
      {/* Search Input Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg-parchment-dark)',
        border: '2px solid var(--gold-primary)',
        borderRadius: '24px',
        padding: '2px 16px',
        boxShadow: 'var(--shadow-vintage)',
        position: 'relative',
        zIndex: 25
      }} className="search-bar">
        <Search size={18} style={{ color: 'var(--ink-medium)', marginRight: '10px' }} />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setShowDropdown(true)}
          placeholder="Search tourist destinations (e.g. Hyderabad, Vizag)..."
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            outline: 'none',
            fontFamily: 'var(--font-ui)',
            fontSize: '0.95rem',
            color: 'var(--ink-dark)',
            padding: '10px 0'
          }}
        />

        {/* Voice Search Button */}
        {isSupported && (
          <button
            onClick={isListening ? stopListening : startListening}
            style={{
              background: isListening ? 'var(--accent-red)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px',
              borderRadius: '50%',
              color: isListening ? '#fff' : 'var(--ink-dark)',
              marginLeft: '8px',
              transition: 'all 0.3s'
            }}
            className={isListening ? 'voice-listening-pulse' : ''}
            title={isListening ? "Listening... Click to stop" : "Voice Search"}
          >
            {isListening ? <MicOff size={16} /> : <Mic size={16} />}
          </button>
        )}
      </div>

      {/* Autocomplete / Recent Suggestions Dropdown */}
      {showDropdown && (
        <div style={{
          position: 'absolute',
          top: '52px',
          left: 0,
          width: '100%',
          background: 'var(--bg-parchment)',
          border: '1.5px solid var(--gold-primary)',
          borderRadius: '8px',
          boxShadow: 'var(--shadow-vintage)',
          overflow: 'hidden',
          zIndex: 999
        }} className="search-dropdown-menu">
          
          {/* Autocomplete Suggestions */}
          {suggestions.length > 0 && (
            <div style={{ padding: '8px 0' }}>
              <div style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--ink-light)',
                padding: '6px 16px',
                fontWeight: 600
              }}>
                Matching Destinations
              </div>
              {suggestions.map(city => (
                <div
                  key={city.id}
                  onClick={() => handleSelectSuggestion(city)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                    color: 'var(--ink-dark)'
                  }}
                  className="search-item-hover"
                >
                  <MapPin size={16} style={{ color: 'var(--gold-primary)' }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{city.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-light)' }}>{city.state}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Fallback No Match */}
          {query.trim() !== '' && suggestions.length === 0 && (
            <div style={{ padding: '15px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--ink-light)' }}>
              No matches found for "{query}"
            </div>
          )}

          {/* Recent Searches */}
          {query.trim() === '' && (
            <div style={{ padding: '8px 0' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '6px 16px'
              }}>
                <span style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: 'var(--ink-light)',
                  fontWeight: 600
                }}>
                  Recent Explorations
                </span>
                {recentSearches.length > 0 && (
                  <button
                    onClick={() => {
                      storage.clearRecentSearches();
                      setRecentSearches([]);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '0.7rem',
                      color: 'var(--accent-red)',
                      cursor: 'pointer'
                    }}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {recentSearches.length > 0 ? (
                recentSearches.map((search, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleRecentClick(search)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 16px',
                      cursor: 'pointer',
                      color: 'var(--ink-dark)'
                    }}
                    className="search-item-hover"
                  >
                    <Clock size={15} style={{ color: 'var(--ink-light)' }} />
                    <span style={{ fontSize: '0.85rem' }}>{search}</span>
                  </div>
                ))
              ) : (
                <div style={{
                  padding: '12px 16px',
                  fontSize: '0.8rem',
                  color: 'var(--ink-light)',
                  fontStyle: 'italic'
                }}>
                  Your recent searches will appear here.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBox;
