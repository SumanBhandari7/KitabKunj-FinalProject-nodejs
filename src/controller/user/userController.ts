import { Request, Response, RequestHandler } from "express";
import User from "../../database/models/user.model";

export class UserController {
  // Fetch all users
  static getAll: RequestHandler = async (req, res) => {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (error) {
      console.error("Fetch Users Error:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  };

  // Delete a user by ID
  static deleteUser: RequestHandler = async (req, res) => {
    const { id } = req.params;
    try {
      const deletedRows = await User.destroy({ where: { id } });
      if (deletedRows === 0) {
        res.status(404).json({ message: "User not found" });
        return; // just exit, do not return the Response object
      }

      res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
      console.error("Delete User Error:", error);
      res.status(500).json({ message: "Failed to delete user" });
    }
  };
}
