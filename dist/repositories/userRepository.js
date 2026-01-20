"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
class UserRepository {
    constructor() {
        this.users = [];
        this.idCounter = 1;
    }
    async findAll() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([...this.users]);
            }, 100);
        });
    }
    async findById(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const user = this.users.find((u) => u.id === id);
                resolve(user || null);
            }, 100);
        });
    }
    async findByEmail(email) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const user = this.users.find((u) => u.email === email);
                resolve(user || null);
            }, 100);
        });
    }
    async create(user) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const newUser = Object.assign({ id: this.idCounter++ }, user);
                    this.users.push(newUser);
                    resolve(newUser);
                }
                catch (error) {
                    reject(error);
                }
            }, 100);
        });
    }
    async update(id, userData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const index = this.users.findIndex((u) => u.id === id);
                    if (index === -1) {
                        resolve(null);
                        return;
                    }
                    this.users[index] = Object.assign(Object.assign({}, this.users[index]), userData);
                    resolve(this.users[index]);
                }
                catch (error) {
                    reject(error);
                }
            }, 100);
        });
    }
    async delete(id) {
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
                }
                catch (error) {
                    reject(error);
                }
            }, 100);
        });
    }
}
exports.UserRepository = UserRepository;
