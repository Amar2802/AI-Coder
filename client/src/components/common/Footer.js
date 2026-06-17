import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={copyrightStyle}>
          © {new Date().getFullYear()} <strong>DevFolioHub</strong>. Built with the MERN Stack.
        </div>
        <div style={linksStyle}>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

// --- STYLING ---
const footerStyle = {
  backgroundColor: 'var(--bg-secondary)',
  borderTop: '1px solid var(--border-color)',
  padding: '24px 0',
  width: '100%',
  marginTop: 'auto', // pushes footer to the bottom
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  maxWidth: 'var(--max-width)',
  margin: '0 auto',
  padding: '0 var(--spacing-lg)',
  // tablet media query handles horizontal flex
};

const copyrightStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

const linksStyle = {
  display: 'flex',
  gap: '20px',
};

const linkStyle = {
  fontSize: '14px',
  color: 'var(--text-muted)',
  transition: 'color var(--transition-fast)',
};

export default Footer;
