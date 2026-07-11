import React, { useState } from 'react';
import { Sun, Moon, Compass, Grid, Award, User, LogOut, Menu, X, Shield } from 'lucide-react';

const Navbar = ({
  currentTab,
  onTabChange,
  isDark,
  toggleTheme,
  user,
  onLoginClick,
  onLogout,
  onAdminClick
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'map', label: 'Explore Map', icon: Compass },
    { id: 'dashboard', label: 'Dashboard', icon: Grid },
    { id: 'portfolio', label: 'About Project', icon: Award }
  ];

  const handleTabSelect = (tabId) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="main-header">
      <div className="logo-section">
        <h1>
          AI VOYAGER <span>Assistant</span>
        </h1>
      </div>
      {/* Desktop Navigation Links */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }} className="desktop-nav">
        <ul style={{ display: 'flex', listStyle: 'none', gap: '10px' }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <li key={tab.id}>
                <button
                  className="btn-vintage"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: isActive ? 'var(--gold-primary)' : 'transparent',
                    color: isActive ? '#fff' : 'var(--ink-dark)',
                    borderColor: isActive ? 'var(--gold-primary)' : 'rgba(44, 34, 20, 0.25)',
                    boxShadow: isActive ? '0 4px 10px var(--gold-glow)' : 'none'
                  }}
                  onClick={() => handleTabSelect(tab.id)}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Vertical Divider */}
        <span style={{ width: '1px', height: '24px', background: 'rgba(44, 34, 20, 0.15)' }} />

        {/* Theme Toggler Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ink-dark)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: '5px'
          }}
          title={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* User profile controls */}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            
            {/* Show Admin Button if logged in as administrator */}
            {user.email === 'admin@voyager.com' && (
              <button
                onClick={onAdminClick}
                className="btn-vintage"
                style={{
                  padding: '5px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  borderColor: 'var(--gold-primary)',
                  color: 'var(--gold-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  boxShadow: '0 0 6px rgba(214,175,90,0.2)'
                }}
                title="System Admin Panel"
              >
                <Shield size={14} /> Admin
              </button>
            )}

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(44, 34, 20, 0.05)',
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid rgba(44, 34, 20, 0.15)'
            }}>
              <User size={15} />
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
            </div>
            <button
              onClick={onLogout}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-red)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '5px'
              }}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button className="btn-vintage" onClick={onLoginClick} style={{ borderColor: 'var(--gold-primary)', color: 'var(--gold-primary)' }}>
            Sign In
          </button>
        )}
      </nav>

      {/* Mobile Hamburger Controls */}
      <div className="mobile-nav-toggle" style={{ display: 'none', alignItems: 'center', gap: '15px' }}>
        <button
          onClick={toggleTheme}
          style={{ background: 'none', border: 'none', color: 'var(--ink-dark)' }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ background: 'none', border: 'none', color: 'var(--ink-dark)', cursor: 'pointer' }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Expandable Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          width: '100%',
          background: 'var(--bg-parchment)',
          borderBottom: '2px solid var(--gold-primary)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
          zIndex: 1000,
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }} className="mobile-menu-dropdown">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    className="btn-vintage"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      backgroundColor: isActive ? 'var(--gold-primary)' : 'transparent',
                      color: isActive ? '#fff' : 'var(--ink-dark)'
                    }}
                    onClick={() => handleTabSelect(tab.id)}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* User profile controls on mobile */}
          {user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid rgba(44, 34, 20, 0.1)', paddingTop: '15px' }}>
              
              {user.email === 'admin@voyager.com' && (
                <button
                  onClick={() => { setMobileMenuOpen(false); onAdminClick(); }}
                  className="btn-vintage"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    borderColor: 'var(--gold-primary)',
                    color: 'var(--gold-primary)'
                  }}
                >
                  <Shield size={16} /> Admin Console
                </button>
              )}

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: 'rgba(44, 34, 20, 0.05)',
                padding: '8px',
                borderRadius: '6px'
              }}>
                <User size={16} />
                <span>{user.name}</span>
              </div>
              
              <button
                onClick={onLogout}
                className="btn-vintage"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  borderColor: 'var(--accent-red)',
                  color: 'var(--accent-red)'
                }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          ) : (
            <button className="btn-vintage" onClick={() => { setMobileMenuOpen(false); onLoginClick(); }} style={{ width: '100%', borderColor: 'var(--gold-primary)', color: 'var(--gold-primary)', justifyContent: 'center' }}>
              Sign In
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
