import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { useAuth } from '../hooks/useAuth.js';

const Onboarding = () => {
  const { user, updateProfile, uploadAvatar, uploadResume } = useAuth();
  const navigate = useNavigate();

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

  // Upload fields
  const [avatarFile, setAvatarFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { college, degree, branch, skills } = formData;

    if (!college || !degree || !branch || !skills) {
      return setError('Please fill in all required educational fields and skills.');
    }

    setLoading(true);
    setError('');

    try {
      // 1. Upload Avatar if selected
      if (avatarFile) {
        const avatarData = new FormData();
        avatarData.append('avatar', avatarFile);
        await uploadAvatar(avatarData);
      }

      // 2. Upload Resume if selected
      if (resumeFile) {
        const resumeData = new FormData();
        resumeData.append('resume', resumeFile);
        await uploadResume(resumeData);
      }

      // 3. Update profile fields (sets onboarded to true)
      const profilePayload = {
        college,
        degree,
        branch,
        skills,
        interests: formData.interests,
        bio: formData.bio,
        socialLinks: {
          github: formData.github,
          linkedin: formData.linkedin,
          twitter: formData.twitter,
          portfolio: formData.portfolio,
        },
      };

      await updateProfile(profilePayload);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Onboarding failed. Please review fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div style={containerStyle}>
        <Card style={cardStyle} hoverable={false} className="animate-slide-up">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={titleStyle}>Setup Your Profile</h2>
            <p style={subtitleStyle}>Tell the developer community about yourself</p>
          </div>

          <Alert message={error} type="error" />

          <form onSubmit={handleSubmit}>
            {/* EDUCATION */}
            <h3 style={sectionHeaderStyle}>🎓 Educational Background</h3>
            <div style={rowStyle}>
              <Input
                label="College / University"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="e.g. Stanford University"
                required
              />
            </div>
            <div style={twoColStyle}>
              <Input
                label="Degree"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                placeholder="e.g. B.S. / B.Tech"
                required
              />
              <Input
                label="Branch / Specialization"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
                required
              />
            </div>

            {/* SKILLS & BIO */}
            <h3 style={sectionHeaderStyle}>💻 Professional Skills</h3>
            <Input
              label="Skills (Comma-separated)"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. React, Node.js, Python, CSS"
              required
            />

            <Input
              label="Interests (Comma-separated)"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="e.g. Open Source, Machine Learning, UI/UX"
            />

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>About Me (Bio)</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about your background, projects, and goals..."
                maxLength="500"
                style={textareaStyle}
              />
            </div>

            {/* UPLOADS */}
            <h3 style={sectionHeaderStyle}>📂 Upload Profile Assets</h3>
            <div style={twoColStyle}>
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Profile Image (.png, .jpg)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAvatarFile(e.target.files[0])}
                  style={fileInputStyle}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Resume (PDF format)</label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  style={fileInputStyle}
                />
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <h3 style={sectionHeaderStyle}>🌐 Social & Professional Links</h3>
            <div style={twoColStyle}>
              <Input
                label="GitHub URL"
                name="github"
                value={formData.github}
                onChange={handleChange}
                placeholder="https://github.com/..."
              />
              <Input
                label="LinkedIn URL"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
              />
            </div>
            <div style={twoColStyle}>
              <Input
                label="Twitter / X URL"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                placeholder="https://twitter.com/..."
              />
              <Input
                label="Portfolio URL"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://yourname.dev"
              />
            </div>

            <Button type="submit" loading={loading} style={{ width: '100%', marginTop: '20px' }}>
              Complete Setup & Explore Hub
            </Button>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
};

// --- STYLING ---
const containerStyle = {
  display: 'flex',
  justifyContent: 'center',
  padding: '60px 20px',
  background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-tertiary) 100%)',
};

const cardStyle = {
  maxWidth: '700px',
  width: '100%',
  padding: '40px 30px',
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

const sectionHeaderStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  margin: '24px 0 16px 0',
  paddingBottom: '8px',
  borderBottom: '1px solid var(--border-color)',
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
  height: '110px',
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

const fileInputStyle = {
  width: '100%',
  padding: '8px 10px',
  fontSize: '13px',
  color: 'var(--text-secondary)',
  border: '1px dashed var(--border-color)',
  borderRadius: '8px',
  backgroundColor: 'var(--bg-primary)',
};

export default Onboarding;
