import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const StarRating = ({ value, onChange }) => (
  <div style={{ display: 'flex', gap: 4 }}>
    {[1, 2, 3, 4, 5].map((star) => (
      <button key={star} type="button" onClick={() => onChange?.(star)} style={{
        background: 'none', border: 'none', cursor: onChange ? 'pointer' : 'default',
        color: star <= value ? 'var(--accent)' : 'var(--border)',
        fontSize: '1.3rem', padding: 0, lineHeight: 1,
      }}>
        {star <= value ? '★' : '☆'}
      </button>
    ))}
  </div>
);

const Reviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ total: 0, avgRating: 0 });
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchReviews = useCallback(async () => {
    try {
      const { data } = await API.get('/reviews');
      setReviews(data.reviews);
      setStats(data.stats);
    } catch { /* silent */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true); setError('');
    try {
      await API.post('/reviews', { text: text.trim(), rating });
      setText(''); setRating(5);
      fetchReviews();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    try { await API.delete(`/reviews/${id}`); fetchReviews(); } catch { /* silent */ }
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <h1 className="page-title">Reviews</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>See what people think about USTAADI. Share your own experience!</p>

      {stats.total > 0 && (
        <div className="card" style={{ padding: 20, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>{stats.avgRating}</div>
            <StarRating value={Math.round(stats.avgRating)} />
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Based on {stats.total} review{stats.total !== 1 ? 's' : ''}</div>
        </div>
      )}

      {user && (
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 12 }}>Write a Review</h3>
          {error && <div className="error-text" style={{ marginBottom: 12 }}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 6 }}>Rating</label>
              <StarRating value={rating} onChange={setRating} />
            </div>
            <div className="form-group" style={{ marginBottom: 12 }}>
              <textarea value={text} onChange={(e) => setText(e.target.value)} className="form-input" placeholder="Share your experience with USTAADI..." maxLength={1000} required rows={4} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Review'}</button>
          </form>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>Loading...</div>
      ) : reviews.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>No reviews yet.</p>
          {!user && <Link to="/register" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Be the first to review</Link>}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {reviews.map((review) => (
            <div key={review._id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Link to={`/user/${review.user?._id}`} style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontWeight: 600, fontSize: '0.85rem', flexShrink: 0 }}>
                    {review.user?.avatar ? <img src={review.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : review.user?.name?.charAt(0).toUpperCase()}
                  </Link>
                  <div>
                    <Link to={`/user/${review.user?._id}`} style={{ fontWeight: 600, fontSize: '0.9rem' }}>{review.user?.name}</Link>
                    <StarRating value={review.rating} />
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(review.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  {user && (review.user?._id === user._id || user.role === 'admin') && (
                    <button onClick={() => handleDelete(review._id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', fontSize: '0.75rem', cursor: 'pointer' }}>Delete</button>
                  )}
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginLeft: 46 }}>{review.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reviews;
