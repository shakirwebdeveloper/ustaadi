import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ name: '', bio: '', educationLevel: '', institution: '' });
  const [avatar, setAvatar] = useState(null);
  const [message, setMessage] = useState('');
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwMessage, setPwMessage] = useState('');
  const [pwError, setPwError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await API.get('/courses');
        setCourses(data.courses.filter((c) => c.instructor?._id === user?._id));
      } catch { /* silent */ }
      setLoading(false);
    };
    fetchData();
  }, [user]);

  useEffect(() => {
    if (user) setProfile({ name: user.name || '', bio: user.bio || '', educationLevel: user.educationLevel || '', institution: user.institution || '' });
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('name', profile.name);
      formData.append('bio', profile.bio);
      formData.append('educationLevel', profile.educationLevel);
      formData.append('institution', profile.institution);
      if (avatar) formData.append('avatar', avatar);

      const { data } = await API.put('/users/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      updateUser(data.user);
      setMessage('Profile updated');
    } catch (err) {
      setMessage('Failed to update profile');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwError(''); setPwMessage('');
    if (passwordForm.newPassword !== passwordForm.confirmPassword) { setPwError('Passwords do not match'); return; }
    try {
      const { data } = await API.put('/auth/change-password', { currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword });
      setPwMessage(data.message);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password');
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await API.delete(`/courses/${id}`);
      setCourses(courses.filter((c) => c._id !== id));
    } catch { /* silent */ }
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <h1 className="page-title">Dashboard</h1>

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>Edit Profile</h3>
        {message && <div className="success-text" style={{ marginBottom: 12 }}>{message}</div>}
        <form onSubmit={handleProfileUpdate}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, fontSize: '1.5rem', fontWeight: 600 }}>
              {user?.avatar ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : user?.name?.charAt(0).toUpperCase()}
            </div>
            <input type="file" accept="image/*" onChange={(e) => setAvatar(e.target.files[0])} className="form-input" style={{ padding: 8 }} />
          </div>
          <div className="form-group">
            <label>Name</label>
            <input type="text" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="form-input" required />
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} className="form-input" placeholder="Tell us about yourself..." rows={3} maxLength={500} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label>Education Level</label>
              <input type="text" value={profile.educationLevel} onChange={(e) => setProfile({ ...profile, educationLevel: e.target.value })} className="form-input" />
            </div>
            <div className="form-group">
              <label>Institution</label>
              <input type="text" value={profile.institution} onChange={(e) => setProfile({ ...profile, institution: e.target.value })} className="form-input" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm">Update Profile</button>
        </form>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>Change Password</h3>
        {pwError && <div className="error-text" style={{ marginBottom: 12 }}>{pwError}</div>}
        {pwMessage && <div className="success-text" style={{ marginBottom: 12 }}>{pwMessage}</div>}
        <form onSubmit={handleChangePassword}>
          <div className="form-group">
            <label>Current Password</label>
            <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} className="form-input" required minLength={6} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label>New Password</label>
              <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} className="form-input" required minLength={6} />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} className="form-input" required minLength={6} />
            </div>
          </div>
          <button type="submit" className="btn btn-outline btn-sm">Change Password</button>
        </form>
      </div>

      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>
          Your Courses ({courses.length})
        </h3>
        {loading ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 20 }}>Loading...</div>
        ) : courses.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 20 }}>
            <p>You haven't uploaded any courses yet.</p>
            <Link to="/upload" className="btn btn-primary btn-sm" style={{ marginTop: 12, display: 'inline-flex' }}>Upload a Course</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {courses.map((c) => (
              <div key={c._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <Link to={`/course/${c._id}`} style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.title}</Link>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.lessons?.length || 0} lessons · {c.viewCount || 0} views</span>
                  <button onClick={() => handleDeleteCourse(c._id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.78rem' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
