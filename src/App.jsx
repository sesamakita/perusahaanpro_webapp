import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Truck, Users, Map as MapIcon, BarChart3, Settings, Bell, Search, 
  AlertTriangle, ChevronRight, LogOut, MoreVertical, Activity, Filter, Lock, 
  Droplets, Package, ShieldAlert, RotateCcw, Target, TrendingUp, Zap, Clock, Navigation, X, Info, CheckCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

import FleetMap from './components/FleetMap';
import VehicleManager from './components/VehicleManager';
import PersonnelManager from './components/PersonnelManager';
import ReportManager from './components/ReportManager';
import SettingsManager from './components/SettingsManager';
import FuelManager from './components/FuelManager';
import ProductionManager from './components/ProductionManager';
import SafetyManager from './components/SafetyManager';
import HistoryPlayback from './components/HistoryPlayback';
import LoginPage from './components/LoginPage';

// --- ENRICHED MOCK DATA ---
const VEHICLE_STATS = [
  { name: 'Mon', km: 2400 }, { name: 'Tue', km: 1398 }, { name: 'Wed', km: 9800 },
  { name: 'Thu', km: 3908 }, { name: 'Fri', km: 4800 }, { name: 'Sat', km: 3800 }, { name: 'Sun', km: 4300 },
];

const INITIAL_VEHICLES = [
  { id: 'HD785-07', type: 'Haul Truck', driver: 'Deni Apps', status: 'active', lat: -1.8923, lng: 121.4567, speed: 45, heading: 90 },
  { id: 'PC2000-12', type: 'Excavator', driver: 'Budi Santoso', status: 'active', lat: -1.8950, lng: 121.4590, speed: 12, heading: 180 },
  { id: 'LV-042', type: 'Light Vehicle', driver: 'Rian Pratama', status: 'active', lat: -1.8900, lng: 121.4530, speed: 60, heading: 270 },
  { id: 'DT-110', type: 'Dump Truck', driver: 'Siti Aminah', status: 'warning', lat: -1.8980, lng: 121.4550, speed: 35, heading: 45 },
  { id: 'HD785-09', type: 'Haul Truck', driver: 'Agus Teknik', status: 'active', lat: -1.8910, lng: 121.4580, speed: 40, heading: 120 },
  { id: 'PC1250-05', type: 'Excavator', driver: 'Eko Workshop', status: 'maintenance', lat: -1.8970, lng: 121.4600, speed: 0, heading: 0 },
  { id: 'D155-A', type: 'Dozer', driver: 'Andi Jaya', status: 'active', lat: -1.8940, lng: 121.4540, speed: 8, heading: 300 },
  { id: 'GD825-A1', type: 'Grader', driver: 'M. Yusuf', status: 'active', lat: -1.8935, lng: 121.4575, speed: 15, heading: 90 },
  { id: 'LV-055', type: 'Light Vehicle', driver: 'Fitriani', status: 'active', lat: -1.8890, lng: 121.4520, speed: 55, heading: 180 },
  { id: 'WT-01', type: 'Water Truck', driver: 'Sahrul', status: 'active', lat: -1.8960, lng: 121.4595, speed: 25, heading: 45 },
];

const ALERTS_DATA = [
  { id: 1, type: 'critical', title: 'Overspeed Detected', unit: 'HD785-07', desc: 'Unit travelling at 85km/h in 40km/h zone.', time: '2 mins ago' },
  { id: 2, type: 'warning', title: 'Low Fuel Alert', unit: 'PC2000-12', desc: 'Fuel level below 15%. Refill scheduled.', time: '15 mins ago' },
  { id: 3, type: 'critical', title: 'Geofence Breach', unit: 'LV-042', desc: 'Unit entered unauthorized Blasting Zone.', time: '45 mins ago' },
  { id: 4, type: 'info', title: 'Shift Change', unit: 'Crew A', desc: 'Day shift started for Pit A operations.', time: '1 hour ago' },
  { id: 5, type: 'success', title: 'Maintenance Done', unit: 'DT-110', desc: 'Periodic service 500H completed.', time: '3 hours ago' },
  { id: 6, type: 'warning', title: 'Engine Temperature', unit: 'D155-A', desc: 'Coolant temperature rising above normal.', time: '4 hours ago' },
  { id: 7, type: 'info', title: 'Fuel Refill Success', unit: 'HD785-09', desc: '250 Liters refilled at Fuel Station B.', time: '5 hours ago' },
  { id: 8, type: 'critical', title: 'Unscheduled Stop', unit: 'PC1250-05', desc: 'Unit stopped in production area for 30m.', time: '6 hours ago' },
];

