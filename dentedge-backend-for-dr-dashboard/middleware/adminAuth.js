const jwt = require("jsonwebtoken");

// Verifies the token and ensures it was issued for the admin panel (type: "admin-panel")
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    if (decoded.type !== "admin-panel") {
      return res.status(403).json({ message: "Forbidden: not an admin panel session" });
    }

    req.admin = decoded; // { id, role, email }
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = { verifyAdmin };
