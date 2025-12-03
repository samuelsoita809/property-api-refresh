import { mysqlTable, int, varchar, decimal } from "drizzle-orm/mysql-core";

export const properties = mysqlTable("properties", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).default("available"),
});
