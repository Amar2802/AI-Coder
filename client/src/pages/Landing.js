import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Button from '../components/ui/Button.js';
import Card from '../components/ui/Card.js';
import { useAuth } from '../hooks/useAuth.js';

const Landing = () => {
  const { user } = useAuth();

  return (
    <MainLayout>
      <div style={pageStyle}>
        {/* HERO SECTION */}
        <section style={heroSectionStyle}>
          <div style={heroContentStyle} className="animate-slide-up">
            <h1 style={heroTitleStyle}>
              Showcase Your <span style={{ color: 'var(--accent-color)' }}>Code</span>, Land Your Dream <span style={{ color: 'var(--accent-color)' }}>Career</span>
            </h1>
            <p style={heroSubtitleStyle}>
              Join the elite developer portal for students and engineers. Complete your profile once, build a beautiful portfolio card, upload your verified resume, and connect with the community.
            </p>
            <div style={ctaContainerStyle}>
              {user ? (
                <Link to={user.onboarded ? "/dashboard" : "/onboarding"}>
                  <Button size="lg">Go to My Workspace</Button>
                </Link>
              ) : (
                <>
                  <Link to="/signup">
                    <Button size="lg" variant="primary">Get Started Free</Button>
                  </Link>
                  <Link to="/login">
                    <Button size="lg" variant="outline">Browse Developers</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>

        {/* METRICS SECTION */}
        <section style={metricsSectionStyle}>
          <div style={metricsContainerStyle} className="container">
            <div style={metricItemStyle}>
              <h2 style={metricValueStyle}>10K+</h2>
              <p style={metricLabelStyle}>Verified Developers</p>
            </div>
            <div style={metricItemStyle}>
              <h2 style={metricValueStyle}>500+</h2>
              <p style={metricLabelStyle}>Colleges & Universities</p>
            </div>
            <div style={metricItemStyle}>
              <h2 style={metricValueStyle}>98%</h2>
              <p style={metricLabelStyle}>Onboarding Success Rate</p>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section style={featuresSectionStyle} className="container">
          <h2 style={sectionTitleStyle}>Why Choose DevFolioHub?</h2>
          <div style={featuresGridStyle}>
            <Card hoverable={false} style={featureCardStyle}>
              <div style={featureIconStyle}>🛡️</div>
              <h3 style={featureTitleStyle}>Secure Onboarding</h3>
              <p style={featureDescStyle}>
                One-time onboarding verification. Enter your college, branch, skills, and links securely. Change it anytime from your dashboard.
              </p>
            </Card>
            <Card hoverable={false} style={featureCardStyle}>
              <div style={featureIconStyle}>📄</div>
              <h3 style={featureTitleStyle}>Interactive CV / Resumes</h3>
              <p style={featureDescStyle}>
                Upload your resume PDF in one click. The platform serves your resume statically and secures it with strict file size/format verification.
              </p>
            </Card>
            <Card hoverable={false} style={featureCardStyle}>
              <div style={featureIconStyle}>🔍</div>
              <h3 style={featureTitleStyle}>Community Search</h3>
              <p style={featureDescStyle}>
                Instantly search colleagues by skills, college, or major using paginated text matching. Connect and collaborate on projects.
              </p>
            </Card>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

// --- STYLING ---
const pageStyle = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: '80px',
};

const heroSectionStyle = {
  background: 'radial-gradient(circle at 80% 20%, var(--accent-light) 0%, transparent 40%), linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
  padding: '100px 20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  borderBottom: '1px solid var(--border-color)',
};

const heroContentStyle = {
  maxWidth: '800px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const heroTitleStyle = {
  fontSize: '48px',
  fontWeight: '800',
  lineHeight: '1.2',
  color: 'var(--text-primary)',
  marginBottom: '20px',
  letterSpacing: '-1px',
};

const heroSubtitleStyle = {
  fontSize: '18px',
  color: 'var(--text-secondary)',
  marginBottom: '36px',
  lineHeight: '1.6',
};

const ctaContainerStyle = {
  display: 'flex',
  gap: '16px',
  flexWrap: 'wrap',
  justifyContent: 'center',
};

const metricsSectionStyle = {
  backgroundColor: 'var(--bg-secondary)',
  padding: '40px 0',
  borderBottom: '1px solid var(--border-color)',
};

const metricsContainerStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  flexWrap: 'wrap',
  gap: '30px',
};

const metricItemStyle = {
  textAlign: 'center',
  flex: '1 1 200px',
};

const metricValueStyle = {
  fontSize: '36px',
  fontWeight: '800',
  color: 'var(--accent-color)',
  marginBottom: '4px',
};

const metricLabelStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
  fontWeight: '600',
};

const featuresSectionStyle = {
  paddingTop: '80px',
  textAlign: 'center',
};

const sectionTitleStyle = {
  fontSize: '32px',
  fontWeight: '850',
  color: 'var(--text-primary)',
  marginBottom: '48px',
};

const featuresGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '24px',
};

const featureCardStyle = {
  textAlign: 'left',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  padding: '30px',
  height: '100%',
};

const featureIconStyle = {
  fontSize: '32px',
  marginBottom: '16px',
  backgroundColor: 'var(--accent-light)',
  width: '56px',
  height: '56px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const featureTitleStyle = {
  fontSize: '20px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  marginBottom: '12px',
};

const featureDescStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
};

export default Landing;
