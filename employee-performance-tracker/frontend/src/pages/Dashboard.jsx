import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Attendance Today', value: 'Present', icon: '✅', color: '#dcfce7', textColor: '#166534', border: '#86efac' },
    { label: 'Tasks Completed', value: '4 / 6', icon: '📝', color: '#dbeafe', textColor: '#1e40af', border: '#93c5fd' },
    { label: 'Performance Score', value: '85%', icon: '📈', color: '#f3e8ff', textColor: '#7e22ce', border: '#d8b4fe' },
    { label: 'Goals Active', value: '3', icon: '🎯', color: '#fef9c3', textColor: '#854d0e', border: '#fde68a' },
  ];

  const quickActions = [
    { label: 'Mark Attendance', icon: '📅', path: '/attendance', bg: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', desc: 'Check in or out for today' },
    { label: 'Log Performance', icon: '📝', path: '/performance', bg: 'linear-gradient(135deg, #065f46, #10b981)', desc: 'Record your daily tasks' },
    { label: 'View Goals', icon: '🎯', path: '/goals', bg: 'linear-gradient(135deg, #7c2d12, #f97316)', desc: 'Track your KPIs and targets' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar user={user} />

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Welcome Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)',
          borderRadius: '20px', padding: '32px',
          color: 'white', marginBottom: '24px',
          boxShadow: '0 10px 30px rgba(30,58,138,0.25)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          position: 'relative', overflow: 'hidden'
        }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute', width: '200px', height: '200px',
            borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
            right: '-50px', top: '-50px'
          }} />
          <div style={{
            position: 'absolute', width: '150px', height: '150px',
            borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
            right: '100px', bottom: '-60px'
          }} />

          <div style={{ zIndex: 1 }}>
            <p style={{ margin: '0 0 4px', opacity: 0.8, fontSize: '13px', letterSpacing: '0.5px' }}>
              {greeting} 👋
            </p>
            <h2 style={{ margin: '0 0 6px', fontSize: '26px', fontWeight: '700' }}>
              {user.fullName || 'User'}
            </h2>
            <p style={{ margin: 0, opacity: 0.75, fontSize: '13px', textTransform: 'capitalize' }}>
              {user.role} — Have a productive day!
            </p>
          </div>

          <div style={{ textAlign: 'right', zIndex: 1 }}>
            <p style={{ margin: '0 0 4px', opacity: 0.7, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
            <p style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '1px' }}>
              {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {stats.map((s) => (
            <div key={s.label} style={{
              background: 'white', borderRadius: '16px',
              border: `1px solid ${s.border}`,
              padding: '20px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'default'
            }}
              onMouseOver={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <p style={{ fontSize: '11px', color: '#6b7280', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {s.label}
                </p>
                <span style={{ fontSize: '20px' }}>{s.icon}</span>
              </div>
              <p style={{ margin: 0, fontSize: '22px', fontWeight: '700', color: s.textColor }}>
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Quick Actions
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {quickActions.map((action) => (
              <div
                key={action.label}
                onClick={() => navigate(action.path)}
                style={{
                  background: action.bg,
                  borderRadius: '16px', padding: '24px',
                  color: 'white', cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  position: 'relative', overflow: 'hidden'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.2)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                }}
              >
                <div style={{
                  position: 'absolute', width: '80px', height: '80px',
                  borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
                  right: '-20px', top: '-20px'
                }} />
                <p style={{ margin: '0 0 6px', fontSize: '28px' }}>{action.icon}</p>
                <p style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '700' }}>{action.label}</p>
                <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>{action.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Log */}
        <div style={{
          background: 'white', borderRadius: '16px',
          border: '1px solid #e5e7eb',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '20px 24px', borderBottom: '1px solid #f3f4f6',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '600', color: '#111827' }}>
              Today's Activity Log
            </h3>
            <span style={{
              background: '#f3f4f6', color: '#6b7280',
              padding: '4px 10px', borderRadius: '20px', fontSize: '12px'
            }}>
              {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
            </span>
          </div>
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <p style={{ fontSize: '32px', margin: '0 0 8px' }}>📋</p>
            <p style={{ color: '#9ca3af', fontSize: '14px', margin: '0 0 16px' }}>
              No activity logged yet today
            </p>
            <button onClick={() => navigate('/performance')} style={{
              background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
              color: 'white', border: 'none', padding: '8px 20px',
              borderRadius: '8px', fontSize: '13px', fontWeight: '600',
              cursor: 'pointer'
            }}>
              Log Today's Work
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}