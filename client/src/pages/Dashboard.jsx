import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';

const pad = n => String(n).padStart(2, '0');

function SessionCard({ s, label, onToggle, onDelete }) {
  return (
    <li className={label.replace(' ', '')}>
      <b>{s.subject}: {s.topic}</b>
      <span>{s.studyDate} at {s.reminderTime}, {s.duration} min</span>
      <em>{label || s.status}</em>
      <div>
        <button onClick={() => onToggle(s)}>{s.status === 'Pending' ? 'Mark Completed' : 'Mark Pending'}</button>
        <Link to={`/edit/${s._id}`}>Edit</Link>
        <button onClick={() => onDelete(s._id)}>Delete</button>
      </div>
    </li>
  );
}

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [now, setNow] = useState(new Date());
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const load = () => api('/sessions').then(setList).catch(e => setError(e.message));

  useEffect(() => {
    load();
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const label = s => {
    if (s.status !== 'Pending') return '';
    if (s.studyDate < today) return 'Overdue';
    return s.studyDate === today && s.reminderTime <= time ? 'Due Now' : '';
  };

  const toggle = async s => {
    try {
      await api(`/sessions/${s._id}`, 'PUT', { status: s.status === 'Pending' ? 'Completed' : 'Pending' });
      load();
    } catch (e) { setError(e.message); }
  };
  const remove = async id => {
    if (!confirm('Delete this session?')) return;
    try { await api(`/sessions/${id}`, 'DELETE'); load(); } catch (e) { setError(e.message); }
  };

  const todays = list.filter(s => s.studyDate === today);
  const done = todays.filter(s => s.status === 'Completed');
  const show = items => items.length
    ? <ul>{items.map(s => <SessionCard key={s._id} s={s} label={label(s)} onToggle={toggle} onDelete={remove} />)}</ul>
    : <p>No sessions.</p>;

  return (
    <main>
      <header>
        <h1>Hi, {localStorage.getItem('name')}</h1>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }}>Logout</button>
      </header>
      {error && <p className="error">{error}</p>}
      <section className="summary">
        <b>Today's progress: {done.length} / {todays.length} completed</b>
        <progress value={done.length} max={todays.length || 1} />
        <span>{done.reduce((sum, s) => sum + s.duration, 0)} minutes completed</span>
      </section>
      <Link className="add" to="/add">+ Add Session</Link>
      <h2>Today</h2>
      {show(todays)}
      <h2>Other sessions</h2>
      {show(list.filter(s => s.studyDate !== today))}
    </main>
  );
}
