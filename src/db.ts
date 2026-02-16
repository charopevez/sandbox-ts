import pg from "pg";

const { Pool } = pg;

export function getDB(): pg.Pool {
  return new Pool({
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    user: process.env.DB_USER || "tsuser",
    password: process.env.DB_PASSWORD || "tspass",
    database: process.env.DB_NAME || "sandbox",
  });
}