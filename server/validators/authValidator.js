import AppError from '../utils/AppError.js';

/**
 * Validate User Registration fields.
 */
export const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 50) {
    return next(new AppError('Name must be between 2 and 50 characters long.', 400));
  }

  if (!email || !/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
    return next(new AppError('Please provide a valid email address.', 400));
  }

  if (!password || password.length < 8) {
    return next(new AppError('Password must be at least 8 characters long.', 400));
  }

  next();
};

/**
 * Validate Login fields.
 */
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide both email and password.', 400));
  }

  next();
};

/**
 * Validate Change Password fields.
 */
export const validateChangePassword = (req, res, next) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return next(new AppError('Please provide both old and new passwords.', 400));
  }

  if (newPassword.length < 8) {
    return next(new AppError('New password must be at least 8 characters long.', 400));
  }

  if (oldPassword === newPassword) {
    return next(new AppError('New password must be different from your old password.', 400));
  }

  next();
};

/**
 * Validate Reset Password fields.
 */
export const validateResetPassword = (req, res, next) => {
  const { password } = req.body;

  if (!password || password.length < 8) {
    return next(new AppError('Password must be at least 8 characters long.', 400));
  }

  next();
};
