import { User } from "../models/model";
import { CreateUserRequest, UpdateUserRequest } from '../models/req';
import { IUserRepository } from "../repositories/userRepository";
import { NotFoundError, ValidationError, ConflictError } from "../errors/appError";

export class UserService {
  constructor(private userRepository: IUserRepository) {}

  async getAllUsers(): Promise<User[]> {
    try {
      return await this.userRepository.findAll();
    } catch (error) {
      throw new Error(`Failed to retrieve users: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getUserById(id: number): Promise<User> {
    try {
      if (!id || id <= 0) {
        throw new ValidationError("Invalid user ID");
      }

      const user = await this.userRepository.findById(id);
      
      if (!user) {
        throw new NotFoundError(`User with ID ${id} not found`);
      }

      return user;
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof ValidationError) {
        throw error;
      }
      throw new Error(`Failed to retrieve user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async createUser(request: CreateUserRequest): Promise<User> {
    try {
      if (!request.name || request.name.trim().length === 0) {
        throw new ValidationError("User name is required");
      }

      if (!request.email || request.email.trim().length === 0) {
        throw new ValidationError("User email is required");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(request.email)) {
        throw new ValidationError("Invalid email format");
      }

      const existingUser = await this.userRepository.findByEmail(request.email);
      if (existingUser) {
        throw new ConflictError(`User with email ${request.email} already exists`);
      }

      const user = await this.userRepository.create({
        name: request.name.trim(),
        email: request.email.trim().toLowerCase(),
      });

      return user;
    } catch (error) {
      if (error instanceof ValidationError || error instanceof ConflictError) {
        throw error;
      }
      throw new Error(`Failed to create user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async updateUser(id: number, request: UpdateUserRequest): Promise<User> {
    try {
      if (!id || id <= 0) {
        throw new ValidationError("Invalid user ID");
      }

      const existingUser = await this.userRepository.findById(id);
      if (!existingUser) {
        throw new NotFoundError(`User with ID ${id} not found`);
      }

      const updateData: Partial<Omit<User, "id">> = {};

      if (request.name !== undefined) {
        if (request.name.trim().length === 0) {
          throw new ValidationError("User name cannot be empty");
        }
        updateData.name = request.name.trim();
      }

      if (request.email !== undefined) {
        if (request.email.trim().length === 0) {
          throw new ValidationError("User email cannot be empty");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(request.email)) {
          throw new ValidationError("Invalid email format");
        }

        const emailUser = await this.userRepository.findByEmail(request.email);
        if (emailUser && emailUser.id !== id) {
          throw new ConflictError(`User with email ${request.email} already exists`);
        }

        updateData.email = request.email.trim().toLowerCase();
      }

      if (Object.keys(updateData).length === 0) {
        throw new ValidationError("No fields provided for update");
      }

      const updatedUser = await this.userRepository.update(id, updateData);
      
      if (!updatedUser) {
        throw new NotFoundError(`User with ID ${id} not found`);
      }

      return updatedUser;
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof ValidationError || error instanceof ConflictError) {
        throw error;
      }
      throw new Error(`Failed to update user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async deleteUser(id: number): Promise<boolean> {
    try {
      if (!id || id <= 0) {
        throw new ValidationError("Invalid user ID");
      }

      const existingUser = await this.userRepository.findById(id);
      if (!existingUser) {
        throw new NotFoundError(`User with ID ${id} not found`);
      }

      const deleted = await this.userRepository.delete(id);
      
      if (!deleted) {
        throw new NotFoundError(`User with ID ${id} not found`);
      }

      return true;
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof ValidationError) {
        throw error;
      }
      throw new Error(`Failed to delete user: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
