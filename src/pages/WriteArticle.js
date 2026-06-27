import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function WriteArticle() {
  const [form, setForm] = useState({ title: '', content: '', subject: '', tags: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        setMessage('Sign in before publishing.');
        setLoading(false);
        return;
      }
      const slug = form.title.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const tagsArray = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      const words = form.content.split(' ').filter(w => w !== '');
      const readTime = Math.max(1, Math.ceil(words.length / 200));

      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          slug,
          content: form.content,
          subject: form.subject,
          tags: tagsArray,
          author: user._id,
          status: 'published',
          readTime
        })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('success');
        setTimeout(() => navigate('/article/' + data.article.slug), 1000);
      } else {
        setMessage(data.error || 'Could not publish');
      }
    } catch (err) {
      setMessage('Could not reach the server. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  const wordCount = form.content.split(' ').filter(w => w !== '').length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '56px 24px 80px' }}>
      <div className="section-eyebrow">New entry</div>
      <h1 className="section-title" style={{ marginBottom: '32px' }}>Write a note</h1>

      {message === 'success' && (
        <div className="form-message success">Published. Taking you to the article…</div>
      )}
      {message && message !== 'success' && (
        <div className="form-message error">{message}</div>
      )}

      <div className="form-field">
        <label className="form-label">Title</label>
        <input name="title" placeholder="Give your note a clear title" onChange={handleChange} className="form-input" style={{ fontFamily: 'var(--font-display)', fontSize: '20px' }} />
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <div className="form-field" style={{ flex: 1 }}>
          <label className="form-label">Subject</label>
          <input name="subject" placeholder="e.g. Data Structures" onChange={handleChange} className="form-input" />
        </div>
        <div className="form-field" style={{ flex: 1 }}>
          <label className="form-label">Tags</label>
          <input name="tags" placeholder="DSA, Trees, Beginners" onChange={handleChange} className="form-input" />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">Content</label>
        <textarea name="content" placeholder="Write your note here…" onChange={handleChange} rows={14} className="form-textarea" />
      </div>

      <div className="stat-strip">
        <span><strong>{wordCount}</strong> words</span>
        <span><strong>{readTime}</strong> min read</span>
        <span><strong>{form.content.length}</strong> characters</span>
      </div>

      <button onClick={handleSubmit} disabled={loading} className="btn-primary" style={{ width: '100%', textAlign: 'center', padding: '14px', fontSize: '15px' }}>
        {loading ? 'Publishing…' : 'Publish note'}
      </button>
    </div>
  );
}

export default WriteArticle;