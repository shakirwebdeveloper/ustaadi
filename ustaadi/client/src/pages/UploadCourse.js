import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const UploadCourse = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', category: '', level: 'Beginner', tags: '',
  });
  const [lessons, setLessons] = useState([{ title: '', videoUrl: '', videoSource: 'youtube', duration: '' }]);
  const [thumbnail, setThumbnail] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLessonChange = (i, field, value) => {
    const updated = [...lessons];
    updated[i][field] = value;
    setLessons(updated);
  };

  const addLesson = () => setLessons([...lessons, { title: '', videoUrl: '', videoSource: 'youtube', duration: '' }]);
  const removeLesson = (i) => setLessons(lessons.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title || !form.description || !form.category) {
      setError('Title, description, and category are required');
      return;
    }
    if (!lessons.length || !lessons[0].title || !lessons[0].videoUrl) {
      setError('At least one complete lesson is required');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('category', form.category);
      formData.append('level', form.level);
      formData.append('tags', form.tags);
      formData.append('lessons', JSON.stringify(lessons));
      if (thumbnail) formData.append('thumbnail', thumbnail);

      const { data } = await API.post('/courses', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate(`/course/${data.course._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload course');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <h1 className="page-title">Upload Course</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Share your knowledge with the world</p>

      {error && <div className="error-text" style={{ marginBottom: 16 }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ padding: 24, marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>Course Details</h3>
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} className="form-input" placeholder="e.g. Introduction to Python" required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="form-input" placeholder="Describe your course..." rows={5} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label>Category</label>
              <input type="text" name="category" value={form.category} onChange={handleChange} className="form-input" placeholder="e.g. Programming" required />
            </div>
            <div className="form-group">
              <label>Level</label>
              <select name="level" value={form.level} onChange={handleChange} className="form-input">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Tags (comma separated)</label>
            <input type="text" name="tags" value={form.tags} onChange={handleChange} className="form-input" placeholder="e.g. python, beginners, coding" />
          </div>
          <div className="form-group">
            <label>Thumbnail</label>
            <input type="file" accept="image/*" onChange={(e) => setThumbnail(e.target.files[0])} className="form-input" style={{ padding: 10 }} />
          </div>
        </div>

        <div className="card" style={{ padding: 24, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, margin: 0 }}>Lessons</h3>
            <button type="button" onClick={addLesson} className="btn btn-outline btn-sm">+ Add Lesson</button>
          </div>
          {lessons.map((lesson, i) => (
            <div key={i} style={{ padding: 16, marginBottom: 12, border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <strong style={{ fontSize: '0.9rem' }}>Lesson {i + 1}</strong>
                {lessons.length > 1 && (
                  <button type="button" onClick={() => removeLesson(i)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.82rem' }}>Remove</button>
                )}
              </div>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label>Title</label>
                <input type="text" value={lesson.title} onChange={(e) => handleLessonChange(i, 'title', e.target.value)} className="form-input" placeholder="e.g. Getting Started" required />
              </div>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label>Video Source</label>
                <select value={lesson.videoSource} onChange={(e) => handleLessonChange(i, 'videoSource', e.target.value)} className="form-input">
                  <option value="youtube">YouTube</option>
                  <option value="facebook">Facebook</option>
                  <option value="tiktok">TikTok</option>
                  <option value="direct">Direct URL</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label>Video URL</label>
                <input type="url" value={lesson.videoUrl} onChange={(e) => handleLessonChange(i, 'videoUrl', e.target.value)} className="form-input" placeholder={lesson.videoSource === 'youtube' ? 'https://youtube.com/watch?v=...' : 'Paste video URL'} required />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Duration (optional)</label>
                <input type="text" value={lesson.duration} onChange={(e) => handleLessonChange(i, 'duration', e.target.value)} className="form-input" placeholder="e.g. 10:30" />
              </div>
            </div>
          ))}
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 14, fontSize: '1rem' }} disabled={loading}>
          {loading ? 'Uploading...' : 'Publish Course'}
        </button>
      </form>
    </div>
  );
};

export default UploadCourse;
