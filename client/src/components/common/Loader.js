import React from 'react';

// Centered Spinner Loader Component
export const Loader = ({ fullPage = false, size = '40px' }) => {
  const containerStyle = fullPage
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }
    : {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 0',
        width: '100%',
      };

  const spinnerStyle = {
    width: size,
    height: size,
    border: '4px solid var(--border-color)',
    borderTop: '4px solid var(--accent-color)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  return (
    <div style={containerStyle}>
      <div style={spinnerStyle}></div>
    </div>
  );
};

// Shimmering Skeleton Developer Profile Card
export const SkeletonCard = () => {
  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        {/* Avatar Shimmer */}
        <div className="skeleton" style={avatarStyle}></div>
        <div style={textContainerStyle}>
          {/* Name Shimmer */}
          <div className="skeleton" style={nameStyle}></div>
          {/* College Shimmer */}
          <div className="skeleton" style={collegeStyle}></div>
        </div>
      </div>
      
      {/* Bio Shimmer */}
      <div style={bioSectionStyle}>
        <div className="skeleton" style={bioLineStyle}></div>
        <div className="skeleton" style={{ ...bioLineStyle, width: '80%' }}></div>
      </div>

      {/* Skills tags shimmer */}
      <div style={tagsStyle}>
        <div className="skeleton" style={tagStyle}></div>
        <div className="skeleton" style={tagStyle}></div>
        <div className="skeleton" style={tagStyle}></div>
      </div>
    </div>
  );
};

// --- STYLING ---
const cardStyle = {
  backgroundColor: 'var(--bg-secondary)',
  borderRadius: '12px',
  border: '1px solid var(--border-color)',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  height: '240px',
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  marginBottom: '20px',
};

const avatarStyle = {
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  flexShrink: 0,
};

const textContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
};

const nameStyle = {
  height: '18px',
  width: '60%',
};

const collegeStyle = {
  height: '12px',
  width: '80%',
};

const bioSectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  marginBottom: '20px',
  width: '100%',
};

const bioLineStyle = {
  height: '12px',
  width: '100%',
};

const tagsStyle = {
  display: 'flex',
  gap: '8px',
  marginTop: 'auto',
};

const tagStyle = {
  height: '24px',
  width: '60px',
  borderRadius: '12px',
};
