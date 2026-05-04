import React, { useState } from 'react';
import { Truck, PencilLine, Trash2, ShieldAlert, History, Wrench, AlertTriangle, CheckCircle, FileText, Activity, Calendar, Download, Eye, Clock, User, Settings } from 'lucide-react';

const VEHICLES_DATA = [
  { id: 'HD785-07', type: 'Haul Truck', driver: 'Deni Apps', status: 'active', hm: '12,450', health: 92, nextService: '12,600', location: 'Pit A' },
  { id: 'PC2000-12', type: 'Excavator', driver: 'Budi Santoso', status: 'breakdown', hm: '8,200', health: 45, nextService: '8,250', location: 'Workshop' },
  { id: 'LV-042', type: 'Light Vehicle', driver: 'Rian Pratama', status: 'active', hm: '45,000', health: 88, nextService: '50,000', location: 'Pit B' },
  { id: 'DT-110', type: 'Dump Truck', driver: 'Siti Aminah', status: 'maintenance', hm: '15,600', health: 70, nextService: '15,750', location: 'Workshop' },
];

const COMPLIANCE_DATA = [
  { id: 'HD785-07', doc: 'SIA (Surat Izin Alat)', expiry: '2024-12-15', daysLeft: 125, status: 'valid' },
  { id: 'HD785-07', doc: 'Asuransi All Risk', expiry: '2024-06-20', daysLeft: 15, status: 'critical' },
  { id: 'PC2000-12', doc: 'SIA (Surat Izin Alat)', expiry: '2024-08-05', daysLeft: 42, status: 'warning' },
  { id: 'LV-042', doc: 'Pajak STNK', expiry: '2025-01-10', daysLeft: 210, status: 'valid' },
  { id: 'LV-042', doc: 'KIR', expiry: '2024-06-05', daysLeft: 10, status: 'critical' },
];

const WORKSHOP_QUEUE = [
  { id: 'PC2000-12', wo: 'WO-2024-001', job: 'Hydraulic Cylinder Leak', mechanic: 'Agus Teknik', priority: 'High', progress: 35, est: 'Today, 04:00 PM', parts: 'Available' },
  { id: 'DT-110', wo: 'WO-2024-002', job: 'Periodic Service 500H', mechanic: 'Bambang S.', priority: 'Medium', progress: 80, est: 'Today, 11:30 AM', parts: 'Ready' },
  { id: 'HD785-09', wo: 'WO-2024-005', job: 'Transmission Overhaul', mechanic: 'Eko Workshop', priority: 'High', progress: 10, est: 'May 06, 2024', parts: 'Waiting Parts' },
];

