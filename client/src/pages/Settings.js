import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { useAuth } from '../hooks/useAuth.js';

const Settings = () => {
  const { changePassword } = useAuth();

  const [pwdData, setPwdData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setPwdData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { oldPassword, newPassword, confirmNewPassword } = pwdData;

    if (!oldPassword || !newPassword || !confirmNewPassword) {
      return setError('Please fill in all password fields.');
    }

    if (newPassword.length < 8) {
      return setError('New password must be at least 8 characters long.');
    }

    if (newPassword !== confirmNewPassword) {
      return setError('Passwords do not match.');
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await changePassword(oldPassword, newPassword);
      setSuccess('Password updated successfully! Other active sessions have been logged out for security.');
      setPwdData({ oldPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div style={pageStyle} className="animate-fade-in">
        <div style={headerStyle}>
          <h2>Account Settings</h2>
          <p style={subtitleStyle}>Manage your security credentials and platform preferences</p>
        </div>

        <div style={settingsGridStyle}>
          {/* PASSWORD UPDATE SECTION */}
          <div style={cardWrapperStyle}>
            <Card hoverable={false}>
              <h3 style={sectionTitleStyle}>🔒 Update Password</h3>
              <p style={sectionDescStyle}>Ensure your account is using a long, random password to stay secure.</p>
              
              <Alert message={error} type="error" />
              <Alert message={success} type="success" />

              <form onSubmit={handleSubmit}>
                <Input
                  label="Current Password"
                  type="password"
                  name="oldPassword"
                  value={pwdData.oldPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
                
                <Input
                  label="New Password"
                  type="password"
                  name="newPassword"
                  value={pwdData.newPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />

                <Input
                  label="Confirm New Password"
                  type="password"
                  name="confirmNewPassword"
                  value={pwdData.confirmNewPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />

                <Button type="submit" loading={loading} style={{ marginTop: '10px' }}>
                  Update Password
                </Button>
              </form>
            </Card>
          </div>

          {/* DANGER ZONE SECTION */}
          <div style={cardWrapperStyle}>
            <Card hoverable={false} style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
              <h3 style={{ ...sectionTitleStyle, color: 'var(--color-error)' }}>⚠️ Danger Zone</h3>
              <p style={sectionDescStyle}>Permanently delete your profile and account from the portal database. This action is irreversible.</p>
              
              <div style={{ marginTop: '24px' }}>
                <Button variant="danger" disabled>
                  Deactivate My Account
                </Button>
                <span style={hintStyle}>Account deactivation requires contacting a platform administrator.</span>
              </div>
            </Card>
          </div>
        </div>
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

const settingsGridStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};

const cardWrapperStyle = {
  maxWidth: '600px',
  width: '100%',
};

const sectionTitleStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  marginBottom: '6px',
};

const sectionDescStyle = {
  fontSize: '13px',
  color: 'var(--text-muted)',
  marginBottom: '20px',
};

const hintStyle = {
  display: 'block',
  marginTop: '10px',
  fontSize: '11px',
  color: 'var(--text-muted)',
  fontWeight: '500',
};

export default Settings;
