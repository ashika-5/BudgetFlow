import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiPieChart } from 'react-icons/fi';
import API from '../api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await API.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  const s = {
    page: { minHeight: '100vh', display: 'flex', fontFamily: "'Plus Jakarta Sans',sans-serif" },
    left: { flex: 1, background: '#0D1117', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px' },
    right: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', background: '#F4F6F9' },
    card: { background: '#fff', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '400px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
    fieldWrap: { position: 'relative', marginBottom: '16px' },
    fieldIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontSize: '16px' },
    input: { width: '100%', padding: '11px 14px 11px 38px', border: '1.5px solid #E5E7EB', borderRadius: '8px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', outline: 'none' },
    eyeIcon: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#9CA3AF', fontSize: '16px', background: 'none', border: 'none' },
    btn: { width: '100%', padding: '12px', background: '#00C853', color: '#fff', border: 'none', borderRadius: '8px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '15px', cursor: 'pointer' },
  };

  return (
    <div style={s.page}>
      <div style={s.left}>
        <div style={{ fontSize: '22px', fontWeight: '800', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px' }}>
          <FiPieChart style={{ color: '#00C853' }} />SmartBudget
        </div>
        <div style={{ width: '280px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '24px' }}>
          {[['Total Income', '$4,590.00', '#00C853'], ['Total Expenses', '$2,850.00', '#FF4757'], ['Savings', '$1,740.00', '#3B82F6']].map(([l, v, c]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px' }}>{l}</span>
              <span style={{ color: c, fontWeight: '700', fontSize: '13px' }}>{v}</span>
            </div>
          ))}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '14px' }} />
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', textAlign: 'center' }}>Your data is secure and encrypted</p>
        </div>
      </div>
      <div style={s.right}>
        <div style={s.card}>
          <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '4px' }}>Welcome Back! 👋</h2>
          <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '28px' }}>Login to continue to your account.</p>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div style={s.fieldWrap}>
              <FiMail style={s.fieldIcon} />
              <input style={s.input} type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div style={s.fieldWrap}>
              <FiLock style={s.fieldIcon} />
              <input style={s.input} type={show ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
              <button type="button" style={s.eyeIcon} onClick={() => setShow(!show)}>{show ? <FiEyeOff /> : <FiEye />}</button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#6B7280' }}><input type="checkbox" /> Remember me</label>
              <a href="#" style={{ color: '#00C853', textDecoration: 'none', fontWeight: '600' }}>Forgot Password?</a>
            </div>
            <button style={s.btn} type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: '#6B7280' }}>
            Don't have an account? <Link to="/register" style={{ color: '#00C853', fontWeight: '700', textDecoration: 'none' }}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
