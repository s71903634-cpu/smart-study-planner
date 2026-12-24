import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';

export default function SessionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ subject: '', topic: '', studyDate: '', duration: '', reminderTime: '', status: 'Pending' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) api(`/sessions/${id}`).then(setForm).catch(e => setError(e.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    if (!form.subject.trim() || !form.topic.trim()) return setError('Subject and topic are required');
    if (Number(form.duration) <= 0) return setError('Duration must be greater than 0');
    try {
      await api(id ? `/sessions/${id}` : '/sessions', id ? 'PUT' : 'POST', form);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  const field = (name, text, type = 'text') => (
    <label>{text}
      <input type={type} min={type === 'number' ? 1 : undefined} value={form[name]} required
        onChange={e => setForm({ ...form, [name]: e.target.value })} />
    </label>
  );

  return (
    <main>
      <form onSubmit={submit}>
        <h2>{id ? 'Edit' : 'Add'} Session</h2>
        {field('subject', 'Subject')}
        {field('topic', 'Topic')}
        {field('studyDate', 'Study date', 'date')}
        {field('duration', 'Duration (minutes)', 'number')}
        {field('reminderTime', 'Reminder time', 'time')}
        <label>Status
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option>Pending</option><option>Completed</option>
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button>Save</button>
        <Link to="/">Cancel</Link>
      </form>
    </main>
  );
}
