import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function Auth({ register }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      const data = await api(register ? '/auth/register' : '/auth/login', 'POST', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('name', data.name);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <h1>Smart Study Planner</h1>
      <form onSubmit={submit}>
        <h2>{register ? 'Register' : 'Login'}</h2>
        {register && <input name="name" placeholder="Name" value={form.name} onChange={change} required />}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="password" type="password" placeholder="Password" minLength="6" value={form.password} onChange={change} required />
        {error && <p className="error">{error}</p>}
        <button>{register ? 'Register' : 'Login'}</button>
        <Link to={register ? '/login' : '/register'}>{register ? 'Already registered? Login' : 'New user? Register'}</Link>
      </form>
    </main>
  );
}
