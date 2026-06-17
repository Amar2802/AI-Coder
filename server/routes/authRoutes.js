import express from 'express';
import {
  register,
  verifyEmail,
  resendVerification,
  login,
  refreshToken,
  logout,
  forgotPassword,
  resetPassword,
  changePassword,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import {
  validateRegister,
  validateLogin,
  validateChangePassword,
  validateResetPassword,
} from '../validators/authValidator.js';

const router = express.Router();

// Public Routes
router.post('/register', validateRegister, register);
router.get('/verify-email/:token', verifyEmail);
router.post('/login', validateLogin, login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', validateResetPassword, resetPassword);

// Protected Routes
router.post('/resend-verification', protect, resendVerification);
router.put('/change-password', protect, validateChangePassword, changePassword);

export default router;
