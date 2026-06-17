import React from 'react';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';

const About = () => {
  return (
    <MainLayout>
      <div style={pageStyle} className="container animate-fade-in">
        <div style={headerStyle}>
          <h1 style={titleStyle}>About DevFolioHub</h1>
          <p style={subtitleStyle}>A production-ready portfolio portal showcasing clean MERN stack architecture</p>
        </div>

        <div style={gridStyle}>
          <Card hoverable={false} style={cardStyle}>
            <h3 style={cardTitleStyle}>📁 Scalable Architecture</h3>
            <p style={cardDescStyle}>
              DevFolioHub separates business logic from routing. The backend uses the MVC structure: Models define database validation, Controllers coordinate responses, Middlewares enforce authentication and security rules, and Services connect mock email SMTP pipelines.
            </p>
          </Card>

          <Card hoverable={false} style={cardStyle}>
            <h3 style={cardTitleStyle}>🛡️ Enterprise-Grade Security</h3>
            <p style={cardDescStyle}>
              Passwords are encrypted using bcrypt salted hashing. Authentication utilizes short-lived JWT Access Tokens coupled with Cookie-based Refresh Tokens. Helmet hardens headers, Rate Limiting prevents DDoS attacks, and Mongo Sanitize shields database queries.
            </p>
          </Card>

          <Card hoverable={false} style={cardStyle}>
            <h3 style={cardTitleStyle}>⚡ UI Optimization</h3>
            <p style={cardDescStyle}>
              Built using React Context API for lightweight state handling. The developer directory uses debounced inputs, query optimization, indexing, and animated Skeleton Loaders for smooth performance.
            </p>
          </Card>
        </div>

        <Card hoverable={false} style={techSummaryCard}>
          <h3 style={cardTitleStyle}>🛠️ Stack Highlights</h3>
          <div style={techBadgesContainer}>
            <span style={techBadge}>MongoDB Atlas</span>
            <span style={techBadge}>Express.js</span>
            <span style={techBadge}>React.js (Context)</span>
            <span style={techBadge}>Node.js</span>
            <span style={techBadge}>Winston Logging</span>
            <span style={techBadge}>Multer Storage</span>
            <span style={techBadge}>JWT Cookies</span>
            <span style={techBadge}>Vanilla CSS</span>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

// --- STYLING ---
const pageStyle = {
  paddingTop: '60px',
  paddingBottom: '80px',
};

const headerStyle = {
  textAlign: 'center',
  marginBottom: '48px',
};

const titleStyle = {
  fontSize: '32px',
  fontWeight: '800',
  color: 'var(--text-primary)',
};

const subtitleStyle = {
  fontSize: '15px',
  color: 'var(--text-secondary)',
  marginTop: '8px',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '24px',
  marginBottom: '40px',
};

const cardStyle = {
  padding: '30px',
};

const cardTitleStyle = {
  fontSize: '18px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  marginBottom: '12px',
};

const cardDescStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
};

const techSummaryCard = {
  padding: '40px 30px',
  backgroundColor: 'var(--bg-secondary)',
};

const techBadgesContainer = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  marginTop: '16px',
};

const techBadge = {
  padding: '8px 16px',
  backgroundColor: 'var(--accent-light)',
  border: '1px solid rgba(79, 70, 229, 0.15)',
  color: 'var(--accent-color)',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: '700',
};

export default About;
