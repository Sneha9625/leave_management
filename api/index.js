require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// MongoDB connection with caching for serverless
let cachedDb = null;

const connectDB = async () => {
  // If already connected, return cached connection
  if (cachedDb && mongoose.connection.readyState === 1) {
    return cachedDb;
  }

  // Debug: Check if MONGODB_URI exists
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not set');
  }

  try {
    // Set mongoose to use strictQuery
    mongoose.set('strictQuery', true);
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 1,
      bufferCommands: true,
    });
    
    cachedDb = conn;
    console.log('MongoDB Connected to:', conn.connection.host);
    return conn;
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    cachedDb = null; // Reset cache on error
    throw error;
  }
};

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Connect to DB before handling requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database connection failed' });
  }
});

// Import routes
const {
  authRoutes,
  studentRoutes,
  adminRoutes,
  questionRoutes,
  notificationRoutes
} = require('../server/src/routes');

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    mongodbConfigured: !!process.env.MONGODB_URI,
    dbState: mongoose.connection.readyState
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/notifications', notificationRoutes);

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Leave Management System API',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register a new student',
        'POST /api/auth/login': 'Login user',
        'GET /api/auth/me': 'Get current user (requires auth)',
        'PUT /api/auth/profile': 'Update profile (requires auth)',
        'PUT /api/auth/change-password': 'Change password (requires auth)'
      },
      student: {
        'GET /api/student/leave-requests': 'Get student leave requests',
        'POST /api/student/leave-requests': 'Create new leave request',
        'GET /api/student/tests/:requestId': 'Get test session for leave request',
        'POST /api/student/tests/:sessionId/start': 'Start test session',
        'POST /api/student/tests/submit': 'Submit test answers'
      },
      admin: {
        'GET /api/admin/leave-requests': 'Get all leave requests',
        'PUT /api/admin/leave-requests/:id/status': 'Update leave request status',
        'GET /api/admin/dashboard': 'Get admin dashboard statistics',
        'GET /api/admin/students': 'Get all students'
      },
      questions: {
        'GET /api/questions/mcq': 'Get MCQ questions',
        'POST /api/questions/mcq': 'Create MCQ question',
        'GET /api/questions/coding': 'Get coding questions',
        'POST /api/questions/coding': 'Create coding question'
      },
      notifications: {
        'GET /api/notifications': 'Get user notifications',
        'GET /api/notifications/unread-count': 'Get unread count',
        'PUT /api/notifications/:id/read': 'Mark notification as read'
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Export for Vercel serverless
module.exports = app;
