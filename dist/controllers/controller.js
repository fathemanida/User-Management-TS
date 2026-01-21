"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const appError_1 = require("../errors/appError");
class UserController {
    constructor(userService) {
        this.userService = userService;
        this.getUsersPage = async (_req, res) => {
            try {
                const users = await this.userService.getAllUsers();
                res.render("users", { users });
            }
            catch (error) {
                console.error("Error fetching users:", error);
                res.status(500).render("error", {
                    message: "Failed to load users",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        };
        this.getAllUsers = async (_req, res) => {
            try {
                const users = await this.userService.getAllUsers();
                const response = {
                    success: true,
                    data: users,
                    message: "Users retrieved successfully",
                };
                res.status(200).json(response);
            }
            catch (error) {
                const statusCode = error instanceof appError_1.AppError ? error.statusCode : 500;
                const response = {
                    success: false,
                    message: error instanceof Error ? error.message : "Failed to retrieve users",
                };
                res.status(statusCode).json(response);
            }
        };
        this.getUserById = async (req, res) => {
            try {
                const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
                const id = parseInt(idParam || "0", 10);
                const user = await this.userService.getUserById(id);
                const response = {
                    success: true,
                    data: user,
                    message: "User retrieved successfully",
                };
                res.status(200).json(response);
            }
            catch (error) {
                const statusCode = error instanceof appError_1.AppError ? error.statusCode : 500;
                const response = {
                    success: false,
                    message: error instanceof Error ? error.message : "Failed to retrieve user",
                };
                res.status(statusCode).json(response);
            }
        };
        this.createUser = async (req, res) => {
            try {
                const name = Array.isArray(req.body.name) ? req.body.name[0] : req.body.name;
                const email = Array.isArray(req.body.email) ? req.body.email[0] : req.body.email;
                const createRequest = {
                    name: name || "",
                    email: email || "",
                };
                const user = await this.userService.createUser(createRequest);
                const response = {
                    success: true,
                    data: user,
                    message: "User created successfully",
                };
                res.status(201).json(response);
            }
            catch (error) {
                const statusCode = error instanceof appError_1.AppError ? error.statusCode : 500;
                const response = {
                    success: false,
                    message: error instanceof Error ? error.message : "Failed to create user",
                };
                res.status(statusCode).json(response);
            }
        };
        this.createUserPage = async (req, res) => {
            try {
                const name = Array.isArray(req.body.name) ? req.body.name[0] : req.body.name;
                const email = Array.isArray(req.body.email) ? req.body.email[0] : req.body.email;
                console.log(name, email, 'create user');
                const createRequest = {
                    name: name || "",
                    email: email || "",
                };
                await this.userService.createUser(createRequest);
                res.redirect("/");
            }
            catch (error) {
                console.error("Error creating user:", error);
                res.status(error instanceof appError_1.AppError ? error.statusCode : 500).render("error", {
                    message: "Failed to create user",
                    error: error instanceof Error ? error.message : "Unknown error",
                });
            }
        };
        this.updateUser = async (req, res) => {
            try {
                const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
                const id = parseInt(idParam || "0", 10);
                const name = req.body.name !== undefined ? (Array.isArray(req.body.name) ? req.body.name[0] : req.body.name) : undefined;
                const email = req.body.email !== undefined ? (Array.isArray(req.body.email) ? req.body.email[0] : req.body.email) : undefined;
                const updateRequest = {
                    name,
                    email,
                };
                const user = await this.userService.updateUser(id, updateRequest);
                const response = {
                    success: true,
                    data: user,
                    message: "User updated successfully",
                };
                res.status(200).json(response);
            }
            catch (error) {
                const statusCode = error instanceof appError_1.AppError ? error.statusCode : 500;
                const response = {
                    success: false,
                    message: error instanceof Error ? error.message : "Failed to update user",
                };
                res.status(statusCode).json(response);
            }
        };
        this.deleteUser = async (req, res) => {
            try {
                const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
                const id = parseInt(idParam || "0", 10);
                await this.userService.deleteUser(id);
                const response = {
                    success: true,
                    data: { id },
                    message: "User deleted successfully",
                };
                res.status(200).json(response);
            }
            catch (error) {
                const statusCode = error instanceof appError_1.AppError ? error.statusCode : 500;
                const response = {
                    success: false,
                    message: error instanceof Error ? error.message : "Failed to delete user",
                };
                res.status(statusCode).json(response);
            }
        };
    }
}
exports.UserController = UserController;
