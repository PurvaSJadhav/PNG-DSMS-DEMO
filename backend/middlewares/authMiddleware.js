// backend/middlewares/authMiddleware.js
const jwt = require("jsonwebtoken");
const Driver = require("../models/Driver");
const Admin = require("../models/Admin");
const Security = require("../models/Security");

// Mapping roles → models
const roleModels = {
  driver: Driver,
  admin: Admin,
  security: Security,
};

// ✅ Protect routes (must be logged in)
const protect = async (req, res, next) => {
  let token;

  try {
    // 1️⃣ Check cookie first
    if (req.cookies?.token) {
      token = req.cookies.token;
    }
    // 2️⃣ Check Authorization header
    else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 3️⃣ If no token
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized: No token" });
    }

    // 4️⃣ Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: "Not authorized: Token invalid or expired",
      });
    }

    // 5️⃣ Determine correct model
    const Model = roleModels[decoded.role];
    if (!Model) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid user role" });
    }

    // 6️⃣ Fetch user and attach to req
    const user = await Model.findById(decoded.id).select("-password");
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }

    req.user = {
      id: user._id,
      email: user.email,
      name: user.name || user.fullName || "",
      role: decoded.role,
    };

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Not authorized: Something went wrong",
    });
  }
};

// ✅ Restrict access to specific roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied: ${req.user?.role || "Unknown"} not allowed`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
