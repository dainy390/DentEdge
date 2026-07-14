const bcrypt = require("bcryptjs");
const AdminUser = require("../models/AdminUser");
const Doctor = require("../models/Doctor");

const initialsOf = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// GET /api/admin/users?role=
const getUsers = async (req, res) => {
  try {
    const { role } = req.query;

    const filter = {};
    if (role && role !== "All") filter.role = role;

    const users = await AdminUser.find(filter).select("-password -refreshToken").sort({ createdAt: -1 });

    return res.status(200).json({ users });
  } catch (error) {
    console.error("Get users error:", error.message);
    return res.status(500).json({ message: "Could not load users" });
  }
};

// POST /api/admin/users
const createUser = async (req, res) => {
  try {
    const { name, email, phone, role, password } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({ message: "name, email and role are required" });
    }

    const existing = await AdminUser.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "A user with this email already exists" });
    }

    const userId = await AdminUser.generateUserId(role);
    const plainPassword = password || "123456"; // default temp password, matches existing UI convention
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const user = await AdminUser.create({
      userId,
      name,
      email: email.toLowerCase(),
      phone,
      role,
      password: hashedPassword,
      status: "Active",
    });

    // If this new user is a Doctor, also create their real Doctor Portal login
    // (same ID + temp password) so they can sign in at /doctor/login right away.
    if (role === "Doctor") {
      const existingDoctor = await Doctor.findOne({ doctorId: userId });
      if (!existingDoctor) {
        await Doctor.create({
          doctorId: userId,
          name,
          email: email.toLowerCase(),
          specialization: "General Dentist",
          password: hashedPassword,
          avatarInitials: initialsOf(name),
        });
      }
    }

    const { password: _pw, refreshToken: _rt, ...safeUser } = user.toObject();

    return res.status(201).json({
      message:
        role === "Doctor"
          ? "Doctor account created — they can log in to the Doctor Portal now"
          : "User created successfully",
      user: {
        ...safeUser,
        tempPassword: plainPassword,
        ...(role === "Doctor" ? { doctorId: userId } : {}),
      },
    });
  } catch (error) {
    console.error("Create user error:", error.message);
    return res.status(500).json({ message: "Could not create user" });
  }
};

// PATCH /api/admin/users/:id
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, role, status } = req.body;

    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email.toLowerCase();
    if (phone !== undefined) updates.phone = phone;
    if (role) updates.role = role;
    if (status) updates.status = status;

    const existingUser = await AdminUser.findById(id);
    if (!existingUser) return res.status(404).json({ message: "User not found" });

    const user = await AdminUser.findByIdAndUpdate(id, updates, { new: true }).select(
      "-password -refreshToken"
    );

    // Keep the linked Doctor Portal account (if any) in sync
    if (existingUser.role === "Doctor") {
      const doctorUpdates = {};
      if (name) doctorUpdates.name = name;
      if (email) doctorUpdates.email = email.toLowerCase();
      if (status) doctorUpdates.status = status;

      if (Object.keys(doctorUpdates).length > 0) {
        await Doctor.findOneAndUpdate({ doctorId: existingUser.userId }, doctorUpdates);
      }
    }

    return res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    console.error("Update user error:", error.message);
    return res.status(500).json({ message: "Could not update user" });
  }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await AdminUser.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Remove the linked Doctor Portal account too, so it can't still log in
    if (user.role === "Doctor") {
      await Doctor.findOneAndDelete({ doctorId: user.userId });
    }

    return res.status(200).json({ message: "User deleted" });
  } catch (error) {
    console.error("Delete user error:", error.message);
    return res.status(500).json({ message: "Could not delete user" });
  }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };
