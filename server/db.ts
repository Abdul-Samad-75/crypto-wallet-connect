import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// We don't actually need a real database for this Web3 demo,
// but we set up a mock connection to satisfy the template requirements.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/postgres' });
export const db = drizzle(pool, { schema });
