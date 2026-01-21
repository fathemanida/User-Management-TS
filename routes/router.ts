import { Router } from "express";
import { UserController } from "../controllers/controller";
import { UserService } from "../services/services";
import { UserRepository } from "../repositories/userRepository";

const router = Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.get("/", userController.getUsersPage);
router.post("/create", userController.createUserPage);


router.get("/users", userController.getAllUsers);

router.get("/users/:id", userController.getUserById);

router.post("/users", userController.createUser);

router.put("/users/:id", userController.updateUser);

router.patch("/users/:id", userController.updateUser);

router.delete("/users/:id", userController.deleteUser);

export default router;
