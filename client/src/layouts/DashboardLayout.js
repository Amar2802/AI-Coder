import React from 'react';
import Navbar from '../components/common/Navbar.js';
import Sidebar from '../components/common/Sidebar.js';
import Footer from '../components/common/Footer.js';

const DashboardLayout = ({ children }) => {
  return (
    <div style={layoutStyle}>
      <Navbar />
      <div style={dashboardContainerStyle}>
        {/* Sidebar hides automatically on mobile per 'desktop-only' utility class */}
        <div className="desktop-only">
          <Sidebar />
        </div>
        
        {/* Main Content Area */}
        <div style={mainPanelStyle}>
          <div style={contentWrapperStyle}>
            {children}
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
};

// --- STYLING ---
const layoutStyle = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  width: '100%',
};

const dashboardContainerStyle = {
  display: 'flex',
  flex: 1,
  width: '100%',
};

const mainPanelStyle = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minWidth: 0, // prevents flex item from overflowing parent
  backgroundColor: 'var(--bg-primary)',
};

const contentWrapperStyle = {
  padding: 'var(--spacing-xl) var(--spacing-lg)',
  flex: 1,
  width: '100%',
  maxWidth: 'var(--max-width)',
  margin: '0 auto',
};

export default DashboardLayout;
