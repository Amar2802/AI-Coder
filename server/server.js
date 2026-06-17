import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// 1. HANDLE UNCAUGHT EXCEPTIONS (Synchronous programming errors)
process.on('uncaughtException', err => {
  console.error('UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

// Configure dotenv
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

// Import express app (must be after dotenv is loaded)
import app from './app.js';
import logger from './utils/logger.js';

// 2. CONNECT TO DATABASE
const dbUri = process.env.MONGODB_URI;

logger.info('Connecting to MongoDB...');
mongoose.connect(dbUri)
  .then(() => {
    logger.info('Database connection established successfully!');
  })
  .catch(err => {
    logger.error('Database connection failed!:', err);
    process.exit(1);
  });

// 3. START EXPRESS SERVER
const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
  logger.info(`Server is running in ${process.env.NODE_ENV} mode on port ${port}`);
});

// 4. HANDLE UNHANDLED REJECTIONS (Asynchronous promise rejections)
process.on('unhandledRejection', err => {
  logger.error('UNHANDLED REJECTION! Shutting down gracefully...');
  logger.error(err.name, err.message, err.stack);
  
  // Close the server first, then exit process
  server.close(() => {
    process.exit(1);
  });
});
