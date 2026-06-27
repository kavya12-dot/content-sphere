import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ArticleDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summarizing, setSummarizing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch('/api/articles/' + slug)
      .then(res => res.json())
      .then(data => {
        setArticle(data);
        setLoading(false);
        if (data && data._id) {
          fetch('/api/articles/' + data._id + '/similar')
            .then(res => res.json())
            .then(setSimilar)
            .catch(() => setSimilar([]));
        }
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const res = await fetch('/api/articles/' + article._id + '/summarize', {
        method: 'POST'
      });
      const data = await res.json();
      if (res.ok) {
        setArticle({ ...article, summary: data.summary });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setSummarizing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    setDeleting(true);
    try {
      const res = await fetch('/api/articles/' + article._id, {
        method: 'DELETE'
      });
      if (res.ok) {
        window.location.href = '/';
      }
    } catch (err) {
      console.log(err);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '60px', fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>Loading…</p>;
  if (!article || article.error) return <p style={{ textAlign: 'center', marginTop: '60px', fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>Article not found.</p>;

  const hasSummary = article.summary && article.summary.short;

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '56px 24px 80px' }}>

      {/* Top action bar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => navigate('/edit/' + article._id)}
          style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600, color: 'var(--ink)', background: 'none', border: '1px solid var(--ink)', borderRadius: '3px', padding: '6px 14px', cursor: 'pointer' }}>
          Edit article
        </button>
        <button onClick={handleDelete} disabled={deleting}
          style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600, color: '#c00', background: 'none', border: '1px solid #c00', borderRadius: '3px', padding: '6px 14px', cursor: deleting ? 'not-allowed' : 'pointer' }}>
          {deleting ? 'Deleting…' : 'Delete article'}
        </button>
      </div>

      {article.subject && <div className="article-subject" style={{ marginBottom: '12px' }}>{article.subject}</div>}
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: '600', color: 'var(--ink)', marginBottom: '12px', lineHeight: '1.2' }}>
        {article.title}
      </h1>
      <div className="article-stats" style={{ marginBottom: '24px' }}>
        {article.readTime} min read · {article.views} views
        {article.author && article.author.name ? ' · ' + article.author.name : ''}
      </div>

      <div className="article-tags" style={{ marginBottom: '32px' }}>
        {article.tags && article.tags.map(tag => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
      </div>

      {/* Summary section */}
      <div style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '20px', marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div className="section-eyebrow" style={{ marginBottom: 0 }}>Summary</div>
          <button onClick={handleSummarize} disabled={summarizing}
            style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600, color: 'var(--accent)', background: 'none', border: '1px solid var(--accent)', borderRadius: '3px', padding: '5px 12px', cursor: summarizing ? 'not-allowed' : 'pointer' }}>
            {summarizing ? 'Generating…' : hasSummary ? 'Regenerate' : 'Generate summary'}
          </button>
        </div>

        {hasSummary ? (
          <>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--ink-soft)', lineHeight: '1.6', marginBottom: '14px' }}>
              {article.summary.short}
            </p>
            {article.summary.keyPoints && article.summary.keyPoints.length > 0 && (
              <ul style={{ paddingLeft: '18px' }}>
                {article.summary.keyPoints.map((point, i) => (
                  <li key={i} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--ink-soft)', marginBottom: '6px' }}>{point}</li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--ink-soft)' }}>
            No summary yet — click "Generate summary" to create one.
          </p>
        )}
      </div>

      {/* Article content */}
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: '1.8', color: 'var(--ink)', whiteSpace: 'pre-wrap', marginBottom: '48px' }}>
        {article.content}
      </div>

      {/* Related notes */}
      {similar.length > 0 && (
        <div style={{ borderTop: '2px solid var(--ink)', paddingTop: '28px' }}>
          <div className="section-eyebrow" style={{ marginBottom: '16px' }}>Related notes</div>
          {similar.map(item => (
            <a href={'/article/' + item.slug} key={item._id} className="article-row" style={{ padding: '16px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div className="article-title" style={{ fontSize: '18px', marginBottom: '4px' }}>{item.title}</div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600, color: 'var(--accent)', whiteSpace: 'nowrap', marginLeft: '12px' }}>
                  {item.similarity}% match
                </span>
              </div>
              <div className="article-stats">{item.subject}</div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default ArticleDetail;