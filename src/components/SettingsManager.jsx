import React, { useState } from 'react';
import { Settings, Shield, Bell, Map, Users, Database, Save, Plus, Trash2, MapPin, AlertTriangle, Gauge, Lock, RefreshCw, Globe, Moon, Clock } from 'lucide-react';

const GEOFENCES_DATA = [
  { id: 'GF-001', name: 'PIT A - Excavation', type: 'Polygon', speedLimit: 20, alertOn: 'Entry & Exit', status: 'Active' },
  { id: 'GF-002', name: 'Blasting Zone North', type: 'Circle', speedLimit: 0, alertOn: 'Unauthorized Entry', status: 'Active' },
  { id: 'GF-003', name: 'Hauling Road KM 1-5', type: 'Polyline Buffer', speedLimit: 40, alertOn: 'Overspeed', status: 'Active' },
];

const ROLES_DATA = [
  { role: 'Super Admin', access: 'All Modules', users: 2 },
  { role: 'Operations Manager', access: 'Production, Map, Reports', users: 5 },
  { role: 'Dispatcher', access: 'Live Map, Alerts', users: 12 },
  { role: 'Maintenance', access: 'Vehicles, Fuel', users: 8 },
];

const SettingsManager = () => {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>System Configuration</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage site parameters, geofences, and security access.</p>
        </div>
        <button className="btn-primary" style={{ padding: '0 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
           <Save size={18} /> Save All Changes
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '32px' }}>
        {/* Sidebar Settings */}
        <div className="glass" style={{ padding: '12px', height: 'fit-content' }}>
          {[
            { id: 'general', label: 'General Info', icon: <Settings size={18} /> },
            { id: 'geofence', label: 'Geofence Manager', icon: <Map size={18} /> },
            { id: 'alerts', label: 'Alert Rules', icon: <Bell size={18} /> },
            { id: 'security', label: 'Security & Roles', icon: <Shield size={18} /> },
            { id: 'database', label: 'Data Sync', icon: <Database size={18} /> },
          ].map(item => (
            <div 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{ 
                padding: '14px 16px', borderRadius: '10px', cursor: 'pointer', marginBottom: '4px',
                display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', fontWeight: '600',
                background: activeTab === item.id ? 'var(--primary)' : 'transparent',
                color: activeTab === item.id ? 'white' : 'var(--text-secondary)'
              }}
            >
              {item.icon} {item.label}
            </div>
          ))}
        </div>

        {/* Content Settings */}
        <div className="glass" style={{ padding: '32px' }}>
          {activeTab === 'general' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.4s ease' }}>
               <section>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                     <Globe size={20} color="var(--primary)" /> Site Information
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                     <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>SITE NAME</label>
                        <input className="glass" type="text" defaultValue="North Kolaka Nickel Site" style={{ width: '100%', padding: '12px', color: 'white', border: '1px solid var(--glass-border)' }} />
                     </div>
                     <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>TIME ZONE</label>
                        <select className="glass" style={{ width: '100%', padding: '12px', color: 'white', border: '1px solid var(--glass-border)' }}>
                           <option>WITA (GMT+8)</option>
                           <option>WIB (GMT+7)</option>
                        </select>
                     </div>
                  </div>
               </section>

               <section>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                     <Moon size={20} color="var(--primary)" /> Appearance
                  </h3>
                  <div className="glass" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div>
                        <p style={{ fontWeight: '600', fontSize: '14px' }}>Premium Dark Mode</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Currently enforced for industrial dashboard aesthetic.</p>
                     </div>
                     <div style={{ width: '50px', height: '26px', background: 'var(--primary)', borderRadius: '13px', position: 'relative' }}>
                        <div style={{ position: 'absolute', right: '4px', top: '4px', width: '18px', height: '18px', background: 'white', borderRadius: '50%' }}></div>
                     </div>
                  </div>
               </section>
            </div>
          )}

          {activeTab === 'geofence' && (
            <div style={{ animation: 'fadeIn 0.4s ease' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Geofence Control Center</h3>
                  <button className="glass" style={{ padding: '8px 16px', fontSize: '12px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <Plus size={16} /> Draw New Zone
                  </button>
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {GEOFENCES_DATA.map((gf) => (
                    <div key={gf.id} className="glass" style={{ padding: '20px', background: 'rgba(255,255,255,0.02)' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{ display: 'flex', gap: '16px' }}>
                             <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <MapPin size={20} color="var(--primary)" />
                             </div>
                             <div>
                                <h4 style={{ fontSize: '16px', fontWeight: '700' }}>{gf.name}</h4>
                                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Type: {gf.type} • ID: {gf.id}</p>
                             </div>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                             <button className="glass" style={{ padding: '8px', color: 'white' }}><Gauge size={14} /></button>
                             <button className="glass" style={{ padding: '8px', color: 'var(--error)' }}><Trash2 size={14} /></button>
                          </div>
                       </div>
                       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                          <div><p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>SPEED LIMIT</p><span style={{ fontWeight: '700', color: gf.speedLimit === 0 ? 'var(--error)' : 'white' }}>{gf.speedLimit === 0 ? 'NO ENTRY' : `${gf.speedLimit} KM/H`}</span></div>
                          <div><p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>ALERT RULES</p><span style={{ fontWeight: '600', fontSize: '13px' }}>{gf.alertOn}</span></div>
                          <div style={{ textAlign: 'right' }}><p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>STATUS</p><span style={{ fontSize: '11px', fontWeight: '800', color: gf.status === 'Active' ? 'var(--success)' : 'var(--text-secondary)' }}>● {gf.status}</span></div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div style={{ animation: 'fadeIn 0.4s ease' }}>
               <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Global Alert Thresholds</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {[
                    { label: 'Maximum Fleet Speed', desc: 'Global limit before overspeed alert triggers.', val: '60', unit: 'KM/H', icon: <Gauge size={20} /> },
                    { label: 'Critical Fuel Level', desc: 'Trigger low fuel alert for maintenance team.', val: '15', unit: '%', icon: <DropletsIcon size={20} /> },
                    { label: 'Fatigue Limit', desc: 'Max continuous driving hours before alert.', val: '4', unit: 'Hours', icon: <Clock size={20} /> },
                  ].map((rule, i) => (
                    <div key={i} className="glass" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <div style={{ display: 'flex', gap: '16px' }}>
                          <div style={{ color: 'var(--primary)' }}>{rule.icon}</div>
                          <div>
                             <p style={{ fontWeight: '700', fontSize: '15px' }}>{rule.label}</p>
                             <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{rule.desc}</p>
                          </div>
                       </div>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <input type="number" defaultValue={rule.val} className="glass" style={{ width: '80px', padding: '10px', textAlign: 'center', color: 'white', border: '1px solid var(--glass-border)' }} />
                          <span style={{ fontSize: '12px', fontWeight: '600' }}>{rule.unit}</span>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div style={{ animation: 'fadeIn 0.4s ease' }}>
               <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Role-Based Access Control</h3>
               <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                     <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                        <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>ROLE NAME</th>
                        <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>MODULE ACCESS</th>
                        <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>ACTIVE USERS</th>
                        <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>ACTION</th>
                     </tr>
                  </thead>
                  <tbody>
                     {ROLES_DATA.map((r, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                           <td style={{ padding: '16px', fontWeight: '700' }}>{r.role}</td>
                           <td style={{ padding: '16px', fontSize: '13px' }}>{r.access}</td>
                           <td style={{ padding: '16px', fontSize: '13px' }}>{r.users} Users</td>
                           <td style={{ padding: '16px' }}><Lock size={16} color="var(--primary)" cursor="pointer" /></td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          )}

          {activeTab === 'database' && (
            <div style={{ textAlign: 'center', padding: '60px', animation: 'fadeIn 0.4s ease' }}>
               <RefreshCw size={48} color="var(--success)" style={{ marginBottom: '20px' }} className="spin" />
               <h3 style={{ fontSize: '20px', fontWeight: '700' }}>Cloud Data Sync</h3>
               <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Last successful sync: Today at 08:15 AM</p>
               <button className="glass" style={{ padding: '12px 32px', color: 'white', fontWeight: '600' }}>Force Manual Sync</button>
            </div>
          )}
        </div>
      </div>
      <style>{`
         @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
         .spin { animation: spin 4s linear infinite; }
      `}</style>
    </div>
  );
};

const DropletsIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16.3c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4Z"/><path d="M15.7 20.4c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4Z"/></svg>;

export default SettingsManager;
