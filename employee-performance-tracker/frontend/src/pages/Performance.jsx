import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function Performance() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [logs, setLogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    tasks: '',
    hoursSpent: '',
    rating: '5',
    priority: 'Medium',
    category: []
  });

  useEffect(() => { fetchLogs(); }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/performance/my-logs/${user.id}`);
      setLogs(res.data.logs);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async () => {
    if (!form.tasks || !form.hoursSpent || form.category.length === 0) {
      setMessage('Please fill in all fields and select at least one category');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      await axios.post('http://localhost:4000/api/performance/add', {
        userId: user.id,
        userName: user.fullName,
        tasks: form.tasks,
        hoursSpent: parseFloat(form.hoursSpent),
        rating: parseInt(form.rating),
        priority: form.priority,
        category: form.category
      });
      setMessage('✅ Entry added successfully!');
      setForm({ tasks: '', hoursSpent: '', rating: '5', priority: 'Medium', category: [] });
      setShowForm(false);
      fetchLogs();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  const avgRating = logs.length
    ? (logs.reduce((sum, l) => sum + l.rating, 0) / logs.length).toFixed(1)
    : 0;

  const totalHours = logs.reduce((sum, l) => sum + l.hoursSpent, 0).toFixed(1);

  const priorityConfig = {
    High:   { bg: '#fee2e2', text: '#dc2626', border: '#fca5a5', dot: '#ef4444' },
    Medium: { bg: '#fef9c3', text: '#854d0e', border: '#fde68a', dot: '#f59e0b' },
    Low:    { bg: '#dcfce7', text: '#166534', border: '#86efac', dot: '#22c55e' }
  };

  const categoryConfig = {
    Development: { icon: '💻', bg: '#dbeafe', text: '#1e40af' },
    Design:      { icon: '🎨', bg: '#f3e8ff', text: '#7e22ce' },
    Meeting:     { icon: '🤝', bg: '#fef9c3', text: '#854d0e' },
    Research:    { icon: '🔍', bg: '#dcfce7', text: '#065f46' }
  };

  const inputStyle = {
    width: '100%', padding: '10px 14px',
    border: '1.5px solid #e5e7eb', borderRadius: '8px',
    fontSize: '13px', outline: 'none',
    boxSizing: 'border-box', fontFamily: 'inherit',
    background: 'white', color: '#111827'
  };

  const labelStyle = {
    fontSize: '12px', fontWeight: '600',
    color: '#374151', display: 'block', marginBottom: '6px'
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar user={user} />

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#065f46', margin: 0 }}>
              Performance Log
            </h2>
            <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '4px' }}>
              Track your daily tasks and performance
            </p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); setMessage(''); }}
            style={{
              background: showForm ? '#f3f4f6' : 'linear-gradient(135deg, #065f46, #10b981)',
              color: showForm ? '#374151' : 'white',
              border: 'none', padding: '10px 20px',
              borderRadius: '10px', fontSize: '14px',
              fontWeight: '600', cursor: 'pointer'
            }}
          >
            {showForm ? '✕ Cancel' : '+ Add Entry'}
          </button>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Total Entries', value: logs.length, color: '#dbeafe', text: '#1e40af' },
            { label: 'Avg Rating', value: `${avgRating} / 10`, color: '#dcfce7', text: '#065f46' },
            { label: 'Total Hours Logged', value: `${totalHours} hrs`, color: '#f3e8ff', text: '#7e22ce' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'white', borderRadius: '14px', padding: '20px',
              border: '1px solid #e5e7eb', textAlign: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
            }}>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {s.label}
              </p>
              <span style={{
                background: s.color, color: s.text,
                padding: '6px 14px', borderRadius: '20px',
                fontSize: '15px', fontWeight: '700'
              }}>{s.value}</span>
            </div>
          ))}
        </div>

        {/* Add Entry Form */}
        {showForm && (
          <div style={{
            background: 'white', borderRadius: '16px', padding: '28px',
            border: '1px solid #e5e7eb', marginBottom: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{ margin: '0 0 20px', fontSize: '16px', fontWeight: '600', color: '#111827' }}>
              New Performance Entry
            </h3>

            {message && (
              <div style={{
                background: message.includes('✅') ? '#f0fdf4' : '#fef2f2',
                color: message.includes('✅') ? '#166534' : '#dc2626',
                padding: '10px 14px', borderRadius: '8px',
                fontSize: '13px', marginBottom: '16px',
                border: `1px solid ${message.includes('✅') ? '#86efac' : '#fca5a5'}`
              }}>{message}</div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* Tasks */}
              <div>
                <label style={labelStyle}>Tasks Completed Today</label>
                <textarea
                  value={form.tasks}
                  onChange={e => setForm({ ...form, tasks: e.target.value })}
                  placeholder="Describe what you worked on today..."
                  rows={3}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              {/* Category — multi select toggle buttons */}
              <div>
                <label style={labelStyle}>
                  Category <span style={{ color: '#9ca3af', fontWeight: '400' }}>(select one or more)</span>
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['Development', 'Design', 'Meeting', 'Research'].map(c => {
                    const selected = form.category.includes(c);
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setForm({
                            ...form,
                            category: selected
                              ? form.category.filter(item => item !== c)
                              : [...form.category, c]
                          });
                        }}
                        style={{
                          padding: '8px 16px', borderRadius: '20px',
                          border: `2px solid ${selected ? categoryConfig[c].text : '#e5e7eb'}`,
                          background: selected ? categoryConfig[c].bg : 'white',
                          color: selected ? categoryConfig[c].text : '#6b7280',
                          fontSize: '13px', fontWeight: '600',
                          cursor: 'pointer', display: 'flex',
                          alignItems: 'center', gap: '6px',
                          transition: 'all 0.15s'
                        }}
                      >
                        {categoryConfig[c].icon} {c}
                        {selected && <span style={{ fontSize: '11px' }}>✓</span>}
                      </button>
                    );
                  })}
                </div>

                {/* Selected preview */}
                {form.category.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#9ca3af', alignSelf: 'center' }}>Selected:</span>
                    {form.category.map(cat => (
                      <span key={cat} style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '3px 10px', borderRadius: '20px',
                        background: categoryConfig[cat].bg, color: categoryConfig[cat].text,
                        fontSize: '11px', fontWeight: '600'
                      }}>
                        {categoryConfig[cat].icon} {cat}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Priority */}
              <div>
                <label style={labelStyle}>Priority Level</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['High', 'Medium', 'Low'].map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setForm({ ...form, priority: p })}
                      style={{
                        flex: 1, padding: '10px 8px', borderRadius: '8px',
                        border: `2px solid ${form.priority === p ? priorityConfig[p].border : '#e5e7eb'}`,
                        background: form.priority === p ? priorityConfig[p].bg : 'white',
                        color: form.priority === p ? priorityConfig[p].text : '#6b7280',
                        fontSize: '12px', fontWeight: '600', cursor: 'pointer',
                        transition: 'all 0.15s'
                      }}
                    >
                      <div style={{
                        width: '8px', height: '8px', borderRadius: '50%',
                        background: priorityConfig[p].dot, margin: '0 auto 4px'
                      }} />
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hours + Rating */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={labelStyle}>Hours Spent</label>
                  <input
                    type="number" min="0" max="24" step="0.5"
                    value={form.hoursSpent}
                    onChange={e => setForm({ ...form, hoursSpent: e.target.value })}
                    placeholder="e.g. 7.5"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Self Rating (1–10)</label>
                  <select
                    value={form.rating}
                    onChange={e => setForm({ ...form, rating: e.target.value })}
                    style={inputStyle}
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <option key={n} value={n}>
                        {n} — {n <= 3 ? 'Needs Improvement' : n <= 6 ? 'Average' : n <= 8 ? 'Good' : 'Excellent'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  background: loading ? '#6ee7b7' : 'linear-gradient(135deg, #065f46, #10b981)',
                  color: 'white', border: 'none', padding: '13px',
                  borderRadius: '8px', fontSize: '14px', fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Saving...' : 'Submit Entry'}
              </button>
            </div>
          </div>
        )}

        {/* Logs List */}
        <div style={{
          background: 'white', borderRadius: '16px',
          border: '1px solid #e5e7eb', overflow: 'hidden',
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
        }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#111827' }}>My Entries</h3>
          </div>

          {logs.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af', fontSize: '14px' }}>
              No entries yet. Click "+ Add Entry" to log your first performance entry!
            </div>
          ) : (
            logs.map((log, i) => (
              <div key={log.id} style={{
                padding: '20px 24px',
                borderTop: i === 0 ? 'none' : '1px solid #f3f4f6',
                background: i % 2 === 0 ? 'white' : '#fafafa'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <p style={{ margin: 0, fontSize: '14px', color: '#111827', fontWeight: '500', lineHeight: 1.5, flex: 1, marginRight: '16px' }}>
                    {log.tasks}
                  </p>
                  <span style={{
                    background: log.rating >= 8 ? '#dcfce7' : log.rating >= 5 ? '#fef9c3' : '#fee2e2',
                    color: log.rating >= 8 ? '#166534' : log.rating >= 5 ? '#854d0e' : '#dc2626',
                    padding: '4px 12px', borderRadius: '20px',
                    fontSize: '11px', fontWeight: '600', whiteSpace: 'nowrap'
                  }}>
                    {log.rating >= 8 ? 'Excellent' : log.rating >= 5 ? 'Average' : 'Needs Work'}
                  </span>
                </div>

                {/* Tags Row */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>📅 {formatDate(log.createdAt)}</span>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>⏱ {log.hoursSpent} hrs</span>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>⭐ {log.rating}/10</span>

                  {/* Show all selected categories */}
                  {Array.isArray(log.category)
                    ? log.category.map(cat => (
                        <span key={cat} style={{
                          background: categoryConfig[cat]?.bg || '#f3f4f6',
                          color: categoryConfig[cat]?.text || '#374151',
                          padding: '2px 10px', borderRadius: '20px',
                          fontSize: '11px', fontWeight: '600'
                        }}>
                          {categoryConfig[cat]?.icon} {cat}
                        </span>
                      ))
                    : log.category && (
                        <span style={{
                          background: categoryConfig[log.category]?.bg || '#f3f4f6',
                          color: categoryConfig[log.category]?.text || '#374151',
                          padding: '2px 10px', borderRadius: '20px',
                          fontSize: '11px', fontWeight: '600'
                        }}>
                          {categoryConfig[log.category]?.icon} {log.category}
                        </span>
                      )
                  }

                  {log.priority && (
                    <span style={{
                      background: priorityConfig[log.priority]?.bg || '#f3f4f6',
                      color: priorityConfig[log.priority]?.text || '#374151',
                      padding: '2px 10px', borderRadius: '20px',
                      fontSize: '11px', fontWeight: '600',
                      display: 'inline-flex', alignItems: 'center', gap: '4px'
                    }}>
                      <span style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: priorityConfig[log.priority]?.dot,
                        display: 'inline-block'
                      }} />
                      {log.priority} Priority
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}