const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/save", (req, res) => {
  const { studentId, fullName, email, phone, department, year, gpa, status, skills } = req.body;

  const sql = "INSERT INTO profiles (studentId, fullName, email, phone, department, year, gpa, status, skills) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

  db.query(sql,
    [studentId, fullName, email, phone, department, year, gpa, status, JSON.stringify(skills)],
    (err) => {
      if (err) return res.status(500).send({ message: "Database error" });
      res.send({ message: "Profile saved successfully" });
    }
  );
});

module.exports = router;
