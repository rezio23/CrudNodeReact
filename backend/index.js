const express = require("express");
const cors = require("cors");
const { body, param, validationResult } = require("express-validator");
const app = express();
const db = require("./db");

const corsOptions = {
  origin: ["http://localhost:5173", "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
};

app.use(cors(corsOptions));
app.use(express.json());

// Validation for student body
const validateStudent = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters"),

  body("age")
    .notEmpty()
    .withMessage("Age is required")
    .isInt({ min: 1, max: 120 })
    .withMessage("Age must be a valid number between 1 and 120")
    .toInt(),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required")
    .isLength({ min: 3, max: 255 })
    .withMessage("Address must be between 3 and 255 characters"),
];

// Validation for ID param
const validateId = [
  param("id").isInt({ min: 1 }).withMessage("Invalid student ID").toInt(),
];

// Handle validation result
function handleValidation(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
}

// GET - fetch all students
app.get("/api/students", (req, res, next) => {
  db.query(
    "SELECT ID AS id, Name AS name, Age AS age, Email AS email, Address AS address FROM student",
    (err, results) => {
      if (err) {
        console.error("GET /api/students error:", err.message);
        return next(err);
      }
      res.json(results);
    },
  );
});

// POST - create a student
app.post(
  "/api/students",
  validateStudent,
  handleValidation,
  (req, res, next) => {
    const { name, age, email, address } = req.body;

    db.query(
      "INSERT INTO student (Name, Age, Email, Address) VALUES (?, ?, ?, ?)",
      [name, age, email, address],
      (err, result) => {
        if (err) {
          console.error("POST /api/students error:", err.message);

          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ error: "Email already exists" });
          }

          return next(err);
        }

        res.status(201).json({
          id: result.insertId,
          name,
          age,
          email,
          address,
        });
      },
    );
  },
);

// PUT - update a student
app.put(
  "/api/students/:id",
  [...validateId, ...validateStudent],
  handleValidation,
  (req, res, next) => {
    const { id } = req.params;
    const { name, age, email, address } = req.body;

    db.query(
      "UPDATE student SET Name=?, Age=?, Email=?, Address=? WHERE ID=?",
      [name, age, email, address, id],
      (err, result) => {
        if (err) {
          console.error("PUT /api/students error:", err.message);

          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ error: "Email already exists" });
          }

          return next(err);
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ error: "Student not found" });
        }

        res.json({ message: "Student updated successfully" });
      },
    );
  },
);

// DELETE - delete a student
app.delete(
  "/api/students/:id",
  validateId,
  handleValidation,
  (req, res, next) => {
    const { id } = req.params;

    db.query("DELETE FROM student WHERE ID=?", [id], (err, result) => {
      if (err) {
        console.error("DELETE /api/students error:", err.message);
        return next(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Student not found" });
      }

      res.json({ message: "Student deleted successfully" });
    });
  },
);

// 404 handler - unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
