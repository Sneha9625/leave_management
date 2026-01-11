# Leave Management System - Backend API

A Node.js/Express backend for the Leave Management System with MongoDB database.

## Features

- **Authentication**: JWT-based authentication with role-based access control
- **User Management**: Student, Admin, and Faculty roles
- **Leave Requests**: Complete CRUD operations with status workflow
- **Test System**: MCQ and Coding question support for leave approval
- **Notifications**: Real-time notification system
- **Analytics**: Dashboard statistics and analytics

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator
- **Password Hashing**: bcryptjs

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── database.js      # MongoDB connection
│   │   ├── constants.js     # App constants
│   │   └── index.js
│   ├── middleware/
│   │   ├── auth.js          # Authentication & authorization
│   │   ├── errorHandler.js  # Global error handling
│   │   ├── validate.js      # Request validation
│   │   └── index.js
│   ├── models/
│   │   ├── User.js          # User model
│   │   ├── LeaveRequest.js  # Leave request model
│   │   ├── MCQQuestion.js   # MCQ question model
│   │   ├── CodingQuestion.js # Coding question model
│   │   ├── TestSession.js   # Test session model
│   │   ├── Notification.js  # Notification model
│   │   └── index.js
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── student.js       # Student routes
│   │   ├── admin.js         # Admin routes
│   │   ├── questions.js     # Question bank routes
│   │   ├── notifications.js # Notification routes
│   │   └── index.js
│   ├── seeds/
│   │   └── seed.js          # Database seeder
│   ├── utils/
│   │   ├── notifications.js # Notification helpers
│   │   ├── dateHelpers.js   # Date utilities
│   │   └── index.js
│   └── server.js            # Main entry point
├── .env                     # Environment variables
├── .env.example             # Example environment file
├── .gitignore
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your settings:
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/leave_management
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRES_IN=7d
   CLIENT_URL=http://localhost:5173
   ```

4. Seed the database (optional):
   ```bash
   npm run seed
   ```

5. Start the server:
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will be running at `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new student | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| PUT | `/api/auth/profile` | Update profile | Private |
| PUT | `/api/auth/change-password` | Change password | Private |
| POST | `/api/auth/forgot-password` | Request password reset | Public |
| POST | `/api/auth/reset-password` | Reset password | Public |

### Student Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/student/leave-requests` | Get student's leave requests | Student |
| POST | `/api/student/leave-requests` | Create new leave request | Student |
| GET | `/api/student/leave-requests/:id` | Get specific request | Student |
| GET | `/api/student/tests/:requestId` | Get test session | Student |
| POST | `/api/student/tests/:sessionId/start` | Start test | Student |
| POST | `/api/student/tests/submit` | Submit test answers | Student |
| GET | `/api/student/dashboard` | Get dashboard data | Student |

### Admin Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/admin/leave-requests` | Get all leave requests | Admin |
| GET | `/api/admin/leave-requests/:id` | Get specific request | Admin |
| PUT | `/api/admin/leave-requests/:id/status` | Update request status | Admin |
| GET | `/api/admin/dashboard` | Get dashboard statistics | Admin |
| GET | `/api/admin/students` | Get all students | Admin |
| PUT | `/api/admin/students/:id/status` | Toggle student status | Admin |
| GET | `/api/admin/analytics` | Get analytics data | Admin |

### Question Bank Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/questions/mcq` | Get MCQ questions | Faculty/Admin |
| POST | `/api/questions/mcq` | Create MCQ question | Faculty/Admin |
| GET | `/api/questions/mcq/:id` | Get specific MCQ | Faculty/Admin |
| PUT | `/api/questions/mcq/:id` | Update MCQ | Faculty/Admin |
| DELETE | `/api/questions/mcq/:id` | Delete MCQ | Faculty/Admin |
| GET | `/api/questions/coding` | Get coding questions | Faculty/Admin |
| POST | `/api/questions/coding` | Create coding question | Faculty/Admin |
| GET | `/api/questions/coding/:id` | Get specific coding question | Faculty/Admin |
| PUT | `/api/questions/coding/:id` | Update coding question | Faculty/Admin |
| DELETE | `/api/questions/coding/:id` | Delete coding question | Faculty/Admin |
| GET | `/api/questions/stats` | Get question statistics | Faculty/Admin |

### Notification Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/notifications` | Get user notifications | Private |
| GET | `/api/notifications/unread-count` | Get unread count | Private |
| PUT | `/api/notifications/:id/read` | Mark as read | Private |
| PUT | `/api/notifications/read-all` | Mark all as read | Private |
| DELETE | `/api/notifications/:id` | Delete notification | Private |
| DELETE | `/api/notifications` | Delete all read | Private |

## Test Accounts

After running the seed command, these accounts are available:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| Faculty | faculty@example.com | faculty123 |
| Student | john@example.com | student123 |
| Student | jane@example.com | student123 |
| Student | bob@example.com | student123 |

## Leave Request Workflow

1. **Student** creates a leave request → Status: `pending`
2. **Admin** reviews and can:
   - Approve directly → Status: `approved`
   - Reject → Status: `rejected`
   - Require test → Status: `test-required`
3. If test required:
   - Student starts test → Status: `in-progress`
   - Student submits test
   - Score >= 70% → Status: `approved`
   - Score < 70% → Status: `rejected`

## Error Handling

All errors follow this format:
```json
{
  "success": false,
  "message": "Error message here",
  "errors": [] // Optional: validation errors
}
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC
