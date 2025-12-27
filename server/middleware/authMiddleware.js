const jwt = require("jsonwebtoken");
const User = require("../models/User"); 

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1]; 

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from DB
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "User not found" });

    //  Check if user is blocked
    if (user.blocked) return res.status(403).json({ message: "User is blocked" });

    // Include role so admin routes can check
    req.user = { _id: user._id, role: user.role };
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
