import "dotenv/config";

const protocol = process.env.API_PROTOCOL ?? process.env.APP_PROTOCOL ?? "http";
const host = process.env.API_HOST ?? "localhost";
const port = Number(process.env.PORT ?? 4000);

export const env = {
  protocol,
  host,
  port,
  origin: `${protocol}://${host}:${port}`,
  jwtSecret: process.env.JWT_SECRET ?? "change-this-to-a-long-random-secret",
  db: {
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 8889),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "root",
    database: process.env.DB_NAME ?? "account_beczenithplace"
  }
};
