import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', roleType: 'student', educationLevel: '', institution: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    if (!form.educationLevel.trim() || !form.institution.trim()) { setError('Please fill in your education level and institution'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.roleType, form.educationLevel, form.institution);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="card" style={{ width: '100%', maxWidth: 500, padding: 40 }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Join USTAADI</h1>
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 32, fontSize: '0.9rem' }}>Start learning and teaching today</p>
        {error && <div className="error-text" style={{ marginBottom: 16, textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} className="form-input" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="form-input" placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>I am a</label>
            <div style={{ display: 'flex', gap: 12 }}>
              <label style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 16px', borderRadius: 'var(--radius)', border: form.roleType === 'student' ? '2px solid var(--accent)' : '1px solid var(--border)', background: form.roleType === 'student' ? 'var(--bg-card)' : 'transparent', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, transition: 'all 0.2s' }}>
                <input type="radio" name="roleType" value="student" checked={form.roleType === 'student'} onChange={handleChange} style={{ display: 'none' }} />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg> Student
              </label>
              <label style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 16px', borderRadius: 'var(--radius)', border: form.roleType === 'teacher' ? '2px solid var(--accent)' : '1px solid var(--border)', background: form.roleType === 'teacher' ? 'var(--bg-card)' : 'transparent', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, transition: 'all 0.2s' }}>
                <input type="radio" name="roleType" value="teacher" checked={form.roleType === 'teacher'} onChange={handleChange} style={{ display: 'none' }} />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Teacher
              </label>
            </div>
          </div>
          <div className="form-group">
            <label>{form.roleType === 'student' ? 'Class / Grade' : 'Subject / Specialization'}</label>
            <input type="text" name="educationLevel" value={form.educationLevel} onChange={handleChange} className="form-input" placeholder={form.roleType === 'student' ? 'e.g. Class 10, BSCS' : 'e.g. Mathematics, Physics'} required />
          </div>
          <div className="form-group">
            <label>School / College / University</label>
            <input type="text" name="institution" value={form.institution} onChange={handleChange} className="form-input" placeholder="e.g. Beaconhouse, Punjab University" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="form-input" placeholder="At least 6 characters" required minLength={6} />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="form-input" placeholder="Confirm your password" required minLength={6} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 14, fontSize: '1rem' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
