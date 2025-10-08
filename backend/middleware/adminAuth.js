import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.doctor = decoded;

    // 🚨 Check if the user's role is 'admin'
    if (req.doctor.role !== 'admin') {
      return res.status(403).json({ error: "Access denied. Admin privileges required." });
    }

    next();
  } catch (err) {
    return res.status(401).json({ error: "Token invalid or expired" });
  }
};

export default adminAuth;