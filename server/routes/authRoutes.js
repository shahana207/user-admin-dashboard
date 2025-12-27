const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const protect = require("../middleware/authMiddleware");
const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  removeProfileImage,
} = require("../controllers/authController");

// Auth routesss
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes user must be logged in...
router.get("/profile", protect, getProfile);
router.put("/profile", protect, upload.single("profileImage"), updateProfile);
router.put("/profile/remove-image", protect, removeProfileImage);

module.exports = router;
