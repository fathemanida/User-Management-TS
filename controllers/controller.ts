import { Request, Response } from "express";
import { UserService } from "../services/services";
import { CreateUserRequest, UpdateUserRequest } from "../models/req";
import {
  CreateUserResponse,
  GetAllUsersResponse,
  GetUserResponse,
  UpdateUserResponse,
  DeleteUserResponse,
} from "../models/res";
import { AppError } from "../errors/appError";

export class UserController {
  constructor(private userService: UserService) {}

  getUsersPage = async (_req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers();
      res.render("users", { users });
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).render("error", {
        message: "Failed to load users",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  };

  getAllUsers = async (_req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers();
      const response: GetAllUsersResponse = {
        success: true,
        data: users,
        message: "Users retrieved successfully",
      };
      res.status(200).json(response);
    } catch (error) {
      const statusCode = error instanceof AppError ? error.statusCode : 500;
      const response: GetAllUsersResponse = {
        success: false,
        message: error instanceof Error ? error.message : "Failed to retrieve users",
      };
      res.status(statusCode).json(response);
    }
  };

  getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
      const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const id = parseInt(idParam || "0", 10);
      const user = await this.userService.getUserById(id);
      const response: GetUserResponse = {
        success: true,
        data: user,
        message: "User retrieved successfully",
      };
      res.status(200).json(response);
    } catch (error) {
      const statusCode = error instanceof AppError ? error.statusCode : 500;
      const response: GetUserResponse = {
        success: false,
        message: error instanceof Error ? error.message : "Failed to retrieve user",
      };
      res.status(statusCode).json(response);
    }
  };

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const name = Array.isArray(req.body.name) ? req.body.name[0] : req.body.name;
      const email = Array.isArray(req.body.email) ? req.body.email[0] : req.body.email;
      
      const createRequest: CreateUserRequest = {
        name: name || "",
        email: email || "",
      };

      console.log(name,email,'CREATE USER 2');

      const user = await this.userService.createUser(createRequest);
      const response: CreateUserResponse = {
        success: true,
        data: user,
        message: "User created successfully",
      };
      res.status(201).json(response);
    } catch (error) {
      const statusCode = error instanceof AppError ? error.statusCode : 500;
      const response: CreateUserResponse = {
        success: false,
        message: error instanceof Error ? error.message : "Failed to create user",
      };
      res.status(statusCode).json(response);
    }
  };

  createUserPage = async (req: Request, res: Response): Promise<void> => {
    try {

      const name = Array.isArray(req.body.name) ? req.body.name[0] : req.body.name;
      const email = Array.isArray(req.body.email) ? req.body.email[0] : req.body.email;
      console.log(name,email,'create user')
      const createRequest: CreateUserRequest = {
        name: name || "",
        email: email || "",
      };

      await this.userService.createUser(createRequest);
      res.redirect("/");
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(error instanceof AppError ? error.statusCode : 500).render("error", {
        message: "Failed to create user",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  };

  updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const id = parseInt(idParam || "0", 10);
      const name = req.body.name !== undefined ? (Array.isArray(req.body.name) ? req.body.name[0] : req.body.name) : undefined;
      const email = req.body.email !== undefined ? (Array.isArray(req.body.email) ? req.body.email[0] : req.body.email) : undefined;
      
      const updateRequest: UpdateUserRequest = {
        name,
        email,
      };

      const user = await this.userService.updateUser(id, updateRequest);
      const response: UpdateUserResponse = {
        success: true,
        data: user,
        message: "User updated successfully",
      };
      res.status(200).json(response);
    } catch (error) {
      const statusCode = error instanceof AppError ? error.statusCode : 500;
      const response: UpdateUserResponse = {
        success: false,
        message: error instanceof Error ? error.message : "Failed to update user",
      };
      res.status(statusCode).json(response);
    }
  };

  deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const id = parseInt(idParam || "0", 10);
      await this.userService.deleteUser(id);
      const response: DeleteUserResponse = {
        success: true,
        data: { id },
        message: "User deleted successfully",
      };
      res.status(200).json(response);
    } catch (error) {
      const statusCode = error instanceof AppError ? error.statusCode : 500;
      const response: DeleteUserResponse = {
        success: false,
        message: error instanceof Error ? error.message : "Failed to delete user",
      };
      res.status(statusCode).json(response);
    }
  };
}
