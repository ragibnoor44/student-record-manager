# Student Record Manager

## A Full Stack Web Application

### Project Report

---

**Submitted By:** [Your Name]  
**Roll Number:** [Your Roll Number]  
**Branch:** [Your Branch, e.g., Computer Science & Engineering]  
**Semester:** [Your Semester]  

**Under the Guidance of:**  
**[Guide Name]**  
[Designation]

---

**[Your College Name]**  
**[University Name]**  
**[City, State]**  
**[Session: 2024-2025]**

---

## Certificate

This is to certify that the project entitled **"Student Record Manager"** is a bonafide work carried out by **[Your Name]**, Roll No: **[Your Roll Number]**, in partial fulfillment of the requirements for the award of **[Your Degree]** in **[Your Branch]** during the academic session **[Session]**.

**Signature of Guide** &emsp;&emsp;&emsp;&emsp; **Signature of HOD**

---

## Declaration

I hereby declare that the project entitled **"Student Record Manager"** submitted for the degree of **[Your Degree]** is my original work and has not been submitted elsewhere for any other degree or diploma.

**Date:** ___________  
**Place:** ___________  
**Signature:** ___________

---

## Acknowledgement

I would like to express my sincere gratitude to my project guide **[Guide Name]** for their valuable guidance and support throughout this project. I am also thankful to the faculty members of the **[Department Name]** for their encouragement.

I would also like to thank my parents and friends for their constant motivation and support.

---

## Table of Contents

1. Introduction
2. Objectives
3. System Requirements
4. Technology Used
5. System Design
6. Implementation
7. Screenshots
8. Testing
9. Deployment
10. Future Scope
11. Conclusion
12. References

---

## 1. Introduction

The **Student Record Manager** is a full-stack web application designed to manage student records in an educational institution. It provides a user-friendly interface for administrators to perform CRUD (Create, Read, Update, Delete) operations on student data.

The application is built using the **MERN Stack** — MongoDB, Express.js, React.js, and Node.js — which is one of the most popular technology stacks for modern web development. The frontend uses **Bootstrap 5** for responsive design and custom CSS for premium aesthetics.

### Problem Statement

Managing student records manually using paper files or spreadsheets is time-consuming, error-prone, and difficult to maintain. There is a need for a digital system that can:
- Store student information securely
- Allow quick search and retrieval of records
- Provide statistical overview of student data
- Be accessible from any device via the web

### Scope

This project covers:
- Student record CRUD operations
- Search and filter functionality
- Dashboard with statistics
- Responsive web interface
- Cloud deployment

---

## 2. Objectives

1. To develop a web-based application for managing student records.
2. To implement full CRUD (Create, Read, Update, Delete) operations.
3. To provide search and filter functionality for quick data retrieval.
4. To create a dashboard showing student statistics.
5. To use modern web technologies (MERN Stack).
6. To deploy the application on cloud platforms for global access.

---

## 3. System Requirements

### Hardware Requirements
| Component | Minimum Requirement |
|-----------|-------------------|
| Processor | Intel Core i3 or above |
| RAM | 4 GB or above |
| Hard Disk | 20 GB free space |
| Internet | Broadband connection |

### Software Requirements
| Software | Version |
|----------|---------|
| Operating System | Windows 10/11, macOS, Linux |
| Node.js | v18 or above |
| MongoDB | v6 or above (or MongoDB Atlas) |
| Browser | Chrome, Firefox, Edge (latest) |
| Code Editor | VS Code (recommended) |
| npm | v9 or above |

---

## 4. Technology Used

### Frontend
| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and markup of web pages |
| **CSS3** | Styling, animations, responsive design |
| **Bootstrap 5** | UI component library for responsive layout |
| **JavaScript (ES6+)** | Client-side logic and interactivity |
| **React.js** | Single Page Application (SPA) framework |
| **Vite** | Build tool and development server |
| **Axios** | HTTP client for API requests |
| **React Router** | Client-side routing |
| **React Toastify** | Toast notification system |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime for server-side |
| **Express.js** | Web framework for building REST APIs |
| **Mongoose** | MongoDB Object Data Modeling (ODM) |
| **CORS** | Cross-Origin Resource Sharing middleware |
| **dotenv** | Environment variable management |

