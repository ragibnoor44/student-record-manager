# Student Record Manager 🎓

## 🔗 Live Demo
- **Frontend:** https://student-record-manager-seven.vercel.app
- **Backend API:** https://student-record-manager-production-502d.up.railway.app/api/students

A full-stack MERN (MongoDB, Express, React, Node.js) web application for managing student records.

## Features
- ✅ Add, Edit, Delete, View student records
- ✅ Search by name, roll number, email
- ✅ Filter by department and year
- ✅ Dashboard with statistics
- ✅ Responsive dark theme UI with Bootstrap 5
- ✅ Toast notifications
- ✅ Form validation (client + server)

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), Bootstrap 5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |

## Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

## Setup & Run

### 1. Clone the project
```bash
git clone https://github.com/ragibnoor44/student-record-manager.git
cd student-record-manager
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
```
Start backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
Create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```
Start frontend:
```bash
npm run dev
```

### 4. Open in browser
Frontend: `http://localhost:5173`
Backend API: `http://localhost:5000/api/students`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students (search, filter) |
| GET | /api/students/stats | Dashboard statistics |
| GET | /api/students/:id | Get single student |
| POST | /api/students | Create new student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Project Structure
```
student-record-manager/
├── backend/
│   ├── models/Student.js
│   ├── routes/students.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── api/studentApi.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StudentList.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── .env
├── DEPLOYMENT.md
└── README.md
```

## License
MIT
