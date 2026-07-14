const bcrypt = require("bcryptjs");
const Patient = require("../models/Patient");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateTokens");

// POST /api/signup
const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, password } = req.body;

    if (!firstName || !email || !password) {
      return res.status(400).json({ message: "firstName, email and password are required" });
    }

    const existing = await Patient.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const patient = await Patient.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone,
      password: hashedPassword,
      role: "patient",
    });

    const payload = { id: patient._id, role: "patient", email: patient.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    patient.refreshToken = refreshToken;
    await patient.save();

    const { password: _pw, refreshToken: _rt, ...safePatient } = patient.toObject();

    return res.status(201).json({
      message: "Account created successfully",
      accessToken,
      refreshToken,
      patient: safePatient,
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    return res.status(500).json({ message: "Something went wrong during signup" });
  }
};

// POST /api/login  (role: "patient")
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const patient = await Patient.findOne({ email: email.toLowerCase() });
    if (!patient) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const payload = { id: patient._id, role: "patient", email: patient.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    patient.refreshToken = refreshToken;
    await patient.save();

    const { password: _pw, refreshToken: _rt, ...safePatient } = patient.toObject();

    return res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
      patient: safePatient,
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Something went wrong during login" });
  }
};

module.exports = { signup, login };
