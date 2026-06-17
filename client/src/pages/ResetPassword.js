import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import api from '../api/client.js';

const ResetPassword = () => {
  const { token } = useParams();

  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { password, confirmPassword } = formData;

    if (!password || !confirmPassword) {
      return setError('Please fill in all fields.');
    }

    if (password.length < 8) {
      return setError('Password must be at least 8 characters long.');
    }

    if (password !== confirmPassword) {
      return setError('Passwords do not match.');
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await api.post(`/auth/reset-password/${token}`, { password });
      setSuccess(res.data.message || 'Password reset successful! You can now log in.');
      setFormData({ password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. Link may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div style={containerStyle}>
        <Card style={cardStyle} hoverable={false} className="animate-slide-up">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={titleStyle}>Choose New Password</h2>
            <p style={subtitleStyle}>Set a strong password for your portal account</p>
          </div>

          <Alert message={error} type="error" />
          <Alert message={success} type="success" />

          {!success ? (
            <form onSubmit={handleSubmit}>
              <Input
                label="New Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <Input
                label="Confirm New Password"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <Button type="submit" loading={loading} style={{ width: '100%', marginTop: '10px' }}>
                Reset My Password
              </Button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <Link to="/login">
                <Button>Go to Sign In</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </MainLayout>
  );
};

// --- STYLING ---
const containerStyle = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60px 20px',
  background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-tertiary) 100%)',
};

const cardStyle = {
  maxWidth: '450px',
  width: '100%',
  padding: '40px 30px',
};

const titleStyle = {
  fontSize: '24px',
  fontWeight: '800',
  color: 'var(--text-primary)',
};

const subtitleStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

export default ResetPassword;
