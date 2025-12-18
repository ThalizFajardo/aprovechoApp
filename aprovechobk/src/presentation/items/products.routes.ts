import { Router } from "express";

export class ProductsRouter {
  static get routes(): Router {
    const router = Router();
    const productController = new ProductsRouter();

    //TODO : DEFINIR LAS RUTAS DE LOS PRODUCTOS

    return router;
  }
}
