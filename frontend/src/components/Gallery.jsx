import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Play, Pause } from 'lucide-react';

const Gallery = ({ attractions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  // Set slideshow interval
  useEffect(() => {
    if (isPlaying && attractions && attractions.length > 0) {
      timerRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % attractions.length);
      }, 4000);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, attractions]);

  if (!attractions || attractions.length === 0) return null;

  const activeAttraction = attractions[currentIndex];

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev - 1 + attractions.length) % attractions.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev + 1) % attractions.length);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} className="destination-gallery">
      {/* Slider Container */}
      <div 
        style={{
          width: '100%',
          height: '220px',
          borderRadius: '8px',
          overflow: 'hidden',
          position: 'relative',
          background: 'var(--ink-dark)',
          border: '1px solid var(--glass-border)',
          cursor: 'pointer'
        }}
        onClick={() => setIsFullscreen(true)}
      >
        {/* Attraction Image or Custom Backdrop */}
        <img
          src={`/assets/${activeAttraction.image}`}
          alt={activeAttraction.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        {/* Image Fallback container */}
        <div style={{
          display: 'none',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, var(--ink-medium) 0%, var(--ink-dark) 100%)',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          color: 'var(--gold-light)'
        }}>
          <span style={{ fontSize: '3rem' }}>🕌</span>
          <span style={{ fontFamily: 'var(--font-header)', marginTop: '8px', fontSize: '1rem' }}>{activeAttraction.name}</span>
        </div>

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          padding: '20px 15px 15px 15px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
          color: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end'
        }}>
          <div>
            <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '1.05rem', color: 'var(--gold-light)' }}>
              {activeAttraction.name}
            </h4>
            <p style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '3px', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {activeAttraction.description}
            </p>
          </div>
          <button
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}
            title="View Fullscreen"
          >
            <Maximize2 size={13} />
          </button>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          style={{
            position: 'absolute',
            top: '50%',
            left: '10px',
            transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.5)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          className="slider-nav-btn"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={handleNext}
          style={{
            position: 'absolute',
            top: '50%',
            right: '10px',
            transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.5)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          className="slider-nav-btn"
        >
          <ChevronRight size={18} />
        </button>

        {/* Play / Pause Toggle button */}
        <button
          onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(0,0,0,0.5)',
            border: 'none',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
        >
          {isPlaying ? <Pause size={12} /> : <Play size={12} />}
        </button>
      </div>

      {/* Dots Indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', margin: '4px 0' }}>
        {attractions.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              border: 'none',
              background: idx === currentIndex ? 'var(--gold-primary)' : 'rgba(255,255,255,0.2)',
              cursor: 'pointer',
              padding: 0
            }}
          />
        ))}
      </div>

      {/* Fullscreen Overlay Mode */}
      {isFullscreen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setIsFullscreen(false)}
        >
          <button
            onClick={() => setIsFullscreen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            <X size={28} />
          </button>

          <img
            src={`/assets/${activeAttraction.image}`}
            alt={activeAttraction.name}
            style={{ maxWidth: '90%', maxHeight: '80%', objectFit: 'contain', borderRadius: '4px' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          {/* Fullscreen Fallback */}
          <div style={{
            display: 'none',
            width: '80%',
            height: '60%',
            background: 'var(--ink-medium)',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--gold-light)',
            flexDirection: 'column',
            borderRadius: '8px',
            border: '2px solid var(--gold-primary)'
          }}>
            <span style={{ fontSize: '5rem' }}>🕌</span>
            <h2 style={{ fontFamily: 'var(--font-header)', marginTop: '20px' }}>{activeAttraction.name}</h2>
            <p style={{ width: '80%', textAlign: 'center', fontSize: '1rem', marginTop: '10px', color: 'rgba(246, 239, 224, 0.8)' }}>
              {activeAttraction.description}
            </p>
          </div>

          <div style={{
            position: 'absolute',
            bottom: '40px',
            color: '#fff',
            textAlign: 'center',
            maxWidth: '600px'
          }}>
            <h3 style={{ fontFamily: 'var(--font-header)', color: 'var(--gold-light)' }}>{activeAttraction.name}</h3>
            <p style={{ fontSize: '0.9rem', marginTop: '8px', opacity: 0.8 }}>{activeAttraction.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
