import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { label: '🏠 Dashboard', path: '/dashboard' },
    { label: '📅 Attendance', path: '/attendance' },
    { label: '📝 Performance', path: '/performance' },
    { label: '🎯 Goals', path: '/goals' },
    { label: '📊 Analytics', path: '/analytics' },
    ...(storedUser.role === 'manager' || storedUser.role === 'admin'
      ? [{ label: '👥 Manager', path: '/manager' }]
      : []),
  ];

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #1e3a8a, #1e40af)',
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '60px',
      boxShadow: '0 2px 12px rgba(30,58,138,0.4)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '22px' }}>📊</span>
        <span style={{ color: 'white', fontWeight: '700', fontSize: '15px', fontFamily: "'Segoe UI', sans-serif" }}>
          EPT System
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {navItems.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              background: location.pathname === item.path ? 'rgba(255,255,255,0.2)' : 'transparent',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: location.pathname === item.path ? '600' : '400',
              cursor: 'pointer',
              fontFamily: "'Segoe UI', sans-serif"
            }}
            onMouseOver={e => {
              if (location.pathname !== item.path)
                e.target.style.background = 'rgba(255,255,255,0.1)';
            }}
            onMouseOut={e => {
              if (location.pathname !== item.path)
                e.target.style.background = 'transparent';
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, color: 'white', fontSize: '13px', fontWeight: '600', fontFamily: "'Segoe UI', sans-serif" }}>
            {user?.fullName || storedUser?.fullName || 'User'}
          </p>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)', fontSize: '11px', fontFamily: "'Segoe UI', sans-serif", textTransform: 'capitalize' }}>
            {user?.role || storedUser?.role}
          </p>
        </div>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: '700', fontSize: '14px'
        }}>
          {(user?.fullName || storedUser?.fullName || 'U').charAt(0).toUpperCase()}
        </div>
        <button
          onClick={logout}
          style={{
            background: 'rgba(255,255,255,0.15)',
            color: 'white', border: '1px solid rgba(255,255,255,0.3)',
            padding: '6px 14px', borderRadius: '8px',
            fontSize: '12px', fontWeight: '600', cursor: 'pointer',
            fontFamily: "'Segoe UI', sans-serif"
          }}
          onMouseOver={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
          onMouseOut={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}