### Database
| Technology | Purpose |
|------------|---------|
| **MongoDB** | NoSQL document database |
| **MongoDB Atlas** | Cloud-hosted MongoDB service |

### Deployment
| Platform | Purpose |
|----------|---------|
| **Render** | Backend hosting (free tier) |
| **Vercel** | Frontend hosting (free tier) |
| **GitHub** | Version control and code hosting |

---

## 5. System Design

### 5.1 Architecture Diagram

```
┌─────────────────┐     HTTP/REST API     ┌──────────────────┐     Mongoose     ┌────────────┐
│                 │  ───────────────────>  │                  │  ─────────────>  │            │
│  React Frontend │                       │  Express Backend  │                  │  MongoDB   │
│  (Vite + BS5)   │  <───────────────────  │  (Node.js)       │  <─────────────  │  Database  │
│                 │     JSON Response      │                  │     Documents    │            │
└─────────────────┘                       └──────────────────┘                  └────────────┘
     Port 5173                                 Port 5000                         Port 27017
```

### 5.2 Data Flow Diagram (DFD)

**Level 0 (Context Diagram):**
```
                    ┌───────────────────────┐
  Student Data ──>  │  Student Record       │  ──> Student Reports
  Admin Input  ──>  │  Manager System       │  ──> Statistics
  Search Query ──>  │                       │  ──> Search Results
                    └───────────────────────┘
```

**Level 1:**
```
  User ──> [Add Student] ──> MongoDB
  User ──> [View Students] <── MongoDB
  User ──> [Search/Filter] <── MongoDB
  User ──> [Edit Student] ──> MongoDB
  User ──> [Delete Student] ──> MongoDB
  User ──> [Dashboard] <── MongoDB (Aggregation)
```

### 5.3 ER Diagram

```
┌──────────────────────────┐
│        STUDENT           │
├──────────────────────────┤
│ _id        : ObjectId PK │
│ name       : String      │
│ rollNumber : String (UK) │
│ email      : String      │
│ phone      : String      │
│ department : String      │
│ year       : Number      │
│ cgpa       : Number      │
│ address    : String      │
│ createdAt  : Date        │
│ updatedAt  : Date        │
└──────────────────────────┘
```

### 5.4 Use Case Diagram

```
        ┌────────────────────────────────┐
        │       Student Record Manager   │
        │                                │
  Admin │  ○ Add Student                 │
   |    │  ○ View All Students           │
   |────│  ○ Search Student              │
   |    │  ○ Filter by Dept/Year         │
   |    │  ○ Edit Student                │
   |    │  ○ Delete Student              │
        │  ○ View Dashboard Stats        │
        └────────────────────────────────┘
```

---

## 6. Implementation

### 6.1 Backend — Express Server (server.js)

```javascript
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB error:", err));

// Routes
app.use("/api/students", require("./routes/students"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### 6.2 Student Model (models/Student.js)

```javascript
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  phone: { type: String },
  department: { type: String, required: true, enum: ["CSE","ECE","ME","CE","EE","IT"] },
  year: { type: Number, required: true, enum: [1, 2, 3, 4] },
  cgpa: { type: Number, min: 0, max: 10, default: 0 },
  address: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
