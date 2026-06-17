import User from '../models/User.js';
import Token from '../models/Token.js';
import AppError from '../utils/AppError.js';
import logger from '../utils/logger.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to delete file safely
const deleteFileFromDisk = (relativeFilePath) => {
  if (!relativeFilePath) return;
  const absolutePath = path.join(__dirname, '..', relativeFilePath);
  fs.unlink(absolutePath, (err) => {
    if (err && err.code !== 'ENOENT') {
      logger.error(`Error deleting file: ${absolutePath}`, err);
    }
  });
};

/**
 * Get Platform Dashboard Analytics (Admin Only).
 */
export const getDashboardStats = async (req, res, next) => {
  try {
    // 1. Core user counts
    const totalUsers = await User.countDocuments();
    const verifiedUsers = await User.countDocuments({ isEmailVerified: true });
    const onboardedUsers = await User.countDocuments({ onboarded: true });

    // 2. Role distribution
    const roleDistribution = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    // 3. Top 10 popular skills aggregation
    const popularSkills = await User.aggregate([
      { $match: { onboarded: true } },
      { $unwind: '$skills' },
      { $group: { _id: { $toLower: '$skills' }, count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { name: '$_id', count: 1, _id: 0 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        totalUsers,
        verifiedUsers,
        onboardedUsers,
        roleDistribution,
        popularSkills
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update User Role (Admin Only).
 */
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    
    if (!role || !['user', 'admin'].includes(role)) {
      return next(new AppError('Please provide a valid role (user or admin).', 400));
    }

    // Prevent self-role demotion
    if (req.user.id === req.params.id) {
      return next(new AppError('You cannot change your own role.', 400));
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return next(new AppError('User not found.', 404));
    }

    user.role = role;
    await user.save({ validateBeforeSave: false });

    // Revoke their sessions so their next request receives an updated token
    await Token.deleteMany({ user: user._id });

    logger.info(`Admin changed role of ${user.email} to ${role}`);
    res.status(200).json({
      status: 'success',
      message: `User role updated to ${role} successfully.`,
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete User and all associated data/files (Admin Only).
 */
export const deleteUser = async (req, res, next) => {
  try {
    // Prevent self-deletion
    if (req.user.id === req.params.id) {
      return next(new AppError('You cannot delete your own account.', 400));
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return next(new AppError('User not found.', 404));
    }

    // Delete uploaded files if they exist
    if (user.profileImage) {
      deleteFileFromDisk(user.profileImage);
    }
    if (user.resumeUrl) {
      deleteFileFromDisk(user.resumeUrl);
    }

    // Delete refresh tokens and user profile
    await Token.deleteMany({ user: user._id });
    await User.findByIdAndDelete(user._id);

    logger.info(`Admin deleted user account: ${user.email}`);
    res.status(200).json({
      status: 'success',
      message: 'User account and all associated data have been permanently deleted.'
    });
  } catch (error) {
    next(error);
  }
};
