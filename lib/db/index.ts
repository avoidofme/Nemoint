import { neon } from "@neondatabase/serverless";
import { drizzle as neonDrizzle } from "drizzle-orm/neon-http";
import { drizzle as pgDrizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

const dbUrl = process.env.DATABASE_URL!;

const isLocal = dbUrl.includes("localhost") || dbUrl.includes("127.0.0.1");

const main = () => {
  let connection = null;
  if (isLocal) {
    return pgDrizzle(dbUrl, { schema });
  } else {
    connection = neon(dbUrl);
    return neonDrizzle(connection, { schema });
  }
};

export const db = main();