```

### 6.3 API Routes (routes/students.js)

```javascript
// GET    /api/students       → Get all students (with search & filter)
// GET    /api/students/stats → Dashboard statistics
// GET    /api/students/:id   → Get single student
// POST   /api/students       → Create new student
// PUT    /api/students/:id   → Update student
// DELETE /api/students/:id   → Delete student
```

### 6.4 Frontend — React App (App.jsx)

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/add" element={<StudentForm />} />
        <Route path="/edit/:id" element={<StudentForm />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 6.5 API Service Layer (api/studentApi.js)

```javascript
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getStudents = (params) => API.get("/students", { params });
export const getStats = () => API.get("/students/stats");
export const getStudent = (id) => API.get(`/students/${id}`);
export const createStudent = (data) => API.post("/students", data);
export const updateStudent = (id, data) => API.put(`/students/${id}`, data);
export const deleteStudent = (id) => API.delete(`/students/${id}`);
```

---

## 7. Screenshots

*(Add screenshots of your running application here)*

1. **Dashboard Page** — Shows stats cards, department/year breakdown, recent students
2. **Student List Page** — Table with search, filter, edit and delete buttons
3. **Add Student Form** — Form with all fields and validation
4. **Edit Student Form** — Pre-filled form for updating records

---

## 8. Testing

### 8.1 Test Cases

| S.No | Test Case | Input | Expected Output | Result |
|------|-----------|-------|-----------------|--------|
| 1 | Add Student | Valid student data | Student created, toast success | ✅ Pass |
| 2 | Add Duplicate Roll | Existing roll number | Error: "Roll Number already exists" | ✅ Pass |
| 3 | Edit Student | Updated name | Student updated successfully | ✅ Pass |
| 4 | Delete Student | Click delete + confirm | Student removed from list | ✅ Pass |
| 5 | Search by Name | "Rahul" | Shows matching students | ✅ Pass |
| 6 | Filter by Dept | Select "CSE" | Shows only CSE students | ✅ Pass |
| 7 | Empty Form Submit | No data | Validation error shown | ✅ Pass |
| 8 | Dashboard Stats | — | Correct counts displayed | ✅ Pass |

### 8.2 API Testing

All API endpoints were tested using the browser and the React frontend. The following HTTP methods were verified:
- **GET** — Returns correct data with status 200
- **POST** — Creates record with status 201, validates input
- **PUT** — Updates record with status 200
- **DELETE** — Removes record with status 200

---

## 9. Deployment

The application is deployed using free cloud services:

| Component | Platform | URL |
|-----------|----------|-----|
| Database | MongoDB Atlas | Cloud cluster |
| Backend | Render.com | https://your-app-api.onrender.com |
| Frontend | Vercel | https://your-app.vercel.app |

### Deployment Steps:
1. **MongoDB Atlas** — Create free cluster, get connection string
2. **GitHub** — Push code to repository
3. **Render** — Deploy backend with environment variables
4. **Vercel** — Deploy frontend with API URL

*(Detailed steps available in DEPLOYMENT.md)*

---

## 10. Future Scope

1. **Authentication** — Add admin login with JWT tokens
2. **Student Login** — Allow students to view their own records
3. **File Upload** — Upload student photos and documents
4. **Export** — Export data as PDF/Excel reports
5. **Attendance** — Integrate attendance management
6. **Marks Management** — Add semester-wise marks and results
7. **Email Notifications** — Send notifications for updates
8. **Mobile App** — Build React Native mobile version

---

## 11. Conclusion

The **Student Record Manager** project has been successfully developed using the MERN Stack (MongoDB, Express.js, React.js, Node.js) along with HTML, CSS, Bootstrap 5, and JavaScript.

The application provides a complete solution for managing student records with:
- Full CRUD operations
- Search and filter capabilities
- Statistical dashboard
- Modern responsive UI
- Cloud deployment

This project demonstrates the practical application of full-stack web development concepts and modern web technologies. The modular architecture makes it easy to extend with additional features in the future.

---

## 12. References

1. MongoDB Documentation — [https://docs.mongodb.com](https://docs.mongodb.com)
2. Express.js Documentation — [https://expressjs.com](https://expressjs.com)
3. React.js Documentation — [https://react.dev](https://react.dev)
4. Node.js Documentation — [https://nodejs.org/docs](https://nodejs.org/docs)
5. Bootstrap 5 Documentation — [https://getbootstrap.com](https://getbootstrap.com)
6. Mongoose Documentation — [https://mongoosejs.com](https://mongoosejs.com)
7. Vite Documentation — [https://vitejs.dev](https://vitejs.dev)
8. Render Documentation — [https://render.com/docs](https://render.com/docs)
9. Vercel Documentation — [https://vercel.com/docs](https://vercel.com/docs)
10. MongoDB Atlas — [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

---

> **Note:** To convert this file to PDF, you can use:
> - **VS Code**: Install "Markdown PDF" extension → Right click → "Markdown PDF: Export (pdf)"
> - **Online**: Use [https://md2pdf.netlify.app](https://md2pdf.netlify.app)
> - **Command Line**: `npx md-to-pdf PROJECT_REPORT.md`
