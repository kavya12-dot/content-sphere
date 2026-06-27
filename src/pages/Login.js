import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setMessage('success');
        setTimeout(() => navigate('/'), 1200);
      } else {
        setMessage(data.error || 'Login failed');
      }
    } catch (err) {
      setMessage('Could not reach the server. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-eyebrow">Member sign in</div>
        <h1 className="form-heading">Welcome back</h1>
        <p className="form-subtext">Sign in to read and write notes.</p>

        {message === 'success' && (
          <div className="form-message success">Signed in. Taking you to the index…</div>
        )}
        {message && message !== 'success' && (
          <div className="form-message error">{message}</div>
        )}

        <div className="form-field">
          <label className="form-label">Email</label>
          <input name="email" type="email" placeholder="you@university.edu" onChange={handleChange} className="form-input" />
        </div>

        <div className="form-field">
          <label className="form-label">Password</label>
          <input name="password" type="password" placeholder="••••••••" onChange={handleChange} className="form-input" />
        </div>

        <button onClick={handleSubmit} disabled={loading} className="btn-primary" style={{ width: '100%', textAlign: 'center', padding: '13px', fontSize: '15px', marginTop: '6px' }}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>

        <div className="form-footer-link">
  New here?{' '}
  <span onClick={() => navigate('/register')} style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>
    Create an account
  </span>
</div>
      </div>
    </div>
  );
}

export default Login;