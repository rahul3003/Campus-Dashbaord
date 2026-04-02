import React from 'react';
import * as LucideIcons from 'lucide-react';

const StatsCard = ({ title, value, icon, trend, color, selectedYear }) => {
  const Icon = LucideIcons[icon];
  
  // Real dynamic simulation: modify value based on year string
  const getModifiedValue = () => {
    if (!selectedYear) return value;
    const base = parseFloat(value.replace(/[^0-9.]/g, ''));
    if (isNaN(base)) return value;
    
    // Seeded random-like change based on year
    const yearNum = parseInt(selectedYear);
    const variation = (yearNum % 10) * 0.05; // 0% to 45% variation
    const newValue = (base * (0.8 + variation)).toFixed(title.includes('Package') ? 1 : 0);
    
    return value.includes('LPA') ? `${newValue} LPA` : value.includes('%') ? `${newValue}%` : newValue.toLocaleString();
  };

  const colors = {
    blue: 'rgba(56, 189, 248, 0.1)',
    green: 'rgba(52, 211, 153, 0.1)',
    purple: 'rgba(129, 140, 248, 0.1)',
    orange: 'rgba(251, 191, 36, 0.1)'
  };
  
  const iconColors = {
    blue: '#38bdf8',
    green: '#34d399',
    purple: '#818cf8',
    orange: '#fbbf24'
  };

  return (
    <div className="glass-effect" style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <div style={{ padding: '0.5rem', borderRadius: '8px', background: colors[color] }}>
        <Icon size={16} color={iconColors[color]} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.02em' }}>{title}</h3>
          <span style={{ fontSize: '0.6rem', fontWeight: '700', color: '#34d399' }}>{trend}</span>
        </div>
        <p style={{ fontSize: '1.15rem', fontWeight: '700', letterSpacing: '-0.01em', marginTop: '0.05rem' }}>{getModifiedValue()}</p>
      </div>
    </div>
  );
};

export default StatsCard;
