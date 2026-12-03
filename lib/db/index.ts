import { neon } from "@neondatabase/serverless";
import { drizzle as neonDrizzle } from "drizzle-orm/neon-http";
import { drizzle as pgDrizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";
import * as authSchema from "./auth-schema";
import postgres from "postgres";

const dbUrl = process.env.DATABASE_URL!;

const isLocal =
  dbUrl.includes("@localhost") ||
  dbUrl.includes("@127.0.0.1") ||
  dbUrl.includes("@db");

console.log(dbUrl);
console.log(isLocal ? "local" : "nonlocal");

const main = () => {
  let client = null;
  if (isLocal) {
    client = postgres(dbUrl, { prepare: false });
    return pgDrizzle(client, { schema: { ...schema, ...authSchema } });
  } else {
    client = neon(dbUrl);
    return neonDrizzle(client, { schema: { ...schema, ...authSchema } });
  }
};

export const db = main();
