import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldAlert } from 'lucide-react';

const WorldMap = ({ onSelectIndia }) => {
  return (
    <div className="map-viewport" style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Floating Glassmorphic Instruction card */}
      <motion.div 
        className="map-instructions"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'var(--glass-bg)',
          color: 'var(--glass-text)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          padding: '12px 24px',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}
      >
        <Globe size={16} className="theme-toggle-icon" />
        <span>Click on the continent of <strong>INDIA (HINDOSTAN)</strong> on the parchment map to zoom in.</span>
      </motion.div>

      <motion.svg
        viewBox="0 0 1000 600"
        className="svg-map"
        style={{ width: '100%', height: '100%' }}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Outer Frame */}
        <rect x="5" y="5" width="990" height="590" fill="none" stroke="var(--ink-dark)" strokeWidth="4" />
        <rect x="12" y="12" width="976" height="576" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5" />
        <rect x="18" y="18" width="964" height="564" fill="none" stroke="var(--ink-medium)" strokeWidth="1.2" strokeDasharray="6, 3" />

        {/* Map Paper Texture overlay background */}
        <rect x="22" y="22" width="956" height="556" fill="#ebdcb9" className="map-background" />

        {/* Latitude & Longitude Gridlines */}
        {[100, 200, 300, 400, 500].map((yVal, idx) => (
          <line key={`lat-${idx}`} x1="22" y1={yVal} x2="978" y2={yVal} className="map-gridline" />
        ))}
        {[150, 300, 450, 600, 750, 900].map((xVal, idx) => (
          <line key={`lng-${idx}`} x1={xVal} y1="22" x2={xVal} y2="578" className="map-gridline" />
        ))}

        {/* Grid Labels */}
        <text x="35" y="112" className="map-grid-label">40° N</text>
        <text x="35" y="212" className="map-grid-label">20° N</text>
        <text x="35" y="312" className="map-grid-label">0° EQ</text>
        <text x="35" y="412" className="map-grid-label">20° S</text>
        <text x="35" y="512" className="map-grid-label">40° S</text>

        <text x="155" y="565" className="map-grid-label">60° W</text>
        <text x="305" y="565" className="map-grid-label">30° W</text>
        <text x="455" y="565" className="map-grid-label">0° GR</text>
        <text x="605" y="565" className="map-grid-label">30° E</text>
        <text x="755" y="565" className="map-grid-label">60° E</text>
        <text x="905" y="565" className="map-grid-label">90° E</text>

        {/* Decorative Sea Names */}
        <text x="520" y="380" className="vintage-sea-label" style={{ fontSize: '18px' }}>OCEANUS ETHIOPICUS</text>
        <text x="740" y="360" className="vintage-sea-label" style={{ fontSize: '20px' }}>MARE INDICUM</text>
        <text x="250" y="260" className="vintage-sea-label" style={{ fontSize: '22px' }}>OCEANUS OCCIDENTALIS</text>

        {/* Hand-drawn Continents (Stylized Paths) */}
        <path d="M 50 100 Q 120 80 180 120 T 260 200 Q 220 280 150 320 T 180 420 Q 150 480 190 550 Q 160 550 140 480 T 90 350 Q 40 280 80 200 Z" className="landmass" />
        <path d="M 430 220 Q 480 200 520 250 T 560 320 Q 580 390 530 460 T 480 500 Q 450 400 400 350 T 410 270 Z" className="landmass" />
        <path d="M 400 180 Q 450 100 550 80 T 700 90 Q 780 120 850 80 T 920 120 Q 950 200 880 250 T 750 220 Q 680 240 600 210 T 430 220 Z" className="landmass" />
        <path d="M 800 400 Q 880 390 900 430 T 870 500 Q 800 480 780 450 Z" className="landmass" />

        {/* INTERACTIVE INDIA LANDMASS */}
        <g onClick={onSelectIndia} className="landmass interactive" style={{ cursor: 'pointer' }}>
          <motion.path
            d="M 648 185 Q 665 188 678 180 Q 685 190 690 205 Q 700 205 710 215 Q 695 235 680 265 Q 672 280 668 290 Q 662 278 655 260 Q 645 240 635 230 Q 638 210 648 185 Z"
            fill="#f5e4bd"
            stroke="var(--gold-primary)"
            strokeWidth="2.5"
            whileHover={{ 
              fill: 'var(--gold-light)', 
              stroke: 'var(--gold-primary)',
              filter: 'drop-shadow(0 0 16px rgba(214, 175, 90, 0.95))'
            }}
            style={{
              filter: 'drop-shadow(0 0 8px var(--gold-glow))',
              transition: 'fill 0.3s ease'
            }}
          />

          <circle cx="672" cy="245" r="30" fill="none" stroke="var(--gold-primary)" strokeWidth="1" strokeDasharray="4, 4" />
          <circle cx="672" cy="245" r="5" fill="var(--accent-red)" stroke="var(--ink-dark)" strokeWidth="1.5" />

          {/* Cursive handwritten Label */}
          <text
            x="672"
            y="318"
            textAnchor="middle"
            fontFamily="var(--font-header)"
            fontSize="14"
            fontWeight="bold"
            fill="var(--accent-red)"
            style={{ letterSpacing: '2px', textShadow: '1px 1px 0px var(--bg-parchment-dark)' }}
          >
            INDIA
          </text>
          
          <text
            x="672"
            y="335"
            textAnchor="middle"
            fontFamily="var(--font-handwritten)"
            fontSize="13"
            fontWeight="bold"
            fill="var(--gold-primary)"
          >
            (Hindostan)
          </text>
        </g>

        {/* Decorative Compass Rose */}
        <g transform="translate(850, 220)" className="compass-rose">
          <circle cx="0" cy="0" r="45" fill="none" stroke="var(--ink-light)" strokeWidth="1" />
          <circle cx="0" cy="0" r="41" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeDasharray="3, 3" />
          
          <polygon points="0,-50 6,-8 0,0" fill="var(--gold-primary)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="0,-50 -6,-8 0,0" fill="var(--gold-light)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="0,50 6,8 0,0" fill="var(--gold-light)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="0,50 -6,8 0,0" fill="var(--gold-primary)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="50,0 8,6 0,0" fill="var(--gold-primary)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="50,0 8,-6 0,0" fill="var(--gold-light)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="-50,0 -8,6 0,0" fill="var(--gold-light)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          <polygon points="-50,0 -8,-6 0,0" fill="var(--gold-primary)" stroke="var(--ink-dark)" strokeWidth="0.5" />
          
          <text x="0" y="-55" textAnchor="middle" fontFamily="var(--font-header)" fontSize="12" fontWeight="bold" fill="var(--ink-dark)">N</text>
          <text x="0" y="63" textAnchor="middle" fontFamily="var(--font-header)" fontSize="12" fontWeight="bold" fill="var(--ink-dark)">S</text>
          <text x="58" y="4" textAnchor="middle" fontFamily="var(--font-header)" fontSize="12" fontWeight="bold" fill="var(--ink-dark)">E</text>
          <text x="-60" y="4" textAnchor="middle" fontFamily="var(--font-header)" fontSize="12" fontWeight="bold" fill="var(--ink-dark)">W</text>
        </g>

        {/* Sea Monster */}
        <g transform="translate(180, 470) scale(0.65)" className="sea-monster">
          <path d="M 0 0 C 10 -15 30 -10 40 5 C 45 15 35 30 15 35 C -5 32 -10 20 -20 20 C -30 20 -35 35 -30 50 C -25 60 -10 65 0 60 C 15 55 25 65 30 75 C 35 85 20 95 10 90" fill="none" stroke="var(--ink-light)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M -10 5 C -20 -15 -45 -10 -40 15 C -35 25 -25 35 -15 25 C -5 15 0 25 10 20" fill="none" stroke="var(--ink-light)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="5" cy="5" r="2" fill="var(--ink-medium)" />
          <circle cx="15" cy="8" r="2" fill="var(--ink-medium)" />
          <path d="M -50 35 Q -30 30 -10 35 T 10 32 T 30 35 T 50 32" fill="none" stroke="var(--ink-light)" strokeWidth="1.5" strokeDasharray="3, 3" />
        </g>

        {/* Sailing Vessel */}
        <g transform="translate(320, 60) scale(0.7)" className="sea-monster">
          <path d="M 0 35 C 10 32 30 32 40 35 L 45 25 C 40 22 10 22 -5 25 Z" fill="var(--ink-medium)" stroke="var(--ink-dark)" strokeWidth="1.5" />
          <line x1="12" y1="25" x2="12" y2="0" stroke="var(--ink-dark)" strokeWidth="2" />
          <line x1="28" y1="25" x2="28" y2="-5" stroke="var(--ink-dark)" strokeWidth="2" />
          <path d="M 12 20 Q 3 15 12 5 Q 21 15 12 20 Z" fill="#fff" stroke="var(--ink-dark)" strokeWidth="1" />
          <path d="M 28 20 Q 18 12 28 2 Q 38 12 28 20 Z" fill="#fff" stroke="var(--ink-dark)" strokeWidth="1" />
          <polygon points="28,-5 38,-2 28,0" fill="var(--accent-red)" />
        </g>

        {/* Title Cartouche */}
        <g transform="translate(70, 70)">
          <rect x="0" y="0" width="220" height="90" fill="#ebdcb9" stroke="var(--ink-dark)" strokeWidth="2" rx="5" />
          <rect x="5" y="5" width="210" height="80" fill="none" stroke="var(--gold-primary)" strokeWidth="1" />
          <text x="110" y="32" className="vintage-map-title" style={{ fontSize: '15px' }}>CHRONOS VOYAGER</text>
          <text x="110" y="52" className="vintage-map-subtitle" style={{ fontSize: '13px' }}>The Interactive Tourist Map</text>
          <text x="110" y="72" textAnchor="middle" fontFamily="var(--font-ui)" fontSize="10" fill="var(--ink-light)" style={{ letterSpacing: '1px' }}>ANNO DOMINI 2026</text>
        </g>
      </motion.svg>
    </div>
  );
};

export default WorldMap;
