# AttendWise

A full-stack web application that helps students track attendance, plan safe leaves, and maintain their desired attendance percentage with personalized recovery recommendations.

🔗 **Live Demo:** https://attendance-optimiser.vercel.app/

---

## Overview

AttendWise is designed to simplify attendance management for college students.

Instead of manually calculating attendance after every class or leave, the application automatically predicts attendance, calculates safe leave limits, and suggests recovery plans whenever attendance falls below the target.

---

## Features

### Authentication

- Secure user registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected backend routes
- Individual attendance dashboard for every user

---

### Dashboard

- Overall attendance percentage
- Subject-wise attendance
- Safe classes that can be skipped
- Consecutive classes required to reach target attendance
- Quick attendance updates

---

### Subject Management

Users can:

- Add new subjects
- Edit attendance records
- Delete subjects
- Configure lecture days
- Override attendance manually

Built-in validations:

- Attended classes cannot exceed total classes
- Subject name cannot be empty
- At least one lecture day must be selected

---

### Attendance Tracking

For every subject users can

- Mark a class as attended
- Mark a class as missed

Attendance statistics update instantly across the dashboard.

---

## Leave Planner

The Leave Planner predicts attendance before taking leave.

Supports two planning modes.

### Date Range Mode

Choose

- Start Date
- End Date

The application automatically calculates

- College working days
- Missed lectures
- Attendance impact

---

### Leave Days Mode

Choose

- Start Date
- Number of leave days

The application automatically skips weekends/non-working days while calculating the leave duration.

---

## Leave Analysis

For every leave request the application calculates

- Requested leave duration
- Maximum safe leave
- Overall projected attendance
- Subject-wise projected attendance
- Classes missed in each subject
- Safe / Unsafe leave recommendation

---

## Recovery Planner

If any subject falls below the desired attendance percentage after leave, Attendance Optimizer automatically generates a recovery plan.

For each affected subject it shows:

- Classes missed
- Projected attendance
- Number of consecutive classes required after leave

Example:

```
Engineering Mathematics

Projected Attendance : 41.7%

Recovery Plan

Attend the next 16 consecutive Engineering Mathematics classes after your leave.

```

---

## 🏗 Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- JWT
- bcrypt

### Deployment

- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

---

## 📁 Project Structure

```
attendance-optimizer
│
├── frontend
│   ├── components
│   ├── hooks
│   ├── pages
│   ├── services
│   ├── utils
│   └── App.jsx
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── validators
│   └── server.js
│
└── README.md
```

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/api/auth/login-or-register` |

---

### Subjects

| Method | Endpoint |
|---------|----------|
| GET | `/api/subjects` |
| POST | `/api/subjects` |
| POST | `/api/subjects/initialize` |
| PUT | `/api/subjects/:id/attend` |
| PUT | `/api/subjects/:id/miss` |
| PUT | `/api/subjects/:id/override` |
| DELETE | `/api/subjects/:id` |

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/jainapal/Attendance_Optimiser.git

cd Attendance_Optimiser
```

---

### Backend

```bash
cd backend

npm install

npm run dev
```

Create a `.env`

```
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

PORT=5001
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Create a `.env`

```
VITE_API_URL=http://localhost:5001/api

VITE_BACKEND_URL=http://localhost:5001/api
```

---

## ✅ Current Validations

### Frontend

- Empty login fields
- Empty signup fields
- Subject name validation
- Attendance validation
- Lecture day validation
- Leave date validation

### Backend

- JWT Authentication
- Protected Routes
- Dashboard initialization only once
- Attended ≤ Total validation
- Lecture day validation
- MongoDB schema validation

---

## Future Enhancements

- 📊 Analytics Dashboard
- 📅 Calendar Integration
- 🔔 Attendance Notifications
- 📄 PDF Reports
- 📈 Attendance Trends
- 🏫 Timetable Import
- ☁ Google Calendar Sync
- 📱 Progressive Web App (PWA)
- 🌙 Dark/Light Theme
- 📚 Semester-wise Reports

---
## Motivation

As a college student, calculating attendance after every leave is tedious and error-prone. Attendance Optimizer automates this process by predicting attendance before leave, calculating safe leave limits, and generating recovery plans so students can make informed decisions.
---

## Author

**Jaina Pal**

B.Tech Artificial Intelligence & Machine Learning

Indira Gandhi Delhi Technical University for Women (IGDTUW)

GitHub: https://github.com/jainapal

---

## If you found this project useful, consider giving it a star!
