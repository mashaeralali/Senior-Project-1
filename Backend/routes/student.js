const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("../cloudinary");
const StudentProfile = require("../models/StudentProfile");

// 🔥 Multer in-memory storage (no local uploads!)
const upload = multer({ storage: multer.memoryStorage() });

// 📌 Save profile (text only)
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

// 📌 Upload resume → Cloudinary
router.post("/uploadResume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file received" });
    }

    const fileBase64 = req.file.buffer.toString("base64");

    // Upload any file type: PDF, DOCX, ZIP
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
      url: uploadResult.secure_url,
    });

  } catch (err) {
    console.error("Cloudinary Upload Error:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
});

// 📌 Get profile
router.get("/:studentId", async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ studentId: req.params.studentId });
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching profile" });
  }
});

module.exports = router;
