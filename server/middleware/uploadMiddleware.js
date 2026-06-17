import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create upload paths programmatically to avoid startup errors
const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');
const AVATARS_DIR = path.join(UPLOADS_DIR, 'avatars');
const RESUMES_DIR = path.join(UPLOADS_DIR, 'resumes');

if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(AVATARS_DIR)) fs.mkdirSync(AVATARS_DIR, { recursive: true });
if (!fs.existsSync(RESUMES_DIR)) fs.mkdirSync(RESUMES_DIR, { recursive: true });

// Disk Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'avatar') {
      cb(null, AVATARS_DIR);
    } else if (file.fieldname === 'resume') {
      cb(null, RESUMES_DIR);
    } else {
      cb(new Error('Invalid field name for upload'), null);
    }
  },
  filename: (req, file, cb) => {
    // Generate unique name: fieldname-userid-timestamp.ext
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = `${req.user._id}-${Date.now()}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

// Avatar File filter (Images only)
const avatarFileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const mimeType = allowedTypes.test(file.mimetype);
  const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (mimeType && extName) {
    return cb(null, true);
  }
  cb(new Error('Only JPEG, JPG, and PNG images are allowed!'), false);
};

// Resume File filter (PDF only)
const resumeFileFilter = (req, file, cb) => {
  const allowedTypes = /pdf/;
  const mimeType = file.mimetype === 'application/pdf';
  const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (mimeType && extName) {
    return cb(null, true);
  }
  cb(new Error('Only PDF resumes are allowed!'), false);
};

// Multer Upload Instances
export const uploadAvatar = multer({
  storage: storage,
  fileFilter: avatarFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2MB Max
}).single('avatar');

export const uploadResume = multer({
  storage: storage,
  fileFilter: resumeFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB Max
}).single('resume');
