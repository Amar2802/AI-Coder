import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

import AppError from './utils/AppError.js';
import globalErrorHandler from './middleware/errorMiddleware.js';

// Import Route Handlers
// (These will be created in the next steps)
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. SECURE HTTP HEADERS (Helmet)
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" } // allows loading profile images on frontend
}));

// 2. CORS CONFIGURATION
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true, // critical for HttpOnly cookie transport
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// 3. RATE LIMITING (Global protection from brute-force/DDoS)
const limiter = rateLimit({
  max: 100, // Limit each IP to 100 requests per windowMs
  windowMs: 15 * 60 * 1000, // 15 minutes
  message: 'Too many requests from this IP. Please try again in 15 minutes.',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
app.use('/api', limiter);

// 4. BODY PARSERS & PAYLOAD LIMITS (XSS mitigation)
app.use(express.json({ limit: '10kb' })); // Limit body sizes to prevent heap buffer overflows
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 5. DATA SANITIZATION (NoSQL Query Injection Prevention)
app.use(mongoSanitize());

// 6. STATIC FILE SERVING FOR UPLOADS
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 7. ROUTING ENDPOINTS
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

// Catch-all route for undefined paths
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 8. GLOBAL ERROR HANDLING MIDDLEWARE
app.use(globalErrorHandler);

export default app;
