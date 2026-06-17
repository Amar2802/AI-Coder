import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Button from '../components/ui/Button.js';

const NotFound = () => {
  return (
    <MainLayout>
      <div style={containerStyle} className="animate-fade-in">
        <h1 style={titleStyle}>404</h1>
        <h2 style={subtitleStyle}>Page Not Found</h2>
        <p style={descStyle}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/">
          <Button size="lg">Return to Home Screen</Button>
        </Link>
      </div>
    </MainLayout>
  );
};

// --- STYLING ---
const containerStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '40px 20px',
  backgroundColor: 'var(--bg-primary)',
};

const titleStyle = {
  fontSize: '120px',
  fontWeight: '900',
  color: 'var(--accent-color)',
  lineHeight: 1,
  marginBottom: '8px',
  letterSpacing: '-2px',
};

const subtitleStyle = {
  fontSize: '24px',
  fontWeight: '800',
  color: 'var(--text-primary)',
  marginBottom: '16px',
};

const descStyle = {
  fontSize: '15px',
  color: 'var(--text-secondary)',
  maxWidth: '480px',
  lineHeight: '1.6',
  marginBottom: '32px',
};

export default NotFound;
