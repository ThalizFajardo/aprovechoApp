//crear e inicializar in nuevo servidor

import { PostgresDataBase } from "./data";
import { AppRouter } from "./presentation/routes";
import { Server } from "./presentation/server";
import { envs } from './config/env-var';


async function main() {
  const postgres = new PostgresDataBase({
    host: envs.DB_HOST,
    port: envs.DB_PORT,
    username: envs.DB_USERNAME,
    password: envs.DB_PASSWORD,
    database: envs.DB_NAME,
  });

  const server = new Server({
    port: envs.PORT,
    routes: AppRouter.routes,
  });

  await server.start();
  await postgres.connect()
}


main();