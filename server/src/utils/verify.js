import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const token = req.cookies.tmAuthToken;
    if (!token) {
      return res
        .status(401)
        .json({ status: 401, message: "Sorry you are not authorised" });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res
          .status(401)
          .json({ status: 401, message: "Failed to authenticate token" });
      }
      req.userId = decoded.userId;
      next();
    });
  } catch (error) {
    return res.status(401).json({
      status: 500,
      message: "Invalid or expired token",
    });
  }
};
