"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
class UserController {
    constructor(userService) {
        this.userService = userService;
        this.getUsersPage = async (_req, res) => {
            const users = await this.userService.getUsers();
            res.render("users", { users });
        };
        this.createUser = async (req, res) => {
            await this.userService.createUser(req.body);
            res.redirect("/");
        };
    }
}
exports.UserController = UserController;
