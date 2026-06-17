import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useTheme } from '../../hooks/useTheme.js';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  return (
    <nav style={navStyle} className="glass-panel">
      <div style={containerStyle}>
        {/* Brand Logo */}
        <Link to="/" style={logoStyle} onClick={() => setMobileMenuOpen(false)}>
          <span style={logoAccentStyle}>Dev</span>FolioHub
        </Link>

        {/* Desktop Navigation Menu Links */}
        <div style={navMenuDesktopStyle} className="desktop-only">
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
          {user ? (
            <>
              {user.onboarded && <Link to="/dashboard" style={linkStyle}>Dashboard</Link>}
              <Link to="/profile" style={linkStyle}>Profile</Link>
              <Link to="/settings" style={linkStyle}>Settings</Link>
            </>
          ) : null}
        </div>

        {/* Action Controls (Theme Toggle + Auth state) */}
        <div style={controlsDesktopStyle} className="desktop-only">
          {/* Theme Toggle Button */}
          <button onClick={toggleTheme} style={themeToggleStyle} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {user ? (
            <div style={userControlStyle}>
              {user.profileImage ? (
                <img
                  src={user.profileImage.startsWith('/uploads/') ? `http://localhost:5000${user.profileImage}` : user.profileImage}
                  alt="avatar"
                  style={avatarStyle}
                  onClick={() => navigate('/profile')}
                />
              ) : (
                <div style={avatarPlaceholderStyle} onClick={() => navigate('/profile')}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <button onClick={handleLogout} style={logoutBtnStyle} className="btn-hover-secondary">
                Logout
              </button>
            </div>
          ) : (
            <div style={authButtonsStyle}>
              <Link to="/login" style={loginLinkStyle} className="btn-hover-text">Sign In</Link>
              <Link to="/signup" style={signupBtnStyle} className="btn-hover-primary">Join Now</Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle (hamburger) */}
        <button
          style={hamburgerStyle}
          className="mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Responsive Navigation Overlay */}
      {mobileMenuOpen && (
        <div style={mobileOverlayStyle}>
          <Link to="/about" style={mobileLinkStyle} onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/contact" style={mobileLinkStyle} onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          {user ? (
            <>
              {user.onboarded && (
                <Link to="/dashboard" style={mobileLinkStyle} onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
              )}
              <Link to="/profile" style={mobileLinkStyle} onClick={() => setMobileMenuOpen(false)}>Profile</Link>
              <Link to="/settings" style={mobileLinkStyle} onClick={() => setMobileMenuOpen(false)}>Settings</Link>
              
              <div style={{ ...mobileLinkStyle, borderTop: '1px solid var(--border-color)', marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Toggle Theme</span>
                <button onClick={toggleTheme} style={themeToggleStyle}>
                  {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                </button>
              </div>
              
              <button onClick={handleLogout} style={mobileLogoutBtnStyle}>
                Logout
              </button>
            </>
          ) : (
            <div style={mobileAuthButtonsStyle}>
              <button onClick={toggleTheme} style={{ ...themeToggleStyle, alignSelf: 'flex-start', marginBottom: '15px' }}>
                {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </button>
              <Link to="/login" style={mobileLoginLinkStyle} onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
              <Link to="/signup" style={mobileSignupBtnStyle} onClick={() => setMobileMenuOpen(false)}>Join Now</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

// --- STYLING (Vanilla CSS Objects) ---

const navStyle = {
  position: 'sticky',
  top: 0,
  zIndex: 100,
  height: 'var(--header-height)',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  borderBottom: '1px solid var(--border-color)',
};

const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  maxWidth: 'var(--max-width)',
  margin: '0 auto',
  padding: '0 var(--spacing-lg)',
};

const logoStyle = {
  fontSize: '22px',
  fontWeight: '800',
  color: 'var(--text-primary)',
  letterSpacing: '-0.5px',
};

const logoAccentStyle = {
  color: 'var(--accent-color)',
};

const navMenuDesktopStyle = {
  display: 'none',
  gap: '30px',
  marginLeft: '40px',
  marginRight: 'auto',
  // will media query standard breakpoint
};

const controlsDesktopStyle = {
  display: 'none',
  alignItems: 'center',
  gap: '20px',
};

const linkStyle = {
  color: 'var(--text-secondary)',
  fontSize: '14px',
  fontWeight: '500',
  transition: 'color var(--transition-fast)',
};

const themeToggleStyle = {
  background: 'none',
  border: 'none',
  fontSize: '18px',
  cursor: 'pointer',
  padding: '8px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'background-color var(--transition-fast)',
  color: 'var(--text-primary)',
};

const userControlStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
};

const avatarStyle = {
  width: '38px',
  height: '38px',
  borderRadius: '50%',
  objectFit: 'cover',
  cursor: 'pointer',
  border: '2px solid var(--accent-color)',
};

const avatarPlaceholderStyle = {
  width: '38px',
  height: '38px',
  borderRadius: '50%',
  backgroundColor: 'var(--accent-light)',
  color: 'var(--accent-color)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '16px',
};

const logoutBtnStyle = {
  padding: '8px 16px',
  fontSize: '13px',
  fontWeight: '600',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
};

const authButtonsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
};

const loginLinkStyle = {
  fontSize: '14px',
  fontWeight: '600',
  color: 'var(--text-secondary)',
};

const signupBtnStyle = {
  padding: '10px 20px',
  fontSize: '14px',
  fontWeight: '600',
  backgroundColor: 'var(--accent-color)',
  color: '#ffffff',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
};

const hamburgerStyle = {
  display: 'block',
  background: 'none',
  border: 'none',
  color: 'var(--text-primary)',
  fontSize: '24px',
  cursor: 'pointer',
  padding: '8px',
};

const mobileOverlayStyle = {
  position: 'absolute',
  top: 'var(--header-height)',
  left: 0,
  width: '100%',
  backgroundColor: 'var(--bg-secondary)',
  borderBottom: '1px solid var(--border-color)',
  display: 'flex',
  flexDirection: 'column',
  padding: '20px',
  gap: '15px',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  animation: 'fadeIn 0.2s ease forwards',
};

const mobileLinkStyle = {
  color: 'var(--text-primary)',
  fontSize: '16px',
  fontWeight: '600',
  padding: '10px 0',
};

const mobileLogoutBtnStyle = {
  padding: '12px',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  color: 'var(--color-error)',
  borderRadius: '8px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: '10px',
};

const mobileAuthButtonsStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const mobileLoginLinkStyle = {
  padding: '12px',
  textAlign: 'center',
  fontSize: '15px',
  fontWeight: '600',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
};

const mobileSignupBtnStyle = {
  padding: '12px',
  textAlign: 'center',
  fontSize: '15px',
  fontWeight: '600',
  backgroundColor: 'var(--accent-color)',
  color: '#ffffff',
  borderRadius: '8px',
};

// Add responsive media query rules in client/src/styles/main.css to trigger display swaps
export default Navbar;
