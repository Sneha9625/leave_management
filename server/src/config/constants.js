module.exports = {
  // Server settings
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // JWT settings
  jwtSecret: process.env.JWT_SECRET || 'default_secret_change_me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  
  // MongoDB
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/leave_management',
  
  // CORS
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  
  // Pagination defaults
  pagination: {
    defaultLimit: 20,
    maxLimit: 100
  },
  
  // Test settings
  test: {
    passingScore: 70,
    defaultDuration: 60, // minutes
    mcqCount: 10,
    codingCount: 2
  },
  
  // Leave request reasons
  leaveReasons: ['medical', 'family', 'personal', 'academic', 'emergency', 'other'],
  
  // User roles
  roles: ['student', 'admin', 'faculty'],
  
  // Leave statuses
  leaveStatuses: ['pending', 'test-required', 'approved', 'rejected', 'in-progress']
};
