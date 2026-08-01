import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-secondary)',
      padding: '48px 0 0',
      marginTop: 64,
    }}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.3rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              textDecoration: 'none',
              display: 'inline-block',
              marginBottom: 12,
            }}>
              USTAADI
            </Link>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              lineHeight: 1.7,
              marginBottom: 16,
              maxWidth: 280,
            }}>
              Learn Anything. Teach Anyone. A free platform where anyone can upload courses, teach, learn, and build a public learning profile.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <a href="https://youtube.com/@ustaadiofficial" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', fontSize: '0.9rem',
                transition: 'all 0.2s', textDecoration: 'none',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>
              </a>
              <a href="https://tiktok.com/@ustaadiofficial" target="_blank" rel="noopener noreferrer" aria-label="TikTok" style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', fontSize: '0.9rem',
                transition: 'all 0.2s', textDecoration: 'none',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.87 2.89 2.89 0 0 1-2.88-2.89c0-1.6 1.29-2.9 2.88-2.9.3 0 .59.05.86.14V8.16a6.35 6.35 0 0 0-.86-.07C6.02 8.08 3 11.11 3 14.84c0 3.73 3.02 6.76 6.75 6.76 3.73 0 6.75-3.03 6.75-6.76V9.86c1.39.99 3.09 1.59 4.93 1.59V7.99c-.67.02-1.33-.19-1.84-.55z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>Browse Courses</Link></li>
              <li><Link to="/upload" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>Start Teaching</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>About Us</Link></li>
              <li><Link to="/reviews" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>Reviews</Link></li>
              <li><Link to="/inbox" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>Messages</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>Support</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link to="/terms" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>Terms of Service</Link></li>
              <li><Link to="/privacy" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.2s' }}>Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>Contact</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <a href="mailto:ustaadiofficial@gmail.com" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>ustaadiofficial@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          padding: '20px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <p>&copy; {year} USTAADI. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/privacy" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
