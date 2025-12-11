import express, { Router, urlencoded } from "express";

interface Options {
  port: number;
  routes: Router;
}

export class Server {
  private readonly app = express();
  port: number;
  routes: Router;

  constructor(options: Options) {
    this.port = options.port;
    this.routes = options.routes;
  }

  async start() {
    this.app.use(express.json());
    this.app.use(urlencoded({ extended: true }));
    this.app.use(this.routes);

    this.app.listen(this.port, () => {
      console.log(`Server started on ${this.port}} 🙂`);
    });
  }
}
