import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const getEmbedUrl = (url, source) => {
  if (source === 'youtube') {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  }
  if (source === 'facebook') {
    const match = url.match(/facebook\.com\/.*\/videos\/(\d+)/);
    return match ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}` : url;
  }
  if (source === 'tiktok') {
    return `https://www.tiktok.com/embed/v2/${url.split('/').pop()}`;
  }
  return url;
};

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [comments, setComments] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [replyText, setReplyText] = useState({});
  const [liked, setLiked] = useState(false);

  const fetchCourse = useCallback(async () => {
    try {
      const { data } = await API.get(`/courses/${id}`);
      setCourse(data.course);
      setLiked(data.course.likedBy?.includes(user?._id) || false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id, user]);

  const fetchComments = useCallback(async () => {
    try {
      const { data } = await API.get(`/comments/course/${id}`);
      setComments(data.comments);
    } catch { /* silent */ }
  }, [id]);

  const fetchProgress = useCallback(async () => {
    if (!user) return;
    try {
      const { data } = await API.get(`/users/${user._id}/progress`);
      const p = data.progress.find((pr) => pr.course?._id === id);
      if (p) setProgress(p.completedLessons || []);
    } catch { /* silent */ }
  }, [id, user]);

  useEffect(() => { fetchCourse(); }, [fetchCourse]);
  useEffect(() => { fetchComments(); }, [fetchComments]);
  useEffect(() => { fetchProgress(); }, [fetchProgress]);

  const handleLike = async () => {
    try {
      const { data } = await API.put(`/courses/${id}/like`);
      setLiked(data.liked);
      setCourse((prev) => ({ ...prev, likeCount: data.likeCount }));
    } catch { /* silent */ }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await API.post('/comments', { course: id, text: commentText });
      setCommentText('');
      fetchComments();
    } catch { /* silent */ }
  };

  const handleAddReply = async (parentId) => {
    if (!replyText[parentId]?.trim()) return;
    try {
      await API.post('/comments', { course: id, text: replyText[parentId], parentComment: parentId });
      setReplyText({ ...replyText, [parentId]: '' });
      fetchComments();
    } catch { /* silent */ }
  };

  const handleToggleLesson = async (lessonId) => {
    try {
      const { data } = await API.put(`/users/progress/${id}`, { lessonId });
      setProgress(data.progress.completedLessons || []);
    } catch { /* silent */ }
  };

  if (loading) return <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 60 }}>Loading...</div>;
  if (!course) return <div className="container" style={{ padding: 60, textAlign: 'center', color: 'var(--text-muted)' }}>Course not found</div>;

  const totalLessons = course.lessons?.length || 0;
  const completedCount = progress.length;
  const lesson = course.lessons[currentLesson];

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
        <div>
          <div className="card" style={{ overflow: 'hidden', marginBottom: 20 }}>
            <div style={{ position: 'relative', paddingBottom: '56.25%', background: '#000' }}>
              {lesson?.videoUrl ? (
                ['youtube', 'facebook', 'tiktok'].includes(lesson.videoSource) ? (
                  <iframe src={getEmbedUrl(lesson.videoUrl, lesson.videoSource)} title={lesson.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }} allowFullScreen />
                ) : (
                  <video src={lesson.videoUrl} controls style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }} />
                )
              ) : (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>No video URL</div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700 }}>{lesson?.title || course.title}</h1>
            <button onClick={handleLike} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: liked ? 'var(--accent)' : 'var(--text-muted)', fontSize: '0.9rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
              {course.likeCount || 0}
            </button>
          </div>

          <div className="progress-bar" style={{ marginBottom: 4 }}>
            <div className="progress-bar-fill" style={{ width: `${totalLessons ? (completedCount / totalLessons) * 100 : 0}%` }} />
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 20 }}>{completedCount}/{totalLessons} lessons completed</div>

          <div className="lesson-nav">
            <button disabled={currentLesson === 0} onClick={() => setCurrentLesson((p) => Math.max(0, p - 1))}>← Previous</button>
            <button disabled={currentLesson >= totalLessons - 1} onClick={() => setCurrentLesson((p) => Math.min(totalLessons - 1, p + 1))}>Next →</button>
            <button onClick={() => lesson?._id && handleToggleLesson(lesson._id)} style={{
              padding: '12px 20px', background: progress.includes(lesson?._id) ? 'var(--accent)' : 'var(--bg-card)',
              border: `1px solid ${progress.includes(lesson?._id) ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 'var(--radius)', color: progress.includes(lesson?._id) ? 'var(--bg-primary)' : 'var(--text-primary)',
              cursor: 'pointer', fontWeight: 500, fontSize: '0.85rem',
            }}>
              {progress.includes(lesson?._id) ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>

          <div className="card" style={{ padding: 24, marginTop: 24 }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 12 }}>Description</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{course.description}</p>
          </div>

          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>Comments ({comments.length})</h3>
            <form onSubmit={handleAddComment} style={{ marginBottom: 20 }}>
              <textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} className="form-input" placeholder="Add a comment..." rows={3} />
              <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 8 }}>Comment</button>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {comments.map((c) => (
                <div key={c._id} className="card" style={{ padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <Link to={`/user/${c.user?._id}`} style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontWeight: 600, fontSize: '0.8rem', flexShrink: 0 }}>
                      {c.user?.avatar ? <img src={c.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : c.user?.name?.charAt(0).toUpperCase()}
                    </Link>
                    <Link to={`/user/${c.user?._id}`} style={{ fontWeight: 600, fontSize: '0.85rem' }}>{c.user?.name}</Link>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginLeft: 42 }}>{c.text}</p>
                  <div style={{ marginLeft: 42, marginTop: 8 }}>
                    <input value={replyText[c._id] || ''} onChange={(e) => setReplyText({ ...replyText, [c._id]: e.target.value })} className="form-input" placeholder="Reply..." style={{ fontSize: '0.82rem', padding: '8px 12px' }} />
                    <button onClick={() => handleAddReply(c._id)} className="btn btn-outline btn-sm" style={{ marginTop: 4, fontSize: '0.78rem' }}>Reply</button>
                  </div>
                  {c.replies?.map((r) => (
                    <div key={r._id} style={{ marginLeft: 42, marginTop: 12, padding: '12px 16px', background: 'var(--bg-primary)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <Link to={`/user/${r.user?._id}`} style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontWeight: 600, fontSize: '0.75rem', flexShrink: 0 }}>
                          {r.user?.avatar ? <img src={r.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : r.user?.name?.charAt(0).toUpperCase()}
                        </Link>
                        <Link to={`/user/${r.user?._id}`} style={{ fontWeight: 600, fontSize: '0.82rem' }}>{r.user?.name}</Link>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginLeft: 38 }}>{r.text}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: 16, position: 'sticky', top: 80 }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', fontWeight: 600, marginBottom: 4 }}>{course.title}</h3>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 16 }}>{course.level} · {course.category}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {course.lessons?.map((l, i) => (
              <button key={l._id} onClick={() => setCurrentLesson(i)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
                background: i === currentLesson ? 'var(--bg-card)' : 'transparent',
                border: i === currentLesson ? '1px solid var(--border)' : 'none',
                borderRadius: 'var(--radius)', cursor: 'pointer', textAlign: 'left', width: '100%',
                color: 'var(--text-primary)', fontSize: '0.82rem',
              }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 600, background: progress.includes(l._id) ? 'var(--accent)' : 'var(--border)', color: progress.includes(l._id) ? 'var(--bg-primary)' : 'var(--text-secondary)' }}>
                  {progress.includes(l._id) ? '✓' : i + 1}
                </span>
                <span style={{ flex: 1 }}>{l.title}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <Link to={`/user/${course.instructor?._id}`} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontWeight: 600, fontSize: '0.85rem', flexShrink: 0 }}>
                {course.instructor?.avatar ? <img src={course.instructor.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : course.instructor?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{course.instructor?.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Instructor</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
