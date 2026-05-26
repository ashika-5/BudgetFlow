import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiGrid, FiTrendingUp, FiTrendingDown, FiDollarSign, FiTarget, FiBarChart2, FiPieChart, FiSettings, FiLogOut, FiBookmark } from 'react-icons/fi';

const nav = [
  { to: '/dashboard', icon: <FiGrid />, label: 'Dashboard' },
  { to: '/income', icon: <FiTrendingUp />, label: 'Income' },
  { to: '/expenses', icon: <FiTrendingDown />, label: 'Expenses' },
  { to: '/savings', icon: <FiTarget />, label: 'Savings Tracker' },
  { to: '/budget', icon: <FiBookmark />, label: 'Budget Planner' },
  { to: '/reports', icon: <FiBarChart2 />, label: 'Reports' },
  { to: '/transactions', icon: <FiDollarSign />, label: 'Transactions' },
];

const s = {
  sidebar: { width: 'var(--sidebar-width)', background: 'var(--sidebar-bg)', position: 'fixed', top: 0, left: 0, height: '100vh', display: 'flex', flexDirection: 'column', zIndex: 100 },
  logo: { padding: '22px 20px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '8px' },
  logoText: { color: '#fff', fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' },
  navItem: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 20px', fontSize: '13.5px', fontWeight: '500', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'all 0.18s', margin: '1px 0' },
  navActive: { color: 'var(--primary)', background: 'rgba(0,200,83,0.1)', borderRight: '3px solid var(--primary)' },
  bottom: { marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '12px 0' },
  userInfo: { padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: { width: '34px', height: '34px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700', color: '#fff' },
};

export default function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{"name":"User"}');

  return (
    <aside style={s.sidebar}>
      <div style={s.logo}>
        <div style={s.logoText}>
          <FiPieChart style={{ color: 'var(--primary)' }} />
          Smart<span style={{ color: 'var(--primary)' }}>Budget</span>
        </div>
      </div>
      <nav style={{ flex: 1, overflowY: 'auto', paddingTop: '4px' }}>
        {nav.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({ ...s.navItem, ...(isActive ? s.navActive : {}) })}>
            <span style={{ fontSize: '16px' }}>{icon}</span>{label}
          </NavLink>
        ))}
      </nav>
      <div style={s.bottom}>
        <NavLink to="/settings" style={({ isActive }) => ({ ...s.navItem, ...(isActive ? s.navActive : {}) })}>
          <FiSettings style={{ fontSize: '16px' }} /> Settings
        </NavLink>
        <div onClick={() => { localStorage.clear(); navigate('/login'); }} style={{ ...s.navItem, cursor: 'pointer' }}>
          <FiLogOut style={{ fontSize: '16px' }} /> Logout
        </div>
        <div style={s.userInfo}>
          <div style={s.avatar}>{user.name?.charAt(0)}</div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#fff' }}>{user.name}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Premium</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
