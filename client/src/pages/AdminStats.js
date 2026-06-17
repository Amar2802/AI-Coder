import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout.js';
import Card from '../components/ui/Card.js';
import Alert from '../components/common/Alert.js';
import { Loader } from '../components/common/Loader.js';
import api from '../api/client.js';

const AdminStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load platform analytics.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <DashboardLayout><Loader size="50px" /></DashboardLayout>;

  return (
    <DashboardLayout>
      <div style={pageStyle} className="animate-fade-in">
        <div style={headerStyle}>
          <h2>Platform Analytics Panel</h2>
          <p style={subtitleStyle}>Overview of system metrics, verification, and developer distributions</p>
        </div>

        <Alert message={error} type="error" />

        {stats && (
          <>
            {/* COUNTER METRICS */}
            <div style={metricsGridStyle}>
              <Card hoverable={false} style={metricCardStyle}>
                <span style={metricIconStyle}>👥</span>
                <div>
                  <h4 style={metricTitleStyle}>Total Registered</h4>
                  <h2 style={metricValueStyle}>{stats.totalUsers}</h2>
                </div>
              </Card>
              
              <Card hoverable={false} style={metricCardStyle}>
                <span style={metricIconStyle}>📧</span>
                <div>
                  <h4 style={metricTitleStyle}>Email Verified</h4>
                  <h2 style={metricValueStyle}>{stats.verifiedUsers}</h2>
                </div>
              </Card>

              <Card hoverable={false} style={metricCardStyle}>
                <span style={metricIconStyle}>✨</span>
                <div>
                  <h4 style={metricTitleStyle}>Completed Profiles</h4>
                  <h2 style={metricValueStyle}>{stats.onboardedUsers}</h2>
                </div>
              </Card>
            </div>

            {/* SECTIONS DETAILED */}
            <div style={detailsGridStyle}>
              {/* SKILLS CHART TABLE */}
              <Card hoverable={false} style={{ flex: '2 1 450px' }}>
                <h3 style={cardTitleStyle}>Popular Skills & Technologies</h3>
                <p style={cardDescStyle}>Frequency of skills declared across completed profiles</p>
                
                {stats.popularSkills?.length > 0 ? (
                  <table style={tableStyle}>
                    <thead>
                      <tr>
                        <th style={thStyle}>Technology Skill</th>
                        <th style={{ ...thStyle, textAlign: 'right' }}>Occurrences</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.popularSkills.map((skill, index) => (
                        <tr key={index} style={trStyle}>
                          <td style={tdStyle}>
                            <span style={skillTagStyle}>{skill.name}</span>
                          </td>
                          <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 'bold' }}>{skill.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No skills aggregated yet.</p>
                )}
              </Card>

              {/* ROLES PANEL */}
              <Card hoverable={false} style={{ flex: '1 1 300px' }}>
                <h3 style={cardTitleStyle}>System Roles Distribution</h3>
                <p style={cardDescStyle}>Platform administration vs general developer account ratios</p>
                
                <div style={rolesContainerStyle}>
                  {stats.roleDistribution?.map((role, idx) => (
                    <div key={idx} style={roleItemStyle}>
                      <div style={roleMetaStyle}>
                        <strong>{role._id === 'admin' ? '🛡️ Administrators' : '💻 Developers'}</strong>
                        <span style={roleCountStyle}>{role.count} accounts</span>
                      </div>
                      <div style={barBackgroundStyle}>
                        <div
                          style={{
                            ...barFillStyle,
                            width: `${(role.count / stats.totalUsers) * 100}%`,
                            backgroundColor: role._id === 'admin' ? 'var(--color-warning)' : 'var(--accent-color)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

// --- STYLING ---
const pageStyle = {
  width: '100%',
};

const headerStyle = {
  marginBottom: '32px',
};

const subtitleStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

const metricsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
  gap: '20px',
  marginBottom: '32px',
};

const metricCardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  padding: '24px',
};

const metricIconStyle = {
  fontSize: '32px',
  backgroundColor: 'var(--accent-light)',
  padding: '12px',
  borderRadius: '12px',
};

const metricTitleStyle = {
  fontSize: '13px',
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  fontWeight: '600',
};

const metricValueStyle = {
  fontSize: '28px',
  fontWeight: '800',
  color: 'var(--text-primary)',
};

const detailsGridStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '24px',
};

const cardTitleStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  marginBottom: '4px',
};

const cardDescStyle = {
  fontSize: '13px',
  color: 'var(--text-muted)',
  marginBottom: '20px',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
  marginTop: '10px',
};

const thStyle = {
  padding: '12px 8px',
  borderBottom: '2px solid var(--border-color)',
  textAlign: 'left',
  color: 'var(--text-secondary)',
  fontWeight: '600',
};

const trStyle = {
  borderBottom: '1px solid var(--border-color)',
};

const tdStyle = {
  padding: '12px 8px',
  color: 'var(--text-primary)',
};

const skillTagStyle = {
  padding: '4px 8px',
  backgroundColor: 'var(--accent-light)',
  color: 'var(--accent-color)',
  borderRadius: '4px',
  fontWeight: '600',
  fontSize: '12px',
};

const rolesContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  marginTop: '10px',
};

const roleItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const roleMetaStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '13px',
  color: 'var(--text-secondary)',
};

const roleCountStyle = {
  fontWeight: '600',
  color: 'var(--text-primary)',
};

const barBackgroundStyle = {
  width: '100%',
  height: '8px',
  backgroundColor: 'var(--bg-tertiary)',
  borderRadius: '4px',
  overflow: 'hidden',
};

const barFillStyle = {
  height: '100%',
  borderRadius: '4px',
  transition: 'width 0.4s ease',
};

export default AdminStats;
