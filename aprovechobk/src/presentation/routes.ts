import { Router } from "express";
import { UserController } from "./users/user.controller";
import { UserRoutes } from "./users/user.routes";

export class AppRouter {
  static get routes(): Router {
    const router = Router();

    //TODO : rutas por defnir
    router.use("/api/v1/user",UserRoutes.router);

    return router;
  }
}
