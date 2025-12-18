import { Router } from "express";
import { UserController } from "./user.controller";
import { UserService } from "../services/user.service";

export class UserRoutes {
  static get router(): Router {
    const router = Router();

    const userService = new UserService();
    const userController = new UserController(userService);


   router.post('/register',userController.register)


    return router;
  }
}
