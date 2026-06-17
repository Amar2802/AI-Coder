import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { useAuth } from '../hooks/useAuth.js';
import api from '../api/client.js';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Forgot Password modal tracking
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');
  const [forgotError, setForgotError] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [showForgotForm, setShowForgotForm] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return setError('Please enter both email and password.');
    }

    setLoading(true);
    setError('');

    try {
      const user = await login(formData.email, formData.password);
      if (!user.onboarded) {
        navigate('/onboarding', { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return setForgotError('Please enter your email.');

    setForgotLoading(true);
    setForgotError('');
    setForgotMsg('');

    try {
      const res = await api.post('/auth/forgot-password', { email: forgotEmail });
      setForgotMsg(res.data.message);
    } catch (err) {
      setForgotError(err.response?.data?.message || 'Something went wrong. Try again.');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <MainLayout>
      <div style={containerStyle}>
        <Card style={cardStyle} hoverable={false} className="animate-slide-up">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={titleStyle}>Welcome Back</h2>
            <p style={subtitleStyle}>Log in to access your developer hub workspace</p>
          </div>

          <Alert message={error} type="error" />

          {!showForgotForm ? (
            <form onSubmit={handleSubmit}>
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
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <div style={forgotContainerStyle}>
                <button
                  type="button"
                  onClick={() => setShowForgotForm(true)}
                  style={forgotBtnStyle}
                  className="btn-hover-text"
                >
                  Forgot Password?
                </button>
              </div>

              <Button type="submit" loading={loading} style={{ width: '100%', marginTop: '10px' }}>
                Sign In
              </Button>
            </form>
          ) : (
            <form onSubmit={handleForgotSubmit}>
              <Alert message={forgotError} type="error" />
              <Alert message={forgotMsg} type="success" />
              
              <Input
                label="Registered Email Address"
                type="email"
                value={forgotEmail}
                onChange={(e) => {
                  setForgotEmail(e.target.value);
                  setForgotError('');
                }}
                placeholder="name@university.edu"
                required
              />

              <Button type="submit" loading={forgotLoading} style={{ width: '100%', marginTop: '10px' }}>
                Send Reset Link
              </Button>

              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotForm(false);
                    setForgotMsg('');
                    setForgotError('');
                  }}
                  style={backToLoginStyle}
                  className="btn-hover-text"
                >
                  Back to Sign In
                </button>
              </div>
            </form>
          )}

          <div style={footerStyle}>
            Don't have an account? <Link to="/signup" style={linkStyle}>Register here</Link>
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
  maxWidth: '420px',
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

const forgotContainerStyle = {
  textAlign: 'right',
  marginBottom: '20px',
};

const forgotBtnStyle = {
  background: 'none',
  border: 'none',
  fontSize: '13px',
  fontWeight: '600',
  color: 'var(--text-secondary)',
  cursor: 'pointer',
};

const backToLoginStyle = {
  background: 'none',
  border: 'none',
  fontSize: '14px',
  fontWeight: '600',
  color: 'var(--accent-color)',
  cursor: 'pointer',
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

export default Login;
