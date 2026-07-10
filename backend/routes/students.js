const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// GET /api/students — Get all students (with search & filter)
router.get("/", async (req, res) => {
  try {
    const { search, department, year } = req.query;
    let filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { rollNumber: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (department) filter.department = department;
    if (year) filter.year = Number(year);

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/stats — Dashboard stats
router.get("/stats", async (req, res) => {
  try {
    const total = await Student.countDocuments();
    const deptStats = await Student.aggregate([
      { $group: { _id: "$department", count: { $sum: 1 } } },
    ]);
    const yearStats = await Student.aggregate([
      { $group: { _id: "$year", count: { $sum: 1 } } },
    ]);
    res.json({ total, deptStats, yearStats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/:id — Get single student
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/students — Create student
router.post("/", async (req, res) => {
  try {
    const student = new Student(req.body);
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Roll Number already exists" });
    }
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/students/:id — Update student
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Roll Number already exists" });
    }
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/students/:id — Delete student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
