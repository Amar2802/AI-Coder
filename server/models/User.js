import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const socialLinksSchema = new mongoose.Schema({
  github: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/(www\.)?github\.com\/[a-zA-Z0-9_-]+\/?$/.test(v);
      },
      message: 'Please enter a valid GitHub profile URL'
    }
  },
  linkedin: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/.test(v);
      },
      message: 'Please enter a valid LinkedIn profile URL'
    }
  },
  twitter: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/(www\.)?(twitter|x)\.com\/[a-zA-Z0-9_]+\/?$/.test(v);
      },
      message: 'Please enter a valid Twitter/X profile URL'
    }
  },
  portfolio: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\/?.*$/.test(v);
      },
      message: 'Please enter a valid Portfolio website URL'
    }
  }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please provide a valid email address']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [8, 'Password must be at least 8 characters long'],
    select: false // hides password from queries by default
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  verificationExpires: Date,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  passwordChangedAt: Date,

  // Profile Details (Completed after signup)
  profileImage: {
    type: String,
    default: ''
  },
  college: {
    type: String,
    trim: true,
    maxlength: [100, 'College name cannot exceed 100 characters'],
    default: ''
  },
  degree: {
    type: String,
    trim: true,
    maxlength: [50, 'Degree name cannot exceed 50 characters'],
    default: ''
  },
  branch: {
    type: String,
    trim: true,
    maxlength: [50, 'Branch name cannot exceed 50 characters'],
    default: ''
  },
  skills: {
    type: [String],
    default: []
  },
  interests: {
    type: [String],
    default: []
  },
  bio: {
    type: String,
    trim: true,
    maxlength: [500, 'Bio cannot exceed 500 characters'],
    default: ''
  },
  socialLinks: {
    type: socialLinksSchema,
    default: () => ({})
  },
  resumeUrl: {
    type: String,
    default: ''
  },
  onboarded: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// INDEXES for performance (email index is created automatically by unique: true)
userSchema.index({ skills: 1 });
userSchema.index({ name: 'text', college: 'text', bio: 'text' });

// PRE-SAVE MIDDLEWARE: Hash password before saving
userSchema.pre('save', async function(next) {
  // Only run this function if password was actually modified
  if (!this.isModified('password')) return next();

  // Hash the password with cost of 12
  this.password = await bcrypt.hash(this.password, 12);
  
  // Set passwordChangedAt if password was modified (exclude new document creations)
  if (!this.isNew) {
    this.passwordChangedAt = Date.now() - 1000; // Subtract 1s to prevent JWT generation timing delay
  }
  next();
});

// INSTANCE METHOD: Compare candidate password with database password
userSchema.methods.comparePassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

// INSTANCE METHOD: Check if password changed after token was issued
userSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  // False means NOT changed
  return false;
};

// INSTANCE METHOD: Generate secure token for email verification
userSchema.methods.createEmailVerificationToken = function() {
  const rawToken = crypto.randomBytes(32).toString('hex');

  // Hash and save verification token to database
  this.verificationToken = crypto
    .createHash('sha256')
    .update(rawToken)
    .digest('hex');

  // Token expires in 24 hours
  this.verificationExpires = Date.now() + 24 * 60 * 60 * 1000;

  return rawToken;
};

// INSTANCE METHOD: Generate secure token for password reset
userSchema.methods.createPasswordResetToken = function() {
  const rawToken = crypto.randomBytes(32).toString('hex');

  // Hash and save reset token to database
  this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(rawToken)
    .digest('hex');

  // Token expires in 10 minutes
  this.resetPasswordExpires = Date.now() + 10 * 60 * 1000;

  return rawToken;
};

const User = mongoose.model('User', userSchema);
export default User;
