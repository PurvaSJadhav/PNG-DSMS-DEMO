// backend/controllers/authController.js
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Driver = require("../models/Driver");
const Admin = require("../models/Admin");
const Security = require("../models/Security");
const Token = require("../models/Token");
const sendEmail = require("../utils/emailSender");

// --- Helper Function to Generate JWT (for cookie) ---
const generateTokenCookie = (res, id, role) => {
  const token = jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
  return token;
};

// @desc    Login user (Admin → Driver → Security)
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = null;
    let role = null;
    user = await Admin.findOne({ email });
    if (user) role = "admin";
    if (!user) {
      user = await Driver.findOne({ email }).populate("details");
      if (user) role = "driver";
    }
    if (!user) {
      user = await Security.findOne({ email });
      if (user) role = "security";
    }
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = generateTokenCookie(res, user._id, role);
    const responsePayload = {
      token,
      _id: user._id,
      email: user.email,
      role,
    };
    if (role === "driver") {
      responsePayload.isProfileComplete = user.details
        ? user.details.isProfileComplete()
        : false;
    }
    return res.status(200).json(responsePayload);
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Forgot Password - Send OTP
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    let user = null;
    let role = null;
    user = await Admin.findOne({ email });
    if (user) role = "Admin";
    if (!user) {
      user = await Driver.findOne({ email });
      if (user) role = "Driver";
    }
    if (!user) {
      user = await Security.findOne({ email });
      if (user) role = "Security";
    }
    if (!user) {
      return res.status(404).json({ message: "No account with this email" });
    }
    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    // Save OTP in DB
    await Token.create({ userId: user._id, userType: role, otp });
    // Send OTP via email
    await sendEmail({
      email,
      subject: "Password Reset OTP",
      message: `Your OTP is ${otp}. It will expire in 5 minutes.`,
    });
    res.status(200).json({ message: "OTP sent to email" });
  } catch (error) {
    console.error("ForgotPassword error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Reset Password (verify OTP + update password)
exports.resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  try {
    let user = null;
    let role = null;
    user = await Admin.findOne({ email });
    if (user) role = "Admin";
    if (!user) {
      user = await Driver.findOne({ email });
      if (user) role = "Driver";
    }
    if (!user) {
      user = await Security.findOne({ email });
      if (user) role = "Security";
    }
    if (!user) {
      return res.status(404).json({ message: "Invalid email" });
    }
    const tokenDoc = await Token.findOne({
      userId: user._id,
      userType: role,
      otp,
    });
    if (!tokenDoc) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }
    // Hash new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    // Delete OTP after successful reset
    await Token.deleteMany({ userId: user._id, userType: role });
    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    console.error("ResetPassword error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get logged-in user
exports.getMe = async (req, res) => {
  res.status(200).json(req.user);
};

// @desc    Logout user
exports.logout = (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: "Logged out successfully" });
};