# Daily Task Report Web Portal

A full-stack web application for managing daily task reports with secure user authentication.

---

# Features

- User Registration & Login
- JWT Authentication
- Add Daily Tasks
- Update Tasks
- Delete Tasks
- View Task Reports
- Protected Routes
- MongoDB Database Integration

---

# Technologies Used

## Frontend
- React.js
- React Router DOM
- Axios
- CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

# Project Structure

```bash
project-folder/
│
├── task-frontend/
│
└── task-backend/
```

---

# Backend Setup

## 1. Open Backend Folder

```bash
cd task-backend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create `.env` File

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
PORT=4000
```

## 4. Start Backend Server

```bash
node server.js
```

Backend will run on:

```bash
http://localhost:4000
```

---

# Frontend Setup

## 1. Open Frontend Folder

```bash
cd task-frontend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Start Frontend

```bash
npm start
```

Frontend will run on:

```bash
http://localhost:3000
```

---

# API Endpoints

## Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

## Task APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get All Tasks |
| POST | /api/tasks | Create Task |
| PUT | /api/tasks/:id | Update Task |
| DELETE | /api/tasks/:id | Delete Task |

---

# Task Fields

- Date
- Task Description
- Hours Worked
- Status

---

# Authentication

- Passwords are encrypted using bcryptjs
- JWT Token Authentication
- Protected Routes using Middleware

---

# How to Use

1. Register a new account
2. Login with credentials
3. Add daily task reports
4. Update or delete tasks
5. Logout securely

---

# Future Improvements

- Toast Notifications
- Search & Filter Tasks
- Admin Dashboard
- Responsive Design

---

# Author

Keyur Divan