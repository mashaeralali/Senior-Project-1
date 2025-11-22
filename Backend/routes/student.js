const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("../cloudinary");

// Models
const StudentProfile = require("../models/StudentProfile");
const Student = require("../models/Student");  // <-- Added this (important)

// Multer memory storage
const upload = multer({ storage: multer.memoryStorage() });


router.post("/save", async (req, res) => {
  try {
    const profile = await StudentProfile.findOneAndUpdate(
      { studentId: req.body.studentId },
      req.body,
      { upsert: true, new: true }
    );

    res.json({ success: true, message: "Profile saved", profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error saving profile" });
  }
});


router.post("/uploadResume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: "No file uploaded" });

    const fileBase64 = req.file.buffer.toString("base64");

    const uploadResult = await cloudinary.uploader.upload(
      `data:${req.file.mimetype};base64,${fileBase64}`,
      {
        folder: "student_resumes",
        resource_type: "raw",
      }
    );

    await StudentProfile.findOneAndUpdate(
      { studentId: req.body.studentId },
      { resumeUrl: uploadResult.secure_url },
      { upsert: true }
    );

    res.json({
      success: true,
      message: "Resume uploaded successfully!",
      resumeUrl: uploadResult.secure_url,
    });

  } catch (err) {
    console.error("Cloudinary Upload Error:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
});


router.get("/profile/:studentId", async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ studentId: req.params.studentId });
    res.json({ success: true, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching student" });
  }
});


router.get("/all", async (req, res) => {
  try {
    const students = await StudentProfile.find(); 
    res.json({
      success: true,
      students,
    });
  } catch (err) {
    console.error("Error loading students:", err);
    res.status(500).json({
      success: false,
      message: "Server error while fetching students.",
    });
  }
});

module.exports = router;
