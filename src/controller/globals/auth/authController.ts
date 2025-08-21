import {Request,Response} from "express"
import User from "../../../database/models/user.model"
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"

class AuthController{
  static async registerUser(req: Request, res: Response): Promise<void> {
    if (!req.body) {
      res.status(400).json({
        message: "No data was sent!",
      });
      return;
    }
  
    const { firstname, lastname, email, password, confirmpassword } = req.body;
  
    if (!firstname || !lastname || !email || !password || !confirmpassword) {
      res.status(400).json({
        message: "Please provide all required fields",
      });
      return;
    }
  
    // Regular expressions
    const nameRegex = /^[A-Za-z]{2,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  
    // Validations
    if (!nameRegex.test(firstname)) {
      res.status(400).json({ message: "Invalid firstname. Only letters allowed, 2-30 characters." });
      return;
    }
  
    if (!nameRegex.test(lastname)) {
      res.status(400).json({ message: "Invalid lastname. Only letters allowed, 2-30 characters." });
      return;
    }
  
    if (!emailRegex.test(email)) {
      res.status(400).json({ message: "Invalid email format." });
      return;
    }
  
    if (!passwordRegex.test(password)) {
      res.status(400).json({
        message:
          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
      });
      return;
    }
  
    if (password !== confirmpassword) {
      res.status(400).json({ message: "Passwords do not match." });
      return;
    }
  
    try {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        res.status(409).json({ message: "Email is already registered." });
        return;
      }
  
      const hashedPassword = bcrypt.hashSync(password, 12);
  
      await User.create({
        firstname,
        lastname,
        email,
        password: hashedPassword,
      });
  
      res.status(201).json({ message: "User registered successfully." });
  
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error." });
    }
  }

  static async loginUser(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;
  
    // 1. Check if email and password are provided
    if (!email || !password) {
      res.status(400).json({
        message: "Please provide both email and password",
      });
      return;
    }
  
    try {
      // 2. Find user by email
      const user = await User.findOne({ where: { email } });
  
      if (!user) {
        res.status(404).json({
          message: "User not registered",
        });
        return;
      }
  
      // 3. Compare hashed password
      const isPasswordMatch = bcrypt.compareSync(password, user.password);
  
      if (!isPasswordMatch) {
        res.status(403).json({
          message: "Invalid email or password",
        });
        return;
      }
  
      // 4. Generate JWT token
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          name: `${user.firstname} ${user.lastname}`,
          role: user.role, //  include role

        },
        "thisissecret", // Replace this with process.env.JWT_SECRET in production
        { expiresIn: "30d" }
      );
  
      // 5. Respond with token
      res.status(200).json({
        message: "User logged in successfully",
        token,
      });
  
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        message: "Internal server error",
      });
    }
  }
}

export {AuthController}