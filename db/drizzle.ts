import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Add it in Amplify Console → App → Environment variables."
  );
}

const sql = neon(connectionString);
const db = drizzle(sql, { schema });

export default db;
