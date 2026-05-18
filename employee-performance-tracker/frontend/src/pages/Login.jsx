import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'employee' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const url = isRegister
        ? 'http://localhost:4000/api/auth/register'
        : 'http://localhost:4000/api/auth/login';
      const res = await axios.post(url, form);
      if (!isRegister) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/dashboard');
      } else {
        setIsRegister(false);
        setError('Registered successfully! Please login.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 30%, #3b82f6 60%, #06b6d4 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Segoe UI', sans-serif",
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* Background circles decoration */}
      <div style={{
        position: 'absolute', width: '400px', height: '400px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
        top: '-100px', left: '-100px'
      }} />
      <div style={{
        position: 'absolute', width: '300px', height: '300px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
        bottom: '-80px', right: '-80px'
      }} />
      <div style={{
        position: 'absolute', width: '200px', height: '200px',
        borderRadius: '50%', background: 'rgba(255,255,255,0.03)',
        top: '40%', right: '10%'
      }} />

      <div style={{ display: 'flex', width: '900px', minHeight: '540px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', zIndex: 1 }}>

        {/* Left Panel */}
        <div style={{
          flex: 1,
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          padding: '50px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
          <h1 style={{ fontSize: '26px', fontWeight: '700', margin: '0 0 12px', lineHeight: 1.3 }}>
            Employee Performance Tracker
          </h1>
          <p style={{ fontSize: '14px', opacity: 0.85, lineHeight: 1.7, marginBottom: '32px' }}>
            A smart platform to manage attendance, track performance, and achieve goals — all in one place.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { icon: '✅', text: 'Real-time attendance tracking' },
              { icon: '📈', text: 'Daily performance reports' },
              { icon: '🎯', text: 'Goal & KPI management' },
              { icon: '📊', text: 'Analytics dashboard' },
            ].map((item) => (
              <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '18px' }}>{item.icon}</span>
                <span style={{ fontSize: '13px', opacity: 0.9 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Form */}
        <div style={{
          flex: 1,
          background: 'white',
          padding: '50px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1e3a8a', margin: '0 0 4px' }}>
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '24px' }}>
            {isRegister ? 'Fill in your details to get started' : 'Sign in to your account to continue'}
          </p>

          {error && (
            <div style={{
              background: error.includes('success') || error.includes('success') ? '#f0fdf4' : '#fef2f2',
              border: `1px solid ${error.includes('success') ? '#86efac' : '#fca5a5'}`,
              color: error.includes('success') ? '#166534' : '#dc2626',
              padding: '10px 14px', borderRadius: '8px',
              fontSize: '13px', marginBottom: '16px'
            }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {isRegister && (
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Full Name</label>
                <input name="fullName" type="text" required value={form.fullName} onChange={handleChange}
                  placeholder="Prerna Malhotra"
                  style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box', transition: 'border 0.2s' }}
                  onFocus={e => e.target.style.borderColor = '#3b82f6'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Email Address</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange}
                placeholder="you@company.com"
                style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = '#3b82f6'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Password</label>
              <input name="password" type="password" required value={form.password} onChange={handleChange}
                placeholder="••••••••"
                style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = '#3b82f6'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {isRegister && (
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Role</label>
                <select name="role" value={form.role} onChange={handleChange}
                  style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box', background: 'white' }}>
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: '100%', padding: '12px',
                background: loading ? '#93c5fd' : 'linear-gradient(135deg, #1e40af, #3b82f6)',
                color: 'white', border: 'none', borderRadius: '8px',
                fontSize: '14px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
                marginTop: '4px', transition: 'opacity 0.2s'
              }}>
              {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '13px', color: '#6b7280', marginTop: '20px' }}>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <span
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              style={{ color: '#1e40af', fontWeight: '600', cursor: 'pointer' }}>
              {isRegister ? 'Sign In' : 'Register'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}