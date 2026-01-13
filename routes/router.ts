import { Router } from "express";
import { UserController } from "../controllers/controller";
import { UserService } from "../services/services";

const router = Router();

const service = new UserService();
const controller = new UserController(service);

router.get("/", controller.getUsersPage);
router.post("/create", controller.createUser);

export default router;
