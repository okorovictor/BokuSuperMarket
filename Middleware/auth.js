const jwt = require("jsonwebtoken");

// middleware to verify JWT token

exports.protect = (req, res, next) => {
  const token = req.headers.authorization && req.headers.authorization.split(" ")[1]; // Get the token from the Authorization header
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach the decoded user information to the request object
    next();
  } catch (error) {
    return res.status(400).json({ message: "Not authorized, token failed." });
  }
};