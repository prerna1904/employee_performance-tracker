import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function Goals() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [goals, setGoals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ title: '', kpi: '', deadline: '' });

  useEffect(() => { fetchGoals(); }, []);

  const fetchGoals = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/goals/my-goals/${user.id}`);
      setGoals(res.data.goals);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async () => {
    if (!form.title || !form.kpi || !form.deadline) {
      setMessage('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await axios.post('http://localhost:4000/api/goals/add', {
        userId: user.id,
        userName: user.fullName,
        ...form
      });
      setMessage('✅ Goal added!');
      setForm({ title: '', kpi: '', deadline: '' });
      setShowForm(false);
      fetchGoals();
    } catch (err) {
      setMessage('Something went wrong');
    }
    setLoading(false);
  };

  const updateProgress = async (id, progress) => {
    try {
      await axios.patch(`http://localhost:4000/api/goals/progress/${id}`, { progress });
      fetchGoals();
    } catch (err) { console.error(err); }
  };

  const completed = goals.filter(g => g.progress === 100).length;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar user={user} />

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#7c2d12', margin: 0 }}>
              My Goals
            </h2>
            <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '4px' }}>
              Track your KPIs and progress
            </p>
          </div>
          <button onClick={() => setShowForm(!showForm)} style={{
            background: 'linear-gradient(135deg, #7c2d12, #f97316)',
            color: 'white', border: 'none', padding: '10px 20px',
            borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer'
          }}>
            {showForm ? '✕ Cancel' : '+ Add Goal'}
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Total Goals', value: goals.length, color: '#fef9c3', text: '#854d0e' },
            { label: 'Completed', value: completed, color: '#dcfce7', text: '#166534' },
            { label: 'In Progress', value: goals.length - completed, color: '#dbeafe', text: '#1e40af' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'white', borderRadius: '14px', padding: '20px',
              border: '1px solid #e5e7eb', textAlign: 'center'
            }}>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 8px' }}>{s.label}</p>
              <span style={{
                background: s.color, color: s.text,
                padding: '6px 14px', borderRadius: '20px',
                fontSize: '15px', fontWeight: '700'
              }}>{s.value}</span>
            </div>
          ))}
        </div>

        {/* Add Goal Form */}
        {showForm && (
          <div style={{
            background: 'white', borderRadius: '16px', padding: '24px',
            border: '1px solid #e5e7eb', marginBottom: '24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{ margin: '0 0 20px', fontSize: '16px', fontWeight: '600' }}>New Goal</h3>

            {message && (
              <div style={{
                background: message.includes('✅') ? '#f0fdf4' : '#fef2f2',
                color: message.includes('✅') ? '#166534' : '#dc2626',
                padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px'
              }}>{message}</div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Goal Title</label>
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Complete React module"
                  style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>KPI / Success Measure</label>
                <input value={form.kpi} onChange={e => setForm({ ...form, kpi: e.target.value })}
                  placeholder="e.g. Build 3 React components"
                  style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Deadline</label>
                <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <button onClick={handleSubmit} disabled={loading} style={{
                background: 'linear-gradient(135deg, #7c2d12, #f97316)',
                color: 'white', border: 'none', padding: '12px', borderRadius: '8px',
                fontSize: '14px', fontWeight: '600', cursor: 'pointer'
              }}>
                {loading ? 'Saving...' : 'Add Goal'}
              </button>
            </div>
          </div>
        )}

        {/* Goals List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {goals.length === 0 ? (
            <div style={{
              background: 'white', borderRadius: '16px', padding: '40px',
              textAlign: 'center', color: '#9ca3af', fontSize: '14px',
              border: '1px solid #e5e7eb'
            }}>
              No goals yet. Click "Add Goal" to set your first goal!
            </div>
          ) : (
            goals.map(goal => (
              <div key={goal.id} style={{
                background: 'white', borderRadius: '16px', padding: '20px 24px',
                border: '1px solid #e5e7eb', boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '600', color: '#111827' }}>{goal.title}</h4>
                    <p style={{ margin: '0 0 4px', fontSize: '12px', color: '#6b7280' }}>KPI: {goal.kpi}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>
                      Deadline: {new Date(goal.deadline).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <span style={{
                    background: goal.progress === 100 ? '#dcfce7' : goal.progress >= 50 ? '#fef9c3' : '#fee2e2',
                    color: goal.progress === 100 ? '#166534' : goal.progress >= 50 ? '#854d0e' : '#dc2626',
                    padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700'
                  }}>
                    {goal.progress}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div style={{ background: '#f3f4f6', borderRadius: '10px', height: '8px', marginBottom: '12px' }}>
                  <div style={{
                    height: '8px', borderRadius: '10px',
                    width: `${goal.progress}%`,
                    background: goal.progress === 100 ? '#10b981' : goal.progress >= 50 ? '#f59e0b' : '#ef4444',
                    transition: 'width 0.3s ease'
                  }} />
                </div>

                {/* Progress Buttons */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[0, 25, 50, 75, 100].map(p => (
                    <button key={p} onClick={() => updateProgress(goal.id, p)} style={{
                      padding: '4px 12px', borderRadius: '6px', fontSize: '12px',
                      fontWeight: '600', cursor: 'pointer', border: 'none',
                      background: goal.progress === p ? '#1e3a8a' : '#f3f4f6',
                      color: goal.progress === p ? 'white' : '#374151'
                    }}>
                      {p}%
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}