const ROLES = {
  SUPER_ADMIN: { label: 'Super Admin', access: ['dashboard', 'map', 'history', 'safety', 'vehicles', 'fuel', 'production', 'employees', 'reports', 'settings'] },
  MANAGER: { label: 'Operations Manager', access: ['dashboard', 'map', 'history', 'production', 'fuel', 'reports', 'safety'] },
  DISPATCHER: { label: 'Dispatcher', access: ['dashboard', 'map', 'safety'] },
  MAINTENANCE: { label: 'Maintenance Team', access: ['dashboard', 'vehicles', 'fuel'] }
};

const Sidebar = ({ activeTab, setActiveTab, userRole, onLogout }) => {
  const allMenuItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { id: 'map', icon: <MapIcon size={20} />, label: 'Live Fleet Map' },
    { id: 'history', icon: <RotateCcw size={20} />, label: 'Trace Playback' },
    { id: 'safety', icon: <ShieldAlert size={20} />, label: 'Safety & K3' },
    { id: 'production', icon: <Package size={20} />, label: 'Production' },
    { id: 'fuel', icon: <Droplets size={20} />, label: 'Fuel' },
    { id: 'vehicles', icon: <Truck size={20} />, label: 'Vehicles' },
    { id: 'employees', icon: <Users size={20} />, label: 'Personnel' },
    { id: 'reports', icon: <BarChart3 size={20} />, label: 'Reports' },
  ];

  const allowedMenu = allMenuItems.filter(item => ROLES[userRole].access.includes(item.id));

  return (
    <div className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px', padding: '0 16px' }}>
        <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Activity color="white" size={24} />
        </div>
        <h1 style={{ fontSize: '20px', fontWeight: '700' }}>Perusahaan<span style={{ color: 'var(--primary)' }}>Pro</span></h1>
      </div>

      <nav style={{ flex: 1, overflowY: 'auto' }}>
        {allowedMenu.map((item) => (
          <div key={item.id} className={`nav-item ${activeTab === item.id ? 'active' : ''}`} onClick={() => setActiveTab(item.id)}>
            {item.icon}
            <span style={{ fontWeight: '500' }}>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ paddingTop: '24px', borderTop: '1px solid var(--glass-border)', marginTop: 'auto' }}>
        {ROLES[userRole].access.includes('settings') && (
          <div className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
            <Settings size={20} />
            <span>Settings</span>
          </div>
        )}
        <div className="nav-item" style={{ color: 'var(--error)' }} onClick={onLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
};

const Header = ({ userRole, onOpenNotifications }) => (
  <div style={{ 
    height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px',
    borderBottom: '1px solid var(--glass-border)', background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(10px)',
    position: 'sticky', top: 0, zIndex: 150
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '10px 20px', borderRadius: '12px', width: '300px' }}>
        <Search size={18} color="var(--text-secondary)" />
        <input type="text" placeholder="Search..." style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%' }} />
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <div className="glass" style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
        <Filter size={16} color="var(--text-secondary)" />
        <span style={{ fontSize: '12px', fontWeight: '600' }}>Filter Site</span>
      </div>
      <div style={{ position: 'relative', cursor: 'pointer' }} onClick={onOpenNotifications}>
        <Bell size={22} color="var(--text-secondary)" />
        <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '18px', height: '18px', background: 'var(--error)', borderRadius: '50%', border: '2px solid var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '800', color: 'white' }}>8</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '1px solid var(--glass-border)', paddingLeft: '24px' }}>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '14px', fontWeight: '600' }}>{ROLES[userRole].label}</p>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Deni Apps Admin</p>
        </div>
        <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '2px' }}>
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userRole}`} alt="avatar" style={{ width: '100%', height: '100%', borderRadius: '10px' }} />
        </div>
      </div>
    </div>
  </div>
);

const NotificationDrawer = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', zIndex: 1000 }} />}
      
      {/* Drawer */}
      <div className="glass" style={{ 
        position: 'fixed', top: 0, right: isOpen ? 0 : '-450px', width: '450px', height: '100vh', 
        zIndex: 1001, transition: 'right 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
        borderLeft: '1px solid var(--glass-border)', background: 'rgba(15, 23, 42, 0.95)',
        display: 'flex', flexDirection: 'column'
      }}>
        <div style={{ padding: '32px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div>
              <h3 style={{ fontSize: '20px', fontWeight: '700' }}>Fleet Alerts</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Live operational monitoring & incidents</p>
           </div>
           <button onClick={onClose} className="glass" style={{ padding: '8px', borderRadius: '8px', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
           {ALERTS_DATA.map((alert) => (
             <div key={alert.id} className="glass" style={{ 
                padding: '20px', marginBottom: '16px', borderLeft: `4px solid ${
                  alert.type === 'critical' ? 'var(--error)' : 
                  alert.type === 'warning' ? 'var(--warning)' : 
                  alert.type === 'success' ? 'var(--success)' : 'var(--primary)'
                }`
             }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {alert.type === 'critical' && <AlertTriangle size={16} color="var(--error)" />}
                      {alert.type === 'warning' && <AlertTriangle size={16} color="var(--warning)" />}
                      {alert.type === 'info' && <Info size={16} color="var(--primary)" />}
                      {alert.type === 'success' && <CheckCircle size={16} color="var(--success)" />}
                      <span style={{ fontSize: '11px', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>{alert.type}</span>
                   </div>
                   <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{alert.time}</span>
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{alert.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '12px' }}>
                   <strong>Unit {alert.unit}:</strong> {alert.desc}
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                   <button className="glass" style={{ padding: '6px 12px', fontSize: '11px', color: 'white', cursor: 'pointer' }}>View Details</button>
                   {alert.type === 'critical' && <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px', cursor: 'pointer', background: 'var(--error)' }}>Acknowledge</button>}
                </div>
             </div>
           ))}
        </div>

        <div style={{ padding: '24px', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
           <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>View All Incident History</button>
        </div>
      </div>
    </>
  );
};

const RoleBasedOverview = ({ userRole }) => {
  if (userRole === 'MANAGER') {
    return (
      <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Operations Insights</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
           <div className="glass" style={{ padding: '24px' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>PRODUCTION ACHIEVEMENT</p>
              <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '8px 0' }}>88.4%</h3>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                 <div style={{ width: '88%', height: '100%', background: 'var(--primary)' }}></div>
              </div>
           </div>
           <div className="glass" style={{ padding: '24px' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>FUEL EFFICIENCY INDEX</p>
              <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '8px 0' }}>0.92</h3>
              <p style={{ fontSize: '11px', color: 'var(--success)' }}>+4% from last week</p>
           </div>
           <div className="glass" style={{ padding: '24px' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>TOTAL RITASI (TODAY)</p>
              <h3 style={{ fontSize: '28px', fontWeight: '700', margin: '8px 0' }}>458</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Target: 500 Rits</p>
           </div>
        </div>
        <div className="glass" style={{ padding: '24px', height: '400px' }}>
           <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Production vs Target (Daily Tonnes)</h3>
           <ResponsiveContainer width="100%" height="90%">
              <BarChart data={VEHICLE_STATS}>
                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                 <XAxis dataKey="name" stroke="var(--text-secondary)" />
                 <Tooltip contentStyle={{ background: '#0f172a' }} />
                 <Bar dataKey="km" fill="var(--primary)" />
              </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (userRole === 'DISPATCHER') {
    return (
      <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Dispatcher Control Center</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
           <div className="glass" style={{ padding: '24px', height: '500px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Live Fleet Status</h3>
              <FleetMap vehicles={INITIAL_VEHICLES} />
           </div>
           <div className="glass" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Live Queue & Alerts</h3>
              {[
                { title: 'Overspeed', unit: 'HD-07', loc: 'KM 4' },
                { title: 'Idle > 15m', unit: 'PC-12', loc: 'Pit B' },
                { title: 'Geofence Exit', unit: 'LV-42', loc: 'South' },
              ].map((a, i) => (
                <div key={i} style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '12px', marginBottom: '12px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
                   <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--error)' }}>{a.title}: {a.unit}</p>
                   <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{a.loc} • Just now</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    );
  }

  if (userRole === 'MAINTENANCE') {
    return (
      <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Maintenance & Asset Health</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
           {[
             { label: 'Units in Shop', value: '4', icon: <TrendingUp />, color: 'var(--error)' },
             { label: 'Upcoming Service', value: '8', icon: <Clock />, color: 'var(--warning)' },
             { label: 'Avg Fuel Level', value: '62%', icon: <Droplets />, color: 'var(--primary)' },
             { label: 'MTBF (Avg)', value: '142 Hrs', icon: <Zap />, color: 'var(--success)' },
           ].map((s, i) => (
             <div key={i} className="glass" style={{ padding: '24px' }}>
                <div style={{ color: s.color, marginBottom: '12px' }}>{s.icon}</div>
                <h3 style={{ fontSize: '24px', fontWeight: '700' }}>{s.value}</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{s.label}</p>
             </div>
           ))}
        </div>
        <div className="glass" style={{ padding: '24px' }}>
           <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Service Schedule</h3>
           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr style={{ borderBottom: '1px solid var(--glass-border)' }}><th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>UNIT</th><th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>SERVICE TYPE</th><th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-secondary)' }}>STATUS</th></tr></thead>
              <tbody>
                 {[{u: 'HD-07', t: '500H Service', s: 'Urgent'}, {u: 'PC-12', t: 'Oil Change', s: 'Scheduled'}].map((r, i) => (
                   <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                      <td style={{ padding: '12px', fontWeight: '600' }}>{r.u}</td><td style={{ padding: '12px' }}>{r.t}</td><td style={{ padding: '12px' }}><span style={{ color: r.s === 'Urgent' ? 'var(--error)' : 'var(--warning)' }}>{r.s}</span></td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>
    );
  }

  // Default SUPER_ADMIN Overview
  return (
    <div style={{ padding: '32px', animation: 'fadeIn 0.5s ease' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Enterprise Overview</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
        {[
          { label: 'Total Fleet', value: '42', icon: <Truck />, color: 'var(--primary)' },
          { label: 'Production Today', value: '15,600 T', icon: <Package />, color: 'var(--accent)' },
          { label: 'Safety Violations', value: '12', icon: <ShieldAlert />, color: 'var(--error)' },
          { label: 'Fuel Stocks', value: '45.2K L', icon: <Droplets />, color: 'var(--warning)' },
        ].map((stat, i) => (
          <div key={i} className="glass card-stat">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ color: stat.color }}>{stat.icon}</div>
              <MoreVertical size={16} color="var(--text-secondary)" />
            </div>
            <h3 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>{stat.value}</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass" style={{ padding: '24px', height: '400px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Production Utilization (Weekly)</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={VEHICLE_STATS}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '12px' }} itemStyle={{ color: 'white' }} />
              <Bar dataKey="km" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Critical Safety Alerts</h3>
          {[
            { title: 'Overspeed Alert', time: '10 min ago', vehicle: 'HD785-07', type: 'error' },
            { title: 'Geofence Exit', time: '25 min ago', vehicle: 'LV-042', type: 'warning' },
            { title: 'Fuel Leak Detected', time: '1 hour ago', vehicle: 'PC2000-12', type: 'error' },
          ].map((alert, i) => (
            <div key={i} style={{ display: 'flex', gap: '16px', padding: '16px 0', borderBottom: i < 3 ? '1px solid var(--glass-border)' : 'none' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: alert.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertTriangle size={18} color={alert.type === 'error' ? 'var(--error)' : 'var(--warning)'} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '14px', fontWeight: '600' }}>{alert.title}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Vehicle: {alert.vehicle} • {alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LiveMapPage = ({ vehicles }) => {
  const [selectedUnitId, setSelectedUnitId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVehicles = vehicles.filter(v => 
    v.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ height: 'calc(100vh - 80px)', display: 'flex', overflow: 'hidden' }}>
      <div className="glass" style={{ width: '300px', borderRight: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)' }}>
           <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Search size={14} color="var(--text-secondary)" />
              <input type="text" placeholder="Search Unit..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '12px', outline: 'none' }} />
           </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
           {filteredVehicles.map(v => (
             <div key={v.id} onClick={() => setSelectedUnitId(v.id)} style={{ padding: '16px', borderRadius: '12px', marginBottom: '8px', cursor: 'pointer', background: selectedUnitId === v.id ? 'rgba(37, 99, 235, 0.1)' : 'rgba(255,255,255,0.02)', border: `1px solid ${selectedUnitId === v.id ? 'var(--primary)' : 'transparent'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                   <span style={{ fontWeight: '700', fontSize: '14px' }}>{v.id}</span>
                   <Navigation size={14} style={{ transform: `rotate(${v.heading}deg)`, color: 'var(--primary)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)' }}>
                   <span>{v.type} • {v.speed} km/h</span>
                   <span style={{ color: v.status === 'warning' ? 'var(--warning)' : v.status === 'maintenance' ? 'var(--warning)' : 'var(--success)' }}>{v.status.toUpperCase()}</span>
                </div>
             </div>
           ))}
        </div>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <FleetMap vehicles={vehicles} selectedUnitId={selectedUnitId} />
      </div>
    </div>
  );
};

