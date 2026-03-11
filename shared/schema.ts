import { pgTable, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We define a dummy table as this is a purely Web3 frontend application
// and does not require a traditional backend database.
export const dummy = pgTable("dummy", {
  id: serial("id").primaryKey(),
});

export const insertDummySchema = createInsertSchema(dummy);

export type Dummy = typeof dummy.$inferSelect;
export type InsertDummy = z.infer<typeof insertDummySchema>;
