import React from 'react';
import { Fuel, Droplets, TrendingDown, AlertCircle, Zap, ArrowUpRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

const FUEL_CONSUMPTION = [
  { time: '08:00', cons: 120 },
  { time: '10:00', cons: 150 },
  { time: '12:00', cons: 110 },
  { time: '14:00', cons: 180 },
  { time: '16:00', cons: 140 },
  { time: '18:00', cons: 130 },
];

const FUEL_BY_TYPE = [
  { name: 'HD Trucks', value: 65, color: '#2563eb' },
  { name: 'Excavators', value: 25, color: '#7c3aed' },
  { name: 'Support', value: 10, color: '#06b6d4' },
];

const FuelManager = () => {
  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Fuel Management</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Monitoring real-time fuel levels and consumption across the fleet.</p>
        </div>
        <div className="glass" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
           <Droplets color="var(--primary)" size={20} />
           <div>
              <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>TOTAL STOCK (LITERS)</p>
              <p style={{ fontSize: '16px', fontWeight: '700' }}>45,280 L</p>
           </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '32px' }}>
         <div className="glass" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Fleet Consumption Rate</h3>
            <div style={{ height: '200px' }}>
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={FUEL_CONSUMPTION}>
                     <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={10} />
                     <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} />
                     <Line type="monotone" dataKey="cons" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
               </ResponsiveContainer>
            </div>
         </div>
         <div className="glass" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Consumption by Type</h3>
            <div style={{ height: '200px' }}>
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie data={FUEL_BY_TYPE} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                        {FUEL_BY_TYPE.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Pie>
                     <Tooltip />
                  </PieChart>
               </ResponsiveContainer>
            </div>
         </div>
         <div className="glass" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
               <AlertCircle color="var(--error)" size={24} />
               <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Critical Alerts</h3>
            </div>
            <div style={{ background: 'rgba(239, 68, 68, 0.05)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
               <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--error)' }}>HD785-07: Low Fuel (8%)</p>
               <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Unit requires immediate refueling at Station B.</p>
            </div>
         </div>
      </div>

      <div className="glass" style={{ overflow: 'hidden' }}>
         <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Live Unit Fuel Status</h3>
            <span style={{ fontSize: '12px', color: 'var(--primary)', cursor: 'pointer' }}>View Fuel Station Map</span>
         </div>
         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
               <tr>
                  <th style={{ padding: '20px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>UNIT ID</th>
                  <th style={{ padding: '20px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>FUEL LEVEL</th>
                  <th style={{ padding: '20px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>EST. RANGE</th>
                  <th style={{ padding: '20px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>LAST REFUEL</th>
                  <th style={{ padding: '20px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>EFFICIENCY</th>
               </tr>
            </thead>
            <tbody>
               {[
                  { id: 'HD785-07', level: 8, range: '2.5 Hrs', last: '6h ago', eff: 'Low' },
                  { id: 'PC2000-12', level: 45, range: '12 Hrs', last: '12h ago', eff: 'Optimal' },
                  { id: 'DT-110', level: 72, range: '18 Hrs', last: '2h ago', eff: 'Optimal' },
                  { id: 'LV-042', level: 92, range: '24 Hrs', last: '1h ago', eff: 'Excellent' },
               ].map((v, i) => (
                  <tr key={v.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                     <td style={{ padding: '20px', fontWeight: '600' }}>{v.id}</td>
                     <td style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                           <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', maxWidth: '100px', overflow: 'hidden' }}>
                              <div style={{ width: `${v.level}%`, height: '100%', background: v.level < 20 ? 'var(--error)' : 'var(--primary)' }}></div>
                           </div>
                           <span style={{ fontSize: '13px', fontWeight: '600' }}>{v.level}%</span>
                        </div>
                     </td>
                     <td style={{ padding: '20px', fontSize: '14px' }}>{v.range}</td>
                     <td style={{ padding: '20px', fontSize: '14px' }}>{v.last}</td>
                     <td style={{ padding: '20px' }}>
                        <span style={{ fontSize: '12px', color: v.eff === 'Low' ? 'var(--error)' : 'var(--success)' }}>{v.eff}</span>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default FuelManager;
