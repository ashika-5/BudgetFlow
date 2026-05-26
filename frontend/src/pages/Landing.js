import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiShield, FiTrendingUp, FiPieChart, FiTarget } from 'react-icons/fi';

export default function Landing() {
  const navigate = useNavigate();
  const s = {
    page: { minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", background: '#F4F6F9' },
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 60px', background: '#fff', boxShadow: '0 1px 0 #E5E7EB' },
    logo: { fontSize: '20px', fontWeight: '800', color: '#0D1117', display: 'flex', alignItems: 'center', gap: '8px' },
    navLinks: { display: 'flex', gap: '28px', listStyle: 'none' },
    navLink: { fontSize: '14px', color: '#6B7280', textDecoration: 'none', fontWeight: '500', cursor: 'pointer' },
    navBtns: { display: 'flex', gap: '10px' },
    btnOutline: { padding: '9px 20px', border: '1.5px solid #E5E7EB', background: 'transparent', borderRadius: '8px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '600', fontSize: '14px', cursor: 'pointer', color: '#1A1A2E' },
    btnPrimary: { padding: '9px 20px', background: '#00C853', border: 'none', borderRadius: '8px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '14px', cursor: 'pointer', color: '#fff' },
    hero: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '80px 60px', gap: '40px', maxWidth: '1200px', margin: '0 auto' },
    heroTag: { display: 'inline-block', background: '#E8FFF1', color: '#00A846', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '700', marginBottom: '20px' },
    heroH1: { fontSize: '52px', fontWeight: '900', lineHeight: '1.12', color: '#0D1117', marginBottom: '18px' },
    heroP: { fontSize: '16px', color: '#6B7280', lineHeight: '1.7', marginBottom: '32px', maxWidth: '440px' },
    mockCard: { background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 8px 40px rgba(0,0,0,0.10)', width: '320px' },
    mockLabel: { fontSize: '12px', color: '#6B7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' },
    features: { padding: '60px', background: '#fff' },
    featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1100px', margin: '40px auto 0' },
    featureCard: { padding: '24px', background: '#F4F6F9', borderRadius: '14px', textAlign: 'center' },
    featureIcon: { width: '48px', height: '48px', background: '#E8FFF1', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontSize: '22px', color: '#00C853' },
  };

  return (
    <div style={s.page}>
      <nav style={s.nav}>
        <div style={s.logo}><FiPieChart style={{ color: '#00C853' }} />Smart<span style={{ color: '#00C853' }}>Budget</span></div>
        <ul style={s.navLinks}>{['Features', 'How It Works', 'About', 'Contact'].map(l => <li key={l}><span style={s.navLink}>{l}</span></li>)}</ul>
        <div style={s.navBtns}>
          <button style={s.btnOutline} onClick={() => navigate('/login')}>Login</button>
          <button style={s.btnPrimary} onClick={() => navigate('/register')}>Get Started</button>
        </div>
      </nav>

      <div style={s.hero}>
        <div style={{ flex: 1 }}>
          <div style={s.heroTag}>💰 Smart Financial Management</div>
          <h1 style={s.heroH1}>Take Control of<br /><span style={{ color: '#00C853' }}>Your Finances</span></h1>
          <p style={s.heroP}>Track your income, manage expenses, achieve your savings goals and build a better financial future.</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={s.btnPrimary} onClick={() => navigate('/register')}>Get Started</button>
            <button style={s.btnOutline} onClick={() => navigate('/login')}>Login</button>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div style={s.mockCard}>
            <p style={s.mockLabel}>Total Balance</p>
            <p style={{ fontSize: '28px', fontWeight: '800', color: '#0D1117' }}>$1,740.00</p>
            <p style={{ fontSize: '12px', color: '#00C853', fontWeight: '600', marginBottom: '20px' }}>↑ +10.1% from last month</p>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <div style={{ flex: 1, background: '#F4F6F9', borderRadius: '10px', padding: '14px' }}>
                <p style={s.mockLabel}>Income</p>
                <p style={{ fontSize: '20px', fontWeight: '800', color: '#00C853' }}>$4,590</p>
              </div>
              <div style={{ flex: 1, background: '#F4F6F9', borderRadius: '10px', padding: '14px' }}>
                <p style={s.mockLabel}>Expenses</p>
                <p style={{ fontSize: '20px', fontWeight: '800', color: '#FF4757' }}>$2,850</p>
              </div>
            </div>
            <div style={{ background: '#F4F6F9', borderRadius: '10px', padding: '14px' }}>
              <p style={s.mockLabel}>Savings Goal</p>
              <div style={{ height: '8px', background: '#E5E7EB', borderRadius: '10px', overflow: 'hidden', margin: '8px 0' }}>
                <div style={{ width: '60%', height: '100%', background: '#00C853', borderRadius: '10px' }} />
              </div>
              <p style={{ fontSize: '13px', fontWeight: '700', color: '#0D1117' }}>60% achieved</p>
            </div>
          </div>
        </div>
      </div>

      <div style={s.features}>
        <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>Everything you need to manage money</h2>
        <p style={{ textAlign: 'center', color: '#6B7280', fontSize: '15px' }}>Powerful features to help you stay on top of your finances</p>
        <div style={s.featuresGrid}>
          {[
            { icon: <FiTrendingUp />, title: 'Track Expenses', desc: 'Easily log and categorize your daily expenses' },
            { icon: <FiTarget />, title: 'Savings Goals', desc: 'Set goals and track your progress towards them' },
            { icon: <FiPieChart />, title: 'Smart Analytics', desc: 'Visualize your finances with beautiful charts' },
            { icon: <FiShield />, title: 'Secure & Safe', desc: 'Your data is secure with top-notch encryption' },
          ].map(f => (
            <div key={f.title} style={s.featureCard}>
              <div style={s.featureIcon}>{f.icon}</div>
              <p style={{ fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>{f.title}</p>
              <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: '1.6' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <footer style={{ background: '#0D1117', color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '20px', fontSize: '13px' }}>© 2024 SmartBudget. All rights reserved.</footer>
    </div>
  );
}
