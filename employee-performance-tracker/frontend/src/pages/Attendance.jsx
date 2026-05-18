import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function Attendance() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [logs, setLogs] = useState([]);
  const [todayLog, setTodayLog] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch logs on load
  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/attendance/my-logs/${user.id}`);
      setLogs(res.data.logs);

      // Check if checked in today
      const today = new Date().toDateString();
      const todays = res.data.logs.find(
        log => new Date(log.checkIn).toDateString() === today
      );
      setTodayLog(todays || null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckIn = async () => {
    setLoading(true);
    setMessage('');
    try {
      await axios.post('http://localhost:4000/api/attendance/checkin', {
        userId: user.id,
        userName: user.fullName
      });
      setMessage('✅ Checked in successfully!');
      fetchLogs();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  const handleCheckOut = async () => {
    setLoading(true);
    setMessage('');
    try {
      await axios.post('http://localhost:4000/api/attendance/checkout', {
        userId: user.id
      });
      setMessage('✅ Checked out successfully!');
      fetchLogs();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  const formatTime = (date) => {
    if (!date) return '--:--';
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  };

  const formatDate = (date) => {
    if (!date) return '--';
    return new Date(date).toLocaleDateString('en-US', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const isCheckedIn = todayLog && !todayLog.checkOut;
  const isCheckedOut = todayLog && todayLog.checkOut;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar user={user} />

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1e3a8a', margin: 0 }}>
            Attendance
          </h2>
          <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '4px' }}>
            {currentTime.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Live Clock + Check In/Out Card */}
        <div style={{
          background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
          borderRadius: '20px', padding: '36px',
          textAlign: 'center', color: 'white', marginBottom: '24px',
          boxShadow: '0 10px 30px rgba(30,58,138,0.3)'
        }}>
          <p style={{ fontSize: '13px', opacity: 0.8, marginBottom: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>Current Time</p>
          <p style={{ fontSize: '48px', fontWeight: '700', margin: '0 0 24px', letterSpacing: '2px' }}>
            {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
          </p>

          {message && (
            <div style={{
              background: 'rgba(255,255,255,0.15)', borderRadius: '8px',
              padding: '8px 16px', fontSize: '13px', marginBottom: '16px'
            }}>
              {message}
            </div>
          )}

          {/* Status Row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '24px' }}>
            <div>
              <p style={{ fontSize: '11px', opacity: 0.7, margin: '0 0 4px', textTransform: 'uppercase' }}>Check In</p>
              <p style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>{formatTime(todayLog?.checkIn)}</p>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.3)' }} />
            <div>
              <p style={{ fontSize: '11px', opacity: 0.7, margin: '0 0 4px', textTransform: 'uppercase' }}>Check Out</p>
              <p style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>{formatTime(todayLog?.checkOut)}</p>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.3)' }} />
            <div>
              <p style={{ fontSize: '11px', opacity: 0.7, margin: '0 0 4px', textTransform: 'uppercase' }}>Hours</p>
              <p style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>{todayLog?.hoursWorked || '--'}</p>
            </div>
          </div>

          {/* Button */}
          {!todayLog && (
            <button onClick={handleCheckIn} disabled={loading} style={{
              background: 'white', color: '#1e3a8a', border: 'none',
              padding: '14px 48px', borderRadius: '50px', fontSize: '15px',
              fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
              {loading ? 'Processing...' : '🟢 Check In'}
            </button>
          )}

          {isCheckedIn && (
            <button onClick={handleCheckOut} disabled={loading} style={{
              background: '#ef4444', color: 'white', border: 'none',
              padding: '14px 48px', borderRadius: '50px', fontSize: '15px',
              fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
              {loading ? 'Processing...' : '🔴 Check Out'}
            </button>
          )}

          {isCheckedOut && (
            <div style={{
              background: 'rgba(255,255,255,0.15)', borderRadius: '12px',
              padding: '12px 24px', fontSize: '14px', fontWeight: '600'
            }}>
              ✅ Attendance complete for today! You worked {todayLog.hoursWorked} hours.
            </div>
          )}
        </div>

        {/* Attendance History Table */}
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#111827' }}>Attendance History</h3>
          </div>

          {logs.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af', fontSize: '14px' }}>
              No attendance records yet. Check in to get started!
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  {['Date', 'Check In', 'Check Out', 'Hours Worked', 'Status'].map(h => (
                    <th key={h} style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map((log, i) => (
                  <tr key={log.id} style={{ borderTop: '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                    <td style={{ padding: '14px 24px', fontSize: '13px', color: '#374151', fontWeight: '500' }}>{formatDate(log.checkIn)}</td>
                    <td style={{ padding: '14px 24px', fontSize: '13px', color: '#374151' }}>{formatTime(log.checkIn)}</td>
                    <td style={{ padding: '14px 24px', fontSize: '13px', color: '#374151' }}>{formatTime(log.checkOut)}</td>
                    <td style={{ padding: '14px 24px', fontSize: '13px', color: '#374151' }}>{log.hoursWorked ? `${log.hoursWorked} hrs` : 'In progress'}</td>
                    <td style={{ padding: '14px 24px' }}>
                      <span style={{
                        padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                        background: log.checkOut ? '#dcfce7' : '#fef9c3',
                        color: log.checkOut ? '#166534' : '#854d0e'
                      }}>
                        {log.checkOut ? 'Complete' : 'In Progress'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}