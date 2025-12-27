const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ADMIN LOGIN (using User collection)
exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
      console.log("👉 Admin login attempt email:", email);
    //  Check input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Find admin user
    const admin = await User.findOne({ email: email.toLowerCase() });
    console.log("👉 Admin found in DB:", admin);
    if (!admin) {
      return res.status(400).json({ message: "Admin not found" });
    }

    // Check role
    if (admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate token
    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
           
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json({ users });
  console.log('Users:',users)
};

// UPDATE USER
exports.updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;

  await user.save();
  res.json({ message: "User updated", user });
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

// BLOCK or UNBLOCK
exports.toggleBlockUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.blocked = !user.blocked;
  await user.save();
  res.json({ message: user.blocked ? "User blocked" : "User unblocked" });
};
