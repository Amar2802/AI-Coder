import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Token from '../models/Token.js';
import AppError from '../utils/AppError.js';
import { sendVerificationEmail, sendPasswordResetEmail } from '../services/emailService.js';
import logger from '../utils/logger.js';

// Helper to manually parse cookies from raw headers
const getCookie = (req, name) => {
  if (!req.headers.cookie) return null;
  const cookiePairs = req.headers.cookie.split(';');
  for (const pair of cookiePairs) {
    const [key, value] = pair.trim().split('=');
    if (key === name) return decodeURIComponent(value);
  }
  return null;
};

// Sign access token (JWT payload containing ID and Role)
const signAccessToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m' }
  );
};

// Sign refresh token
const signRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
  );
};

// Send refresh token cookie and access token response
const sendTokensResponse = async (user, statusCode, res) => {
  const accessToken = signAccessToken(user._id, user.role);
  const refreshToken = signRefreshToken(user._id);

  // Parse refresh token expiry duration (e.g. 7d -> 7 days)
  const refreshExpiresInDays = parseInt(process.env.JWT_REFRESH_EXPIRES_IN || '7', 10);
  const cookieExpiry = new Date(Date.now() + refreshExpiresInDays * 24 * 60 * 60 * 1000);

  // Store refresh token in Token collection in DB
  await Token.create({
    user: user._id,
    token: refreshToken,
    expiresAt: cookieExpiry
  });

  // Set Cookie options
  const cookieOptions = {
    httpOnly: true, // Prevents client-side scripts from reading cookie (prevents XSS theft)
    secure: process.env.NODE_ENV === 'production', // Sent only over HTTPS in production
    sameSite: 'strict', // Blocks cross-site request forgery (CSRF protection)
    expires: cookieExpiry
  };

  res.cookie('refreshToken', refreshToken, cookieOptions);

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    status: 'success',
    accessToken,
    user
  });
};

/**
 * Register a new user.
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError('Email address is already registered.', 400));
    }

    // Create user in unverified state
    const newUser = await User.create({
      name,
      email,
      password,
    });

    // Generate verification token
    const verificationToken = newUser.createEmailVerificationToken();
    await newUser.save({ validateBeforeSave: false });

    // Send email (asynchronously, won't block response)
    try {
      await sendVerificationEmail(newUser, verificationToken);
    } catch (err) {
      logger.error('Failed to send verification email during signup:', err);
    }

    logger.info(`User registered successfully: ${newUser.email}`);
    res.status(201).json({
      status: 'success',
      message: 'Registration successful! Verification email has been sent.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify User Email Address.
 */
