import React from 'react';
import { Globe, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--ink-dark)',
      color: 'var(--bg-parchment-dark)',
      padding: '30px 40px',
      borderTop: '2px solid var(--gold-primary)',
      fontFamily: 'var(--font-ui)',
      zIndex: 5,
      position: 'relative'
    }} className="app-footer">
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-header)',
            color: 'var(--gold-light)',
            fontWeight: 900,
            fontSize: '1.1rem',
            letterSpacing: '1px',
            marginBottom: '6px'
          }}>
            CHRONOS VOYAGER
          </div>
          <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
            An Interactive Neo-Vintage Travel Planner for Modern Explorers.
          </div>
        </div>

        {/* Built with badges */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['React 19', 'Vite', 'Express API', 'OpenWeatherMap', 'Framer Motion', 'Vanilla CSS'].map(tech => (
            <span key={tech} style={{
              fontSize: '0.7rem',
              backgroundColor: 'rgba(214, 175, 90, 0.1)',
              border: '1px solid rgba(214, 175, 90, 0.25)',
              color: 'var(--gold-light)',
              padding: '2px 8px',
              borderRadius: '12px'
            }}>
              {tech}
            </span>
          ))}
        </div>

        {/* Links / Social */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {/* Inline SVG GitHub */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'inherit', transition: 'color 0.3s', display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-light)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            title="GitHub Repository"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          
          {/* Inline SVG LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'inherit', transition: 'color 0.3s', display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-light)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            title="LinkedIn Profile"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          <a
            href="mailto:explorer@chronos.com"
            style={{ color: 'inherit', transition: 'color 0.3s', display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-light)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}
            title="Contact Support"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
      <div style={{
        textAlign: 'center',
        fontSize: '0.7rem',
        opacity: 0.5,
        marginTop: '20px',
        borderTop: '1px solid rgba(246, 239, 224, 0.08)',
        paddingTop: '15px'
      }}>
        © {new Date().getFullYear()} Chronos Maps. Designed as a production-grade portfolio showcase.
      </div>
    </footer>
  );
};

export default Footer;
