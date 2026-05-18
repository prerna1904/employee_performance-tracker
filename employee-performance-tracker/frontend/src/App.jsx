import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Performance from './pages/Performance';
import Goals from './pages/Goals';

function App() {
  const token = localStorage.getItem('token');
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/attendance" element={token ? <Attendance /> : <Navigate to="/login" />} />
        <Route path="/performance" element={token ? <Performance /> : <Navigate to="/login" />} />
        <Route path="/goals" element={token ? <Goals /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;