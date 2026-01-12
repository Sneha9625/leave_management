# Leave Management System

A comprehensive leave management system for educational institutions with integrated testing capabilities. Built with React (Vite) frontend and Express.js + MongoDB backend.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Data Models](#data-models)
- [Deployment](#deployment)
- [Usage Guide](#usage-guide)

---

## Overview

The Leave Management System is designed for educational institutions to manage student leave requests efficiently. It includes a unique feature where students may be required to take a test (MCQ and/or Coding) before their leave is approved, ensuring they don't fall behind in their coursework.

### Key Workflows

1. **Student submits leave request** → Admin reviews → Approved/Rejected/Test Required
2. **If test required** → Student takes MCQ/Coding test → Auto-graded → Approved based on score
3. **Faculty/Admin** can manage question banks for courses
4. **Real-time notifications** keep all parties informed

---

## Features

### 👨‍🎓 Student Features
- Register/Login with roll number or email
- Submit leave requests with reason, dates, and course
- View leave request history and status
- Take MCQ and coding tests when required
- View test results and scores
- Receive notifications for status updates

### 👨‍💼 Admin Features
- View all leave requests with filtering and search
- Approve, reject, or assign tests to requests
- Manage student accounts (activate/deactivate)
- View analytics and dashboard statistics
- Review test results before approval

### 👩‍🏫 Faculty Features
- Create and manage MCQ questions
- Create and manage coding questions with test cases
- View question bank statistics
- Filter questions by course, difficulty, topic

### 🔔 Notification System
- Real-time notifications for all users
- Mark as read/unread functionality
- Auto-delete old notifications (30 days)
- Notification types: info, success, warning, error, leave-update, test-assigned, test-result

---

## Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| Radix UI | Accessible Components |
| Lucide React | Icons |
| Recharts | Analytics Charts |
| React Hook Form | Form Management |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| express-validator | Input Validation |

---

## Project Structure

```
Leave_Management_system/
├── api/                          # Vercel Serverless API
│   └── index.js                  # Express app for serverless
├── client/                       # React Frontend
│   ├── src/
│   │   ├── components/           # React Components
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── FacultyDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── LeaveRequestForm.jsx
│   │   │   ├── MCQTest.jsx
│   │   │   ├── CodingTest.jsx
│   │   │   ├── TestSession.jsx
│   │   │   ├── NotificationCenter.jsx
│   │   │   ├── QuestionBankManager.jsx
│   │   │   ├── PerformanceAnalytics.jsx
│   │   │   └── ui/               # Reusable UI Components
│   │   ├── context/              # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js            # API Client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                       # Express Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js       # MongoDB Connection
│   │   │   └── constants.js
│   │   ├── middleware/
│   │   │   ├── auth.js           # JWT Authentication
│   │   │   ├── errorHandler.js   # Error Handling
│   │   │   └── validate.js       # Request Validation
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── LeaveRequest.js
│   │   │   ├── TestSession.js
│   │   │   ├── MCQQuestion.js
│   │   │   ├── CodingQuestion.js
│   │   │   └── Notification.js
│   │   ├── routes/
│   │   │   ├── auth.js           # Authentication Routes
│   │   │   ├── student.js        # Student Routes
│   │   │   ├── admin.js          # Admin Routes
│   │   │   ├── questions.js      # Question Bank Routes
│   │   │   └── notifications.js  # Notification Routes
│   │   ├── seeds/
│   │   │   └── seed.js           # Database Seeding
│   │   └── server.js             # Express Server
│   └── package.json
├── vercel.json                   # Vercel Configuration
├── package.json                  # Root Package
└── README.md
```

---

## Installation

### Prerequisites
- Node.js >= 18.0.0
- MongoDB (local or Atlas)
- npm or yarn

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Leave_Management_system.git
   cd Leave_Management_system
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install client dependencies
   cd client && npm install

   # Install server dependencies
   cd ../server && npm install
   ```

3. **Configure environment variables**
   ```bash
   # Server (.env in /server directory)
   cp server/.env.example server/.env
   
   # Client (.env in /client directory)
   cp client/.env.example client/.env
   ```

4. **Seed the database (optional)**
   ```bash
   cd server
   npm run seed
   ```

5. **Run development servers**
   ```bash
   # Terminal 1: Start backend
   cd server && npm run dev

   # Terminal 2: Start frontend
   cd client && npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - API Docs: http://localhost:5000/api

---

## Environment Variables

### Server Environment Variables (server/.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` or `production` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT | `your-secret-key` |
| `JWT_EXPIRES_IN` | Token expiration | `7d` |
| `CLIENT_URL` | Frontend URL (CORS) | `http://localhost:5173` |

### Client Environment Variables (client/.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

---

## API Documentation

### Base URL
- **Local**: `http://localhost:5000/api`
- **Production**: `https://your-app.vercel.app/api`

### Authentication

All protected routes require the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

### Auth Endpoints

#### Register Student
```http
POST /api/auth/register
```
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "rollNo": "2024CS001",
  "department": "Computer Science",
  "semester": 5
}
```
**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "jwt_token_here",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "rollNo": "2024CS001",
    "department": "Computer Science",
    "semester": 5
  }
}
```

#### Login
```http
POST /api/auth/login
```
**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
*OR*
```json
{
  "rollNo": "2024CS001",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
```
**Headers:** `Authorization: Bearer <token>`

#### Update Profile
```http
PUT /api/auth/profile
```
**Request Body:**
```json
{
  "name": "John Updated",
  "department": "IT",
  "semester": 6
}
```

#### Change Password
```http
PUT /api/auth/change-password
```
**Request Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

---

### Student Endpoints

All student endpoints require authentication with role `student`.

#### Get Leave Requests
```http
GET /api/student/leave-requests
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | Filter by status |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10, max: 50) |

#### Get Single Leave Request
```http
GET /api/student/leave-requests/:id
```

#### Create Leave Request
```http
POST /api/student/leave-requests
```
**Request Body:**
```json
{
  "reason": "medical",
  "course": "Data Structures",
  "description": "I need to visit the doctor for a check-up",
  "startDate": "2026-01-15",
  "endDate": "2026-01-17"
}
```
**Valid Reasons:** `medical`, `family`, `personal`, `academic`, `emergency`, `other`

#### Get Test Session
```http
GET /api/student/tests/:requestId
```

#### Start Test
```http
POST /api/student/tests/:sessionId/start
```

#### Submit Test
```http
POST /api/student/tests/submit
```
**Request Body:**
```json
{
  "sessionId": "test_session_id",
  "mcqAnswers": [
    { "questionId": "q1_id", "answer": 2 },
    { "questionId": "q2_id", "answer": 0 }
  ],
  "codingAnswers": [
    { "questionId": "c1_id", "code": "function solution() { ... }" }
  ]
}
```

#### Get Dashboard Data
```http
GET /api/student/dashboard
```

---

### Admin Endpoints

All admin endpoints require authentication with role `admin`.

#### Get All Leave Requests
```http
GET /api/admin/leave-requests
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | Filter by status |
| `search` | string | Search by student name/ID/course |
| `course` | string | Filter by course |
| `startDate` | date | Filter from date |
| `endDate` | date | Filter to date |
| `page` | number | Page number |
| `limit` | number | Items per page (max: 100) |
| `sortBy` | string | Sort field |
| `sortOrder` | string | `asc` or `desc` |

#### Get Leave Request Details
```http
GET /api/admin/leave-requests/:id
```

#### Update Leave Request Status
```http
PUT /api/admin/leave-requests/:id/status
```
**Request Body:**
```json
{
  "status": "approved",
  "adminNotes": "Approved based on medical certificate"
}
```
**Valid Statuses:** `pending`, `test-required`, `approved`, `rejected`

#### Get Dashboard Statistics
```http
GET /api/admin/dashboard
```
**Response:**
```json
{
  "success": true,
  "data": {
    "totalRequests": 150,
    "pendingRequests": 25,
    "approvedRequests": 100,
    "rejectedRequests": 15,
    "testRequiredRequests": 10,
    "totalStudents": 500,
    "activeStudents": 480,
    "recentRequests": [...]
  }
}
```

#### Get All Students
```http
GET /api/admin/students
```

#### Update Student Status
```http
PUT /api/admin/students/:id/status
```
**Request Body:**
```json
{
  "isActive": false
}
```

#### Get Analytics
```http
GET /api/admin/analytics
```

---

### Question Bank Endpoints

All question endpoints require authentication with role `faculty` or `admin`.

#### MCQ Questions

##### Get MCQ Questions
```http
GET /api/questions/mcq
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `course` | string | Filter by course |
| `difficulty` | string | `easy`, `medium`, `hard` |
| `topic` | string | Filter by topic |
| `search` | string | Search in question text |
| `page` | number | Page number |
| `limit` | number | Items per page |

##### Get MCQ Question by ID
```http
GET /api/questions/mcq/:id
```

##### Create MCQ Question
```http
POST /api/questions/mcq
```
**Request Body:**
```json
{
  "question": "What is the time complexity of binary search?",
  "options": ["O(1)", "O(n)", "O(log n)", "O(n²)"],
  "correctAnswer": 2,
  "difficulty": "easy",
  "topic": "Searching Algorithms",
  "course": "Data Structures"
}
```

##### Update MCQ Question
```http
PUT /api/questions/mcq/:id
```

##### Delete MCQ Question
```http
DELETE /api/questions/mcq/:id
```

#### Coding Questions

##### Get Coding Questions
```http
GET /api/questions/coding
```

##### Get Coding Question by ID
```http
GET /api/questions/coding/:id
```

##### Create Coding Question
```http
POST /api/questions/coding
```
**Request Body:**
```json
{
  "title": "Two Sum",
  "description": "Given an array of integers, return indices of two numbers that add up to target.",
  "difficulty": "easy",
  "course": "Data Structures",
  "starterCode": "function twoSum(nums, target) {\n  // Your code here\n}",
  "testCases": [
    { "input": "[2,7,11,15], 9", "output": "[0,1]", "isHidden": false },
    { "input": "[3,2,4], 6", "output": "[1,2]", "isHidden": true }
  ],
  "constraints": "2 <= nums.length <= 10^4",
  "hints": ["Try using a hash map"],
  "language": "javascript"
}
```

##### Update Coding Question
```http
PUT /api/questions/coding/:id
```

##### Delete Coding Question
```http
DELETE /api/questions/coding/:id
```

##### Get Question Statistics
```http
GET /api/questions/stats
```

---

### Notification Endpoints

All notification endpoints require authentication.

#### Get Notifications
```http
GET /api/notifications
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `unreadOnly` | boolean | Show only unread |
| `page` | number | Page number |
| `limit` | number | Items per page |

#### Get Unread Count
```http
GET /api/notifications/unread-count
```

#### Mark as Read
```http
PUT /api/notifications/:id/read
```

#### Mark All as Read
```http
PUT /api/notifications/read-all
```

#### Delete Notification
```http
DELETE /api/notifications/:id
```

#### Delete All Read Notifications
```http
DELETE /api/notifications
```

---

## Data Models

### User Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | String | Yes | Full name (max 100 chars) |
| `email` | String | Yes | Unique email address |
| `password` | String | Yes | Hashed password (min 6 chars) |
| `role` | String | No | `student`, `admin`, `faculty` (default: student) |
| `studentId` | String | No | Auto-generated student ID |
| `rollNo` | String | No | Unique roll number |
| `department` | String | No | Department name |
| `semester` | Number | No | Current semester (1-8) |
| `profileImage` | String | No | Profile image URL |
| `isActive` | Boolean | No | Account status (default: true) |

### LeaveRequest Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `student` | ObjectId | Yes | Reference to User |
| `studentId` | String | Yes | Student ID |
| `studentName` | String | Yes | Student name |
| `reason` | String | Yes | Leave reason type |
| `course` | String | Yes | Course name |
| `description` | String | Yes | Detailed description |
| `startDate` | Date | Yes | Leave start date |
| `endDate` | Date | Yes | Leave end date |
| `duration` | Number | Yes | Duration in days |
| `status` | String | No | Request status |
| `adminNotes` | String | No | Notes from admin |
| `reviewedBy` | ObjectId | No | Admin who reviewed |
| `testProgress` | Object | No | Test progress tracking |

**Status Values:** `pending`, `test-required`, `approved`, `rejected`, `in-progress`

**Reason Values:** `medical`, `family`, `personal`, `academic`, `emergency`, `other`

### TestSession Schema

| Field | Type | Description |
|-------|------|-------------|
| `leaveRequest` | ObjectId | Reference to LeaveRequest |
| `student` | ObjectId | Reference to User |
| `course` | String | Course name |
| `mcqQuestions` | Array | MCQ questions with answers |
| `codingQuestions` | Array | Coding questions with submissions |
| `status` | String | `not-started`, `in-progress`, `completed`, `expired` |
| `startTime` | Date | When test started |
| `endTime` | Date | When test ended |
| `duration` | Number | Test duration in minutes (default: 60) |
| `mcqScore` | Number | MCQ score percentage |
| `codingScore` | Number | Coding score percentage |
| `totalScore` | Number | Combined score |
| `passed` | Boolean | Whether student passed |
| `passingScore` | Number | Required score to pass (default: 70) |

### MCQQuestion Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `question` | String | Yes | Question text |
| `options` | Array[4] | Yes | Four options |
| `correctAnswer` | Number | Yes | Index of correct answer (0-3) |
| `difficulty` | String | No | `easy`, `medium`, `hard` |
| `topic` | String | Yes | Question topic |
| `course` | String | Yes | Course name |
| `createdBy` | ObjectId | Yes | Creator reference |
| `isActive` | Boolean | No | Active status |

### CodingQuestion Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | String | Yes | Question title |
| `description` | String | Yes | Problem description |
| `difficulty` | String | No | Difficulty level |
| `course` | String | Yes | Course name |
| `starterCode` | String | No | Initial code template |
| `solutionCode` | String | No | Reference solution |
| `testCases` | Array | Yes | At least one test case |
| `constraints` | String | No | Problem constraints |
| `hints` | Array | No | Hints array |
| `language` | String | No | `javascript`, `python`, `java`, `cpp` |
| `timeLimit` | Number | No | Time limit in ms |
| `memoryLimit` | Number | No | Memory limit in MB |

### Notification Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `user` | ObjectId | Yes | User reference |
| `title` | String | Yes | Notification title |
| `message` | String | Yes | Notification message |
| `type` | String | No | Notification type |
| `isRead` | Boolean | No | Read status |
| `link` | String | No | Related link |
| `relatedEntity` | Object | No | Related entity reference |

**Type Values:** `info`, `success`, `warning`, `error`, `leave-update`, `test-assigned`, `test-result`

---

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect the configuration

3. **Configure Environment Variables**
   
   In Vercel Dashboard → Project Settings → Environment Variables:

   | Variable | Value |
   |----------|-------|
   | `MONGODB_URI` | Your MongoDB Atlas connection string |
   | `JWT_SECRET` | A secure random string |
   | `JWT_EXPIRES_IN` | `7d` |
   | `FRONTEND_URL` | Your Vercel app URL |
   | `VITE_API_URL` | Your Vercel app URL + `/api` |
   | `NODE_ENV` | `production` |

4. **MongoDB Atlas Setup**
   - Create free cluster at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
   - Create database user
   - **Important:** Whitelist IP `0.0.0.0/0` for serverless access
   - Get connection string

5. **Deploy**
   - Click "Deploy" in Vercel
   - Wait for build to complete
   - Your app is live!

### Deployment Configuration

The project includes `vercel.json` for proper configuration:
```json
{
  "version": 2,
  "buildCommand": "cd client && npm install && npm run build",
  "outputDirectory": "client/dist",
  "rewrites": [
    { "source": "/api/:path*", "destination": "/api" }
  ],
  "functions": {
    "api/index.js": { "maxDuration": 30 }
  }
}
```

---

## Usage Guide

### Default Test Accounts

After running the seed script, you can use these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| Faculty | faculty@example.com | faculty123 |
| Student | student@example.com | student123 |

### Student Workflow

1. **Register/Login** with your credentials
2. **Submit Leave Request** with reason, course, dates, and description
3. **Wait for Admin Review**
   - If approved → Leave granted
   - If test required → Take the test
4. **Take Test** (if required)
   - MCQ questions with 4 options
   - Coding questions with test cases
   - Score must meet passing threshold (70%)
5. **View Results** and notification updates

### Admin Workflow

1. **Login** as admin
2. **View Dashboard** for statistics overview
3. **Review Leave Requests** in the list view
4. **Take Action** on each request:
   - Approve directly
   - Reject with notes
   - Require test completion
5. **Manage Students** - activate/deactivate accounts
6. **View Analytics** for trends and insights

### Faculty Workflow

1. **Login** as faculty
2. **Manage Question Bank**
   - Create MCQ questions
   - Create coding questions with test cases
3. **Filter and Search** questions
4. **Edit or Delete** questions as needed

---

## Error Handling

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    { "field": "email", "msg": "Please provide a valid email" }
  ]
}
```

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the ISC License.

---

## Support

For support, email support@example.com or create an issue in the repository.
