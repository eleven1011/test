import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

function createDb() {
  const client = postgres(process.env.DATABASE_URL!);
  const db = drizzle(client, { schema });
  return { client, db };
}

export type Db = ReturnType<typeof createDb>["db"];

export function withDb<T>(fn: (db: Db) => Promise<T>) {
  const { client, db } = createDb();
  try {
    return fn(db);
  } catch (error) {
    console.error("Database operation failed:", error);
    throw error;
  } finally {
    client.end({ timeout: 5 });
  }
}
