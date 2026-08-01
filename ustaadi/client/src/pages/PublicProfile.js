import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import CourseCard from '../components/CourseCard';

const PublicProfile = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get(`/users/${id}`);
        setProfile(data.user);
        setCourses(data.courses);
        setFollowing(data.user.followers?.includes(user?._id) || false);
      } catch { /* silent */ }
      setLoading(false);
    };
    fetch();
  }, [id, user]);

  const handleFollow = async () => {
    try {
      const { data } = await API.put(`/users/follow/${id}`);
      setFollowing(data.following);
    } catch { /* silent */ }
  };

  const handleStartConversation = async () => {
    try {
      const { data } = await API.post('/messages', { participantId: id });
      window.location.href = `/messages/${data.conversation._id}`;
    } catch { /* silent */ }
  };

  if (loading) return <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 60 }}>Loading...</div>;
  if (!profile) return <div className="container" style={{ padding: 60, textAlign: 'center', color: 'var(--text-muted)' }}>User not found</div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <div className="card" style={{ padding: 32, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontSize: '2rem', fontWeight: 600, flexShrink: 0 }}>
            {profile.avatar ? <img src={profile.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : profile.name?.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700 }}>{profile.name}</h1>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              {profile.roleType === 'teacher' ? 'Teacher' : 'Student'}
              {profile.educationLevel && ` · ${profile.educationLevel}`}
              {profile.institution && ` · ${profile.institution}`}
            </div>
            {profile.bio && <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 8 }}>{profile.bio}</p>}
            <div style={{ display: 'flex', gap: 20, marginTop: 12, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span><strong style={{ color: 'var(--text-primary)' }}>{profile.followers?.length || 0}</strong> followers</span>
              <span><strong style={{ color: 'var(--text-primary)' }}>{profile.following?.length || 0}</strong> following</span>
              <span><strong style={{ color: 'var(--text-primary)' }}>{courses.length}</strong> courses</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {user && profile._id !== user._id && (
              <>
                <button onClick={handleFollow} className={`btn ${following ? 'btn-outline' : 'btn-primary'} btn-sm`}>
                  {following ? 'Following' : 'Follow'}
                </button>
                <button onClick={handleStartConversation} className="btn btn-outline btn-sm">Message</button>
              </>
            )}
          </div>
        </div>
      </div>

      <h3 className="section-title">Courses ({courses.length})</h3>
      {courses.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>No courses yet.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          {courses.map((c) => <CourseCard key={c._id} course={c} />)}
        </div>
      )}
    </div>
  );
};

export default PublicProfile;
