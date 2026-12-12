import { Pool } from "pg";

let connectionString = process.env.DATABASE_URL || "";
if (connectionString.includes("channel_binding=require")) {
  connectionString = connectionString
    .replace("&channel_binding=require", "")
    .replace("channel_binding=require&", "")
    .replace("channel_binding=require", "");
}

const globalForPg = global;

const pool =
  globalForPg.pgPool ||
  new Pool({
    connectionString: connectionString || undefined,
    ssl: { rejectUnauthorized: false },
  });

if (process.env.NODE_ENV !== "production") globalForPg.pgPool = pool;

export default pool;
