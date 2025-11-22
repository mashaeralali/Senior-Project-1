const express = require("express");
const router = express.Router();
const StudentProfile = require("../models/StudentProfile");


// GET Student Profile
router.get("/:studentId", async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ studentId: req.params.studentId });
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching profile" });
  }
});

// SAVE or UPDATE Student Profile
router.post("/save", async (req, res) => {
  try {
    const profile = await StudentProfile.findOneAndUpdate(
      { studentId: req.body.studentId },
      req.body,
      { upsert: true, new: true }
    );

    res.json({ success: true, message: "Profile saved", profile });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error saving profile" });
  }
});

module.exports = router;
