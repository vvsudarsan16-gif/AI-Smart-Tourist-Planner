import React from 'react';
import { X, Share2, Clipboard } from 'lucide-react';

const QRCodeShare = ({ isOpen, onClose, destinationName, originName, distance }) => {
  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}/share/trip?dest=${destinationName}&org=${originName}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    alert("Shareable itinerary URL copied to clipboard!");
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(44, 34, 20, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }} onClick={onClose}>
      
      <div 
        style={{
          width: '380px',
          background: 'var(--glass-bg)',
          border: '2px solid var(--gold-primary)',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-glass)',
          padding: '25px',
          color: 'var(--glass-text)',
          textAlign: 'center',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            color: 'var(--bg-parchment)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <Share2 size={32} style={{ color: 'var(--gold-light)', marginBottom: '10px' }} />
        <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.25rem', color: 'var(--gold-light)' }}>
          Share Voyage Plan
        </h3>
        <p style={{ fontSize: '0.8rem', opacity: 0.8, marginTop: '5px' }}>
          Sync {originName} to {destinationName} itinerary with friends.
        </p>

        {/* Dynamic SVG QR Code mockup */}
        <div style={{
          background: '#fff',
          padding: '15px',
          borderRadius: '8px',
          width: '180px',
          height: '180px',
          margin: '20px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid var(--gold-primary)'
        }}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
            {/* Top-Left Finder Pattern */}
            <rect x="5" y="5" width="25" height="25" fill="#000" />
            <rect x="9" y="9" width="17" height="17" fill="#fff" />
            <rect x="13" y="13" width="9" height="9" fill="#000" />
            
            {/* Top-Right Finder Pattern */}
            <rect x="70" y="5" width="25" height="25" fill="#000" />
            <rect x="74" y="9" width="17" height="17" fill="#fff" />
            <rect x="78" y="13" width="9" height="9" fill="#000" />
            
            {/* Bottom-Left Finder Pattern */}
            <rect x="5" y="70" width="25" height="25" fill="#000" />
            <rect x="9" y="74" width="17" height="17" fill="#fff" />
            <rect x="13" y="78" width="9" height="9" fill="#000" />

            {/* Simulated Data Matrix Points (Static representation of QR points) */}
            <rect x="40" y="5" width="5" height="5" fill="#000" />
            <rect x="45" y="15" width="5" height="5" fill="#000" />
            <rect x="55" y="10" width="5" height="5" fill="#000" />
            <rect x="35" y="25" width="5" height="5" fill="#000" />
            <rect x="50" y="20" width="5" height="5" fill="#000" />
            
            <rect x="5" y="40" width="5" height="5" fill="#000" />
            <rect x="15" y="50" width="5" height="5" fill="#000" />
            <rect x="25" y="45" width="5" height="5" fill="#000" />
            
            <rect x="40" y="40" width="10" height="10" fill="#000" />
            <rect x="55" y="45" width="5" height="5" fill="#000" />
            <rect x="60" y="35" width="5" height="5" fill="#000" />
            
            <rect x="75" y="40" width="5" height="5" fill="#000" />
            <rect x="85" y="50" width="5" height="5" fill="#000" />
            <rect x="90" y="45" width="5" height="5" fill="#000" />
            
            <rect x="45" y="65" width="5" height="5" fill="#000" />
            <rect x="50" y="75" width="5" height="5" fill="#000" />
            <rect x="60" y="70" width="5" height="5" fill="#000" />
            
            <rect x="40" y="85" width="5" height="5" fill="#000" />
            <rect x="55" y="90" width="5" height="5" fill="#000" />
            
            <rect x="75" y="75" width="5" height="5" fill="#000" />
            <rect x="80" y="85" width="10" height="5" fill="#000" />
            <rect x="90" y="70" width="5" height="5" fill="#000" />
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            className="btn-vintage"
            onClick={copyToClipboard}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              backgroundColor: 'var(--gold-primary)',
              color: '#fff',
              borderColor: 'var(--gold-primary)',
              width: '100%'
            }}
          >
            <Clipboard size={14} /> Copy Share Link
          </button>
          
          <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>
            Link: {shareUrl.substring(0, 45)}...
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeShare;
