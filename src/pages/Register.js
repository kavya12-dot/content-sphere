import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', institution: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          passwordHash: form.password,
          institution: form.institution
        })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('success');
        setTimeout(() => navigate('/login'), 1200);
      } else {
        setMessage(data.error || 'Registration failed');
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
        <div className="form-eyebrow">New account</div>
        <h1 className="form-heading">Join the index</h1>
        <p className="form-subtext">Create an account to read and publish notes.</p>

        {message === 'success' && (
          <div className="form-message success">Account created. Taking you to sign in…</div>
        )}
        {message && message !== 'success' && (
          <div className="form-message error">{message}</div>
        )}

        <div className="form-field">
          <label className="form-label">Full name</label>
          <input name="name" placeholder="Kavya Gandla" onChange={handleChange} className="form-input" />
        </div>

        <div className="form-field">
          <label className="form-label">Email</label>
          <input name="email" type="email" placeholder="you@university.edu" onChange={handleChange} className="form-input" />
        </div>

        <div className="form-field">
          <label className="form-label">Password</label>
          <input name="password" type="password" placeholder="Create a password" onChange={handleChange} className="form-input" />
        </div>

        <div className="form-field">
          <label className="form-label">Institution</label>
          <input name="institution" placeholder="JNTU Hyderabad" onChange={handleChange} className="form-input" />
        </div>

        <button onClick={handleSubmit} disabled={loading} className="btn-primary" style={{ width: '100%', textAlign: 'center', padding: '13px', fontSize: '15px', marginTop: '6px' }}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>

        <div className="form-footer-link">
  Already a member?{' '}
  <span onClick={() => navigate('/login')} style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>
    Sign in
  </span>
</div>
      </div>
    </div>
  );
}

export default Register;