import { drizzle } from "drizzle-orm/postgres-js";
import { seed, reset } from "drizzle-seed";
import * as schema from "./schema";
import * as authSchema from "./auth-schema";

const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  console.log("clearing existing data...");
  await reset(db, { ...schema, ...authSchema });

  console.log("seeding new data...");
  await seed(db, { ...schema, ...authSchema }, { count: 10 });

  console.log("Done!");
}

main();
