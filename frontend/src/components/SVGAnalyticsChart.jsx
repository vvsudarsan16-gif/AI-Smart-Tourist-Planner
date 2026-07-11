import React, { useState } from 'react';

const SVGAnalyticsChart = ({ data, title, type = 'pie' }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!data || data.length === 0) {
    return <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>No data points logged.</div>;
  }

  const totalValue = data.reduce((sum, item) => sum + item.value, 0);

  // Segment colors
  const colors = [
    'var(--gold-primary)',
    'var(--gold-light)',
    'var(--accent-green)',
    'var(--accent-red)',
    'rgba(214, 175, 90, 0.4)',
    '#a27c3f'
  ];

  // RENDER DONUT/PIE CHART
  if (type === 'pie') {
    const radius = 25;
    const circ = 2 * Math.PI * radius; // ~157.08
    let accumulatedPercent = 0;

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '15px 0' }}>
        {/* SVG Circle Stack */}
        <div style={{ width: '110px', height: '110px', position: 'relative' }}>
          <svg viewBox="0 0 64 64" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
            {data.map((item, idx) => {
              const percent = totalValue > 0 ? (item.value / totalValue) * 100 : 0;
              const strokeLength = (percent / 100) * circ;
              const strokeOffset = circ - strokeLength;
              const accumulatedOffset = circ - (accumulatedPercent / 100) * circ;
              accumulatedPercent += percent;

              const isHovered = hoveredIndex === idx;

              return (
                <circle
                  key={idx}
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="transparent"
                  stroke={colors[idx % colors.length]}
                  strokeWidth={isHovered ? "6" : "4.5"}
                  strokeDasharray={`${strokeLength} ${circ}`}
                  strokeDashoffset={accumulatedOffset}
                  style={{
                    transition: 'all 0.25s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              );
            })}
          </svg>
          {/* Inner Text for Donut Hole */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none'
          }}>
            <div style={{ fontSize: '0.65rem', opacity: 0.6, textTransform: 'uppercase' }}>Spent</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: 'var(--gold-light)' }}>
              ₹{totalValue.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Chart Legends */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {data.map((item, idx) => {
            const pct = totalValue > 0 ? Math.round((item.value / totalValue) * 100) : 0;
            const isHovered = hoveredIndex === idx;
            return (
              <div 
                key={idx} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  opacity: hoveredIndex !== null && !isHovered ? 0.4 : 1,
                  transition: 'opacity 0.2s',
                  fontWeight: isHovered ? 'bold' : 'normal'
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: colors[idx % colors.length] }} />
                  <span>{item.label}</span>
                </div>
                <div style={{ color: 'var(--gold-light)' }}>
                  ₹{item.value.toLocaleString('en-IN')} ({pct}%)
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // RENDER VERTICAL BAR CHART
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const chartHeight = 80;

  return (
    <div style={{ margin: '15px 0' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', height: `${chartHeight}px`, gap: '12px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '5px' }}>
        {data.map((item, idx) => {
          const barHeight = (item.value / maxVal) * chartHeight;
          const isHovered = hoveredIndex === idx;

          return (
            <div 
              key={idx} 
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Tooltip on Hover */}
              {isHovered && (
                <div style={{
                  position: 'absolute',
                  transform: 'translateY(-26px)',
                  background: 'var(--ink-dark)',
                  color: '#fff',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '0.65rem',
                  border: '1px solid var(--gold-primary)',
                  whiteSpace: 'nowrap',
                  zIndex: 10
                }}>
                  {item.label}: {item.value}%
                </div>
              )}
              {/* Bar Rect */}
              <div style={{
                height: `${barHeight}px`,
                width: '100%',
                maxHeight: '100%',
                background: colors[idx % colors.length],
                borderRadius: '3px 3px 0 0',
                transition: 'all 0.25s',
                boxShadow: isHovered ? '0 0 8px var(--gold-glow)' : 'none',
                opacity: isHovered ? 1 : 0.8
              }} />
            </div>
          );
        })}
      </div>
      
      {/* Bar Labels Row */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
        {data.map((item, idx) => (
          <div 
            key={idx} 
            style={{ 
              flex: 1, 
              fontSize: '0.65rem', 
              textAlign: 'center', 
              whiteSpace: 'nowrap', 
              overflow: 'hidden', 
              textOverflow: 'ellipsis',
              opacity: hoveredIndex === idx ? 1 : 0.6
            }}
            title={item.label}
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SVGAnalyticsChart;
