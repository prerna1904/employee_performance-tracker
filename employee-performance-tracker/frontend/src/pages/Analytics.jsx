import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Analytics() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [performance, setPerformance] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:4000/api/performance/my-logs/${user.id}`).then(r => setPerformance(r.data.logs));
    axios.get(`http://localhost:4000/api/attendance/my-logs/${user.id}`).then(r => setAttendance(r.data.logs));
  }, []);

  const perfChartData = performance.slice(0, 7).reverse().map((p, i) => ({
    day: `Entry ${i + 1}`,
    rating: p.rating,
    hours: p.hoursSpent
  }));

  const categoryData = Object.entries(
    performance.reduce((acc, p) => {
      acc[p.category || 'Other'] = (acc[p.category || 'Other'] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const attendanceData = attendance.slice(0, 7).reverse().map((a, i) => ({
    day: `Day ${i + 1}`,
    hours: parseFloat(a.hoursWorked || 0)
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar user={user} />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px 16px' }}>

        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1e3a8a', margin: 0 }}>Analytics</h2>
          <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '4px' }}>Your performance and attendance insights</p>
        </div>

        {/* Performance Rating Chart */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '20px', border: '1px solid #e5e7eb' }}>
          <h3 style={{ margin: '0 0 20px', fontSize: '15px', fontWeight: '600', color: '#111827' }}>Performance Rating Trend</h3>
          {perfChartData.length === 0 ? (
            <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px 0' }}>No performance data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={perfChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis domain={[0, 10]} fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="rating" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Hours Worked + Category side by side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb' }}>
            <h3 style={{ margin: '0 0 20px', fontSize: '15px', fontWeight: '600', color: '#111827' }}>Hours Worked Per Day</h3>
            {attendanceData.length === 0 ? (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px 0' }}>No attendance data yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="hours" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #e5e7eb' }}>
            <h3 style={{ margin: '0 0 20px', fontSize: '15px', fontWeight: '600', color: '#111827' }}>Tasks by Category</h3>
            {categoryData.length === 0 ? (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px 0' }}>No data yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                    {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}