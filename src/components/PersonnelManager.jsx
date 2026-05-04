import React, { useState, useEffect } from 'react';
import { Users, Clock, MapPin, CheckCircle2, XCircle, MoreVertical, ShieldCheck, TrendingUp, Award, QrCode, RefreshCw, UserCheck, Timer, LogOut, AlertTriangle } from 'lucide-react';

const PERSONNEL_DATA = [
  { id: 'EMP-1234', name: 'Deni Apps', role: 'Operator HD', shiftStatus: 'ON DUTY', shift: 'Day Shift', clockIn: '08:00 AM', clockOut: '-', duration: '05h 12m', vehicle: 'HD785-07', productivity: '1,250 T', safety: 98 },
  { id: 'EMP-1235', name: 'Budi Santoso', role: 'Operator PC', shiftStatus: 'OFF DUTY', shift: 'Night Shift', clockIn: '08:15 PM', clockOut: '04:15 AM', duration: '08h 00m', vehicle: 'PC2000-12', productivity: '2,800 T', safety: 92 },
  { id: 'EMP-1236', name: 'Rian Pratama', role: 'Driver LV', shiftStatus: 'ON DUTY', shift: 'Day Shift', clockIn: '07:30 AM', clockOut: '-', duration: '11h 45m', vehicle: 'LV-092', productivity: '0 T', safety: 100, fatigue: true },
];

const RECENT_LOGS = [
  { name: 'Deni Apps', type: 'CLOCK IN', time: '08:00:12 AM', status: 'SUCCESS' },
  { name: 'Budi Santoso', type: 'CLOCK OUT', time: '04:15:45 AM', status: 'SUCCESS' },
  { name: 'Rian Pratama', type: 'CLOCK IN', time: '07:30:02 AM', status: 'SUCCESS' },
];

