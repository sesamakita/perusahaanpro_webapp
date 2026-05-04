import React, { useState } from 'react';
import { ShieldCheck, User, Lock, Activity, ChevronRight } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('SUPER_ADMIN');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at center, #1e1b4b, #0f172a)',
      fontFamily: 'Outfit, sans-serif'
    }}>
      <div className="glass" style={{
        width: '450px',
        padding: '48px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ 
            width: '64px', height: '64px', background: 'var(--primary)', 
            borderRadius: '16px', display: 'flex', alignItems: 'center', 
            justifyContent: 'center', margin: '0 auto 16px',
            boxShadow: '0 10px 20px rgba(37, 99, 235, 0.3)'
          }}>
            <Activity color="white" size={32} />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '700' }}>Perusahaan<span style={{ color: 'var(--primary)' }}>Pro</span></h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>Fleet Management System Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>USER ROLE (DEMO)</label>
            <select 
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{ 
                width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', 
                color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none'
              }}
            >
              <option value="SUPER_ADMIN" style={{ background: '#0f172a' }}>Super Admin</option>
              <option value="MANAGER" style={{ background: '#0f172a' }}>Operations Manager</option>
              <option value="DISPATCHER" style={{ background: '#0f172a' }}>Dispatcher</option>
              <option value="MAINTENANCE" style={{ background: '#0f172a' }}>Maintenance Team</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>USERNAME</label>
            <div style={{ position: 'relative' }}>
               <User size={18} style={{ position: 'absolute', left: '16px', top: '12px', color: 'var(--text-secondary)' }} />
               <input 
                 type="text" 
                 placeholder="admin.deni"
                 style={{ 
                   width: '100%', padding: '12px 16px 12px 48px', background: 'rgba(255,255,255,0.05)', 
                   color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none'
                 }}
               />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>PASSWORD</label>
            <div style={{ position: 'relative' }}>
               <Lock size={18} style={{ position: 'absolute', left: '16px', top: '12px', color: 'var(--text-secondary)' }} />
               <input 
                 type="password" 
                 placeholder="••••••••"
                 style={{ 
                   width: '100%', padding: '12px 16px 12px 48px', background: 'rgba(255,255,255,0.05)', 
                   color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', outline: 'none'
                 }}
               />
            </div>
          </div>

          <button className="btn-primary" type="submit" style={{ height: '52px', marginTop: '10px' }}>
            Access Dashboard <ChevronRight size={18} />
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '12px', color: 'var(--text-secondary)' }}>
          © 2024 PerusahaanPro Industrial System. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
