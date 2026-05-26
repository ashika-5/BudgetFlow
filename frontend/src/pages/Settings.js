import React, { useState } from 'react';
import { FiUser, FiLock, FiBell, FiShield, FiCamera } from 'react-icons/fi';
import TopBar from '../components/TopBar';

export default function Settings() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState({ name: user.name || '', email: user.email || '', phone: '' });
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const tabs = [{ id: 'profile', icon: <FiUser />, label: 'Profile' }, { id: 'password', icon: <FiLock />, label: 'Change Password' }, { id: 'notifications', icon: <FiBell />, label: 'Notifications' }, { id: 'security', icon: <FiShield />, label: 'Security' }];

  const handleSaveProfile = (e) => { e.preventDefault(); localStorage.setItem('user', JSON.stringify({ ...user, ...profile })); setSuccess('Profile updated successfully!'); setTimeout(() => setSuccess(''), 3000); };
  const handleChangePassword = (e) => { e.preventDefault(); setError(''); if (passwords.newPass !== passwords.confirm) return setError('Passwords do not match'); setSuccess('Password changed successfully!'); setPasswords({ current: '', newPass: '', confirm: '' }); setTimeout(() => setSuccess(''), 3000); };

  const sideTabStyle = (active) => ({ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', marginBottom: '4px', background: active ? 'var(--primary-light)' : 'transparent', color: active ? 'var(--primary)' : 'var(--text-muted)', transition: 'all 0.15s' });

  return (
    <div>
      <TopBar title="Settings" subtitle="Manage your account preferences" />
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '20px' }}>
        <div className="card" style={{ padding: '16px', alignSelf: 'start' }}>
          {tabs.map(t => <div key={t.id} style={sideTabStyle(tab === t.id)} onClick={() => setTab(t.id)}>{t.icon} {t.label}</div>)}
        </div>
        <div className="card">
          {tab === 'profile' && (
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '20px' }}>Profile Information</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', fontWeight: '800', color: '#fff' }}>{user.name?.charAt(0)}</div>
                  <button style={{ position: 'absolute', bottom: 0, right: 0, width: '26px', height: '26px', borderRadius: '50%', background: 'var(--primary)', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff', fontSize: '12px' }}><FiCamera /></button>
                </div>
                <div><p style={{ fontWeight: '700', fontSize: '16px' }}>{user.name}</p><p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{user.email}</p><p style={{ color: 'var(--primary)', fontSize: '13px', fontWeight: '600', marginTop: '4px' }}>Change Photo</p></div>
              </div>
              <form onSubmit={handleSaveProfile}>
                <div className="form-row">
                  <div className="form-group"><label>Full Name</label><input className="form-control" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} /></div>
                  <div className="form-group"><label>Email Address</label><input className="form-control" type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} /></div>
                </div>
                <div className="form-group" style={{ marginBottom: '20px' }}><label>Mobile Number</label><input className="form-control" placeholder="+1 234 567 8900" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </form>
            </div>
          )}
          {tab === 'password' && (
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '20px' }}>Change Password</h3>
              <form onSubmit={handleChangePassword} style={{ maxWidth: '400px' }}>
                {[['Current Password', 'current'], ['New Password', 'newPass'], ['Confirm Password', 'confirm']].map(([label, key]) => (
                  <div key={key} className="form-group" style={{ marginBottom: '14px' }}><label>{label}</label><input className="form-control" type="password" placeholder="••••••••" value={passwords[key]} onChange={e => setPasswords({ ...passwords, [key]: e.target.value })} required /></div>
                ))}
                <button type="submit" className="btn btn-primary" style={{ marginTop: '6px' }}>Update Password</button>
              </form>
            </div>
          )}
          {tab === 'notifications' && (
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '20px' }}>Notification Preferences</h3>
              {[['Budget alerts', 'Get notified when you exceed your budget'], ['Monthly reports', 'Receive monthly financial summary'], ['New transactions', 'Alert for every new transaction'], ['Savings goals', 'Updates on savings progress']].map(([title, desc]) => (
                <div key={title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                  <div><p style={{ fontWeight: '600', fontSize: '14px' }}>{title}</p><p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>{desc}</p></div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: 'absolute', inset: 0, background: 'var(--primary)', borderRadius: '12px' }} />
                  </label>
                </div>
              ))}
            </div>
          )}
          {tab === 'security' && (
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '20px' }}>Security Settings</h3>
              {[['Two-Factor Authentication', 'Add an extra layer of security to your account', false], ['Login Alerts', 'Get notified of new logins to your account', true], ['Session Management', 'Manage your active sessions', false]].map(([title, desc, on]) => (
                <div key={title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                  <div><p style={{ fontWeight: '600', fontSize: '14px' }}>{title}</p><p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>{desc}</p></div>
                  <button className={`btn btn-sm ${on ? 'btn-primary' : 'btn-outline'}`}>{on ? 'Enabled' : 'Enable'}</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
