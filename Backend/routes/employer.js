const express = require("express");
const router = express.Router();
const multer = require("multer");
const EmployerProfile = require("../models/EmployerProfile");

// Multer config
const upload = multer({ dest: "uploads/" });

// SAVE EMPLOYER PROFILE
router.post("/save", async (req, res) => {
  try {
    const profile = await EmployerProfile.findOneAndUpdate(
      { employerId: req.body.employerId },
      req.body,
      { upsert: true, new: true }
    );

    res.json({ success: true, message: "Employer profile saved", profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error saving employer profile" });
  }
});

// UPLOAD EMPLOYER LOGO
router.post("/uploadLogo", upload.single("logo"), async (req, res) => {
  try {
    await EmployerProfile.findOneAndUpdate(
      { employerId: req.body.employerId },
      { logoUrl: req.file.filename },
      { upsert: true }
    );

    res.json({ success: true, message: "Logo uploaded successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Logo upload failed" });
  }
});

module.exports = router;
