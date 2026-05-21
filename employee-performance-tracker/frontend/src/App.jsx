import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Performance from './pages/Performance';
import Goals from './pages/Goals';
import ManagerDashboard from './pages/ManagerDashboard';
import Analytics from './pages/Analytics';

function App() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/attendance" element={token ? <Attendance /> : <Navigate to="/login" />} />
        <Route path="/performance" element={token ? <Performance /> : <Navigate to="/login" />} />
        <Route path="/goals" element={token ? <Goals /> : <Navigate to="/login" />} />
        <Route path="/manager" element={token && user.role === 'manager' ? <ManagerDashboard /> : <Navigate to="/login" />} />
        <Route path="/analytics" element={token ? <Analytics /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;