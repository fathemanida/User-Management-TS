import { Router } from "express";
import { UserController } from "../controllers/controller";
import { UserService } from "../services/services";
import { UserRepository } from "../repositories/userRepository";

const router = Router();

// Dependency Injection Setup
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

// Page Routes (for EJS views)
router.get("/", userController.getUsersPage);
router.post("/create", userController.createUserPage);

// API Routes (RESTful CRUD operations)
// GET /api/users - Get all users
router.get("/api/users", userController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get("/api/users/:id", userController.getUserById);

// POST /api/users - Create a new user
router.post("/api/users", userController.createUser);

// PUT /api/users/:id - Update a user
router.put("/api/users/:id", userController.updateUser);

// PATCH /api/users/:id - Partially update a user
router.patch("/api/users/:id", userController.updateUser);

// DELETE /api/users/:id - Delete a user
router.delete("/api/users/:id", userController.deleteUser);

export default router;
