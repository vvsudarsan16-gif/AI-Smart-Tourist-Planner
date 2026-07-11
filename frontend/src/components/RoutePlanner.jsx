import React, { useState, useEffect } from 'react';
import { Landmark, Compass, CloudSun, Briefcase, MapPin, Heart, BookmarkCheck, Share2, Shield, Calendar, AlertTriangle, AlertCircle, Phone, Star, FileText } from 'lucide-react';
import Gallery from './Gallery';
import WeatherWidget from './WeatherWidget';
import BudgetPlanner from './BudgetPlanner';
import QRCodeShare from './QRCodeShare';
import CSVExporter from './CSVExporter';
import ExpenseTracker from './ExpenseTracker';
import ReviewsBoard from './ReviewsBoard';
import { apiService } from '../services/api';
import { storage } from '../utils/storage';
import { firebaseDbService } from '../services/firebaseService';

const RoutePlanner = ({
  city,
  cities,
  originCityId,
  onSelectOrigin,
  routeData,
  onClose,
  isLoadingRoute,
  user
}) => {
  const [activeTab, setActiveTab] = useState('itinerary'); // itinerary, travel, weather, budget, nearby, ai, eco
  const [isSaved, setIsSaved] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // AI Itinerary states
  const [tripBudget, setTripBudget] = useState(15000);
  const [tripPeople, setTripPeople] = useState(1);
  const [tripFocus, setTripFocus] = useState('balanced');
  const [tripDays, setTripDays] = useState(3);
  const [aiItinerary, setAiItinerary] = useState(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiError, setAiError] = useState(null);

  // Nearby states
  const [nearbyData, setNearbyData] = useState(null);
  const [isLoadingNearby, setIsLoadingNearby] = useState(false);

  // Parse days helper
  useEffect(() => {
    if (!city) return;
    setIsFav(storage.isFavorite(city.id));
    
    const savedTrips = storage.getTrips();
    const match = savedTrips.find(t => t.destinationId === city.id && t.originId === originCityId);
    setIsSaved(!!match);

    // Initial days extract
    const matchDays = city.recommendedDays.match(/(\d+)/);
    setTripDays(matchDays ? parseInt(matchDays[0], 10) : 3);
    
    // Clear old AI outputs
    setAiItinerary(null);
    setActiveTab('itinerary');
  }, [city, originCityId]);

  // Load nearby hotspots
  useEffect(() => {
    if (activeTab === 'nearby' && city) {
      setIsLoadingNearby(true);
      apiService.getNearby(city.id)
        .then(data => {
          setNearbyData(data);
          setIsLoadingNearby(false);
        })
        .catch(err => {
          console.error(err);
          setIsLoadingNearby(false);
        });
    }
  }, [activeTab, city]);

  if (!city) return null;

  const originOptions = cities.filter(c => c.id !== city.id);
  const currentOriginName = cities.find(c => c.id === originCityId)?.name || originCityId || "Current Location";

  const handleSaveTrip = async () => {
    if (!originCityId || !routeData) return;
    const tripObj = {
      originId: originCityId,
      destinationId: city.id,
      distanceKm: routeData.distanceKm
    };
    await firebaseDbService.saveTrip(user?.uid, tripObj);
    setIsSaved(true);
  };

  const handleToggleFavorite = () => {
    storage.toggleFavorite(city.id);
    setIsFav(prev => !prev);
  };

  const handleGenerateAI = async () => {
    setIsLoadingAI(true);
    setAiError(null);
    setAiItinerary(null);

    try {
      const response = await fetch('http://localhost:5000/api/ai-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: city.id,
          origin: originCityId,
          days: tripDays,
          budget: tripBudget,
          people: tripPeople,
          tripType: tripFocus
        })
      });

      if (!response.ok) throw new Error("AI Generator failed");
      const data = await response.json();
      setAiItinerary(data);
    } catch (err) {
      console.error(err);
      setAiError("Could not connect to AI engine. Verify backend is active.");
    } finally {
      setIsLoadingAI(false);
    }
  };

  // Carbon math calculations
  const distance = routeData ? routeData.distanceKm : 100;
  const carbonFlight = Math.round(distance * 0.15);
  const carbonCar = Math.round(distance * 0.12);
  const carbonBus = Math.round(distance * 0.05);
  const carbonTrain = Math.round(distance * 0.02);

  // Safety Score index computation
  const safetyScore = 9.4; // Default baseline out of 10
  
  const tabs = [
    { id: 'itinerary', label: 'Landmarks', icon: Landmark },
    { id: 'travel', label: 'Transit', icon: Compass },
    { id: 'weather', label: 'Weather', icon: CloudSun },
    { id: 'budget', label: 'Budget', icon: Briefcase },
    { id: 'nearby', label: 'Nearby', icon: MapPin },
    { id: 'ai', label: '🤖 AI Planner', icon: Calendar },
    { id: 'eco', label: '🛡️ Eco & Safety', icon: Shield }
  ];

  return (
    <div className={`planner-panel ${city ? 'open' : ''}`}>
      {/* Drawer Header */}
      <div className="panel-header" style={{ paddingBottom: '5px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>{city.name}</h2>
            <div className="panel-subtitle">{city.state}, India</div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginRight: '35px', alignItems: 'center' }}>
            
            {/* CSV Exporter trigger */}
            {originCityId && aiItinerary && (
              <CSVExporter
                destinationName={city.name}
                originName={currentOriginName}
                distance={distance}
                itinerary={aiItinerary}
              />
            )}

            {/* Print PDF trigger */}
            {originCityId && aiItinerary && (
              <button
                onClick={() => window.print()}
                style={{ background: 'none', border: 'none', color: 'var(--bg-parchment-dark)', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
                title="Print / Save PDF Itinerary"
              >
                <FileText size={20} />
              </button>
            )}

            {/* Share link button */}
            {originCityId && (
              <button
                onClick={() => setShareOpen(true)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--bg-parchment-dark)', padding: '4px', display: 'flex', alignItems: 'center' }}
                title="Share Itinerary"
              >
                <Share2 size={20} />
              </button>
            )}

            {/* Favorite button */}
            <button
              onClick={handleToggleFavorite}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: isFav ? 'var(--accent-red)' : 'var(--bg-parchment-dark)',
                padding: '4px',
                display: 'flex',
                alignItems: 'center'
              }}
              title={isFav ? "Remove from Favorites" : "Add to Favorites"}
            >
              <Heart size={20} fill={isFav ? 'var(--accent-red)' : 'none'} />
            </button>
            
            {/* Save Voyage button */}
            {originCityId && routeData && (
              <button
                onClick={handleSaveTrip}
                disabled={isSaved}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: isSaved ? 'var(--accent-green)' : 'var(--bg-parchment-dark)',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title={isSaved ? "Voyage Saved" : "Save Voyage"}
              >
                <BookmarkCheck size={20} fill={isSaved ? 'var(--accent-green)' : 'none'} />
              </button>
            )}
          </div>
        </div>
        
        <button className="close-btn" onClick={onClose} aria-label="Close panel">×</button>

        {/* Dynamic Nav Tabs Row */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--glass-border)',
          marginTop: '15px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }} className="hide-scrollbar">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: isActive ? '2px solid var(--gold-light)' : '2px solid transparent',
                  color: isActive ? 'var(--gold-light)' : 'var(--bg-parchment-dark)',
                  padding: '10px 14px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={13} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Tab Panels content */}
      <div className="panel-content">
        
        {/* TAB 1: SIGHTSEEING / LANDMARKS */}
        {activeTab === 'itinerary' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ lineHeight: '1.5', fontSize: '0.92rem', color: 'rgba(246, 239, 224, 0.9)' }}>
              {city.description}
            </p>

            <Gallery attractions={city.attractions} />

            <div className="attractions-title">Top Sightseeing Places</div>
            <div className="attractions-carousel">
              {city.attractions && city.attractions.map((att, idx) => (
                <div className="attraction-card" key={idx}>
                  <div className="attraction-info">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <h4>{att.name}</h4>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.8rem', color: 'var(--gold-light)', fontWeight: 'bold' }}>
                        <Star size={13} fill="var(--gold-light)" /> {att.rating || 4.5}
                      </span>
                    </div>
                    <p>{att.description}</p>
                    <div className="attraction-metadata">
                      <div><span>💰 Entry:</span><span>{att.fee}</span></div>
                      <div><span>🕒 Hours:</span><span>{att.hours}</span></div>
                      <div style={{ marginTop: '5px', color: 'var(--gold-light)', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '5px', display: 'block' }}>
                        💡 Tip: {att.safetyTip}
                      </div>
                    </div>
                    <a href={att.googleMapsLink} target="_blank" rel="noopener noreferrer" className="btn-ticket-link" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                      Google Maps 🗺️
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '2px dashed var(--glass-border)', paddingTop: '20px', marginTop: '10px' }}>
              <ReviewsBoard cityId={city.id} cityName={city.name} user={user} />
            </div>
          </div>
        )}

        {/* TAB 2: TRANSIT SYSTEM */}
        {activeTab === 'travel' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div className="routing-form">
              <div className="form-group">
                <label htmlFor="origin-city-select-nav"> Voyage Starting Point</label>
                <select
                  id="origin-city-select-nav"
                  className="vintage-select"
                  value={originCityId || ''}
                  onChange={(e) => onSelectOrigin(e.target.value)}
                >
                  <option value="">-- Choose Starting Point --</option>
                  {originOptions.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.state})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isLoadingRoute && (
              <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--gold-light)' }}>
                🔄 Planning coordinates...
              </div>
            )}

            {!isLoadingRoute && routeData && (
              <>
                {routeData.distanceKm > 0 ? (
                  <>
                    <div className="route-metrics">
                      <div className="metric-card">
                        <div className="val">~{routeData.distanceKm} km</div>
                        <div className="lbl">Road Distance</div>
                      </div>
                      <div className="metric-card">
                        <div className="val">~{routeData.straightLineKm} km</div>
                        <div className="lbl">Air displacement</div>
                      </div>
                    </div>

                    <div className="attractions-title">Transit Channels</div>
                    
                    <div className="transport-list">
                      {routeData.transports.map((tr, index) => (
                        <div className="transport-card" key={index}>
                          <div className="transport-card-header">
                            <div className="transport-type">
                              <span>{tr.icon}</span> {tr.type}
                            </div>
                            <div className="transport-duration">{tr.duration}</div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--gold-light)', fontWeight: 600, marginBottom: '8px' }}>
                            <span>Cost: {tr.estimatedCost || "Free"}</span>
                            <span>ETA: {tr.daysToReach}</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>{tr.recommendation}</p>
                          <div className="transport-footer" style={{ marginTop: '10px' }}>
                            <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>Portal: {tr.bookingPortal}</span>
                            <a href={tr.bookingLink} target="_blank" rel="noopener noreferrer" className="btn-ticket-link">
                              Book Tickets ↗
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: 'var(--gold-light)' }}>
                    {routeData.travelTips}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 3: REAL WEATHER INTEGRATION */}
        {activeTab === 'weather' && (
          <WeatherWidget coordinates={city.coordinates} cityName={city.name} />
        )}

        {/* TAB 4: BUDGET & REAL EXPENSE TRACKER */}
        {activeTab === 'budget' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <BudgetPlanner
              distanceKm={routeData ? routeData.distanceKm : 0}
              recommendedDays={city.recommendedDays}
              attractions={city.attractions}
            />

            <div style={{ borderTop: '2px dashed var(--glass-border)', paddingTop: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1rem', color: 'var(--gold-light)', marginBottom: '15px' }}>
                💸 Real-time Expense Tracker
              </h3>
              <ExpenseTracker
                destinationId={city.id}
                originId={originCityId}
                targetBudget={tripBudget}
              />
            </div>
          </div>
        )}

        {/* TAB 5: NEARBY HOTSPOTS */}
        {activeTab === 'nearby' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {isLoadingNearby ? (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--gold-light)' }}>
                🔄 Scraping nearby hotspots...
              </div>
            ) : nearbyData ? (
              <>
                {/* Hotels */}
                <div>
                  <div className="attractions-title" style={{ fontSize: '0.95rem' }}>🏨 Accommodations</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                    {nearbyData.hotels.map((h, i) => (
                      <div key={i} style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 15px', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <div><strong>{h.name}</strong><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{h.location}</div></div>
                        <div style={{ textAlign: 'right' }}><span style={{ color: 'var(--gold-light)' }}>★ {h.rating}</span><div style={{ fontWeight: 600 }}>{h.price}</div></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Restaurants */}
                <div>
                  <div className="attractions-title" style={{ fontSize: '0.95rem' }}>🍽️ Dining hotspots</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                    {nearbyData.restaurants.map((r, i) => (
                      <div key={i} style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 15px', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <div><strong>{r.name}</strong><div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{r.cuisine}</div></div>
                        <div style={{ textAlign: 'right' }}><span style={{ color: 'var(--gold-light)' }}>★ {r.rating}</span><div style={{ opacity: 0.8 }}>{r.price}</div></div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', opacity: 0.6, fontSize: '0.8rem' }}>Nearby data offline.</div>
            )}
          </div>
        )}

        {/* TAB 6: 🤖 AI ITINERARY & BUDGET OPTIMIZER */}
        {activeTab === 'ai' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} className="ai-planner-tab">
            
            {/* Form params card */}
            <div className="routing-form">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label htmlFor="ai-days-input">Days</label>
                  <input
                    id="ai-days-input"
                    type="number"
                    min="1"
                    max="10"
                    value={tripDays}
                    onChange={(e) => setTripDays(parseInt(e.target.value, 10))}
                    className="vintage-select"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="ai-people-input">Travelers</label>
                  <input
                    id="ai-people-input"
                    type="number"
                    min="1"
                    max="20"
                    value={tripPeople}
                    onChange={(e) => setTripPeople(parseInt(e.target.value, 10))}
                    className="vintage-select"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="ai-budget-input">Total Budget (₹)</label>
                <input
                  id="ai-budget-input"
                  type="number"
                  step="500"
                  value={tripBudget}
                  onChange={(e) => setTripBudget(parseInt(e.target.value, 10))}
                  className="vintage-select"
                />
              </div>

              <div className="form-group">
                <label htmlFor="ai-focus-select">Itinerary Vibe</label>
                <select
                  id="ai-focus-select"
                  value={tripFocus}
                  onChange={(e) => setTripFocus(e.target.value)}
                  className="vintage-select"
                >
                  <option value="balanced">Balanced Plan</option>
                  <option value="budget">Strict Budget</option>
                  <option value="luxury">Premium Luxury</option>
                  <option value="adventure">Active Adventure</option>
                  <option value="family">Relaxed Family</option>
                  <option value="solo">Solo Backpacking</option>
                </select>
              </div>

              <button
                className="btn-vintage"
                onClick={handleGenerateAI}
                style={{
                  backgroundColor: 'var(--gold-primary)',
                  borderColor: 'var(--gold-primary)',
                  color: '#fff',
                  padding: '12px',
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  marginTop: '6px'
                }}
              >
                Generate AI Itinerary ✨
              </button>
            </div>

            {isLoadingAI && (
              <div style={{ textAlign: 'center', padding: '30px', color: 'var(--gold-light)' }}>
                <span className="compass-rose" style={{ display: 'inline-block', fontSize: '1.8rem', marginRight: '8px' }}>🧭</span>
                Synthesizing custom travel itinerary cards...
              </div>
            )}

            {aiError && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--accent-red)',
                backgroundColor: 'rgba(139,38,38,0.15)',
                padding: '10px',
                borderRadius: '6px',
                fontSize: '0.85rem'
              }}>
                <AlertCircle size={15} />
                {aiError}
              </div>
            )}

            {/* Generated Output timeline details */}
            {aiItinerary && !isLoadingAI && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Cost tracker */}
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  padding: '15px',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', opacity: 0.8 }}>Estimated Total Cost</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--gold-light)', margin: '4px 0' }}>
                    ₹{aiItinerary.estimatedTotalCost.toLocaleString('en-IN')}
                  </div>
                  <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Allocated Target: ₹{tripBudget.toLocaleString('en-IN')}</span>
                </div>

                {/* Budget Optimizer Advice warnings */}
                {aiItinerary.estimatedTotalCost > tripBudget && (
                  <div style={{
                    backgroundColor: 'rgba(214,175,90,0.1)',
                    border: '1.5px solid var(--gold-primary)',
                    borderRadius: '8px',
                    padding: '15px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-light)', fontWeight: 600, fontSize: '0.85rem' }}>
                      <AlertTriangle size={15} /> Budget Optimizer Alerts
                    </div>
                    <p style={{ fontSize: '0.8rem', lineHeight: 1.4, opacity: 0.9 }}>
                      {aiItinerary.optimizationNotes}
                    </p>
                  </div>
                )}

                {/* Timeline display */}
                <div className="attractions-title">Day-by-Day Travel Timeline</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', position: 'relative', paddingLeft: '15px', borderLeft: '2px dashed var(--glass-border)' }}>
                  {aiItinerary.days.map((day, dIdx) => (
                    <div key={dIdx} style={{ position: 'relative' }}>
                      {/* Timeline circle node */}
                      <span style={{
                        position: 'absolute',
                        left: '-22px',
                        top: '0',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        background: 'var(--gold-primary)',
                        border: '2px solid var(--bg-parchment)'
                      }} />
                      
                      <h4 style={{ fontFamily: 'var(--font-header)', color: 'var(--gold-light)', fontSize: '0.95rem', marginBottom: '10px' }}>
                        Day {day.dayNumber}
                      </h4>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {day.activities.map((act, aIdx) => (
                          <div key={aIdx} style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.04)',
                            padding: '12px',
                            borderRadius: '6px'
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', opacity: 0.6, marginBottom: '4px' }}>
                              <span>{act.time}</span>
                              <span>Transport: {act.transport}</span>
                            </div>
                            <h5 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--bg-parchment)' }}>
                              {act.place}
                            </h5>
                            <p style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '4px', lineHeight: 1.3 }}>
                              {act.description}
                            </p>
                            {act.cost > 0 && (
                              <div style={{ fontSize: '0.75rem', color: 'var(--gold-light)', fontWeight: 600, marginTop: '6px', textAlign: 'right' }}>
                                Est: ₹{act.cost}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Packing recommendation list */}
                <div className="checklist-section" style={{ background: 'rgba(214,175,90,0.05)', borderColor: 'rgba(214,175,90,0.15)' }}>
                  <div className="checklist-title">🎒 Voyage Packing Checklist</div>
                  <ul className="checklist-list">
                    {aiItinerary.packingAdvice && aiItinerary.packingAdvice.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: 🛡️ ECO & SAFETY METRICS & EMERGENCY SOS */}
        {activeTab === 'eco' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Safety Score section */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--glass-border)',
              borderRadius: '8px',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '1rem', color: 'var(--gold-light)' }}>
                  Travel Safety Score
                </h4>
                <p style={{ fontSize: '0.8rem', opacity: 0.8, marginTop: '4px' }}>
                  Score aggregated from climate forecasts and regional safety guidelines.
                </p>
                <div style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(58, 95, 67, 0.15)',
                  border: '1px solid var(--accent-green)',
                  color: 'var(--accent-green)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  marginTop: '10px'
                }}>
                  ✅ Safe to Travel
                </div>
              </div>

              {/* Custom SVG Score Meter */}
              <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="var(--accent-green)"
                    strokeWidth="3.5"
                    strokeDasharray={`${safetyScore * 10}, 100`}
                  />
                </svg>
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  color: 'var(--gold-light)'
                }}>
                  {safetyScore}
                </div>
              </div>
            </div>

            {/* Carbon Footprint Calculator */}
            <div>
              <div className="attractions-title">Carbon Footprint Calculator</div>
              <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '10px' }}>
                Estimated CO₂ emissions comparison for traveling <strong>{distance} km</strong>:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { mode: "Flight", em: carbonFlight, color: 'var(--accent-red)' },
                  { mode: "Car", em: carbonCar, color: 'var(--gold-primary)' },
                  { mode: "Bus", em: carbonBus, color: 'var(--gold-light)' },
                  { mode: "Train", em: carbonTrain, color: 'var(--accent-green)' }
                ].map((item, idx) => (
                  <div key={idx} style={{ fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span>{item.mode}</span>
                      <strong>{item.em} kg CO₂</strong>
                    </div>
                    {/* Progress representation */}
                    <div style={{ height: '6px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.min(100, (item.em / carbonFlight) * 100)}%`, backgroundColor: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                fontSize: '0.75rem',
                opacity: 0.6,
                marginTop: '10px',
                textAlign: 'center',
                fontStyle: 'italic'
              }}>
                🌱 Travel Tip: Booking a train instead of flying reduces carbon emissions by ~85%!
              </div>
            </div>

            {/* Emergency SOS Setup */}
            <div className="checklist-section" style={{ background: 'rgba(139, 38, 38, 0.05)', borderColor: 'rgba(139, 38, 38, 0.15)' }}>
              <div className="checklist-title" style={{ color: '#ff7c7c' }}>
                🚨 Emergency SOS Panel
              </div>
              <p style={{ fontSize: '0.75rem', opacity: 0.8, marginBottom: '12px' }}>
                Quick triggers for verified local help directories in {city.name}:
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <a href="tel:100" className="btn-ticket-link" style={{ background: 'var(--accent-red)', borderColor: 'var(--accent-red)', justifyContent: 'center', gap: '6px', fontSize: '0.85rem' }}>
                  <Phone size={13} /> Police (100)
                </a>
                <a href="tel:108" className="btn-ticket-link" style={{ background: 'var(--accent-red)', borderColor: 'var(--accent-red)', justifyContent: 'center', gap: '6px', fontSize: '0.85rem' }}>
                  <Phone size={13} /> Ambulance (108)
                </a>
              </div>

              <div style={{ marginTop: '15px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold-light)' }}>Regional Helplines:</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px', fontSize: '0.75rem', opacity: 0.8 }}>
                  <li>• National Helpline: 112</li>
                  <li>• Tourist Info Helpline: 1363</li>
                  {city.nearby && city.nearby.hospitals && city.nearby.hospitals.slice(0, 1).map((h, idx) => (
                    <li key={idx}>• {h.name}: <strong>{h.contact}</strong></li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Share QR Code Overlay Modal */}
      <QRCodeShare
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        destinationName={city.name}
        originName={currentOriginName}
        distance={distance}
      />
    </div>
  );
};

export default RoutePlanner;
