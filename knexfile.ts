import "dotenv/config";
import type { Knex } from "knex";

const config: Knex.Config = {
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 8889),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "root",
    database: process.env.DB_NAME ?? "account_beczenithplace"
  },
  migrations: {
    directory: "./database/migrations",
    extension: "ts"
  },
  seeds: {
    directory: "./database/seeds",
    extension: "ts"
  }
};

export default config;
