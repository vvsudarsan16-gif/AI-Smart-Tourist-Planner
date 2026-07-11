import React, { useState, useEffect } from 'react';
import { IndianRupee, Home, Utensils, Fuel, Ticket, Sparkles } from 'lucide-react';

const BudgetPlanner = ({ distanceKm, recommendedDays, attractions }) => {
  // Parse days string (e.g. "3-4 Days" -> 4 days)
  const parseDays = (daysStr) => {
    if (!daysStr) return 3;
    const match = daysStr.match(/(\d+)/);
    return match ? parseInt(match[0], 10) : 3;
  };

  const daysCount = parseDays(recommendedDays);

  // States for budget categories (cost multipliers)
  const [hotelNightRate, setHotelNightRate] = useState(2500);
  const [foodDayRate, setFoodDayRate] = useState(800);
  const [fuelEstimate, setFuelEstimate] = useState(() => {
    // Estimate fuel at ₹7 per km
    return distanceKm > 0 ? Math.round(distanceKm * 7) : 0;
  });
  const [ticketEstimate, setTicketEstimate] = useState(() => {
    // Default tickets estimate based on city attractions
    if (!attractions) return 200;
    return attractions.reduce((acc, curr) => {
      const match = curr.fee.match(/₹(\d+)/);
      return acc + (match ? parseInt(match[1], 10) : 40);
    }, 0);
  });
  const [miscEstimate, setMiscEstimate] = useState(1000);

  // Computed totals
  const hotelTotal = hotelNightRate * Math.max(1, daysCount - 1);
  const foodTotal = foodDayRate * daysCount;
  const grandTotal = hotelTotal + foodTotal + fuelEstimate + ticketEstimate + miscEstimate;

  // Percentage shares for visual chart breakdown
  const hotelPct = grandTotal > 0 ? (hotelTotal / grandTotal) * 100 : 0;
  const foodPct = grandTotal > 0 ? (foodTotal / grandTotal) * 100 : 0;
  const fuelPct = grandTotal > 0 ? (fuelEstimate / grandTotal) * 100 : 0;
  const ticketPct = grandTotal > 0 ? (ticketEstimate / grandTotal) * 100 : 0;
  const miscPct = grandTotal > 0 ? (miscEstimate / grandTotal) * 100 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="budget-planner">
      {/* Dynamic Summary Cards */}
      <div style={{
        background: 'linear-gradient(135deg, var(--gold-primary) 0%, rgba(214,175,90,0.85) 100%)',
        color: 'var(--ink-dark)',
        padding: '20px',
        borderRadius: '8px',
        textAlign: 'center',
        boxShadow: 'var(--shadow-vintage)'
      }}>
        <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700, opacity: 0.8 }}>
          Estimated Budget ({daysCount} Days Voyage)
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          margin: '8px 0'
        }}>
          <IndianRupee size={28} strokeWidth={2.5} />
          <span style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '1px' }}>
            {grandTotal.toLocaleString('en-IN')}
          </span>
        </div>
        <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>
          Includes stay, dining, logistics, and sightseeing entry fees.
        </div>
      </div>

      {/* HTML / CSS Dynamic Stacked Progress Bar Chart */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold-light)' }}>Budget Breakdown shares</div>
        <div style={{
          height: '24px',
          width: '100%',
          display: 'flex',
          borderRadius: '12px',
          overflow: 'hidden',
          backgroundColor: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)'
        }}>
          {hotelTotal > 0 && <div style={{ width: `${hotelPct}%`, background: '#c5a059' }} title={`Hotel: ${hotelPct.toFixed(0)}%`} />}
          {foodTotal > 0 && <div style={{ width: `${foodPct}%`, background: '#8b2626' }} title={`Food: ${foodPct.toFixed(0)}%`} />}
          {fuelEstimate > 0 && <div style={{ width: `${fuelPct}%`, background: '#3a5f43' }} title={`Transit: ${fuelPct.toFixed(0)}%`} />}
          {ticketEstimate > 0 && <div style={{ width: `${ticketPct}%`, background: '#b28b37' }} title={`Sightseeing: ${ticketPct.toFixed(0)}%`} />}
          {miscEstimate > 0 && <div style={{ width: `${miscPct}%`, background: '#54442e' }} title={`Misc: ${miscPct.toFixed(0)}%`} />}
        </div>
        
        {/* Legends Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '0.75rem', marginTop: '4px', opacity: 0.8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', background: '#c5a059', borderRadius: '50%' }} /> Hotel ({hotelPct.toFixed(0)}%)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', background: '#8b2626', borderRadius: '50%' }} /> Food ({foodPct.toFixed(0)}%)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', background: '#3a5f43', borderRadius: '50%' }} /> Travel ({fuelPct.toFixed(0)}%)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', background: '#b28b37', borderRadius: '50%' }} /> Tickets ({ticketPct.toFixed(0)}%)
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', background: '#54442e', borderRadius: '50%' }} /> Misc ({miscPct.toFixed(0)}%)
          </div>
        </div>
      </div>

      {/* Sliders Input Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
        {/* Hotel Slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-light)' }}>
              <Home size={14} /> Accommodation (Hotel Room/Night)
            </label>
            <span>₹{hotelNightRate} / night</span>
          </div>
          <input
            type="range"
            min="500"
            max="15000"
            step="100"
            value={hotelNightRate}
            onChange={(e) => setHotelNightRate(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--gold-primary)', height: '4px', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }}
          />
          <div style={{ textAlign: 'right', fontSize: '0.75rem', opacity: 0.6, marginTop: '2px' }}>
            Total stay ({daysCount - 1} nights): ₹{hotelTotal.toLocaleString('en-IN')}
          </div>
        </div>

        {/* Food Slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-light)' }}>
              <Utensils size={14} /> Dining & Food Allowance (Per Day)
            </label>
            <span>₹{foodDayRate} / day</span>
          </div>
          <input
            type="range"
            min="200"
            max="5000"
            step="50"
            value={foodDayRate}
            onChange={(e) => setFoodDayRate(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--gold-primary)', height: '4px', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }}
          />
          <div style={{ textAlign: 'right', fontSize: '0.75rem', opacity: 0.6, marginTop: '2px' }}>
            Total food ({daysCount} days): ₹{foodTotal.toLocaleString('en-IN')}
          </div>
        </div>

        {/* Fuel Slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-light)' }}>
              <Fuel size={14} /> Transit / Fuel Budget
            </label>
            <span>₹{fuelEstimate}</span>
          </div>
          <input
            type="range"
            min="0"
            max="12000"
            step="100"
            value={fuelEstimate}
            onChange={(e) => setFuelEstimate(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--gold-primary)', height: '4px', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }}
          />
        </div>

        {/* Tickets Slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-light)' }}>
              <Ticket size={14} /> Sightseeing / Entry Tickets
            </label>
            <span>₹{ticketEstimate}</span>
          </div>
          <input
            type="range"
            min="0"
            max="4000"
            step="50"
            value={ticketEstimate}
            onChange={(e) => setTicketEstimate(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--gold-primary)', height: '4px', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }}
          />
        </div>

        {/* Misc Slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-light)' }}>
              <Sparkles size={14} /> Miscellaneous (Shopping, Tips)
            </label>
            <span>₹{miscEstimate}</span>
          </div>
          <input
            type="range"
            min="0"
            max="10000"
            step="100"
            value={miscEstimate}
            onChange={(e) => setMiscEstimate(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--gold-primary)', height: '4px', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }}
          />
        </div>
      </div>
    </div>
  );
};

export default BudgetPlanner;
