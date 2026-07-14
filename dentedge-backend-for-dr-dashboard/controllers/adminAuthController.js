const bcrypt = require("bcryptjs");
const AdminUser = require("../models/AdminUser");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateTokens");

// POST /api/admin/login  { email, password }
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const adminUser = await AdminUser.findOne({ email: email.toLowerCase() });
    if (!adminUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (adminUser.status === "Inactive") {
      return res.status(403).json({ message: "This account has been deactivated" });
    }

    const isMatch = await bcrypt.compare(password, adminUser.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const payload = {
      id: adminUser._id,
      role: adminUser.role,
      email: adminUser.email,
      type: "admin-panel",
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    adminUser.refreshToken = refreshToken;
    await adminUser.save();

    const { password: _pw, refreshToken: _rt, ...safeAdmin } = adminUser.toObject();

    return res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
      admin: safeAdmin,
    });
  } catch (error) {
    console.error("Admin login error:", error.message);
    return res.status(500).json({ message: "Something went wrong during login" });
  }
};

module.exports = { adminLogin };
