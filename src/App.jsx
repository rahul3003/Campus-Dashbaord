import React, { useState, useMemo } from 'react'
import { Bell, User, Zap, ChevronDown, Calendar } from 'lucide-react'
import StatsCard from './components/StatsCard'
import { PlacementTrends, DepartmentLeads, IndustryDonut } from './components/PlacementCharts'
import RecentPlacements from './components/RecentPlacements'
import { kpiMetrics, placementStats } from './data/mockData'

function App() {
  const [selectedYear, setSelectedYear] = useState('2024');

  const availableYears = useMemo(() => placementStats.map(s => s.year), []);

  return (
    <div className="dashboard-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <main className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1rem', height: '100vh', overflow: 'auto' }}>
        {/* Header Section */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', width: '100%', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.1rem', letterSpacing: '-0.02em', background: 'linear-gradient(135deg, #fff 0%, #8b949e 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Placement Analytics Dashboard
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={14} color="var(--accent-primary)" /> Campus placement excellence tracker
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Global Year Filter */}
            <div style={{ position: 'relative' }}>
              <Calendar size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-primary)', zIndex: 2 }} />
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                style={{ 
                  appearance: 'none', background: 'var(--bg-secondary)', color: 'var(--text-primary)', 
                  border: '1px solid var(--glass-border)', borderRadius: '10px', 
                  padding: '0.5rem 1.5rem 0.5rem 2.25rem', fontSize: '0.85rem', cursor: 'pointer', outline: 'none',
                  minWidth: '140px', fontWeight: '600'
                }}
              >
                {availableYears.map(year => (
                  <option key={year} value={year}>Academic {year}</option>
                ))}
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }} />
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
               <div style={{ padding: '0.5rem 1rem', background: 'var(--bg-secondary)', borderRadius: '10px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <User size={18} color="var(--accent-primary)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Admin Portal</span>
               </div>
            </div>
          </div>
        </header>

        {/* Responsive Grid Container */}
        <div className="responsive-dashboard-grid">
          
          {/* Stats Section */}
          <div className="stats-row">
            {kpiMetrics.map((kpi, idx) => (
              <StatsCard key={idx} {...kpi} selectedYear={selectedYear} />
            ))}
          </div>

          {/* Charts & Data Section */}
          <div className="main-charts-area">
            
            {/* Primary Charts Column */}
            <div className="charts-col">
              <div className="chart-wrapper trends">
                <PlacementTrends selectedYear={selectedYear} />
              </div>
              <div className="chart-wrapper placements">
                <RecentPlacements selectedYear={selectedYear} />
              </div>
            </div>

            {/* Secondary Charts Column */}
            <div className="charts-col secondary">
              <div className="chart-wrapper donut">
                <IndustryDonut selectedYear={selectedYear} />
              </div>
              <div className="chart-wrapper leads">
                <DepartmentLeads selectedYear={selectedYear} />
              </div>
            </div>

          </div>
        </div>

        {/* Footer info - Minimal */}
        <footer style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.75rem', textAlign: 'center', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span>&copy; Academic Year {selectedYear} | CampusAnalytics AI</span>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }}></div> Live Data Sync</span>
            <span>Security: AES-256</span>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
