import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { useAuth } from '../hooks/useAuth.js';

const Signup = () => {
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    // Local Validations
    if (!name || !email || !password || !confirmPassword) {
      return setError('Please fill in all required fields.');
    }
    if (name.trim().length < 2) {
      return setError('Name must be at least 2 characters.');
    }
    if (password.length < 8) {
      return setError('Password must be at least 8 characters long.');
    }
    if (password !== confirmPassword) {
      return setError('Passwords do not match.');
    }

    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const res = await register(name, email, password);
      setSuccessMsg(res.message || 'Registration successful! A verification link has been sent to your email.');
      // Clear form
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div style={containerStyle}>
        <Card style={cardStyle} hoverable={false} className="animate-slide-up">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={titleStyle}>Join the Community</h2>
            <p style={subtitleStyle}>Create an account to showcase your developer skills</p>
          </div>

          <Alert message={error} type="error" />
          <Alert message={successMsg} type="success" />

          {!successMsg ? (
            <form onSubmit={handleSubmit}>
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@university.edu"
                required
              />

              <Input
                label="Password (min 8 chars)"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <Input
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <Button type="submit" loading={loading} style={{ width: '100%', marginTop: '10px' }}>
                Create Account
              </Button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                Please check your inbox (including your spam folder) for the verification link. Once verified, you can sign in to complete your profile setup.
              </p>
              <Link to="/login">
                <Button variant="primary">Proceed to Sign In</Button>
              </Link>
            </div>
          )}

          <div style={footerStyle}>
            Already have an account? <Link to="/login" style={linkStyle}>Sign in</Link>
          </div>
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
  marginBottom: '6px',
};

const subtitleStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

const footerStyle = {
  marginTop: '24px',
  textAlign: 'center',
  fontSize: '14px',
  color: 'var(--text-secondary)',
};

const linkStyle = {
  fontWeight: '600',
  color: 'var(--accent-color)',
};

export default Signup;
