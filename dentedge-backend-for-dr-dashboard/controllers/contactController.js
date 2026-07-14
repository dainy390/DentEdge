const { validationResult } = require("express-validator");
const ContactQuery = require("../models/ContactQuery");

// POST /api/contact  (public - already wired up in the patient-facing ContactUs page)
const createContactQuery = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, phone, subject, message } = req.body;

    const contactQuery = await ContactQuery.create({ name, email, phone, subject, message });

    return res.status(201).json({ success: true, message: "Query submitted", contactQuery });
  } catch (error) {
    console.error("Create contact query error:", error.message);
    return res.status(500).json({ success: false, message: "Could not submit query" });
  }
};

// GET /api/admin/contacts?search=&status=&page=&limit=
const getContactQueries = async (req, res) => {
  try {
    const { search = "", status, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }
    if (status && status !== "all") filter.status = status;

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);

    const [contacts, total] = await Promise.all([
      ContactQuery.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      ContactQuery.countDocuments(filter),
    ]);

    return res.status(200).json({
      contacts,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    });
  } catch (error) {
    console.error("Get contact queries error:", error.message);
    return res.status(500).json({ message: "Could not load contact queries" });
  }
};

// PATCH /api/admin/contacts/:id/respond
const markResponded = async (req, res) => {
  try {
    const { id } = req.params;
    const contactQuery = await ContactQuery.findByIdAndUpdate(
      id,
      { status: "responded" },
      { new: true }
    );
    if (!contactQuery) return res.status(404).json({ message: "Query not found" });

    return res.status(200).json({ message: "Marked as responded", contactQuery });
  } catch (error) {
    console.error("Mark responded error:", error.message);
    return res.status(500).json({ message: "Could not update query" });
  }
};

// DELETE /api/admin/contacts/:id
const deleteContactQuery = async (req, res) => {
  try {
    const { id } = req.params;
    const contactQuery = await ContactQuery.findByIdAndDelete(id);
    if (!contactQuery) return res.status(404).json({ message: "Query not found" });

    return res.status(200).json({ message: "Query deleted" });
  } catch (error) {
    console.error("Delete contact query error:", error.message);
    return res.status(500).json({ message: "Could not delete query" });
  }
};

module.exports = {
  createContactQuery,
  getContactQueries,
  markResponded,
  deleteContactQuery,
};
