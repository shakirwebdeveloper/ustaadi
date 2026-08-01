import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => (
  <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 760 }}>
    <h1 className="page-title">Privacy Policy</h1>
    <div className="card" style={{ padding: 32, marginTop: 16 }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.85rem' }}>Last updated: July 2026</p>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
        <p style={{ marginBottom: 16 }}>USTAADI respects your privacy. This policy explains how we collect and use your information.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Information We Collect</h3>
        <p style={{ marginBottom: 16 }}>We collect your name, email, and profile information when you register. Course content you upload is stored securely.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>How We Use Your Information</h3>
        <p style={{ marginBottom: 16 }}>Your information is used solely to provide and improve the USTAADI platform. We do not sell or share your data with third parties.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Data Security</h3>
        <p style={{ marginBottom: 16 }}>We use industry-standard encryption and security measures to protect your data. Passwords are hashed and never stored in plain text.</p>
        <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Contact</h3>
        <p>For privacy concerns, contact us at ustaadiofficial@gmail.com</p>
      </div>
    </div>
    <div style={{ textAlign: 'center', marginTop: 24 }}>
      <Link to="/terms" style={{ color: 'var(--accent)', textDecoration: 'underline', fontSize: '0.9rem' }}>Terms of Service</Link>
    </div>
  </div>
);

export default PrivacyPolicy;
