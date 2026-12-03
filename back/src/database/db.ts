import { Pool } from "pg";
import basicConfig from "../configs/basicConfig";

export const pool = new Pool({
  connectionString: basicConfig.dataBaseURL,
});

// Crea la tabla `posts` si no existe.
export async function initDb(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL
    );
  `);
}
