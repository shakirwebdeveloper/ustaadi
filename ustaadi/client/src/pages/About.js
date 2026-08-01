import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 760 }}>
      <h1 className="page-title">About USTAADI</h1>
      <div className="card" style={{ padding: 32, marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>Our Mission</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.92rem' }}>
          USTAADI is a free, open platform where anyone can teach and anyone can learn. We believe knowledge should have no barriers — no paywalls, no subscriptions, no hidden fees. Whether you want to share your expertise or pick up a new skill, USTAADI gives you the space to grow.
        </p>
      </div>
      <div className="card" style={{ padding: 32, marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>What We Offer</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { icon: '📚', title: 'Course Uploads', desc: 'Upload video courses from YouTube, Facebook, TikTok, or direct links. Organize them into lessons.' },
            { icon: '💬', title: 'Community Interaction', desc: 'Like, comment, follow, and message other learners and teachers. Build your network.' },
            { icon: '📊', title: 'Track Progress', desc: 'Mark lessons as complete and track your learning journey through any course.' },
            { icon: '👤', title: 'Public Profiles', desc: 'Every user gets a public profile showcasing their courses and activity.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ fontSize: '1.2rem', flexShrink: 0, marginTop: 2 }}>{item.icon}</div>
              <div>
                <strong style={{ fontSize: '0.92rem' }}>{item.title}</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 2 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card" style={{ padding: 32, marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>Why Free?</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.92rem' }}>
          Education is a right, not a privilege. USTAADI was built to remove the financial barriers that stop people from learning or teaching. No ads, no paid plans — just pure knowledge sharing.
        </p>
      </div>
      <div className="card" style={{ padding: 32, textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 600, marginBottom: 8 }}>Ready to Start?</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 16 }}>Join thousands of learners and teachers on USTAADI today.</p>
        <Link to="/register" className="btn btn-primary" style={{ display: 'inline-flex' }}>Get Started Free</Link>
      </div>
    </div>
  );
};

export default About;
