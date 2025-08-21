import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../database/models/user.model";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ success: false, message: "Unauthorized: No token" });
  }

  try {
    const decoded = jwt.verify(token, "thisissecret") as any; // replace with process.env.JWT_SECRET
    const user = await User.findByPk(decoded.id);

    if (!user) return res.status(401).json({ success: false, message: "Unauthorized: User not found" });

    req.user = user; // ✅ attach user to request
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
  }
};
