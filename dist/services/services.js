"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const appError_1 = require("../errors/appError");
class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async getAllUsers() {
        try {
            return await this.userRepository.findAll();
        }
        catch (error) {
            throw new Error(`Failed to retrieve users: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    async getUserById(id) {
        try {
            if (!id || id <= 0) {
                throw new appError_1.ValidationError("Invalid user ID");
            }
            const user = await this.userRepository.findById(id);
            if (!user) {
                throw new appError_1.NotFoundError(`User with ID ${id} not found`);
            }
            return user;
        }
        catch (error) {
            if (error instanceof appError_1.NotFoundError || error instanceof appError_1.ValidationError) {
                throw error;
            }
            throw new Error(`Failed to retrieve user: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    async createUser(request) {
        try {
            // Validation
            if (!request.name || request.name.trim().length === 0) {
                throw new appError_1.ValidationError("User name is required");
            }
            if (!request.email || request.email.trim().length === 0) {
                throw new appError_1.ValidationError("User email is required");
            }
            // Email format validation (basic)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(request.email)) {
                throw new appError_1.ValidationError("Invalid email format");
            }
            // Check if email already exists
            const existingUser = await this.userRepository.findByEmail(request.email);
            if (existingUser) {
                throw new appError_1.ConflictError(`User with email ${request.email} already exists`);
            }
            const user = await this.userRepository.create({
                name: request.name.trim(),
                email: request.email.trim().toLowerCase(),
            });
            return user;
        }
        catch (error) {
            if (error instanceof appError_1.ValidationError || error instanceof appError_1.ConflictError) {
                throw error;
            }
            throw new Error(`Failed to create user: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    async updateUser(id, request) {
        try {
            if (!id || id <= 0) {
                throw new appError_1.ValidationError("Invalid user ID");
            }
            // Check if user exists
            const existingUser = await this.userRepository.findById(id);
            if (!existingUser) {
                throw new appError_1.NotFoundError(`User with ID ${id} not found`);
            }
            // Validate update data
            const updateData = {};
            if (request.name !== undefined) {
                if (request.name.trim().length === 0) {
                    throw new appError_1.ValidationError("User name cannot be empty");
                }
                updateData.name = request.name.trim();
            }
            if (request.email !== undefined) {
                if (request.email.trim().length === 0) {
                    throw new appError_1.ValidationError("User email cannot be empty");
                }
                // Email format validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(request.email)) {
                    throw new appError_1.ValidationError("Invalid email format");
                }
                // Check if email is already taken by another user
                const emailUser = await this.userRepository.findByEmail(request.email);
                if (emailUser && emailUser.id !== id) {
                    throw new appError_1.ConflictError(`User with email ${request.email} already exists`);
                }
                updateData.email = request.email.trim().toLowerCase();
            }
            // If no fields to update
            if (Object.keys(updateData).length === 0) {
                throw new appError_1.ValidationError("No fields provided for update");
            }
            const updatedUser = await this.userRepository.update(id, updateData);
            if (!updatedUser) {
                throw new appError_1.NotFoundError(`User with ID ${id} not found`);
            }
            return updatedUser;
        }
        catch (error) {
            if (error instanceof appError_1.NotFoundError || error instanceof appError_1.ValidationError || error instanceof appError_1.ConflictError) {
                throw error;
            }
            throw new Error(`Failed to update user: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    async deleteUser(id) {
        try {
            if (!id || id <= 0) {
                throw new appError_1.ValidationError("Invalid user ID");
            }
            // Check if user exists
            const existingUser = await this.userRepository.findById(id);
            if (!existingUser) {
                throw new appError_1.NotFoundError(`User with ID ${id} not found`);
            }
            const deleted = await this.userRepository.delete(id);
            if (!deleted) {
                throw new appError_1.NotFoundError(`User with ID ${id} not found`);
            }
            return true;
        }
        catch (error) {
            if (error instanceof appError_1.NotFoundError || error instanceof appError_1.ValidationError) {
                throw error;
            }
            throw new Error(`Failed to delete user: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
}
exports.UserService = UserService;
