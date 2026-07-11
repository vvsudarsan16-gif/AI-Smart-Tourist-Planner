import React, { useState } from 'react';
import { Landmark, Compass, CloudSun, Shield, Sparkles, Mail } from 'lucide-react';

const Portfolio = () => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;
    setSubmitSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  const techStack = [
    { name: "React 19 & Vite", desc: "Fast-loading React compilation framework with production splitting configurations." },
    { name: "Node.js & Express", desc: "Full-stack routing APIs for distance math (Haversine calculations) and regional databases." },
    { name: "Framer Motion", desc: "Smooth hardware-accelerated animations, transitions, and hover-triggered dynamic layout zooms." },
    { name: "OpenWeather API", desc: "Integrations for real-time wind speed, air quality index (AQI), UV scale, and 5-day outlook tables." },
    { name: "Local Storage Service", desc: "Data persistence systems caching user logins, favorite cities, trip matrices, and searches." },
    { name: "Custom CSS Theme variables", desc: "Supports dual-theme layers (vintage light/dark) and responsive layout panels." }
  ];

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '40px 20px',
      height: '100%',
      overflowY: 'auto',
      color: 'var(--ink-dark)',
      fontFamily: 'var(--font-ui)'
    }} className="portfolio-view">
      
      {/* Brand Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontFamily: 'var(--font-header)', fontSize: '2.2rem', color: 'var(--gold-primary)' }}>
          Chronos Voyager Project
        </h2>
        <p style={{ opacity: 0.8, fontSize: '1rem', marginTop: '6px', maxWidth: '600px', margin: '6px auto 0 auto' }}>
          An interactive Travel Itinerary Planner showcasing modern full-stack concepts, responsive SVGs, APIs, and dashboard analytics.
        </p>
      </div>

      {/* Grid: Project Overview and Technologies */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
        marginBottom: '45px'
      }}>
        
        {/* Core Architecture */}
        <div style={{
          background: 'var(--bg-parchment-dark)',
          border: '1px solid rgba(44, 34, 20, 0.15)',
          borderRadius: '8px',
          padding: '25px'
        }}>
          <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.2rem', color: 'var(--gold-primary)', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} /> Architecture Highlights
          </h3>
          <ul style={{ paddingLeft: '20px', lineHeight: 1.6, fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><strong>Responsive SVG Maps</strong>: Uses coordinate mapping formulas (lat, lng) &rarr; (X, Y) supporting full zoom/pan logic and route vector lines.</li>
            <li><strong>Offline Fallback Mode</strong>: API service defaults to simulated climate forecasts and local data arrays if the Express server is offline.</li>
            <li><strong>Voice Speech Search</strong>: Interfaces with browser SpeechRecognition API triggers allowing hands-free navigation.</li>
            <li><strong>Interactive Budget Calculator</strong>: Updates calculations dynamically via CSS percentage dividers.</li>
          </ul>
        </div>

        {/* Tech Stack List */}
        <div style={{
          background: 'var(--bg-parchment-dark)',
          border: '1px solid rgba(44, 34, 20, 0.15)',
          borderRadius: '8px',
          padding: '25px'
        }}>
          <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.2rem', color: 'var(--gold-primary)', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Landmark size={18} /> Technologies Used
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {techStack.map((tech, i) => (
              <div key={i} style={{ fontSize: '0.85rem' }}>
                <strong>{tech.name}</strong>
                <div style={{ opacity: 0.8, fontSize: '0.8rem', marginTop: '2px' }}>{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Feature Catalog Grid */}
      <div style={{ marginBottom: '50px' }}>
        <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.4rem', color: 'var(--ink-dark)', marginBottom: '20px', textAlign: 'center' }}>
          Voyager Feature Suite
        </h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px'
        }}>
          {[
            { icon: Compass, title: "Vintage SVGs", desc: "Zoomable maps with layers toggling." },
            { icon: CloudSun, title: "OpenWeather", desc: "Real-time humidity, UV, AQI, and forecast panels." },
            { icon: Sparkles, title: "Speech search", desc: "Smart autocomplete with voice recognition." },
            { icon: Shield, title: "Saved Profiles", desc: "Dashboard summaries mapping user history." }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                style={{
                  border: '1px solid rgba(44, 34, 20, 0.12)',
                  borderRadius: '6px',
                  padding: '20px',
                  textAlign: 'center',
                  background: 'var(--bg-parchment-dark)'
                }}
              >
                <Icon size={24} style={{ color: 'var(--gold-primary)', marginBottom: '10px' }} />
                <h4 style={{ fontFamily: 'var(--font-header)', fontSize: '0.95rem', marginBottom: '6px' }}>{item.title}</h4>
                <p style={{ fontSize: '0.8rem', opacity: 0.75 }}>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Section */}
      <div style={{
        maxWidth: '550px',
        margin: '0 auto',
        background: 'var(--bg-parchment-dark)',
        border: '1px solid rgba(44, 34, 20, 0.15)',
        borderRadius: '8px',
        padding: '30px'
      }}>
        <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.2rem', color: 'var(--gold-primary)', marginBottom: '15px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Mail size={18} /> Connect with Creator
        </h3>
        
        {submitSuccess ? (
          <div style={{
            backgroundColor: 'rgba(58, 95, 67, 0.15)',
            border: '1px solid var(--accent-green)',
            borderRadius: '4px',
            color: 'var(--accent-green)',
            padding: '15px',
            fontSize: '0.9rem',
            textAlign: 'center'
          }}>
            🎉 <strong>Message Sent Successfully!</strong> Thank you for reviewing this project. I'll get back to you soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div className="form-group">
              <label htmlFor="portfolio-name" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Your Name</label>
              <input
                id="portfolio-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Interview Reviewer"
                className="vintage-select"
                style={{ width: '100%', marginTop: '4px', background: 'var(--bg-parchment)', color: 'var(--ink-dark)' }}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="portfolio-email" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Email Address</label>
              <input
                id="portfolio-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="recruiter@company.com"
                className="vintage-select"
                style={{ width: '100%', marginTop: '4px', background: 'var(--bg-parchment)', color: 'var(--ink-dark)' }}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="portfolio-msg" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Message</label>
              <textarea
                id="portfolio-msg"
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Hi, nice travel planner! Let's arrange a call."
                className="vintage-select"
                rows="4"
                style={{ width: '100%', marginTop: '4px', background: 'var(--bg-parchment)', color: 'var(--ink-dark)', resize: 'none' }}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-vintage"
              style={{
                backgroundColor: 'var(--gold-primary)',
                color: '#fff',
                borderColor: 'var(--gold-primary)',
                padding: '12px'
              }}
            >
              Submit message
            </button>
          </form>
        )}
      </div>

    </div>
  );
};

export default Portfolio;
