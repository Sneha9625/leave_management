require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./config');
const { errorHandler, notFound } = require('./middleware');
const {
  authRoutes,
  studentRoutes,
  adminRoutes,
  questionRoutes,
  notificationRoutes
} = require('./routes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware - Allow CORS from all origins
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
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
        'PUT /api/auth/change-password': 'Change password (requires auth)',
        'POST /api/auth/forgot-password': 'Request password reset',
        'POST /api/auth/reset-password': 'Reset password with token'
      },
      student: {
        'GET /api/student/leave-requests': 'Get student leave requests',
        'POST /api/student/leave-requests': 'Create new leave request',
        'GET /api/student/leave-requests/:id': 'Get specific leave request',
        'GET /api/student/tests/:requestId': 'Get test session for leave request',
        'POST /api/student/tests/:sessionId/start': 'Start test session',
        'POST /api/student/tests/submit': 'Submit test answers',
        'GET /api/student/dashboard': 'Get student dashboard data'
      },
      admin: {
        'GET /api/admin/leave-requests': 'Get all leave requests',
        'GET /api/admin/leave-requests/:id': 'Get specific leave request',
        'PUT /api/admin/leave-requests/:id/status': 'Update leave request status',
        'GET /api/admin/dashboard': 'Get admin dashboard statistics',
        'GET /api/admin/students': 'Get all students',
        'PUT /api/admin/students/:id/status': 'Activate/Deactivate student',
        'GET /api/admin/analytics': 'Get analytics data'
      },
      questions: {
        'GET /api/questions/mcq': 'Get MCQ questions',
        'POST /api/questions/mcq': 'Create MCQ question',
        'GET /api/questions/mcq/:id': 'Get specific MCQ question',
        'PUT /api/questions/mcq/:id': 'Update MCQ question',
        'DELETE /api/questions/mcq/:id': 'Delete MCQ question',
        'GET /api/questions/coding': 'Get coding questions',
        'POST /api/questions/coding': 'Create coding question',
        'GET /api/questions/coding/:id': 'Get specific coding question',
        'PUT /api/questions/coding/:id': 'Update coding question',
        'DELETE /api/questions/coding/:id': 'Delete coding question',
        'GET /api/questions/stats': 'Get question bank statistics'
      },
      notifications: {
        'GET /api/notifications': 'Get user notifications',
        'GET /api/notifications/unread-count': 'Get unread count',
        'PUT /api/notifications/:id/read': 'Mark notification as read',
        'PUT /api/notifications/read-all': 'Mark all as read',
        'DELETE /api/notifications/:id': 'Delete notification',
        'DELETE /api/notifications': 'Delete all read notifications'
      }
    }
  });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   Leave Management System Backend                          ║
║   Server running on port ${PORT}                              ║
║   Environment: ${process.env.NODE_ENV || 'development'}                            ║
║                                                            ║
║   API Documentation: http://localhost:${PORT}/api             ║
║   Health Check: http://localhost:${PORT}/health               ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
