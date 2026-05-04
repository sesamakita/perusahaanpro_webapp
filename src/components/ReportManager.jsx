import React, { useState } from 'react';
import { FileText, Download, Filter, Calendar, BarChart2, Activity, TrendingUp, ArrowUpRight, ArrowDownRight, Plus, CheckCircle, Clock, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const REPORT_HISTORY = [
  { id: 'REP-001', name: 'Daily Productivity Report', date: '2024-05-01', type: 'Excel', size: '1.2 MB', status: 'Ready' },
  { id: 'REP-002', name: 'Fleet Fuel Consumption', date: '2024-05-01', type: 'PDF', size: '3.5 MB', status: 'Ready' },
  { id: 'REP-003', name: 'Operator Safety Scorecard', date: '2024-04-30', type: 'PDF', size: '2.1 MB', status: 'Archived' },
  { id: 'REP-004', name: 'Maintenance Cost Analysis', date: '2024-04-28', type: 'Excel', size: '4.8 MB', status: 'Ready' },
  { id: 'REP-005', name: 'Weekly Production Summary', date: '2024-05-02', type: 'PDF', size: '0.8 MB', status: 'Processing' },
];

const TREND_DATA = [
  { day: '01 May', production: 12000, fuel: 8500 },
  { day: '02 May', production: 15600, fuel: 9200 },
  { day: '03 May', production: 14800, fuel: 8800 },
  { day: '04 May', production: 17200, fuel: 10500 },
  { day: '05 May', production: 16100, fuel: 9800 },
  { day: '06 May', production: 15900, fuel: 9400 },
  { day: '07 May', production: 18500, fuel: 11200 },
];

const ReportManager = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [showGenerator, setShowGenerator] = useState(false);

  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Operational Reports & Analytics</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Deep-dive into fleet performance, production trends, and cost efficiency.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
           <button 
             className="btn-primary" 
             onClick={() => setShowGenerator(true)}
             style={{ padding: '0 20px', display: 'flex', alignItems: 'center', gap: '8px' }}
           >
              <Plus size={18} /> Generate New Report
           </button>
           <div className="glass" style={{ display: 'flex', borderRadius: '12px', padding: '4px', background: 'rgba(255,255,255,0.05)' }}>
              <button 
                onClick={() => setActiveTab('analytics')}
                style={{ 
                  padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '700',
                  background: activeTab === 'analytics' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'analytics' ? 'white' : 'var(--text-secondary)',
                  transition: 'all 0.3s ease'
                }}
              >Visual Analytics</button>
              <button 
                onClick={() => setActiveTab('logs')}
                style={{ 
                  padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '700',
                  background: activeTab === 'logs' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'logs' ? 'white' : 'var(--text-secondary)',
                  transition: 'all 0.3s ease'
                }}
              >Report Logs</button>
           </div>
        </div>
      </div>

      {activeTab === 'analytics' ? (
        <div style={{ animation: 'fadeIn 0.4s ease' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
             {[
               { label: 'Weekly Production', value: '112,500 T', trend: '+5.2%', icon: <TrendingUp color="var(--success)" /> },
               { label: 'Avg Fuel Economy', value: '0.85 L/T', trend: '-2.1%', icon: <Activity color="var(--primary)" /> },
               { label: 'Machine Availability', value: '94.2%', trend: '+0.5%', icon: <BarChart2 color="var(--accent)" /> },
               { label: 'Safety Violations', value: '24', trend: '-15%', icon: <FileText color="var(--error)" /> },
             ].map((s, i) => (
               <div key={i} className="glass" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                     <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>{s.icon}</div>
                     <span style={{ fontSize: '11px', fontWeight: '800', color: s.trend.includes('+') ? 'var(--success)' : 'var(--error)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {s.trend.includes('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {s.trend}
                     </span>
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '4px' }}>{s.value}</h3>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{s.label}</p>
               </div>
             ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '24px' }}>
             <div className="glass" style={{ padding: '24px', height: '450px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Production vs Fuel Trend (Weekly)</h3>
                <div style={{ height: '350px' }}>
                   <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={TREND_DATA}>
                         <defs>
                            <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/><stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/></linearGradient>
                            <linearGradient id="colorFuel" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/><stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/></linearGradient>
                         </defs>
                         <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                         <XAxis dataKey="day" stroke="var(--text-secondary)" fontSize={12} />
                         <YAxis stroke="var(--text-secondary)" fontSize={12} />
                         <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid var(--glass-border)', borderRadius: '12px' }} />
                         <Area type="monotone" dataKey="production" stroke="var(--primary)" fillOpacity={1} fill="url(#colorProd)" name="Tonnes Moved" strokeWidth={3} />
                         <Area type="monotone" dataKey="fuel" stroke="var(--accent)" fillOpacity={1} fill="url(#colorFuel)" name="Fuel Used (L)" strokeWidth={3} />
                      </AreaChart>
                   </ResponsiveContainer>
                </div>
             </div>

             <div className="glass" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Quick Stats Comparison</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[
                     { label: 'Production vs Target', val: '92%', icon: <TrendingUp size={16} /> },
                     { label: 'Fleet Availability', val: '94.2%', icon: <Activity size={16} /> },
                     { label: 'Fuel Consumption/Ton', val: '0.85 L', icon: <DropletsIcon size={16} /> },
                     { label: 'Safety Compliance', val: '98.5%', icon: <ShieldCheck size={16} /> },
                   ].map((item, i) => (
                     <div key={i} className="glass" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                           <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                           <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.label}</span>
                        </div>
                        <span style={{ fontWeight: '800', fontSize: '16px' }}>{item.val}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      ) : (
        <div className="glass" style={{ padding: '24px', animation: 'fadeIn 0.4s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Recent Report History</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                 <div className="glass" style={{ padding: '8px 12px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={14} /> Filter Date</div>
              </div>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <th style={{ padding: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>REPORT NAME</th>
                    <th style={{ padding: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>DATE</th>
                    <th style={{ padding: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>FORMAT</th>
                    <th style={{ padding: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>STATUS</th>
                    <th style={{ padding: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {REPORT_HISTORY.map((rep, i) => (
                    <tr key={rep.id} style={{ borderBottom: i < REPORT_HISTORY.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                      <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                               <FileText size={16} color="var(--primary)" />
                            </div>
                            <span style={{ fontSize: '14px', fontWeight: '600' }}>{rep.name}</span>
                          </div>
                      </td>
                      <td style={{ padding: '16px', fontSize: '14px' }}>{rep.date}</td>
                      <td style={{ padding: '16px' }}>
                          <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', fontSize: '11px', fontWeight: '700' }}>{rep.type}</span>
                      </td>
                      <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             {rep.status === 'Processing' ? <Clock size={14} color="var(--warning)" /> : <CheckCircle size={14} color="var(--success)" />}
                             <span style={{ fontSize: '12px', color: rep.status === 'Ready' ? 'white' : 'var(--text-secondary)' }}>{rep.status}</span>
                          </div>
                      </td>
                      <td style={{ padding: '16px' }}>
                          {rep.status === 'Ready' && <Download size={18} color="var(--primary)" cursor="pointer" />}
                      </td>
                    </tr>
                ))}
              </tbody>
          </table>
        </div>
      )}

      {/* Report Generator Modal (Simulated) */}
      {showGenerator && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <div className="glass" style={{ width: '500px', padding: '40px', background: 'rgba(15, 23, 42, 0.95)' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>Generate Custom Report</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                 <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>REPORT CATEGORY</label>
                    <select className="glass" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
                       <option>Production & Payload</option>
                       <option>Fuel Consumption</option>
                       <option>Operator Safety Scorecard</option>
                       <option>Maintenance History</option>
                    </select>
                 </div>
                 
                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                       <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>START DATE</label>
                       <input type="date" className="glass" style={{ width: '100%', padding: '12px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                    </div>
                    <div>
                       <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>END DATE</label>
                       <input type="date" className="glass" style={{ width: '100%', padding: '12px', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                    </div>
                 </div>

                 <div>
                    <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>FILE FORMAT</label>
                    <div style={{ display: 'flex', gap: '12px' }}>
                       <div className="glass" style={{ flex: 1, padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', border: '1px solid var(--primary)' }}>
                          <FileText size={18} color="var(--primary)" /> PDF
                       </div>
                       <div className="glass" style={{ flex: 1, padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                          <FileSpreadsheet size={18} color="var(--success)" /> Excel
                       </div>
                    </div>
                 </div>

                 <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                    <button onClick={() => setShowGenerator(false)} className="glass" style={{ flex: 1, padding: '14px', color: 'white', cursor: 'pointer' }}>Cancel</button>
                    <button onClick={() => setShowGenerator(false)} className="btn-primary" style={{ flex: 1, padding: '14px' }}>Request Report</button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

const DropletsIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16.3c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4Z"/><path d="M15.7 20.4c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4Z"/></svg>;

export default ReportManager;
