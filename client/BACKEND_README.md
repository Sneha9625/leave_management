# Backend Development Specification for Leave Management System

This document outlines the backend requirements to support the existing frontend application. The frontend is built with React (Vite) and currently uses mock data.

## 1. System Overview
The system is an Advanced Leave Management System where student leave requests are approved based on their academic performance or specific tests they must pass. There are three user roles:
- **Student**: Can apply for leave, take assigned tests, view status.
- **Admin**: Can view all requests, approve/reject/assign tests.
- **Faculty**: Can manage the question bank (and likely view requests related to their department, similar to Admin).

## 2. Authentication & Authorization

### Roles
- `student`
- `admin`
- `faculty`

### Auth Endpoints
- `POST /api/auth/login`
  - **Request**: `{ email, password }` (or `rollNo` for students)
  - **Response**: `{ token, user: UserObject }`
- `POST /api/auth/register` (Student only)
  - **Request**: `{ name, rollNo, email, password, department, semester }`
  - **Response**: `{ token, user: UserObject }`
- `POST /api/auth/forgot-password`
  - **Request**: `{ email }`
  - **Response**: `{ message: "Reset link sent" }`

## 3. Data Models

### User
```json
{
  "id": "string (UUID)",
  "name": "string",
  "email": "string",
  "role": "student | admin | faculty",
  "studentId": "string (optional, for students)",
  "department": "string (optional)",
  "semester": "number (optional, for students)"
}
```

### LeaveRequest
```json
{
  "id": "string",
  "studentId": "string",
  "studentName": "string",
  "reason": "string (enum/string)",
  "course": "string",
  "description": "string",
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD",
  "duration": "number (days)",
  "status": "pending | test-required | approved | rejected | in-progress",
  "submittedDate": "YYYY-MM-DD",
  "adminNotes": "string (optional)",
  "testProgress": {
    "currentRound": "number",
    "totalRounds": "number",
    "scores": "[number]"
  }
}
```

### MCQQuestion
```json
{
  "id": "string",
  "question": "string",
  "options": ["string", "string", "string", "string"],
  "correctAnswer": "number (index 0-3)",
  "difficulty": "easy | medium | hard",
  "topic": "string",
  "course": "string",
  "createdBy": "string (Faculty Name)",
  "createdDate": "YYYY-MM-DD"
}
```

### CodingQuestion
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "difficulty": "easy | medium | hard",
  "course": "string",
  "starterCode": "string",
  "testCases": [
    { "input": "string", "output": "string" }
  ],
  "createdBy": "string",
  "createdDate": "YYYY-MM-DD"
}
```

## 4. API Endpoints

### Student Module
- `GET /api/student/leave-requests`
  - Returns requests for the authenticated student.
- `POST /api/student/leave-requests`
  - Creates a new leave request.
  - Status defaults to `pending`.
- `GET /api/student/tests/:id`
  - If a request is `test-required`, this fetches the test session.
  - Test session should include a mix of MCQs and Coding questions based on the Course.
- `POST /api/student/tests/submit`
  - Submits test results.
  - Backend should calculate score (or accept frontend score if trusted, but serverside calculation is better).
  - Updates `testProgress` in the LeaveRequest.
  - **Business Logic**: If average score >= 70%, update status to `approved`. Else `rejected` (or keep `test-required` for retry).

### Admin Module
- `GET /api/admin/leave-requests`
  - Returns all leave requests.
  - Support filtering: `?status=pending&search=...`
- `PUT /api/admin/leave-requests/:id/status`
  - Updates status (e.g., `pending` -> `test-required` or `approved` or `rejected`).
  - Updates `adminNotes`.

### Faculty Module (Question Bank)
- `GET /api/questions/mcq`
- `POST /api/questions/mcq`
- `DELETE /api/questions/mcq/:id`
- `GET /api/questions/coding`
- `POST /api/questions/coding`
- `DELETE /api/questions/coding/:id`

## 5. Additional Requirements
- **Notifications**: Frontend expects a notification system (mocked currently). 
  - Backend should store notifications (User, Message, Type, IsRead).
  - Endpoint `GET /api/notifications` and `PUT /api/notifications/:id/read`.
- **Validation**: Ensure strict validation on dates (start date < end date).
- **Security**: Protect Admin/Faculty routes with proper Role-Based Access Control (RBAC).

## 6. Frontend Integration
The frontend currently uses `src/data/mockData.js`. To integrate:
1. Replace `mockData` imports in components with `fetch` or `axios` calls.
2. Update `Login.jsx` to store JWT token.
3. Use a context or state manager (like Redux or React Context) to manage global auth state instead of local state in `App.jsx`.