const AccessDenied = () => (
  <div style={{ height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
     <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
        <Lock size={40} color="var(--error)" />
     </div>
     <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Access Denied</h2>
     <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>Your current role does not have permission to access this module.</p>
  </div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('SUPER_ADMIN');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  useEffect(() => {
    if (activeTab === 'map') {
      const interval = setInterval(() => {
        setVehicles(prev => prev.map(v => ({
          ...v,
          lat: v.lat + (Math.random() - 0.5) * 0.0001,
          lng: v.lng + (Math.random() - 0.5) * 0.0001,
          heading: (v.heading + (Math.random() * 10 - 5)) % 360,
          speed: v.status === 'active' ? Math.floor(Math.random() * 40) + 10 : 0
        })));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  useEffect(() => {
    if (isLoggedIn && !ROLES[userRole].access.includes(activeTab)) {
      setActiveTab(ROLES[userRole].access[0] || 'dashboard');
    }
  }, [userRole, isLoggedIn]);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const renderContent = () => {
    if (!ROLES[userRole].access.includes(activeTab)) return <AccessDenied />;

    switch(activeTab) {
      case 'dashboard': return <RoleBasedOverview userRole={userRole} />;
      case 'map': return <LiveMapPage vehicles={vehicles} />;
      case 'vehicles': return <VehicleManager />;
      case 'employees': return <PersonnelManager />;
      case 'reports': return <ReportManager />;
      case 'settings': return <SettingsManager />;
      case 'fuel': return <FuelManager />;
      case 'production': return <ProductionManager />;
      case 'safety': return <SafetyManager />;
      case 'history': return <HistoryPlayback />;
      default: return <RoleBasedOverview userRole={userRole} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userRole={userRole} onLogout={handleLogout} />
      <div className="main-content">
        <Header userRole={userRole} onOpenNotifications={() => setIsNotificationsOpen(true)} />
        <main>
          {renderContent()}
        </main>
      </div>
      <NotificationDrawer isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />
    </>
  );
}

export default App;
