import { User } from "../models/model";

export interface IUserRepository {
  findAll(): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  create(user: Omit<User, "id">): Promise<User>;
  update(id: number, user: Partial<Omit<User, "id">>): Promise<User | null>;
  delete(id: number): Promise<boolean>;
  findByEmail(email: string): Promise<User | null>;
}

export class UserRepository implements IUserRepository {
  private users: User[] = [];
  private idCounter: number = 1;

  async findAll(): Promise<User[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.users]);
      }, 100);
    });
  }

  async findById(id: number): Promise<User | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.users.find((u) => u.id === id);
        resolve(user || null);
      }, 100);
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.users.find((u) => u.email === email);
        resolve(user || null);
      }, 100);
    });
  }

  async create(user: Omit<User, "id">): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const newUser: User = {
            id: this.idCounter++,
            ...user,
          };
          this.users.push(newUser);
          resolve(newUser);
        } catch (error) {
          reject(error);
        }
      }, 100);
    });
  }

  async update(id: number, userData: Partial<Omit<User, "id">>): Promise<User | null> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const index = this.users.findIndex((u) => u.id === id);
          if (index === -1) {
            resolve(null);
            return;
          }
          this.users[index] = { ...this.users[index], ...userData };
          resolve(this.users[index]);
        } catch (error) {
          reject(error);
        }
      }, 100);
    });
  }

  async delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const index = this.users.findIndex((u) => u.id === id);
          if (index === -1) {
            resolve(false);
            return;
          }
          this.users.splice(index, 1);
          resolve(true);
        } catch (error) {
          reject(error);
        }
      }, 100);
    });
  }
}
