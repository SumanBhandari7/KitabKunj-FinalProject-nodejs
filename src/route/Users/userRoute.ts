import express, { Router } from "express";
import { UserController } from "../../controller/user/userController";

const router: Router = express.Router();

// GET all users
router.get("/", UserController.getAll);

// DELETE user by ID
router.delete("/:id", UserController.deleteUser);

export default router;
