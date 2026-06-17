import nodemailer from 'nodemailer';
import logger from '../utils/logger.js';

// Create a nodemailer transporter
// Standard settings from environment variables
const createTransporter = () => {
  // If we are in development and SMTP credentials are using placeholders, return null
  if (
    !process.env.EMAIL_HOST ||
    process.env.EMAIL_USER === 'your_smtp_username' ||
    process.env.EMAIL_USER === 'dev_test_user'
  ) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '2525', 10),
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

/**
 * Send an email using Nodemailer.
 * Falls back to console logging during development if SMTP credentials are not configured.
 */
export const sendEmail = async (options) => {
  const transporter = createTransporter();
  const mailOptions = {
    from: process.env.EMAIL_FROM || 'no-reply@devfoliohub.com',
    to: options.email,
    subject: options.subject,
    text: options.text,
    html: options.html,
  };

  if (!transporter) {
    logger.info(`[MOCK EMAIL SENT] (SMTP not configured or in development mode)
========================================
TO: ${mailOptions.to}
SUBJECT: ${mailOptions.subject}
TEXT: ${mailOptions.text}
========================================`);
    return true;
  }

  try {
    const info = await transporter.sendMail(mailOptions);
    logger.info(`Email successfully sent to ${options.email}. MessageId: ${info.messageId}`);
    return true;
  } catch (error) {
    logger.error(`Failed to send email to ${options.email}:`, error);
    // Fall back to logging the email details so developer can still obtain links/tokens
    logger.info(`[FALLBACK EMAIL LOG]
========================================
TO: ${mailOptions.to}
SUBJECT: ${mailOptions.subject}
TEXT: ${mailOptions.text}
========================================`);
    // In production we throw the error, in development we swallow to let test flows proceed
    if (process.env.NODE_ENV === 'production') {
      throw error;
    }
    return false;
  }
};

/**
 * Send Email Verification link.
 */
export const sendVerificationEmail = async (user, token) => {
  const url = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email/${token}`;
  const subject = 'Verify your email address - DevFolioHub';
  const text = `Hi ${user.name},\n\nWelcome to DevFolioHub! Please verify your email by clicking on the link below:\n\n${url}\n\nThis link will expire in 24 hours.`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <h2 style="color: #4f46e5; text-align: center;">Welcome to DevFolioHub!</h2>
      <p>Hi ${user.name},</p>
      <p>Thank you for signing up. Please click the button below to verify your email address and activate your account:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${url}" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Verify Email Address</a>
      </div>
      <p style="color: #64748b; font-size: 14px;">If the button doesn't work, copy and paste this URL into your browser:</p>
      <p style="color: #4f46e5; font-size: 14px; word-break: break-all;">${url}</p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
      <p style="color: #64748b; font-size: 12px; text-align: center;">This link will expire in 24 hours. If you did not create this account, please ignore this email.</p>
    </div>
  `;

  return await sendEmail({ email: user.email, subject, text, html });
};

/**
 * Send Password Reset token.
 */
export const sendPasswordResetEmail = async (user, token) => {
  const url = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${token}`;
  const subject = 'Reset your password - DevFolioHub';
  const text = `Hi ${user.name},\n\nYou requested to reset your password. Please click the link below to set a new password:\n\n${url}\n\nThis link will expire in 10 minutes.`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <h2 style="color: #dc2626; text-align: center;">Reset Your Password</h2>
      <p>Hi ${user.name},</p>
      <p>We received a request to reset your password. Click the button below to choose a new password:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${url}" style="background-color: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
      </div>
      <p style="color: #64748b; font-size: 14px;">If the button doesn't work, copy and paste this URL into your browser:</p>
      <p style="color: #dc2626; font-size: 14px; word-break: break-all;">${url}</p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
      <p style="color: #64748b; font-size: 12px; text-align: center;">This link will expire in 10 minutes. If you did not request a password reset, please ignore this email.</p>
    </div>
  `;

  return await sendEmail({ email: user.email, subject, text, html });
};
