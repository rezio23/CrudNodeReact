# 🎓 CrudNodeReact — Student Management System

A full-stack **CRUD** web application for managing student records, built with **Node.js + Express** on the backend and **React (Vite)** on the frontend, connected to a **MySQL** database.

---

## ✨ Features

| Feature | Description |
|---|---|
| **View Students** | Browse all student records in a styled, responsive table |
| **Add Student** | Create a new record via a modal form with client-side & server-side validation |
| **Edit Student** | Update an existing student's details through the same modal (pre-filled) |
| **Delete Student** | Remove a record with a confirmation dialog to prevent accidental deletion |
| **Live Search** | Filter students instantly by name, email, age, or address |
| **Statistics Bar** | Displays total students count and currently-showing count |
| **Toast Notifications** | Auto-dismissing success/error feedback messages (3-second timeout) |
| **Duplicate Email Guard** | Backend returns `409 Conflict` if an email already exists |
| **Input Validation** | Both frontend (React) and backend (`express-validator`) validate all fields |
| **Avatar Initials** | Each row shows an avatar with the student's first initial |
| **Clickable Email** | Email column renders as a `mailto:` link |

---

## 🏗️ Project Structure

```
crud_nodejs/
├── backend/
│   ├── index.js          # Express server — REST API routes & validation
│   ├── db.js             # MySQL connection setup
│   └── package.json      # Backend dependencies
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Students.jsx      # Main page — CRUD logic & table UI
│   │   │   └── Students.css
│   │   ├── components/
│   │   │   ├── StudentModal.jsx  # Add / Edit modal form
│   │   │   ├── StudentModal.css
│   │   │   ├── ConfirmDialog.jsx # Delete confirmation dialog
│   │   │   └── ConfirmDialog.css
│   │   ├── services/
│   │   │   └── studentService.js # Fetch wrapper for all API calls
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js    # Vite config with /api proxy
│   └── package.json      # Frontend dependencies
│
└── package.json          # Root package.json
```

---

## 🛠️ Tech Stack

### Backend
| Package | Version | Purpose |
|---|---|---|
| `express` | ^5.2.1 | HTTP server & routing |
| `mysql2` | ^3.20.0 | MySQL database driver |
| `cors` | ^2.8.6 | Cross-origin request handling |
| `express-validator` | — | Request body & param validation |

### Frontend
| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.4 | UI library |
| `react-dom` | ^19.2.4 | DOM rendering |
| `vite` | ^8.0.0 | Dev server & bundler |
| `@vitejs/plugin-react` | ^6.0.0 | React Fast Refresh support |

---

## 🗄️ Database

- **Database name:** `NodeReact_student`
- **Host:** `localhost` — **Port:** `3308`
- **Table:** `student`

### Table Schema

```sql
CREATE TABLE student (
  ID      INT AUTO_INCREMENT PRIMARY KEY,
  Name    VARCHAR(100)  NOT NULL,
  Age     INT           NOT NULL,
  Email   VARCHAR(255)  NOT NULL UNIQUE,
  Address VARCHAR(255)  NOT NULL
);
```

---

## 🔌 REST API Reference

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `GET` | `/api/students` | Fetch all students | — |
| `POST` | `/api/students` | Create a new student | `{ name, age, email, address }` |
| `PUT` | `/api/students/:id` | Update a student by ID | `{ name, age, email, address }` |
| `DELETE` | `/api/students/:id` | Delete a student by ID | — |

### Validation Rules (enforced on both ends)

| Field | Rules |
|---|---|
| `name` | Required, 2–100 characters |
| `age` | Required, integer between 1 and 120 |
| `email` | Required, valid email format, **unique** |
| `address` | Required, 3–255 characters |

### Response Codes

| Code | Meaning |
|---|---|
| `200 OK` | Successful GET, PUT, DELETE |
| `201 Created` | Student successfully created |
| `400 Bad Request` | Validation failed |
| `404 Not Found` | Student with given ID not found |
| `409 Conflict` | Email already exists |
| `500 Internal Server Error` | Unexpected server error |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MySQL](https://www.mysql.com/) running on port `3308`

### 1. Clone the repository

```bash
git clone https://github.com/rezio23/CrudNodeReact.git
cd CrudNodeReact
```

### 2. Set up the database

Open your MySQL client and run:

```sql
CREATE DATABASE NodeReact_student;
USE NodeReact_student;

CREATE TABLE student (
  ID      INT AUTO_INCREMENT PRIMARY KEY,
  Name    VARCHAR(100)  NOT NULL,
  Age     INT           NOT NULL,
  Email   VARCHAR(255)  NOT NULL UNIQUE,
  Address VARCHAR(255)  NOT NULL
);
```

### 3. Configure the database connection

Edit `backend/db.js` and update the credentials if needed:

```js
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",          // ← your MySQL password
  database: "NodeReact_student",
  port: 3308,            // ← your MySQL port
});
```

### 4. Start the backend

```bash
cd backend
npm install
npm start
# → Server running on http://localhost:5000
```

### 5. Start the frontend

```bash
cd frontend
npm install
npm run dev
# → App available at http://localhost:5173
```

> **Note:** The Vite dev server proxies all `/api` requests to `http://localhost:5000`, so no CORS issues during development.

---

## 📡 How the Frontend Communicates with the Backend

The `studentService.js` service layer wraps all `fetch()` calls:

```
getAllStudents()   →  GET  /api/students
createStudent()   →  POST /api/students
updateStudent()   →  PUT  /api/students/:id
deleteStudent()   →  DELETE /api/students/:id
```

The `Students.jsx` page calls these functions, updates React state, and shows a toast notification on success or failure.

---

## 🖥️ UI Components

| Component | File | Description |
|---|---|---|
| **Students Page** | `pages/Students.jsx` | Main page with table, search, stats bar, and all CRUD handlers |
| **Student Modal** | `components/StudentModal.jsx` | Reusable modal for both Add and Edit operations |
| **Confirm Dialog** | `components/ConfirmDialog.jsx` | Modal confirmation dialog before deleting a student |

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
