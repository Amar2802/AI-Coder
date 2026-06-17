import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import { SkeletonCard } from '../components/common/Loader.js';
import Alert from '../components/common/Alert.js';
import api from '../api/client.js';

const Dashboard = () => {
  const navigate = useNavigate();

  // Search & Filtering State
  const [searchTerm, setSearchTerm] = useState('');
  const [skillsFilter, setSkillsFilter] = useState('');
  const [page, setPage] = useState(1);
  
  // Data State
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch API call wrapped in useCallback to prevent re-creation
  const fetchUsers = useCallback(async (search = '', skills = '', pageNum = 1) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/users', {
        params: {
          search,
          skills,
          page: pageNum,
          limit: 9,
        },
      });
      setUsers(response.data.users);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch developers.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Debouncing effect: fetch users only 500ms after typing stops
  useEffect(() => {
    const handler = setTimeout(() => {
      fetchUsers(searchTerm, skillsFilter, page);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, skillsFilter, page, fetchUsers]);

  // Reset page when queries change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleSkillsChange = (e) => {
    setSkillsFilter(e.target.value);
    setPage(1);
  };

  return (
    <DashboardLayout>
      <div style={pageStyle} className="animate-fade-in">
        {/* DASHBOARD HEADER & FILTERS */}
        <div style={headerSectionStyle}>
          <div>
            <h1 style={titleStyle}>Developer Directory</h1>
            <p style={subtitleStyle}>Search and connect with student developers across branches</p>
          </div>
          
          <div style={filtersContainerStyle} className="glass-panel">
            <Input
              name="search"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="🔍 Search name, college, major, bio..."
              containerStyle={{ marginBottom: 0 }}
            />
            <Input
              name="skills"
              value={skillsFilter}
              onChange={handleSkillsChange}
              placeholder="⚡ Filter by skills (e.g. React, Node)"
              containerStyle={{ marginBottom: 0 }}
            />
          </div>
        </div>

        {/* ALERTS */}
        <Alert message={error} type="error" />

        {/* RESULTS GRID */}
        {loading ? (
          <div style={gridStyle}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : users.length > 0 ? (
          <>
            <div style={gridStyle}>
              {users.map((profile) => (
                <Card key={profile._id} style={cardStyle} onClick={() => navigate(`/profile/${profile._id}`)}>
                  <div style={cardHeaderStyle}>
                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage.startsWith('/uploads/') ? `http://localhost:5000${profile.profileImage}` : profile.profileImage}
                        alt={profile.name}
                        style={avatarStyle}
                      />
                    ) : (
                      <div style={avatarPlaceholderStyle}>
                        {profile.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div style={metaStyle}>
                      <h3 style={nameStyle}>{profile.name}</h3>
                      <p style={collegeStyle}>{profile.college}</p>
                      <p style={degreeStyle}>{profile.degree} - {profile.branch}</p>
                    </div>
                  </div>

                  <p style={bioStyle}>
                    {profile.bio 
                      ? (profile.bio.length > 130 ? `${profile.bio.substring(0, 130)}...` : profile.bio)
                      : "No biography provided yet."
                    }
                  </p>

                  <div style={skillsContainerStyle}>
                    {profile.skills.slice(0, 4).map((skill, index) => (
                      <span key={index} style={skillBadgeStyle}>
                        {skill}
                      </span>
                    ))}
                    {profile.skills.length > 4 && (
                      <span style={moreBadgeStyle}>+{profile.skills.length - 4} more</span>
                    )}
                  </div>

                  <div style={actionStyle}>
                    <Button variant="outline" size="sm" style={{ width: '100%' }}>
                      View Developer Profile
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* PAGINATION CONTROLS */}
            {pagination.totalPages > 1 && (
              <div style={paginationStyle}>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                >
                  ◀ Previous
                </Button>
                
                <span style={pageNumberStyle}>
                  Page <strong>{pagination.currentPage}</strong> of {pagination.totalPages}
                </span>

                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === pagination.totalPages}
                  onClick={() => setPage((prev) => Math.min(prev + 1, pagination.totalPages))}
                >
                  Next ▶
                </Button>
              </div>
            )}
          </>
        ) : (
          <div style={emptyStateStyle}>
            <span style={{ fontSize: '48px', marginBottom: '16px' }}>📭</span>
            <h3>No Developers Found</h3>
            <p>Try adjusting your search terms or filters to find match connections.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

// --- STYLING ---
const pageStyle = {
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
};

const headerSectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '24px',
  marginBottom: '32px',
};

const titleStyle = {
  fontSize: '28px',
  fontWeight: '800',
  color: 'var(--text-primary)',
};

const subtitleStyle = {
  fontSize: '15px',
  color: 'var(--text-secondary)',
};

const filtersContainerStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '16px',
  padding: '16px',
  borderRadius: '12px',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-color)',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
  gap: '24px',
  marginBottom: '32px',
};

const cardStyle = {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  minHeight: '260px',
};

const cardHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  marginBottom: '16px',
};

const avatarStyle = {
  width: '56px',
  height: '56px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '2px solid var(--accent-color)',
  flexShrink: 0,
};

const avatarPlaceholderStyle = {
  width: '56px',
  height: '56px',
  borderRadius: '50%',
  backgroundColor: 'var(--accent-light)',
  color: 'var(--accent-color)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '20px',
  flexShrink: 0,
};

const metaStyle = {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
};

const nameStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
};

const collegeStyle = {
  fontSize: '13px',
  fontWeight: '500',
  color: 'var(--text-secondary)',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
};

const degreeStyle = {
  fontSize: '12px',
  color: 'var(--text-muted)',
};

const bioStyle = {
  fontSize: '13.5px',
  color: 'var(--text-secondary)',
  lineHeight: '1.5',
  marginBottom: '16px',
  flexGrow: 1,
};

const skillsContainerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
  marginBottom: '20px',
};

const skillBadgeStyle = {
  padding: '4px 8px',
  borderRadius: '4px',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  color: 'var(--text-secondary)',
  fontSize: '11px',
  fontWeight: '600',
};

const moreBadgeStyle = {
  fontSize: '11px',
  fontWeight: '600',
  color: 'var(--text-muted)',
  padding: '4px 0',
};

const actionStyle = {
  marginTop: 'auto',
};

const paginationStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '16px',
  marginTop: '20px',
};

const pageNumberStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

const emptyStateStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60px 20px',
  textAlign: 'center',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px dashed var(--border-color)',
  borderRadius: '12px',
  color: 'var(--text-secondary)',
};

export default Dashboard;
