import jwt from "jsonwebtoken";

// Middleware to protect routes
const authMiddleware = (req, res, next) => {
  // Check if Authorization header exists
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ error: "No token, authorization denied" });
  }

  // Expected format: "Bearer <token>"
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Token missing or malformed" });
  }

  try {
    // Verify token using secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded doctor info to request object
    req.doctor = decoded;

    next(); // continue to controller
  } catch (err) {
    return res.status(401).json({ error: "Token invalid or expired" });
  }
};

export default authMiddleware;
