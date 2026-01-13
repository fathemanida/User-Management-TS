"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
class UserService {
    constructor() {
        this.users = [];
        this.id = 1;
    }
    async createUser(req) {
        return new Promise((resolve) => {
            const user = {
                id: this.id++,
                name: req.name,
                email: req.email
            };
            this.users.push(user);
            resolve(user);
        });
    }
    async getUsers() {
        return this.users;
    }
}
exports.UserService = UserService;
