import React, { useState, useEffect } from 'react';

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/articles')
      .then(res => res.json())
      .then(data => {
        setArticles(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '56px 24px 80px' }}>
      <div className="section-eyebrow">Issue 01 — Student Notes</div>
      <h1 className="section-title">Latest from the index</h1>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--ink-soft)', marginBottom: '40px' }}>
        Notes, write-ups and explainers shared by students, indexed as they're published.
      </p>

      {loading && (
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--ink-soft)', fontSize: '14px' }}>Loading index…</p>
      )}

      {!loading && articles.length === 0 && (
        <div className="empty-state">
          <h3>Nothing indexed yet</h3>
          <p>Be the first student to add an entry.</p>
          <a href="/write" className="btn-primary">Write the first entry</a>
        </div>
      )}

      {!loading && articles.map(article => (
        <a href={'/article/' + article.slug} key={article._id} className="article-row">
          <div className="article-meta-row">
            {article.subject && <span className="article-subject">{article.subject}</span>}
          </div>
          <div className="article-title">{article.title}</div>
          <p className="article-excerpt">
            {article.summary && article.summary.short ? article.summary.short : (article.content || '').substring(0, 160) + '…'}
          </p>
          <div className="article-tags">
            {article.tags && article.tags.map(tag => (
              <span key={tag} className="tag-pill">{tag}</span>
            ))}
          </div>
          <div className="article-stats">{article.readTime} min read · {article.views} views</div>
        </a>
      ))}
    </div>
  );
}

export default Home;