import React, { useState, useEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchBox from './components/SearchBox';
import SmartSuggestions from './components/SmartSuggestions';
import WorldMap from './components/WorldMap';
import IndiaMap from './components/IndiaMap';
import RoutePlanner from './components/RoutePlanner';
import Dashboard from './components/Dashboard';
import Portfolio from './components/Portfolio';
import Auth from './components/Auth';
import AIChatbot from './components/AIChatbot';
import AdminDashboard from './components/AdminDashboard';
import { apiService } from './services/api';
import { useTheme } from './hooks/useTheme';
import { storage } from './utils/storage';
import { firebaseAuthService } from './services/firebaseService';
import { AlertCircle, Wifi, WifiOff } from 'lucide-react';

function AppContent() {
  const { theme, toggleTheme, isDark } = useTheme();
  
  // Navigation states: 'map' | 'dashboard' | 'portfolio'
  const [currentTab, setCurrentTab] = useState('map');
  const [currentView, setCurrentView] = useState('world'); // 'world' | 'india'

  // Admin Dashboard View trigger
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Network Online/Offline state monitor
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showNetworkToast, setShowNetworkToast] = useState(false);

  // Travel planning states
  const [cities, setCities] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState(null);
  const [originCityId, setOriginCityId] = useState(null);
  const [selectedCityData, setSelectedCityData] = useState(null);
  const [routeData, setRouteData] = useState(null);

  // Loading/API states
  const [isLoadingCities, setIsLoadingCities] = useState(true);
  const [isLoadingCityData, setIsLoadingCityData] = useState(false);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [connectionError, setConnectionError] = useState(null);

  // Authentication states
  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Network Event Listeners
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowNetworkToast(true);
      setTimeout(() => setShowNetworkToast(false), 3500);
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      setShowNetworkToast(true);
      setTimeout(() => setShowNetworkToast(false), 3500);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Check user session on load and load cities
  useEffect(() => {
    setUser(storage.getUser());

    apiService.getCities()
      .then(data => {
        setCities(data);
        setIsLoadingCities(false);
      })
      .catch(err => {
        console.error(err);
        setConnectionError("Offline database loaded.");
        setIsLoadingCities(false);
      });
  }, []);

  // Sync detailed city details
  useEffect(() => {
    if (!selectedCityId) {
      setSelectedCityData(null);
      return;
    }
    setIsLoadingCityData(true);
    apiService.getCity(selectedCityId)
      .then(data => {
        setSelectedCityData(data);
        setIsLoadingCityData(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoadingCityData(false);
      });
  }, [selectedCityId]);

  // Sync route calculations
  useEffect(() => {
    if (!selectedCityId || !originCityId) {
      setRouteData(null);
      return;
    }
    setIsLoadingRoute(true);
    apiService.getRoute(originCityId, selectedCityId)
      .then(data => {
        setRouteData(data);
        setIsLoadingRoute(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoadingRoute(false);
      });
  }, [selectedCityId, originCityId]);

  // City selection from search or map click
  const handleSelectCity = (cityId) => {
    if (cityId === originCityId) {
      setOriginCityId(null);
    }
    setSelectedCityId(cityId);
    if (currentView === 'world') {
      setCurrentView('india');
    }
    if (currentTab !== 'map') {
      setCurrentTab('map');
    }
  };

  // Select origin and destination from dashboard saved trip list
  const handleSelectCityAndOrigin = (cityId, originId) => {
    setSelectedCityId(cityId);
    setOriginCityId(originId);
    setCurrentView('india');
    setCurrentTab('map');
  };

  const handleResetRoute = () => {
    setSelectedCityId(null);
    setOriginCityId(null);
    setRouteData(null);
  };

  const handleBackToWorld = () => {
    handleResetRoute();
    setCurrentView('world');
  };

  const handleLogout = async () => {
    await firebaseAuthService.logout();
    setUser(null);
    setIsAdminOpen(false);
  };

  return (
    <div className="app-container">
      {/* Navbar Component */}
      <Navbar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        isDark={isDark}
        toggleTheme={toggleTheme}
        user={user}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onAdminClick={() => setIsAdminOpen(true)}
      />

      {/* Network Connectivity Toast Alert */}
      {showNetworkToast && (
        <div style={{
          position: 'fixed',
          top: '90px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: isOnline ? 'rgba(58, 95, 67, 0.9)' : 'rgba(139, 38, 38, 0.9)',
          border: isOnline ? '1.5px solid var(--accent-green)' : '1.5px solid var(--accent-red)',
          color: '#fff',
          padding: '8px 16px',
          borderRadius: '20px',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.8rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          backdropFilter: 'blur(5px)'
        }}>
          {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span>{isOnline ? "Network Connected: Online APIs sync enabled." : "Offline Mode: Cached database active."}</span>
        </div>
      )}

      {/* Global Persisted Offline Banner if offline */}
      {!isOnline && !showNetworkToast && (
        <div style={{
          background: 'rgba(139, 38, 38, 0.85)',
          color: '#fff',
          textAlign: 'center',
          fontSize: '0.75rem',
          padding: '4px',
          zIndex: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5px'
        }}>
          <WifiOff size={12} />
          Running in offline mode. Some charts and forecasts are simulated.
        </div>
      )}

      {/* Main Workspace Router */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        
        {/* VIEW 1: MAP VIEW */}
        {currentTab === 'map' && (
          <div className="map-workspace">
            {/* Split view: search and map */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80%',
              maxWidth: '600px',
              zIndex: 30,
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}>
              <SearchBox cities={cities} onSelectCity={handleSelectCity} />

              {/* suggestions row only visible on world view and search is inactive */}
              {currentView === 'world' && (
                <div style={{ background: 'var(--glass-bg)', padding: '15px', borderRadius: '12px', border: '1px solid var(--glass-border)', backdropFilter: 'blur(10px)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold-light)', marginBottom: '10px' }}>
                    💡 AI Voyage Recommendations & suggestions
                  </div>
                  <SmartSuggestions onSelectCity={handleSelectCity} />
                </div>
              )}
            </div>

            {/* Map canvas */}
            {currentView === 'world' ? (
              <WorldMap onSelectIndia={() => setCurrentView('india')} />
            ) : (
              <IndiaMap
                cities={cities}
                selectedCityId={selectedCityId}
                originCityId={originCityId}
                onSelectCity={handleSelectCity}
              />
            )}

            {/* Sidebar drawer overlay */}
            <RoutePlanner
              city={selectedCityData}
              cities={cities}
              originCityId={originCityId}
              onSelectOrigin={setOriginCityId}
              routeData={routeData}
              onClose={() => setSelectedCityId(null)}
              isLoadingRoute={isLoadingRoute}
              user={user}
            />

            {/* Back to world map control */}
            {currentView === 'india' && (
              <div style={{ position: 'absolute', top: '20px', right: '140px', zIndex: 10 }}>
                <button className="btn-vintage" onClick={handleBackToWorld}>
                  ← World Map
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: USER DASHBOARD */}
        {currentTab === 'dashboard' && (
          <Dashboard
            cities={cities}
            onSelectCityAndOrigin={handleSelectCityAndOrigin}
            user={user}
          />
        )}

        {/* VIEW 3: ABOUT PORTFOLIO */}
        {currentTab === 'portfolio' && (
          <Portfolio />
        )}

      </div>

      {/* Global conversational chatbot helper */}
      <AIChatbot selectedCityId={selectedCityId} cities={cities} />

      {/* Global System Admin Dashboard Console Modal */}
      <AdminDashboard isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />

      {/* Footer Component */}
      <Footer />

      {/* Simulated Signin signup Dialog */}
      <Auth
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={setUser}
      />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

export default App;
