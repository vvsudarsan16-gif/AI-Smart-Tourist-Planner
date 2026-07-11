import React, { useState, useEffect } from 'react';
import { Landmark, Trash2, MapPin, Navigation, Calendar, Award, BarChart2, Star, Clock, FileText, Check, Edit2 } from 'lucide-react';
import { storage } from '../utils/storage';
import { firebaseDbService } from '../services/firebaseService';

const Dashboard = ({ cities, onSelectCityAndOrigin, user }) => {
  const [trips, setTrips] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);

  // Notes editing states
  const [editingTripId, setEditingTripId] = useState(null);
  const [editingNotes, setEditingNotes] = useState('');

  // Load records and sync
  const reloadData = async () => {
    if (user) {
      try {
        await firebaseDbService.syncOfflineTrips(user.uid);
        const data = await firebaseDbService.getTrips(user.uid);
        setTrips(data);
      } catch (err) {
        console.warn("Firestore fetch failed. Falling back to local storage.", err);
        setTrips(storage.getTrips());
      }
    } else {
      setTrips(storage.getTrips());
    }
    setFavorites(storage.getFavorites());
    setSearchHistory(storage.getSearchHistory());
  };

  useEffect(() => {
    reloadData();
  }, [user]);

  const handleDeleteTrip = async (e, tripId) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this voyage itinerary?")) {
      await firebaseDbService.deleteTrip(user?.uid, tripId);
      reloadData();
    }
  };

  const handleUpdateNotes = async (tripId) => {
    await firebaseDbService.updateTrip(user?.uid, tripId, { notes: editingNotes.trim() });
    setEditingTripId(null);
    setEditingNotes('');
    reloadData();
  };

  const handleTripSelect = (trip) => {
    onSelectCityAndOrigin(trip.destinationId, trip.originId);
  };

  const handleFavoriteClick = (cityId) => {
    onSelectCityAndOrigin(cityId, null);
  };

  // Compute analytics
  const totalPlannedDistance = trips.reduce((acc, curr) => acc + (curr.distanceKm || 0), 0);
  const uniqueStatesVisited = new Set(
    trips.map(t => {
      const match = cities.find(c => c.id === t.destinationId);
      return match ? match.state : null;
    }).filter(Boolean)
  ).size;

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px',
      width: '100%',
      overflowY: 'auto',
      height: '100%',
      fontFamily: 'var(--font-ui)',
      color: 'var(--ink-dark)'
    }} className="dashboard-view">
      
      {/* Welcome Banner */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        borderBottom: '2px solid var(--gold-primary)',
        paddingBottom: '20px',
        marginBottom: '35px'
      }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-header)', fontSize: '2rem', color: 'var(--gold-primary)' }}>
            Voyager Dashboard
          </h2>
          <p style={{ opacity: 0.8, fontSize: '0.9rem', marginTop: '4px' }}>
            Welcome back, <strong>{user ? user.name : "Guest Explorer"}</strong>. Review your voyage logs.
          </p>
        </div>
        {user ? (
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', fontWeight: 'bold', border: '1px solid var(--accent-green)', padding: '4px 10px', borderRadius: '12px' }}>
            ☁️ Cloud Database Active
          </div>
        ) : (
          <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>
            Saved locally in browser
          </div>
        )}
      </div>

      {/* Stats Cards Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {/* Total Trips */}
        <div style={{
          background: 'var(--bg-parchment-dark)',
          border: '1px solid rgba(44, 34, 20, 0.15)',
          borderRadius: '8px',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }} className="stat-card">
          <Navigation size={28} style={{ color: 'var(--gold-primary)' }} />
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900 }}>{trips.length}</div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.7 }}>Saved Routes</div>
          </div>
        </div>

        {/* Total Distance */}
        <div style={{
          background: 'var(--bg-parchment-dark)',
          border: '1px solid rgba(44, 34, 20, 0.15)',
          borderRadius: '8px',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }} className="stat-card">
          <BarChart2 size={28} style={{ color: 'var(--gold-primary)' }} />
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900 }}>{totalPlannedDistance.toLocaleString('en-IN')} km</div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.7 }}>Planned Distance</div>
          </div>
        </div>

        {/* Unique Regions */}
        <div style={{
          background: 'var(--bg-parchment-dark)',
          border: '1px solid rgba(44, 34, 20, 0.15)',
          borderRadius: '8px',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }} className="stat-card">
          <Award size={28} style={{ color: 'var(--gold-primary)' }} />
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900 }}>{uniqueStatesVisited}</div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.7 }}>States Covered</div>
          </div>
        </div>
      </div>

      {/* Main Grid layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '30px',
        alignItems: 'start'
      }} className="dashboard-grid">
        
        {/* Saved Voyages list */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.3rem', color: 'var(--ink-dark)', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} /> Saved Voyage Itineraries
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {trips.length > 0 ? (
              trips.map(trip => {
                const originName = cities.find(c => c.id === trip.originId)?.name || trip.originId;
                const destName = cities.find(c => c.id === trip.destinationId)?.name || trip.destinationId;
                
                return (
                  <div
                    key={trip.id}
                    onClick={() => handleTripSelect(trip)}
                    style={{
                      background: 'var(--bg-parchment-dark)',
                      border: '1px solid rgba(44, 34, 20, 0.1)',
                      borderRadius: '8px',
                      padding: '20px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.3s'
                    }}
                    className="trip-card-hover"
                  >
                    <div style={{ flex: 1, marginRight: '15px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.8rem', background: 'rgba(58, 95, 67, 0.12)', color: 'var(--accent-green)', padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
                          {originName}
                        </span>
                        <span style={{ opacity: 0.5 }}>→</span>
                        <span style={{ fontSize: '0.8rem', background: 'rgba(139, 38, 38, 0.12)', color: 'var(--accent-red)', padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
                          {destName}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '15px', fontSize: '0.8rem', opacity: 0.7, marginTop: '10px', flexWrap: 'wrap' }}>
                        <span>📏 Distance: <strong>{trip.distanceKm} km</strong></span>
                        {trip.createdAt && (
                          <span>📅 Saved: {new Date(trip.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                        )}
                      </div>

                      {/* Display custom trip notes */}
                      {trip.notes && (
                        <div style={{
                          fontSize: '0.75rem',
                          color: 'var(--gold-light)',
                          marginTop: '10px',
                          background: 'rgba(214, 175, 90, 0.05)',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          borderLeft: '3px solid var(--gold-primary)',
                          fontStyle: 'italic'
                        }}>
                          📝 {trip.notes}
                        </div>
                      )}

                      {/* Notes Editor inline */}
                      {editingTripId === trip.id ? (
                        <div 
                          style={{ display: 'flex', gap: '8px', marginTop: '12px' }}
                          onClick={(e) => e.stopPropagation()} // block card routing
                        >
                          <input
                            type="text"
                            value={editingNotes}
                            onChange={(e) => setEditingNotes(e.target.value)}
                            placeholder="Add memo (e.g. Booking confirmations)..."
                            className="vintage-select"
                            style={{ fontSize: '0.75rem', padding: '4px 8px', flex: 1 }}
                            required
                          />
                          <button
                            onClick={() => handleUpdateNotes(trip.id)}
                            className="btn-vintage"
                            style={{
                              padding: '4px 10px',
                              fontSize: '0.75rem',
                              backgroundColor: 'var(--gold-primary)',
                              borderColor: 'var(--gold-primary)',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Check size={12} /> Save
                          </button>
                          <button
                            onClick={() => setEditingTripId(null)}
                            className="btn-vintage"
                            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation(); // block routing
                            setEditingTripId(trip.id);
                            setEditingNotes(trip.notes || '');
                          }}
                          className="btn-vintage"
                          style={{
                            padding: '3px 8px',
                            fontSize: '0.7rem',
                            marginTop: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Edit2 size={10} /> {trip.notes ? "Edit Memo" : "+ Add Memo"}
                        </button>
                      )}

                    </div>

                    <button
                      onClick={(e) => handleDeleteTrip(e, trip.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--accent-red)',
                        cursor: 'pointer',
                        padding: '8px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(139, 38, 38, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                      title="Delete Trip"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '40px',
                border: '1.5px dashed rgba(44, 34, 20, 0.2)',
                borderRadius: '8px',
                color: 'var(--ink-light)',
                fontSize: '0.9rem'
              }}>
                <div>🗺️</div>
                <div style={{ marginTop: '8px', fontWeight: 600 }}>No routes saved yet.</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.8, marginTop: '4px' }}>
                  Explore cities on the map and choose origins to lock down travel details.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Favorites and History Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="dashboard-sidebar">
          
          {/* Favorites List */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.1rem', color: 'var(--ink-dark)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Star size={16} /> Favorite Cities
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {favorites.length > 0 ? (
                favorites.map(favId => {
                  const city = cities.find(c => c.id === favId);
                  if (!city) return null;
                  return (
                    <div
                      key={favId}
                      onClick={() => handleFavoriteClick(favId)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'var(--bg-parchment-dark)',
                        border: '1px solid rgba(44, 34, 20, 0.1)',
                        padding: '10px 15px',
                        borderRadius: '6px',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        transition: 'border 0.2s'
                      }}
                      className="search-item-hover"
                    >
                      <span>{city.name}</span>
                      <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>{city.state}</span>
                    </div>
                  );
                })
              ) : (
                <div style={{ fontSize: '0.8rem', opacity: 0.6, fontStyle: 'italic' }}>
                  No favorites marked. Click the Heart icon on destinations.
                </div>
              )}
            </div>
          </div>

          {/* History Search Logs */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.1rem', color: 'var(--ink-dark)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} /> Search History
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {searchHistory.length > 0 ? (
                searchHistory.map((h, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      background: 'var(--bg-parchment-dark)',
                      border: '1px solid rgba(44, 34, 20, 0.05)',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      fontSize: '0.8rem'
                    }}
                  >
                    <span>{h.query}</span>
                    <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>
                      {new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              ) : (
                <div style={{ fontSize: '0.8rem', opacity: 0.6, fontStyle: 'italic' }}>
                  No searches logged.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
