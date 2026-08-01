import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [statsRes, usersRes] = await Promise.all([
          API.get('/admin/stats'),
          API.get('/admin/users'),
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data.users);
      } catch { /* silent */ }
      setLoading(false);
    };
    fetch();
  }, []);

  const handleRoleChange = async (userId, role) => {
    try {
      await API.put(`/admin/users/${userId}/role`, { role });
      setUsers(users.map((u) => u._id === userId ? { ...u, role } : u));
    } catch { /* silent */ }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete this user and all their courses?')) return;
    try {
      await API.delete(`/admin/users/${userId}`);
      setUsers(users.filter((u) => u._id !== userId));
    } catch { /* silent */ }
  };

  if (loading) return <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 60 }}>Loading...</div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <h1 className="page-title">Admin Panel</h1>

      {stats && (
        <div className="stats-bar" style={{ justifyContent: 'flex-start', gap: 40, padding: '24px 0' }}>
          <div className="stat-item"><div className="stat-number">{stats.users}</div><div className="stat-label">Users</div></div>
          <div className="stat-item"><div className="stat-number">{stats.courses}</div><div className="stat-label">Courses</div></div>
          <div className="stat-item"><div className="stat-number">{stats.totalViews?.toLocaleString()}</div><div className="stat-label">Total Views</div></div>
        </div>
      )}

      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>Users ({users.length})</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ textAlign: 'left', padding: '10px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Name</th>
                <th style={{ textAlign: 'left', padding: '10px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Email</th>
                <th style={{ textAlign: 'left', padding: '10px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Role</th>
                <th style={{ textAlign: 'left', padding: '10px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Joined</th>
                <th style={{ textAlign: 'right', padding: '10px 8px', color: 'var(--text-muted)', fontWeight: 500 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px 8px' }}>
                    <Link to={`/user/${u._id}`} style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</Link>
                  </td>
                  <td style={{ padding: '10px 8px', color: 'var(--text-secondary)' }}>{u.email}</td>
                  <td style={{ padding: '10px 8px' }}>
                    <select value={u.role} onChange={(e) => handleRoleChange(u._id, e.target.value)} className="form-input" style={{ width: 'auto', padding: '4px 8px', fontSize: '0.82rem' }}>
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td style={{ padding: '10px 8px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '10px 8px', textAlign: 'right' }}>
                    <button onClick={() => handleDeleteUser(u._id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.82rem' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
