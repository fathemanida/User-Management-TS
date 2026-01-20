import { User } from './model';

export interface UserResponse {
  success: boolean;
  data?: User | User[];
  message?: string;
}

export interface CreateUserResponse extends UserResponse {
  data?: User;
}

export interface GetUserResponse extends UserResponse {
  data?: User;
}

export interface GetAllUsersResponse extends UserResponse {
  data?: User[];
}

export interface UpdateUserResponse extends UserResponse {
  data?: User;
}

export interface DeleteUserResponse {
  success: boolean;
  data?: { id: number };
  message?: string;
}
