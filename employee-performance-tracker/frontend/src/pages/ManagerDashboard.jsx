import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function ManagerDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [stats, setStats] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [goals, setGoals] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, attRes, perfRes, goalsRes] = await Promise.all([
        axios.get('http://localhost:4000/api/manager/stats'),
        axios.get('http://localhost:4000/api/manager/attendance'),
        axios.get('http://localhost:4000/api/manager/performance'),
        axios.get('http://localhost:4000/api/manager/goals'),
      ]);
      setStats(statsRes.data);
      setAttendance(attRes.data.logs);
      setPerformance(perfRes.data.logs);
      setGoals(goalsRes.data.goals);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const formatTime = (date) => {
    if (!date) return '--:--';
    return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const formatDate = (date) => {
    if (!date) return '--';
    return new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'attendance', label: '📅 Attendance' },
    { id: 'performance', label: '📝 Performance' },
    { id: 'goals', label: '🎯 Goals' },
  ];

  const priorityColor = {
    High: { bg: '#fee2e2', text: '#dc2626' },
    Medium: { bg: '#fef9c3', text: '#854d0e' },
    Low: { bg: '#dcfce7', text: '#166534' },
  };

  const categoryColor = {
    Development: { bg: '#dbeafe', text: '#1e40af' },
    Design: { bg: '#f3e8ff', text: '#7e22ce' },
    Meeting: { bg: '#fef9c3', text: '#854d0e' },
    Research: { bg: '#dcfce7', text: '#065f46' },
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar user={user} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
          borderRadius: '20px', padding: '28px 32px',
          color: 'white', marginBottom: '24px',
          boxShadow: '0 10px 30px rgba(30,58,138,0.25)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <p style={{ margin: '0 0 4px', opacity: 0.8, fontSize: '13px' }}>Manager View</p>
            <h2 style={{ margin: '0 0 4px', fontSize: '24px', fontWeight: '700' }}>
              Team Dashboard
            </h2>
            <p style={{ margin: 0, opacity: 0.75, fontSize: '13px' }}>
              Full overview of your team's attendance, performance and goals
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: '0 0 4px', opacity: 0.7, fontSize: '12px' }}>Today</p>
            <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Total Employees', value: stats.totalEmployees, icon: '👥', color: '#dbeafe', text: '#1e40af', border: '#93c5fd' },
              { label: 'Present Today', value: stats.todayAttendance, icon: '✅', color: '#dcfce7', text: '#166534', border: '#86efac' },
              { label: 'Avg Performance', value: `${stats.avgRating}/10`, icon: '📈', color: '#f3e8ff', text: '#7e22ce', border: '#d8b4fe' },
              { label: 'Goals Completed', value: `${stats.completedGoals}/${stats.totalGoals}`, icon: '🎯', color: '#fef9c3', text: '#854d0e', border: '#fde68a' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'white', borderRadius: '16px',
                border: `1px solid ${s.border}`, padding: '20px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                transition: 'transform 0.2s',
                cursor: 'default'
              }}
                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <p style={{ fontSize: '11px', color: '#6b7280', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</p>
                  <span style={{ fontSize: '20px' }}>{s.icon}</span>
                </div>
                <p style={{ margin: 0, fontSize: '26px', fontWeight: '700', color: s.text }}>{s.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '8px', marginBottom: '20px',
          background: 'white', padding: '6px', borderRadius: '12px',
          border: '1px solid #e5e7eb', width: 'fit-content'
        }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '8px 18px', borderRadius: '8px', border: 'none',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #1e3a8a, #3b82f6)' : 'transparent',
              color: activeTab === tab.id ? 'white' : '#6b7280',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer',
              transition: 'all 0.2s'
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

            {/* Recent Attendance */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#111827' }}>Recent Attendance</h3>
                <button onClick={() => setActiveTab('attendance')} style={{ fontSize: '12px', color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer' }}>View all →</button>
              </div>
              {attendance.slice(0, 5).map((log, i) => (
                <div key={log.id} style={{ padding: '12px 20px', borderTop: i === 0 ? 'none' : '1px solid #f9fafb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: '0 0 2px', fontSize: '13px', fontWeight: '500', color: '#111827' }}>{log.userName}</p>
                    <p style={{ margin: 0, fontSize: '11px', color: '#6b7280' }}>{formatDate(log.checkIn)} · {formatTime(log.checkIn)}</p>
                  </div>
                  <span style={{
                    padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                    background: log.checkOut ? '#dcfce7' : '#fef9c3',
                    color: log.checkOut ? '#166534' : '#854d0e'
                  }}>
                    {log.checkOut ? 'Complete' : 'In Progress'}
                  </span>
                </div>
              ))}
              {attendance.length === 0 && (
                <div style={{ padding: '24px', textAlign: 'center', color: '#9ca3af', fontSize: '13px' }}>No attendance records yet</div>
              )}
            </div>

            {/* Recent Performance */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#111827' }}>Recent Performance</h3>
                <button onClick={() => setActiveTab('performance')} style={{ fontSize: '12px', color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer' }}>View all →</button>
              </div>
              {performance.slice(0, 5).map((log, i) => (
                <div key={log.id} style={{ padding: '12px 20px', borderTop: i === 0 ? 'none' : '1px solid #f9fafb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1, marginRight: '12px' }}>
                    <p style={{ margin: '0 0 2px', fontSize: '13px', fontWeight: '500', color: '#111827' }}>{log.userName}</p>
                    <p style={{ margin: 0, fontSize: '11px', color: '#6b7280' }}>{log.tasks.substring(0, 50)}{log.tasks.length > 50 ? '...' : ''}</p>
                  </div>
                  <span style={{
                    padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                    background: log.rating >= 8 ? '#dcfce7' : log.rating >= 5 ? '#fef9c3' : '#fee2e2',
                    color: log.rating >= 8 ? '#166534' : log.rating >= 5 ? '#854d0e' : '#dc2626'
                  }}>
                    {log.rating}/10
                  </span>
                </div>
              ))}
              {performance.length === 0 && (
                <div style={{ padding: '24px', textAlign: 'center', color: '#9ca3af', fontSize: '13px' }}>No performance entries yet</div>
              )}
            </div>

            {/* Goals Summary */}
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden', gridColumn: '1 / -1' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#111827' }}>Team Goals</h3>
                <button onClick={() => setActiveTab('goals')} style={{ fontSize: '12px', color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer' }}>View all →</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {goals.slice(0, 3).map((goal, i) => (
                  <div key={goal.id} style={{ padding: '16px 20px', borderRight: i < 2 ? '1px solid #f3f4f6' : 'none' }}>
                    <p style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: '600', color: '#111827' }}>{goal.title}</p>
                    <p style={{ margin: '0 0 8px', fontSize: '11px', color: '#6b7280' }}>{goal.userName} · Due {formatDate(goal.deadline)}</p>
                    <div style={{ background: '#f3f4f6', borderRadius: '10px', height: '6px', marginBottom: '4px' }}>
                      <div style={{
                        height: '6px', borderRadius: '10px', width: `${goal.progress}%`,
                        background: goal.progress === 100 ? '#10b981' : goal.progress >= 50 ? '#f59e0b' : '#ef4444',
                        transition: 'width 0.3s'
                      }} />
                    </div>
                    <p style={{ margin: 0, fontSize: '11px', color: '#6b7280' }}>{goal.progress}% complete</p>
                  </div>
                ))}
                {goals.length === 0 && (
                  <div style={{ padding: '24px', textAlign: 'center', color: '#9ca3af', fontSize: '13px', gridColumn: '1/-1' }}>No goals yet</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ATTENDANCE TAB */}
        {activeTab === 'attendance' && (
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6' }}>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>All Attendance Records</h3>
            </div>
            {attendance.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af', fontSize: '14px' }}>No attendance records yet</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f9fafb' }}>
                    {['Employee', 'Date', 'Check In', 'Check Out', 'Hours', 'Status'].map(h => (
                      <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: '11px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((log, i) => (
                    <tr key={log.id} style={{ borderTop: '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                      <td style={{ padding: '14px 20px', fontSize: '13px', fontWeight: '500', color: '#111827' }}>{log.userName}</td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#374151' }}>{formatDate(log.checkIn)}</td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#374151' }}>{formatTime(log.checkIn)}</td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#374151' }}>{formatTime(log.checkOut)}</td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#374151' }}>{log.hoursWorked ? `${log.hoursWorked} hrs` : 'In progress'}</td>
                      <td style={{ padding: '14px 20px' }}>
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
        )}

        {/* PERFORMANCE TAB */}
        {activeTab === 'performance' && (
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6' }}>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>All Performance Entries</h3>
            </div>
            {performance.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af', fontSize: '14px' }}>No performance entries yet</div>
            ) : (
              performance.map((log, i) => (
                <div key={log.id} style={{ padding: '20px 24px', borderTop: i === 0 ? 'none' : '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div>
                      <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: '600', color: '#111827' }}>{log.userName}</p>
                      <p style={{ margin: 0, fontSize: '13px', color: '#374151', lineHeight: 1.5 }}>{log.tasks}</p>
                    </div>
                    <span style={{
                      padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', marginLeft: '16px', whiteSpace: 'nowrap',
                      background: log.rating >= 8 ? '#dcfce7' : log.rating >= 5 ? '#fef9c3' : '#fee2e2',
                      color: log.rating >= 8 ? '#166534' : log.rating >= 5 ? '#854d0e' : '#dc2626'
                    }}>
                      {log.rating}/10
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>📅 {formatDate(log.createdAt)}</span>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>⏱ {log.hoursSpent} hrs</span>
                    {log.category && (
                      <span style={{ background: categoryColor[log.category]?.bg || '#f3f4f6', color: categoryColor[log.category]?.text || '#374151', padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' }}>
                        {log.category}
                      </span>
                    )}
                    {log.priority && (
                      <span style={{ background: priorityColor[log.priority]?.bg || '#f3f4f6', color: priorityColor[log.priority]?.text || '#374151', padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' }}>
                        {log.priority} Priority
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* GOALS TAB */}
        {activeTab === 'goals' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {goals.length === 0 ? (
              <div style={{ background: 'white', borderRadius: '16px', padding: '40px', textAlign: 'center', color: '#9ca3af', fontSize: '14px', border: '1px solid #e5e7eb' }}>No goals yet</div>
            ) : (
              goals.map(goal => (
                <div key={goal.id} style={{ background: 'white', borderRadius: '16px', padding: '20px 24px', border: '1px solid #e5e7eb', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      <p style={{ margin: '0 0 2px', fontSize: '15px', fontWeight: '600', color: '#111827' }}>{goal.title}</p>
                      <p style={{ margin: '0 0 2px', fontSize: '12px', color: '#6b7280' }}>👤 {goal.userName} · KPI: {goal.kpi}</p>
                      <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>📅 Deadline: {formatDate(goal.deadline)}</p>
                    </div>
                    <span style={{
                      padding: '4px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '700',
                      background: goal.progress === 100 ? '#dcfce7' : goal.progress >= 50 ? '#fef9c3' : '#fee2e2',
                      color: goal.progress === 100 ? '#166534' : goal.progress >= 50 ? '#854d0e' : '#dc2626'
                    }}>
                      {goal.progress}%
                    </span>
                  </div>
                  <div style={{ background: '#f3f4f6', borderRadius: '10px', height: '8px' }}>
                    <div style={{
                      height: '8px', borderRadius: '10px', width: `${goal.progress}%`,
                      background: goal.progress === 100 ? '#10b981' : goal.progress >= 50 ? '#f59e0b' : '#ef4444',
                      transition: 'width 0.3s'
                    }} />
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}