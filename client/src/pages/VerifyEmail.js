import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { Loader } from '../components/common/Loader.js';
import api from '../api/client.js';

const VerifyEmail = () => {
  const { token } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const triggerVerification = async () => {
      try {
        const res = await api.get(`/auth/verify-email/${token}`);
        setSuccess(res.data.message || 'Email verified successfully!');
      } catch (err) {
        setError(err.response?.data?.message || 'Verification token is invalid or has expired.');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      triggerVerification();
    }
  }, [token]);

  return (
    <MainLayout>
      <div style={containerStyle}>
        <Card style={cardStyle} hoverable={false} className="animate-slide-up">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={titleStyle}>Email Verification</h2>
            <p style={subtitleStyle}>Activating your developer portal credentials</p>
          </div>

          {loading ? (
            <Loader size="40px" />
          ) : (
            <div>
              <Alert message={error} type="error" />
              <Alert message={success} type="success" />

              <div style={{ textAlign: 'center', marginTop: '24px' }}>
                {success ? (
                  <Link to="/login">
                    <Button>Sign In to Account</Button>
                  </Link>
                ) : (
                  <Link to="/signup">
                    <Button variant="secondary">Go back to Registration</Button>
                  </Link>
                )}
              </div>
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
  padding: '45px 30px',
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

export default VerifyEmail;
