import { Request, Response } from "express";
import { UserService } from "../services/services";

export class UserController {
  constructor(private userService: UserService) {}

  getUsersPage = async (_req: Request, res: Response) => {
    const users = await this.userService.getUsers();
    res.render("users", { users });
  };

  createUser = async (req: Request, res: Response) => {
    await this.userService.createUser(req.body);
    res.redirect("/");
  };
}
