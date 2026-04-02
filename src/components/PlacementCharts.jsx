import React, { useState, useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts';
import { placementStats, departmentStats, industryDistribution } from '../data/mockData';

const TooltipStyle = {
  backgroundColor: 'rgba(22, 27, 34, 0.95)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  color: '#f0f6fc',
  padding: '12px',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
};

export const PlacementTrends = ({ selectedYear }) => {
  // Show history up to the selected year
  const filteredData = useMemo(() => {
    const yearLimit = parseInt(selectedYear);
    return placementStats.filter(d => parseInt(d.year) <= yearLimit);
  }, [selectedYear]);

  return (
    <div className="glass-effect" style={{ padding: '1rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>Historical Placement Growth</h3>
        <span style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: '600' }}>Active View: {selectedYear}</span>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="colorPlaced" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#30363d" />
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#8b949e', fontSize: 10}} dy={5} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#8b949e', fontSize: 10}} />
            <Tooltip contentStyle={TooltipStyle} />
            <Area type="monotone" dataKey="placed" stroke="#38bdf8" strokeWidth={2} fillOpacity={1} fill="url(#colorPlaced)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const DepartmentLeads = ({ selectedYear }) => {
  const dynamicData = useMemo(() => {
    const seed = parseInt(selectedYear) % 5;
    return departmentStats.map((item, idx) => ({
      ...item,
      placedPercentage: Math.min(100, item.placedPercentage + (idx === seed ? 5 : (idx % 2 === 0 ? -3 : 2)))
    }));
  }, [selectedYear]);

  return (
    <div className="glass-effect" style={{ padding: '1rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: '600' }}>Branch Success Mapping</h3>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dynamicData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#30363d" />
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{fill: '#f0f6fc', fontSize: '10px'}} />
            <Tooltip contentStyle={TooltipStyle} />
            <Bar dataKey="placedPercentage" radius={[0, 4, 4, 0]}>
              {dynamicData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#34d399' : '#38bdf8'} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const IndustryDonut = ({ selectedYear }) => {
  const dynamicData = useMemo(() => {
    const seed = parseInt(selectedYear) % 3;
    return industryDistribution.map((item, idx) => ({
      ...item,
      value: item.value + (idx === seed ? 10 : -2)
    }));
  }, [selectedYear]);

  return (
    <div className="glass-effect" style={{ padding: '1rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ marginBottom: '0.75rem', fontSize: '0.9rem', fontWeight: '600' }}>Industry Demand Sectors</h3>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dynamicData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
            >
              {dynamicData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={TooltipStyle} />
            <Legend iconSize={8} layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: '10px', paddingLeft: '5px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
