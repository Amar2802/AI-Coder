import express from 'express';
import {
  getDashboardStats,
  updateUserRole,
  deleteUser,
} from '../controllers/adminController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply auth protection and admin restriction globally for these routes
router.use(protect);
router.use(restrictTo('admin'));

router.get('/stats', getDashboardStats);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

export default router;
