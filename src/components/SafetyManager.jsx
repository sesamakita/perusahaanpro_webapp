import React from 'react';
import { ShieldAlert, AlertOctagon, Zap, ShieldCheck, Info, TrendingUp } from 'lucide-react';

const SAFETY_ALERTS = [
  { id: 'ALT-101', vehicle: 'HD785-07', type: 'Overspeed', severity: 'Critical', location: 'Hauling Road KM 4', time: '10:45 AM' },
  { id: 'ALT-102', vehicle: 'LV-042', type: 'Geofence Exit', severity: 'Warning', location: 'Main Gate South', time: '10:20 AM' },
  { id: 'ALT-103', vehicle: 'PC2000-12', type: 'Abnormal Vibration', severity: 'High', location: 'Pit B North', time: '09:50 AM' },
  { id: 'ALT-104', vehicle: 'DT-110', type: 'Hard Braking', severity: 'Low', location: 'Intersection A', time: '09:15 AM' },
];

const SafetyManager = () => {
  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Safety & Incident Center</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Monitoring safety compliance, speed violations, and unauthorized zone entries.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
           <div className="glass" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <ShieldCheck color="var(--success)" size={24} />
              <div>
                 <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>LTI-FREE DAYS</p>
                 <p style={{ fontSize: '18px', fontWeight: '800', color: 'var(--success)' }}>452 DAYS</p>
              </div>
           </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
         {[
           { label: 'Total Violations', value: '12', icon: <AlertOctagon />, color: 'var(--error)' },
           { label: 'Active Alerts', value: '3', icon: <Zap />, color: 'var(--warning)' },
           { label: 'Safety Score', value: '94.2', icon: <ShieldCheck />, color: 'var(--success)' },
           { label: 'Avg Speed', value: '32 km/h', icon: <TrendingUp />, color: 'var(--accent)' },
         ].map((stat, i) => (
           <div key={i} className="glass" style={{ padding: '24px' }}>
              <div style={{ color: stat.color, marginBottom: '12px' }}>{stat.icon}</div>
              <h3 style={{ fontSize: '24px', fontWeight: '700' }}>{stat.value}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{stat.label}</p>
           </div>
         ))}
      </div>

      <div className="glass" style={{ padding: '24px' }}>
         <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Incident & Violation Logs</h3>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {SAFETY_ALERTS.map((alert) => (
               <div key={alert.id} style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr', 
                  alignItems: 'center', 
                  padding: '16px 24px', 
                  background: 'rgba(255,255,255,0.02)', 
                  borderRadius: '16px',
                  border: `1px solid ${alert.severity === 'Critical' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.05)'}`
               }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                     <div style={{ 
                        width: '32px', height: '32px', borderRadius: '8px', 
                        background: alert.severity === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                        display: 'flex', alignItems: 'center', justifyCenter: 'center'
                     }}>
                        <ShieldAlert size={18} color={alert.severity === 'Critical' ? 'var(--error)' : 'var(--warning)'} />
                     </div>
                     <span style={{ fontWeight: '700', fontSize: '14px' }}>{alert.vehicle}</span>
                  </div>
                  <div>
                     <p style={{ fontSize: '14px', fontWeight: '600' }}>{alert.type}</p>
                     <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Loc: {alert.location}</p>
                  </div>
                  <div>
                     <span style={{ 
                        fontSize: '11px', fontWeight: '700', padding: '4px 8px', borderRadius: '6px',
                        background: alert.severity === 'Critical' ? 'var(--error)' : 'var(--warning)',
                        color: 'white'
                     }}>{alert.severity.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{alert.time}</div>
                  <div style={{ textAlign: 'right' }}>
                     <button style={{ background: 'none', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', cursor: 'pointer' }}>
                        Investigate
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default SafetyManager;