const PersonnelManager = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [qrToken, setQrToken] = useState('PPRO-8821-X92');
  const [timeLeft, setTimeLeft] = useState(10);

  // Dynamic QR Logic
  useEffect(() => {
    if (activeTab === 'kiosk') {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setQrToken(`PPRO-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.random() * 26)}${Math.floor(Math.random() * 100)}`);
            return 10;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [activeTab]);

  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Personnel & Fatigue Monitoring</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Track real-time operator shifts, work duration, and safety compliance.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
           <div className="glass" style={{ display: 'flex', padding: '4px', borderRadius: '12px' }}>
              <button onClick={() => setActiveTab('list')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '700', background: activeTab === 'list' ? 'var(--primary)' : 'transparent', color: 'white' }}>Employee Status</button>
              <button onClick={() => setActiveTab('kiosk')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '700', background: activeTab === 'kiosk' ? 'var(--primary)' : 'transparent', color: 'white' }}>Attendance Kiosk</button>
           </div>
        </div>
      </div>

      {activeTab === 'list' ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
            {[
              { label: 'Currently On-Shift', value: '18 Operators', icon: <UserCheck color="var(--success)" /> },
              { label: 'Off-Duty Today', value: '24 Operators', icon: <LogOut color="var(--text-secondary)" /> },
              { label: 'Avg. Shift Duration', value: '8.4 Hours', icon: <Timer color="var(--primary)" /> },
              { label: 'Fatigue Alerts', value: '2 High Risk', icon: <AlertTriangle color="var(--error)" /> },
            ].map((stat, i) => (
              <div key={i} className="glass" style={{ padding: '24px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '700', letterSpacing: '1px' }}>{stat.label.toUpperCase()}</span>
                    {stat.icon}
                 </div>
                 <h3 style={{ fontSize: '22px', fontWeight: '800' }}>{stat.value}</h3>
              </div>
            ))}
          </div>

          <div className="glass" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--glass-border)' }}>
                <tr>
                  <th style={{ padding: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>OPERATOR</th>
                  <th style={{ padding: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>CLOCK IN/OUT</th>
                  <th style={{ padding: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>DURATION</th>
                  <th style={{ padding: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>SHIFT STATUS</th>
                  <th style={{ padding: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>PRODUCTIVITY</th>
                  <th style={{ padding: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>SAFETY</th>
                </tr>
              </thead>
              <tbody>
                {PERSONNEL_DATA.map((p, i) => (
                  <tr key={p.id} style={{ borderBottom: i < PERSONNEL_DATA.length - 1 ? '1px solid var(--glass-border)' : 'none', background: p.fatigue ? 'rgba(239, 68, 68, 0.05)' : 'transparent' }}>
                    <td style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', overflow: 'hidden', background: 'var(--primary)' }}>
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.name}`} alt="avatar" />
                        </div>
                        <div>
                          <p style={{ fontSize: '14px', fontWeight: '700' }}>{p.name} {p.fatigue && <AlertTriangle size={14} color="var(--error)" style={{ marginLeft: '4px', display: 'inline' }} />}</p>
                          <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{p.vehicle}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '20px' }}>
                       <div style={{ fontSize: '13px' }}>
                          <span style={{ color: 'var(--success)' }}>{p.clockIn}</span>
                          <span style={{ color: 'var(--text-secondary)', margin: '0 8px' }}>→</span>
                          <span style={{ color: p.clockOut === '-' ? 'var(--text-secondary)' : 'var(--accent)' }}>{p.clockOut}</span>
                       </div>
                    </td>
                    <td style={{ padding: '20px' }}><span style={{ fontSize: '14px', fontWeight: '800', color: p.fatigue ? 'var(--error)' : 'white' }}>{p.duration}</span></td>
                    <td style={{ padding: '20px' }}>
                       <span style={{ fontSize: '10px', fontWeight: '900', color: p.shiftStatus === 'ON DUTY' ? 'var(--success)' : 'var(--text-secondary)', padding: '4px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)' }}>{p.shiftStatus}</span>
                    </td>
                    <td style={{ padding: '20px' }}><span style={{ fontSize: '14px', fontWeight: '700' }}>{p.productivity}</span></td>
                    <td style={{ padding: '20px' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                             <div style={{ width: `${p.safety}%`, height: '100%', background: 'var(--success)' }}></div>
                          </div>
                          <span style={{ fontSize: '12px', fontWeight: '700' }}>{p.safety}</span>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '32px', animation: 'fadeIn 0.5s ease' }}>
           {/* QR KIOSK */}
           <div className="glass" style={{ padding: '48px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Scan for Clock-In & Out</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '32px' }}>Use mobile app to start or end your shift.</p>
              <div style={{ width: '280px', height: '280px', background: 'white', padding: '20px', borderRadius: '24px', position: 'relative', marginBottom: '32px' }}>
                 <img src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrToken}&bgcolor=ffffff&color=0f172a`} alt="Attendance QR" style={{ width: '100%', height: '100%' }} />
                 <div style={{ position: 'absolute', inset: 0, border: '4px solid var(--primary)', borderRadius: '24px', pointerEvents: 'none' }}></div>
              </div>
              <div style={{ width: '300px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', fontWeight: '600' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>TOKEN REFRESH</span>
                    <span style={{ color: 'var(--primary)' }}>{timeLeft}s</span>
                 </div>
                 <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${(timeLeft / 10) * 100}%`, height: '100%', background: 'var(--primary)', transition: 'width 1s linear' }}></div>
                 </div>
              </div>
           </div>

           {/* LIVE FEED */}
           <div className="glass" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}><UserCheck color="var(--success)" size={20} /> Real-time Shift Log</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 {RECENT_LOGS.map((c, i) => (
                    <div key={i} className="glass" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                       <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: c.type === 'CLOCK IN' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {c.type === 'CLOCK IN' ? <CheckCircle2 size={24} color="var(--success)" /> : <LogOut size={24} color="var(--primary)" />}
                       </div>
                       <div style={{ flex: 1 }}>
                          <p style={{ fontSize: '14px', fontWeight: '700' }}>{c.name}</p>
                          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{c.type} • {c.time}</p>
                       </div>
                       <span style={{ fontSize: '10px', fontWeight: '900', color: 'var(--success)' }}>{c.status}</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default PersonnelManager;
