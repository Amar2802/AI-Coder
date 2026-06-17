import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout.js';
import Card from '../components/ui/Card.js';
import Input from '../components/forms/Input.js';
import Button from '../components/ui/Button.js';
import Alert from '../components/common/Alert.js';
import { useToast } from '../hooks/useToast.js';

const Contact = () => {
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      return setError('Please fill in all contact form fields.');
    }

    setLoading(true);
    
    // Mocking submission request delay
    setTimeout(() => {
      setLoading(false);
      setSuccess('Your query has been submitted! Our support administrators will reach out soon.');
      addToast('Message sent successfully!', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <MainLayout>
      <div style={containerStyle}>
        <Card style={cardStyle} hoverable={false} className="animate-slide-up">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={titleStyle}>Contact Platform Support</h2>
            <p style={subtitleStyle}>Have questions, suggestions, or reports? Send us a message.</p>
          </div>

          <Alert message={error} type="error" />
          <Alert message={success} type="success" />

          <form onSubmit={handleSubmit}>
            <div style={twoColStyle}>
              <Input
                label="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                required
              />
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@university.edu"
                required
              />
            </div>

            <Input
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Inquiries about account role elevation"
              required
            />

            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Message / Feedback</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your request in detail..."
                style={textareaStyle}
                required
              />
            </div>

            <Button type="submit" loading={loading} style={{ width: '100%' }}>
              Submit Inquiry
            </Button>
          </form>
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
  maxWidth: '620px',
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

const twoColStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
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
  height: '130px',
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

export default Contact;
