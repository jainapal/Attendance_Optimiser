# Attendance Matrix

A smart attendance tracking and leave planning web application that helps students monitor their attendance, predict future attendance, and plan leaves without falling below their target percentage.

Built with the MERN Stack and designed with a mobile-first responsive UI.

---

## Features

### Attendance Dashboard
- View attendance percentage for each subject
- Overall attendance summary
- Smart attendance status (Safe / Warning / Critical)
- Today's lecture schedule
- One-click Mark Present / Mark Absent

### Subject Management
- Add new subjects anytime during the semester
- Edit:
  - Subject Name
  - Classes Attended
  - Total Classes
  - Lecture Days
- Delete subjects
- Mid-semester onboarding support

### Safe Leave Planner
Plan leaves intelligently without risking attendance shortage.

Supports:

- Date Range Mode
- Number of Leave Days Mode

Automatically calculates:

- Classes that will be missed
- Projected attendance
- Subjects at risk
- Maximum safe leave days

### Authentication
- JWT Authentication
- Email & Password Login
- Secure password hashing with bcrypt

### Mobile First UI
- Optimized for mobile devices
- Modern dark theme
- Responsive dashboard
- Side navigation drawer

---

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios
- Lucide React Icons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Express Validator

---

## Project Structure

```
Attendance_Optimiser/

├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── utils/
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── validators/
│   └── ...
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/jainapal/Attendance_Optimiser.git

cd Attendance_Optimiser
```

---

### Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file

```env
PORT=5001

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key

GOOGLE_CLIENT_ID=your_google_client_id
```

Start backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5001/api
```

Run frontend

```bash
npm run dev
```

---

## Screenshots

> Screenshots will be added after deployment.

---

## Upcoming Features

- Attendance Analytics Dashboard
- Charts & Visual Reports
- Weekly Attendance Trends
- Smart Leave Recommendations
- Google Sign In
- Calendar Integration
- Export Attendance Report

---

## Future Scope

- Multi-device synchronization
- Notifications & reminders
- Faculty timetable import
- AI-powered attendance insights
- Semester performance prediction

---

## Contributing

Contributions are welcome.

Feel free to fork this repository and submit a pull request.

---

## License

This project is licensed under the MIT License.

---

## Author

**Jaina Pal**

B.Tech AI & ML | IGDTUW

GitHub:
https://github.com/jainapal
