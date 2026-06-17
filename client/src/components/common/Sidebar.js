import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

const Sidebar = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside style={sidebarStyle} className="glass-panel">
      <div style={profileSectionStyle}>
        {user.profileImage ? (
          <img
            src={user.profileImage.startsWith('/uploads/') ? `http://localhost:5000${user.profileImage}` : user.profileImage}
            alt="User profile"
            style={avatarStyle}
          />
        ) : (
          <div style={avatarPlaceholderStyle}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div style={userInfoStyle}>
          <h4 style={userNameStyle}>{user.name}</h4>
          <span style={userRoleStyle}>{user.role === 'admin' ? '🛡️ Admin' : '💻 Developer'}</span>
        </div>
      </div>

      <nav style={menuStyle}>
        <span style={menuHeaderStyle}>Developer Hub</span>
        {user.onboarded && (
          <NavLink
            to="/dashboard"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeLinkStyle : {}),
            })}
          >
            🔍 Search Community
          </NavLink>
        )}
        
        <NavLink
          to="/profile"
          style={({ isActive }) => ({
            ...linkStyle,
            ...(isActive ? activeLinkStyle : {}),
          })}
        >
          👤 My Portfolio Profile
        </NavLink>

        <NavLink
          to="/settings"
          style={({ isActive }) => ({
            ...linkStyle,
            ...(isActive ? activeLinkStyle : {}),
          })}
        >
          ⚙️ Account Settings
        </NavLink>

        {user.role === 'admin' && (
          <>
            <span style={{ ...menuHeaderStyle, marginTop: '20px' }}>Admin Controls</span>
            <NavLink
              to="/admin/stats"
              style={({ isActive }) => ({
                ...linkStyle,
                ...(isActive ? activeLinkStyle : {}),
              })}
            >
              📊 Platform Analytics
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};

// --- STYLING (Vanilla CSS Objects) ---

const sidebarStyle = {
  width: 'var(--sidebar-width)',
  minHeight: 'calc(100vh - var(--header-height))',
  display: 'flex',
  flexDirection: 'column',
  padding: '24px',
  borderRight: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-secondary)',
  flexShrink: 0,
};

const profileSectionStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '32px',
  paddingBottom: '16px',
  borderBottom: '1px solid var(--border-color)',
};

const avatarStyle = {
  width: '46px',
  height: '46px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '2px solid var(--accent-color)',
};

const avatarPlaceholderStyle = {
  width: '46px',
  height: '46px',
  borderRadius: '50%',
  backgroundColor: 'var(--accent-light)',
  color: 'var(--accent-color)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '18px',
};

const userInfoStyle = {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
};

const userNameStyle = {
  fontSize: '15px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
};

const userRoleStyle = {
  fontSize: '12px',
  fontWeight: '500',
  color: 'var(--text-muted)',
};

const menuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const menuHeaderStyle = {
  fontSize: '11px',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '1px',
  color: 'var(--text-muted)',
  marginBottom: '8px',
  paddingLeft: '12px',
};

const linkStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '10px 14px',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: '600',
  color: 'var(--text-secondary)',
  transition: 'all 0.15s ease',
  textDecoration: 'none',
};

const activeLinkStyle = {
  backgroundColor: 'var(--accent-light)',
  color: 'var(--accent-color)',
};

export default Sidebar;
