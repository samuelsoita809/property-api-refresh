import type { Config } from "drizzle-kit";

export default {
  schema: "./src/db/schema.ts",
  out: "./drizzle",

  dialect: "mysql",       // ✅ REQUIRED (replaces driver)
  mode: "default",        // ✅ Still required when using schema + MySQL driver

  dbCredentials: {
    host: "localhost",
    user: "samuel",
    password: "Samuel@2025!",
    database: "property_db",
  },
} satisfies Config;
