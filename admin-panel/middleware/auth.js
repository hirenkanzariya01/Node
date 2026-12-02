const jwt = require("jsonwebtoken");
const authMiddleware = (req, resp, next) => {
  try {
    const token = req.cookies.adminToken;
    if (!token) {
      return resp.status(401).json({
        message: "Please Login First",
      });
    }

    const decoded = jwt.verify(
      token, process.env.JWT_SECRET
    )

    req.adminId = decoded.id

    next()

  } catch (error) {
          return resp.status(401).json({
            message: "Invalid Token"
        });

  }
};
module.exports = authMiddleware;