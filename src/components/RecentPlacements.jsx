import React, { useMemo } from 'react';
import { recentPlacements } from '../data/mockData';

const RecentPlacements = ({ selectedYear }) => {
  const dynamicPlacements = useMemo(() => {
    const seed = parseInt(selectedYear);
    // Deterministic shuffle based on year
    return [...recentPlacements].sort((a, b) => {
      return (Math.sin(a.id * seed) - Math.sin(b.id * seed));
    });
  }, [selectedYear]);

  return (
    <div className="glass-effect" style={{ padding: '1rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: '600' }}>Active Placements ({selectedYear})</h3>
        <button style={{ background: 'transparent', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)', padding: '0.25rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.7rem' }}>
          Batch Report
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }} className="custom-scrollbar">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)', fontSize: '0.7rem' }}>
              <th style={{ padding: '6px 4px', fontWeight: '500' }}>Student</th>
              <th style={{ padding: '6px 4px', fontWeight: '500' }}>Branch</th>
              <th style={{ padding: '6px 4px', fontWeight: '500' }}>Company</th>
              <th style={{ padding: '6px 4px', fontWeight: '500' }}>LPA</th>
              <th style={{ padding: '6px 4px', fontWeight: '500' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {dynamicPlacements.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.75rem' }}>
                <td style={{ padding: '8px 4px', fontWeight: '500' }}>{item.name}</td>
                <td style={{ padding: '8px 4px' }}>{item.department}</td>
                <td style={{ padding: '8px 4px' }}>{item.company}</td>
                <td style={{ padding: '8px 4px', color: 'var(--accent-primary)', fontWeight: '600' }}>{item.package}</td>
                <td style={{ padding: '8px 4px' }}>
                  <span style={{ 
                    background: 'rgba(52, 211, 153, 0.1)', 
                    color: '#34d399', 
                    padding: '2px 6px', 
                    borderRadius: '10px', 
                    fontSize: '0.6rem',
                    fontWeight: '600'
                  }}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentPlacements;
