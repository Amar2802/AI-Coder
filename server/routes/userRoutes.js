import express from 'express';
import {
  getProfile,
  updateProfile,
  uploadAvatarController,
  uploadResumeController,
  getUserById,
  getAllUsers,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadAvatar, uploadResume } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// All user routes require authentication
router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Multipart file upload routes
router.post('/profile/avatar', uploadAvatar, uploadAvatarController);
router.post('/profile/resume', uploadResume, uploadResumeController);

// Profile query/searching routes
router.get('/', getAllUsers);
router.get('/:id', getUserById);

export default router;
