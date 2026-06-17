import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { Loader } from '../components/common/Loader.js';
import { useAuth } from '../hooks/useAuth.js';
import api from '../api/client.js';

const Profile = () => {
  const { id } = useParams(); // Check if viewing a specific user
  const { user: currentUser, updateProfile, uploadAvatar, uploadResume } = useAuth();
  
  const isOwnProfile = !id || id === currentUser?._id;

  // State Management
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // Profile Form State
  const [formData, setFormData] = useState({
    college: '',
    degree: '',
    branch: '',
    skills: '',
    interests: '',
    bio: '',
    github: '',
    linkedin: '',
    twitter: '',
    portfolio: '',
  });

  // Files State
  const avatarInputRef = useRef(null);
  const resumeInputRef = useRef(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  // Fetch profile details
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError('');
      try {
        if (isOwnProfile) {
          // Fetch logged in user details from context-aligned state or directly
          const res = await api.get('/users/profile');
          setUser(res.data.user);
          populateForm(res.data.user);
        } else {
          // Fetch public profile
          const res = await api.get(`/users/${id}`);
          setUser(res.data.user);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id, isOwnProfile, currentUser]);

  const populateForm = (u) => {
    setFormData({
      college: u.college || '',
      degree: u.degree || '',
      branch: u.branch || '',
      skills: u.skills ? u.skills.join(', ') : '',
      interests: u.interests ? u.interests.join(', ') : '',
      bio: u.bio || '',
      github: u.socialLinks?.github || '',
      linkedin: u.socialLinks?.linkedin || '',
      twitter: u.socialLinks?.twitter || '',
      portfolio: u.socialLinks?.portfolio || '',
    });
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setError('');

    try {
      const payload = {
        college: formData.college,
        degree: formData.degree,
        branch: formData.branch,
        skills: formData.skills,
        interests: formData.interests,
        bio: formData.bio,
        socialLinks: {
          github: formData.github,
          linkedin: formData.linkedin,
          twitter: formData.twitter,
          portfolio: formData.portfolio,
        },
      };

      const updatedUser = await updateProfile(payload);
      setUser(updatedUser);
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingAvatar(true);
    const data = new FormData();
    data.append('avatar', file);

    try {
      const newPath = await uploadAvatar(data);
      setUser((prev) => ({ ...prev, profileImage: newPath }));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload avatar.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingResume(true);
    const data = new FormData();
    data.append('resume', file);

    try {
      const newPath = await uploadResume(data);
      setUser((prev) => ({ ...prev, resumeUrl: newPath }));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resume.');
    } finally {
      setUploadingResume(false);
    }
  };

  if (loading) return <DashboardLayout><Loader size="50px" /></DashboardLayout>;
  if (error && !user) {
    return (
      <DashboardLayout>
        <Alert message={error} type="error" />
        <Link to="/dashboard"><Button>Back to Directory</Button></Link>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div style={pageStyle} className="animate-fade-in">
        {/* HEADER BAR */}
        <div style={headerStyle}>
          <h2>{isOwnProfile ? 'My Portfolio Profile' : `${user.name}'s Profile`}</h2>
          {isOwnProfile && (
            <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? 'secondary' : 'primary'}>
              {isEditing ? 'Cancel Edit' : '✏️ Edit Profile'}
            </Button>
          )}
        </div>

        <Alert message={error} type="error" />

        {isEditing ? (
          /* EDIT PROFILE FORM */
          <form onSubmit={handleProfileSubmit}>
            <Card hoverable={false} style={cardPaddingStyle}>
              <h3 style={sectionTitleStyle}>🎓 Academic Settings</h3>
              <div style={rowStyle}>
                <Input
                  label="College / University"
                  name="college"
                  value={formData.college}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div style={twoColStyle}>
                <Input
                  label="Degree"
                  name="degree"
                  value={formData.degree}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  label="Branch"
                  name="branch"
                  value={formData.branch}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <h3 style={sectionTitleStyle}>💻 Developer Meta</h3>
              <Input
                label="Skills (comma-separated)"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                required
              />
              <Input
                label="Interests (comma-separated)"
                name="interests"
                value={formData.interests}
                onChange={handleInputChange}
              />
              
              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>Short Biography (Bio)</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  style={textareaStyle}
                  maxLength="500"
                />
              </div>

              <h3 style={sectionTitleStyle}>🌐 Social & Professional Web Links</h3>
              <div style={twoColStyle}>
                <Input
                  label="GitHub"
                  name="github"
                  value={formData.github}
                  onChange={handleInputChange}
                  placeholder="https://github.com/..."
                />
                <Input
                  label="LinkedIn"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/..."
                />
              </div>
              <div style={twoColStyle}>
                <Input
                  label="Twitter / X"
                  name="twitter"
                  value={formData.twitter}
                  onChange={handleInputChange}
                  placeholder="https://twitter.com/..."
                />
                <Input
                  label="Portfolio Website"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  placeholder="https://..."
                />
              </div>

              <div style={actionButtonsContainer}>
                <Button type="submit" loading={saveLoading}>
                  Save Profile Changes
                </Button>
                <Button type="button" variant="secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </Card>
          </form>
        ) : (
          /* READ ONLY VIEW */
          <div style={profileGridStyle}>
            {/* LEFT SIDEBAR: CARD INFO */}
            <div style={leftColStyle}>
              <Card hoverable={false} style={{ textAlign: 'center', height: '100%' }}>
                <div style={avatarContainerStyle}>
                  {user.profileImage ? (
                    <img
                      src={user.profileImage.startsWith('/uploads/') ? `http://localhost:5000${user.profileImage}` : user.profileImage}
                      alt={user.name}
                      style={profileAvatarStyle}
                    />
                  ) : (
                    <div style={avatarPlaceholderStyle}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  )}

                  {isOwnProfile && (
                    <div style={{ marginTop: '12px' }}>
                      <input
                        type="file"
                        accept="image/*"
                        ref={avatarInputRef}
                        onChange={handleAvatarUpload}
                        style={{ display: 'none' }}
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        loading={uploadingAvatar}
                        onClick={() => avatarInputRef.current.click()}
                      >
                        Change Photo
                      </Button>
                    </div>
                  )}
                </div>

                <h3 style={userNameStyle}>{user.name}</h3>
                <p style={userRoleStyle}>{user.role === 'admin' ? '🛡️ Administrator' : '💻 Developer'}</p>
                <hr style={hrStyle} />

                <div style={metaListStyle}>
                  <div style={metaItemStyle}>
                    <strong>College:</strong>
                    <span>{user.college || 'Not specified'}</span>
                  </div>
                  <div style={metaItemStyle}>
                    <strong>Degree:</strong>
                    <span>{user.degree || 'Not specified'}</span>
                  </div>
                  <div style={metaItemStyle}>
                    <strong>Branch:</strong>
                    <span>{user.branch || 'Not specified'}</span>
                  </div>
                </div>

                <hr style={hrStyle} />

                {/* SOCIAL LINKS */}
                <div style={socialsContainerStyle}>
                  {user.socialLinks?.github && (
                    <a href={user.socialLinks.github} target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                      GitHub 🐙
                    </a>
                  )}
                  {user.socialLinks?.linkedin && (
                    <a href={user.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                      LinkedIn 💼
                    </a>
                  )}
                  {user.socialLinks?.twitter && (
                    <a href={user.socialLinks.twitter} target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                      Twitter 🐦
                    </a>
                  )}
                  {user.socialLinks?.portfolio && (
                    <a href={user.socialLinks.portfolio} target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                      Portfolio 🌐
                    </a>
                  )}
                  {!user.socialLinks?.github && !user.socialLinks?.linkedin && !user.socialLinks?.twitter && !user.socialLinks?.portfolio && (
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No web links added yet.</span>
                  )}
                </div>

                <hr style={hrStyle} />

                {/* RESUME UPLOADS */}
                <div style={{ marginTop: '20px' }}>
                  {user.resumeUrl ? (
                    <a
                      href={`http://localhost:5000${user.resumeUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'block', marginBottom: '10px' }}
                    >
                      <Button style={{ width: '100%' }}>📄 Open CV / Resume</Button>
                    </a>
                  ) : (
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '10px' }}>No CV/Resume uploaded yet.</p>
                  )}

                  {isOwnProfile && (
                    <div>
                      <input
                        type="file"
                        accept="application/pdf"
                        ref={resumeInputRef}
                        onChange={handleResumeUpload}
                        style={{ display: 'none' }}
                      />
                      <Button
                        size="sm"
                        variant="secondary"
                        loading={uploadingResume}
                        onClick={() => resumeInputRef.current.click()}
                        style={{ width: '100%' }}
                      >
                        {user.resumeUrl ? 'Update Resume PDF' : 'Upload Resume PDF'}
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* RIGHT WORKPLACE CARD DETAILS */}
            <div style={rightColStyle}>
              {/* BIO CARD */}
              <Card hoverable={false} style={{ marginBottom: '24px' }}>
                <h3 style={cardTitleStyle}>Bio / Professional Summary</h3>
                <p style={userBioStyle}>{user.bio || 'This user has not written a bio yet.'}</p>
              </Card>

              {/* SKILLS CARD */}
              <Card hoverable={false} style={{ marginBottom: '24px' }}>
                <h3 style={cardTitleStyle}>Skills & Tech Stack</h3>
                <div style={skillsGridStyle}>
                  {user.skills && user.skills.length > 0 ? (
                    user.skills.map((skill, idx) => (
                      <span key={idx} style={profileSkillBadge}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>No skills added.</span>
                  )}
                </div>
              </Card>

              {/* INTERESTS CARD */}
              <Card hoverable={false}>
                <h3 style={cardTitleStyle}>Areas of Interest</h3>
                <div style={skillsGridStyle}>
                  {user.interests && user.interests.length > 0 ? (
                    user.interests.map((interest, idx) => (
                      <span key={idx} style={interestBadge}>
                        {interest}
                      </span>
                    ))
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>No interests added.</span>
                  )}
                </div>
              </Card>
            </div>
          </div>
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
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '32px',
};

const profileGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: '24px',
  alignItems: 'start',
};

const leftColStyle = {
  flex: '1 1 350px',
};

const rightColStyle = {
  flex: '2 2 500px',
  display: 'flex',
  flexDirection: 'column',
};

const avatarContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginBottom: '20px',
};

const profileAvatarStyle = {
  width: '120px',
  height: '120px',
  borderRadius: '50%',
  objectFit: 'cover',
  border: '3px solid var(--accent-color)',
};

const avatarPlaceholderStyle = {
  width: '120px',
  height: '120px',
  borderRadius: '50%',
  backgroundColor: 'var(--accent-light)',
  color: 'var(--accent-color)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '800',
  fontSize: '48px',
};

const userNameStyle = {
  fontSize: '22px',
  fontWeight: '800',
  color: 'var(--text-primary)',
  marginBottom: '4px',
};

const userRoleStyle = {
  fontSize: '13px',
  fontWeight: '600',
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '1px',
};

const hrStyle = {
  border: 0,
  borderTop: '1px solid var(--border-color)',
  margin: '20px 0',
  width: '100%',
};

const metaListStyle = {
  textAlign: 'left',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const metaItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

const socialsContainerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '12px',
};

const socialIconStyle = {
  fontSize: '13px',
  padding: '6px 12px',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  borderRadius: '6px',
  color: 'var(--text-secondary)',
  fontWeight: '600',
  transition: 'all 0.15s ease',
};

const cardTitleStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  marginBottom: '16px',
  paddingBottom: '8px',
  borderBottom: '1px solid var(--border-color)',
};

const userBioStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
  whiteSpace: 'pre-wrap',
};

const skillsGridStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
};

const profileSkillBadge = {
  padding: '6px 12px',
  borderRadius: '6px',
  backgroundColor: 'var(--accent-light)',
  border: '1px solid rgba(79, 70, 229, 0.15)',
  color: 'var(--accent-color)',
  fontSize: '12px',
  fontWeight: '700',
};

const interestBadge = {
  padding: '6px 12px',
  borderRadius: '6px',
  backgroundColor: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
  color: 'var(--text-secondary)',
  fontSize: '12px',
  fontWeight: '600',
};

// Form specific styles
const cardPaddingStyle = {
  padding: '40px 30px',
};

const sectionTitleStyle = {
  fontSize: '15px',
  fontWeight: '750',
  color: 'var(--text-secondary)',
  textTransform: 'uppercase',
  letterSpacing: '1px',
  margin: '24px 0 16px 0',
};

const rowStyle = {
  display: 'flex',
  width: '100%',
};

const twoColStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '16px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '14px',
  fontWeight: '600',
  color: 'var(--text-secondary)',
};

const textareaStyle = {
  width: '100%',
  height: '120px',
  padding: '10px 14px',
  fontSize: '14px',
  fontFamily: 'inherit',
  color: 'var(--text-primary)',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  outline: 'none',
  resize: 'none',
  transition: 'border-color var(--transition-fast)',
};

const actionButtonsContainer = {
  display: 'flex',
  gap: '12px',
  marginTop: '24px',
};

export default Profile;
