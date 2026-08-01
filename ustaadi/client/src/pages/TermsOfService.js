import React from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => (
  <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 760 }}>
    <h1 className="page-title">Terms of Service</h1>
    <div className="card" style={{ padding: 32, marginTop: 16 }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.85rem' }}>Last updated: July 2026</p>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
        <p style={{ marginBottom: 16 }}>By using USTAADI, you agree to these terms. USTAADI is a free platform for sharing educational content.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Content Policy</h3>
        <p style={{ marginBottom: 16 }}>Users are responsible for the content they upload. Do not upload copyrighted material without permission. Inappropriate content will be removed.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Account Responsibility</h3>
        <p style={{ marginBottom: 16 }}>You are responsible for maintaining the confidentiality of your account. Notify us immediately of any unauthorized use.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Limitation of Liability</h3>
        <p style={{ marginBottom: 16 }}>USTAADI is provided "as is" without warranties. We are not liable for any damages arising from the use of this platform.</p>
      </div>
    </div>
    <div style={{ textAlign: 'center', marginTop: 24 }}>
      <Link to="/privacy" style={{ color: 'var(--accent)', textDecoration: 'underline', fontSize: '0.9rem' }}>Privacy Policy</Link>
    </div>
  </div>
);

export default TermsOfService;
