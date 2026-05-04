import React from 'react';
import { Target, TrendingUp, Package, Clock, ArrowUpRight, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PRODUCTION_DATA = [
  { site: 'Pit A', actual: 4500, target: 5000 },
  { site: 'Pit B', actual: 3200, target: 3000 },
  { site: 'Pit C', actual: 2800, target: 3500 },
  { site: 'North', actual: 5100, target: 4800 },
];

const ProductionManager = () => {
  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Production & Payload</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Monitoring material movement, cycle counts, and production targets.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
           <button className="glass" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', color: 'white' }}>
              <Filter size={18} /> Filter by Pit
           </button>
           <button className="btn-primary" style={{ padding: '0 24px' }}>Download Daily Ritasi</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
         {[
           { label: 'Total Tonnes', value: '15,600 T', icon: <Package />, color: 'var(--primary)', trend: '+12%' },
           { label: 'Total Cycles (Rit)', value: '458', icon: <TrendingUp />, color: 'var(--success)', trend: '+5%' },
           { label: 'Target Achieved', value: '88%', icon: <Target />, color: 'var(--warning)', trend: '-2%' },
           { label: 'Avg. Cycle Time', value: '18 min', icon: <Clock />, color: 'var(--accent)', trend: '-1 min' },
         ].map((stat, i) => (
           <div key={i} className="glass" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                 <div style={{ color: stat.color }}>{stat.icon}</div>
                 <span style={{ fontSize: '11px', color: stat.trend.includes('+') ? 'var(--success)' : 'var(--error)', fontWeight: '700' }}>{stat.trend}</span>
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: '700' }}>{stat.value}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{stat.label}</p>
           </div>
         ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
         <div className="glass" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Production vs Target by Pit (Tonnes)</h3>
            <div style={{ height: '350px' }}>
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PRODUCTION_DATA}>
                     <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                     <XAxis dataKey="site" stroke="var(--text-secondary)" fontSize={12} />
                     <YAxis stroke="var(--text-secondary)" fontSize={12} />
                     <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px' }} />
                     <Bar dataKey="actual" fill="var(--primary)" radius={[4, 4, 0, 0]} name="Actual Tonnes" />
                     <Bar dataKey="target" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} name="Daily Target" />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="glass" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Latest Cycle Logs</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
               {[
                 { id: 'HD-07', pit: 'Pit A', time: '10:45 AM', load: '95T', status: 'Dumping' },
                 { id: 'HD-12', pit: 'Pit C', time: '10:42 AM', load: '88T', status: 'Hauling' },
                 { id: 'HD-05', pit: 'Pit A', time: '10:38 AM', load: '92T', status: 'Loading' },
                 { id: 'HD-09', pit: 'Pit B', time: '10:35 AM', load: '90T', status: 'Dumping' },
                 { id: 'HD-11', pit: 'North', time: '10:30 AM', load: '94T', status: 'Hauling' },
               ].map((log, i) => (
                 <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                    <div>
                       <p style={{ fontSize: '14px', fontWeight: '700' }}>{log.id} • {log.pit}</p>
                       <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{log.time} • Payload: {log.load}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                       <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--primary)' }}>{log.status.toUpperCase()}</span>
                       <ArrowUpRight size={14} color="var(--text-secondary)" style={{ marginLeft: '4px' }} />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default ProductionManager;
