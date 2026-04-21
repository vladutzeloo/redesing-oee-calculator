/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { Activity, Package, AlertCircle, Clock3 } from 'lucide-react';
import KPICard from './KPICard';
import { mockMachines, mockShift, mockDowntime } from '../lib/mockData';

export default function Overview() {
  const oeeData = mockMachines.map(m => ({ name: m.name.split(' ')[0], oee: m.oee }));
  
  return (
    <div className="p-6 space-y-6 overflow-y-auto bg-background">
      {/* Top row metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard 
          title="Avg OEE" 
          value={mockShift.avgOee} 
          unit="%" 
          icon={Activity}
          trend={{ value: 2.4, isUp: true }}
          isAccent
        />
        <KPICard 
          title="Produced Parts" 
          value={mockShift.totalOkParts.toLocaleString()} 
          unit="Valid" 
          icon={Package}
          trend={{ value: 1.2, isUp: true }}
        />
        <KPICard 
          title="Scrap (NOK)" 
          value={mockShift.totalNokParts} 
          unit="Items" 
          icon={AlertCircle}
          trend={{ value: 0.5, isUp: false }}
        />
        <KPICard 
          title="Downtime" 
          value={mockShift.totalDowntimeMinutes} 
          unit="min" 
          icon={Clock3}
          trend={{ value: 12, isUp: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Machine OEE Comparison */}
        <div className="lg:col-span-2 bg-surface p-6 rounded-sm border border-border">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">Machine Performance (OEE %)</h3>
            <button className="text-[10px] uppercase font-bold text-brand-primary hover:underline">Full Report</button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={oeeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2a2a2e" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#605E5C' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#605E5C' }} domain={[0, 100]} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#111114', borderRadius: '4px', border: '1px solid #2a2a2e', fontSize: '12px' }}
                />
                <Bar dataKey="oee" barSize={32}>
                  {oeeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.oee > 80 ? '#10b981' : entry.oee > 60 ? '#6366f1' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Downtime Distribution */}
        <div className="bg-surface p-6 rounded-sm border border-border">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-6">Downtime Causes</h3>
          <div className="h-[250px]">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockDowntime}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="minutes"
                    nameKey="category"
                    stroke="none"
                  >
                    {mockDowntime.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111114', borderRadius: '4px', border: '1px solid #2a2a2e', fontSize: '12px' }}
                  />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {mockDowntime.slice(0, 4).map((d, i) => (
              <div key={i} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-text-secondary">{d.category}</span>
                </div>
                <span className="font-bold text-text-primary">{d.minutes}m</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Production Trend (Mocked) */}
      <div className="bg-surface p-6 rounded-sm border border-border">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-6">Parts Yield Over Time</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[
              { time: '06:00', parts: 450 },
              { time: '07:00', parts: 820 },
              { time: '08:00', parts: 1100 },
              { time: '09:00', parts: 1450 },
              { time: '10:00', parts: 1720 },
              { time: '11:00', parts: 2100 },
              { time: '12:00', parts: 2450 },
              { time: '13:00', parts: 2800 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2a2a2e" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#605E5C' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#605E5C' }} />
              <Tooltip 
                 contentStyle={{ backgroundColor: '#111114', borderRadius: '4px', border: '1px solid #2a2a2e', fontSize: '12px' }}
              />
              <Area 
                type="monotone" 
                dataKey="parts" 
                stroke="#6366f1" 
                fillOpacity={0.1} 
                fill="#6366f1" 
                strokeWidth={1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
