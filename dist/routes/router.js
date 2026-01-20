"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("../controllers/controller");
const services_1 = require("../services/services");
const userRepository_1 = require("../repositories/userRepository");
const router = (0, express_1.Router)();
// Dependency Injection Setup
const userRepository = new userRepository_1.UserRepository();
const userService = new services_1.UserService(userRepository);
const userController = new controller_1.UserController(userService);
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
exports.default = router;