const VehicleManager = () => {
  const [activeTab, setActiveTab] = useState('fleet');

  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Asset & Fleet Management</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage vehicle health, maintenance schedules, and document compliance.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
           <button className="glass" style={{ padding: '0 20px', display: 'flex', alignItems: 'center', gap: '8px', color: 'white' }}>
              <Download size={18} /> Export Data
           </button>
           <button className="btn-primary" style={{ padding: '0 24px' }}>+ Add New Asset</button>
        </div>
      </div>

      {/* Internal Tabs */}
      <div style={{ display: 'flex', gap: '32px', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)' }}>
         {['fleet', 'maintenance', 'compliance'].map(t => (
            <div 
              key={t}
              onClick={() => setActiveTab(t)}
              style={{ 
                padding: '12px 0', cursor: 'pointer', fontSize: '14px', fontWeight: '600',
                color: activeTab === t ? 'var(--primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === t ? '2px solid var(--primary)' : '2px solid transparent',
                textTransform: 'capitalize'
              }}
            >
               {t} 
               {t === 'maintenance' && <span style={{ background: 'var(--error)', color: 'white', fontSize: '10px', padding: '2px 6px', borderRadius: '10px', marginLeft: '6px' }}>3</span>}
               {t === 'compliance' && <span style={{ background: 'var(--warning)', color: 'black', fontSize: '10px', padding: '2px 6px', borderRadius: '10px', marginLeft: '6px' }}>3</span>}
            </div>
         ))}
      </div>

      {activeTab === 'fleet' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
             {[
               { label: 'Operational', value: '38', color: 'var(--success)', icon: <CheckCircle /> },
               { label: 'Breakdown', value: '2', color: 'var(--error)', icon: <AlertTriangle /> },
               { label: 'In Maintenance', value: '2', color: 'var(--warning)', icon: <Wrench /> },
               { label: 'Avg Health', value: '84%', color: 'var(--primary)', icon: <Activity /> },
             ].map((s, i) => (
               <div key={i} className="glass" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ color: s.color }}>{s.icon}</div>
                  <div>
                     <h4 style={{ fontSize: '20px', fontWeight: '800' }}>{s.value}</h4>
                     <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{s.label}</p>
                  </div>
               </div>
             ))}
          </div>

          <div className="glass" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--glass-border)' }}>
                <tr>
                  <th style={{ padding: '20px', textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>UNIT ID</th>
                  <th style={{ padding: '20px', textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>LOCATION</th>
                  <th style={{ padding: '20px', textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>HM / ODO</th>
                  <th style={{ padding: '20px', textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>HEALTH</th>
                  <th style={{ padding: '20px', textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>STATUS</th>
                  <th style={{ padding: '20px', textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {VEHICLES_DATA.map((v, i) => (
                  <tr key={v.id} style={{ borderBottom: i < VEHICLES_DATA.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                    <td style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Truck size={18} color="var(--primary)" />
                        </div>
                        <div>
                           <span style={{ fontWeight: '700' }}>{v.id}</span>
                           <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{v.type}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '20px', fontSize: '14px' }}>{v.location}</td>
                    <td style={{ padding: '20px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700' }}>{v.hm} Hrs</span>
                      <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Next: {v.nextService}</p>
                    </td>
                    <td style={{ padding: '20px' }}>
                       <div style={{ width: '120px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
                             <span>Condition</span>
                             <span style={{ color: v.health < 60 ? 'var(--error)' : 'var(--success)' }}>{v.health}%</span>
                          </div>
                          <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                             <div style={{ width: `${v.health}%`, height: '100%', background: v.health < 60 ? 'var(--error)' : 'var(--success)' }}></div>
                          </div>
                       </div>
                    </td>
                    <td style={{ padding: '20px' }}>
                      <div style={{ 
                        display: 'inline-flex', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '700',
                        background: v.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : v.status === 'breakdown' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                        color: v.status === 'active' ? 'var(--success)' : v.status === 'breakdown' ? 'var(--error)' : v.status === 'maintenance' ? 'var(--warning)' : 'var(--warning)'
                      }}>
                        {v.status.toUpperCase()}
                      </div>
                    </td>
                    <td style={{ padding: '20px' }}>
                       <div style={{ display: 'flex', gap: '10px' }}>
                          <button className="glass" title="History" style={{ padding: '8px', borderRadius: '8px', color: 'white' }}><History size={16} /></button>
                          <button className="glass" title="Service" style={{ padding: '8px', borderRadius: '8px', color: 'white' }}><Wrench size={16} /></button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'maintenance' && (
        <div className="glass" style={{ padding: '24px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Workshop Active Queue</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                 <div className="glass" style={{ padding: '8px 16px', fontSize: '12px', color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertTriangle size={14} /> 2 Urgent Repairs
                 </div>
              </div>
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {WORKSHOP_QUEUE.map((item, i) => (
                 <div key={i} className="glass" style={{ padding: '20px', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 2fr 1.5fr 1fr', gap: '20px', alignItems: 'center' }}>
                       <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                             <span style={{ fontSize: '16px', fontWeight: '800' }}>{item.id}</span>
                             <span style={{ fontSize: '10px', padding: '2px 6px', background: 'var(--primary)', borderRadius: '4px', color: 'white' }}>{item.wo}</span>
                          </div>
                          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.job}</p>
                       </div>
                       
                       <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '6px' }}>
                             <span style={{ color: 'var(--text-secondary)' }}>Repair Progress</span>
                             <span>{item.progress}%</span>
                          </div>
                          <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                             <div style={{ width: `${item.progress}%`, height: '100%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}></div>
                          </div>
                       </div>

                       <div style={{ fontSize: '13px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                             <User size={14} color="var(--text-secondary)" />
                             <span>{item.mechanic}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <Clock size={14} color="var(--text-secondary)" />
                             <span>EST: {item.est}</span>
                          </div>
                       </div>

                       <div style={{ textAlign: 'right' }}>
                          <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>PARTS STATUS</p>
                          <span style={{ 
                             fontSize: '12px', fontWeight: '700', 
                             color: item.parts === 'Available' || item.parts === 'Ready' ? 'var(--success)' : 'var(--warning)'
                          }}>
                             {item.parts}
                          </span>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'compliance' && (
        <div className="glass" style={{ padding: '24px' }}>
           <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Document Expiry Tracking</h3>
           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                 <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>UNIT ID</th>
                    <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>DOCUMENT TYPE</th>
                    <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>EXPIRY DATE</th>
                    <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>TIME REMAINING</th>
                    <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>STATUS</th>
                    <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)', fontSize: '13px' }}>ACTION</th>
                 </tr>
              </thead>
              <tbody>
                 {COMPLIANCE_DATA.map((doc, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                       <td style={{ padding: '16px', fontWeight: '700' }}>{doc.id}</td>
                       <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                             <FileText size={16} color="var(--primary)" />
                             <span style={{ fontSize: '14px' }}>{doc.doc}</span>
                          </div>
                       </td>
                       <td style={{ padding: '16px', fontSize: '14px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <Calendar size={14} color="var(--text-secondary)" />
                             {doc.expiry}
                          </div>
                       </td>
                       <td style={{ padding: '16px' }}>
                          <span style={{ 
                             fontSize: '13px', fontWeight: '600', 
                             color: doc.status === 'critical' ? 'var(--error)' : doc.status === 'warning' ? 'var(--warning)' : 'var(--success)'
                          }}>
                             {doc.daysLeft} Days
                          </span>
                       </td>
                       <td style={{ padding: '16px' }}>
                          <span style={{ 
                             fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '6px',
                             background: doc.status === 'critical' ? 'rgba(239, 68, 68, 0.1)' : doc.status === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                             color: doc.status === 'critical' ? 'var(--error)' : doc.status === 'warning' ? 'var(--warning)' : 'var(--success)'
                          }}>
                             {doc.status.toUpperCase()}
                          </span>
                       </td>
                       <td style={{ padding: '16px' }}>
                          <button className="glass" style={{ padding: '8px', borderRadius: '8px', color: 'white' }}><Eye size={16} /></button>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      )}
    </div>
  );
};

export default VehicleManager;
