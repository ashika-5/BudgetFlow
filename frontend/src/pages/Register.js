import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiPieChart } from 'react-icons/fi';
import API from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setLoading(true);
    try {
      await API.post('/auth/register', { name: form.name, email: form.email, password: form.password });
      setSuccess('Account created! Redirecting...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  const s = {
    page: { minHeight: '100vh', display: 'flex', fontFamily: "'Plus Jakarta Sans',sans-serif" },
    left: { flex: 1, background: '#F4F6F9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' },
    right: { width: '440px', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 40px', boxShadow: '-4px 0 24px rgba(0,0,0,0.05)' },
    fieldWrap: { position: 'relative', marginBottom: '14px' },
    fieldIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontSize: '16px' },
    input: { width: '100%', padding: '11px 14px 11px 38px', border: '1.5px solid #E5E7EB', borderRadius: '8px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', outline: 'none' },
    eyeBtn: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#9CA3AF', fontSize: '16px', background: 'none', border: 'none' },
    btn: { width: '100%', padding: '12px', background: '#00C853', color: '#fff', border: 'none', borderRadius: '8px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: '700', fontSize: '15px', cursor: 'pointer', marginTop: '6px' },
  };

  return (
    <div style={s.page}>
      <div style={s.left}>
        <div style={{ maxWidth: '400px' }}>
          <div style={{ fontSize: '22px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
            <FiPieChart style={{ color: '#00C853' }} />Smart<span style={{ color: '#00C853' }}>Budget</span>
          </div>
          <h1 style={{ fontSize: '34px', fontWeight: '900', lineHeight: '1.2', marginBottom: '16px' }}>Create Account 🚀</h1>
          <p style={{ color: '#6B7280', fontSize: '15px', marginBottom: '32px', lineHeight: '1.6' }}>Fill in the details to create your account.</p>
          {[['💰', 'Track Expenses', 'Log daily spending effortlessly'], ['📈', 'Savings Goals', 'Reach financial milestones'], ['📊', 'Visual Reports', 'Understand your money flow']].map(([icon, title, desc]) => (
            <div key={title} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px', background: '#fff', padding: '16px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: '24px' }}>{icon}</div>
              <div><div style={{ fontWeight: '700', fontSize: '14px' }}>{title}</div><div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>{desc}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div style={s.right}>
        <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '4px' }}>Register</h2>
        <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '24px' }}>Fill in the details to create your account.</p>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { icon: <FiUser />, key: 'name', placeholder: 'Enter your full name', type: 'text' },
            { icon: <FiMail />, key: 'email', placeholder: 'Enter your email', type: 'email' },
            { icon: <FiLock />, key: 'password', placeholder: 'Create a password', type: show ? 'text' : 'password' },
            { icon: <FiLock />, key: 'confirm', placeholder: 'Confirm your password', type: show ? 'text' : 'password' },
          ].map(({ icon, key, placeholder, type }) => (
            <div key={key} style={s.fieldWrap}>
              <span style={s.fieldIcon}>{icon}</span>
              <input style={s.input} type={type} placeholder={placeholder} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} required />
              {(key === 'password' || key === 'confirm') && <button type="button" style={s.eyeBtn} onClick={() => setShow(!show)}>{show ? <FiEyeOff /> : <FiEye />}</button>}
            </div>
          ))}
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '16px', fontSize: '13px', color: '#6B7280' }}>
            <input type="checkbox" required style={{ marginTop: '2px' }} /> I agree to the <a href="#" style={{ color: '#00C853' }}>Terms & Conditions</a>
          </label>
          <button style={s.btn} type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: '#6B7280' }}>
          Already have an account? <Link to="/login" style={{ color: '#00C853', fontWeight: '700', textDecoration: 'none' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
