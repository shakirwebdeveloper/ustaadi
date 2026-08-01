import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      onClick={closeMenu}
      style={{
        fontSize: isMobile ? '1.2rem' : '0.9rem',
        color: 'var(--text-primary)',
        textDecoration: 'none',
        fontWeight: 500,
        transition: 'color 0.2s',
      }}
    >
      {children}
    </Link>
  );

  const showMenu = !isMobile || menuOpen;

  return (
    <nav style={{
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 999,
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
      }}>
        <Link to={user ? '/' : '/login'} style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          fontWeight: 800,
          color: 'var(--text-primary)',
          textDecoration: 'none',
        }}>
          USTAADI
        </Link>

        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
              background: 'none',
              border: 'none',
              padding: 8,
              cursor: 'pointer',
              zIndex: 1001,
            }}
            aria-label="Toggle menu"
          >
            <span style={{
              width: 24, height: 2, background: 'var(--text-primary)',
              borderRadius: 2, transition: 'all 0.3s ease',
              transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }} />
            <span style={{
              width: 24, height: 2, background: 'var(--text-primary)',
              borderRadius: 2, transition: 'all 0.3s ease',
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              width: 24, height: 2, background: 'var(--text-primary)',
              borderRadius: 2, transition: 'all 0.3s ease',
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }} />
          </button>
        )}

        {showMenu && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? 32 : 24,
            ...(isMobile ? {
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'var(--bg-primary)',
              flexDirection: 'column',
              justifyContent: 'center',
              zIndex: 1000,
            } : {}),
          }}>
            {user ? (
              <>
                <NavLink to="/">Browse</NavLink>
                <NavLink to="/reviews">Reviews</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/upload">Upload</NavLink>
                <NavLink to="/inbox">Messages</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                {user.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
                <Link
                  to={`/user/${user._id}`}
                  onClick={closeMenu}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: isMobile ? '1.2rem' : '0.9rem',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden', fontSize: '0.85rem', fontWeight: 600,
                  }}>
                    {user.avatar ? (
                      <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span>{user.name.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <span>{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline btn-sm"
                  style={{ fontSize: isMobile ? '1.2rem' : '0.9rem' }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login">Login</NavLink>
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm"
                  onClick={closeMenu}
                  style={{ fontSize: isMobile ? '1.2rem' : '0.9rem', textDecoration: 'none' }}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
