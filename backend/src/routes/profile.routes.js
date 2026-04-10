const express = require("express");
const { getMe, completeOnboarding, updateProfile } = require("../controllers/profile.controller");
const { protect } = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const router = express.Router();
router.get("/me", protect, getMe);
router.put("/onboarding", protect, upload.single("resume"), completeOnboarding);
router.put("/me", protect, upload.single("resume"), updateProfile);

module.exports = router;
