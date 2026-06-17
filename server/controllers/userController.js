import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import logger from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to delete a file safely from disk
const deleteFileFromDisk = (relativeFilePath) => {
  if (!relativeFilePath) return;
  
  // Resolve path relative to server root
  const absolutePath = path.join(__dirname, '..', relativeFilePath);
  
  fs.unlink(absolutePath, (err) => {
    if (err) {
      if (err.code === 'ENOENT') {
        logger.warn(`File not found on disk for deletion: ${absolutePath}`);
      } else {
        logger.error(`Error deleting file from disk: ${absolutePath}`, err);
      }
    } else {
      logger.info(`Successfully deleted old file from disk: ${absolutePath}`);
    }
  });
};

/**
 * Get current user profile.
 */
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      status: 'success',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update current user profile.
 */
export const updateProfile = async (req, res, next) => {
  try {
    const {
      college,
      degree,
      branch,
      skills,
      interests,
      bio,
      socialLinks,
    } = req.body;

    const user = await User.findById(req.user.id);

    // Update fields
    user.college = college !== undefined ? college.trim() : user.college;
    user.degree = degree !== undefined ? degree.trim() : user.degree;
    user.branch = branch !== undefined ? branch.trim() : user.branch;
    user.bio = bio !== undefined ? bio.trim() : user.bio;

    if (skills !== undefined) {
      user.skills = Array.isArray(skills) 
        ? skills.map(s => s.trim()) 
        : skills.split(',').map(s => s.trim()).filter(Boolean);
    }

    if (interests !== undefined) {
      user.interests = Array.isArray(interests)
        ? interests.map(i => i.trim())
        : interests.split(',').map(i => i.trim()).filter(Boolean);
    }

    if (socialLinks !== undefined) {
      user.socialLinks = {
        github: socialLinks.github !== undefined ? socialLinks.github.trim() : user.socialLinks.github,
        linkedin: socialLinks.linkedin !== undefined ? socialLinks.linkedin.trim() : user.socialLinks.linkedin,
        twitter: socialLinks.twitter !== undefined ? socialLinks.twitter.trim() : user.socialLinks.twitter,
        portfolio: socialLinks.portfolio !== undefined ? socialLinks.portfolio.trim() : user.socialLinks.portfolio,
      };
    }

    // Set onboarded to true since user completed profile fields
    user.onboarded = true;

    await user.save();

    logger.info(`Profile updated for user: ${user.email}`);
    res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully!',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Upload profile avatar image.
 */
export const uploadAvatarController = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(new AppError('Please upload an image file.', 400));
    }

    const user = await User.findById(req.user.id);
    const oldAvatar = user.profileImage;

    // Set new avatar path (served statically under /uploads)
    const newAvatarPath = `/uploads/avatars/${req.file.filename}`;
    user.profileImage = newAvatarPath;
    await user.save({ validateBeforeSave: false });

    // Clean up old avatar from disk
    if (oldAvatar && oldAvatar.startsWith('/uploads/')) {
      deleteFileFromDisk(oldAvatar);
    }

    res.status(200).json({
      status: 'success',
      message: 'Avatar uploaded successfully!',
      profileImage: newAvatarPath
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Upload user resume.
 */
export const uploadResumeController = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(new AppError('Please upload a PDF resume.', 400));
    }

    const user = await User.findById(req.user.id);
    const oldResume = user.resumeUrl;

    // Set new resume path (served statically under /uploads)
    const newResumePath = `/uploads/resumes/${req.file.filename}`;
    user.resumeUrl = newResumePath;
    await user.save({ validateBeforeSave: false });

    // Clean up old resume from disk
    if (oldResume && oldResume.startsWith('/uploads/')) {
      deleteFileFromDisk(oldResume);
    }

    res.status(200).json({
      status: 'success',
      message: 'Resume uploaded successfully!',
      resumeUrl: newResumePath
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get profile of a specific user.
 */
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user || !user.onboarded) {
      return next(new AppError('User profile not found.', 404));
    }

    res.status(200).json({
      status: 'success',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Query all onboarded users (Search & Pagination).
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const filter = { onboarded: true };

    // Search query: matches name, college or bio substring
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i');
      filter.$or = [
        { name: searchRegex },
        { college: searchRegex },
        { bio: searchRegex },
        { branch: searchRegex }
      ];
    }

    // Skills filter query: matches developers having all the specified skills
    if (req.query.skills) {
      const skillsQuery = req.query.skills.split(',').map(s => s.trim()).filter(Boolean);
      if (skillsQuery.length > 0) {
        filter.skills = { $all: skillsQuery };
      }
    }

    // Pagination setup
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '9', 10);
    const skip = (page - 1) * limit;

    // Run query with pagination
    const totalUsers = await User.countDocuments(filter);
    const users = await User.find(filter)
      .select('-email') // Protect emails from public list queries
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: users.length,
      pagination: {
        totalItems: totalUsers,
        currentPage: page,
        totalPages: Math.ceil(totalUsers / limit),
        limit
      },
      users
    });
  } catch (error) {
    next(error);
  }
};
