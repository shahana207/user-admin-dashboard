const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getAllUsers,
  updateUser,
  deleteUser,
  toggleBlockUser
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");

// Admin only middleware
const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }
  next();
};

// ✅ Admin login
router.post("/login", loginAdmin);

// ✅ User management
router.get("/users", protect, adminOnly, getAllUsers);
router.put("/users/:id", protect, adminOnly, updateUser);
router.delete("/users/:id", protect, adminOnly, deleteUser);
router.put("/users/:id/block", protect, adminOnly, toggleBlockUser);

module.exports = router;