export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;

    // Hash the token to compare with DB hashed token
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    // Find user by hashed token and expiry
    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationExpires: { $gt: Date.now() }
    });

    if (!user) {
      return next(new AppError('Verification token is invalid or has expired.', 400));
    }

    // Update verification details
    user.isEmailVerified = true;
    user.verificationToken = undefined;
    user.verificationExpires = undefined;
    await user.save({ validateBeforeSave: false });

    logger.info(`User email verified successfully: ${user.email}`);
    res.status(200).json({
      status: 'success',
      message: 'Email address verified successfully! You can now log in.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Resend Email Verification Token.
 */
export const resendVerification = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (user.isEmailVerified) {
      return next(new AppError('This email is already verified.', 400));
    }

    const verificationToken = user.createEmailVerificationToken();
    await user.save({ validateBeforeSave: false });

    await sendVerificationEmail(user, verificationToken);

    res.status(200).json({
      status: 'success',
      message: 'Verification link has been sent to your email.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Log In User.
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Check if user exists and password is correct (explicitly select password)
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password, user.password))) {
      return next(new AppError('Incorrect email or password.', 401));
    }

    logger.info(`User logged in: ${user.email}`);
    // 2. Generate tokens and respond
    await sendTokensResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

/**
 * Refresh Token Rotation (RTR).
 */
export const refreshToken = async (req, res, next) => {
  try {
    const incomingRefreshToken = getCookie(req, 'refreshToken');

    if (!incomingRefreshToken) {
      return next(new AppError('No refresh token provided.', 401));
    }

    // Find the token in Token DB
    const savedToken = await Token.findOne({ token: incomingRefreshToken });

    // 1. REUSE DETECTION CASE
    if (!savedToken) {
      // Decode token to see who it belonged to
      try {
        const decoded = jwt.verify(incomingRefreshToken, process.env.JWT_REFRESH_SECRET);
        // Token was verified but not in DB -> REUSE / STOLEN TOKEN DETECTED!
        // Invalidate all tokens for this user for security
        await Token.deleteMany({ user: decoded.id });
        logger.warn(`STOLEN REFRESH TOKEN DETECTED! Revoking all sessions for User: ${decoded.id}`);
        return next(new AppError('Security alert: session compromised. Please log in again.', 401));
      } catch (err) {
        // Token was invalid, expired or tampered with anyway
        return next(new AppError('Invalid session token.', 401));
      }
    }

    // 2. TOKEN EXPIRY CASE
    if (savedToken.expiresAt < Date.now()) {
      await Token.findByIdAndDelete(savedToken._id);
      return next(new AppError('Session expired. Please log in again.', 401));
    }

    // 3. NORMAL ROTATION CASE
    const decoded = jwt.verify(incomingRefreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return next(new AppError('The user session is invalid.', 401));
    }

    // Delete the old refresh token
    await Token.findByIdAndDelete(savedToken._id);

    logger.info(`Rotating session tokens for user: ${user.email}`);
    // Generate new tokens and set cookie
    await sendTokensResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

/**
 * Log Out User.
 */
export const logout = async (req, res, next) => {
  try {
    const incomingRefreshToken = getCookie(req, 'refreshToken');

    if (incomingRefreshToken) {
      // Delete specific token from DB
      await Token.findOneAndDelete({ token: incomingRefreshToken });
    }

    // Clear client-side cookie
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Forgot Password (Sends email with reset URL).
 */
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return next(new AppError('Please provide an email address.', 400));
    }

    const user = await User.findOne({ email });
    if (!user) {
      // For security, don't reveal if user exists. Return 200 success anyway.
      return res.status(200).json({
        status: 'success',
        message: 'If that email address exists, a password reset link has been sent.'
      });
    }

    // Create reset token
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    // Send email
    try {
      await sendPasswordResetEmail(user, resetToken);
    } catch (err) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save({ validateBeforeSave: false });
      logger.error('Failed to send password reset email:', err);
      return next(new AppError('There was an error sending the reset email. Try again later.', 500));
    }

    res.status(200).json({
      status: 'success',
      message: 'Password reset link has been sent to your email.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Reset Password (Uses URL token).
 */
export const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Hash token to compare
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    // Find user with matching token and valid expiry
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return next(new AppError('Token is invalid or has expired.', 400));
    }

    // Set new password
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save(); // pre-save hook will hash it and set passwordChangedAt

    // Invalidate all active sessions (force user to log back in on all devices)
    await Token.deleteMany({ user: user._id });

    logger.info(`Password reset successfully for user: ${user.email}`);
    res.status(200).json({
      status: 'success',
      message: 'Password reset successful! You can now log in with your new password.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Change Password (Logged-in user).
 */
export const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    // 1. Get user and verify old password (password must be selected explicitly)
    const user = await User.findById(req.user.id).select('+password');
    if (!(await user.comparePassword(oldPassword, user.password))) {
      return next(new AppError('Incorrect current password.', 401));
    }

    // 2. Set new password and save
    user.password = newPassword;
    await user.save(); // pre-save hashes password

    // 3. Clear all refresh tokens except the current one if desired,
    // but standard security is to clear all tokens and force re-login on change password
    const incomingRefreshToken = getCookie(req, 'refreshToken');
    await Token.deleteMany({ user: user._id, token: { $ne: incomingRefreshToken } });

    logger.info(`Password changed successfully for user: ${user.email}`);
    res.status(200).json({
      status: 'success',
      message: 'Password updated successfully.'
    });
  } catch (error) {
    next(error);
  }
};
