import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', subject: '', tags: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetch('/api/articles/id/' + id)
      .then(res => res.json())
      .then(data => {
        setForm({
          title: data.title || '',
          content: data.content || '',
          subject: data.subject || '',
          tags: data.tags ? data.tags.join(', ') : ''
        });
        setFetching(false);
      })
      .catch(() => setFetching(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const tagsArray = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      const words = form.content.split(' ').filter(w => w !== '');
      const readTime = Math.max(1, Math.ceil(words.length / 200));

      const res = await fetch('/api/articles/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          content: form.content,
          subject: form.subject,
          tags: tagsArray,
          readTime
        })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('success');
        setTimeout(() => navigate('/article/' + data.article.slug), 1000);
      } else {
        setMessage(data.error || 'Could not update');
      }
    } catch (err) {
      setMessage('Connection error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p style={{ textAlign: 'center', marginTop: '60px', fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>Loading…</p>;

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '56px 24px 80px' }}>
      <div className="section-eyebrow">Edit entry</div>
      <h1 className="section-title" style={{ marginBottom: '32px' }}>Edit article</h1>

      {message === 'success' && (
        <div className="form-message success">Updated! Taking you back…</div>
      )}
      {message && message !== 'success' && (
        <div className="form-message error">{message}</div>
      )}

      <div className="form-field">
        <label className="form-label">Title</label>
        <input name="title" value={form.title} onChange={handleChange} className="form-input"
          style={{ fontFamily: 'var(--font-display)', fontSize: '20px' }} />
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <div className="form-field" style={{ flex: 1 }}>
          <label className="form-label">Subject</label>
          <input name="subject" value={form.subject} onChange={handleChange} className="form-input" />
        </div>
        <div className="form-field" style={{ flex: 1 }}>
          <label className="form-label">Tags</label>
          <input name="tags" value={form.tags} onChange={handleChange} className="form-input" placeholder="DSA, Trees, Beginners" />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">Content</label>
        <textarea name="content" value={form.content} onChange={handleChange} rows={14} className="form-textarea" />
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button onClick={handleSubmit} disabled={loading} className="btn-primary"
          style={{ flex: 1, textAlign: 'center', padding: '14px', fontSize: '15px' }}>
          {loading ? 'Saving…' : 'Save changes'}
        </button>
        <button onClick={() => navigate(-1)} className="btn-secondary"
          style={{ padding: '14px 24px', fontSize: '15px' }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default EditArticle;