import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import CourseCard from '../components/CourseCard';
import MouseFollower from '../components/MouseFollower';
import { useAuth } from '../context/AuthContext';

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const Home = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (selectedLevel !== 'All') params.level = selectedLevel;
      if (selectedCategory) params.category = selectedCategory;
      const { data } = await API.get('/courses', { params });
      setCourses(data.courses);
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  }, [search, selectedLevel, selectedCategory]);

  const fetchUsers = useCallback(async () => {
    if (!search.trim()) { setUsers([]); return; }
    try {
      const { data } = await API.get('/users/search', { params: { q: search } });
      setUsers(data.users);
    } catch { setUsers([]); }
  }, [search]);

  useEffect(() => { fetchCourses(); }, [fetchCourses]);
  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  useEffect(() => {
    const extractCategories = () => {
      const cats = [...new Set(courses.map((c) => c.category).filter(Boolean))];
      setCategories(cats);
    };
    if (courses.length) extractCategories();
  }, [courses]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/courses');
        const allCourses = data.courses;
        const courseCount = allCourses.length;
        const totalViews = allCourses.reduce((s, c) => s + (c.viewCount || 0), 0);
        const instructors = new Set(allCourses.map((c) => c.instructor?._id).filter(Boolean));
        setStats({ courses: courseCount, views: totalViews, instructors: instructors.size });
      } catch { /* silent */ }
    };
    fetchStats();
  }, []);

  const handleHeroSearch = () => {
    document.querySelector('.courses-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <div className="hero-section">
        <MouseFollower />
        <h1 className="hero-title">Learn Anything.<br />Teach Anyone.</h1>
        <p className="hero-subtitle">A free platform where anyone can upload courses, teach, learn, and build a public learning profile.</p>
        <div className="hero-search">
          <input type="text" placeholder="Search courses, instructors, or tags..." value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleHeroSearch()} />
          <button onClick={handleHeroSearch}>Search</button>
        </div>
        <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {!user && <Link to="/register" className="btn btn-primary">Get Started Free</Link>}
          <Link to="/upload" className="btn btn-outline">Start Teaching</Link>
        </div>
      </div>

      <div className="container">
        {(stats?.courses > 0) && (
          <div className="stats-bar">
            <div className="stat-item"><div className="stat-number">{stats.courses}</div><div className="stat-label">Courses</div></div>
            <div className="stat-item"><div className="stat-number">{stats.instructors}</div><div className="stat-label">Instructors</div></div>
            <div className="stat-item"><div className="stat-number">{stats.views.toLocaleString()}</div><div className="stat-label">Views</div></div>
          </div>
        )}

        {users.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <h3 className="section-title">People</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {users.map((u) => (
                <Link key={u._id} to={`/user/${u._id}`} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, border: '1px solid var(--border)', borderRadius: 'var(--radius)', textDecoration: 'none', transition: 'border-color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--text-muted)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontSize: '1.2rem', fontWeight: 600, flexShrink: 0 }}>
                    {u.avatar ? <img src={u.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span>{u.name.charAt(0).toUpperCase()}</span>}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{u.name}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{u.roleType === 'teacher' ? 'Teacher' : 'Student'} · {u.educationLevel || u.institution || 'USTAADI'}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="courses-section" style={{ padding: '24px 0 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
            <h3 className="section-title" style={{ margin: 0 }}>Courses</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {levels.map((l) => (
                <button key={l} onClick={() => setSelectedLevel(l)} style={{
                  padding: '6px 16px', borderRadius: 'var(--radius)', border: selectedLevel === l ? '1px solid var(--accent)' : '1px solid var(--border)',
                  background: selectedLevel === l ? 'var(--bg-card)' : 'transparent', color: selectedLevel === l ? 'var(--accent)' : 'var(--text-secondary)',
                  cursor: 'pointer', fontSize: '0.82rem', fontWeight: 500, transition: 'all 0.2s',
                }}>{l}</button>
              ))}
            </div>
          </div>

          {categories.length > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
              <button onClick={() => setSelectedCategory('')} style={{
                padding: '4px 12px', borderRadius: 4, border: !selectedCategory ? '1px solid var(--accent)' : '1px solid var(--border)',
                background: !selectedCategory ? 'var(--bg-card)' : 'transparent', color: !selectedCategory ? 'var(--accent)' : 'var(--text-muted)',
                cursor: 'pointer', fontSize: '0.78rem', fontWeight: 500,
              }}>All</button>
              {categories.map((c) => (
                <button key={c} onClick={() => setSelectedCategory(c)} style={{
                  padding: '4px 12px', borderRadius: 4, border: selectedCategory === c ? '1px solid var(--accent)' : '1px solid var(--border)',
                  background: selectedCategory === c ? 'var(--bg-card)' : 'transparent', color: selectedCategory === c ? 'var(--accent)' : 'var(--text-muted)',
                  cursor: 'pointer', fontSize: '0.78rem', fontWeight: 500,
                }}>{c}</button>
              ))}
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>Loading...</div>
          ) : courses.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)' }}>No courses found. Be the first to upload!</p>
              <Link to="/upload" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Upload a Course</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
              {courses.map((course) => <CourseCard key={course._id} course={course} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
