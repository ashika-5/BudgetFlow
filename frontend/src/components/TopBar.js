import React from 'react';
import { FiBell } from 'react-icons/fi';

export default function TopBar({ title, subtitle, children }) {
  const user = JSON.parse(localStorage.getItem('user') || '{"name":"User"}');
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
      <div>
        <h1 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text)' }}>{title}</h1>
        {subtitle && <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '3px' }}>{subtitle}</p>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {children}
        <div style={{ position: 'relative', cursor: 'pointer', padding: '8px', background: '#fff', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <FiBell style={{ fontSize: '18px', color: 'var(--text-muted)' }} />
          <span style={{ position: 'absolute', top: '6px', right: '6px', width: '8px', height: '8px', background: '#FF4757', borderRadius: '50%' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', padding: '6px 12px 6px 6px', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#00C853', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', color: '#fff' }}>{user.name?.charAt(0)}</div>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>{user.name}</span>
        </div>
      </div>
    </div>
  );
}
