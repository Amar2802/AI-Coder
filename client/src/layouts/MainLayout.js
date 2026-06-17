import React from 'react';
import Navbar from '../components/common/Navbar.js';
import Footer from '../components/common/Footer.js';

const MainLayout = ({ children }) => {
  return (
    <div style={layoutStyle}>
      <Navbar />
      <main style={mainContentStyle}>
        {children}
      </main>
      <Footer />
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

const mainContentStyle = {
  flex: 1,
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
};

export default MainLayout;
