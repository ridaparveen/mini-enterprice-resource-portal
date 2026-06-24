import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// })

const pool = new Pool({
  host: 'localhost',
  port: +(process.env.DB_PORT ?? 5432),
  user: 'postgres',
  password: '12345678',
  database: 'Rida_Database',
});

export const db = drizzle(pool, { schema })
